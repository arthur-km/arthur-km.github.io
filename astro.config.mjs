import { defineConfig } from "astro/config";

// Адреса страниц без слеша в конце, как на старом сайте: /about, /tweek
export default defineConfig({
  site: "https://arthur.pt",
  trailingSlash: "never",
  build: { format: "file" },
});
