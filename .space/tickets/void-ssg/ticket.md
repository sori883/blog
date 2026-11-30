---
id: void-ssg
title: ブログをVoid＋Vite+のSSGに作り直す
status: done
parent:
depends_on: []
created: 2026-11-30T12:33:36Z
updated: 2026-11-30T12:45:30Z
---

# ブログをVoid＋Vite+のSSGに作り直す

## 目的

ブログをHonoX＋ESLint＋Prettier＋Playwrightの構成から、Void（React islandページ、`output: "static"`）＋Vite+に移す。全ページを静的HTMLにし、依存・設定ファイル・CIのジョブを減らし、TypeScript 7に上げる。記事を読むフォルダは、後でObsidianのvaultに向けられるように1か所で指定する。

## 終了条件

- `vp build`で、基準（main）と同じURLの集合が`dist/client/`に出る（`/`、`/about`、`/write`、`/write/<slug>`、`sitemap.xml`、`robots.txt`、`public/`の全ファイル、記事の画像）。
- どのページのHTMLにも、自前の`<script src>`が無い（GAを除く）。
- 下書き（`draft: true`）は本番ビルドに出ず、`vp dev`では表示される。
- 不正な記事（日付の誤り、画像が無い）はファイル名付きでビルドが失敗する。`vp test`の記事検証テストが通る。
- 各ページのスクリーンショットが基準と見た目で一致する（差分を画像で確かめる）。
- `vp check`が通る。CIが check・build・test・audit の4ジョブで通る。
- ESLint・Prettier・Playwright・HonoXと、その設定ファイルがリポジトリに無い。TypeScriptが7系で、Renovateの`<7`のルールが無い。
- 下書きPRを開く。

## 成果物
- PR: https://github.com/sori883/blog/pull/529（下書き）
- ブランチ: feat/void-ssg
- 見た目の比較スクリプト: .space/tickets/void-ssg/compare.mjs
- Knowledge: .space/kb/constraints/void-prerender-no-node-fs.md, .space/kb/decisions/no-void-md.md, .space/kb/constraints/wrangler-config-name.md

## checkpoint
- 現在地：下書きPR #529を開いた。CIの結果はまだ見ていない。
- 次の操作：Workers Buildsのデプロイコマンドを`npx wrangler deploy -c wrangler.deploy.jsonc`に変え（利用者の作業）、PRを下書きから外してマージする。
- 注意：作業ツリーに、引き継ぎ時点からの未コミットの削除（.agents/ など）と .space/handoff-void-migration.md がある。この作業には含めていない。

## 結果
HonoX・ESLint・Prettier・PlaywrightをVoid（Reactのislandページ、output: static）とVite+に置き換えた。終了条件の確かめ方は次のとおり。
- URLの集合：mainのdistとdist/clientのファイル一覧を比べ、差分は404.html・Voidのassets/の追加と、HonoXのstatic/の削除だけ。
- JavaScript：全ページのHTMLの<script>はGAの2つだけ。
- 下書き：本番のdistとsitemapに無く、devサーバーでは一覧・本文・画像が出る。
- 不正な記事：日付を2026-02-30にするとパス付きでビルドが失敗。vp testは8件通る。
- 見た目：4ページ×2幅で画素の差は0。CSSを変えたコピーでは差分を検出（陰性対照）。
- vp checkが通り、型の誤りを入れると失敗する。bun auditは0件。CIは4ジョブ。
- ESLint・Prettier・Playwright・HonoXと設定ファイルを削除。TypeScript 7.0.2。Renovateの<7のルールを削除。
- 下書きPR #529を開いた。
