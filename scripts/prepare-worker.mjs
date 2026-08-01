import { mkdir, writeFile } from "node:fs/promises";

await mkdir(new URL("../dist/server/", import.meta.url), { recursive: true });
await writeFile(
  new URL("../dist/server/index.js", import.meta.url),
  `export default {
  async fetch(request, env) {
    if (env.ASSETS?.fetch) return env.ASSETS.fetch(request);
    return new Response("KAI Coffee", {
      status: 200,
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  },
};
`,
);
