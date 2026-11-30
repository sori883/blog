import type { HeadConfig } from "void";

const siteUrl = "https://sori883.dev";
const defaultDescription = "sori883のプロフィールと活動紹介。インフラ、アプリ開発、学びの記録。";

export function pageHead({
  path,
  title,
  description = defaultDescription,
  noindex = false,
}: {
  path: string;
  title?: string;
  description?: string;
  noindex?: boolean;
}): HeadConfig {
  const fullTitle = title ? `${title} | sori883.dev` : "sori883.dev";
  return {
    title: fullTitle,
    titleTemplate: "",
    meta: [
      { name: "description", content: description },
      { property: "og:description", content: description },
      { property: "og:title", content: fullTitle },
      { property: "og:url", content: `${siteUrl}${path}` },
      ...(noindex ? [{ name: "robots", content: "noindex, nofollow, noimageindex" }] : []),
    ],
    link: noindex ? [] : [{ rel: "canonical", href: `${siteUrl}${path}` }],
  };
}
