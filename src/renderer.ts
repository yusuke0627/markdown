const starterMarkdown = `# Markdown Reader Lab

TypeScript + Electron で **Markdown リーダー** を組み立てます。

## 実装したい要素

- 左に editor
- 右に viewer
- 自前 parser で HTML に変換

> parser は block と inline に分けると見通しがよくなります。

### インライン記法

これは *italic*、これは **strong**、これは \`inline code\` です。

### リンク

[Electron 公式サイト](https://www.electronjs.org/)

### コードブロック

\`\`\`ts
type Pane = "editor" | "viewer";

function selectPane(pane: Pane): string {
  return pane.toUpperCase();
}
\`\`\`
`;

const editor = requireElement<HTMLTextAreaElement>("#editor");
const preview = requireElement<HTMLElement>("#preview");
const runtime = requireElement<HTMLElement>("#runtime");

function updatePreview(): void {
  const source = editor.value;

  if (source.trim() === "") {
    preview.innerHTML = `<p class="preview__empty">Markdown を入力するとここにプレビューが表示されます。</p>`;
    return;
  }

  preview.innerHTML = window.markdownApi.renderMarkdown(source);
}

editor.value = starterMarkdown;
runtime.textContent = `Electron ${window.appInfo.runtime.electron}`;
editor.addEventListener("input", updatePreview);
updatePreview();

function requireElement<T extends Element>(selector: string): T {
  const element = document.querySelector<T>(selector);

  if (!element) {
    throw new Error(`必要な DOM 要素が見つかりません: ${selector}`);
  }

  return element;
}
