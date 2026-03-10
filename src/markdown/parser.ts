type HeadingNode = {
  type: "heading";
  depth: number;
  text: string;
};

type ParagraphNode = {
  type: "paragraph";
  text: string;
};

type ListNode = {
  type: "unordered_list" | "ordered_list";
  items: string[];
};

type QuoteNode = {
  type: "blockquote";
  text: string;
};

type CodeBlockNode = {
  type: "code_block";
  language: string;
  code: string;
};

type HorizontalRuleNode = {
  type: "horizontal_rule";
};

type BlockNode =
  | HeadingNode
  | ParagraphNode
  | ListNode
  | QuoteNode
  | CodeBlockNode
  | HorizontalRuleNode;

const headingPattern = /^(#{1,6})\s+(.*)$/; // 1~6個の#の後にスペースとテキストが続くパターン
const fencePattern = /^```([\w-]+)?\s*$/; // ```で始まるコードブロックのパターン
const unorderedListPattern = /^[-*+]\s+(.*)$/; // ハイフン、アスタリスク、プラス記号で始まる順序なしリストのパターン
const orderedListPattern = /^\d+\.\s+(.*)$/; // 数字で始まる順序付きリストのパターン
const blockquotePattern = /^>\s?(.*)$/; // >で始まる引用のパターン
const horizontalRulePattern = /^(?:-{3,}|\*{3,}|_{3,})\s*$/; // 水平線のパターン

export function renderMarkdown(markdown: string): string {
  return parseBlocks(markdown)
    .map((block) => renderBlock(block))
    .join("\n");
}

function parseBlocks(markdown: string): BlockNode[] {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const blocks: BlockNode[] = [];

  for (let index = 0; index < lines.length;) {
    const currentLine = lines[index];

    if (currentLine.trim() === "") {
      index += 1;
      continue;
    }

    const fenceMatch = currentLine.match(fencePattern);
    if (fenceMatch) {
      const language = fenceMatch[1] ?? "";
      const codeLines: string[] = [];
      index += 1;

      // ```が見つかるまで（ブロックの最後まで)コード行を収集
      while (index < lines.length && !fencePattern.test(lines[index])) {
        codeLines.push(lines[index]);
        index += 1;
      }

      // 最終行の```をスキップ
      if (index < lines.length) {
        index += 1;
      }

      blocks.push({
        type: "code_block",
        language,
        code: codeLines.join("\n")
      });
      continue;
    }

    const headingMatch = currentLine.match(headingPattern);
    if (headingMatch) {
      blocks.push({
        type: "heading",
        depth: headingMatch[1].length,
        text: headingMatch[2]
      });
      index += 1;
      continue;
    }

    if (horizontalRulePattern.test(currentLine.trim())) {
      blocks.push({ type: "horizontal_rule" });
      index += 1;
      continue;
    }

    if (unorderedListPattern.test(currentLine.trimStart())) {
      const items: string[] = [];

      while (index < lines.length) {
        const match = lines[index].trimStart().match(unorderedListPattern);

        if (!match) {
          break;
        }

        items.push(match[1]);
        index += 1;
      }

      blocks.push({ type: "unordered_list", items });
      continue;
    }

    if (orderedListPattern.test(currentLine.trimStart())) {
      const items: string[] = [];

      while (index < lines.length) {
        const match = lines[index].trimStart().match(orderedListPattern);

        if (!match) {
          break;
        }

        items.push(match[1]);
        index += 1;
      }

      blocks.push({ type: "ordered_list", items });
      continue;
    }

    if (blockquotePattern.test(currentLine)) {
      const parts: string[] = [];

      while (index < lines.length) {
        const match = lines[index].match(blockquotePattern);

        if (!match) {
          break;
        }

        parts.push(match[1]);
        index += 1;
      }

      blocks.push({
        type: "blockquote",
        text: parts.join("\n")
      });
      continue;
    }

    const paragraphLines: string[] = [];

    while (index < lines.length && !isBlockStarter(lines[index])) {
      if (lines[index].trim() === "") {
        break;
      }

      paragraphLines.push(lines[index].trim());
      index += 1;
    }

    blocks.push({
      type: "paragraph",
      text: paragraphLines.join(" ")
    });
  }

  return blocks;
}

function isBlockStarter(line: string): boolean {
  const trimmed = line.trim();

  if (trimmed === "") {
    return true;
  }

  return [
    headingPattern,
    fencePattern,
    unorderedListPattern,
    orderedListPattern,
    blockquotePattern,
    horizontalRulePattern
  ].some((pattern) => pattern.test(trimmed));
}

function renderBlock(block: BlockNode): string {
  switch (block.type) {
    case "heading":
      return `<h${block.depth}>${renderInline(block.text)}</h${block.depth}>`;
    case "paragraph":
      return `<p>${renderInline(block.text)}</p>`;
    case "unordered_list":
      return `<ul>${block.items.map((item) => `<li>${renderInline(item)}</li>`).join("")}</ul>`;
    case "ordered_list":
      return `<ol>${block.items.map((item) => `<li>${renderInline(item)}</li>`).join("")}</ol>`;
    case "blockquote":
      return `<blockquote>${renderInline(block.text).replace(/\n/g, "<br />")}</blockquote>`;
    case "code_block": {
      const languageLabel = block.language ? ` data-language="${escapeAttribute(block.language)}"` : "";
      return `<pre${languageLabel}><code>${escapeHtml(block.code)}</code></pre>`;
    }
    case "horizontal_rule":
      return "<hr />";
  }
}

function renderInline(text: string): string {
  const codePlaceholders: string[] = [];
  const linkPlaceholders: string[] = [];

  let working = text.replace(/`([^`]+)`/g, (_match, code: string) => {
    const token = createToken("CODE", codePlaceholders.length);
    codePlaceholders.push(`<code>${escapeHtml(code)}</code>`);
    return token;
  });

  working = working.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_match, label: string, rawUrl: string) => {
    const token = createToken("LINK", linkPlaceholders.length);
    const url = sanitizeUrl(rawUrl);

    if (!url) {
      linkPlaceholders.push(escapeHtml(label));
      return token;
    }

    linkPlaceholders.push(
      `<a href="${escapeAttribute(url)}" target="_blank" rel="noreferrer">${renderInline(label)}</a>`
    );
    return token;
  });

  working = escapeHtml(working);
  working = working.replace(/\*\*([^*]+?)\*\*/g, "<strong>$1</strong>");
  working = working.replace(/__([^_]+?)__/g, "<strong>$1</strong>");
  working = working.replace(/\*([^*]+?)\*/g, "<em>$1</em>");
  working = working.replace(/_([^_]+?)_/g, "<em>$1</em>");

  working = restoreTokens(working, "LINK", linkPlaceholders);
  working = restoreTokens(working, "CODE", codePlaceholders);

  return working;
}

function createToken(prefix: "CODE" | "LINK", index: number): string {
  return `\u0000${prefix}${index}\u0000`;
}

function restoreTokens(source: string, prefix: "CODE" | "LINK", replacements: string[]): string {
  const tokenPattern = new RegExp(`\\u0000${prefix}(\\d+)\\u0000`, "g");
  return source.replace(tokenPattern, (_match, rawIndex: string) => replacements[Number(rawIndex)] ?? "");
}

function sanitizeUrl(url: string): string | null {
  if (/^https?:\/\//.test(url)) {
    return url;
  }

  return null;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function escapeAttribute(value: string): string {
  return escapeHtml(value);
}
