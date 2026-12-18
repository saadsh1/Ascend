const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");

test("all storefront components and local image paths exist", () => {
  const names = ["Hero","Header","Collection","Manifesto","Gymwear","Footwear","Technology","Closing","Footer","ShoppingBag","BackToTop","StoreEffects","HeroSlides","HeroEffects","Storefront"];
  for (const name of names) {
    const source = fs.readFileSync(path.join(root, "components", name + ".jsx"), "utf8");
    assert.doesNotMatch(source, /<iframe\b|data:image\//);
    for (const image of source.matchAll(/"\/images\/([^"]+)"/g)) assert.ok(fs.existsSync(path.join(root, "public", "images", image[1])), image[1]);
  }
  const data = fs.readFileSync(path.join(root, "lib/slides.js"), "utf8");
  for (const image of data.matchAll(/"\/images\/([^"]+)"/g)) assert.ok(fs.existsSync(path.join(root, "public", "images", image[1])), image[1]);
  assert.equal(fs.readdirSync(path.join(root, "public/images")).length, 16);
});

test("the mountain-to-gymwear gap fix remains intact", () => {
  const css = fs.readFileSync(path.join(root, "styles/site.css"), "utf8");
  assert.match(css, /\.mountain-track\{position:relative;padding-bottom:0\}/);
  assert.doesNotMatch(css, /\.mountain-track\{[^}]*padding-bottom:55vh/);
  assert.match(fs.readFileSync(path.join(root,"components/StoreEffects.jsx"),"utf8"), /end: "bottom top"/);
});

test("fonts and original icon are bundled", () => {
  assert.ok(fs.existsSync(path.join(root,"app/icon.svg")));
  const css = fs.readFileSync(path.join(root,"styles/fonts.css"),"utf8");
  for (const font of css.matchAll(/\/fonts\/([^']+)/g)) assert.ok(fs.existsSync(path.join(root,"public/fonts",font[1])), font[1]);
});
