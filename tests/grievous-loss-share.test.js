import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../site/n/n-1974-11-19-grievous-loss.html", import.meta.url), "utf8");
const canonical = "https://bucklerfamily.estate/fb/n/n-1974-11-19-grievous-loss";
const image = "https://bucklerfamily.estate/fb/img/social/westernmail-masthead-1869.webp";

test("Grievous loss item has one root-domain canonical URL", () => {
  assert.ok(html.includes('<link rel="canonical" href="' + canonical + '">'));
  assert.ok(html.includes('<meta property="og:url" content="' + canonical + '">'));
});

test("Grievous loss share metadata is page-specific and uses a same-site image", () => {
  assert.match(html, /<meta property="og:title" content="Letter: Grievous loss · Western Mail · 19 November 1974 or 1977">/);
  assert.ok(html.includes('<meta property="og:image" content="' + image + '">'));
  assert.ok(html.includes('<meta property="og:image:secure_url" content="' + image + '">'));
  assert.ok(html.includes('<meta name="twitter:card" content="summary_large_image">'));
  assert.match(html, /<meta name="twitter:title" content="Letter: Grievous loss/);
  assert.match(html, /<meta name="twitter:description" content="A letter by William Rees, Penarth/);
  assert.ok(html.includes('<meta name="twitter:image" content="' + image + '">'));
});

test("the page preserves the attributed article text and date uncertainty", () => {
  assert.ok(html.includes("From William Rees, Penarth"));
  assert.ok(html.includes("19 November 1974 or 1977"));
  assert.ok(html.includes("SIR,—The proposal for the ultimate demolition of the Great House Farm, Llandough"));
});
