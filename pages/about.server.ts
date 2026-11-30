import { defineHead } from "void";

import { pageHead } from "../src/head";

export const head = defineHead(() =>
  pageHead({
    path: "/about",
    title: "About Me",
    description: "sori883のプロフィールページです",
    noindex: true,
  }),
);
