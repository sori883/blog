# 引き継ぎ：ブログをVoid＋Vite+でSSGに作り直す

作成：2026-11-30（obsidianリポジトリのセッションから引き継ぎ）

## やりたいこと

ブログ（このリポジトリ、`sori883/blog`。旧名 `contentfulBlog`）を、Void＋Vite+の構成で作り直す。

- 全ページをビルド時に静的HTMLにする（SSG）。サーバーで動く処理は持たない。
- E2Eテスト（Playwright）は廃止する。
- 今より小さい構成にする。依存パッケージ・設定ファイル・CIのジョブを減らす。

## 決まっていること

- **フレームワーク**：HonoX＋`@hono/vite-ssg` をやめ、Voidにする。`void.config.ts` で `output: "static"` にする。
- **ツール**：ESLint・typescript-eslint・Prettierをやめ、Vite+（`vp`。Oxlint・Oxfmtを内蔵）にする。これでTypeScript 7に上げられる。
- **E2E**：Playwrightの設定3つ（`playwright*.config.ts`）と `tests/e2e/` は削除する。
- **今後の予定（この作業の範囲外）**：`obsidian`・`blog`・`qiita` を1つのPrivateのモノレポにまとめる。ブログはモノレポの `blog/` に入り、Obsidianのvaultにある記事を直接読んでビルドする構成にしたい。今回の作り直しでは、記事を読み込むフォルダを後から変えやすい作りにしておく。

## 今のブログ（作り直す対象）

- **ページ**：トップ（`app/routes/index.tsx`）、about（`app/routes/about/`）、記事一覧（`app/routes/write/index.tsx`）、記事（`app/routes/write/[slug].tsx`）、`sitemap.xml`
- **記事**：`contents/write/<slug>/index.md`。画像は同じフォルダの `assets/` に置き、`./assets/x.webp` で参照する
  - frontmatter：`title`・`updated`（`YYYY-MM-DD`）が必須。`description` は省略可。`draft: true` は開発環境だけで表示する
  - 書き方の決まりは `contents/write/README.md` にある。読み込みと検証は `app/features/write/content.ts`、画像のコピーは `build/write-assets.ts`
  - 本文の `#` は、表示するときに一段下の見出しに変える
- **見た目**：Tailwind 4、`app/css/style.css`（約850行）、`app/css/content.css`（約650行）。絵文字はtwemoji（`app/libs/twemoji`）
- **その他**：Google Analytics（`app/libs/analytics`）、`public/` の画像と `_redirects`
- **デプロイ**：Cloudflare Workers（Worker名 `sori883-dev`、`wrangler.jsonc` で `dist/` を静的アセットとして配信）。Workers BuildsでGitHubと連携し、pushで自動デプロイしている
  - リポジトリ名を変えたので、Workers Buildsが新しい名前に追従しているかは未確認。止まっていたら、ダッシュボードのSettings → Builds → Git Repositoryでつなぎ直す
- **CI**：`.github/workflows/ci.yml` に lint・format・typecheck・build・audit・e2e の6ジョブ
- **Renovate**：`.github/renovate.json`。#528でTypeScriptを6.0.3に上げ、`allowedVersions: "<7"` を追加済み（マージ済み、CIはすべて成功）。Vite+に移ったら、このルールは外す

## 調べてわかったこと（2026-11-30時点）

- **バージョン**：Vite+ 1.8.0、Void 1.12.2、Oxlint 1.95.0、Oxfmt 0.80.0、TypeScript 7.0.2（latest）。typescript-eslint 8.74.0 は、TypeScriptを `<6.1.0` までしか受け付けない
- **VoidのSSG**（`void` パッケージに同梱の `docs/guide/ssg.md`）
  - `output: "static"` にすると、全ページを `dist/client/` にHTMLとして書き出す
  - 動的なページは `getPrerenderPaths()` で生成するパスを返す（例：`pages/blog/[slug].server.ts`）
  - 全ページが静的なら、`void deploy` はWorkerを使わずに静的サイトとして配置する。ただし `public/_redirects` や `_headers` があると、小さなWorkerが全リクエストを通る
  - `routing.trailingSlash` で、`/posts/` を `posts/index.html` として書き出すかを選べる
  - 404ページは、`public/404.html` を置くか `/404` を生成する
- **Voidのページの書き方**：React・Vue・Svelte・Solidのどれかで書く。islandsを使えば、指定した部品以外はJavaScriptを送らない（`docs/guide/pages-routing/islands.md`）
- **VoidのMarkdown**（`@void/md`、`docs/guide/pages-routing/markdown.md`）
  - `pages/` に `.md` を置くとページになる。frontmatterは `useFrontmatter()` で読める
  - `import pages from '@void/md/pages'` で、全Markdownページの一覧（パス・タイトル・frontmatter・見出し）が取れる。記事一覧に使える
  - コードのシンタックスハイライト（JavaScriptなし）、`:::tip` などのコンテナ、GitHubのalert（`> [!NOTE]`）に対応している
- **デプロイ**（`docs/guide/deployment.md`）
  - `void deploy` で自分のCloudflareアカウントにデプロイできる。Workers Freeの範囲で動く
  - CIからデプロイする場合は、`CLOUDFLARE_API_TOKEN` をリポジトリのSecretに登録する
  - 既存のWorkerとルートの `wrangler.jsonc` があれば、`void deploy` でそのWorkerにひも付けられる（`docs/integrations/cloudflare.md` の「Deploy an existing Worker」）。Worker名 `sori883-dev` とドメインを引き継ぐなら、これを使う
- **ドキュメントの読み方**：`npm pack void` で取ってきたtarballの `package/docs/` に、Markdownで116ファイル入っている。`npm install void` 後なら `node_modules/void/docs/`

## 決めること・確かめること

1. **ページの書き方**：React・Vue・Svelte・Solidのどれにするか。静的なブログなので、送るJavaScriptが少ないもの（islandsを使う、または全ページを静的にする）がよい
2. **記事の置き場所**：`pages/write/*.md` に置いて `@void/md` に任せるか、`contents/write/<slug>/index.md` のままにして `getPrerenderPaths()` で読むか
   - 今の書き方（フォルダごとに `index.md`＋`assets/`、`updated` 必須、`draft`）を `@void/md` で再現できるか、確認が必要
   - モノレポに移ったあとに、Obsidianのvaultにある記事を直接読めるか、という観点でも選ぶ
3. **デプロイ方法**：Workers Buildsを続けるか、GitHub Actionsから `void deploy` するか。`_redirects` を使い続けるか（使うとWorkerが全リクエストを通る）
4. **残すかどうか**：Tailwind、twemoji、Google Analytics、`scripts/new-write.mjs`（記事のひな形を作るコマンド）
5. **パッケージ管理**：Bun（`bun@1.4.5`）のままにするか、`vp install` に任せるか
6. **テスト**：E2Eの代わりに何を確かめるか。記事の検証（日付の形式、画像が存在するか）は今 `tests/write/content.spec.ts` にある。ビルド時のエラーで十分なら、テストは無くてもよい

## 進め方の案

1. 作業用ブランチで `npx void init`（または既存のプロジェクトにVoidを追加）し、トップページだけをSSGで出して `dist/client/` を確かめる
2. 記事のページを1つだけ移し、画像・frontmatter・下書きの扱いを確かめる
3. 残りのページ（一覧・about・sitemap）とCSSを移す
4. HonoX・ESLint・Prettier・Playwrightと、それらの設定ファイルを消す。CIを `vp check` と `vp build` に置き換える
5. 今のサイトと見比べる。URL（`/write/<slug>` など）が変わらないことを確かめる
6. デプロイ方法を決めて本番に出す

## 注意

- このリポジトリはPublicで、Renovateの自動マージが有効。作業中のブランチは、自動マージされないようにPRを下書きにしておく
- 作業ツリーに、まだコミットしていない削除がある（`.agents/`・`.claude/commands/`・`.mcp.json`・`.serena/` など）。引き継ぎ時点のもので、この作業とは別

## 参考

- Void：https://github.com/voidzero-dev/void ／ https://void.cloud
- Vite+：https://github.com/voidzero-dev/vite-plus
- Cloudflareの記事：https://blog.cloudflare.com/voidzero-update/
- Oxlintの型を使うリント：https://oxc.rs/blog/2026-07-22-type-aware-linting-stable
- typescript-eslintのTS 7対応：https://github.com/typescript-eslint/typescript-eslint/issues/12518
