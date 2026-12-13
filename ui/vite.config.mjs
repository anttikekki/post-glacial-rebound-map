import template from "lodash/template.js";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";

const pages = new Map();
for (const page of ["index", "map"]) {
  for (const lang of ["fi", "en", "sv"]) {
    const filename = lang === "fi" ? `${page}.html` : `${page}_${lang}.html`;
    pages.set(resolve(filename), {
      lang,
      source: resolve(`src/${page}.ejs`),
      translations: resolve(`src/translations/${lang}.json`),
    });
  }
}

function renderPage({ lang, source, translations }) {
  // Translations contain trusted HTML, so keep Lodash's unescaped interpolation.
  const render = template(readFileSync(source, "utf8"));
  return render({
    lang,
    langUppercase: lang.toUpperCase(),
    ...JSON.parse(readFileSync(translations, "utf8")),
  });
}

export default defineConfig({
  publicDir: "static",
  server: {
    port: 8080,
    fs: { allow: [".", "../common", "../map-data-processing/07_statistics/calculation_results/json"] },
  },
  define: {
    "process.env.MAANNOUSU_API_BASE_URL": JSON.stringify(process.env.MAANNOUSU_API_BASE_URL) ?? "undefined",
  },
  build: {
    outDir: "public",
    sourcemap: true,
    rolldownOptions: { input: [...pages.keys()] },
  },
  plugins: [{
    name: "translated-pages",
    enforce: "pre",
    resolveId(id) {
      if (pages.has(id)) return id;
    },
    load(id) {
      const page = pages.get(id);
      if (!page) return;
      this.addWatchFile(page.source);
      this.addWatchFile(page.translations);
      return renderPage(page);
    },
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const path = req.url.split("?")[0];
        const url = path === "/" ? "/index.html" : path;
        const page = pages.get(resolve(`.${url}`));
        if (!page) return next();
        try {
          const html = await server.transformIndexHtml(url, renderPage(page));
          res.setHeader("Content-Type", "text/html; charset=utf-8");
          res.end(html);
        } catch (error) {
          next(error);
        }
      });
    },
    handleHotUpdate({ file, server }) {
      for (const page of pages.values()) {
        if (file === page.source || file === page.translations) {
          server.ws.send({ type: "full-reload" });
          return [];
        }
      }
    },
  }],
});
