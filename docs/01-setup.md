# Step 1: セットアップ

## 技術解説

Electron アプリは、最小でも次の 3 つを考える必要があります。

- 依存関係を管理する `package.json`
- TypeScript を JavaScript に変換する `tsconfig.json`
- Electron が最初に実行するエントリーポイント

今回の構成では、TypeScript を `dist/` にコンパイルし、Electron は `dist/main.js` を起点にアプリを起動します。HTML と CSS は TypeScript のビルド対象ではないため、`scripts/copy-static.mjs` で `dist/` にコピーしています。

学習では、ここを最初に整理しておくことが重要です。理由は、後から UI や parser を触っても、「どのファイルが実行されているのか」が曖昧だと手が止まるからです。

このステップで押さえるべき責務は次の通りです。

- `package.json`: 実行方法と依存関係を定義する
- `tsconfig.json`: コンパイル先と TypeScript のルールを定義する
- `scripts/copy-static.mjs`: 静的ファイルを `dist/` にコピーする

## Handson

1. `package.json` を開いて、`build` / `start` / `test` の 3 つの script を確認する。
2. `tsconfig.json` を開いて、`rootDir` が `src`、`outDir` が `dist` になっていることを確認する。

   今回の `tsconfig.json` では、各プロパティは次の意味を持ちます。

   - `target: "ES2022"`: TypeScript をどの世代の JavaScript に変換するかを決めます。今回は比較的新しい構文をそのまま使いやすい設定です。
   - `module: "CommonJS"`: 出力するモジュール形式を決めます。Electron のメインプロセスをシンプルに起動するために CommonJS を選んでいます。
   - `moduleResolution: "Node"`: import 先を Node.js 方式で解決します。Electron + Node.js の標準的な解決方法です。
   - `rootDir: "src"`: コンパイル対象の起点ディレクトリです。`src/` 以下をまとめてビルドする、という意味になります。
   - `outDir: "dist"`: コンパイル後の出力先です。`src/main.ts` は `dist/main.js` に変換されます。
   - `strict: true`: TypeScript の型チェックを厳しくします。学習段階でも型の曖昧さを早めに見つけやすくなります。
   - `esModuleInterop: true`: CommonJS のモジュールを `import` しやすくする設定です。Node.js 系ライブラリを扱うときに便利です。
   - `skipLibCheck: true`: 依存ライブラリの型定義ファイルまでは厳密チェックしません。学習用プロジェクトでビルドを軽く保ちやすくなります。
   - `lib: ["ES2022", "DOM"]`: 使える組み込み API の型定義を指定します。`ES2022` は JavaScript 標準 API、`DOM` は `document` や `HTMLElement` などブラウザ側 API のためです。
   - `types: ["node"]`: Node.js の型定義を読み込みます。`process` や `path` などを TypeScript が理解できるようになります。
   - `include: ["src/**/*.ts", "src/**/*.d.ts"]`: どのファイルをコンパイル対象にするかを指定します。実装ファイルと型定義ファイルの両方を含めています。
   - `exclude: ["dist", "node_modules"]`: ビルド成果物と依存ライブラリはコンパイル対象から外します。無駄な再コンパイルを避けるためです。

   特に最初は `rootDir`、`outDir`、`lib`、`types` の 4 つを意識すると理解しやすいです。「どこをビルドするか」「どこへ出すか」「どの API を知っているか」がここで決まっています。
3. `scripts/copy-static.mjs` を開いて、HTML と CSS がどこからどこへコピーされているかを読む。
4. ターミナルで `npm install` を実行する。
5. 続けて `npm run build` を実行し、`dist/` に `main.js`、`renderer.js`、`index.html`、`styles.css` が揃うことを確認する。

試しに `build` script から `node scripts/copy-static.mjs` を外すと、TypeScript だけはコンパイルされますが、Electron が読む `index.html` が `dist/` に存在しなくなります。こうした「静的ファイルは別でコピーが必要」という点は、最初に体験しておくと理解が早いです。

## まとめ

このステップでは、Electron アプリを動かすための土台を作りました。特に重要なのは、「TypeScript のビルド」と「HTML/CSS の配置」は別の仕事だと理解することです。ここが見えていると、後で UI や parser を編集したときの挙動が追いやすくなります。
