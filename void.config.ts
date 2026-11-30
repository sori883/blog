import { defineConfig } from "void/config";

export default defineConfig({
  output: "static",
  head: {
    titleTemplate: "%s | sori883.dev",
    htmlAttrs: { lang: "ja" },
    meta: [
      { charset: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1.0" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://sori883.dev/ogp.png" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:site", content: "@sori883" },
      { name: "twitter:creator", content: "@sori883" },
    ],
    link: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fredoka:wght@700&family=M+PLUS+Rounded+1c:wght@400;500;600;700;800;900&display=swap",
      },
      { rel: "icon", href: "/favicon.ico" },
    ],
  },
});
