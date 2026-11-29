import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["src/index.ts", "src/utils/index.ts", "src/cli.ts"],
  dts: true,
  shims: true,
  format: ["esm"],
  minify: true,
  exports: true,
  clean: ["dist", "skills"],
  copy: [{ from: "../../skills/dkcutter", to: "skills" }],
});
