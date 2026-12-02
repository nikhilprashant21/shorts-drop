// 2D pixel-art "How a jellyfish sting works" - 100 BPM, beat = 0.6 s, 48 beats = 28.8 s.
export const FPS = 30, BPM = 100, B = 0.6, DUR_BEATS = 48, DURATION = 48 * 0.6;
export const SCENE_BARS = [[0, 2], [2, 4], [4, 6], [6, 8], [8, 10], [10, 12]];
export const clamp01 = (x) => Math.max(0, Math.min(1, x));
export const ease = (u) => { u = clamp01(u); return u * u * (3 - 2 * u); };
export const seg = (b, a, z) => clamp01((b - a) / (z - a));
export const STING = 4, ZOOM_IN = 8, POP = 15.5, FIRE = 16, ZOOM_OUT = 46;
export const NERVE = [27, 28, 29, 30];
export const TITLES = [ // [b0, b1, line]
  [0.2, 3.9, 'JELLYFISH STING'], [8.5, 15.9, 'STINGING CELLS'], [16, 23.9, 'FIRED IN 700 NS'], [24, 31.9, 'VENOM'],
  [32, 39.9, 'INFLAMMATION'], [40, 43.9, 'DAY 3'], [44, 45.9, 'DAY 7'], [46.2, 48, 'NOT A BITE. A HARPOON.'],
];
export const LABELS = [ // [b0, b1, text, id, side]
  [9, 15.9, 'TENTACLE', 'tent', 'R'], [10, 15.9, 'STINGING CELL', 'cell', 'R'],
  [11, 15.9, 'DEAD SKIN', 'dead', 'L'], [11.25, 15.9, 'EPIDERMIS', 'epi', 'L'], [11.5, 15.9, 'DERMIS', 'derm', 'L'], [11.75, 15.9, 'FAT', 'fat', 'L'], [12, 15.9, 'MUSCLE', 'mus', 'L'],
  [12.5, 15.9, 'TRIGGER HAIR', 'hair', 'L'],
  [18, 23.9, 'HARPOON THREAD', 'harp', 'R'], [19.5, 23.9, '5,400,000 G', 'g', 'L'],
  [26, 31.9, 'TOXINS', 'tox', 'R'], [27, 31.9, 'PAIN NERVE', 'nerve', 'L'],
  [33, 39.9, 'HISTAMINE', 'hist', 'R'], [35, 39.9, 'IMMUNE CELLS', 'imm', 'L'], [37, 39.9, 'WELT', 'welt', 'R'],
];
export const swell = (b) => b < 13 ? 0 : ease((b - 13) / 2.5);           // capsules take on water
export const harp = (b) => b < FIRE ? 0 : b < 17 ? 0.15 * ease(b - FIRE) : 0.15 + 0.85 * ease((b - 17) / 5);  // harpoon depth 0..1
export const venom = (b) => ease((b - 24.5) / 5.5);
export const inflam = (b) => ease((b - 33) / 5);
export const bulge = (b) => b < 34 ? 0 : b < 40 ? ease((b - 34) / 5) : b < 44 ? 0.55 : b < 46 ? 0.55 * (1 - ease((b - 44) / 1.5)) : 0;
export const SCENE_KIND = (b) => (b < ZOOM_IN || b >= ZOOM_OUT) ? 'sea' : 'skin';
export const HOOK_ZOOM = [1, 2, 1, 2, 2, 1, 2, 1]; // integer zoom per beat in the hook (cut every beat)
