# Markdown Reader Lab

TypeScript + Electron で 2 ペインの Markdown リーダーを学ぶための教材と、完成形のサンプル実装です。

## 完成イメージ

- 左側: Markdown を入力する editor
- 右側: 自前 parser が生成した HTML を表示する viewer
- parser: block parser と inline parser を分けたシンプルな実装

## 使い方

```bash
npm install
npm start
```

テストは次のコマンドです。

```bash
npm test
```

## 学習コンテンツ

1. [ロードマップ](/Users/arakaki/dev/markdown/docs/00-roadmap.md)
2. [Step 1: セットアップ](/Users/arakaki/dev/markdown/docs/01-setup.md)
3. [Step 2: Electron のメインプロセスとウィンドウ](/Users/arakaki/dev/markdown/docs/02-window.md)
4. [Step 3: 2 ペイン UI](/Users/arakaki/dev/markdown/docs/03-two-pane-ui.md)
5. [Step 4: プレビュー更新フロー](/Users/arakaki/dev/markdown/docs/04-preview-flow.md)
6. [Step 5: Block parser](/Users/arakaki/dev/markdown/docs/05-block-parser.md)
7. [Step 6: Inline parser とテスト](/Users/arakaki/dev/markdown/docs/06-inline-parser.md)

## 主要ファイル

- [main.ts](/Users/arakaki/dev/markdown/src/main.ts)
- [renderer.ts](/Users/arakaki/dev/markdown/src/renderer.ts)
- [parser.ts](/Users/arakaki/dev/markdown/src/markdown/parser.ts)
- [parser.test.ts](/Users/arakaki/dev/markdown/src/markdown/parser.test.ts)
