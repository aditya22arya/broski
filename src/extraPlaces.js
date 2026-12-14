import { rgba } from './pixelHelpers.js';

function person(pen, x, y, t, dir, shirt) {
  pen.drawPerson(x, y, { dir, walkPhase: t * 6, shirt });
}

export function tryExtraRoom(pen, theme, W, H, t) {
  const layout = theme.roomLayout;
  const cx = Math.floor(W / 2);
  const fy = Math.floor(H * 0.68);
  const { palette } = theme;

  if (layout === 'room_kitchen') {
    // Late Service Kitchen: Tiled Backsplash, Range Hood & Burners, Hanging Pot Rack, Pass-Through Window!
    pen.px(0, 0, W, fy, '#f5f0e6');
    for (let y = 12; y < fy; y += 12) pen.px(0, y, W, 1, '#e7e5e4');
    for (let x = 0; x < W; x += 16) pen.px(x, 0, 1, fy - 34, rgba('#d6d3d1', 0.45));
    // Lower stainless steel / tile wainscot & quarry tile floor
    pen.px(0, fy - 34, W, 34, '#d6d3d1');
    pen.px(0, fy, W, H - fy, '#78716c');
    for (let y = fy + 8; y < H; y += 10) pen.px(0, y, W, 1, '#57534e');
    for (let x = 0; x < W; x += 20) pen.px(x, fy, 1, H - fy, '#57534e');

    // Left: Stainless Range Hood (anchored to ceiling) + Commercial Stove + Bubbling Pots
    pen.px(cx - 134, 0, 26, 22, '#64748b');
    pen.bevelBox(cx - 150, 22, 68, 16, '#94a3b8', '#e2e8f0', '#475569', '#1c1917');
    pen.glow(cx - 116, 40, 22, '#fef08a', 0.25);
    pen.bevelBox(cx - 152, fy - 42, 72, 42, '#475569', '#cbd5e1', '#1e293b', '#090910');
    pen.px(cx - 144, fy - 24, 56, 16, '#0f172a'); // oven window
    pen.glow(cx - 116, fy - 16, 16, '#f97316', 0.35);
    // Glowing gas burners + simmering stockpot & skillet
    const flame = 4 + Math.abs(Math.sin(t * 9)) * 4;
    pen.px(cx - 138, fy - 42 - flame, 10, flame, '#f97316');
    pen.bevelBox(cx - 140, fy - 58, 18, 16, '#b45309', '#fdba74', '#78350f', '#090910');
    const steam = (t * 16) % 14;
    pen.px(cx - 132, fy - 62 - steam, 3, 3, rgba('#ffffff', 0.65));
    pen.px(cx - 110, fy - 42 - flame * 0.7, 10, flame * 0.7, '#fde68a');
    pen.bevelBox(cx - 112, fy - 48, 22, 6, '#334155', '#94a3b8', '#090910');

    // Center: Grounded Stainless Prep Island + Chopping Board + Plates + Overhead Hanging Pot Rack
    pen.bevelBox(cx - 56, fy - 32, 92, 6, '#e2e8f0', '#ffffff', '#94a3b8', '#090910');
    pen.px(cx - 52, fy - 26, 6, 26, '#64748b');
    pen.px(cx + 26, fy - 26, 6, 26, '#64748b');
    pen.bevelBox(cx - 46, fy - 22, 68, 18, '#94a3b8', '#cbd5e1', '#475569');
    pen.bevelBox(cx - 44, fy - 36, 26, 4, '#d97706', '#fde68a', '#78350f'); // wood board
    pen.px(cx + 8, fy - 42, 16, 10, '#f8fafc'); // stacked plates
    pen.px(cx + 8, fy - 37, 16, 1, '#cbd5e1');
    // Ceiling-mounted iron pot rack bar + hanging copper/iron pans
    pen.px(cx - 48, 0, 2, 18, '#334155');
    pen.px(cx + 30, 0, 2, 18, '#334155');
    pen.bevelBox(cx - 54, 18, 92, 3, '#1e293b', '#64748b', '#090910');
    for (let p = 0; p < 5; p++) {
      const rx = cx - 44 + p * 18;
      const swing = Math.round(Math.sin(t * 2 + p) * 2);
      pen.px(rx, 21, 1, 14, '#64748b');
      pen.disc(rx + swing, 38, 6, p % 2 ? '#b45309' : '#475569');
      pen.disc(rx + swing, 38, 3, p % 2 ? '#fdba74' : '#94a3b8');
    }

    // Right: Warm Pass-Through Service Window with Heat Lamps & Plated Dishes
    pen.bevelBox(cx + 56, 24, 96, 66, '#44403c', '#a8a29e', '#1c1917', '#090910');
    pen.px(cx + 62, 30, 84, 54, '#1c1917');
    pen.glow(cx + 104, 52, 28, '#f97316', 0.35);
    [cx + 84, cx + 124].forEach((lx) => {
      pen.px(lx, 30, 2, 8, '#94a3b8');
      pen.bevelBox(lx - 6, 38, 14, 6, '#f59e0b', '#fef08a', '#b45309');
      pen.lightCone(lx + 1, 44, 6, 22, 36, '#fde68a', 0.16);
    });
    pen.bevelBox(cx + 72, 76, 22, 4, '#f8fafc', '#ffffff', '#cbd5e1');
    pen.bevelBox(cx + 112, 76, 22, 4, '#f8fafc', '#ffffff', '#cbd5e1');

    // Chef in white jacket & tall chef toque hat
    pen.drawPerson(cx - 10, fy + 10, { dir: -1, walkPhase: t * 4, shirt: '#ffffff', apron: true, hat: '#ffffff' });
    pen.px(cx - 12, fy - 12, 5, 4, '#ffffff');
    return true;
  }

  if (layout === 'room_dojo') {
    // Morning Dojo Floor: Timber Beams, Sunlit Shoji Garden Doors, Scroll, Weapon Rack & Punching Bag!
    pen.px(0, 0, W, fy, '#e7e5e4');
    // Dark timber ceiling beam & corner pillars
    pen.bevelBox(0, 0, W, 12, '#451a03', '#78350f', '#271206');
    pen.px(10, 12, 10, fy - 12, '#451a03');
    pen.px(W - 20, 12, 10, fy - 12, '#451a03');
    // Left: Sunlit Shoji Screen Doors looking onto garden bamboo
    pen.bevelBox(cx - 152, 24, 96, fy - 24, '#fef3c7', '#ffffff', '#b45309', '#451a03');
    pen.px(cx - 146, 30, 84, fy - 36, '#dcfce7');
    for (let bx = cx - 140; bx < cx - 64; bx += 14) pen.px(bx, 30, 3, fy - 36, '#22c55e');
    for (let gx = cx - 152; gx <= cx - 56; gx += 24) pen.px(gx, 24, 2, fy - 24, '#78350f');
    for (let gy = 48; gy < fy; gy += 24) pen.px(cx - 152, gy, 96, 2, '#78350f');
    pen.lightCone(cx - 104, 52, 68, 120, fy - 20, '#fef9c3', 0.14);

    // Center: Hanging Calligraphy Scroll + Wooden Weapon Rack (Bo staffs & Bokken)
    pen.bevelBox(cx - 24, 18, 48, 66, '#1c1917', '#78350f', '#090910', '#090910');
    pen.px(cx - 16, 26, 32, 46, '#fafaf9');
    pen.disc(cx, 44, 8, '#b91c1c');
    pen.px(cx - 5, 58, 10, 4, '#1c1917');
    pen.bevelBox(cx - 32, fy - 18, 64, 18, '#78350f', '#d97706', '#451a03', '#090910'); // altar bench
    // Weapon rack right of scroll
    pen.px(cx + 42, 44, 4, fy - 44, '#78350f');
    pen.px(cx + 68, 44, 4, fy - 44, '#78350f');
    for (let s = 0; s < 3; s++) pen.px(cx + 36, 54 + s * 14, 42, 2, s === 0 ? '#d97706' : '#1c1917');

    // Right: Heavy Leather Punching Bag hanging from ceiling timber beam
    const bagX = cx + 108 + Math.round(Math.sin(t * 2.4) * 5);
    pen.px(cx + 108, 12, 2, 18, '#94a3b8');
    pen.bevelBox(bagX - 10, 30, 20, 42, '#b45309', '#fdba74', '#7c2d12', '#090910');
    pen.px(bagX - 10, 38, 20, 4, '#451a03');

    // Polished Hardwood Floor + Center Woven Tatami Mat
    pen.px(0, fy, W, H - fy, '#c4a574');
    for (let x = 0; x < W; x += 28) pen.px(x, fy, 1, H - fy, '#a16207');
    pen.bevelBox(cx - 104, fy + 6, 208, H - fy - 12, '#84a955', '#bef264', '#3f6212', '#14532d');
    pen.drawPerson(cx - 48, fy + 22, { dir: 1, walkPhase: t * 3, shirt: '#f8fafc', pants: '#f8fafc' });
    pen.px(cx - 51, fy + 15, 6, 2, '#090910'); // black belt!
    return true;
  }

  if (layout === 'room_newsroom') {
    // Nightly Newsroom: Giant Broadcast Map Wall, Studio Lights, Grounded Anchor Desk, Camera & Producer Terminals!
    pen.px(0, 0, W, fy, '#0b1120');
    pen.px(0, fy, W, H - fy, '#1e293b');
    for (let y = fy + 10; y < H; y += 14) pen.px(0, y, W, 1, rgba('#38bdf8', 0.16));

    // Studio ceiling lighting truss
    pen.px(0, 8, W, 3, '#334155');
    [cx - 100, cx, cx + 100].forEach((lx) => {
      pen.bevelBox(lx - 6, 10, 12, 6, '#475569', '#e2e8f0', '#090910');
      pen.lightCone(lx, 16, 10, 48, 60, '#bae6fd', 0.08);
    });

    // Giant Glowing Broadcast World-Map & Breaking News Wall
    pen.bevelBox(cx - 108, 20, 216, 68, '#020617', '#38bdf8', '#090910', '#090910');
    pen.px(cx - 102, 24, 204, 50, '#0f172a');
    // Pixel continents + live data nodes
    pen.px(cx - 84, 34, 32, 18, '#1d4ed8');
    pen.px(cx - 24, 30, 44, 24, '#1d4ed8');
    pen.px(cx + 38, 36, 48, 20, '#1d4ed8');
    pen.px(cx - 54, 42, 4, 4, '#ef4444');
    pen.px(cx + 4, 38, 4, 4, '#22c55e');
    pen.px(cx + 62, 46, 4, 4, palette.accent);
    // Live red breaking news ticker scrolling across screen bottom
    pen.px(cx - 102, 74, 204, 10, '#b91c1c');
    const tick = Math.floor(t * 24) % 40;
    for (let bx = cx - 96 + (tick % 16); bx < cx + 96; bx += 18) pen.px(bx, 78, 10, 2, '#fef08a');

    // Grounded Left & Right Producer Desks with Dual Monitors + Chairs
    [cx - 134, cx + 76].forEach((dx, i) => {
      pen.bevelBox(dx, fy - 24, 58, 6, '#334155', '#94a3b8', '#0f172a', '#090910');
      pen.px(dx + 6, fy - 18, 4, 18, '#1e293b');
      pen.px(dx + 48, fy - 18, 4, 18, '#1e293b');
      pen.bevelBox(dx + 8, fy - 42, 42, 18, '#020617', '#38bdf8', '#090910');
      const bars = Math.floor(t * 4 + i) % 5;
      for (let b = 0; b < 5; b++) {
        pen.px(dx + 12 + b * 7, fy - 36, 4, 6 + ((b + bars) % 4) * 2, b === bars ? palette.accent : '#22c55e');
      }
      pen.drawPerson(dx + 28, fy + 6, { dir: i === 0 ? 1 : -1, sitting: true, shirt: i === 0 ? '#e2e8f0' : palette.accent2 });
    });

    // Center Grounded Broadcast Anchor Desk + News Anchor + Studio Camera
    pen.drawPerson(cx, fy - 10, { dir: 1, sitting: true, shirt: '#1e3a8a' });
    pen.bevelBox(cx - 44, fy - 16, 88, 18, '#1e293b', '#38bdf8', '#020617', '#090910');
    pen.px(cx - 32, fy - 10, 64, 5, '#0284c7');
    pen.px(cx - 10, fy - 22, 4, 6, '#94a3b8'); // desk mic
    pen.px(cx + 14, fy - 19, 12, 3, '#f8fafc'); // script stack
    // Broadcast camera on tripod right-front
    pen.px(cx + 52, fy + 2, 2, 16, '#94a3b8');
    pen.px(cx + 58, fy + 2, 2, 16, '#94a3b8');
    pen.bevelBox(cx + 48, fy - 8, 16, 10, '#0f172a', '#64748b', '#020617');
    pen.px(cx + 44, fy - 6, 4, 6, Math.floor(t * 2) % 2 === 0 ? '#ef4444' : '#7f1d1d');
    return true;
  }

  if (layout === 'room_planetarium') {
    // Planetarium Dome: Curved Dome Sky Projection, Constellations, Central Zeiss Starball Projector & Tiered Seats!
    pen.px(0, 0, W, H, '#020617');
    // Curved planetarium dome arch overhead
    const domeR = Math.floor(Math.min(W * 0.48, fy + 16));
    pen.disc(cx, fy - 4, domeR, '#081229');
    // Projected milky way glow, constellations, and ringed planet on dome ceiling
    pen.glow(cx - 56, 44, 34, '#6366f1', 0.22);
    pen.glow(cx + 68, 52, 28, palette.accent2, 0.2);
    for (let s = 0; s < 48; s++) {
      const ang = (s / 48) * Math.PI + t * 0.04;
      const rad = 28 + (s % 6) * 18;
      const sx = cx + Math.cos(ang * 2) * rad * 1.3;
      const sy = fy - 16 - Math.abs(Math.sin(ang)) * rad * 0.85;
      if (sy > 12) pen.px(sx, sy, s % 7 === 0 ? 2 : 1, s % 7 === 0 ? 2 : 1, s % 5 === 0 ? palette.accent : '#ffffff');
    }
    // Projected ringed Saturn on upper left dome
    pen.disc(cx - 64, 52, 8, '#fde68a');
    pen.px(cx - 78, 51, 28, 2, '#f59e0b');
    // Subtle constellation lines
    pen.px(cx + 34, 42, 14, 1, rgba('#93c5fd', 0.45));
    pen.px(cx + 48, 42, 1, 14, rgba('#93c5fd', 0.45));
    pen.px(cx + 48, 56, 16, 1, rgba('#93c5fd', 0.45));

    // Theater floor & horizon rim
    pen.px(0, fy, W, H - fy, '#0f172a');
    pen.px(0, fy, W, 2, '#334155');
    // Central Zeiss Starball Projector on grounded pedestal
    pen.bevelBox(cx - 8, fy - 24, 16, 24, '#334155', '#94a3b8', '#090910', '#090910');
    pen.disc(cx, fy - 30, 9, '#475569');
    pen.disc(cx, fy - 30, 6, '#e2e8f0');
    // Rotating projector light cones upward onto dome
    const bAng = Math.sin(t * 0.5) * 0.35;
    pen.lightCone(cx - 24 + bAng * 40, 26, 48, 8, fy - 56, palette.accent, 0.14);
    pen.lightCone(cx + 28 - bAng * 40, 28, 44, 8, fy - 58, palette.accent2, 0.12);

    // Tiered reclined planetarium seats & stargazers
    for (let row = 0; row < 2; row++) {
      const sy = fy + 8 + row * 20;
      for (let sx = cx - 136; sx <= cx + 120; sx += 28) {
        if (Math.abs(sx - cx) < 26) continue;
        pen.bevelBox(sx, sy, 20, 14, '#1e1b4b', '#6366f1', '#090910', '#090910');
        pen.disc(sx + 10, sy - 2, 4, '#090910');
      }
    }
    return true;
  }

  if (layout === 'room_bakery') {
    // Dawn Bakery Ovens: Brick Wall, Arched Dawn Window, Twin Brick Deck Ovens + Fire + Chimney, Shelves of Loaves, Prep Table & Flour Sacks!
    pen.px(0, 0, W, fy, '#fed7aa');
    // Brick masonry texture on bakery wall
    for (let y = 8; y < fy - 24; y += 10) {
      pen.px(0, y, W, 1, rgba('#c2410c', 0.18));
      const off = (y % 20 === 0) ? 0 : 12;
      for (let x = off; x < W; x += 24) pen.px(x, y, 1, 10, rgba('#c2410c', 0.14));
    }
    // Lower cream wainscot & quarry tile floor
    pen.bevelBox(0, fy - 24, W, 24, '#f5f5f4', '#ffffff', '#d6d3d1');
    pen.px(0, fy, W, H - fy, '#d6d3d1');
    for (let y = fy + 10; y < H; y += 12) pen.px(0, y, W, 1, '#a8a29e');
    for (let x = 0; x < W; x += 24) pen.px(x, fy, 1, H - fy, '#a8a29e');

    // Right-back: Arched Dawn Window letting in golden morning sunlight!
    pen.bevelBox(cx + 58, 18, 76, 56, '#fb923c', '#ffffff', '#78350f', '#451a03');
    pen.px(cx + 62, 22, 68, 22, '#f97316');
    pen.px(cx + 62, 44, 68, 26, '#fde68a');
    pen.disc(cx + 96, 56, 10, '#fffbeb');
    pen.px(cx + 95, 18, 2, 56, '#78350f');
    pen.px(cx + 58, 46, 76, 2, '#78350f');
    pen.lightCone(cx + 96, 74, 68, 120, fy - 60, '#fef08a', 0.14);

    // Left: Twin Brick Wood-Fired Deck Ovens with Chimney Flue, Glowing Hearth & Baker's Peel!
    pen.bevelBox(cx - 126, 0, 26, 48, '#78716c', '#a8a29e', '#44403c', '#1c1917'); // stone chimney to ceiling
    pen.bevelBox(cx - 156, 44, 88, fy - 44, '#9a3412', '#fdba74', '#431407', '#1c1917');
    pen.px(cx - 158, 42, 92, 5, '#57534e'); // stone oven crown
    // Upper & lower glowing oven mouths with baking loaves & live wood flames
    [60, fy - 40].forEach((oy, oi) => {
      pen.bevelBox(cx - 144, oy, 64, 28, '#1c1917', '#57534e', '#090910');
      pen.px(cx - 140, oy + 4, 56, 20, '#090910');
      pen.glow(cx - 112, oy + 14, 24, '#f97316', 0.42);
      const fh = 6 + Math.abs(Math.sin(t * 7 + oi)) * 5;
      pen.px(cx - 136, oy + 22 - fh, 8, fh, '#f97316');
      pen.px(cx - 134, oy + 22 - fh * 0.6, 4, fh * 0.6, '#fef08a');
      // Golden crusty loaves baking inside oven!
      pen.bevelBox(cx - 122, oy + 15, 14, 8, '#d97706', '#fde68a', '#78350f');
      pen.bevelBox(cx - 104, oy + 15, 14, 8, '#d97706', '#fde68a', '#78350f');
    });
    // Long wooden baker's peel (paddle) leaning against right side of oven
    pen.px(cx - 64, 46, 2, fy - 46, '#b45309');
    pen.bevelBox(cx - 68, fy - 24, 10, 14, '#d97706', '#fde68a', '#78350f');

    // Center: Grounded 3-Tier Wooden Cooling Rack & Display Shelves Full of Bread!
    pen.px(cx - 46, 36, 4, fy - 36, '#78350f');
    pen.px(cx + 38, 36, 4, fy - 36, '#78350f');
    for (let r = 0; r < 3; r++) {
      const sy = 56 + r * 30;
      pen.bevelBox(cx - 48, sy, 92, 4, '#92400e', '#d97706', '#451a03', '#1c1917');
      for (let c = 0; c < 4; c++) {
        const bx = cx - 40 + c * 21;
        if (r === 0) {
          // Tall scored boules
          pen.bevelBox(bx, sy - 10, 16, 10, '#d97706', '#fde68a', '#78350f', '#451a03');
          pen.px(bx + 4, sy - 9, 8, 2, '#fef3c7');
        } else if (r === 1) {
          // Baguettes with diagonal crust slashes
          pen.bevelBox(bx - 1, sy - 7, 18, 7, '#f59e0b', '#fef08a', '#b45309', '#451a03');
          pen.px(bx + 4, sy - 6, 2, 3, '#fde68a');
          pen.px(bx + 10, sy - 6, 2, 3, '#fde68a');
        } else {
          // Golden croissants / pastries on tray
          pen.px(bx - 1, sy - 2, 18, 2, '#94a3b8');
          pen.bevelBox(bx + 1, sy - 8, 14, 6, '#ea580c', '#fdba74', '#9a3412');
        }
      }
    }

    // Right: Flour-Dusted Prep Bench + Rolling Pin + Dough + Burlap Flour Sacks on Floor!
    pen.bevelBox(cx + 56, fy - 30, 88, 6, '#d97706', '#fef3c7', '#78350f', '#1c1917');
    pen.px(cx + 62, fy - 24, 5, 24, '#78350f');
    pen.px(cx + 132, fy - 24, 5, 24, '#78350f');
    pen.px(cx + 68, fy - 32, 38, 2, '#ffffff'); // dusted flour
    pen.disc(cx + 84, fy - 35, 6, '#fef3c7'); // kneaded dough ball
    pen.px(cx + 102, fy - 34, 18, 4, '#b45309'); // rolling pin
    // Plump burlap flour sacks on floor
    pen.bevelBox(cx + 76, fy - 20, 20, 20, '#e7e5e4', '#ffffff', '#a8a29e', '#44403c');
    pen.px(cx + 80, fy - 14, 12, 3, '#b45309');
    pen.bevelBox(cx + 100, fy - 16, 18, 16, '#d6d3d1', '#f5f5f4', '#78716c', '#44403c');

    // Warm ceiling pendant lamp
    pen.px(cx - 4, 0, 1, 20, '#1c1917');
    pen.bevelBox(cx - 11, 20, 15, 5, '#b45309', '#fde68a', '#451a03');
    pen.glow(cx - 4, 27, 16, '#fde68a', 0.28);

    // Baker in white apron & tall baker's toque hat
    pen.drawPerson(cx + 46, fy + 10, { dir: -1, walkPhase: t * 3, shirt: '#ffffff', apron: true, hat: '#ffffff' });
    pen.px(cx + 44, fy - 12, 5, 4, '#ffffff');
    return true;
  }

  if (layout === 'room_music') {
    // Practice Room Piano: Wood-Paneled Room, Warm Window, Grand Piano + Sheet Music + Guitar + Floor Lamp!
    pen.px(0, 0, W, fy, '#1e1b4b');
    pen.bevelBox(0, fy - 28, W, 28, '#312e81', '#6366f1', '#1e1b4b');
    pen.px(0, fy, W, H - fy, '#4a2e20');
    for (let x = 0; x < W; x += 28) pen.px(x, fy, 1, H - fy, '#2b1810');
    pen.bevelBox(cx - 98, fy + 8, 196, 36, '#7f1d1d', palette.accent2, '#450a0a', '#fef3c7'); // practice rug

    // Window & acoustic wall frames
    pen.drawWindow(cx - 134, 22, 54, 58, '#4a2e20', palette.sky[1], '#ffffff', true);
    pen.bevelBox(cx + 92, 26, 34, 42, '#312e81', palette.accent, '#090910', '#090910');

    // Grand Piano (case, propped lid + stick, keybed, music stand, solid legs & pedal lyre)
    const px0 = cx - 54;
    pen.bevelBox(px0 + 6, fy - 76, 98, 12, '#090910', '#475569', '#000000'); // raised open lid
    pen.px(px0 + 96, fy - 64, 2, 16, '#d97706'); // brass lid prop stick
    pen.bevelBox(px0, fy - 48, 112, 24, '#111827', '#475569', '#020617', '#000000'); // piano body
    // Music stand + open sheet music
    pen.bevelBox(px0 + 20, fy - 60, 26, 12, '#f8fafc', '#ffffff', '#cbd5e1', '#090910');
    pen.px(px0 + 33, fy - 60, 1, 12, '#94a3b8');
    // Keybed + animated ivory & ebony keys
    pen.px(px0 - 4, fy - 34, 62, 7, '#f8fafc');
    const note = Math.floor(t * 4) % 12;
    for (let k = 0; k < 12; k++) {
      pen.px(px0 - 2 + k * 5, fy - 34, 3, 4, k === note ? palette.accent : '#090910');
    }
    // 3 solid piano legs + pedal lyre down to floor fy
    pen.px(px0 + 4, fy - 24, 5, 24, '#090910');
    pen.px(px0 + 52, fy - 24, 5, 24, '#090910');
    pen.px(px0 + 98, fy - 24, 5, 24, '#090910');
    pen.px(px0 + 28, fy - 24, 6, 22, '#1e293b');
    pen.px(px0 + 26, fy - 3, 10, 2, '#facc15'); // brass pedals

    // Piano bench + seated pianist
    pen.bevelBox(px0 - 34, fy - 14, 24, 5, '#451a03', '#b45309', '#090910');
    pen.px(px0 - 32, fy - 9, 3, 9, '#451a03');
    pen.px(px0 - 15, fy - 9, 3, 9, '#451a03');
    pen.drawPerson(px0 - 22, fy - 10, { dir: 1, sitting: true, walkPhase: t * 4, shirt: palette.accent2 });

    // Standing floor lamp right + acoustic guitar on stand
    pen.px(cx + 82, fy - 66, 2, 66, '#d97706');
    pen.bevelBox(cx + 75, fy - 76, 16, 10, '#fde68a', '#ffffff', '#f59e0b');
    pen.glow(cx + 83, fy - 66, 20, '#fef08a', 0.25);
    pen.disc(cx + 114, fy - 14, 8, '#b45309');
    pen.px(cx + 112, fy - 34, 4, 16, '#78350f');

    // Floating musical notes rising above open piano lid
    for (let n = 0; n < 5; n++) {
      const ny = fy - 78 - ((t * 18 + n * 10) % 36);
      const nx = cx - 10 + n * 12 + Math.round(Math.sin(t * 2 + n) * 2);
      pen.px(nx, ny, 3, 3, palette.accent);
      pen.px(nx + 2, ny - 4, 1, 5, palette.accent);
    }
    return true;
  }

  if (layout === 'room_tea') {
    // Garden Window Tea: Tatami Room, Lush Scenic Garden Window, Tea Shelf, Grounded Low Chabudai Table & Cushions!
    pen.px(0, 0, W, fy, '#ecfccb');
    pen.bevelBox(0, fy - 18, W, 18, '#d9f99d', '#f7fee7', '#a3e635');
    pen.px(0, fy, W, H - fy, '#8c9a5b');
    for (let x = 0; x < W; x += 42) pen.px(x, fy, 2, H - fy, '#3f6212');

    // Left: Wooden Tea Apothecary Shelf with ceramic canisters & teacups
    pen.bevelBox(cx - 144, 24, 72, 68, '#78350f', '#d97706', '#451a03', '#1c1917');
    for (let sy = 44; sy <= 84; sy += 20) {
      pen.px(cx - 140, sy, 64, 3, '#451a03');
      for (let j = 0; j < 4; j++) {
        pen.bevelBox(cx - 134 + j * 15, sy - 10, 9, 10, j % 2 === 0 ? '#15803d' : '#b45309', '#fef3c7', '#1c1917');
      }
    }

    // Center-Right: Large Scenic Window overlooking lush green garden trees & blossoms!
    const wx = cx - 44;
    const wy = 16;
    const ww = 168;
    const wh = 86;
    pen.bevelBox(wx, wy, ww, wh, palette.sky[1], '#f8fafc', '#14532d', '#451a03');
    pen.px(wx + 4, wy + 4, ww - 8, 36, palette.sky[2]);
    pen.px(wx + 4, wy + 40, ww - 8, wh - 44, '#22c55e');
    pen.drawTree(wx + 42, wy + wh - 8, 42, '#15803d', '#4ade80', '#052e16', '#4a2c18');
    pen.drawTree(wx + 124, wy + wh - 6, 36, '#166534', '#86efac', '#052e16', '#4a2c18');
    pen.px(wx + Math.floor(ww / 2), wy, 3, wh, '#451a03');
    pen.px(wx, wy + Math.floor(wh / 2), ww, 2, '#451a03');

    // Grounded Low Wooden Chabudai Table (with 4 legs down to fy + 16!) + Tea Set + Floor Cushions
    const tx = cx - 48;
    const ty = fy + 4;
    pen.bevelBox(tx, ty, 64, 5, '#92400e', '#f59e0b', '#451a03', '#090910');
    pen.px(tx + 4, ty + 5, 4, 12, '#451a03');
    pen.px(tx + 56, ty + 5, 4, 12, '#451a03');
    // Cast iron teapot + teacups + rising steam
    pen.bevelBox(tx + 24, ty - 10, 14, 10, '#1c1917', '#64748b', '#090910');
    pen.px(tx + 12, ty - 4, 6, 4, '#f8fafc');
    pen.px(tx + 46, ty - 4, 6, 4, '#f8fafc');
    const steam = (t * 12) % 16;
    pen.px(tx + 30, ty - 13 - steam, 2, 3, rgba('#ffffff', 0.75));
    // Floor cushions (zabuton) + seated person enjoying tea
    pen.bevelBox(tx - 24, ty + 10, 20, 6, palette.accent, '#ffffff', '#3f6212', '#090910');
    pen.drawPerson(tx - 14, ty + 12, { dir: 1, sitting: true, cup: true, walkPhase: t * 2, shirt: palette.accent });
    // Potted plant on right corner
    pen.bevelBox(cx + 108, fy - 14, 16, 14, '#b45309', '#fdba74', '#78350f', '#090910');
    pen.disc(cx + 116, fy - 20, 10, '#16a34a');
    return true;
  }

  if (layout === 'room_pottery') {
    // Wheel And Clay Studio: Studio Window, Grounded Drying Shelves with Vases/Bowls, Kiln, Spinning Pottery Wheel & Potter!
    pen.px(0, 0, W, fy, '#57534e');
    pen.px(0, fy, W, H - fy, '#a8a29e');
    for (let x = 0; x < W; x += 26) pen.px(x, fy, 1, H - fy, '#78716c');

    // Industrial studio window right
    pen.drawWindow(cx + 68, 16, 84, 62, '#292524', palette.sky[2], '#ffffff', true);
    pen.lightCone(cx + 110, 78, 70, 120, fy - 60, '#fef9c3', 0.1);

    // Left: Grounded 3-Tier Wooden Pottery Shelving Unit (posts down to fy!)
    const sx0 = 14;
    pen.px(sx0, 22, 4, fy - 22, '#78350f');
    pen.px(sx0 + 118, 22, 4, fy - 22, '#78350f');
    const glazeCols = ['#b45309', '#0f766e', '#be123c', '#1d4ed8', '#d97706', '#f5f5f4'];
    for (let row = 0; row < 3; row++) {
      const sy = 52 + row * 32;
      pen.bevelBox(sx0 - 2, sy, 126, 4, '#92400e', '#d97706', '#451a03', '#1c1917');
      for (let i = 0; i < 4; i++) {
        const vx = sx0 + 10 + i * 28;
        const col = glazeCols[(row * 4 + i) % glazeCols.length];
        // Vase/amphora silhouette with body, narrow neck & rim
        pen.bevelBox(vx, sy - 14, 14, 14, col, '#ffffff', '#1c1917', '#1c1917');
        pen.px(vx + 3, sy - 19, 8, 5, col);
        pen.px(vx + 2, sy - 21, 10, 2, '#f5f5f4');
      }
    }

    // Center-Left: Brick Ceramic Kiln with exhaust vent & glowing peephole
    pen.px(cx - 20, 0, 10, 44, '#44403c');
    pen.bevelBox(cx - 38, 44, 46, fy - 44, '#78716c', '#d6d3d1', '#44403c', '#1c1917');
    pen.glow(cx - 15, fy - 34, 12, '#f97316', 0.35);
    pen.disc(cx - 15, fy - 34, 4, '#fb923c');

    // Right-Center: Grounded Pottery Wheel Station + Spinning Wet Clay Pot + Potter on Stool!
    const wx = cx + 48;
    pen.px(wx - 16, fy - 20, 4, 20, '#334155');
    pen.px(wx + 12, fy - 20, 4, 20, '#334155');
    pen.bevelBox(wx - 20, fy - 24, 40, 6, '#94a3b8', '#f8fafc', '#475569', '#090910'); // splash pan
    const spin = t * 5;
    pen.px(wx - 10, fy - 27, 20, 3, '#cbd5e1'); // spinning wheel head
    pen.bevelBox(wx - 7, fy - 41, 14, 14, '#c2410c', '#fdba74', '#7c2d12', '#1c1917'); // wet clay vessel
    pen.px(wx - 5 + Math.round(Math.cos(spin) * 3), fy - 36, 4, 2, '#fed7aa');
    // Water bucket on floor beside wheel
    pen.bevelBox(wx + 24, fy - 12, 12, 12, '#64748b', '#cbd5e1', '#1e293b');

    // Potter seated on stool shaping clay
    pen.bevelBox(cx + 6, fy - 12, 16, 12, '#78350f', '#d97706', '#451a03');
    pen.drawPerson(cx + 14, fy - 6, { dir: 1, sitting: true, walkPhase: t * 3, shirt: '#fff7ed', apron: true });
    return true;
  }

  return false;
}

export function tryExtraCity(pen, theme, W, H, t) {
  const layout = theme.cityLayout;
  const cx = Math.floor(W / 2);
  const hy = Math.floor(H * 0.66);
  const { palette } = theme;
  if (!layout || !layout.startsWith('city_') || !EXTRA_CITIES.has(layout)) return false;

  if (layout === 'city_dubai') {
    // Distant Downtown Dubai glass towers + promenade
    for (let i = 0; i < 10; i++) {
      const bx = Math.floor((i / 10) * W);
      if (Math.abs(bx - cx) < 28) continue;
      const bh = 28 + (i % 3) * 16;
      pen.bevelBox(bx, hy - bh, 22, bh, '#0f172a', '#38bdf8', '#020617', '#020617');
      for (let wy = hy - bh + 5; wy < hy - 6; wy += 6) {
        pen.px(bx + 4, wy, 3, 2, palette.accent);
        pen.px(bx + 12, wy, 3, 2, '#7dd3fc');
      }
    }
    // Iconic stepped Burj Khalifa spire soaring to hy - 122
    const tiers = [
      { w: 28, h: 24, y: hy - 24 },
      { w: 22, h: 24, y: hy - 48 },
      { w: 16, h: 24, y: hy - 72 },
      { w: 10, h: 22, y: hy - 94 },
      { w: 5, h: 16, y: hy - 110 }
    ];
    tiers.forEach((tr) => {
      pen.bevelBox(cx - Math.floor(tr.w / 2), tr.y, tr.w, tr.h, '#475569', '#e2e8f0', '#1e293b');
      for (let wy = tr.y + 3; wy < tr.y + tr.h - 2; wy += 4) {
        pen.px(cx - Math.floor(tr.w / 4), wy, 2, 2, '#bae6fd');
      }
    });
    pen.px(cx - 1, hy - 124, 2, 14, '#f8fafc');
    pen.glow(cx, hy - 124, 14, palette.accent, 0.45);
    // Waterfront stone promenade & choreographed Dubai Fountain arcs
    pen.bevelBox(0, hy - 5, W, 5, '#334155', '#94a3b8', '#0f172a');
    for (let j = -5; j <= 5; j++) {
      const h = 10 + Math.abs(Math.sin(t * 2.4 + j * 0.5)) * 24;
      const fx = cx + j * 11;
      pen.px(fx, hy - h, 2, h, '#bae6fd');
      pen.px(fx - 1, hy - h, 4, 2, '#ffffff');
    }
    pen.px(0, hy, W, H - hy, '#0c4a6e');
    return true;
  }

  if (layout === 'city_barcelona') {
    // Warm Eixample Mediterranean buildings flanking plaza + palm trees
    [0, 36, W - 72, W - 36].forEach((bx, i) => {
      const bh = 42 + (i % 2) * 10;
      pen.bevelBox(bx, hy - bh, 34, bh, '#b45309', '#fde68a', '#78350f', '#1c1917');
      for (let wy = hy - bh + 8; wy < hy - 8; wy += 12) pen.drawWindow(bx + 8, wy, 7, 8, '#451a03', '#fef08a', '#fff', false);
    });
    // Gaudi Sagrada Familia Basilica: wide stone nave, rose window, arched portal & 4 conical lattice spires!
    pen.bevelBox(cx - 56, hy - 44, 112, 44, '#d6b48a', '#fef3c7', '#78350f', '#1c1917');
    pen.disc(cx, hy - 28, 8, '#1c1917');
    pen.disc(cx, hy - 28, 6, palette.accent); // glowing rose window
    pen.px(cx - 8, hy - 16, 16, 16, '#1c1917'); // Nativity portal arch
    [cx - 46, cx - 20, cx + 20, cx + 46].forEach((sx, i) => {
      const spireH = (i === 1 || i === 2) ? 62 : 50;
      const topY = hy - 40 - spireH;
      for (let r = 0; r < spireH; r++) {
        const w = Math.max(3, Math.floor(3 + (r / spireH) * 13));
        pen.px(sx - Math.floor(w / 2), topY + r, w, 1, r % 6 === 0 ? '#78350f' : '#d97706');
      }
      pen.glow(sx, topY - 2, 7, '#fde047', 0.35);
      pen.px(sx - 2, topY - 4, 4, 4, '#facc15'); // Gaudí starburst finial
    });
    // Plaza ground & palms
    pen.px(0, hy, W, H - hy, '#44403c');
    pen.px(0, hy, W, 3, '#78716c');
    return true;
  }

  if (layout === 'city_istanbul') {
    // Golden Horn hill & Waterfront Galata houses
    pen.bevelBox(0, hy - 14, W, 14, '#334155', '#94a3b8', '#0f172a');
    // Blue Mosque / Hagia Sophia: stone courtyard, grand central dome, cascading semi-domes & 4 slender minarets!
    pen.bevelBox(cx - 64, hy - 34, 128, 34, '#e7e5e4', '#ffffff', '#78716c', '#090910');
    pen.disc(cx - 32, hy - 34, 16, '#cbd5e1');
    pen.disc(cx + 32, hy - 34, 16, '#cbd5e1');
    pen.disc(cx, hy - 42, 26, '#e2e8f0');
    pen.px(cx - 20, hy - 26, 40, 14, '#1e293b');
    for (let wx = cx - 16; wx <= cx + 12; wx += 7) pen.px(wx, hy - 22, 4, 6, '#fde68a');
    // 4 Slender Minarets with balconies and pointed spires
    [cx - 72, cx - 50, cx + 50, cx + 72].forEach((mx) => {
      pen.bevelBox(mx - 2, hy - 74, 5, 74, '#f5f5f4', '#ffffff', '#94a3b8', '#090910');
      pen.px(mx - 4, hy - 54, 9, 2, '#475569');
      pen.px(mx - 1, hy - 84, 3, 10, '#334155');
      pen.px(mx, hy - 87, 2, 3, '#facc15');
    });
    // Bosphorus double-deck passenger ferry gliding across strait
    const fx = ((t * 18) % (W + 70)) - 35;
    pen.bevelBox(fx, hy + 8, 42, 7, '#f8fafc', '#ffffff', '#94a3b8', '#090910');
    pen.bevelBox(fx + 5, hy + 1, 32, 7, '#e2e8f0', '#ffffff', '#64748b', '#090910');
    for (let w = 8; w < 34; w += 6) pen.px(fx + w, hy + 3, 3, 3, '#fef08a');
    pen.px(fx + 18, hy - 6, 5, 7, '#ef4444');
    pen.px(0, hy, W, H - hy, '#1e3a5f');
    return true;
  }

  if (layout === 'city_chicago') {
    // Chicago Skyline: Willis (Sears) Tower bundled tubes + twin spires, John Hancock X-braced tower & Riverfront buildings
    for (let i = 0; i < 9; i++) {
      const bx = Math.floor(i * (W / 9));
      const bh = 38 + (i % 4) * 16;
      pen.bevelBox(bx, hy - bh, 32, bh, '#1e293b', '#64748b', '#020617', '#020617');
      for (let wy = hy - bh + 5; wy < hy - 28; wy += 6) {
        pen.px(bx + 6, wy, 3, 2, '#fef08a');
        pen.px(bx + 18, wy, 3, 2, '#93c5fd');
      }
    }
    // Willis (Sears) Tower left-center
    pen.bevelBox(cx - 88, hy - 96, 26, 96, '#0f172a', '#475569', '#020617', '#020617');
    pen.bevelBox(cx - 84, hy - 112, 18, 16, '#0f172a', '#64748b', '#020617');
    pen.px(cx - 80, hy - 128, 2, 16, '#e2e8f0');
    pen.px(cx - 72, hy - 128, 2, 16, '#e2e8f0');
    // John Hancock tapered X-braced tower right
    pen.bevelBox(cx + 68, hy - 102, 24, 102, '#1e293b', '#64748b', '#020617', '#020617');
    pen.px(cx + 75, hy - 116, 2, 14, '#e2e8f0');
    pen.px(cx + 83, hy - 116, 2, 14, '#e2e8f0');

    // Grounded Chicago "L" Elevated Steel Trestle (track girder + sturdy steel columns down to hy!)
    const trackY = hy - 26;
    for (let px0 = 18; px0 < W; px0 += 54) {
      pen.bevelBox(px0, trackY + 6, 7, 20, '#334155', '#64748b', '#090910');
      pen.px(px0 - 2, trackY + 6, 11, 3, '#475569');
    }
    pen.px(0, trackY - 1, W, 1, '#e2e8f0'); // rail
    pen.bevelBox(0, trackY, W, 6, '#1e293b', '#64748b', '#090910');
    // Multi-car CTA Loop Train riding ON the elevated rail
    const train = ((t * 52) % (W + 160)) - 130;
    for (let c = 0; c < 3; c++) {
      const carX = train + c * 36;
      pen.px(carX + 4, trackY - 2, 6, 2, '#090910');
      pen.px(carX + 22, trackY - 2, 6, 2, '#090910');
      pen.bevelBox(carX, trackY - 13, 33, 11, '#cbd5e1', '#ffffff', '#475569', '#090910');
      pen.px(carX + 1, trackY - 5, 31, 2, palette.accent);
      for (let w = 4; w < 28; w += 6) pen.px(carX + w, trackY - 10, 4, 4, '#fef08a');
    }
    pen.glow(train + 108, trackY - 7, 12, '#fef08a', 0.35);
    pen.px(0, hy, W, H - hy, '#0f172a');
    return true;
  }

  if (layout === 'city_bali') {
    // Distant Mount Agung volcano silhouette & tropical palms
    for (let x = 0; x < W; x++) {
      const v = Math.max(0, 46 - Math.abs(x - cx) * 0.45);
      if (v > 0) pen.px(x, hy - 22 - v, 1, v + 22, '#166534');
    }
    // Contoured lush emerald rice terraces stepping down to hy
    for (let step = 0; step < 5; step++) {
      const y = hy - 4 - step * 10;
      const curve = (step % 2 === 0 ? 1 : -1) * 4;
      for (let x = 0; x < W; x++) {
        const dy = Math.round(Math.sin(x * 0.025 + step) * 3) + curve;
        pen.px(x, y + dy, 1, 14, step % 2 ? '#22c55e' : '#15803d');
        pen.px(x, y + dy, 1, 2, '#86efac');
      }
    }
    // Grounded Candi Bentar Balinese Split Temple Gate resting on stone stairs!
    pen.bevelBox(cx - 46, hy - 14, 92, 16, '#57534e', '#a8a29e', '#292524', '#090910');
    for (let s = 0; s < 4; s++) pen.px(cx - 20 + s * 2, hy - 12 + s * 3, 40 - s * 4, 2, '#d6d3d1');
    // Left & right carved volcanic stone split gate towers
    [cx - 34, cx + 14].forEach((tx) => {
      pen.bevelBox(tx, hy - 54, 20, 40, '#44403c', '#a8a29e', '#1c1917', '#090910');
      pen.bevelBox(tx + 2, hy - 66, 16, 12, '#57534e', '#d6d3d1', '#1c1917', '#090910');
      pen.bevelBox(tx + 5, hy - 74, 10, 8, '#78350f', '#fdba74', '#451a03', '#090910');
      pen.glow(tx + 10, hy - 24, 9, '#fde047', 0.25);
      pen.px(tx + 8, hy - 26, 4, 5, '#fef08a');
    });
    pen.px(0, hy, W, H - hy, '#14532d');
    return true;
  }

  if (layout === 'city_edinburgh') {
    // Distant misty Pentland hills + Old Town stone skyline right
    for (let x = 0; x < W; x++) {
      const mh = Math.floor(18 + Math.sin(x * 0.03) * 8);
      pen.px(x, hy - mh, 1, mh, '#334155');
    }
    // Old Town Edinburgh tenements & Gothic Scott Monument spire on right
    [cx + 84, cx + 118, cx - 146].forEach((tx, i) => {
      const th = 34 + (i % 2) * 10;
      pen.bevelBox(tx, hy - th, 28, th, '#475569', '#94a3b8', '#1e293b', '#090910');
      for (let wy = hy - th + 6; wy < hy - 6; wy += 9) pen.px(tx + 6, wy, 4, 5, '#fde68a');
      for (let wy = hy - th + 6; wy < hy - 6; wy += 9) pen.px(tx + 17, wy, 4, 5, '#fde68a');
    });
    pen.px(cx + 68, hy - 52, 4, 52, '#1e293b');
    pen.px(cx + 69, hy - 66, 2, 14, '#0f172a');

    // Dramatic Volcanic Basalt Castle Rock Crag centered
    for (let x = cx - 96; x <= cx + 96; x++) {
      const dist = Math.abs(x - cx) / 96;
      const cliff = Math.floor((1 - dist * dist) * 58 + Math.sin(x * 0.28) * 4);
      const cragH = Math.max(12, cliff);
      pen.px(x, hy - cragH, 1, cragH, Math.abs(x - cx) < 58 ? '#334155' : '#1e293b');
      if (cragH > 34 && x % 7 === 0) pen.px(x, hy - cragH + 6, 2, cragH - 12, '#0f172a');
    }

    // Iconic Multi-Tiered Edinburgh Castle perched solidly atop Castle Rock!
    const base = hy - 52;
    // Curtain walls & Half Moon Battery curved bastion right
    pen.bevelBox(cx - 54, base - 16, 108, 22, '#64748b', '#cbd5e1', '#334155', '#090910');
    pen.bevelBox(cx + 24, base - 20, 34, 26, '#94a3b8', '#e2e8f0', '#475569', '#090910');
    for (let bx = cx - 54; bx <= cx + 54; bx += 7) pen.px(bx, base - 20, 4, 4, '#64748b'); // battlements
    // Great Hall & Crown Square Keep center + warm lit windows
    pen.bevelBox(cx - 32, base - 38, 52, 22, '#475569', '#cbd5e1', '#1e293b', '#090910');
    for (let r = 0; r < 10; r++) pen.px(cx - 34 + r, base - 48 + r, 56 - r * 2, 1, '#1e293b'); // pitched roof
    [-22, -8, 6].forEach((dx) => {
      pen.glow(cx + dx + 2, base - 28, 7, '#fde68a', 0.25);
      pen.px(cx + dx, base - 31, 4, 6, '#fef08a');
    });
    // Left Gatehouse Turret & St Margaret's Chapel Spire
    pen.bevelBox(cx - 50, base - 34, 16, 18, '#64748b', '#e2e8f0', '#334155', '#090910');
    for (let r = 0; r < 10; r++) pen.px(cx - 42 - Math.floor(r * 0.7), base - 44 + r, Math.max(2, Math.floor(r * 1.4)), 1, '#0f172a');
    // Clock Tower & Waving Scottish Saltire Banner atop Keep
    pen.bevelBox(cx + 4, base - 50, 14, 16, '#64748b', '#e2e8f0', '#334155', '#090910');
    pen.disc(cx + 11, base - 42, 3, '#fef08a');
    pen.px(cx - 6, base - 64, 2, 18, '#e2e8f0');
    const wave = Math.floor(t * 5) % 2;
    pen.px(cx - 4, base - 64 + wave, 11, 6, '#1d4ed8');
    pen.px(cx - 4, base - 62 + wave, 11, 2, '#ffffff');

    // Cobblestone Royal Mile foreground & warm Victorian gas streetlamps
    pen.px(0, hy, W, H - hy, '#1c1917');
    for (let y = hy + 6; y < H; y += 8) pen.px(0, y, W, 1, '#292524');
    [cx - 110, cx - 36, cx + 38, cx + 112].forEach((lx) => {
      pen.px(lx, hy - 14, 2, 14, '#090910');
      pen.glow(lx + 1, hy - 16, 9, '#fde68a', 0.3);
      pen.px(lx - 1, hy - 17, 4, 3, '#fef08a');
    });
    return true;
  }

  if (layout === 'city_mumbai') {
    // Taj Mahal Palace hotel silhouette left with red domes
    pen.bevelBox(cx - 140, hy - 54, 72, 48, '#cbd5e1', '#ffffff', '#64748b', '#090910');
    pen.disc(cx - 104, hy - 56, 14, '#b91c1c');
    for (let wx = cx - 134; wx < cx - 74; wx += 10) pen.px(wx, hy - 42, 4, 6, '#fef08a');

    // Stone seawall promenade (Queen's Necklace) along waterfront
    pen.bevelBox(0, hy - 8, W, 8, '#78716c', '#d6d3d1', '#44403c', '#090910');
    for (let i = 0; i < 10; i++) {
      const lx = 14 + i * 36;
      if (Math.abs(lx - cx) < 42) continue;
      pen.px(lx, hy - 22, 2, 14, '#1c1917');
      pen.glow(lx + 1, hy - 23, 8, '#fde68a', 0.34);
      pen.px(lx - 1, hy - 24, 4, 3, '#fef08a');
    }

    // Gateway of India Monument resting solidly on stone plaza!
    pen.bevelBox(cx - 38, hy - 48, 76, 40, '#e7d3b8', '#fffbeb', '#a16207', '#1c1917');
    // Grand central Indo-Saracenic pointed arch + flanking side arches
    pen.px(cx - 12, hy - 34, 24, 26, palette.sky[1]);
    pen.disc(cx, hy - 34, 12, palette.sky[1]);
    pen.px(cx - 30, hy - 24, 10, 16, palette.sky[1]);
    pen.px(cx + 20, hy - 24, 10, 16, palette.sky[1]);
    // Central dome & 4 corner chhatri turrets
    pen.disc(cx, hy - 50, 14, '#d6b48a');
    [-36, -18, 16, 34].forEach((dx) => {
      pen.bevelBox(cx + dx - 3, hy - 60, 6, 12, '#d6b48a', '#fffbeb', '#a16207');
      pen.disc(cx + dx, hy - 61, 4, '#b45309');
    });
    pen.px(0, hy, W, H - hy, '#0c4a6e');
    return true;
  }

  if (layout === 'city_havana') {
    // Malecón Pastel Colonial Buildings with Arched Colonnades, Balconies & Palm Trees
    const colors = ['#fb7185', '#fde68a', '#67e8f9', '#86efac', '#fdba74'];
    for (let i = 0; i < 6; i++) {
      const bx = i * 64;
      const bh = 54 + (i % 2) * 12;
      pen.bevelBox(bx, hy - bh, 60, bh, colors[i % colors.length], '#ffffff', '#334155', '#1c1917');
      pen.px(bx - 2, hy - bh - 3, 64, 3, '#f8fafc'); // cornice
      pen.drawWindow(bx + 10, hy - bh + 10, 12, 16, '#1c1917', '#fef08a', '#fff', true);
      pen.drawWindow(bx + 36, hy - bh + 10, 12, 16, '#1c1917', '#fef08a', '#fff', Math.sin(t + i) > 0);
      pen.px(bx + 6, hy - bh + 28, 48, 2, '#090910'); // wrought iron balcony
      // Ground floor colonnade arches
      pen.px(bx + 12, hy - 18, 12, 18, '#1e293b');
      pen.px(bx + 36, hy - 18, 12, 18, '#1e293b');
    }
    // Malecón stone seawall + full ground boulevard & turquoise Caribbean edge below!
    pen.px(0, hy, W, 18, '#57534e');
    pen.bevelBox(0, hy + 16, W, 6, '#d6d3d1', '#ffffff', '#78716c');
    pen.px(0, hy + 22, W, H - hy - 22, '#0284c7');
    // Classic 1950s Convertible cruising along Malecón boulevard
    const car = ((t * 36) % (W + 60)) - 30;
    pen.bevelBox(car, hy + 3, 34, 8, '#be123c', '#fda4af', '#4c0519', '#090910');
    pen.px(car + 10, hy - 2, 14, 5, '#bae6fd'); // windshield
    pen.px(car + 32, hy + 5, 3, 3, '#fef08a'); // chrome headlight
    pen.disc(car + 8, hy + 11, 3, '#090910');
    pen.disc(car + 25, hy + 11, 3, '#090910');
    return true;
  }

  return false;
}

const EXTRA_CITIES = new Set([
  'city_dubai', 'city_barcelona', 'city_istanbul', 'city_chicago',
  'city_bali', 'city_edinburgh', 'city_mumbai', 'city_havana'
]);

export function tryExtraFair(pen, theme, W, H, t) {
  const layout = theme.fairLayout;
  const cx = Math.floor(W / 2);
  const fy = Math.floor(H * 0.7);
  const { palette } = theme;

  if (layout === 'fair_ice_show') {
    // Ice Show Figure Loop: Arena Stands, Spotlights, Dasher Boards & Synchronized Figure Skaters!
    pen.px(0, 0, W, fy - 12, '#0f172a');
    // Tiered arena seating with spectators
    for (let row = 0; row < 4; row++) {
      const ry = 26 + row * 14;
      pen.px(0, ry, W, 10, row % 2 === 0 ? '#1e293b' : '#334155');
      for (let sx = 10; sx < W - 10; sx += 10) {
        pen.px(sx, ry - 4, 5, 5, (sx + row) % 3 === 0 ? palette.accent : (sx % 2 ? '#e2e8f0' : palette.accent2));
      }
    }
    // Overhead arena spotlights shining onto ice
    [cx - 80, cx + 80].forEach((lx) => {
      pen.bevelBox(lx - 6, 4, 12, 6, '#94a3b8', '#ffffff', '#334155');
      pen.lightCone(lx, 10, 10, 90, fy + 26, '#e0f2fe', 0.14);
    });
    // Rink dasher boards & glistening ice surface
    pen.bevelBox(0, fy - 16, W, 12, '#f8fafc', '#ffffff', '#94a3b8', '#090910');
    pen.px(0, fy - 10, W, 3, palette.accent);
    pen.px(0, fy - 4, W, H - fy + 4, '#bae6fd');
    pen.bevelBox(cx - 128, fy + 2, 256, H - fy - 8, '#e0f2fe', '#ffffff', '#7dd3fc', '#38bdf8');
    // Ice skaters gliding in figure-8 loop with sparkle trail
    const lap = (t * 0.35) % 1;
    const ang = lap * Math.PI * 2;
    const sx = cx + Math.cos(ang) * 78;
    const sy = fy + 20 + Math.sin(ang) * 16;
    person(pen, sx, sy, t * 2, Math.cos(ang) > 0 ? -1 : 1, '#f43f5e');
    const ang2 = ang + Math.PI;
    person(pen, cx + Math.cos(ang2) * 48, fy + 24 + Math.sin(ang2) * 10, t * 2, Math.cos(ang2) > 0 ? -1 : 1, '#0284c7');
    return true;
  }

  if (layout === 'fair_rodeo') {
    // Rodeo Ring Gallop: Dusk Bleachers, Floodlights, Corral Fence, Chute Gate & Galloping Horse + Cowboy!
    pen.px(0, 0, W, fy - 24, palette.sky[1]);
    // Grandstand bleachers & stadium floodlights in background
    pen.bevelBox(cx - 130, fy - 62, 260, 38, '#451a03', '#b45309', '#1c1917');
    for (let sx = cx - 120; sx < cx + 120; sx += 12) {
      pen.px(sx, fy - 56, 5, 5, sx % 24 === 0 ? palette.accent : '#f8fafc');
      pen.px(sx + 4, fy - 44, 5, 5, '#fde68a');
    }
    [cx - 140, cx + 136].forEach((lx) => {
      pen.px(lx, 18, 4, fy - 42, '#334155');
      pen.bevelBox(lx - 6, 12, 16, 8, '#fef08a', '#ffffff', '#f59e0b');
      pen.glow(lx + 2, 16, 18, '#fef08a', 0.25);
    });
    // Sandy rodeo dirt floor & grounded wooden corral fence rails
    pen.px(0, fy - 24, W, H - fy + 24, '#a16207');
    pen.disc(cx, fy + 16, 92, '#ca8a04');
    for (let fx = 8; fx < W; fx += 24) {
      pen.px(fx, fy - 28, 3, 18, '#451a03');
    }
    pen.px(0, fy - 24, W, 2, '#78350f');
    pen.px(0, fy - 17, W, 2, '#78350f');
    // Galloping Bronco Horse & Cowboy Rider
    const gallop = (t * 0.35) % 1;
    const gx = cx - 76 + gallop * 152;
    const gy = fy + 14 + Math.sin(gallop * Math.PI * 4) * 5;
    const stride = Math.round(Math.sin(t * 14) * 4);
    pen.px(gx + 2, gy + 5, 3, 7 + stride, '#451a03'); // hind leg
    pen.px(gx + 15, gy + 5, 3, 7 - stride, '#451a03'); // front leg
    pen.bevelBox(gx, gy - 2, 20, 8, '#7c2d12', '#b45309', '#451a03', '#090910'); // horse body
    pen.px(gx - 4, gy, 4, 4, '#292524'); // tail
    pen.px(gx + 16, gy - 8, 6, 8, '#7c2d12'); // neck & head
    pen.px(gx + 20, gy - 8, 5, 4, '#7c2d12');
    pen.drawPerson(gx + 9, gy - 1, { dir: 1, sitting: true, shirt: palette.accent, hat: '#78350f' });
    return true;
  }

  if (layout === 'fair_marionette') {
    // Marionette Stage Bow: Velvet Curtains, Proscenium Arch, Footlights, Crossbar Strings & Seated Audience!
    pen.px(0, 0, W, fy, '#2e1065');
    pen.px(0, fy, W, H - fy, '#4c1d95');
    // Ornate proscenium theater frame & wooden stage floor
    pen.bevelBox(cx - 104, 18, 208, fy - 12, '#581c87', '#facc15', '#1e1b4b', '#090910');
    pen.px(cx - 90, 30, 180, fy - 40, '#1e1b4b'); // stage interior
    // Painted castle backdrop inside stage
    pen.px(cx - 88, 64, 176, fy - 74, '#312e81');
    pen.bevelBox(cx - 24, 52, 48, 42, '#6366f1', '#c7d2fe', '#1e1b4b');
    // Red velvet side curtains + top scalloped valance
    pen.bevelBox(cx - 96, 26, 20, fy - 34, '#991b1b', '#ef4444', '#450a0a');
    pen.bevelBox(cx + 76, 26, 20, fy - 34, '#991b1b', '#ef4444', '#450a0a');
    pen.bevelBox(cx - 96, 24, 192, 12, '#b91c1c', '#facc15', '#450a0a');
    // Stage floor & glowing footlights
    pen.bevelBox(cx - 108, fy - 12, 216, 12, '#78350f', '#d97706', '#451a03', '#090910');
    for (let lx = cx - 72; lx <= cx + 72; lx += 24) {
      pen.glow(lx, fy - 12, 10, '#fde68a', 0.25);
      pen.px(lx - 2, fy - 14, 4, 3, '#fef08a');
    }
    // Puppeteer control crossbar & marionette strings
    const bob = Math.round(Math.sin(t * 4) * 5);
    pen.px(cx - 14, 40, 28, 3, '#d97706');
    pen.px(cx - 8, 43, 1, fy - 62 + bob, '#e2e8f0');
    pen.px(cx + 8, 43, 1, fy - 62 + bob, '#e2e8f0');
    person(pen, cx, fy - 14 + bob, t, 1, '#ef4444');
    // Seated theater audience in front of stage
    for (let ax = cx - 96; ax <= cx + 96; ax += 28) {
      pen.bevelBox(ax - 7, fy + 10, 14, 12, '#7f1d1d', '#ef4444', '#450a0a');
      pen.disc(ax, fy + 8, 4, '#090910');
    }
    return true;
  }

  if (layout === 'fair_airshow') {
    // Airshow Smoke Loop: Airfield Runway, Control Tower, Festival Tents, Spectators & Looping Stunt Biplanes!
    for (let x = 0; x < W; x++) {
      const mh = Math.floor(14 + Math.sin(x * 0.025) * 6);
      pen.px(x, fy - mh, 1, mh, '#15803d');
    }
    // Airfield grass & tarmac runway
    pen.px(0, fy, W, H - fy, '#166534');
    pen.px(0, fy + 10, W, 16, '#334155');
    for (let dx = 10; dx < W; dx += 24) pen.px(dx, fy + 17, 12, 2, '#f8fafc');
    // Airfield control tower & striped festival tents
    pen.bevelBox(cx - 134, fy - 42, 14, 42, '#cbd5e1', '#ffffff', '#64748b', '#090910');
    pen.bevelBox(cx - 140, fy - 52, 26, 10, '#0284c7', '#bae6fd', '#0f172a', '#090910');
    pen.bevelBox(cx + 96, fy - 22, 34, 22, '#ef4444', '#ffffff', '#7f1d1d', '#090910');
    for (let s = 0; s < 5; s++) pen.px(cx - 40 + s * 22, fy + 8, 4, 6, s % 2 ? palette.accent : '#f8fafc');

    // Two synchronized aerobatic stunt biplanes + billowing smoke trails
    [0, 0.5].forEach((offset, pi) => {
      const lap = (t * 0.28 + offset) % 1;
      const ang = lap * Math.PI * 2;
      const rx = 96;
      const ry = 32;
      const px0 = cx + Math.cos(ang) * rx;
      const py0 = fy - 58 + Math.sin(ang) * ry;
      for (let s = 1; s < 14; s++) {
        const a2 = ang - s * 0.09;
        const sx = cx + Math.cos(a2) * rx;
        const sy = fy - 58 + Math.sin(a2) * ry;
        pen.disc(sx, sy, s < 5 ? 2 : 1, rgba('#ffffff', Math.max(0.1, 0.65 - s * 0.04)));
      }
      const dir = -Math.sin(ang) >= 0 ? 1 : -1;
      const planeCol = pi === 0 ? '#ef4444' : '#facc15';
      pen.bevelBox(px0 - 8, py0 - 2, 16, 4, planeCol, '#ffffff', '#1e293b', '#090910');
      pen.px(px0 - 3, py0 - 6, 8, 2, '#f8fafc'); // upper biplane wing
      pen.px(px0 + (dir > 0 ? -9 : 7), py0 - 5, 3, 4, planeCol); // tail fin
    });
    return true;
  }

  if (layout === 'fair_food_stalls') {
    // Steam Food Stall Row: String Lights, Striped Awnings, Counters, Cooks, Glowing Grills & Market Crowd!
    pen.px(0, 0, W, fy, palette.sky[0]);
    // Overhead festive string lights
    for (let x = 10; x < W - 10; x += 14) {
      const ly = 16 + Math.round(Math.sin(x * 0.05) * 4);
      pen.glow(x, ly, 6, x % 28 === 0 ? '#fde047' : '#fb7185', 0.25);
      pen.px(x, ly, 2, 2, x % 28 === 0 ? '#fef08a' : '#fda4af');
    }
    const stalls = ['#ef4444', '#f59e0b', '#22c55e', '#38bdf8', '#e879f9'];
    stalls.forEach((col, i) => {
      const x = 12 + i * 74;
      // Stall frame, striped awning, warm lantern, vendor & serving counter
      pen.bevelBox(x, fy - 52, 62, 52, '#292524', '#78716c', '#090910', '#090910');
      pen.px(x + 4, fy - 42, 54, 24, '#1c1917');
      pen.glow(x + 31, fy - 30, 18, '#fb923c', 0.28);
      pen.drawPerson(x + 30, fy - 18, { dir: 1, walkPhase: t * 3 + i, shirt: '#ffffff', apron: true });
      pen.bevelBox(x + 2, fy - 20, 58, 20, col, '#ffffff', '#090910', '#090910'); // front counter
      // Striped canopy awning
      for (let ax = x - 2; ax < x + 64; ax += 8) {
        pen.px(ax, fy - 58, 8, 8, ((ax / 8) | 0) % 2 === 0 ? col : '#fff7ed');
      }
      // Glowing paper lantern + rising steam plume
      pen.px(x + 8, fy - 46, 5, 7, '#ef4444');
      const steam = (t * 14 + i * 5) % 18;
      pen.disc(x + 44, fy - 24 - steam, 2, rgba('#ffffff', 0.6));
    });
    // Cobblestone street & hungry market visitors
    pen.px(0, fy, W, H - fy, '#44403c');
    for (let v = 0; v < 4; v++) {
      const dir = v % 2 === 0 ? 1 : -1;
      const vx = dir > 0 ? ((t * 16 + v * 90) % (W + 30)) - 15 : W - (((t * 14 + v * 85) % (W + 30)) - 15);
      person(pen, vx, fy + 14 + (v % 2) * 8, t, dir, v % 2 ? '#ffffff' : palette.accent2);
    }
    return true;
  }

  if (layout === 'fair_parade_route') {
    // Marching Band Route: Town Shopfronts, Bunting, Sidewalk Crowd & Uniformed Brass/Drum Marching Band!
    pen.px(0, 0, W, fy - 16, palette.sky[1]);
    // Town buildings & cheering spectators lining sidewalk
    for (let bx = 0; bx < W; bx += 54) {
      const bh = 44 + ((bx / 54) % 2) * 12;
      pen.bevelBox(bx, fy - 16 - bh, 50, bh, '#334155', '#94a3b8', '#1e293b', '#090910');
      pen.drawWindow(bx + 10, fy - 16 - bh + 10, 10, 12, '#090910', '#fef08a', '#fff', true);
      pen.drawWindow(bx + 28, fy - 16 - bh + 10, 10, 12, '#090910', '#fef08a', '#fff', true);
    }
    // Sidewalk & crowd barrier
    pen.px(0, fy - 16, W, 18, '#64748b');
    for (let cx0 = 16; cx0 < W; cx0 += 28) {
      person(pen, cx0, fy - 4, t * 0.5, 1, cx0 % 56 === 16 ? '#e2e8f0' : palette.accent2);
    }
    pen.px(0, fy - 2, W, 3, '#cbd5e1');
    // Asphalt parade street
    pen.px(0, fy + 1, W, H - fy - 1, '#334155');
    pen.px(0, fy + 24, W, 2, '#facc15');
    // Uniformed marching band stepping in sync!
    const march = (t * 24) % (W + 120);
    for (let i = 0; i < 8; i++) {
      const x = ((march + i * 38) % (W + 120)) - 60;
      const isLeader = i === 7;
      pen.drawPerson(x, fy + 22, { dir: 1, walkPhase: t * 8 + i, shirt: isLeader ? '#ffffff' : palette.accent, hat: '#0f172a' });
      if (i % 2 === 0) {
        // Golden brass horn / tuba!
        pen.px(x + 3, fy + 9, 5, 4, '#facc15');
      } else if (isLeader) {
        // Baton & tall parade flag
        pen.px(x + 4, fy + 2, 1, 16, '#ffffff');
        pen.px(x + 5, fy + 2 + Math.round(Math.sin(t * 6)), 9, 5, palette.accent);
      } else {
        // Snare drum strapped in front
        pen.bevelBox(x + 1, fy + 12, 6, 5, '#f8fafc', '#ffffff', '#94a3b8');
      }
    }
    return true;
  }

  return false;
}
