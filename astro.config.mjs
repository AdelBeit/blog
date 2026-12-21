import react from "@astrojs/react";
import { satteri } from "@astrojs/markdown-satteri";
import { defineConfig } from "astro/config";
import svelteFence from "./src/plugins/svelte-fence.mjs";

export default defineConfig({
  site: "https://blog.adelbeit.com",
  integrations: [react()],
  markdown: { processor: satteri({ mdastPlugins: [svelteFence] }) },
});
