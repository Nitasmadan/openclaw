// Dedicated Vitest config for CodSpeed benchmarks.
//
// This config is intentionally standalone (it does not pull in the repository's
// large multi-project test matrix) so that `vitest bench` stays fast and only
// runs the files under `bench/`. The CodSpeed plugin instruments the benchmarks
// when they run under `codspeed run`, and is a no-op for local `vitest bench`.
import codspeedPlugin from "@codspeed/vitest-plugin";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [codspeedPlugin()],
  test: {
    include: ["bench/**/*.bench.ts"],
    benchmark: {
      include: ["bench/**/*.bench.ts"],
    },
  },
});
