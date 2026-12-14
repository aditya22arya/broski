import { mixHex } from './pixelHelpers.js';

// Chibi pixel avatars that walk the song progress trail.
// Every avatar is 12 px wide: a 9-row head, a 5-row torso and 3 rows of legs (17 rows total).
// Map keys: k skin, h hair, H hair accent, e eyes, m mouth, M facial hair, g glasses,
// a/A accessories, t/T top, c chain, p legs, s shoes. '.' is empty.

const LEGS = {
  stand: ['..ppp..ppp..', '..ppp..ppp..', '..sss..sss..'],
  walkA: ['..ppp..ppp..', '.ppp....ppp.', '.sss....sss.'],
  walkB: ['...pppppp...', '....pppp....', '....ssss....']
};

const BASE_COLORS = {
  e: '#1a1214',
  m: '#a0524a',
  g: '#111111',
  c: '#f2c14e',
  s: '#202020'
};

export const AVATARS = [
  {
    id: 'weeknd',
    name: 'The Weeknd',
    outfit: 'After Hours red suit',
    match: ['the weeknd', 'weeknd'],
    colors: { k: '#8d5a3b', h: '#141414', M: '#141414', t: '#c8102e', T: '#111111', p: '#a50d25', s: '#111111' },
    head: [
      '............',
      '...hhhhhh...',
      '..hhhhhhhh..',
      '.hhhhhhhhhh.',
      '.hkkkkkkkkh.',
      '.kkekkkkekk.',
      '..kkkkkkkk..',
      '..kkMMMMkk..',
      '...MkkkkM...'
    ],
    torso: [
      '..ttTTTTtt..',
      '.tttTTTTttt.',
      '.ttttTTtttt.',
      '.kttttttttk.',
      '..pppppppp..'
    ]
  },
  {
    id: 'joji',
    name: 'Joji',
    outfit: 'Black jacket & white tee',
    match: ['joji'],
    colors: { k: '#e0b48c', h: '#121212', M: '#3a2a22', t: '#1c1c1c', T: '#e8e8e8', p: '#3a3a3a' },
    head: [
      '...h.hh.h...',
      '..hhhhhhhh..',
      '.hhhhhhhhhh.',
      '.hhhhhhhhhh.',
      '.hkhkkkkhkh.',
      '.hkekkkkekh.',
      '..kkkkkkkk..',
      '..kMkmmkMk..',
      '...MMMMMM...'
    ],
    torso: [
      '..tttttttt..',
      '.tttTttTttt.',
      '.tttTttTttt.',
      '.kttttttttk.',
      '..pppppppp..'
    ]
  },
  {
    id: 'bieber',
    name: 'Justin Bieber',
    outfit: 'Pink hoodie & grey sweats',
    match: ['justin bieber'],
    colors: { k: '#f0c8a0', h: '#e8d9a8', M: '#b89a6a', t: '#f4a6c0', T: '#e48aaa', A: '#4a5a7a', p: '#b8b8b8', s: '#f2f2f2' },
    head: [
      '............',
      '...hhhhhh...',
      '..hhhhhhhh..',
      '.hhhhhhhhhh.',
      '.hkkkkkkkkh.',
      '.kkekkkkekk.',
      '..kkkkkkkk..',
      '..kkMMMMkk..',
      '...kkkkkk...'
    ],
    torso: [
      '..tttttttt..',
      '.tttttttttt.',
      '.ttTTTTTTtt.',
      '.AttttttttA.',
      '..pppppppp..'
    ]
  },
  {
    id: 'chase-atlantic',
    name: 'Chase Atlantic',
    outfit: 'Black suit & silver chain',
    match: ['chase atlantic'],
    colors: { k: '#e6c0a0', h: '#1a1414', t: '#151515', T: '#f0f0f0', c: '#d8dde4', p: '#141414', s: '#141414' },
    head: [
      '...hhhhhh...',
      '..hhhhhhhh..',
      '.hhhhhhhhhh.',
      '.hhhkkkkkhh.',
      'hhkkkkkkkkhh',
      'hhkekkkkekhh',
      'hhkkkkkkkkhh',
      'hhkkkmmkkkhh',
      'hhhkkkkkkhhh'
    ],
    torso: [
      'hhttTTTTtthh',
      '.ttTccccTtt.',
      '.tttTTTTttt.',
      '.kttttttttk.',
      '..pppppppp..'
    ]
  },
  {
    id: 'neighbourhood',
    name: 'The Neighbourhood',
    outfit: 'Monochrome black & grey',
    match: ['the neighbourhood', 'neighbourhood', 'the neighborhood', 'neighborhood'],
    colors: { k: '#d0d0d0', h: '#2a2a2a', e: '#000000', m: '#7a7a7a', t: '#111111', A: '#6a6a6a', p: '#3a3a3a', s: '#f2f2f2' },
    head: [
      '............',
      '..hhhhhhhh..',
      '.hhhhhhhhhh.',
      '.hhhhhhhhhh.',
      '.hkkkkkkkkh.',
      '.kkekkkkekk.',
      '..kkkkkkkk..',
      '..kkkmmkkk..',
      '...kkkkkk...'
    ],
    torso: [
      '..tttttttt..',
      '.tttttttttt.',
      '.kttttttttA.',
      '.kttttttttk.',
      '..pppppppp..'
    ]
  },
  {
    id: 'tory-lanez',
    name: 'Tory Lanez',
    outfit: 'Beanie, shades & gold chain',
    match: ['tory lanez'],
    colors: { k: '#a8724e', a: '#1e1e1e', M: '#1a1210', t: '#f2f2f2', T: '#f2c14e', p: '#2b4a7a', s: '#f2f2f2' },
    head: [
      '............',
      '...aaaaaa...',
      '..aaaaaaaa..',
      '.aaaaaaaaaa.',
      '.akkkkkkkkaa',
      '.kggggggggka',
      '..kkkkkkkk.a',
      '..MkkmmkkM..',
      '...MMMMMM...'
    ],
    torso: [
      '..tttttttt..',
      '.tttccccttt.',
      '.ktttcctttk.',
      '.kttttttttk.',
      '..pppppppp..'
    ]
  },
  {
    id: 'doja-cat',
    name: 'Doja Cat',
    outfit: 'Pink cat ears & crop set',
    match: ['doja cat'],
    colors: { k: '#9a6040', h: '#f7a8d0', a: '#ff3d8b', A: '#ffd0e4', m: '#d8336b', t: '#ff3d8b', p: '#ff8cc0', s: '#f2f2f2' },
    head: [
      '.aa......aa.',
      '.aAa....aAa.',
      '.hhhhhhhhhh.',
      'hhhhhhhhhhhh',
      'hhkkkkkkkkhh',
      'hhkekkkkekhh',
      'hhkkkkkkkkhh',
      'hhkkkmmkkkhh',
      'h..kkkkkk..h'
    ],
    torso: [
      'hhtttttttthh',
      '.tttttttttt.',
      '.kttttttttk.',
      '..tttttttt..',
      '..pppppppp..'
    ]
  },
  {
    id: 'lana',
    name: 'Lana Del Rey',
    outfit: 'Flower crown & white dress',
    match: ['lana del rey'],
    colors: { k: '#f2d0b0', h: '#8a3b1e', H: '#b5562c', a: '#e0405a', A: '#fff4f0', m: '#c0283a', t: '#f6f1e6', T: '#9fc4e8', p: '#f2d0b0', s: '#c0283a' },
    head: [
      '..aAaAaAaA..',
      '.hhhhhhhhhh.',
      'hhhhhhhhhhhh',
      'hhhkkkkkkhhh',
      'hhkkkkkkkkhh',
      'hhkekkkkekhh',
      'hhkkkkkkkkhh',
      'hHkkkmmkkkHh',
      'hhh.kkkk.hhh'
    ],
    torso: [
      'hhtttttttthh',
      '.kttttttttk.',
      '..tTTTTTTt..',
      '.tttttttttt.',
      'tttttttttttt'
    ]
  },
  {
    id: 'tame-impala',
    name: 'Tame Impala',
    outfit: 'Psychedelic tie-dye shirt',
    match: ['tame impala'],
    colors: { k: '#f0c8a8', h: '#7a5230', M: '#5a3820', t: '#ff8c1a', T: '#8e44ad', A: '#1abc9c', p: '#4a6fa5', s: '#5a3a24' },
    head: [
      '...hhhhhh...',
      '..hhhhhhhh..',
      '.hhhhhhhhhh.',
      'hhhkkkkkkhhh',
      'hhkkkkkkkkhh',
      'hhkekkkkekhh',
      'hhkkkkkkkkhh',
      'hhkkMMMMkkhh',
      'hh.kkkkkk.hh'
    ],
    torso: [
      'hhtTAtTAtThh',
      '.TAtTAtTAtT.',
      '.ktTAtTAtTk.',
      '.kAtTAtTAtk.',
      '..pppppppp..'
    ]
  },
  {
    id: 'billie',
    name: 'Billie Eilish',
    outfit: 'Neon green hair & baggy fit',
    match: ['billie eilish'],
    colors: { k: '#f5dcc8', h: '#141414', H: '#6cff2e', t: '#7dff3a', T: '#141414', p: '#1a1a1a', s: '#f2f2f2' },
    head: [
      '...HHHHHH...',
      '..HHHHHHHH..',
      '.hHHHHHHHHh.',
      'hhhhhhhhhhhh',
      'hhkkkkkkkkhh',
      'hhkekkkkekhh',
      'hhkkkkkkkkhh',
      'hh.kkmmkk.hh',
      'hh..kkkk..hh'
    ],
    torso: [
      'hhtttttttthh',
      'tttttttttttt',
      'ttttTTTTtttt',
      'kttttttttttk',
      '.pppppppppp.'
    ]
  },
  {
    id: 'dua-lipa',
    name: 'Dua Lipa',
    outfit: 'Sparkly top & pink pants',
    match: ['dua lipa'],
    colors: { k: '#e8b890', h: '#101010', m: '#d04060', t: '#c9ccd6', A: '#ffffff', p: '#ff4fa0', s: '#111111' },
    head: [
      '...hhhhhh...',
      '..hhhhhhhh..',
      '.hhhhhhhhhh.',
      '.hhkkkkkkhh.',
      'hhkkkkkkkkhh',
      'hhkekkkkekhh',
      'hhkkkkkkkkhh',
      'hhkkkmmkkkhh',
      'hhhkkkkkkhhh'
    ],
    torso: [
      'hhtAttttAthh',
      'hkttttAtttkh',
      'h.tAttttAt.h',
      '..tttAtttt..',
      '..pppppppp..'
    ]
  },
  {
    id: 'travis',
    name: 'Travis Scott',
    outfit: 'Cactus Jack brown & shades',
    match: ['travis scott'],
    colors: { k: '#7a4a2e', h: '#1e1410', H: '#4a3020', M: '#1e1410', t: '#6b4a2b', p: '#2b2b2b', s: '#c8a070' },
    head: [
      '...hhhhhh...',
      '..hHhHhHhh..',
      '.hHhHhHhHhh.',
      '.hhkkkkkkhh.',
      'hHkkkkkkkkHh',
      'hhgggkkggghh',
      'hHkkkkkkkkHh',
      'hhkMkmmkMkhh',
      'hH.MMMMMM.Hh'
    ],
    torso: [
      'hHttttttttHh',
      'hhtcttttcthh',
      '.kttccccttk.',
      '..tttttttt..',
      '..pppppppp..'
    ]
  },
  {
    id: 'don-toliver',
    name: 'Don Toliver',
    outfit: 'Purple jacket & tinted shades',
    match: ['don toliver'],
    colors: { k: '#6e4630', h: '#1a1210', H: '#c0782a', g: '#b46cff', t: '#6b2fa8', T: '#1a1a1a', p: '#1e1e1e', s: '#f2f2f2' },
    head: [
      '..hhhhhhhh..',
      '.hhhhhhhhhh.',
      'hhhhhhhhhhhh',
      'hhhkkkkkkhhh',
      'hhkkkkkkkkhh',
      'hhgggkkggghh',
      'hhkkkkkkkkhh',
      'hhkkkmmkkkhh',
      'hHh.kkkk.hHh'
    ],
    torso: [
      'hHttttttttHh',
      'hHtttTTtttHh',
      '.ktttTTtttk.',
      '..tttttttt..',
      '..pppppppp..'
    ]
  },
  {
    id: 'cigarettes-after-sex',
    name: 'Cigarettes After Sex',
    outfit: 'All-black blazer & white tee',
    match: ['cigarettes after sex'],
    colors: { k: '#e8c8b0', h: '#2a1e18', t: '#1a1a1a', T: '#f0f0f0', p: '#1a1a1a', s: '#111111' },
    head: [
      '............',
      '...hhhhhh...',
      '..hhhhhhhh..',
      '.hhhhhhkkhh.',
      '.hkkkkkkkkh.',
      '.kkekkkkekk.',
      '..kkkkkkkk..',
      '..kkkmmkkk..',
      '...kkkkkk...'
    ],
    torso: [
      '..ttTTTTtt..',
      '.tttTTTTttt.',
      '.ttttTTtttt.',
      '.kttttttttk.',
      '..pppppppp..'
    ]
  },
  {
    id: 'post-malone',
    name: 'Post Malone',
    outfit: 'Cowboy hat & patterned shirt',
    match: ['post malone'],
    colors: { k: '#f0c8a8', a: '#8a5a2e', h: '#3a2a1e', A: '#2a2a40', M: '#5a4030', t: '#2e8b57', T: '#f2d14e', p: '#3b5a8a', s: '#5a3a24' },
    head: [
      '....aaaa....',
      '...aaaaaa...',
      'aaaaaaaaaaaa',
      '.hhkkkkkkhh.',
      '.hkkkkkkkkh.',
      '.kkekkkkekk.',
      '.kAkkkkkkAk.',
      '..MkkmmkkM..',
      '...MMMMMM...'
    ],
    torso: [
      '..tTttTttT..',
      '.ttTttTttTt.',
      '.kTttTttTtk.',
      '.kttTttTttk.',
      '..pppppppp..'
    ]
  },
  {
    id: 'metro-boomin',
    name: 'Metro Boomin',
    outfit: 'Black leather & silver chain',
    match: ['metro boomin'],
    colors: { k: '#5a3424', h: '#141010', M: '#141010', a: '#d8d8d8', t: '#151515', p: '#1e1e1e', s: '#f2f2f2' },
    head: [
      '............',
      '...hhhhhh...',
      '..hhhhhhhh..',
      '.hhhhhhhhhh.',
      '.hkkkkkkkkh.',
      '.kkekkkkekk.',
      '.MkkkkkkkkM.',
      '.MMkkmmkkMM.',
      '..MMMMMMMM..'
    ],
    torso: [
      '.atttttttta.',
      '.atttccttta.',
      '.ktttcctttk.',
      '.kttttttttk.',
      '..pppppppp..'
    ]
  },
  {
    id: 'sombr',
    name: 'sombr',
    outfit: 'Shaggy hair & crisp white tee',
    match: ['sombr'],
    colors: { k: '#f0d0b8', h: '#2a1c14', t: '#f4f4f4', p: '#1a1a1a', s: '#111111' },
    head: [
      '...hhhhhh...',
      '..hhhhhhhh..',
      '.hhhhhhhhhh.',
      '.hhhhkkhhhh.',
      'hhkhkkkkhkhh',
      'hhkekkkkekhh',
      'hhkkkkkkkkhh',
      'hh.kkmmkk.hh',
      'h...kkkk...h'
    ],
    torso: [
      'hhkttttttkhh',
      '.kkttttttkk.',
      '.kttttttttk.',
      '..tttttttt..',
      '..pppppppp..'
    ]
  },
  {
    id: 'ariana',
    name: 'Ariana Grande',
    outfit: 'High ponytail & lilac sweater',
    match: ['ariana grande'],
    colors: { k: '#f0c8a0', h: '#5a3a24', m: '#d06080', t: '#c8a8e0', p: '#f2ecf2', s: '#d8d0e0' },
    head: [
      '....hhhh....',
      '.....hhh....',
      '..hhhhhhhh..',
      '.hhhhhhhhhh.',
      '.hkkkkkkkkh.',
      '.keekkkkeek.',
      '..kkkkkkkk..',
      '..kkkmmkkk..',
      '...kkkkkk...'
    ],
    torso: [
      '..tttttttt..',
      '.tttttttttt.',
      'tttttttttttt',
      'kttttttttttk',
      '.tttttttttt.'
    ]
  },
  {
    id: 'drake',
    name: 'Drake',
    outfit: 'Hotline Bling red puffer',
    match: ['drake'],
    colors: { k: '#a67250', h: '#161210', M: '#161210', t: '#cc242c', T: '#adb2ba', a: '#96161e', p: '#3f5f8a', s: '#c88d3a' },
    head: [
      '............',
      '...hhhhhh...',
      '..hhhhhhhh..',
      '.hhhhhhhhhh.',
      '.hkkkkkkkkh.',
      '.kkekkkkekk.',
      '..kkkkkkkk..',
      '..MkkmmkkM..',
      '...MMMMMM...'
    ],
    torso: [
      '..ttTTTTtt..',
      '.tttTTTTttt.',
      '.taaaTTaaat.',
      '.kttttttttk.',
      '..pppppppp..'
    ]
  },
  {
    id: 'charlie-puth',
    name: 'Charlie Puth',
    outfit: 'Denim jacket & white tee',
    match: ['charlie puth'],
    colors: { k: '#f2cbb0', h: '#5c3c26', H: '#7d563a', t: '#3b649c', T: '#6088c2', A: '#f4f4f4', p: '#1e222b', s: '#f2f2f2' },
    head: [
      '...hHhhHh...',
      '..hHhHhHhh..',
      '.hhhhhhhhhh.',
      '.hhkkkkkkhh.',
      '.hkkkkkkkkh.',
      '.kkekkkkekk.',
      '..kkkkkkkk..',
      '..kkkmmkkk..',
      '...kkkkkk...'
    ],
    torso: [
      '..tTAAAATt..',
      '.ttTAAAATtt.',
      '.tttAAAAttt.',
      '.kttAAAAttk.',
      '..pppppppp..'
    ]
  },
  {
    id: 'nf',
    name: 'NF',
    outfit: 'Black cap, hoodie & Timbs',
    match: ['nf'],
    colors: { k: '#edd0bc', h: '#2e241e', a: '#141418', A: '#2d2d36', M: '#1e1e24', t: '#1a1a20', T: '#3c3c46', p: '#16161c', s: '#c48a38' },
    head: [
      '............',
      '...aaaaaa...',
      '..aaaaaaaa..',
      '.AAAAAAAAAA.',
      '.hkkkkkkkkh.',
      '.kkekkkkekk.',
      '.kMkkkkkkMk.',
      '..kkMmmMkk..',
      '...kkkkkk...'
    ],
    torso: [
      '..ttTTTTtt..',
      '.tttTttTttt.',
      '.tttttttttt.',
      '.kttTTTTttk.',
      '..pppppppp..'
    ]
  },
  {
    id: 'esdeekid',
    name: 'EsDeeKid',
    outfit: 'Black balaclava & streetwear',
    match: ['esdeekid', 'esdee kid', 'esdee'],
    colors: { k: '#e8c4a8', a: '#141418', A: '#2d2d38', t: '#1b1b22', T: '#dcdce6', c: '#e2e8f0', p: '#15151a', s: '#2a2a32' },
    head: [
      '............',
      '...aaaaaa...',
      '..aaaaaaaa..',
      '.aaaaaaaaaa.',
      '.aaAaaaaAaa.',
      '.akekaakeka.',
      '.aaaaaaaaaa.',
      '..aaAAAAaa..',
      '...aaaaaa...'
    ],
    torso: [
      '..aaTTTTaa..',
      '.tttccccttt.',
      '.ttTccccTtt.',
      '.ktttTTtttk.',
      '..pppppppp..'
    ]
  },
  {
    id: 'rauf-faik',
    name: 'Rauf & Faik',
    outfit: 'Camel coat & black hoodie',
    match: ['rauf & faik', 'rauf and faik', 'rauf faik'],
    colors: { k: '#dfb594', h: '#1a1514', M: '#3a2b24', t: '#b89872', T: '#1a1a20', c: '#dce2ea', p: '#1b1b20', s: '#f2f2f2' },
    head: [
      '............',
      '...hhhhhh...',
      '..hhhhhhhh..',
      '.hhhhhhhhhh.',
      '.hkkkkkkkkh.',
      '.kkekkkkekk.',
      '..kkkkkkkk..',
      '..kMkmmkMk..',
      '...MMMMMM...'
    ],
    torso: [
      '..ttTTTTtt..',
      '.tttTccTttt.',
      '.tttTTTTttt.',
      '.kttTTTTttk.',
      '..pppppppp..'
    ]
  },
  {
    id: 'coldplay',
    name: 'Coldplay',
    outfit: 'Viva La Vida military jacket',
    match: ['coldplay', 'chris martin'],
    colors: { k: '#f2ccb0', h: '#5a402c', H: '#7a5a40', M: '#8a6c56', t: '#1f293d', T: '#e6be48', a: '#d62839', p: '#263042', s: '#1c1c22' },
    head: [
      '...hHhhHh...',
      '..hhhhhhhh..',
      '.hhhhhhhhhh.',
      '.hhkkkkkkhh.',
      '.hkkkkkkkkh.',
      '.kkekkkkekk.',
      '..kkkkkkkk..',
      '..kMkmmkMk..',
      '...kkkkkk...'
    ],
    torso: [
      '..TTttttTT..',
      '.tttTTTTttt.',
      '.atttTTttta.',
      '.ktttTTtttk.',
      '..pppppppp..'
    ]
  },
  {
    id: 'tv-girl',
    name: 'TV Girl',
    outfit: 'Pink & blue retro knit',
    match: ['tv girl'],
    colors: { k: '#f2ccb4', h: '#241820', g: '#111118', t: '#ff2e88', T: '#2563eb', A: '#fff0f7', p: '#181a28', s: '#141418' },
    head: [
      '............',
      '...hhhhhh...',
      '..hhhhhhhh..',
      '.hhhhhhhhhh.',
      '.hkkkkkkkkh.',
      '.kggggggggk.',
      '..kkkkkkkk..',
      '..kkkmmkkk..',
      '...kkkkkk...'
    ],
    torso: [
      '..ttAAAATT..',
      '.ttttTTTTTT.',
      '.ttttTTTTTT.',
      '.ktttTTTTtk.',
      '..pppppppp..'
    ]
  },
  {
    id: 'martin-garrix',
    name: 'Martin Garrix',
    outfit: 'STMPD + tee & headphones',
    match: ['martin garrix'],
    colors: { k: '#f2ccb0', h: '#5e4028', H: '#7d593c', a: '#e8ecf2', A: '#2d323e', t: '#141418', T: '#f2f2f2', p: '#1d1d24', s: '#f2f2f2' },
    head: [
      '..h.hhhh.h..',
      '..hHhhhhHh..',
      '.hhhhhhhhhh.',
      '.hkkkkkkkkh.',
      '.hkkkkkkkkh.',
      '.kkekkkkekk.',
      '..kkkkkkkk..',
      '..kkkmmkkk..',
      '...kkkkkk...'
    ],
    torso: [
      '..aAttttAa..',
      '.ttttTttttt.',
      '.tttTTTtttt.',
      '.ktttTttttk.',
      '..pppppppp..'
    ]
  }
];

const BY_ID = new Map(AVATARS.map((a) => [a.id, a]));

export const AVATAR_OUTLINE = '#120a0e';

export function getAvatar(id) {
  return BY_ID.get(id) || null;
}

const norm = (name) =>
  String(name || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/^the\s+/, '')
    .trim();

// First avatar matching any credited artist (features count too), or null
export function matchAvatar(artistNames) {
  const names = (artistNames || []).map(norm).filter(Boolean);
  for (const name of names) {
    const hit = AVATARS.find((a) => a.match.some((m) => norm(m) === name));
    if (hit) return hit.id;
  }
  return null;
}

// Rows + colour map for one frame. legs: 'stand' | 'walkA' | 'walkB'
export function avatarFrames(id, { legs = 'stand', blink = false } = {}) {
  const avatar = getAvatar(id);
  if (!avatar) return null;
  const head = blink ? avatar.head.map((r) => r.replace(/e/g, 'k')) : avatar.head;
  const rows = [...head, ...avatar.torso, ...(LEGS[legs] || LEGS.stand)];
  const colors = { ...BASE_COLORS, M: avatar.colors.h, ...avatar.colors };
  return { rows, colors };
}

// Draw an avatar onto any 2D context at an integer scale, with a 1px outline
export function paintAvatar(ctx, id, x, y, scale = 1, frame = {}) {
  const f = avatarFrames(id, frame);
  if (!f) return;
  const filled = new Set();
  f.rows.forEach((row, ry) => {
    for (let rx = 0; rx < row.length; rx++) if (f.colors[row[rx]]) filled.add(`${rx},${ry}`);
  });
  ctx.fillStyle = AVATAR_OUTLINE;
  filled.forEach((key) => {
    const [rx, ry] = key.split(',').map(Number);
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      if (!filled.has(`${rx + dx},${ry + dy}`)) ctx.fillRect(x + (rx + dx) * scale, y + (ry + dy) * scale, scale, scale);
    }
  });
  f.rows.forEach((row, ry) => {
    for (let rx = 0; rx < row.length; rx++) {
      const c = f.colors[row[rx]];
      if (c) {
        ctx.fillStyle = c;
        ctx.fillRect(x + rx * scale, y + ry * scale, scale, scale);
      }
    }
  });
}

const CAT_POSES = {
  stand: [
    '..........f.....f.',
    '.........fef...fef',
    '.bf.......fffffff.',
    'ff.......fffffffff',
    'ff.......fwyfffwyf',
    '.ff......fyyfnfyyf',
    '..ssffffffrffmffr.',
    '..fffffffffccgccf.',
    '..ffffbbbbbbbffff.',
    '...fffff....ffff..',
    '...fff.......fff..',
    '...ppp.......ppp..'
  ],
  stretch: [
    '..........f.....f.',
    '.........fef...fef',
    '..........fffffff.',
    '.........fffffffff',
    '.........fwyfffwyf',
    '.bsss....fyyfnfyyf',
    '..sfffffffrffmffr.',
    '...ffffffffccgccf.',
    '..ffffbbbbbbffff..',
    '.fff..........fff.',
    'ppp............ppp'
  ],
  tuck: [
    '..........f.....f.',
    '.........fef...fef',
    '.bf.......fffffff.',
    'ff.......fffffffff',
    'ff.......fwyfffwyf',
    '.ff......fyyfnfyyf',
    '..ssffffffrffmffr.',
    '..fffffffffccgccf.',
    '...fffbbbbbbffff..',
    '....pp......pp....'
  ]
};

export function catFrames({ pose = 'stand', blink = false, accent = '#ff8da1', accent2 = '#ffd180', fur = '#fff0f3', outline = '#120a0e' } = {}) {
  const base = CAT_POSES[pose] || CAT_POSES.stand;
  const rows = blink ? base.map((r, i) => (i === 4 ? r.replace(/[wy]/g, 'f') : r)) : base;
  const colors = {
    f: fur,
    s: mixHex(fur, outline, 0.28),
    e: accent,
    w: '#ffffff',
    y: outline,
    n: accent,
    r: mixHex(fur, accent, 0.45),
    c: accent2,
    g: mixHex(accent2, '#ffffff', 0.5),
    m: outline,
    b: mixHex(fur, '#ffffff', 0.6),
    p: accent
  };
  return { rows, colors };
}

// Draw the timeline pixel cat onto a 2D context for UI previews
export function paintCat(ctx, x, y, scale = 2, { step = false, blink = false, accent = '#ff8da1', accent2 = '#ffd180', fur = '#fff0f3', outline = '#120a0e' } = {}) {
  const pose = step ? 'tuck' : 'stand';
  const { rows, colors } = catFrames({ pose, blink, accent, accent2, fur, outline });
  const filled = new Set();
  rows.forEach((row, ry) => {
    for (let rx = 0; rx < row.length; rx++) if (colors[row[rx]]) filled.add(`${rx},${ry}`);
  });
  ctx.fillStyle = outline;
  filled.forEach((key) => {
    const [rx, ry] = key.split(',').map(Number);
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      if (!filled.has(`${rx + dx},${ry + dy}`)) ctx.fillRect(x + (rx + dx) * scale, y + (ry + dy) * scale, scale, scale);
    }
  });
  rows.forEach((row, ry) => {
    for (let rx = 0; rx < row.length; rx++) {
      const c = colors[row[rx]];
      if (c) {
        ctx.fillStyle = c;
        ctx.fillRect(x + rx * scale, y + ry * scale, scale, scale);
      }
    }
  });
  // Whiskers along the curved cheek
  ctx.fillStyle = outline;
  ctx.fillRect(x + 19 * scale, y + 4 * scale, scale, scale);
  ctx.fillRect(x + 18 * scale, y + 6 * scale, scale, scale);
}
