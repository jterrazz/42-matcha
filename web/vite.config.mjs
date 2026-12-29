import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [vue()],
  resolve: {
    // BootstrapVue and the carousel still use Vue 2 render functions.
    alias: [{ find: /^vue$/, replacement: "@vue/compat" }],
    extensions: [".mjs", ".js", ".json", ".vue"]
  }
});
