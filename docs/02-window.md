# Step 2: Electron のメインプロセスとウィンドウ

## 技術解説

Electron では、最初に `main` プロセスが起動し、そこからブラウザウィンドウを生成します。この教材では `src/main.ts` がその役割を持ちます。

ここで理解したいポイントは 3 つです。

- `BrowserWindow` がデスクトップアプリのウィンドウ本体であること
- `preload` は renderer に安全に値を渡す橋であること
- renderer 側では直接 Node.js API を使わず、必要な情報だけ受け取る構成にすること

今回のサンプルでは `webPreferences.sandbox` を `false` にしています。理由は、学習用として `preload.ts` からローカルの parser モジュールを読み込み、`contextBridge` 経由で renderer に渡しているためです。Electron の新しめのバージョンでは preload がサンドボックスで動くとローカル module の読み込みに制約がかかるため、最初の段階ではこの設定で挙動を分かりやすくしています。

`src/preload.ts` では `contextBridge.exposeInMainWorld()` を使って `window.appInfo` を公開しています。今回は Electron のバージョン表示にしか使っていませんが、将来的に「ファイルを開く」「最近使ったファイルを保存する」などの API を追加する場所でもあります。

また、`src/main.ts` の `createWindow()` では `new BrowserWindow({...})` に設定オブジェクトを渡しています。今回使っている各プロパティの意味は次の通りです。

- `width: 1400`: 起動時のウィンドウ幅です。最初から 2 ペインが見やすい広さにしています。
- `height: 920`: 起動時のウィンドウ高さです。editor と viewer を縦に十分表示できるサイズです。
- `minWidth: 960`: これより狭く縮められない最小幅です。2 ペイン UI が極端に崩れないようにしています。
- `minHeight: 640`: これより低く縮められない最小高さです。入力欄とプレビュー欄の作業領域を確保するためです。
- `backgroundColor: "#f3ede2"`: HTML や CSS の描画が完了する前に見える背景色です。白いチラつきを減らしやすくなります。
- `titleBarStyle: process.platform === "darwin" ? "hiddenInset" : "default"`: macOS では少しすっきりしたタイトルバーにし、それ以外では標準の見た目を使う設定です。
- `webPreferences`: renderer に関する実行設定をまとめる場所です。今回は `preload`、`contextIsolation`、`nodeIntegration`、`sandbox` をここで設定しています。
- `webPreferences.preload: path.join(__dirname, "preload.js")`: renderer が読み込まれる前に実行する preload スクリプトの場所です。`window.appInfo` や `window.markdownApi` を公開する役割を持ちます。
- `webPreferences.contextIsolation: true`: Web ページ側の JavaScript と preload 側のコンテキストを分離します。Electron では安全性のため基本的に有効にしておく設定です。
- `webPreferences.nodeIntegration: false`: renderer から直接 Node.js API を触れないようにします。必要な機能だけ preload 経由で渡す設計を強制できます。
- `webPreferences.sandbox: false`: 今回は preload からローカル module を読み込む学習構成なので無効化しています。より厳密な構成に進むときはここを見直します。

最初は `width / height` のような見た目の設定と、`webPreferences` のような実行環境の設定を分けて読むと整理しやすいです。

## Handson

1. `src/main.ts` を開いて、`createWindow()` の中で何を設定しているか読む。
2. `preload` のパスが `preload.js` になっている理由を確認する。
   TypeScript では `preload.ts` ですが、実行時は `dist/preload.js` が読み込まれます。
3. `src/preload.ts` を開いて、`window.appInfo` に何を公開しているか確認する。
4. `src/global.d.ts` を開いて、TypeScript に `window.appInfo` の型を教えている箇所を確認する。
5. `npm start` を実行し、アプリのヘッダーに Electron のバージョンが出ることを確認する。

追加課題として、`window.appInfo.runtime.node` も renderer 側に表示してみてください。`preload.ts` ですでに公開されているので、`renderer.ts` と `index.html` を少し変えるだけで試せます。

## まとめ

このステップでは、Electron の基本的な責務分離を確認しました。`main` がウィンドウを作り、`preload` が安全な橋になり、`renderer` が UI を担当します。この分離を早い段階で理解しておくと、アプリが大きくなっても設計が崩れにくくなります。
