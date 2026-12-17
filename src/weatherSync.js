// Live Real-Time Sky & Weather Sync via Open-Meteo (free, no API key required).
// Maps real-world WMO weather codes + sunrise/sunset into scene weather FX & sky lighting.

const CACHE_KEY = 'moodPixelWeatherCache';
const CACHE_TTL_MS = 20 * 60 * 1000; // 20 minutes

export function interpretWeatherCode(code, isDay) {
  if (code === 0 || code === 1) {
    return {
      fx: isDay ? null : 'stars',
      label: isDay ? 'Clear sky' : 'Clear night'
    };
  }
  if (code === 2 || code === 3) {
    return { fx: null, label: code === 2 ? 'Partly cloudy' : 'Overcast' };
  }
  if (code === 45 || code === 48) {
    return { fx: 'fog', label: 'Foggy' };
  }
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) {
    return { fx: 'rain', label: code >= 63 || code >= 81 ? 'Rainy' : 'Light rain' };
  }
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
    return { fx: 'snow', label: 'Snowy' };
  }
  if (code >= 95 && code <= 99) {
    return { fx: 'lightning', label: 'Thunderstorm' };
  }
  return { fx: null, label: 'Mild' };
}

/**
 * Computes real-time sky lighting adjustment from sunrise/sunset timestamps.
 * Returns { phase, tintColor, tintAlpha, brightness, isNight }.
 */
export function computeSkyLighting(sunriseIso, sunsetIso, nowMs = Date.now()) {
  if (!sunriseIso || !sunsetIso) {
    const h = new Date(nowMs).getHours();
    const isNight = h < 6 || h >= 20;
    return {
      phase: isNight ? 'night' : 'day',
      tintColor: isNight ? '#0a1026' : '#ffffff',
      tintAlpha: isNight ? 0.24 : 0,
      brightness: isNight ? 0.78 : 1,
      isNight
    };
  }

  const rise = new Date(sunriseIso).getTime();
  const set = new Date(sunsetIso).getTime();
  const dawnStart = rise - 45 * 60 * 1000;
  const dawnEnd = rise + 45 * 60 * 1000;
  const duskStart = set - 50 * 60 * 1000;
  const duskEnd = set + 45 * 60 * 1000;

  if (nowMs >= dawnStart && nowMs <= dawnEnd) {
    const k = 1 - Math.abs((nowMs - rise) / (45 * 60 * 1000));
    return {
      phase: 'dawn',
      tintColor: '#ff9e64',
      tintAlpha: 0.16 * k,
      brightness: 0.85 + 0.15 * ((nowMs - dawnStart) / (dawnEnd - dawnStart)),
      isNight: nowMs < rise
    };
  }

  if (nowMs >= duskStart && nowMs <= duskEnd) {
    const k = 1 - Math.abs((nowMs - set) / (50 * 60 * 1000));
    const afterSet = nowMs > set;
    return {
      phase: 'golden',
      tintColor: afterSet ? '#7b3fa0' : '#ff7b47',
      tintAlpha: 0.2 * k,
      brightness: afterSet ? 0.82 : 0.94,
      isNight: afterSet
    };
  }

  if (nowMs > dawnEnd && nowMs < duskStart) {
    return {
      phase: 'day',
      tintColor: '#fff8e7',
      tintAlpha: 0.04,
      brightness: 1.0,
      isNight: false
    };
  }

  return {
    phase: 'night',
    tintColor: '#090e24',
    tintAlpha: 0.26,
    brightness: 0.78,
    isNight: true
  };
}

export async function geocodeCity(query) {
  const q = (query || '').trim();
  if (!q) return [];
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=5&language=en&format=json`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('City lookup failed');
  const data = await res.json();
  return (data.results || []).map((r) => ({
    name: r.name,
    country: r.country || r.admin1 || '',
    lat: r.latitude,
    lon: r.longitude,
    label: [r.name, r.admin1, r.country].filter(Boolean).slice(0, 2).join(', ')
  }));
}

export function getBrowserPosition() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation not supported'));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve({ lat: pos.coords.latitude, lon: pos.coords.longitude }),
      (err) => reject(new Error(err?.message || 'Location permission denied')),
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 600000 }
    );
  });
}

function readCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeCache(payload) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(payload));
  } catch {
    // ignore storage limits
  }
}

export async function fetchWeather(lat, lon, { force = false, locationLabel = '' } = {}) {
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
    throw new Error('Invalid coordinates');
  }
  const cached = readCache();
  const sameSpot = cached
    && Math.abs(cached.lat - lat) < 0.05
    && Math.abs(cached.lon - lon) < 0.05;
  if (!force && sameSpot && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
    return cached;
  }

  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat.toFixed(4)}&longitude=${lon.toFixed(4)}&current=weather_code,is_day,temperature_2m,cloud_cover&daily=sunrise,sunset&timezone=auto&forecast_days=1`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Weather fetch failed');
  const data = await res.json();

  const cur = data.current || {};
  const daily = data.daily || {};
  const code = Number(cur.weather_code ?? 0);
  const isDay = Boolean(cur.is_day ?? 1);
  const interpreted = interpretWeatherCode(code, isDay);

  const result = {
    lat,
    lon,
    locationLabel: locationLabel || cached?.locationLabel || `${lat.toFixed(2)}, ${lon.toFixed(2)}`,
    fetchedAt: Date.now(),
    code,
    isDay,
    tempC: typeof cur.temperature_2m === 'number' ? Math.round(cur.temperature_2m) : null,
    cloudCover: typeof cur.cloud_cover === 'number' ? cur.cloud_cover : 0,
    sunrise: daily.sunrise?.[0] || null,
    sunset: daily.sunset?.[0] || null,
    fx: interpreted.fx,
    label: interpreted.label
  };
  writeCache(result);
  return result;
}
