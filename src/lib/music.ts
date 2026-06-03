// 音名・チューニング・度数

export const NOTES_SHARP = [
  "C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B",
] as const;

export const NOTES_FLAT = [
  "C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B",
] as const;

// 6 弦の開放音インデックス（C=0）。E=4
export const SIXTH_STRING_OPEN_IDX = 4;

// 6弦の各フレット（0..17）で出る音のインデックス
export function sixthStringNoteIndex(fret: number): number {
  return (SIXTH_STRING_OPEN_IDX + fret) % 12;
}

// ある音をルートとしたときの 6弦上のフレット位置（0..11）
export function rootFretOnSixth(rootNote: string): number {
  const idx = noteIndex(rootNote);
  return ((idx - SIXTH_STRING_OPEN_IDX) % 12 + 12) % 12;
}

export function noteIndex(name: string): number {
  const s = NOTES_SHARP.indexOf(name as (typeof NOTES_SHARP)[number]);
  if (s >= 0) return s;
  const f = NOTES_FLAT.indexOf(name as (typeof NOTES_FLAT)[number]);
  if (f >= 0) return f;
  return 0;
}

export function noteName(idx: number, preferFlat = false): string {
  const i = ((idx % 12) + 12) % 12;
  return preferFlat ? NOTES_FLAT[i] : NOTES_SHARP[i];
}

const FLAT_ROOTS = new Set(["F", "Bb", "Eb", "Ab", "Db", "Gb"]);
export function preferFlat(root: string): boolean {
  return FLAT_ROOTS.has(root);
}

export const ALL_ROOTS = [
  "C", "C#", "D", "Eb", "E", "F", "F#", "G", "Ab", "A", "Bb", "B",
] as const;

// マイナーペンタトニックの音程（R, ♭3, 4, 5, ♭7）
export const MINOR_PENTATONIC_INTERVALS = [0, 3, 5, 7, 10];

// 6→1 弦の開放音のクロマチックインデックス
// 6弦=E(4), 5弦=A(9), 4弦=D(2), 3弦=G(7), 2弦=B(11), 1弦=E(4)
export const STRING_OPEN_CLASS: Record<number, number> = {
  6: 4,
  5: 9,
  4: 2,
  3: 7,
  2: 11,
  1: 4,
};

// ある音の interval を minor pentatonic 度数記号に
export function pentaDegree(semitones: number): string {
  const s = ((semitones % 12) + 12) % 12;
  switch (s) {
    case 0: return "R";
    case 3: return "♭3";
    case 5: return "4";
    case 7: return "5";
    case 10: return "♭7";
    default: return String(s);
  }
}
