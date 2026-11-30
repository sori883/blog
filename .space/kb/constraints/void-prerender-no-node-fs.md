---
type: Constraint
title: 記事はVoidのページではなくViteプラグインで読む
description: "Voidのプリレンダーはworkerd内で動きnode:fsが無いので、記事はsrc/write/plugin.tsがビルド時にNodeで読みvirtual:writesで渡す"
tags: [content, void]
status: stable
generated: { by: claude-code, at: 2026-11-30T12:44:11Z }
verified: [{ by: "human:sori883", at: 2026-11-30T12:44:11Z }]
sources:
  - { resource: .space/tickets/void-ssg/ticket.md }
code_refs: [src/write/plugin.ts, pages/write, vite.config.ts]
review_when: "Voidのプリレンダーがnode:fsを使えるようになったとき"
---

# 記事はVoidのページではなくViteプラグインで読む

## 制約
`pages/`の`.server.ts`や`.island.tsx`から`node:fs`で記事を読まない。プリレンダーがworkerdの中で動くため、ビルドが`No such module "node:fs"`で失敗する。

## 出所
外から来た制約。Void 1.12.2のプリレンダーの仕組みである。

## 守り方
記事の読み込みは`src/write/plugin.ts`（Viteプラグイン、Nodeで動く）に置き、ページへは仮想モジュール`virtual:writes`で渡す。記事の画像とsitemap.xmlも、このプラグインが出力する。読むフォルダは`vite.config.ts`の`writes({ root })`だけで決まる。Obsidianのvaultから読むときは、ここを変える。
