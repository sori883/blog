---
type: Constraint
title: wranglerの設定はwrangler.deploy.jsoncに置く
description: Voidはvoid.config.tsがあるとルートのwrangler.jsonc/jsonでビルドを止めるので、wrangler.deploy.jsoncに置き-cで渡す。void deployは使わない
tags: [deploy, cloudflare]
status: stable
generated: { by: claude-code, at: 2026-11-30T12:44:06Z }
verified: [{ by: "human:sori883", at: 2026-11-30T12:44:06Z }]
sources:
  - { resource: .space/tickets/void-ssg/ticket.md }
code_refs: [wrangler.deploy.jsonc, package.json]
review_when: デプロイをvoid deployに移すとき
---

# wranglerの設定はwrangler.deploy.jsoncに置く

## 制約
ルートに`wrangler.jsonc`や`wrangler.json`を置かない。`void.config.ts`があると、Voidは`void migrate`を求めてビルドを止める。

## 出所
外から来た制約。Void 1.12.2の`materializeCloudflareConfig`の判定である。

## 守り方
設定は`wrangler.deploy.jsonc`に置き、`wrangler deploy -c wrangler.deploy.jsonc`で渡す。配信するのは`dist/client`の静的ファイルだけで、Workerのコードは持たない。`_redirects`はCloudflareの静的アセットの機能で処理される。Workers Buildsのデプロイコマンドも`-c`付きにする。

Void（Cloudflareのvite-plugin）は、ビルドのたびに`.cloudflare/output`も書き出す。wranglerの`deploy`・`versions upload`・`preview`は、これがあると「別のWorkerにデプロイするおそれがある」として止まる（`--dry-run`では止まらない）。そのため`build`スクリプトの最後で`.cloudflare`を消す。

## 本当はどうしたいか
`void deploy`に任せれば設定ファイルは要らない。ただし、`.server.ts`を持つページは`run_worker_first`でWorkerを通る構成になる。全ページを静的に配信できると確かめられたら、移すかどうかを見直す。
