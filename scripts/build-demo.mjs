import { parseHTML } from "linkedom";
import {
  copyFile,
  mkdir,
  readFile,
  readdir,
  writeFile,
} from "node:fs/promises";
import { basename, dirname, join, resolve } from "node:path";

const out = resolve("out");
const folder = resolve("preview");
await mkdir(join(folder, "fonts"), { recursive: true });
const pages = [{ source: "index.html", dest: "demo.html" }];
for (const slug of await readdir(join(out, "work"))) {
  pages.push({
    source: join("work", slug, "index.html"),
    dest: join("preview", slug + ".html"),
  });
}

const sheets = new Map();
for (const page of pages) {
  const { document } = parseHTML(
    await readFile(join(out, page.source), "utf8"),
  );
  const home = page.dest === "demo.html";
  for (const link of document.querySelectorAll('link[rel="stylesheet"]')) {
    const path = (link.getAttribute("href") || "")
      .split("?")[0]
      .replace(/^\//, "");
    if (sheets.has(path)) continue;
    let css = await readFile(join(out, path), "utf8");
    const refs = [...css.matchAll(/url\(([^)]+)\)/g)].map((m) =>
      m[1].replace(/^['"]|['"]$/g, ""),
    );
    for (const ref of new Set(refs)) {
      if (!/\.(woff2?|ttf)(?:[?#]|$)/.test(ref)) continue;
      const file = ref.split(/[?#]/)[0];
      const original = file.startsWith("/")
        ? join(out, file.slice(1))
        : resolve(dirname(join(out, path)), file);
      await copyFile(original, join(folder, "fonts", basename(file)));
      css = css.replaceAll(ref, "fonts/" + basename(file));
    }
    sheets.set(path, css);
  }
  document
    .querySelectorAll("script, link, next-route-announcer, noscript")
    .forEach((el) => el.remove());
  const stylesheet = document.createElement("link");
  stylesheet.setAttribute("rel", "stylesheet");
  stylesheet.setAttribute("href", home ? "preview/styles.css" : "styles.css");
  document.head.appendChild(stylesheet);
  const icon = document.createElement("link");
  icon.setAttribute("rel", "icon");
  icon.setAttribute("href", (home ? "" : "../") + "app/icon.png");
  document.head.appendChild(icon);
  for (const img of document.querySelectorAll("img")) {
    const path = img.getAttribute("src");
    if (path?.startsWith("/images/"))
      img.setAttribute("src", (home ? "" : "../") + "public" + path);
    img.removeAttribute("srcset");
    img.removeAttribute("loading");
  }
  for (const anchor of document.querySelectorAll("a[href]")) {
    const href = anchor.getAttribute("href");
    if (!href?.startsWith("/")) continue;
    const [path, hash] = href.split("#");
    const target =
      path === "/"
        ? home
          ? "demo.html"
          : "../demo.html"
        : (home ? "preview/" : "") +
          path.split("/").filter(Boolean).at(-1) +
          ".html";
    anchor.setAttribute("href", target + (hash ? "#" + hash : ""));
  }
  await writeFile(
    page.dest,
    "<!doctype html>\n" + document.documentElement.outerHTML,
  );
}
await writeFile(join(folder, "styles.css"), [...sheets.values()].join("\n"));
const packages = [
  "@fontsource-variable/inter",
  "@fontsource-variable/space-grotesk",
  "@fontsource/ibm-plex-mono",
];
const licenses = await Promise.all(
  packages.map(
    async (pkg) =>
      pkg +
      "\n" +
      (await readFile(join("node_modules", pkg, "LICENSE"), "utf8")),
  ),
);
await writeFile(join(folder, "font-licenses.txt"), licenses.join("\n\n"));
console.log("Offline portfolio created with " + pages.length + " pages.");
