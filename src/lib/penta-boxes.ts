// マイナーペンタトニックの 5 ボックス
// Box の offsets は「6弦上のルート位置」からの相対フレット。
// 各弦に 2 つずつスケール音が並ぶ。

import {
  rootFretOnSixth,
  STRING_OPEN_CLASS,
  pentaDegree,
} from "@/lib/music";

export interface Box {
  num: number; // 1..5
  // 6→1 弦の順で、各弦の offset 配列（root フレット基準）
  offsets: number[][];
}

// Tim Pierce 本のレイアウト準拠。すべて A minor pentatonic（rootFret=5）で
// 検証済みのフレット位置を、offset 表現に変換したもの。
export const MINOR_PENTA_BOXES: Box[] = [
  {
    num: 1,
    offsets: [
      [0, 3], // 6: R, ♭3
      [0, 2], // 5: 4, 5
      [0, 2], // 4: ♭7, R
      [0, 2], // 3: ♭3, 4
      [0, 3], // 2: 5, ♭7
      [0, 3], // 1: R, ♭3
    ],
  },
  {
    num: 2,
    offsets: [
      [3, 5], // 6: ♭3, 4
      [2, 5], // 5: 5, ♭7
      [2, 5], // 4: R, ♭3
      [2, 4], // 3: 4, 5
      [3, 5], // 2: ♭7, R
      [3, 5], // 1: ♭3, 4
    ],
  },
  {
    num: 3,
    offsets: [
      [5, 7], // 6: 4, 5
      [5, 7], // 5: ♭7, R
      [5, 7], // 4: ♭3, 4
      [4, 7], // 3: 5, ♭7
      [5, 8], // 2: R, ♭3
      [5, 7], // 1: 4, 5
    ],
  },
  {
    num: 4,
    offsets: [
      [7, 10], // 6: 5, ♭7
      [7, 10], // 5: R, ♭3
      [7, 9],  // 4: 4, 5
      [7, 9],  // 3: ♭7, R
      [8, 10], // 2: ♭3, 4
      [7, 10], // 1: 5, ♭7
    ],
  },
  {
    num: 5,
    offsets: [
      [10, 12], // 6: ♭7, R
      [10, 12], // 5: ♭3, 4
      [9, 12],  // 4: 5, ♭7
      [9, 12],  // 3: R, ♭3
      [10, 12], // 2: 4, 5
      [10, 12], // 1: ♭7, R
    ],
  },
];

export interface BoxNote {
  string: number; // 1..6
  fret: number;
  noteIdx: number; // C=0
  interval: number; // root からの半音
  degree: string; // "R", "♭3" 等
  isRoot: boolean;
}

export interface ResolvedBox {
  num: number;
  notes: BoxNote[];
  minFret: number;
  maxFret: number;
}

// 与えられたルート音と各ボックスについて、絶対フレット位置と音情報を計算する。
// フレット 0..maxFret に収まるよう、必要なら -12 オクターブシフト。
export function resolveBox(
  rootNote: string,
  box: Box,
  options: { maxFret?: number } = {},
): ResolvedBox | null {
  const { maxFret = 17 } = options;
  const rootFret = rootFretOnSixth(rootNote);
  const rootIdx = ((rootFret + 4) % 12 + 12) % 12; // 6弦 root のクロマチック
  // strings は 6→1 の順
  const stringNums = [6, 5, 4, 3, 2, 1];

  // 一旦、root + offset の絶対フレットを計算
  let frets: number[][] = box.offsets.map((arr) => arr.map((o) => rootFret + o));
  // すべてのフレットが maxFret に収まるよう、必要なら -12 ずつ下げる
  while (frets.flat().some((f) => f > maxFret)) {
    frets = frets.map((arr) => arr.map((f) => f - 12));
  }
  // どれかが負数になれば無効
  if (frets.flat().some((f) => f < 0)) return null;

  const notes: BoxNote[] = [];
  let minFret = Infinity;
  let maxFretVal = -Infinity;
  for (let si = 0; si < stringNums.length; si++) {
    const s = stringNums[si];
    const openClass = STRING_OPEN_CLASS[s];
    for (const fret of frets[si]) {
      const noteIdx = (openClass + fret) % 12;
      const interval = ((noteIdx - rootIdx) % 12 + 12) % 12;
      const degree = pentaDegree(interval);
      const isRoot = interval === 0;
      notes.push({ string: s, fret, noteIdx, interval, degree, isRoot });
      if (fret < minFret) minFret = fret;
      if (fret > maxFretVal) maxFretVal = fret;
    }
  }

  return { num: box.num, notes, minFret, maxFret: maxFretVal };
}

export function resolveAllBoxes(
  rootNote: string,
  options: { maxFret?: number } = {},
): ResolvedBox[] {
  return MINOR_PENTA_BOXES.map((b) => resolveBox(rootNote, b, options)).filter(
    (b): b is ResolvedBox => b !== null,
  );
}
