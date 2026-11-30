import { defineHead } from "void";

import { pageHead } from "../src/head";

export const head = defineHead(() =>
  pageHead({ path: "/404", title: "404 Not Found", noindex: true }),
);
