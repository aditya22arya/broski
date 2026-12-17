// Interactive Pixel Pet & Companion system.
// Dedicated pixel-art pets that roam the scene even when Spotify isn't playing,
// ride a tiny wooden boat on water scenes, sleep at night/by campfires,
// chase the cursor, eat dropped treats, and wear seasonal hats.
import { AVATAR_OUTLINE, avatarFrames, catFrames } from './avatars.js';
import { rgba } from './pixelHelpers.js';

export const PETS = [
  { id: 'cat', name: 'Pixel Cat' },
  { id: 'dog', name: 'Shiba Puppy' },
  { id: 'bunny', name: 'Pixel Bunny' },
  { id: 'fox', name: 'Red Fox' },
  { id: 'panda', name: 'Panda Cub' },
  { id: 'duck', name: 'Duckling' },
  { id: 'frog', name: 'Pixel Frog' },
  { id: 'penguin', name: 'Penguin' },
  { id: 'dragon', name: 'Baby Dragon' },
  { id: 'owl', name: 'Cozy Owl' }
];

const PET_SPRITES = {
  dog: {
    headOffsetX: 3,
    hatOffsetY: 2,
    colors: { g: '#f59e0b', c: '#fef3c7', d: '#b45309', e: '#111827', n: '#111827', k: '#ef4444' },
    stand: [
      '.......g..g.',
      '......gggggg',
      '......gceceg',
      '.g....gccncc',
      'gg.gggggkkgg',
      '.gggggggggg.',
      '..gccccccg..',
      '..gg....gg..',
      '..cc....cc..'
    ],
    step: [
      '.......g..g.',
      '......gggggg',
      '......gceceg',
      '.g....gccncc',
      'gg.gggggkkgg',
      '.gggggggggg.',
      '..gccccccg..',
      '.gg......gg.',
      '.cc......cc.'
    ]
  },
  bunny: {
    headOffsetX: 2,
    hatOffsetY: 3,
    colors: { w: '#f8fafc', p: '#fda4af', s: '#cbd5e1', e: '#111827' },
    stand: [
      '......w..w..',
      '......wp.wp.',
      '......wwww..',
      '.....wwwewe.',
      '.....wwwwpww',
      '.w..wwwwwww.',
      'ww.wwwwwwww.',
      '..wwwwswwww.',
      '..ww....ww..'
    ],
    step: [
      '......w..w..',
      '......wp.wp.',
      '......wwww..',
      '.....wwwewe.',
      '.....wwwwpww',
      '.w..wwwwwww.',
      'ww.wwwwwwww.',
      '.ww......ww.',
      '.ss......ss.'
    ]
  },
  fox: {
    headOffsetX: 3,
    hatOffsetY: 2,
    colors: { o: '#ea580c', w: '#f8fafc', d: '#1e293b', e: '#111827' },
    stand: [
      '......o..o..',
      '.....odoodo.',
      '.....ooeoeo.',
      'ww...owwwwo.',
      'oo..ooooooo.',
      '.oooooooooo.',
      '..oowwwwoo..',
      '..dd....dd..',
      '..dd....dd..'
    ],
    step: [
      '......o..o..',
      '.....odoodo.',
      '.....ooeoeo.',
      'ww...owwwwo.',
      'oo..ooooooo.',
      '.oooooooooo.',
      '..oowwwwoo..',
      '.dd......dd.',
      '.dd......dd.'
    ]
  },
  panda: {
    headOffsetX: 0,
    hatOffsetY: 1,
    colors: { w: '#f8fafc', b: '#1e293b', p: '#fda4af', e: '#ffffff' },
    stand: [
      '.bb....bb.',
      '.bwwwwwwb.',
      'wwbwewebww',
      'wwbwwwwbww',
      '.wwpbbpww.',
      '..bbbbbb..',
      '.bbwwwwbb.',
      '.bbwwwwbb.',
      '..bb..bb..'
    ],
    step: [
      '.bb....bb.',
      '.bwwwwwwb.',
      'wwbwewebww',
      'wwbwwwwbww',
      '.wwpbbpww.',
      '..bbbbbb..',
      '.bbwwwwbb.',
      'bb.wwww.bb',
      'bb......bb'
    ]
  },
  duck: {
    headOffsetX: 2,
    hatOffsetY: 1,
    colors: { y: '#facc15', w: '#fef08a', b: '#f97316', e: '#111827' },
    stand: [
      '.....yyyy..',
      '....yyeyyy.',
      '....yyyybbb',
      '.y..yyyyy..',
      'yyyywwwww..',
      '.yyyyyyyy..',
      '..yyyyyy...',
      '...b..b....',
      '..bb..bb...'
    ],
    step: [
      '.....yyyy..',
      '....yyeyyy.',
      '....yyyybbb',
      '.y..yyyyy..',
      'yyyywwwww..',
      '.yyyyyyyy..',
      '..yyyyyy...',
      '..b....b...',
      '.bb....bb..'
    ]
  },
  frog: {
    headOffsetX: 0,
    hatOffsetY: 1,
    colors: { g: '#22c55e', l: '#86efac', w: '#ffffff', e: '#111827', p: '#fda4af' },
    stand: [
      '.we....ew.',
      '.gg....gg.',
      'gggggggggg',
      'gpggggggpg',
      'gllllllllg',
      'gllllllllg',
      '.gggggggg.',
      'gg......gg'
    ],
    step: [
      '.we....ew.',
      '.gg....gg.',
      'gggggggggg',
      'gpggggggpg',
      'gllllllllg',
      '.gggggggg.',
      'gg......gg',
      'g........g'
    ]
  },
  penguin: {
    headOffsetX: 0,
    hatOffsetY: 1,
    colors: { b: '#1e293b', w: '#f8fafc', o: '#f97316', e: '#111827' },
    stand: [
      '..bbbbbb..',
      '.bbbbbbbb.',
      '.bwewwewb.',
      '.bbboobbb.',
      'bbwwwwwwbb',
      'bbwwwwwwbb',
      '.bwwwwwwb.',
      '..bbbbbb..',
      '..oo..oo..'
    ],
    step: [
      '..bbbbbb..',
      '.bbbbbbbb.',
      '.bwewwewb.',
      '.bbboobbb.',
      'bbwwwwwwbb',
      'bbwwwwwwbb',
      '.bwwwwwwb.',
      '..bbbbbb..',
      '.oo....oo.'
    ]
  },
  dragon: {
    headOffsetX: 3,
    hatOffsetY: 2,
    colors: { g: '#10b981', l: '#a7f3d0', y: '#fde047', p: '#a855f7', e: '#111827' },
    stand: [
      '......y..y..',
      '..pp..gggg..',
      '..p..ggegeg.',
      '.....gggggg.',
      'g...gggllg..',
      'gg.ggggllg..',
      '.gggggggg...',
      '..gg...gg...',
      '..yy...yy...'
    ],
    step: [
      '......y..y..',
      '..pp..gggg..',
      '..p..ggegeg.',
      '.....gggggg.',
      'g...gggllg..',
      'gg.ggggllg..',
      '.gggggggg...',
      '.gg.....gg..',
      '.yy.....yy..'
    ]
  },
  owl: {
    headOffsetX: 0,
    hatOffsetY: 1,
    colors: { b: '#92400e', c: '#fde68a', w: '#fef3c7', o: '#f59e0b', e: '#111827' },
    stand: [
      '.b......b.',
      '.bbbbbbbb.',
      'bbwewwewbb',
      'bbwwowwwbb',
      '.bbccccbb.',
      '.bbccccbb.',
      '..bbbbbb..',
      '..oo..oo..'
    ],
    step: [
      '.b......b.',
      '.bbbbbbbb.',
      'bbwewwewbb',
      'bbwwowwwbb',
      '.bbccccbb.',
      '.bbccccbb.',
      '..bbbbbb..',
      '.oo....oo.'
    ]
  }
};

function petFrames(id, { step = false, blink = false } = {}) {
  const spec = PET_SPRITES[id];
  if (!spec) return null;
  const raw = step ? spec.step : spec.stand;
  const rows = blink ? raw.map((r) => r.replace(/e/g, id === 'panda' ? 'b' : Object.keys(spec.colors)[0])) : raw;
  return {
    rows,
    colors: spec.colors,
    headOffsetX: spec.headOffsetX,
    hatOffsetY: spec.hatOffsetY
  };
}

export function autoSeasonalHat(date = new Date()) {
  const m = date.getMonth() + 1; // 1..12
  const d = date.getDate();
  if ((m === 12 && d >= 31) || (m === 1 && d <= 2)) return 'party';
  if (m === 12 || m === 1) return 'santa';
  if (m === 10) return 'witch';
  if (m >= 6 && m <= 8) return 'sun';
  if (m >= 3 && m <= 5) return 'flower';
  return 'none';
}

const HAT_SPRITES = {
  santa: {
    rows: [
      '..rrW.',
      '.rrrr.',
      'WWWWWW'
    ],
    colors: { r: '#ef4444', W: '#f8fafc' }
  },
  party: {
    rows: [
      '..y..',
      '.pcy.',
      'ypycp'
    ],
    colors: { y: '#fde047', p: '#f472b6', c: '#38bdf8' }
  },
  witch: {
    rows: [
      '...v..',
      '..vvv.',
      '.vvvv.',
      'vvvvvv'
    ],
    colors: { v: '#7e22ce' }
  },
  sun: {
    rows: [
      '.yyyy.',
      'yybbyy',
      'yyyyyy'
    ],
    colors: { y: '#facc15', b: '#f97316' }
  },
  flower: {
    rows: [
      '.p.y.p.',
      'ggggggg'
    ],
    colors: { p: '#f472b6', y: '#fde047', g: '#4ade80' }
  }
};

const WATER_SCENES = new Set(['ocean', 'island', 'lighthouse', 'venice']);
const INDOOR_SCENES = new Set(['cafeInterior', 'stadiumInterior', 'roomScene']);

function isWaterScene(theme) {
  if (!theme) return false;
  if (INDOOR_SCENES.has(theme.scene)) return false;
  return Boolean(theme.water || WATER_SCENES.has(theme.scene));
}

function makePetActor(id, index, total) {
  const frac = total <= 1 ? 0.38 : 0.18 + (index / Math.max(1, total - 1)) * 0.64;
  return {
    id,
    x: null,
    vx: 0,
    facing: index % 2 === 0 ? 1 : -1,
    state: 'walk', // 'walk' | 'idle' | 'sleep' | 'chase' | 'eat' | 'social' | 'tag'
    stateTimer: 2 + Math.random() * 3,
    targetX: null,
    initFrac: frac,
    zzzTimer: 0,
    socialKind: null, // 'chat' | 'hop' | 'nap' | 'play'
    partner: null,
    socialCooldown: 3 + Math.random() * 4,
    hopOffset: 0
  };
}

export class PixelCompanion {
  constructor() {
    this.petIds = ['cat'];
    this.pets = [makePetActor('cat', 0, 1)];
    this.hatMode = 'auto'; // 'auto' | 'none'
    this.treats = []; // { x, y, life, kind }
    this.hearts = []; // { x, y, life, vy, kind }
    this.zzzs = []; // { x, y, life }
  }

  get mode() {
    return this.petIds.length ? this.petIds[0] : 'off';
  }

  setMode(mode) {
    this.setPets(mode && mode !== 'off' ? [mode] : []);
  }

  setPets(ids) {
    const clean = (Array.isArray(ids) ? ids : []).filter((id) => id && id !== 'off').slice(0, 6);
    // Preserve existing actor state for matching positions where possible
    const prev = [...this.pets];
    this.petIds = clean;
    this.pets = clean.map((id, i) => {
      const idx = prev.findIndex((p) => p.id === id);
      if (idx !== -1) {
        const reused = prev.splice(idx, 1)[0];
        reused.partner = null;
        if (reused.state === 'social' || reused.state === 'tag') reused.state = 'walk';
        return reused;
      }
      return makePetActor(id, i, clean.length);
    });
  }

  setHatMode(hatMode) {
    this.hatMode = hatMode || 'auto';
  }

  dropTreat(x, y, W) {
    if (!this.pets.length) return false;
    const clampedX = Math.max(16, Math.min(W - 16, x));
    const hasCat = this.petIds.includes('cat') || this.petIds.includes('penguin');
    this.treats.push({
      x: clampedX,
      y,
      life: 0,
      kind: hasCat ? 'fish' : 'note'
    });
    if (this.treats.length > 6) this.treats.shift();
    // Nearest pet (or up to 2 pets!) dashes to the treat
    const sorted = [...this.pets].sort((a, b) => Math.abs((a.x ?? clampedX) - clampedX) - Math.abs((b.x ?? clampedX) - clampedX));
    sorted.slice(0, 2).forEach((pet) => {
      pet.partner = null;
      pet.state = 'eat';
      pet.targetX = clampedX;
      pet.stateTimer = 6;
    });
    return true;
  }

  triggerSocial(a, b, engine) {
    const isCozy = engine.isNight || engine.theme?.sprite === 'campfire';
    const roll = Math.random();
    const kind = isCozy && roll < 0.3 ? 'nap' : roll < 0.58 ? 'chat' : roll < 0.8 ? 'hop' : 'play';

    a.partner = b;
    b.partner = a;
    a.socialKind = kind;
    b.socialKind = kind;
    a.socialCooldown = 9 + Math.random() * 6;
    b.socialCooldown = 9 + Math.random() * 6;

    const midX = (a.x + b.x) / 2;
    if (kind === 'play') {
      // Tag-chase across the scene!
      const dir = Math.random() < 0.5 ? -1 : 1;
      const runTo = Math.max(engine.margin + 20, Math.min(engine.W - engine.margin - 20, midX + dir * 95));
      a.state = 'tag';
      b.state = 'tag';
      a.targetX = runTo;
      b.targetX = runTo;
      a.stateTimer = 3.2;
      b.stateTimer = 3.2;
    } else {
      a.state = kind === 'nap' ? 'sleep' : 'social';
      b.state = kind === 'nap' ? 'sleep' : 'social';
      a.facing = b.x >= a.x ? 1 : -1;
      b.facing = a.x >= b.x ? 1 : -1;
      a.vx = 0;
      b.vx = 0;
      const dur = kind === 'nap' ? 5.5 : 2.6;
      a.stateTimer = dur;
      b.stateTimer = dur;
      if (kind === 'chat' || kind === 'hop') {
        for (let i = 0; i < 3; i++) {
          this.hearts.push({
            x: midX + (Math.random() - 0.5) * 10,
            y: engine.H - engine.margin - 20 - i * 3,
            vy: -(8 + Math.random() * 6),
            life: 0,
            kind: kind === 'hop' ? 'spark' : 'heart'
          });
        }
      }
    }
  }

  update(dt, engine) {
    if (!this.pets.length || !engine.theme) return;
    const m = engine.margin;
    const minX = m + 16;
    const maxX = engine.W - m - 16;

    // Update shared treats & floating particles
    for (const tr of this.treats) tr.life += dt;
    this.treats = this.treats.filter((tr) => tr.life < 14);
    for (const h of this.hearts) {
      h.life += dt;
      h.y += h.vy * dt;
    }
    this.hearts = this.hearts.filter((h) => h.life < 1.3);
    for (const z of this.zzzs) {
      z.life += dt;
      z.y -= 6 * dt;
      z.x += Math.sin(z.life * 4) * 3 * dt;
    }
    this.zzzs = this.zzzs.filter((z) => z.life < 1.8);

    // Initialize positions
    for (const pet of this.pets) {
      if (pet.x === null) {
        pet.x = Math.round(minX + pet.initFrac * (maxX - minX));
        pet.targetX = Math.round(minX + Math.random() * (maxX - minX));
      }
      if (pet.socialCooldown > 0) pet.socialCooldown -= dt;
      pet.hopOffset = 0;
    }

    // Check for spontaneous pet-to-pet interactions
    if (this.pets.length >= 2 && this.treats.length === 0) {
      for (let i = 0; i < this.pets.length; i++) {
        const a = this.pets[i];
        if (a.socialCooldown > 0 || a.state === 'social' || a.state === 'tag' || a.state === 'eat' || a.state === 'sleep') continue;
        for (let j = i + 1; j < this.pets.length; j++) {
          const b = this.pets[j];
          if (b.socialCooldown > 0 || b.state === 'social' || b.state === 'tag' || b.state === 'eat' || b.state === 'sleep') continue;
          const dist = Math.abs(a.x - b.x);
          if (dist >= 12 && dist <= 22) {
            this.triggerSocial(a, b, engine);
            break;
          }
        }
      }
    }

    // Update each pet
    for (const pet of this.pets) {
      // Priority 1: Run to dropped treat
      if (this.treats.length > 0 && pet.state === 'eat') {
        const nearest = this.treats[0];
        pet.targetX = nearest.x;
        const dx = pet.targetX - pet.x;
        if (Math.abs(dx) < 4) {
          this.treats.shift();
          for (let i = 0; i < 4; i++) {
            this.hearts.push({
              x: pet.x + (Math.random() - 0.5) * 10,
              y: engine.H - m - 22,
              vy: -(10 + Math.random() * 8),
              life: 0,
              kind: 'heart'
            });
          }
          pet.state = 'idle';
          pet.stateTimer = 1.6;
          pet.vx = 0;
        } else {
          pet.facing = dx >= 0 ? 1 : -1;
          pet.vx = pet.facing * 42;
          pet.x = Math.max(minX, Math.min(maxX, pet.x + pet.vx * dt));
        }
        continue;
      }

      // Social activity: chat / hop
      if (pet.state === 'social') {
        pet.stateTimer -= dt;
        pet.vx = 0;
        if (pet.socialKind === 'hop') {
          pet.hopOffset = -Math.round(Math.abs(Math.sin(engine.realTime * 11)) * 3);
        }
        if (pet.stateTimer <= 0) {
          pet.state = 'walk';
          pet.partner = null;
          pet.socialKind = null;
          pet.targetX = minX + Math.random() * (maxX - minX);
          pet.stateTimer = 3.5 + Math.random() * 4;
        }
        continue;
      }

      // Tag-chase activity
      if (pet.state === 'tag') {
        pet.stateTimer -= dt;
        const isLeader = pet.partner && this.pets.indexOf(pet) < this.pets.indexOf(pet.partner);
        const goalX = isLeader ? pet.targetX : (pet.partner ? pet.partner.x - (pet.partner.facing * 12) : pet.targetX);
        const dx = goalX - pet.x;
        if (pet.stateTimer <= 0 || (isLeader && Math.abs(dx) < 4)) {
          pet.state = 'idle';
          pet.partner = null;
          pet.socialKind = null;
          pet.stateTimer = 1.4;
          pet.vx = 0;
        } else {
          if (Math.abs(dx) > 2) pet.facing = dx >= 0 ? 1 : -1;
          pet.vx = pet.facing * (isLeader ? 34 : 31);
          pet.x = Math.max(minX, Math.min(maxX, pet.x + pet.vx * dt));
        }
        continue;
      }

      // Priority 2: Chase pixel cursor if pointer is active in the lower half of the canvas
      if (engine.pointer.active && engine.pointer.ny > 0.55) {
        const ptrX = m + engine.pointer.nx * (engine.W - m * 2);
        const dx = ptrX - pet.x;
        if (Math.abs(dx) < 90) {
          if (Math.abs(dx) <= 10) {
            pet.state = 'idle';
            pet.vx = 0;
            if (Math.abs(dx) > 2) pet.facing = dx >= 0 ? 1 : -1;
            continue;
          }
          pet.state = 'chase';
          pet.facing = dx >= 0 ? 1 : -1;
          pet.vx = pet.facing * 32;
          pet.x = Math.max(minX, Math.min(maxX, pet.x + pet.vx * dt));
          continue;
        }
      }

      // Priority 3: Autonomous roam / idle / sleep cycle
      pet.stateTimer -= dt;
      if (pet.state === 'sleep') {
        pet.vx = 0;
        pet.zzzTimer += dt;
        if (pet.zzzTimer > 0.8) {
          pet.zzzTimer = 0;
          this.zzzs.push({ x: pet.x + 4, y: engine.H - m - 22, life: 0 });
        }
        if (pet.stateTimer <= 0) {
          pet.state = 'walk';
          pet.partner = null;
          pet.targetX = minX + Math.random() * (maxX - minX);
          pet.stateTimer = 4 + Math.random() * 5;
        }
      } else if (pet.state === 'idle') {
        pet.vx = 0;
        if (pet.stateTimer <= 0) {
          const shouldSleep = (engine.isNight || engine.theme.sprite === 'campfire') && Math.random() < 0.45;
          if (shouldSleep) {
            pet.state = 'sleep';
            pet.stateTimer = 5 + Math.random() * 5;
          } else {
            pet.state = 'walk';
            pet.targetX = minX + Math.random() * (maxX - minX);
            pet.stateTimer = 4 + Math.random() * 5;
          }
        }
      } else {
        const dx = pet.targetX - pet.x;
        if (Math.abs(dx) < 3 || pet.stateTimer <= 0) {
          pet.state = 'idle';
          pet.stateTimer = 1.8 + Math.random() * 2.5;
          pet.vx = 0;
        } else {
          pet.facing = dx >= 0 ? 1 : -1;
          pet.vx = pet.facing * 18;
          pet.x = Math.max(minX, Math.min(maxX, pet.x + pet.vx * dt));
        }
      }
    }
  }

  draw(engine) {
    if (!this.pets.length || !engine.theme) return;
    const m = engine.margin;
    const pal = engine.theme.palette;
    const musicActive = Boolean(engine.musicProgress && engine.musicProgress());
    const groundY = engine.H - m - (musicActive ? 15 : 4);
    const t = engine.realTime;
    const onWater = isWaterScene(engine.theme);

    // Draw dropped treats
    for (const tr of this.treats) {
      const ty = groundY - 2;
      if (tr.kind === 'fish') {
        engine.px(tr.x - 2, ty, 4, 2, '#7dd3fc');
        engine.px(tr.x + 2, ty - 1, 1, 3, '#38bdf8');
      } else {
        engine.px(tr.x, ty - 1, 2, 2, pal.accent2);
        engine.px(tr.x + 1, ty - 3, 1, 2, pal.accent2);
      }
    }

    // Draw each pet
    for (const pet of this.pets) {
      if (pet.x === null) continue;
      const boatBob = onWater ? Math.round(Math.sin(t * 2.6 + pet.x * 0.05) * 1) : 0;
      const moving = pet.state === 'walk' || pet.state === 'chase' || pet.state === 'eat' || pet.state === 'tag';
      const step = !onWater && moving ? Math.floor(t * (pet.state === 'chase' || pet.state === 'eat' || pet.state === 'tag' ? 10 : 6)) % 2 : 0;
      const blink = pet.state === 'sleep' || ((t + pet.initFrac * 3) % 4.4 > 4.22);

      let frame;
      let headOffsetX = 0;
      let hatOffsetY = 1;
      if (pet.id === 'cat') {
        frame = catFrames({
          pose: !onWater && moving && step ? 'tuck' : 'stand',
          blink,
          accent: pal.accent,
          accent2: pal.accent2
        });
        headOffsetX = pet.facing * 4;
        hatOffsetY = 2;
      } else if (PET_SPRITES[pet.id]) {
        frame = petFrames(pet.id, { step: Boolean(!onWater && moving && step), blink });
        headOffsetX = pet.facing * (frame?.headOffsetX || 0);
        hatOffsetY = frame?.hatOffsetY ?? 1;
      } else {
        frame = avatarFrames(pet.id, {
          legs: moving ? (step ? 'walkA' : 'walkB') : 'stand',
          blink,
          dance: pet.state === 'idle' && Math.sin(t * 2) > 0.5,
          playing: moving,
          time: t
        });
      }

      if (frame) {
        const w = frame.rows[0].length;
        const h = frame.rows.length;
        const drawX = Math.round(pet.x - w / 2);
        const bob = onWater ? boatBob : (pet.hopOffset || (moving && step ? -1 : 0));
        const drawY = Math.round(groundY - h + bob - (onWater ? 2 : 0));

        if (onWater) {
          const bx = drawX + 1;
          const by = groundY - 2 + boatBob;
          const bw = Math.max(10, w - 2);
          engine.px(bx - 1, by, bw + 2, 1, '#92400e');
          engine.px(bx, by + 1, bw, 2, '#78350f');
          engine.px(bx + 1, by + 2, bw - 2, 1, '#451a03');
          const wake = Math.sin(t * 5 + pet.initFrac * 4) > 0 ? 1 : 0;
          engine.px(bx - 2 - wake, by + 3, bw + 4 + wake * 2, 1, rgba('#ffffff', 0.35));
        } else {
          engine.px(drawX + 1, groundY, Math.max(4, w - 2), 1, rgba('#000000', 0.35));
        }

        const rows = pet.facing === -1
          ? frame.rows.map((r) => [...r].reverse().join(''))
          : frame.rows;
        engine.drawPixelMap(rows, drawX, drawY, frame.colors, AVATAR_OUTLINE);

        const hatKey = this.hatMode === 'auto' ? autoSeasonalHat() : 'none';
        const hat = HAT_SPRITES[hatKey];
        if (hat) {
          const hw = hat.rows[0].length;
          const hh = hat.rows.length;
          const hx = Math.round(pet.x + headOffsetX - hw / 2);
          const hy = drawY - hh + hatOffsetY;
          const hatRows = pet.facing === -1
            ? hat.rows.map((r) => [...r].reverse().join(''))
            : hat.rows;
          engine.drawPixelMap(hatRows, hx, hy, hat.colors, AVATAR_OUTLINE);
        }

        // Tiny '!' bubble when playing tag
        if (pet.state === 'tag' && Math.sin(t * 8) > 0) {
          const ex = Math.round(pet.x + headOffsetX);
          const ey = drawY - 7;
          engine.px(ex, ey, 1, 3, pal.accent2);
          engine.px(ex, ey + 4, 1, 1, pal.accent2);
        }
      }
    }

    // Floating Zzz when sleeping
    for (const z of this.zzzs) {
      const alpha = Math.max(0, 1 - z.life / 1.8);
      const col = rgba('#e2e8f0', alpha);
      engine.px(z.x, z.y, 3, 1, col);
      engine.px(z.x + 1, z.y + 1, 1, 1, col);
      engine.px(z.x, z.y + 2, 3, 1, col);
    }

    // Happy heart / sparkle particles from treats or social interactions
    for (const h of this.hearts) {
      const alpha = Math.max(0, 1 - h.life / 1.3);
      const col = rgba(h.kind === 'spark' ? pal.accent2 : pal.accent, alpha);
      if (h.kind === 'spark') {
        engine.px(h.x - 1, h.y, 3, 1, col);
        engine.px(h.x, h.y - 1, 1, 3, col);
      } else {
        engine.px(h.x - 1, h.y, 1, 1, col);
        engine.px(h.x + 1, h.y, 1, 1, col);
        engine.px(h.x - 1, h.y + 1, 3, 1, col);
        engine.px(h.x, h.y + 2, 1, 1, col);
      }
    }
  }
}
