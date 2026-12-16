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

const DANCE_LEGS = {
  stand:  ['....ppp..ppp....', '....ppp..ppp....', '....sss..sss....'],
  walkA:  ['....ppp..ppp....', '...ppp....ppp...', '...sss....sss...'],
  walkB:  ['.....pppppp.....', '......pppp......', '......ssss......'],
  wide:   ['...ppp....ppp...', '..ppp......ppp..', '..sss......sss..'],
  stepL:  ['...ppp..ppp.....', '..ppp....ppp....', '..sss....sss....'],
  stepR:  ['.....ppp..ppp...', '....ppp....ppp..', '....sss....sss..'],
  kickL:  ['..pp.....ppp....', '.ss......ppp....', '.........sss....'],
  kickR:  ['....ppp.....pp..', '....ppp......ss.', '....sss.........'],
  moonL:  ['...ppp...ppp....', '..ppp.....pp....', '..sss......ss...'],
  moonR:  ['....ppp...ppp...', '....pp.....ppp..', '...ss......sss..'],
  squat:  ['................', '..pppp....pppp..', '..sss......sss..'],
  jump:   ['...ppp....ppp...', '..ss........ss..', '................'],
  crossL: ['....ppppppp.....', '.....pp.pp......', '....ss...ss.....'],
  crossR: ['.....ppppppp....', '......pp.pp.....', '.....ss...ss....'],
  twistL: ['...ppp..ppp.....', '....ppp..ppp....', '...sss....sss...'],
  twistR: ['.....ppp..ppp...', '....ppp..ppp....', '....sss....sss..'],
  spin:   ['......pppp......', '......pppp......', '......ssss......']
};

const BASE_COLORS = {
  e: '#1a1214',
  m: '#a0524a',
  g: '#111111',
  c: '#f2c14e',
  s: '#202020',
  Q: '#262630',
  W: '#fff8d6'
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
    outfit: 'Leather coat, rose, red shades & chains',
    match: ['chase atlantic'],
    colors: {
      k: '#e8c2a4',
      h: '#141014',
      H: '#4a2030',
      g: '#d91e48',
      m: '#9e4a52',
      t: '#161418',
      T: '#2d2630',
      a: '#d91e48',
      c: '#e2e8f0',
      p: '#121014',
      s: '#0d0b0e'
    },
    head: [
      '..h.hhhh.h..',
      '.hHhhhhhhHh.',
      '.hhhhhhhhhh.',
      'hhHkkkkkkHhh',
      'hhkkkkkkkkhh',
      'hhgggkkggghh',
      '.hkkkkkkkkh.',
      '..kkkmmkkk..',
      '...kkkkkk...'
    ],
    torso: [
      '..tTkkkkTt..',
      '.ttckcckctt.',
      '.ttakcckTtt.',
      '.kttkkkkttk.',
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
  },
  {
    id: 'chainsmokers',
    name: 'The Chainsmokers',
    outfit: 'Backwards cap, bomber & white tee',
    match: ['the chainsmokers', 'chainsmokers'],
    colors: { k: '#f0c8a8', h: '#4a3222', a: '#1c2434', A: '#2f3d57', t: '#1e222b', T: '#f2f2f2', c: '#d8dee9', p: '#202632', s: '#f2f2f2' },
    head: [
      '............',
      '...aaaaaa...',
      '..aaaaaaaa..',
      '.aaaaaaaaAA.',
      '.hkkkkkkkkh.',
      '.kkekkkkekk.',
      '..kkkkkkkk..',
      '..kkkmmkkk..',
      '...kkkkkk...'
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
    id: 'alan-walker',
    name: 'Alan Walker',
    outfit: 'Black hoodie & signature face mask',
    match: ['alan walker'],
    colors: { k: '#f0ccb4', h: '#7a5a3a', t: '#111216', T: '#242730', a: '#17191e', A: '#e2e8f0', c: '#cbd5e1', p: '#14161b', s: '#1c1f26' },
    head: [
      '...tttttt...',
      '..tttttttt..',
      '.tttTTTTttt.',
      '.tthhhhhhtt.',
      '.tkkkkkkkkt.',
      '.tkekkkkekT.',
      '.taaaaaaaaT.',
      '..aaAAAAaa..',
      '...aaaaaa...'
    ],
    torso: [
      '..ttTTTTtt..',
      '.tttcAActtt.',
      '.tttAAAAttt.',
      '.kttttttttk.',
      '..pppppppp..'
    ]
  },
  {
    id: 'eminem',
    name: 'Eminem',
    outfit: 'Bleached hair, grey hoodie & chain',
    match: ['eminem', 'slim shady', 'marshall mathers'],
    colors: { k: '#f2ccb4', h: '#f3d97d', H: '#e0be55', M: '#c8b08a', t: '#5c6472', T: '#f4f4f4', c: '#d8dee9', p: '#20242c', s: '#f2f2f2' },
    head: [
      '............',
      '...hhhhhh...',
      '..hhHhhHhh..',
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
      '.tttcTTcttt.',
      '.kttTTTTttk.',
      '..pppppppp..'
    ]
  },
  {
    id: 'daft-punk',
    name: 'Daft Punk',
    outfit: 'Gold robot helmet & black YSL suit',
    match: ['daft punk', 'draft punk', 'thomas bangalter'],
    colors: { k: '#d8dee9', a: '#eab308', A: '#fef08a', g: '#0d0f14', c: '#ff3864', m: '#38bdf8', H: '#cbd5e1', t: '#141418', T: '#f8fafc', p: '#111216', s: '#0d0e12' },
    head: [
      '...aaaaaa...',
      '..aAAaaaaa..',
      '.aAAaaaaaaa.',
      '.agggggggga.',
      '.agccmmccga.',
      '.agggggggga.',
      '.aaaaaaaaaa.',
      '..aaaaaaaa..',
      '...aaaaaa...'
    ],
    torso: [
      '..ttTTTTtt..',
      '.tttTttTttt.',
      '.tttTttTttt.',
      '.HttTTTTttH.',
      '..pppppppp..'
    ]
  },
  {
    id: 'daft-punk-silver',
    name: 'Daft Punk Silver',
    outfit: 'Silver robot helmet & black suit',
    match: ['daft punk', 'draft punk', 'guy-manuel', 'guy manuel'],
    colors: { k: '#d8dee9', a: '#94a3b8', A: '#f8fafc', g: '#0b0d12', c: '#ff3864', m: '#38bdf8', H: '#e2e8f0', t: '#141418', T: '#f8fafc', p: '#111216', s: '#0d0e12' },
    head: [
      '...AAAAAA...',
      '..AaAAAAAa..',
      '.aAAAAAAAAA.',
      '.agggggggga.',
      '.agccmmccga.',
      '.agggggggga.',
      '.aAAAAAAAAa.',
      '..aaaaaaaa..',
      '...aaaaaa...'
    ],
    torso: [
      '..ttTTTTtt..',
      '.tttTttTttt.',
      '.tttTttTttt.',
      '.HttTTTTttH.',
      '..pppppppp..'
    ]
  },
  {
    id: 'michael-jackson',
    name: 'Michael Jackson',
    outfit: 'Fedora, sequin jacket & white glove',
    match: ['michael jackson', 'michael jacson', 'mj'],
    colors: { k: '#c4a574', h: '#1a120e', m: '#8d5344', a: '#141414', A: '#3a3a42', t: '#1c1c22', T: '#d8d8e0', H: '#f7f7f7', p: '#121214', s: '#0c0c0e' },
    head: [
      '...aaaaaa...',
      '..aaaaaaaa..',
      '.aaaAAAAaaa.',
      'aaaaaaaaaaaa',
      '.hhkkkkkkhh.',
      '.hkekkkkekh.',
      '..hkkkkkkh..',
      '..kkmmmmkk..',
      '...kkkkkk...'
    ],
    torso: [
      '..ttTtTttt..',
      '.tttTtTtttt.',
      '.ttTtTtTttt.',
      '.kttttttttH.',
      '..pppppppp..'
    ]
  }
];

const DANCE_W = 16;
const DANCE_H = 19;

const ARM_STYLES = {
  lana: { L: { u: 'k', f: 'k', h: 'k' }, R: { u: 'k', f: 'k', h: 'k' } },
  'dua-lipa': { L: { u: 'k', f: 'k', h: 'k' }, R: { u: 'k', f: 'k', h: 'k' } },
  sombr: { L: { u: 'k', f: 'k', h: 'k' }, R: { u: 'k', f: 'k', h: 'k' } },
  neighbourhood: { L: { u: 't', f: 'k', h: 'k' }, R: { u: 't', f: 'k', h: 'k' } },
  'tory-lanez': { L: { u: 't', f: 'k', h: 'k' }, R: { u: 't', f: 'k', h: 'k' } },
  'doja-cat': { L: { u: 't', f: 'k', h: 'k' }, R: { u: 't', f: 'k', h: 'k' } },
  'tame-impala': { L: { u: 't', f: 'k', h: 'k' }, R: { u: 't', f: 'k', h: 'k' } },
  travis: { L: { u: 't', f: 'k', h: 'k' }, R: { u: 't', f: 'k', h: 'k' } },
  'post-malone': { L: { u: 't', f: 'k', h: 'k' }, R: { u: 't', f: 'k', h: 'k' } },
  'metro-boomin': { L: { u: 't', f: 'k', h: 'k' }, R: { u: 't', f: 'k', h: 'k' } },
  'martin-garrix': { L: { u: 't', f: 'k', h: 'k' }, R: { u: 't', f: 'k', h: 'k' } },
  bieber: { L: { u: 't', f: 'A', h: 'k' }, R: { u: 't', f: 'A', h: 'k' } },
  'tv-girl': { L: { u: 't', f: 't', h: 'k' }, R: { u: 'T', f: 'T', h: 'k' } },
  'daft-punk': { L: { u: 't', f: 't', h: 'H' }, R: { u: 't', f: 't', h: 'H' } },
  'daft-punk-silver': { L: { u: 't', f: 't', h: 'H' }, R: { u: 't', f: 't', h: 'H' } },
  'michael-jackson': { L: { u: 't', f: 't', h: 'k' }, R: { u: 't', f: 'H', h: 'H' } }
};
const DEFAULT_ARMS = { L: { u: 't', f: 't', h: 'k' }, R: { u: 't', f: 't', h: 'k' } };

// Iconic 8-beat choreography for each of the 32 avatars
const DANCES = {
  weeknd: {
    name: 'Moonwalk & Spin',
    fps: 6.0,
    frames: [
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'chest', armR: 'back', legs: 'moonL' },
      { hx: -1, hy: 0, tx: -1, ty: 0, lx: -1, ly: 0, armL: 'chest', armR: 'low', legs: 'moonR' },
      { hx: -1, hy: 1, tx: -1, ty: 1, lx: -1, ly: 0, armL: 'hat', armR: 'back', legs: 'moonL' },
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'out', armR: 'chest', legs: 'moonR' },
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'down', armR: 'down', legs: 'spin', turn: true },
      { hx: 1, hy: 0, tx: 1, ty: 0, lx: 1, ly: 0, armL: 'chest', armR: 'back', legs: 'moonL', flip: true },
      { hx: 1, hy: 1, tx: 1, ty: 1, lx: 1, ly: 0, armL: 'hat', armR: 'low', legs: 'moonR', flip: true },
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'down', armR: 'down', legs: 'spin', turn: true, flip: true }
    ]
  },
  joji: {
    name: 'Slow Dancing Sway',
    fps: 3.6,
    frames: [
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'chest', armR: 'down', legs: 'stand' },
      { hx: -1, hy: 0, tx: -1, ty: 0, lx: 0, ly: 0, armL: 'chest', armR: 'low', legs: 'stepL' },
      { hx: -1, hy: -1, tx: -1, ty: 0, lx: 0, ly: 0, armL: 'chest', armR: 'wave', legs: 'stepL' },
      { hx: 0, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'chest', armR: 'down', legs: 'squat' },
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'mic', armR: 'down', legs: 'stand', prop: 'micL' },
      { hx: 1, hy: 0, tx: 1, ty: 0, lx: 0, ly: 0, armL: 'mic', armR: 'out', legs: 'stepR', prop: 'micL' },
      { hx: 1, hy: -1, tx: 1, ty: 0, lx: 0, ly: 0, armL: 'down', armR: 'upOut', legs: 'stepR' },
      { hx: 0, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'down', armR: 'chest', legs: 'squat' }
    ]
  },
  bieber: {
    name: 'Pop Two-Step & Pop',
    fps: 6.0,
    frames: [
      { hx: 0, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'pump', armR: 'hip', legs: 'squat' },
      { hx: -1, hy: 0, tx: -1, ty: 0, lx: -1, ly: 0, armL: 'upOut', armR: 'chest', legs: 'stepL' },
      { hx: 0, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'chest', armR: 'pump', legs: 'crossL' },
      { hx: 1, hy: 0, tx: 1, ty: 0, lx: 0, ly: 0, armL: 'hip', armR: 'point', legs: 'kickR' },
      { hx: 0, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'hip', armR: 'pump', legs: 'squat' },
      { hx: 1, hy: 0, tx: 1, ty: 0, lx: 1, ly: 0, armL: 'chest', armR: 'upOut', legs: 'stepR' },
      { hx: 0, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'pump', armR: 'chest', legs: 'crossR' },
      { hx: -1, hy: 0, tx: -1, ty: 0, lx: 0, ly: 0, armL: 'point', armR: 'hip', legs: 'kickL' }
    ]
  },
  'chase-atlantic': {
    name: 'Rock Lean & Hair Whip',
    fps: 5.5,
    frames: [
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'mic', armR: 'low', legs: 'wide', prop: 'micL' },
      { hx: -1, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'mic', armR: 'back', legs: 'squat', prop: 'micL' },
      { hx: 1, hy: 0, tx: 1, ty: 0, lx: 0, ly: 0, armL: 'mic', armR: 'out', legs: 'wide', prop: 'micL' },
      { hx: 0, hy: 1, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'mic', armR: 'upOut', legs: 'stepR', prop: 'micL' },
      { hx: 1, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'mic', armR: 'back', legs: 'squat', prop: 'micL' },
      { hx: -1, hy: 0, tx: -1, ty: 0, lx: 0, ly: 0, armL: 'out', armR: 'mic', legs: 'stepL', prop: 'micR' },
      { hx: 0, hy: -1, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'upOut', armR: 'mic', legs: 'wide', prop: 'micR' },
      { hx: 0, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'low', armR: 'mic', legs: 'squat', prop: 'micR' }
    ]
  },
  neighbourhood: {
    name: 'Pocket Heel-Rock',
    fps: 4.5,
    frames: [
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'hip', armR: 'hip', legs: 'stand' },
      { hx: -1, hy: 1, tx: -1, ty: 0, lx: 0, ly: 0, armL: 'hip', armR: 'low', legs: 'moonL' },
      { hx: -1, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'hip', armR: 'hip', legs: 'stand' },
      { hx: 0, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'low', armR: 'hip', legs: 'squat' },
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'hip', armR: 'hip', legs: 'stand' },
      { hx: 1, hy: 1, tx: 1, ty: 0, lx: 0, ly: 0, armL: 'low', armR: 'hip', legs: 'moonR' },
      { hx: 1, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'hip', armR: 'wave', legs: 'stepR' },
      { hx: 0, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'hip', armR: 'hip', legs: 'squat' }
    ]
  },
  'tory-lanez': {
    name: '80s Synth Bounce',
    fps: 6.2,
    frames: [
      { hx: 0, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'pump', armR: 'pump', legs: 'squat' },
      { hx: -1, hy: 0, tx: -1, ty: 0, lx: -1, ly: 0, armL: 'pump', armR: 'chest', legs: 'stepL' },
      { hx: -1, hy: 1, tx: -1, ty: 1, lx: -1, ly: 0, armL: 'upOut', armR: 'pump', legs: 'squat' },
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'chest', armR: 'chest', legs: 'walkB' },
      { hx: 0, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'pump', armR: 'pump', legs: 'squat' },
      { hx: 1, hy: 0, tx: 1, ty: 0, lx: 1, ly: 0, armL: 'chest', armR: 'pump', legs: 'stepR' },
      { hx: 1, hy: 1, tx: 1, ty: 1, lx: 1, ly: 0, armL: 'pump', armR: 'upOut', legs: 'squat' },
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'wave', armR: 'wave', legs: 'wide' }
    ]
  },
  'doja-cat': {
    name: 'Say So Cat-Paw Combo',
    fps: 6.2,
    frames: [
      { hx: -1, hy: 0, tx: -1, ty: 0, lx: 0, ly: 0, armL: 'cheek', armR: 'hip', legs: 'stepL' },
      { hx: 1, hy: 0, tx: 1, ty: 0, lx: 0, ly: 0, armL: 'hip', armR: 'cheek', legs: 'stepR' },
      { hx: 0, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'pump', armR: 'pump', legs: 'squat' },
      { hx: -1, hy: 0, tx: -1, ty: 0, lx: 0, ly: 0, armL: 'upOut', armR: 'hip', legs: 'kickR' },
      { hx: 1, hy: 0, tx: 1, ty: 0, lx: 0, ly: 0, armL: 'cheek', armR: 'cheek', legs: 'crossL' },
      { hx: -1, hy: 0, tx: -1, ty: 0, lx: 0, ly: 0, armL: 'hip', armR: 'wave', legs: 'stepL' },
      { hx: 0, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'chest', armR: 'chest', legs: 'squat' },
      { hx: 1, hy: 0, tx: 1, ty: 0, lx: 0, ly: 0, armL: 'hip', armR: 'upOut', legs: 'kickL' }
    ]
  },
  lana: {
    name: 'Dreamy Waltz & Twirl',
    fps: 3.8,
    frames: [
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'wave', armR: 'wave', legs: 'stand' },
      { hx: -1, hy: 0, tx: -1, ty: 0, lx: -1, ly: 0, armL: 'out', armR: 'wave', legs: 'stepL' },
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'down', armR: 'down', legs: 'spin', turn: true },
      { hx: 1, hy: 0, tx: 1, ty: 0, lx: 1, ly: 0, armL: 'wave', armR: 'out', legs: 'stepR', flip: true },
      { hx: 0, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'chest', armR: 'wave', legs: 'squat', flip: true },
      { hx: 1, hy: 0, tx: 1, ty: 0, lx: 1, ly: 0, armL: 'out', armR: 'upOut', legs: 'stepR', flip: true },
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'down', armR: 'down', legs: 'spin', turn: true, flip: true },
      { hx: -1, hy: 0, tx: -1, ty: 0, lx: 0, ly: 0, armL: 'upOut', armR: 'chest', legs: 'stand' }
    ]
  },
  'tame-impala': {
    name: 'Psychedelic Synth Groove',
    fps: 4.8,
    frames: [
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'keys', armR: 'keys', legs: 'wide' },
      { hx: -1, hy: 1, tx: -1, ty: 1, lx: 0, ly: 0, armL: 'wave', armR: 'keys', legs: 'squat' },
      { hx: -1, hy: 0, tx: -1, ty: 0, lx: 0, ly: 0, armL: 'upOut', armR: 'chest', legs: 'stepL' },
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'keys', armR: 'wave', legs: 'stand' },
      { hx: 1, hy: 1, tx: 1, ty: 1, lx: 0, ly: 0, armL: 'keys', armR: 'wave', legs: 'squat' },
      { hx: 1, hy: 0, tx: 1, ty: 0, lx: 0, ly: 0, armL: 'chest', armR: 'upOut', legs: 'stepR' },
      { hx: 0, hy: -1, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'wave', armR: 'wave', legs: 'wide' },
      { hx: 0, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'keys', armR: 'keys', legs: 'squat' }
    ]
  },
  billie: {
    name: 'Bad Guy Slouch Stomp',
    fps: 5.5,
    frames: [
      { hx: 0, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'low', armR: 'low', legs: 'wide' },
      { hx: -1, hy: 1, tx: -1, ty: 1, lx: -1, ly: 0, armL: 'hip', armR: 'low', legs: 'stepL' },
      { hx: -1, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'wave', armR: 'hip', legs: 'wide' },
      { hx: 0, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'low', armR: 'low', legs: 'squat' },
      { hx: 1, hy: 1, tx: 1, ty: 1, lx: 1, ly: 0, armL: 'low', armR: 'hip', legs: 'stepR' },
      { hx: 1, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'hip', armR: 'wave', legs: 'wide' },
      { hx: 0, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'chest', armR: 'low', legs: 'crossL' },
      { hx: 0, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'low', armR: 'chest', legs: 'squat' }
    ]
  },
  'dua-lipa': {
    name: 'Disco Point & Spin',
    fps: 6.4,
    frames: [
      { hx: 0, hy: 0, tx: -1, ty: 0, lx: 0, ly: 0, armL: 'hip', armR: 'point', legs: 'stepL', prop: 'sparkleR' },
      { hx: 0, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'hip', armR: 'chest', legs: 'squat' },
      { hx: 0, hy: 0, tx: 1, ty: 0, lx: 0, ly: 0, armL: 'point', armR: 'hip', legs: 'kickR', prop: 'sparkleL' },
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'upOut', armR: 'upOut', legs: 'wide' },
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'hip', armR: 'hip', legs: 'spin', turn: true },
      { hx: 0, hy: 0, tx: 1, ty: 0, lx: 0, ly: 0, armL: 'hip', armR: 'point', legs: 'stepR', flip: true, prop: 'sparkleR' },
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'hip', armR: 'hip', legs: 'spin', turn: true, flip: true },
      { hx: 0, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'out', armR: 'out', legs: 'squat' }
    ]
  },
  travis: {
    name: 'Rage Jump & Headbang',
    fps: 7.0,
    frames: [
      { hx: 0, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'pump', armR: 'mic', legs: 'squat', prop: 'micR' },
      { hx: 0, hy: -2, tx: 0, ty: -2, lx: 0, ly: -2, armL: 'upOut', armR: 'up', legs: 'jump', prop: 'micR' },
      { hx: 0, hy: -1, tx: 0, ty: -1, lx: 0, ly: -1, armL: 'up', armR: 'upOut', legs: 'jump' },
      { hx: -1, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'out', armR: 'mic', legs: 'wide', prop: 'micR' },
      { hx: 1, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'pump', armR: 'upOut', legs: 'squat' },
      { hx: 0, hy: -2, tx: 0, ty: -2, lx: 0, ly: -2, armL: 'up', armR: 'up', legs: 'jump' },
      { hx: -1, hy: 0, tx: -1, ty: 0, lx: 0, ly: 0, armL: 'upOut', armR: 'pump', legs: 'wide' },
      { hx: 1, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'low', armR: 'mic', legs: 'squat', prop: 'micR' }
    ]
  },
  'don-toliver': {
    name: 'Floating Wave Glide',
    fps: 4.8,
    frames: [
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'wave', armR: 'low', legs: 'wide' },
      { hx: -1, hy: 0, tx: -1, ty: 0, lx: 0, ly: 0, armL: 'out', armR: 'wave', legs: 'stepL' },
      { hx: -1, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'wave', armR: 'out', legs: 'squat' },
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'upOut', armR: 'wave', legs: 'stand' },
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'low', armR: 'wave', legs: 'wide' },
      { hx: 1, hy: 0, tx: 1, ty: 0, lx: 0, ly: 0, armL: 'wave', armR: 'out', legs: 'stepR' },
      { hx: 1, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'out', armR: 'wave', legs: 'squat' },
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'wave', armR: 'upOut', legs: 'stand' }
    ]
  },
  'cigarettes-after-sex': {
    name: 'Dream-Pop Slow Sway',
    fps: 3.2,
    frames: [
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'down', armR: 'keys', legs: 'stand' },
      { hx: -1, hy: 0, tx: -1, ty: 0, lx: 0, ly: 0, armL: 'low', armR: 'keys', legs: 'stepL' },
      { hx: -1, hy: 1, tx: -1, ty: 0, lx: 0, ly: 0, armL: 'down', armR: 'chest', legs: 'stand' },
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'keys', armR: 'down', legs: 'stand' },
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'keys', armR: 'low', legs: 'stand' },
      { hx: 1, hy: 0, tx: 1, ty: 0, lx: 0, ly: 0, armL: 'chest', armR: 'low', legs: 'stepR' },
      { hx: 1, hy: 1, tx: 1, ty: 0, lx: 0, ly: 0, armL: 'down', armR: 'down', legs: 'stand' },
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'down', armR: 'keys', legs: 'stand' }
    ]
  },
  'post-malone': {
    name: 'Hat-Tip Two-Step',
    fps: 5.5,
    frames: [
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'hat', armR: 'out', legs: 'wide' },
      { hx: -1, hy: 1, tx: -1, ty: 1, lx: -1, ly: 0, armL: 'upOut', armR: 'upOut', legs: 'stepL' },
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'out', armR: 'hat', legs: 'kickR' },
      { hx: 1, hy: 1, tx: 1, ty: 1, lx: 0, ly: 0, armL: 'pump', armR: 'pump', legs: 'squat' },
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'out', armR: 'out', legs: 'wide' },
      { hx: 1, hy: 1, tx: 1, ty: 1, lx: 1, ly: 0, armL: 'upOut', armR: 'upOut', legs: 'stepR' },
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'hat', armR: 'out', legs: 'kickL' },
      { hx: -1, hy: 1, tx: -1, ty: 1, lx: 0, ly: 0, armL: 'pump', armR: 'pump', legs: 'squat' }
    ]
  },
  'metro-boomin': {
    name: '808 Drop & Head Nod',
    fps: 5.8,
    frames: [
      { hx: 0, hy: 1, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'keys', armR: 'keys', legs: 'wide' },
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'upOut', armR: 'keys', legs: 'wide' },
      { hx: 0, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'pump', armR: 'pump', legs: 'squat' },
      { hx: -1, hy: 0, tx: -1, ty: 0, lx: 0, ly: 0, armL: 'out', armR: 'chest', legs: 'stepL' },
      { hx: 0, hy: 1, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'keys', armR: 'keys', legs: 'wide' },
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'keys', armR: 'upOut', legs: 'wide' },
      { hx: 0, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'pump', armR: 'pump', legs: 'squat' },
      { hx: 1, hy: 0, tx: 1, ty: 0, lx: 0, ly: 0, armL: 'chest', armR: 'out', legs: 'stepR' }
    ]
  },
  sombr: {
    name: 'Indie Mic-Clutch & Reach',
    fps: 5.5,
    frames: [
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'mic', armR: 'low', legs: 'stand', prop: 'micL' },
      { hx: -1, hy: 1, tx: -1, ty: 0, lx: 0, ly: 0, armL: 'mic', armR: 'out', legs: 'stepL', prop: 'micL' },
      { hx: 1, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'mic', armR: 'upOut', legs: 'wide', prop: 'micL' },
      { hx: 0, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'mic', armR: 'chest', legs: 'squat', prop: 'micL' },
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'low', armR: 'mic', legs: 'stand', prop: 'micR' },
      { hx: 1, hy: 1, tx: 1, ty: 0, lx: 0, ly: 0, armL: 'out', armR: 'mic', legs: 'stepR', prop: 'micR' },
      { hx: -1, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'upOut', armR: 'mic', legs: 'wide', prop: 'micR' },
      { hx: 0, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'chest', armR: 'mic', legs: 'squat', prop: 'micR' }
    ]
  },
  ariana: {
    name: 'Ponytail Whip & Snap',
    fps: 6.2,
    frames: [
      { hx: 0, hy: 0, tx: -1, ty: 0, lx: 0, ly: 0, armL: 'hip', armR: 'point', legs: 'stepL' },
      { hx: 0, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'hip', armR: 'cheek', legs: 'squat' },
      { hx: 0, hy: 0, tx: 1, ty: 0, lx: 0, ly: 0, armL: 'point', armR: 'hip', legs: 'kickR' },
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'hip', armR: 'hip', legs: 'spin', turn: true },
      { hx: 0, hy: 0, tx: 1, ty: 0, lx: 0, ly: 0, armL: 'hip', armR: 'upOut', legs: 'stepR', flip: true },
      { hx: 0, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'chest', armR: 'hip', legs: 'squat', flip: true },
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'hip', armR: 'hip', legs: 'spin', turn: true, flip: true },
      { hx: -1, hy: 0, tx: -1, ty: 0, lx: 0, ly: 0, armL: 'wave', armR: 'hip', legs: 'kickL' }
    ]
  },
  drake: {
    name: 'Hotline Bling Shuffle',
    fps: 5.5,
    frames: [
      { hx: 0, hy: 1, tx: -1, ty: 1, lx: -1, ly: 0, armL: 'pump', armR: 'chest', legs: 'twistL' },
      { hx: -1, hy: 0, tx: -1, ty: 0, lx: -1, ly: 0, armL: 'hat', armR: 'pump', legs: 'stepL' },
      { hx: 0, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'pump', armR: 'pump', legs: 'squat' },
      { hx: 1, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'chest', armR: 'point', legs: 'crossR' },
      { hx: 0, hy: 1, tx: 1, ty: 1, lx: 1, ly: 0, armL: 'chest', armR: 'pump', legs: 'twistR' },
      { hx: 1, hy: 0, tx: 1, ty: 0, lx: 1, ly: 0, armL: 'pump', armR: 'hat', legs: 'stepR' },
      { hx: 0, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'pump', armR: 'pump', legs: 'squat' },
      { hx: -1, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'point', armR: 'chest', legs: 'crossL' }
    ]
  },
  'charlie-puth': {
    name: 'Funky Air-Keys & Snap',
    fps: 6.0,
    frames: [
      { hx: -1, hy: 1, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'keys', armR: 'keys', legs: 'stepL' },
      { hx: 0, hy: 0, tx: -1, ty: 0, lx: 0, ly: 0, armL: 'point', armR: 'keys', legs: 'stand' },
      { hx: 1, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'keys', armR: 'keys', legs: 'squat' },
      { hx: 0, hy: 0, tx: 1, ty: 0, lx: 0, ly: 0, armL: 'keys', armR: 'point', legs: 'stepR' },
      { hx: 1, hy: 1, tx: 1, ty: 0, lx: 0, ly: 0, armL: 'keys', armR: 'keys', legs: 'twistR' },
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'wave', armR: 'wave', legs: 'wide' },
      { hx: -1, hy: 1, tx: -1, ty: 1, lx: 0, ly: 0, armL: 'keys', armR: 'keys', legs: 'squat' },
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'pump', armR: 'point', legs: 'kickL' }
    ]
  },
  nf: {
    name: 'Timbs Stomp & Cadence',
    fps: 6.0,
    frames: [
      { hx: 0, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'mic', armR: 'pump', legs: 'wide', prop: 'micL' },
      { hx: -1, hy: 1, tx: -1, ty: 0, lx: -1, ly: 0, armL: 'mic', armR: 'out', legs: 'stepL', prop: 'micL' },
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'mic', armR: 'upOut', legs: 'wide', prop: 'micL' },
      { hx: 1, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'mic', armR: 'chest', legs: 'squat', prop: 'micL' },
      { hx: 0, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'pump', armR: 'mic', legs: 'wide', prop: 'micR' },
      { hx: 1, hy: 1, tx: 1, ty: 0, lx: 1, ly: 0, armL: 'out', armR: 'mic', legs: 'stepR', prop: 'micR' },
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'upOut', armR: 'mic', legs: 'wide', prop: 'micR' },
      { hx: -1, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'chest', armR: 'mic', legs: 'squat', prop: 'micR' }
    ]
  },
  esdeekid: {
    name: 'Shoulder-Dip Shuffle',
    fps: 6.8,
    frames: [
      { hx: -1, hy: 1, tx: -1, ty: 1, lx: 0, ly: 0, armL: 'low', armR: 'pump', legs: 'crossL' },
      { hx: -1, hy: 0, tx: -1, ty: 0, lx: -1, ly: 0, armL: 'hip', armR: 'wave', legs: 'stepL' },
      { hx: 0, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'pump', armR: 'chest', legs: 'squat' },
      { hx: 1, hy: 0, tx: 1, ty: 0, lx: 0, ly: 0, armL: 'wave', armR: 'hip', legs: 'kickR' },
      { hx: 1, hy: 1, tx: 1, ty: 1, lx: 0, ly: 0, armL: 'pump', armR: 'low', legs: 'crossR' },
      { hx: 1, hy: 0, tx: 1, ty: 0, lx: 1, ly: 0, armL: 'wave', armR: 'hip', legs: 'stepR' },
      { hx: 0, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'chest', armR: 'pump', legs: 'squat' },
      { hx: -1, hy: 0, tx: -1, ty: 0, lx: 0, ly: 0, armL: 'hip', armR: 'wave', legs: 'kickL' }
    ]
  },
  'rauf-faik': {
    name: 'Coat-Sway Ballad Step',
    fps: 4.5,
    frames: [
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'chest', armR: 'low', legs: 'stand' },
      { hx: -1, hy: 0, tx: -1, ty: 0, lx: -1, ly: 0, armL: 'out', armR: 'chest', legs: 'stepL' },
      { hx: -1, hy: 1, tx: -1, ty: 0, lx: 0, ly: 0, armL: 'wave', armR: 'down', legs: 'stand' },
      { hx: 0, hy: 0, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'chest', armR: 'chest', legs: 'squat' },
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'low', armR: 'chest', legs: 'stand' },
      { hx: 1, hy: 0, tx: 1, ty: 0, lx: 1, ly: 0, armL: 'chest', armR: 'out', legs: 'stepR' },
      { hx: 1, hy: 1, tx: 1, ty: 0, lx: 0, ly: 0, armL: 'down', armR: 'wave', legs: 'stand' },
      { hx: 0, hy: 0, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'low', armR: 'low', legs: 'squat' }
    ]
  },
  coldplay: {
    name: 'Stadium Leap & Windmill',
    fps: 6.5,
    frames: [
      { hx: 0, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'low', armR: 'upOut', legs: 'squat' },
      { hx: 0, hy: -2, tx: 0, ty: -2, lx: 0, ly: -2, armL: 'upOut', armR: 'upOut', legs: 'jump' },
      { hx: -1, hy: 0, tx: -1, ty: 0, lx: -1, ly: 0, armL: 'out', armR: 'up', legs: 'stepL' },
      { hx: 1, hy: 0, tx: 1, ty: 0, lx: 1, ly: 0, armL: 'up', armR: 'out', legs: 'stepR' },
      { hx: 0, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'upOut', armR: 'low', legs: 'squat' },
      { hx: 0, hy: -2, tx: 0, ty: -2, lx: 0, ly: -2, armL: 'up', armR: 'up', legs: 'jump' },
      { hx: 1, hy: 0, tx: 1, ty: 0, lx: 0, ly: 0, armL: 'upOut', armR: 'out', legs: 'kickR' },
      { hx: -1, hy: 0, tx: -1, ty: 0, lx: 0, ly: 0, armL: 'out', armR: 'upOut', legs: 'kickL' }
    ]
  },
  'tv-girl': {
    name: 'Retro 60s Twist',
    fps: 5.5,
    frames: [
      { hx: 0, hy: 0, tx: -1, ty: 0, lx: 0, ly: 0, armL: 'pump', armR: 'pump', legs: 'twistL' },
      { hx: 0, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'pump', armR: 'pump', legs: 'squat' },
      { hx: 0, hy: 0, tx: 1, ty: 0, lx: 0, ly: 0, armL: 'pump', armR: 'pump', legs: 'twistR' },
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'out', armR: 'hip', legs: 'crossL' },
      { hx: 0, hy: 0, tx: -1, ty: 0, lx: 0, ly: 0, armL: 'pump', armR: 'pump', legs: 'twistL' },
      { hx: 0, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'pump', armR: 'pump', legs: 'squat' },
      { hx: 0, hy: 0, tx: 1, ty: 0, lx: 0, ly: 0, armL: 'pump', armR: 'pump', legs: 'twistR' },
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'hip', armR: 'out', legs: 'crossR' }
    ]
  },
  'martin-garrix': {
    name: 'DJ Headphone Pump & Drop',
    fps: 7.0,
    frames: [
      { hx: 0, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'hat', armR: 'pump', legs: 'wide' },
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'hat', armR: 'up', legs: 'wide' },
      { hx: 0, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'hat', armR: 'pump', legs: 'squat' },
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'hat', armR: 'upOut', legs: 'wide' },
      { hx: 0, hy: -2, tx: 0, ty: -2, lx: 0, ly: -2, armL: 'upOut', armR: 'upOut', legs: 'jump' },
      { hx: 0, hy: -1, tx: 0, ty: -1, lx: 0, ly: -1, armL: 'up', armR: 'up', legs: 'jump' },
      { hx: -1, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'upOut', armR: 'keys', legs: 'squat' },
      { hx: 1, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'keys', armR: 'upOut', legs: 'wide' }
    ]
  },
  chainsmokers: {
    name: 'Festival Jump & Fist Pump',
    fps: 6.8,
    frames: [
      { hx: 0, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'pump', armR: 'upOut', legs: 'squat' },
      { hx: 0, hy: -2, tx: 0, ty: -2, lx: 0, ly: -2, armL: 'upOut', armR: 'upOut', legs: 'jump' },
      { hx: -1, hy: 0, tx: -1, ty: 0, lx: 0, ly: 0, armL: 'mic', armR: 'pump', legs: 'stepL', prop: 'micL' },
      { hx: 1, hy: 0, tx: 1, ty: 0, lx: 0, ly: 0, armL: 'pump', armR: 'up', legs: 'stepR' },
      { hx: 0, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'upOut', armR: 'pump', legs: 'squat' },
      { hx: 0, hy: -2, tx: 0, ty: -2, lx: 0, ly: -2, armL: 'up', armR: 'up', legs: 'jump' },
      { hx: 1, hy: 0, tx: 1, ty: 0, lx: 0, ly: 0, armL: 'pump', armR: 'mic', legs: 'wide', prop: 'micR' },
      { hx: -1, hy: 0, tx: -1, ty: 0, lx: 0, ly: 0, armL: 'upOut', armR: 'wave', legs: 'wide' }
    ]
  },
  'alan-walker': {
    name: 'Faded Hood-Up Bounce',
    fps: 5.8,
    frames: [
      { hx: 0, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'keys', armR: 'keys', legs: 'wide' },
      { hx: -1, hy: 0, tx: -1, ty: 0, lx: 0, ly: 0, armL: 'keys', armR: 'upOut', legs: 'stepL' },
      { hx: 0, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'keys', armR: 'keys', legs: 'squat' },
      { hx: 1, hy: 0, tx: 1, ty: 0, lx: 0, ly: 0, armL: 'upOut', armR: 'keys', legs: 'stepR' },
      { hx: 0, hy: -1, tx: 0, ty: -1, lx: 0, ly: -1, armL: 'upOut', armR: 'upOut', legs: 'jump' },
      { hx: 0, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'chest', armR: 'keys', legs: 'squat' },
      { hx: -1, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'hat', armR: 'keys', legs: 'wide' },
      { hx: 1, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'keys', armR: 'point', legs: 'wide', prop: 'sparkleR' }
    ]
  },
  eminem: {
    name: '8 Mile Mic Flow',
    fps: 6.4,
    frames: [
      { hx: 0, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'mic', armR: 'pump', legs: 'squat', prop: 'micL' },
      { hx: -1, hy: 0, tx: -1, ty: 0, lx: 0, ly: 0, armL: 'mic', armR: 'out', legs: 'stepL', prop: 'micL' },
      { hx: 1, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'mic', armR: 'point', legs: 'squat', prop: 'micL' },
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'mic', armR: 'chest', legs: 'wide', prop: 'micL' },
      { hx: 0, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'pump', armR: 'mic', legs: 'squat', prop: 'micR' },
      { hx: 1, hy: 0, tx: 1, ty: 0, lx: 0, ly: 0, armL: 'out', armR: 'mic', legs: 'stepR', prop: 'micR' },
      { hx: -1, hy: 1, tx: 0, ty: 1, lx: 0, ly: 0, armL: 'point', armR: 'mic', legs: 'squat', prop: 'micR' },
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'upOut', armR: 'mic', legs: 'wide', prop: 'micR' }
    ]
  },
  'daft-punk': {
    name: 'Robot Moonwalk',
    fps: 6.0,
    frames: [
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'chest', armR: 'back', legs: 'moonL' },
      { hx: -1, hy: 0, tx: -1, ty: 0, lx: -1, ly: 0, armL: 'out', armR: 'low', legs: 'moonR' },
      { hx: -1, hy: 1, tx: -1, ty: 1, lx: -1, ly: 0, armL: 'point', armR: 'back', legs: 'moonL' },
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'out', armR: 'chest', legs: 'moonR' },
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'down', armR: 'down', legs: 'spin', turn: true },
      { hx: 1, hy: 0, tx: 1, ty: 0, lx: 1, ly: 0, armL: 'back', armR: 'chest', legs: 'moonL', flip: true },
      { hx: 1, hy: 1, tx: 1, ty: 1, lx: 1, ly: 0, armL: 'low', armR: 'point', legs: 'moonR', flip: true },
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'chest', armR: 'out', legs: 'moonL', flip: true }
    ]
  },
  'michael-jackson': {
    name: 'Billie Jean Moonwalk',
    fps: 6.0,
    frames: [
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'back', armR: 'out', legs: 'moonL' },
      { hx: -1, hy: 0, tx: -1, ty: 0, lx: -1, ly: 0, armL: 'low', armR: 'chest', legs: 'moonR' },
      { hx: -1, hy: 1, tx: -1, ty: 1, lx: -1, ly: 0, armL: 'back', armR: 'point', legs: 'moonL' },
      { hx: -1, hy: 0, tx: -1, ty: 0, lx: -1, ly: 0, armL: 'low', armR: 'hat', legs: 'moonR' },
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'down', armR: 'out', legs: 'spin', turn: true },
      { hx: 1, hy: 0, tx: 1, ty: 0, lx: 1, ly: 0, armL: 'back', armR: 'out', legs: 'moonR' },
      { hx: 1, hy: 1, tx: 1, ty: 1, lx: 1, ly: 0, armL: 'low', armR: 'point', legs: 'moonL' },
      { hx: 0, hy: 0, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'chest', armR: 'hat', legs: 'moonR' }
    ]
  }
};

DANCES['daft-punk-silver'] = DANCES['daft-punk'];

export function getAvatarDance(id) {
  const d = DANCES[id];
  return d ? d.name : '';
}

function makeGrid(w = DANCE_W, h = DANCE_H) {
  return Array.from({ length: h }, () => Array(w).fill('.'));
}

function putPx(grid, x, y, ch) {
  if (!ch || ch === '.') return;
  if (y >= 0 && y < grid.length && x >= 0 && x < grid[0].length) grid[y][x] = ch;
}

const OVER_HEAD_ARMS = new Set(['mic', 'cheek', 'hat', 'point']);

function paintArmPose(grid, side, pose, tx, ty, arm, prop, phaseLayer) {
  const sx = side < 0 ? 3 + tx : 12 + tx;
  const sy = 12 + ty;
  const dx = side;
  const { u, f, h } = arm;
  const isOverHead = OVER_HEAD_ARMS.has(pose);
  if (phaseLayer === 'back' && pose !== 'back') return;
  if (phaseLayer === 'body' && (pose === 'back' || isOverHead)) return;
  if (phaseLayer === 'over' && !isOverHead) return;

  switch (pose) {
    case 'down':
      putPx(grid, sx, sy, u);
      putPx(grid, sx, sy + 1, f);
      putPx(grid, sx, sy + 2, h);
      break;
    case 'low':
      putPx(grid, sx, sy, u);
      putPx(grid, sx, sy + 1, u);
      putPx(grid, sx + dx, sy + 1, f);
      putPx(grid, sx + dx, sy + 2, h);
      break;
    case 'out':
      putPx(grid, sx, sy, u);
      putPx(grid, sx + dx, sy, f);
      putPx(grid, sx + dx * 2, sy, h);
      break;
    case 'upOut':
      putPx(grid, sx, sy, u);
      putPx(grid, sx + dx, sy, u);
      putPx(grid, sx + dx, sy - 1, f);
      putPx(grid, sx + dx * 2, sy - 1, f);
      putPx(grid, sx + dx * 2, sy - 2, h);
      break;
    case 'up':
      putPx(grid, sx, sy, u);
      putPx(grid, sx + dx, sy, u);
      putPx(grid, sx + dx, sy - 1, u);
      putPx(grid, sx + dx, sy - 2, f);
      putPx(grid, sx + dx, sy - 3, h);
      break;
    case 'point':
      putPx(grid, sx, sy, u);
      putPx(grid, sx + dx, sy, u);
      putPx(grid, sx + dx, sy - 1, f);
      putPx(grid, sx + dx * 2, sy - 1, f);
      putPx(grid, sx + dx * 2, sy - 2, f);
      putPx(grid, sx + dx * 2, sy - 3, h);
      if ((side < 0 && prop === 'sparkleL') || (side > 0 && prop === 'sparkleR')) {
        putPx(grid, sx + dx * 2, sy - 4, 'W');
      }
      break;
    case 'hip':
      putPx(grid, sx, sy, u);
      putPx(grid, sx, sy + 1, f);
      putPx(grid, sx + dx, sy + 1, f);
      putPx(grid, sx, sy + 2, h);
      break;
    case 'chest':
      putPx(grid, sx, sy, u);
      putPx(grid, sx, sy + 1, f);
      putPx(grid, sx - dx, sy + 1, f);
      putPx(grid, sx - dx * 2, sy + 1, h);
      break;
    case 'pump':
      putPx(grid, sx, sy, u);
      putPx(grid, sx, sy + 1, f);
      putPx(grid, sx + dx, sy + 1, f);
      putPx(grid, sx - dx, sy + 1, f);
      putPx(grid, sx - dx, sy, h);
      break;
    case 'wave':
      putPx(grid, sx, sy, u);
      putPx(grid, sx + dx, sy, f);
      putPx(grid, sx + dx * 2, sy, f);
      putPx(grid, sx + dx * 2, sy - 1, h);
      break;
    case 'back':
      putPx(grid, sx, sy, u);
      putPx(grid, sx, sy + 1, f);
      break;
    case 'keys':
      putPx(grid, sx, sy, u);
      putPx(grid, sx, sy + 1, f);
      putPx(grid, sx, sy + 2, f);
      putPx(grid, sx - dx, sy + 2, f);
      putPx(grid, sx - dx * 2, sy + 2, h);
      break;
    case 'mic':
      putPx(grid, sx, sy, u);
      putPx(grid, sx + dx, sy, u);
      putPx(grid, sx + dx, sy - 1, u);
      putPx(grid, sx, sy - 1, f);
      putPx(grid, sx, sy - 2, f);
      putPx(grid, sx - dx, sy - 2, f);
      putPx(grid, sx - dx, sy - 3, h);
      if ((side < 0 && prop === 'micL') || (side > 0 && prop === 'micR')) {
        putPx(grid, sx - dx, sy - 4, 'Q');
      }
      break;
    case 'cheek':
      putPx(grid, sx, sy, u);
      putPx(grid, sx + dx, sy, u);
      putPx(grid, sx + dx, sy - 1, f);
      putPx(grid, sx + dx, sy - 2, f);
      putPx(grid, sx, sy - 2, f);
      putPx(grid, sx, sy - 3, h);
      break;
    case 'hat':
      putPx(grid, sx, sy, u);
      putPx(grid, sx + dx, sy, u);
      putPx(grid, sx + dx, sy - 1, u);
      putPx(grid, sx + dx, sy - 2, f);
      putPx(grid, sx + dx, sy - 3, f);
      putPx(grid, sx + dx, sy - 4, f);
      putPx(grid, sx + dx, sy - 5, f);
      putPx(grid, sx + dx, sy - 6, f);
      putPx(grid, sx, sy - 6, h);
      break;
    default:
      putPx(grid, sx, sy, u);
      putPx(grid, sx, sy + 1, f);
      putPx(grid, sx, sy + 2, h);
  }
}

function composeDanceFrame(avatar, headRows, pose) {
  const {
    hx = 0, hy = 0,
    tx = 0, ty = 0,
    lx = 0, ly = 0,
    armL = 'down', armR = 'down',
    legs = 'stand',
    prop = null,
    turn = false,
    flip = false
  } = pose;

  const grid = makeGrid();
  const arms = ARM_STYLES[avatar.id] || DEFAULT_ARMS;

  // 1. Legs
  const legRows = DANCE_LEGS[legs] || DANCE_LEGS.stand;
  legRows.forEach((row, ry) => {
    for (let rx = 0; rx < row.length; rx++) putPx(grid, rx + lx, 16 + ly + ry, row[rx]);
  });

  // 2. Trailing long hair from torso rows 0..3 (moves smoothly between head & torso)
  const hairX = 2 + Math.round((hx + tx) / 2);
  const hairY = 11 + ty;
  for (let ry = 0; ry < 4; ry++) {
    const row = avatar.torso[ry];
    for (const rx of [0, 1, 10, 11]) {
      if (row[rx] === 'h' || row[rx] === 'H') putPx(grid, hairX + rx, hairY + ry, row[rx]);
    }
  }

  // 3. Back arms (tucked behind torso)
  paintArmPose(grid, -1, armL, tx, ty, arms.L, prop, 'back');
  paintArmPose(grid, 1, armR, tx, ty, arms.R, prop, 'back');

  // 4. Core torso (cols 2..9; bottom hem row 4 keeps wide dresses/sweaters intact)
  avatar.torso.forEach((row, ry) => {
    const startCol = ry === 4 ? 0 : 2;
    const endCol = ry === 4 ? 11 : 9;
    for (let rx = startCol; rx <= endCol; rx++) {
      putPx(grid, 2 + tx + rx, 11 + ty + ry, row[rx]);
    }
  });

  // 5. Body-level arms
  paintArmPose(grid, -1, armL, tx, ty, arms.L, prop, 'body');
  paintArmPose(grid, 1, armR, tx, ty, arms.R, prop, 'body');

  // 6. Head
  headRows.forEach((row, ry) => {
    for (let rx = 0; rx < row.length; rx++) putPx(grid, 2 + hx + rx, 2 + hy + ry, row[rx]);
  });

  // 7. Head-level arms & props (mic, cheek, hat brim, disco point)
  paintArmPose(grid, -1, armL, tx, ty, arms.L, prop, 'over');
  paintArmPose(grid, 1, armR, tx, ty, arms.R, prop, 'over');

  // Optional 90-degree mid-spin narrowing
  let rows = grid.map((r) => r.join(''));
  if (turn) {
    rows = rows.map((row) => {
      const narrow = Array(DANCE_W).fill('.');
      for (let x = 0; x < DANCE_W; x++) {
        if (row[x] !== '.') {
          const nx = Math.round(7.5 + (x - 7.5) * 0.56);
          if (nx >= 0 && nx < DANCE_W) narrow[nx] = row[x];
        }
      }
      return narrow.join('');
    });
  }
  if (flip) {
    rows = rows.map((row) => row.split('').reverse().join(''));
  }
  return rows;
}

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

// Rows + colour map for one frame.
// When dance: true, renders the artist's iconic 8-beat choreography on a 16x19 grid.
// Otherwise renders the compact 12x17 grid (legs: 'stand' | 'walkA' | 'walkB').
export function avatarFrames(id, { legs = 'stand', blink = false, dance = false, playing = true, time = 0 } = {}) {
  const avatar = getAvatar(id);
  if (!avatar) return null;
  const head = blink ? avatar.head.map((r) => r.replace(/e/g, 'k')) : avatar.head;
  const colors = { ...BASE_COLORS, M: avatar.colors.h, ...avatar.colors };

  if (dance) {
    const routine = DANCES[avatar.id];
    let pose;
    if (!playing || !routine) {
      const breath = Math.sin(time * 2.2) > 0.6 ? 1 : 0;
      pose = { hx: 0, hy: breath, tx: 0, ty: 0, lx: 0, ly: 0, armL: 'down', armR: 'down', legs: 'stand' };
    } else {
      const idx = Math.floor(Math.max(0, time) * routine.fps) % routine.frames.length;
      pose = routine.frames[idx];
    }
    const rows = composeDanceFrame(avatar, head, pose);
    return { rows, colors };
  }

  const rows = [...head, ...avatar.torso, ...(LEGS[legs] || LEGS.stand)];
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
