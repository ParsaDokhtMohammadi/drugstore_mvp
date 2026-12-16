import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import type { Plugin } from "vite";
import { getSeo, staticPages, sitemapPages } from "./src/seo.ts";

const entities: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
};
const escape = (value: string) =>
  value.replace(/[&<>"]/g, (char) => entities[char]);

export function staticSeo(siteUrl?: string): Plugin {
  const origin = siteUrl ? new URL(siteUrl).origin : undefined;
  if (origin && !/^https?:\/\//.test(origin))
    throw new Error("VITE_SITE_URL must be an HTTP(S) URL");

  let output: string;
  return {
    name: "narvan-static-seo",
    apply: "build",
    configResolved(config) {
      output = resolve(config.root, config.build.outDir);
    },
    async closeBundle() {
      const template = await readFile(join(output, "index.html"), "utf8");
      const writePage = async (path: string, filename: string) => {
        const { title, tags, canonical } = getSeo(path, origin);
        const head = tags.map(
          ({ name, property, content }) =>
            `<meta data-seo ${name ? 'name="' + name : 'property="' + property}" content="${escape(content)}">`,
        );
        if (canonical)
          head.push(
            `<link data-seo rel="canonical" href="${escape(canonical)}">`,
          );
        const html = template.replace("<title>داروخانه نارون</title>", () =>
          [`<title>${escape(title)}</title>`, ...head].join("\n    "),
        );
        const destination = join(output, filename);
        await mkdir(dirname(destination), { recursive: true });
        await writeFile(destination, html);
      };

      await Promise.all([
        ...staticPages.map((path) =>
          writePage(path, join(path.slice(1), "index.html")),
        ),
        writePage("/order-success/preview", "order-success/index.html"),
        writePage("/account/orders/preview", "order-details.html"),
        writePage("/404", "404.html"),
      ]);

      if (origin) {
        const urls = sitemapPages.map(
          (path) =>
            `  <url><loc>${escape(new URL(path, origin).href)}</loc></url>`,
        );
        await writeFile(
          join(output, "sitemap.xml"),
          [
            '<?xml version="1.0" encoding="UTF-8"?>',
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
            ...urls,
            "</urlset>",
          ].join("\n"),
        );
        await writeFile(
          join(output, "robots.txt"),
          `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`,
        );
      }
    },
  };
}
