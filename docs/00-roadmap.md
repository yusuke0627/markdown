# ロードマップ

この教材では、`TypeScript + Electron` で 2 ペインの Markdown リーダーをゼロベースで組み立てます。最終的には、左の editor に入力した Markdown を右の viewer にリアルタイム表示し、表示部分は自前の parser で HTML に変換します。

## 学習のゴール

- Electron アプリの最小構成を理解する
- `main` / `preload` / `renderer` の役割分担を理解する
- HTML と CSS だけで 2 ペイン UI を組み立てる
- 入力イベントからプレビュー更新までの流れを実装する
- Markdown parser を `block` と `inline` に分けて実装する
- parser の最低限のテストを書く

## ステップ一覧

1. `Step 1`: TypeScript と Electron の実行基盤を作る
2. `Step 2`: Electron ウィンドウを立ち上げる
3. `Step 3`: editor / viewer の 2 ペイン UI を作る
4. `Step 4`: 入力に応じてプレビューを更新する
5. `Step 5`: block parser を実装する
6. `Step 6`: inline parser とテストを実装する

## 進め方

- まず完成形を `npm start` で動かします
- 次に各ステップの Markdown を上から順に読みます
- 各ステップの handson を自分の手で再実装します
- 最後に `src/markdown/parser.ts` を読み返して、処理の分割を確認します

## この教材の前提

- TypeScript の基本的な型注釈は読める
- HTML / CSS の基礎は知っている
- Node.js と npm が入っている

## 最初に見るファイル

- `package.json`
- `src/main.ts`
- `src/renderer.ts`
- `src/markdown/parser.ts`

## まとめ

この教材は「Electron を動かす」「2 ペイン UI を作る」「parser を分けて実装する」の 3 本柱で進みます。特に parser は後半の中心なので、前半では UI とイベントフローを早めに安定させておくのがポイントです。

