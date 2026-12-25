import test from "node:test";
import assert from "node:assert/strict";
import { inflateRawSync, inflateSync } from "node:zlib";
import { allNames, anatomy, findName, getName, giftPrice, hasPlainMeaning, isApproved, meaningEnding, pageSlugs, spell, styles } from "../app/lib/name-gift/catalog.mjs";
import { createDownloadToken, readDownloadToken } from "../app/lib/name-gift/delivery.mjs";
import { rect, toPng } from "../app/lib/name-gift/draw.mjs";
import { buildPack, cardScene } from "../app/lib/name-gift/pack.mjs";
import { captureOrder, createOrder, PaymentError, shopSettings } from "../app/lib/name-gift/paypal.mjs";
import outlines from "../app/lib/name-gift/outlines.json" with { type: "json" };
import previews from "../app/lib/name-gift/previews.json" with { type: "json" };

const secret = "x".repeat(40);
const env = { NAME_GIFT_SALES: "true", PAYPAL_API_BASE: "https://api-m.sandbox.paypal.com", PAYPAL_CLIENT_ID: "id", PAYPAL_CLIENT_SECRET: "secret", NAME_GIFT_SECRET: secret };

test("100 names, each complete, drawn in every style and spelled letter by letter", () => {
  assert.equal(allNames.length, 100);
  for (const name of allNames) {
    for (const field of ["slug", "en", "ar", "say", "origin", "meaning", "meaningAr"]) assert.ok(name[field], `${name.en}: ${field}`);
    assert.match(name.ar, /^[\u0621-\u064a]+$/, name.en);
    assert.equal(spell(name.ar).length, [...name.ar].length);
    for (const { key } of styles) for (const set of [outlines, previews]) assert.ok(set[name.slug][key].d.length > 100 && set[name.slug][key].b.every(Number.isFinite), `${name.en} ${key}`);
  }
});

test("typed names are matched in any listed spelling", () => {
  assert.deepEqual([findName(" sofia ").slug, findName(" sofia ").en, findName("Sophia").en], ["sophia", "Sofia", "Sophia"]);
  assert.equal(findName(findName("Sarah").ar).slug, "sarah");
  assert.equal(getName("sophia", "Sofia").en, "Sofia");
  assert.equal(getName("sophia", "Sarah"), null);
  assert.equal(findName("STEPHEN").slug, "steven");
  assert.equal(findName("Zxqy"), null);
  assert.equal(findName(""), null);
});

test("Paul uses the traditional form and never the by-sound spelling", () => {
  assert.equal(findName("Paul").ar, "بولس");
  assert.ok(allNames.every(name => name.ar !== "بول" && name.ar !== "نيك"));
});

test("the stencil check splits a word where its letters stop joining and counts the dots", () => {
  assert.deepEqual(anatomy("سارة"), { groups: ["سا", "ر", "ة"], dots: 2 });
  for (const { ar } of allNames) assert.equal(anatomy(ar).groups.join(""), ar);
  assert.equal(new Set(pageSlugs.map(slug => getName(slug)?.slug)).size, 65);
  assert.equal(pageSlugs.length, 65);
  assert.ok(pageSlugs.every(isApproved));
});

test("uncertain origins are not printed as a plain meaning", () => {
  for (const slug of ["ava", "monica", "maria", "jessica", "oscar", "aaron"]) assert.equal(hasPlainMeaning(allNames.find(n => n.slug === slug)), false, slug);
  assert.equal(hasPlainMeaning(findName("Sarah")), true);
});

test("a meaning reads well inside a sentence", () => {
  const ending = slug => meaningEnding(getName(slug));
  assert.equal(ending("sarah"), "princess, noblewoman.");
  assert.equal(ending("mark"), "linked to Mars, the Roman god of war.");
  assert.equal(ending("christina"), "follower of Christ.");
  assert.equal(ending("jack"), "God is gracious.");
  assert.equal(ending("michelle"), "who is like God?");
});

test("the shop stays closed unless every setting is right", () => {
  assert.ok(shopSettings(env));
  assert.equal(shopSettings({}), null);
  for (const key of Object.keys(env)) assert.equal(shopSettings({ ...env, [key]: "" }), null, key);
  assert.equal(shopSettings({ ...env, PAYPAL_API_BASE: "https://api-m.paypal.com.evil.example" }), null);
  assert.equal(shopSettings({ ...env, NAME_GIFT_SECRET: "short" }), null);
  assert.equal(shopSettings({ ...env, PAYPAL_API_BASE: "https://api-m.paypal.com", VERCEL_ENV: "preview" }), null);
  assert.equal(isApproved("not-a-name"), false);
});

const paypal = answers => async (url, init) => {
  if (url.endsWith("/v1/oauth2/token")) return Response.json({ access_token: "t", expires_in: 3600 });
  const answer = answers.shift();
  answer.seen?.(url, init);
  return Response.json(answer.body, { status: answer.status ?? 200 });
};
const paidOrder = (over = {}, capture = {}) => ({ id: "ORDER1234567", status: "COMPLETED", payer: { email_address: "a@b.co" }, purchase_units: [{ payments: { captures: [{ status: "COMPLETED", custom_id: "sarah.kufi.Sarah", amount: { currency_code: "USD", value: "15.00" }, ...capture }] } }], ...over });
const code = expected => error => error instanceof PaymentError && error.code === expected;

test("orders are created for the fixed dollar price and only PayPal pages are accepted", async () => {
  const settings = shopSettings(env);
  let sent;
  const input = { slug: "sarah", style: "kufi", spelling: "Sarah", title: "Sarah", returnUrl: "https://dewank.com/a", cancelUrl: "https://dewank.com/b", locale: "en-US" };
  const good = await createOrder(settings, input, { fetcher: paypal([{ seen: (_, init) => { sent = JSON.parse(init.body); }, body: { id: "ORDER1234567", links: [{ rel: "payer-action", href: "https://www.sandbox.paypal.com/checkoutnow?token=1" }] } }]) });
  assert.equal(good.id, "ORDER1234567");
  assert.deepEqual([sent.purchase_units[0].amount.value, sent.purchase_units[0].amount.currency_code, sent.purchase_units[0].custom_id], [giftPrice.amount, "USD", "sarah.kufi.Sarah"]);
  await assert.rejects(createOrder(settings, input, { fetcher: paypal([{ body: { id: "ORDER1234567", links: [{ rel: "payer-action", href: "https://paypal.com.evil.example/x" }] } }]) }), code("unavailable"));
});

test("files are released only for a completed payment of the exact price", async () => {
  const settings = shopSettings(env), run = (...answers) => captureOrder(settings, "ORDER1234567", { fetcher: paypal(answers) });
  assert.deepEqual(await run({ status: 201, body: paidOrder() }), { orderId: "ORDER1234567", slug: "sarah", style: "kufi", spelling: "Sarah", email: "a@b.co", first: true });
  assert.equal((await run({ status: 422, body: { details: [{ issue: "ORDER_ALREADY_CAPTURED" }] } }, { body: paidOrder() })).first, false);
  await assert.rejects(run({ status: 201, body: paidOrder({}, { amount: { currency_code: "USD", value: "1.00" } }) }), code("not_paid"));
  await assert.rejects(run({ status: 201, body: paidOrder({}, { amount: { currency_code: "MXN", value: "15.00" } }) }), code("not_paid"));
  await assert.rejects(run({ status: 201, body: paidOrder({}, { status: "PENDING" }) }), code("pending"));
  await assert.rejects(run({ status: 422, body: { details: [{ issue: "ORDER_ALREADY_CAPTURED" }] } }, { body: paidOrder({}, { status: "REFUNDED" }) }), code("refunded"));
  await assert.rejects(run({ status: 422, body: { details: [{ issue: "INSTRUMENT_DECLINED" }] } }), code("declined"));
  await assert.rejects(run({ status: 422, body: { name: "UNPROCESSABLE_ENTITY", details: [{ issue: "COMPLIANCE_VIOLATION" }] } }), code("refused"));
  await assert.rejects(run({ status: 503, body: {} }), code("unavailable"));
  await assert.rejects(run({ status: 422, body: { details: [{ issue: "ORDER_NOT_APPROVED" }] } }), code("not_approved"));
  await assert.rejects(captureOrder(settings, "../../x"), code("unknown_order"));
});

test("download links cannot be changed, reused with another key or used after 30 days", () => {
  const now = Date.now(), token = createDownloadToken(secret, { orderId: "ORDER1234567", slug: "sarah", style: "kufi", spelling: "Sarah" }, now);
  assert.deepEqual(readDownloadToken(secret, token, now), { orderId: "ORDER1234567", slug: "sarah", style: "kufi", spelling: "Sarah" });
  const forged = Buffer.from(JSON.stringify(["ORDER1234567", "adam", "kufi", 9999999999])).toString("base64url");
  assert.equal(readDownloadToken(secret, `${forged}.${token.split(".")[1]}`, now), null);
  assert.equal(readDownloadToken("y".repeat(40), token, now), null);
  assert.equal(readDownloadToken(secret, token, now + 31 * 86400000), null);
  for (const bad of ["", ".", "a.b", "a.b.c", null, "x".repeat(500)]) assert.equal(readDownloadToken(secret, bad, now), null);
});

function pixels(png) {
  const w = png.readUInt32BE(16), h = png.readUInt32BE(20), channels = png[25] === 6 ? 4 : 3, data = [];
  for (let at = 8; at < png.length;) { const size = png.readUInt32BE(at); if (png.toString("latin1", at + 4, at + 8) === "IDAT") data.push(png.subarray(at + 8, at + 8 + size)); at += size + 12; }
  const raw = inflateSync(Buffer.concat(data));
  return { w, h, at: (x, y) => [...raw.subarray(y * (w * channels + 1) + 1 + x * channels, y * (w * channels + 1) + 1 + (x + 1) * channels)] };
}

test("the PNG writer fills, blends edges and keeps holes", () => {
  const hole = [...rect(2, 2, 6, 6), ["M", 4, 4], ["L", 4, 6], ["L", 6, 6], ["L", 6, 4], ["Z"]];
  const image = pixels(toPng({ w: 10, h: 10, background: "#ffffff", items: [{ ops: hole, fill: "#000000" }, { ops: rect(0, 0, 0.5, 10), fill: "#000000" }] }, 10));
  assert.deepEqual(image.at(3, 3), [0, 0, 0]);
  assert.deepEqual(image.at(5, 5), [255, 255, 255]);
  assert.deepEqual(image.at(9, 9), [255, 255, 255]);
  assert.ok(Math.abs(image.at(0, 5)[0] - 128) < 3);
  assert.deepEqual(pixels(toPng({ w: 4, h: 4, items: [{ ops: rect(0, 0, 2, 4), fill: "#112233" }] }, 4)).at(0, 0), [17, 34, 51, 255]);
});

test("a pack holds every promised file and each one opens", async () => {
  const zip = await buildPack("sarah", "ruqaa", "Sara");
  const files = new Map();
  for (let at = 0; zip.readUInt32LE(at) === 0x04034b50;) {
    const method = zip.readUInt16LE(at + 8), packed = zip.readUInt32LE(at + 18), length = zip.readUInt16LE(at + 26), start = at + 30 + length;
    const body = zip.subarray(start, start + packed);
    files.set(zip.toString("latin1", at + 30, start), method ? inflateRawSync(body) : body);
    at = start + packed;
  }
  assert.equal(files.size, 26);
  for (const [name, body] of files) {
    if (name.endsWith(".png")) assert.equal(body.toString("latin1", 1, 4), "PNG", name);
    if (name.endsWith(".pdf")) assert.match(body.toString("latin1"), /^%PDF-1\.4[\s\S]+startxref\n\d+\n%%EOF\n$/, name);
    if (name.endsWith(".svg")) assert.match(body.toString("utf8"), /^<svg [^>]+viewBox="0 0 [\d. ]+"/, name);
  }
  assert.match(files.get("START-HERE.txt").toString("utf8"), /^Sara in Arabic calligraphy/);
});

test("every name card stays inside its page", () => {
  for (const { slug } of allNames) {
    const { w, h, items } = cardScene(slug, "ruqaa");
    for (const { ops } of items) for (const [, ...n] of ops) n.forEach((value, i) => assert.ok(value >= -0.01 && value <= (i % 2 ? h : w) + 0.01, `${slug}: ${value}`));
  }
});
