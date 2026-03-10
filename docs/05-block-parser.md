# Step 5: Block Parser

## 技術解説

Markdown parser をいきなり 1 本の巨大な関数で書くと、すぐに読めなくなります。そこでまずは `block parser` と `inline parser` を分けます。

`block parser` は、文章全体を大きな塊に分解する層です。今回の `src/markdown/parser.ts` では次の block を扱っています。

- heading
- paragraph
- unordered list
- ordered list
- blockquote
- fenced code block
- horizontal rule

実装の基本戦略は「1 行ずつ読む while ループ」です。現在の行を見て、どの block が始まっているかを判定し、該当する block が終わるところまでまとめて取り込みます。

この構造の利点は、あとから block 種類を追加しやすいことです。たとえばテーブルを追加したい場合でも、`if` を 1 つ足し、対応する node 型と HTML 変換を足せば全体の見通しを保てます。

## Handson

1. `src/markdown/parser.ts` を開いて、`BlockNode` の型定義を読む。
2. `parseBlocks()` の先頭から順に読み、各 `if` がどの block を判定しているか確認する。
3. `paragraph` だけは単発ではなく、複数行を 1 つにまとめている点に注目する。
4. 見出しの正規表現 `headingPattern` を少し変えて、`###` のような深さがどう取得されるか試す。
5. `unordered_list` の判定を一時的に外して、箇条書きが paragraph に落ちることを確認する。

次のような入力を editor に貼って、どの block に分解されるかを予想してから実際の表示を見てください。

````md
# Block Parser

1. first
2. second

> quote line 1
> quote line 2

---

```ts
console.log("hello");
```
````

表示の崩れ方を見ると、どの block 判定が不足しているかがよく分かります。

## まとめ

このステップでは、Markdown をまず「段落」「見出し」「リスト」などの大きな単位に分けました。parser の読みやすさを保つうえで、block と inline を分けるのはかなり重要です。
