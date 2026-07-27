import assert from "node:assert/strict";
import { access, readFile, readdir } from "node:fs/promises";
import test from "node:test";

const outputRoot = new URL("../dist/", import.meta.url);

test("creates a deployable static Vite output", async () => {
  const html = await readFile(new URL("index.html", outputRoot), "utf8");
  const assets = await readdir(new URL("assets/", outputRoot));

  assert.match(html, /<div id="root"><\/div>/);
  assert.match(html, /<title>Lechler Nozzle Selector Tool<\/title>/);
  assert.ok(assets.some((file) => file.endsWith(".js")));
  assert.ok(assets.some((file) => file.endsWith(".css")));
  await access(new URL("favicon.svg", outputRoot));
  await access(new URL("og.png", outputRoot));
});
