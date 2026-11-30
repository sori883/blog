---
type: Decision
title: 記事の表示に@void/mdを使わない
description: 改行を<br>にする・見出しを一段下げる設定が無く、pages/の外のフォルダも読めないため、markdown-itの自前の読み込みを使う
tags: [content, void]
status: stable
generated: { by: claude-code, at: 2026-11-30T12:44:06Z }
verified: [{ by: "human:sori883", at: 2026-11-30T12:44:06Z }]
sources:
  - { resource: .space/tickets/void-ssg/ticket.md }
code_refs: [src/write/content.ts]
---

# 記事の表示に@void/mdを使わない

## 結論
記事のMarkdownは`src/write/content.ts`（markdown-it）で変換する。`@void/md`は使わない。

## 理由
- 今の記事は1行の改行を`<br>`にする前提で書かれている（`breaks: true`）。`@void/md`には、これを変える設定が無い。
- 本文の`#`を一段下の見出しにする変換ができない。
- `pages/`に置いたファイルしかページにならない。Obsidianのvaultなど、別のフォルダの記事を読めない。

## 見送った案
`pages/write/<slug>.md`に記事を置き、`@void/md/pages`で一覧を作る案。コードのハイライトやコンテナは使えるが、上の理由で既存の記事の見た目が変わる。
