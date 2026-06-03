"use client";

import { useMemo, useState } from "react";
import { ALL_ROOTS } from "@/lib/music";
import { resolveAllBoxes } from "@/lib/penta-boxes";
import BoxFretboard from "@/components/BoxFretboard";

export default function Home() {
  const [rootNote, setRootNote] = useState<string>("A");
  const [display, setDisplay] = useState<"note" | "degree">("note");

  const boxes = useMemo(() => resolveAllBoxes(rootNote), [rootNote]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <h1 className="mb-1 text-2xl font-bold text-amber-400">🎸 Penta-Box</h1>
      <p className="mb-6 text-xs text-neutral-500">
        マイナーペンタトニックの 5 ボックスをキー別に表示して練習する
      </p>

      <div className="mb-3">
        <div className="mb-1.5 text-[10px] uppercase tracking-wider text-neutral-500">
          キー（マイナー）
        </div>
        <div className="flex flex-wrap gap-1.5">
          {ALL_ROOTS.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRootNote(r)}
              className={`rounded-md border px-2.5 py-1 font-mono text-xs transition-colors ${
                rootNote === r
                  ? "border-amber-400 bg-amber-400 text-black"
                  : "border-neutral-700 text-neutral-200 hover:border-amber-400/60"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-5">
        <div className="mb-1.5 text-[10px] uppercase tracking-wider text-neutral-500">
          表示
        </div>
        <div className="inline-flex rounded-lg border border-neutral-800 bg-neutral-900 p-[3px]">
          <button
            type="button"
            onClick={() => setDisplay("note")}
            className={`rounded-md px-2.5 py-1 text-[11px] transition-colors ${
              display === "note"
                ? "bg-amber-400 text-black"
                : "text-neutral-400 hover:text-neutral-200"
            }`}
          >
            音名
          </button>
          <button
            type="button"
            onClick={() => setDisplay("degree")}
            className={`rounded-md px-2.5 py-1 text-[11px] transition-colors ${
              display === "degree"
                ? "bg-amber-400 text-black"
                : "text-neutral-400 hover:text-neutral-200"
            }`}
          >
            度数
          </button>
        </div>
      </div>

      <div className="mb-4 flex items-baseline gap-3">
        <h2 className="font-mono text-3xl font-bold text-amber-400">
          {rootNote}m
        </h2>
        <span className="text-sm text-neutral-500">
          {rootNote} Minor Pentatonic
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {boxes.map((b) => (
          <div
            key={b.num}
            className="rounded-xl border border-neutral-800 bg-neutral-900/50 p-3"
          >
            <BoxFretboard box={b} rootNote={rootNote} display={display} />
          </div>
        ))}
      </div>

      <div className="mt-4 text-[10px] text-neutral-500">
        <span style={{ color: "#ec4899" }}>●</span> ルート &nbsp;
        <span className="text-neutral-300">●</span> その他のスケール音
      </div>
    </div>
  );
}
