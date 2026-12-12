import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");
const source = read("tools/social_data.py");
const postIndex = JSON.parse(read("site/posts.json"));
const wallApi = JSON.parse(read("site/api/wall.json"));
const familyPost = postIndex.posts.find(x => x.id === "d-1990-william-buckler");
const familyEvent = wallApi.events.find(x => x.id === "d-1990-william-buckler");

test("Billy's canonical family date is 29 May 1990", () => {
  assert.match(source, /P\(id="d-1990-william-buckler", outlet="williams-buckler-family", date="1990-05-29", when="29 May 1990"/);
  assert.equal(familyPost.date, "29 May 1990");
  assert.equal(familyEvent.date, "1990-05-29");
  assert.equal(familyEvent.when, "29 May 1990");
  assert.match(familyEvent.text, /29 May 1990 at Llandough Hospital/);
});

test("all rendered Farmbook date views agree with the family date", () => {
  const pages = [
    "site/n/d-1990-william-buckler.html",
    "site/p/p-1990-05-29.html",
    "site/timeline.html",
    "site/wall/1990.html",
    "site/index.html",
    "site/u/williams-buckler-family.html"
  ].map(read);
  for (const [i, page] of pages.entries()) {
    assert.ok(page.includes("29 May 1990"), "page " + i + " must show 29 May 1990");
  }
  assert.ok(read("site/n/d-1990-william-buckler.html").includes('og:title" content="William (Billy) Buckler · Williams / Buckler family · 29 May 1990 (family date)"'));
  assert.ok(read("site/n/d-1990-william-buckler.html").includes('<time datetime="1990-05-29">29 May 1990 (family date)</time>'));
  assert.ok(read("site/timeline.html").includes('<time>29 May 1990</time>'));
});

test("the conflicting probate-calendar entry is preserved as a distinct probable match", () => {
  const pages = [
    "site/n/d-1990-william-buckler.html",
    "site/wall/1990.html",
    "site/index.html",
    "site/u/williams-buckler-family.html",
    "site/api/wall.json"
  ].map(read);
  for (const page of pages) {
    assert.ok(page.includes("29 April 1990"), "keep the probate calendar date visible as a conflicting source");
    assert.ok(page.includes("EV-0274"), "keep the probate evidence reference");
  }
  assert.match(read("tools/social_data.py"), /probable but not fully reconciled identity match/);
});
