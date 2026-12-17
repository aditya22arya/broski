// Living "Tab Ecosystem": open Brave tabs populate the pixel world as scene-native entities
// (boats on water, paper lanterns in the sky, fireflies in forests, drones in cities, patrons/lamps indoors).
import { rgba } from './pixelHelpers.js';

const WATER_SCENES = new Set(['ocean', 'island', 'lighthouse', 'venice']);
const INDOOR_SCENES = new Set(['cafeInterior', 'cafe', 'diner', 'ramen', 'library', 'roomScene', 'cinema']);
const CITY_SCENES = new Set(['city', 'cityScene', 'subway', 'station', 'cybergrid', 'paris']);
const SPACE_SCENES = new Set(['space', 'currents']);
const NATURE_SCENES = new Set(['forest', 'bamboo', 'swamp', 'meadow', 'mountain', 'autumn']);
const PARTY_SCENES = new Set(['stadiumInterior', 'fairExtra', 'disneyInterior', 'fairground', 'themepark', 'boardwalk', 'arcade']);

const PALETTE_DOTS = ['#ff8da1', '#ffd180', '#7ee8fa', '#a5f3fc', '#fde68a', '#c4b5fd', '#86efac', '#fca5a5'];

function hashId(n) {
  let x = (Number(n) || 1) * 2654435761;
  x = ((x >>> 16) ^ x) * 0x45d9f3b;
  return ((x >>> 16) ^ x) >>> 0;
}

function frac(seed, salt) {
  return ((hashId(seed + salt * 97) % 10000) / 10000);
}

export function ecosystemKindFor(theme, isNight) {
  if (!theme) return 'lantern';
  const { scene, water } = theme;
  if (SPACE_SCENES.has(scene)) return 'satellite';
  if (INDOOR_SCENES.has(scene)) return 'lantern';
  if (water || WATER_SCENES.has(scene)) return 'boat';
  if (CITY_SCENES.has(scene)) return 'drone';
  if (NATURE_SCENES.has(scene)) return isNight ? 'firefly' : 'butterfly';
  if (PARTY_SCENES.has(scene)) return 'balloon';
  return isNight ? 'lantern' : 'plane';
}

export class TabEcosystem {
  constructor() {
    this.enabled = false;
    this.tabs = [];
    this.entities = []; // { tab, x, y, r, color, kind }
    this.hoveredTabId = null;
    this.onChange = null;
    this._bound = false;
  }

  hasApi() {
    return typeof chrome !== 'undefined' && chrome.tabs && typeof chrome.tabs.query === 'function';
  }

  setEnabled(on) {
    this.enabled = !!on;
    if (this.enabled) {
      this.bindEvents();
      this.refresh();
    } else {
      this.entities = [];
      this.hoveredTabId = null;
    }
  }

  bindEvents() {
    if (this._bound || !this.hasApi()) return;
    this._bound = true;
    const sync = () => { if (this.enabled) this.refresh(); };
    chrome.tabs.onCreated?.addListener(sync);
    chrome.tabs.onRemoved?.addListener(sync);
    chrome.tabs.onUpdated?.addListener((_id, info) => {
      if (info.title || info.favIconUrl || info.url || info.status === 'complete') sync();
    });
    chrome.tabs.onActivated?.addListener(sync);
  }

  async refresh() {
    if (!this.enabled) return;
    if (this.hasApi()) {
      try {
        const list = await chrome.tabs.query({ currentWindow: true });
        this.tabs = (list || []).slice(0, 48);
      } catch {
        this.tabs = [];
      }
    } else {
      // Fallback sample tabs when previewing outside extension context
      this.tabs = [
        { id: 101, title: 'Brave Search', url: 'https://search.brave.com', active: true },
        { id: 102, title: 'GitHub', url: 'https://github.com', active: false },
        { id: 103, title: 'Open-Meteo Weather', url: 'https://open-meteo.com', active: false },
        { id: 104, title: 'Spotify Web Player', url: 'https://open.spotify.com', active: false }
      ];
    }
    if (this.onChange) this.onChange(this.tabs);
  }

  async focusTab(tabId) {
    if (!this.hasApi() || !tabId) return;
    try {
      await chrome.tabs.update(tabId, { active: true });
    } catch {
      // ignore if tab was already closed
    }
  }

  async closeTab(tabId) {
    if (!this.hasApi() || !tabId) return;
    try {
      await chrome.tabs.remove(tabId);
      await this.refresh();
    } catch {
      // ignore if tab was already closed
    }
  }

  hitTest(sx, sy) {
    let best = null;
    let bestD2 = Infinity;
    for (const ent of this.entities) {
      const dx = sx - ent.x;
      const dy = sy - ent.y;
      const r = ent.r + 3;
      const d2 = dx * dx + dy * dy;
      if (d2 <= r * r && d2 < bestD2) {
        best = ent;
        bestD2 = d2;
      }
    }
    return best;
  }

  draw(engine) {
    if (!this.enabled || !this.tabs.length || !engine.theme) {
      this.entities = [];
      return;
    }
    const W = engine.W;
    const H = engine.H;
    const m = engine.margin;
    const t = engine.realTime;
    const hy = engine.horizonY();
    const kind = ecosystemKindFor(engine.theme, engine.isNight);
    const pal = engine.theme.palette;
    const nextEntities = [];

    this.tabs.forEach((tab, idx) => {
      const id = tab.id || idx + 1;
      const f1 = frac(id, 1);
      const f2 = frac(id, 2);
      const f3 = frac(id, 3);
      const col = tab.active
        ? pal.accent2
        : PALETTE_DOTS[hashId(id) % PALETTE_DOTS.length];
      const isHover = this.hoveredTabId === id;

      let x = m + 16 + f1 * (W - m * 2 - 32);
      let y = m + 16 + f2 * (H - m * 2 - 48);
      let r = 5;

      if (kind === 'boat') {
        const waterTop = Math.max(hy + 6, Math.round(H * 0.56));
        const waterBot = H - m - 18;
        x = m + 14 + ((f1 * (W - 40) + t * (2.5 + f3 * 3)) % Math.max(40, W - m * 2 - 28));
        y = Math.round(waterTop + f2 * Math.max(12, waterBot - waterTop) + Math.sin(t * 2.2 + f3 * 6) * 1.2);
        // Tiny pixel sailboat
        engine.px(x - 3, y, 7, 2, col);
        engine.px(x - 2, y + 2, 5, 1, '#1e293b');
        engine.px(x, y - 4, 1, 4, '#f8fafc');
        engine.px(x + 1, y - 3, 2, 2, tab.active ? pal.accent : '#ffffff');
        engine.px(x - 2, y + 3, 5, 1, rgba('#ffffff', 0.28));
        r = 6;
      } else if (kind === 'lantern' || kind === 'balloon') {
        const ceiling = m + 16;
        const floor = Math.max(ceiling + 24, hy + 4);
        x = Math.round(m + 14 + f1 * (W - m * 2 - 28) + Math.sin(t * 0.8 + f3 * 6) * 4);
        y = Math.round(ceiling + ((f2 * (floor - ceiling) - t * (1.8 + f3 * 1.5)) % (floor - ceiling) + (floor - ceiling)) % (floor - ceiling));
        engine.pen.glow(x, y, isHover || tab.active ? 8 : 5, col, isHover ? 0.55 : 0.28);
        engine.px(x - 2, y - 2, 4, 4, col);
        engine.px(x - 1, y - 1, 2, 2, '#fffbeb');
        if (kind === 'lantern') {
          engine.px(x - 1, y + 2, 2, 1, '#92400e');
        } else {
          engine.px(x, y + 2, 1, 3, rgba('#f8fafc', 0.6));
        }
        r = 6;
      } else if (kind === 'firefly' || kind === 'butterfly') {
        x = Math.round(m + 12 + f1 * (W - m * 2 - 24) + Math.sin(t * (1.3 + f3) + id) * 9);
        y = Math.round(m + 22 + f2 * (H - m * 2 - 48) + Math.cos(t * (1.1 + f3) + id) * 6);
        const pulse = 0.45 + 0.55 * Math.sin(t * 4 + id);
        if (kind === 'firefly') {
          engine.pen.glow(x, y, isHover ? 7 : 4, col, 0.35 * pulse);
          engine.px(x, y, 2, 2, rgba(col, Math.max(0.45, pulse)));
        } else {
          const wing = Math.sin(t * 14 + id) > 0 ? 1 : 0;
          engine.px(x - 1, y - wing, 1, 2, col);
          engine.px(x + 1, y - wing, 1, 2, col);
          engine.px(x, y, 1, 2, '#1e293b');
        }
        r = 5;
      } else if (kind === 'drone') {
        x = Math.round(m + 12 + ((f1 * (W - 24) + t * (8 + f3 * 7)) % Math.max(40, W - m * 2 - 24)));
        y = Math.round(m + 18 + f2 * Math.max(20, hy - 14) + Math.sin(t * 3 + id) * 1.5);
        engine.pen.glow(x, y, 4, col, 0.32);
        engine.px(x - 2, y, 5, 1, '#334155');
        engine.px(x - 1, y - 1, 3, 1, col);
        engine.px(x, y + 1, 1, 1, tab.active ? '#ffffff' : pal.accent2);
        r = 5;
      } else if (kind === 'satellite') {
        x = Math.round(m + 14 + ((f1 * (W - 28) + t * (5 + f3 * 4)) % Math.max(40, W - m * 2 - 28)));
        y = Math.round(m + 18 + f2 * (H * 0.55) + Math.sin(t * 1.4 + id) * 3);
        engine.px(x - 3, y, 2, 2, '#38bdf8');
        engine.px(x + 2, y, 2, 2, '#38bdf8');
        engine.px(x - 1, y, 3, 2, '#e2e8f0');
        if (Math.sin(t * 5 + id) > 0.3) engine.px(x, y - 1, 1, 1, col);
        r = 5;
      } else {
        // Paper plane / bird
        x = Math.round(m + 12 + ((f1 * (W - 24) + t * (10 + f3 * 6)) % Math.max(40, W - m * 2 - 24)));
        y = Math.round(m + 18 + f2 * Math.max(20, hy - 10) + Math.sin(t * 2 + id) * 3);
        engine.px(x - 2, y, 4, 1, '#f8fafc');
        engine.px(x - 1, y + 1, 3, 1, col);
        engine.px(x + 2, y, 1, 1, pal.accent);
        r = 5;
      }

      if (isHover || tab.active) {
        const ring = isHover ? '#ffffff' : rgba(pal.accent2, 0.7);
        engine.px(x - 4, y - 4, 2, 1, ring);
        engine.px(x + 3, y - 4, 2, 1, ring);
        engine.px(x - 4, y + 4, 2, 1, ring);
        engine.px(x + 3, y + 4, 2, 1, ring);
      }

      nextEntities.push({ tab, x, y, r, color: col, kind });
    });

    this.entities = nextEntities;
  }
}
