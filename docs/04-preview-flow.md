# Step 4: プレビュー更新フロー

## 技術解説

Markdown リーダーの中核は、「入力が変わったら再描画する」ことです。今回は `src/renderer.ts` で次の流れを組んでいます。

1. DOM から `editor` と `preview` を取得する
2. 初期 Markdown を `textarea` に入れる
3. `input` イベントを監視する
4. 入力文字列を `renderMarkdown()` に渡す
5. 返ってきた HTML を `preview.innerHTML` に反映する

この構成の利点は、UI ロジックと parser ロジックがきれいに分離できることです。`renderer.ts` は「いつ更新するか」だけを担当し、`parser.ts` は「どう変換するか」だけを担当します。

## Handson

1. `src/renderer.ts` を開いて、`updatePreview()` の処理を読む。
2. 初期文字列 `starterMarkdown` を自分の好きなサンプルに変える。
3. `editor.addEventListener("input", updatePreview)` を一度コメントアウトして、プレビューが更新されなくなることを確認する。
4. もう一度戻して、入力に追従することを確認する。
5. `source.trim() === ""` の分岐を読んで、空のときだけプレースホルダーを出している理由を考える。

余力があれば、`keydown` や `paste` ではなく `input` を選んでいる理由も整理してみてください。`input` は「値が変わった」という意味で扱えるので、テキスト入力、貼り付け、削除をまとめて拾いやすいです。

## まとめ

このステップで、2 ペイン UI が「静的な見た目」から「入力に反応するアプリ」に変わりました。ここまでできると、あとは `renderMarkdown()` の中身を強くするだけで機能が増えていきます。

