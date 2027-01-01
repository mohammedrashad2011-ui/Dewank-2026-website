import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import test from "node:test";
import { imagePath, pages } from "../scripts/share-images/pages.mjs";

const read = (file) => readFile(new URL(`../${file}`, import.meta.url), "utf8");

// Width and height from the first start-of-frame marker of a JPEG.
function jpegSize(bytes) {
  for (let at = 2; at < bytes.length; at += 2 + bytes.readUInt16BE(at + 2)) {
    const marker = bytes[at + 1];
    if (marker >= 0xc0 && marker <= 0xc3) return [bytes.readUInt16BE(at + 7), bytes.readUInt16BE(at + 5)];
  }
  return null;
}

// Dated pages that are not in the sitemap. They use the general picture.
const unlisted = ["/about/mohamed-rashad", "/privacy", "/en/privacy", "/products/arabic-name-gift/download", "/en/products/arabic-name-gift/download",
  "/products/terms", "/products/refunds", "/en/products/terms", "/en/products/refunds"];

test("every page in the sitemap has its own share picture", async () => {
  const listed = Object.keys(JSON.parse(await read("app/lib/sitemap-lastmod.json"))).filter((page) => !unlisted.includes(page));
  const map = await read("app/lib/share-images.ts");
  const drawn = new Set(pages.map(([page]) => page));
  assert.ok(listed.length > 90, "sitemap pages were read");
  assert.deepEqual(listed.filter((page) => !drawn.has(page)), []);
  for (const [page] of pages) assert.ok(map.includes(`"${page}": "${imagePath(page)}",`), `${page} is mapped`);
  assert.equal(new Set(pages.map(([page]) => imagePath(page))).size, pages.length, "no two pages share a file");
});

test("share pictures are 1200x630 JPEG files small enough for WhatsApp", async () => {
  for (const [page] of pages) {
    const file = new URL(`../public${imagePath(page)}`, import.meta.url);
    assert.deepEqual(jpegSize(await readFile(file)), [1200, 630], page);
    assert.ok((await stat(file)).size < 300_000, `${page} is under 300 KB`);
  }
});

test("share pictures never carry a price", () => {
  for (const [page, , first, second] of pages) assert.doesNotMatch(`${first} ${second}`, /ريال|دولار|SAR|USD|\$|\d{3}/, page);
});
