# Step 3: 2 ペイン UI

## 技術解説

今回はフレームワークを使わず、HTML と CSS だけで editor / viewer の 2 ペインを作っています。学習上の狙いは、UI の構造と renderer の責務をなるべく素直に見ることです。

`src/index.html` の役割は単純で、必要な DOM を先に置いています。

- ヘッダー
- 左側の `textarea`
- 右側の `article#preview`

一方で `src/styles.css` は、見た目だけでなくレイアウトの責務も持っています。`grid-template-columns` によって 2 カラムを作り、画面幅が狭いときは 1 カラムに落としています。

このステップで重要なのは、「UI は見た目」と「UI は構造」の両方を持つということです。後で parser を作るとき、viewer 側にどんな HTML を出すかは、このレイアウト前提と密接に関わります。

## Handson

1. `src/index.html` を開いて、`#editor` と `#preview` がどこに置かれているか読む。
2. `src/styles.css` を開いて、`.workspace` の `grid-template-columns` を確認する。
3. `.pane` の `min-height` を変えて、見た目がどう変わるか試す。
4. `@media (max-width: 960px)` の値を一時的に `1200px` に変えて、1 カラムへの切り替わりを確認する。
5. `textarea` と `preview` の余白やフォントを少し変えて、自分が読みやすいバランスに調整してみる。

UI の段階では、まだ parser の実装を急がないのがコツです。まず「右側に何を表示したいか」を見える形にしておくと、その後の HTML 生成の判断がしやすくなります。

## まとめ

このステップでは、2 ペイン UI を作りました。左に入力、右に表示という構造を先に固定したことで、次のステップでは「入力イベントから HTML 表示へつなぐ処理」に集中できます。

