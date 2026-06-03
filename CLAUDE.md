# Penta-Box

Tim Pierce『Fretboard Logic』Chapter 2「Pentatonic Boxes」を基にした、
**マイナーペンタトニックの5ボックスをキー別に練習するアプリ**。

各キー（A minor、E minor、… 12 キー対応）について、Pattern 1〜5 の 5 つの
ペンタトニックボックスを並べて表示。ルート音はピンクで強調。

## 技術スタック
- Next.js 16 (App Router) + TypeScript + Tailwind CSS v4
- Vercel デプロイ（GitHub連携、mainにpushで自動デプロイ）

## プロジェクト構成
```
src/
  app/
    layout.tsx                  # ルートレイアウト
    page.tsx                    # メインUI
  components/
    BoxFretboard.tsx            # 1ボックス分の指板SVG
  lib/
    music.ts                    # 音名・チューニング・度数
    penta-boxes.ts              # 5ボックスの形と絶対フレット計算
```

## データの考え方

`MINOR_PENTA_BOXES`（penta-boxes.ts）に 5 ボックスを**6弦ルートからのフレット
オフセット**で定義。キーを切り替えると `rootFretOnSixth(rootNote)` で 6 弦上の
ルートフレットが決まり、全ボックスがそのフレット数だけシフトする。

高いキー（D, Eb, E... 以降）で Box 5 がフレット 17 を超えるときは、自動で
-12 オクターブシフトしてフィットさせる。

## 拡張予定（v1 以降）
- メジャーペンタトニック
- ブルーススケール（+♭5）
- ボックス間の接続（slide / 移動先のハイライト）

## デプロイ
`git push origin main` で Vercel が自動デプロイ。

## 関連プロジェクト
- triad-map: https://triad-map.vercel.app
- chord-inversion: https://chord-inversion.vercel.app
- chord-lab: https://chord-lab-ten.vercel.app
- key-lab: https://key-lab-kappa.vercel.app

@AGENTS.md
