// 1 つのペンタトニックボックスを描く小さめのフレットボード SVG。
// 6 弦すべて表示し、ボックス全体が見える範囲だけにズーム。

import {
  noteName,
  preferFlat,
} from "@/lib/music";
import type { ResolvedBox } from "@/lib/penta-boxes";

interface Props {
  box: ResolvedBox;
  rootNote: string;
  display: "note" | "degree";
}

export default function BoxFretboard({ box, rootNote, display }: Props) {
  const useFlats = preferFlat(rootNote);
  // 表示するフレット範囲：box の minFret-1 〜 maxFret+1
  const startFret = Math.max(0, box.minFret - 1);
  const visible = Math.max(5, box.maxFret - startFret + 2);

  const stringSpacing = 16;
  const fretWidth = 28;
  const padX = 24;
  const padY = 16;
  const width = padX * 2 + fretWidth * visible;
  const height = padY * 2 + stringSpacing * 5 + 14;

  // 表示順：上 = 1 弦（高 E）, 下 = 6 弦（低 E）
  const displayOrder = [1, 2, 3, 4, 5, 6];
  const stringRow: Record<number, number> = {};
  displayOrder.forEach((s, row) => (stringRow[s] = row));

  const inlayFrets = [3, 5, 7, 9, 12, 15];
  const doubleInlayFrets = [12];

  return (
    <div className="inline-block">
      <div className="mb-1 text-center text-xs font-bold text-amber-400">
        Pattern {box.num}
      </div>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="block"
        style={{ width, height }}
      >
        {/* 背景 */}
        <rect
          x={padX}
          y={padY - 4}
          width={fretWidth * visible}
          height={stringSpacing * 5 + 8}
          fill="#1a1a1d"
          rx={3}
        />
        {/* ナット（startFret==0 なら描く） */}
        {startFret === 0 ? (
          <rect
            x={padX - 3}
            y={padY - 4}
            width={4}
            height={stringSpacing * 5 + 8}
            fill="#e5e5e5"
          />
        ) : null}
        {/* インレイ */}
        {Array.from({ length: visible }, (_, i) => startFret + i + 1)
          .filter((f) => inlayFrets.includes(f))
          .map((f) => {
            const cx = padX + fretWidth * (f - startFret - 0.5);
            const cy = padY + (stringSpacing * 5) / 2;
            if (doubleInlayFrets.includes(f)) {
              return (
                <g key={f}>
                  <circle
                    cx={cx}
                    cy={cy - stringSpacing}
                    r={3}
                    fill="#3a3a3e"
                  />
                  <circle
                    cx={cx}
                    cy={cy + stringSpacing}
                    r={3}
                    fill="#3a3a3e"
                  />
                </g>
              );
            }
            return <circle key={f} cx={cx} cy={cy} r={3} fill="#3a3a3e" />;
          })}
        {/* フレット線 */}
        {Array.from({ length: visible + 1 }, (_, i) => (
          <line
            key={i}
            x1={padX + fretWidth * i}
            y1={padY - 4}
            x2={padX + fretWidth * i}
            y2={padY + stringSpacing * 5 + 4}
            stroke="#6a6a6e"
            strokeWidth={1.2}
          />
        ))}
        {/* 弦 */}
        {displayOrder.map((_, row) => (
          <line
            key={row}
            x1={padX}
            y1={padY + stringSpacing * row}
            x2={padX + fretWidth * visible}
            y2={padY + stringSpacing * row}
            stroke="#bbbbbb"
            strokeWidth={0.7 + row * 0.2}
            opacity={0.85}
          />
        ))}
        {/* フレット番号 */}
        {Array.from({ length: visible }, (_, i) => startFret + i + 1)
          .filter((f) => [3, 5, 7, 9, 12, 15, 17].includes(f))
          .map((f) => (
            <text
              key={f}
              x={padX + fretWidth * (f - startFret - 0.5)}
              y={padY + stringSpacing * 5 + 14}
              textAnchor="middle"
              fontSize={8}
              fill="#7a7a7e"
              fontFamily="monospace"
            >
              {f}
            </text>
          ))}
        {/* スケール音 */}
        {box.notes.map((n, i) => {
          const cx =
            n.fret === 0
              ? padX - 10
              : padX + fretWidth * (n.fret - startFret - 0.5);
          const cy = padY + stringSpacing * stringRow[n.string];
          return (
            <g key={i}>
              <circle
                cx={cx}
                cy={cy}
                r={8}
                fill={n.isRoot ? "#ec4899" : "#1f1f22"}
                stroke={n.isRoot ? "#fff" : "#cccccc"}
                strokeWidth={n.isRoot ? 1.2 : 1}
              />
              <text
                x={cx}
                y={cy + 3}
                textAnchor="middle"
                fontSize={7}
                fontWeight={700}
                fill={n.isRoot ? "#1a1a1d" : "#e5e5e5"}
                fontFamily="monospace"
              >
                {display === "degree"
                  ? n.degree
                  : noteName(n.noteIdx, useFlats)}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
