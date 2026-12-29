import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { publicRoutes } from "../src/route-manifest.mjs";

const encodeHtml = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

function routeDirectory(routePath) {
  if (!/^\/[A-Za-z0-9_-]+(?:\/[A-Za-z0-9_-]+)*$/.test(routePath)) {
    throw new Error(`Invalid static route: ${routePath}`);
  }

  return routePath.slice(1);
}

export async function generateRoutePages(outDir, routes = publicRoutes) {
  const html = await readFile(path.join(outDir, "index.html"), "utf8");

  const titlePattern = /<title\b[^>]*>[\s\S]*?<\/title>/i;

  if (!titlePattern.test(html)) {
    throw new Error("Built index.html has no title");
  }

  const targets = [];
  const seen = new Set();

  for (const route of routes) {
    if (route.path === "/") continue;

    const directory = routeDirectory(route.path);

    if (seen.has(directory)) {
      throw new Error(`Duplicate route: ${route.path}`);
    }

    if (typeof route.title !== "string" || !route.title.trim()) {
      throw new Error(`Missing title: ${route.path}`);
    }

    seen.add(directory);
    targets.push({ route, directory });
  }

  const generated = [];

  for (const { route, directory } of targets) {
    const target = path.join(outDir, directory, "index.html");

    const pageHtml = html.replace(
      titlePattern,
      () => `<title>${encodeHtml(route.title)}</title>`,
    );

    await mkdir(path.dirname(target), {
      recursive: true,
    });

    await writeFile(target, pageHtml, "utf8");

    generated.push(`${directory}/index.html`);
  }

  return generated;
}

export function staticRoutePages() {
  return {
    name: "tvradhakrishna-static-route-pages",
    apply: "build",

    async writeBundle(outputOptions, bundle) {
      if (!Object.hasOwn(bundle, "index.html")) return;

      if (!outputOptions.dir) {
        throw new Error("Static routes require a build output directory");
      }

      const files = await generateRoutePages(outputOptions.dir);

      console.log(`Generated ${files.length} internal HTML files`);

      for (const file of files) {
        console.log(file);
      }
    },
  };
}
