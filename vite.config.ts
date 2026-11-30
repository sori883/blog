import tailwindcss from "@tailwindcss/vite";
import { voidReact } from "@void/react/plugin";
import { voidPlugin } from "void";
import { defineConfig } from "vite-plus";

import { writes } from "./src/write/plugin.ts";

export default defineConfig({
  plugins: [writes({ root: "contents/write" }), voidPlugin(), voidReact(), tailwindcss()],
  lint: {
    ignorePatterns: ["dist/**", ".void/**"],
    options: { typeAware: true, typeCheck: true },
  },
  fmt: {
    ignorePatterns: ["dist/**", ".void/**", "contents/**", "src/style.css"],
  },
});
