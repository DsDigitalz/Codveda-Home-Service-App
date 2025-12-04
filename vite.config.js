import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import tailwindcss from "@tailwindcss/vite";
// New Imports
import Icons from "unplugin-icons/vite";
import Components from "unplugin-vue-components/vite";
import IconsResolver from "unplugin-icons/resolver";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    tailwindcss(),

    // 1. Icons plugin: Generates the components from the icon sets
    Icons({
      // Options here if needed, e.g., 'autoInstall: true'
    }),

    // 2. Components plugin: Enables on-demand component importing
    Components({
      // Tell Components how to resolve icon components
      resolvers: [
        IconsResolver({
          // Set the prefix for icon components.
          // e.g., <i-mdi-home>
          prefix: "i",
        }),
      ],
    }),
  ],
});
