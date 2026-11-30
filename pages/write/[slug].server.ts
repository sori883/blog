import { defineHandler, defineHead } from "void";
import type { PageParams } from "void/routes";
import entries from "virtual:writes";

import { pageHead } from "../../src/head";
import type { WriteEntry } from "../../src/write/content";

export interface Props {
  entry: WriteEntry;
}

export function getPrerenderPaths(): PageParams<"/write/[slug]">[] {
  return entries.map((entry) => ({ slug: entry.slug }));
}

export const loader = defineHandler<Props>((c) => {
  const { slug } = c.req.param() as PageParams<"/write/[slug]">;
  const entry = entries.find((entry) => entry.slug === slug);
  if (!entry) throw new Error(`記事が見つかりません: ${slug}`);
  return { entry };
});

export const head = defineHead<Props>((_c, { entry }) =>
  pageHead({
    path: `/write/${entry.slug}`,
    title: entry.title,
    description: entry.description || entry.title,
  }),
);
