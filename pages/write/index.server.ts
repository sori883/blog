import { defineHead } from "void";

import { pageHead } from "../../src/head";

export const head = defineHead(() =>
  pageHead({ path: "/write", title: "Write", description: "sori883が書いた文章。" }),
);
