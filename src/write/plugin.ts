import { readFileSync } from "node:fs";
import path from "node:path";
import type { Plugin } from "vite-plus";

import { readWrites } from "./content.ts";

const virtualId = "virtual:writes";
const resolvedId = `\0${virtualId}`;
const siteUrl = "https://sori883.dev";

// 記事はビルド時にNodeで読む。Voidのプリレンダーはworkerdで動き、node:fsを使えないため。
export function writes({ root }: { root: string }): Plugin {
  const dir = path.resolve(root);
  let includeDrafts = false;
  return {
    name: "writes",
    configResolved(config) {
      includeDrafts = config.command === "serve";
    },
    resolveId(id) {
      if (id === virtualId) return resolvedId;
    },
    load(id) {
      if (id !== resolvedId) return;
      const { entries } = readWrites(dir, { includeDrafts });
      return `export default ${JSON.stringify(entries)};`;
    },
    generateBundle() {
      if (this.environment.name !== "client") return;
      const { entries, assets } = readWrites(dir);
      for (const asset of assets) {
        this.emitFile({
          type: "asset",
          fileName: asset.fileName,
          source: readFileSync(asset.sourcePath),
        });
      }
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: `<?xml version="1.0" encoding="utf-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${siteUrl}</loc></url>
  <url><loc>${siteUrl}/write</loc></url>
${entries
  .map(
    (entry) =>
      `  <url><loc>${siteUrl}/write/${entry.slug}</loc><lastmod>${entry.updated}</lastmod></url>`,
  )
  .join("\n")}
</urlset>
`,
      });
    },
    configureServer(server) {
      server.watcher.add(dir);
      server.watcher.on("all", (_event, file) => {
        if (!file.startsWith(dir + path.sep)) return;
        for (const environment of Object.values(server.environments)) {
          const module = environment.moduleGraph.getModuleById(resolvedId);
          if (module) environment.moduleGraph.invalidateModule(module);
        }
        server.ws.send({ type: "full-reload" });
      });
      server.middlewares.use((req, res, next) => {
        if (!req.url?.startsWith("/write-assets/")) return next();
        try {
          const url = new URL(req.url, "http://localhost").pathname;
          const asset = readWrites(dir, { includeDrafts: true }).assets.find(
            (asset) => asset.url === url,
          );
          if (!asset) {
            res.statusCode = 404;
            res.end("Not Found");
            return;
          }
          res.setHeader("Content-Type", asset.mime);
          res.setHeader("Cache-Control", "no-cache");
          res.end(readFileSync(asset.sourcePath));
        } catch (error) {
          next(error);
        }
      });
    },
  };
}
