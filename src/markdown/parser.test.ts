import assert from "node:assert/strict";
import test from "node:test";

import { renderMarkdown } from "./parser";

test("heading and paragraph are rendered", () => {
  const html = renderMarkdown("# Title\n\nHello world");

  assert.match(html, /<h1>Title<\/h1>/);
  assert.match(html, /<p>Hello world<\/p>/);
});

test("unordered list is grouped into one block", () => {
  const html = renderMarkdown("- first\n- second\n- third");

  assert.match(html, /<ul><li>first<\/li><li>second<\/li><li>third<\/li><\/ul>/);
});

test("inline syntax is rendered inside paragraph", () => {
  const html = renderMarkdown("**bold** *italic* `code`");

  assert.match(html, /<strong>bold<\/strong>/);
  assert.match(html, /<em>italic<\/em>/);
  assert.match(html, /<code>code<\/code>/);
});

test("unsafe html is escaped", () => {
  const html = renderMarkdown("<script>alert('xss')</script>");

  assert.doesNotMatch(html, /<script>/);
  assert.match(html, /&lt;script&gt;alert\(&#39;xss&#39;\)&lt;\/script&gt;/);
});

test("only safe urls are rendered as links", () => {
  const safe = renderMarkdown("[OpenAI](https://openai.com)");
  const unsafe = renderMarkdown("[Bad](javascript:alert('xss'))");

  assert.match(safe, /<a href="https:\/\/openai.com"/);
  assert.doesNotMatch(unsafe, /<a href=/);
});

