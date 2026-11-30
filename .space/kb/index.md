このファイルは knowledge.ts index で作り直す。手で編集しない。

# 判断（Decision）

* [記事の表示に@void/mdを使わない](decisions/no-void-md.md) - 改行を<br>にする・見出しを一段下げる設定が無く、pages/の外のフォルダも読めないため、markdown-itの自前の読み込みを使う

# 制約（Constraint）

* [記事はVoidのページではなくViteプラグインで読む](constraints/void-prerender-no-node-fs.md) - Voidのプリレンダーはworkerd内で動きnode:fsが無いので、記事はsrc/write/plugin.tsがビルド時にNodeで読みvirtual:writesで渡す
* [wranglerの設定はwrangler.deploy.jsoncに置く](constraints/wrangler-config-name.md) - Voidはvoid.config.tsがあるとルートのwrangler.jsonc/jsonでビルドを止めるので、wrangler.deploy.jsoncに置き-cで渡す。void deployは使わない

# 参照（Reference）

（なし）
