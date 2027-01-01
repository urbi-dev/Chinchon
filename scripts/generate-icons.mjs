import hand, { iconCards } from "./escalera.mjs";
import { mkdir, readFile, writeFile, copyFile } from "node:fs/promises";
import sharp from "sharp";

const felt = "#006644";
const paper = "#fdfcf7";
const brand = "assets/brand";
const web = "assets/web-icons";
const store = "assets/android";
for (const dir of [web, store, "public/assets/web-icons"]) {
  await mkdir(dir, { recursive: true });
}

await writeFile(brand + "/oros.svg", iconCards);
const mark = await readFile(brand + "/icon-no-bg.svg", "utf8");
const icon = mark.replace(
  /<svg [^>]+>/,
  '$&\n  <rect width="1024" height="1024" fill="' + felt + '"/>',
);
await writeFile(brand + "/icon.svg", icon);
// Resolve the layered SVG locally, since Sharp does not follow external image links.
const jokerSource = await readFile(brand + "/comodin.png");
const render = (svg) =>
  sharp(
    Buffer.from(
      svg
        .replace(
          "comodin.png",
          "data:image/png;base64," + jokerSource.toString("base64"),
        )
        .replace(
          "oros.svg",
          "data:image/svg+xml;base64," +
            Buffer.from(iconCards).toString("base64"),
        ),
    ),
    { density: 144 },
  )
    .png()
    .toBuffer();
const foreground = await render(mark);
const background = await render(icon);
const opaque = (size) => sharp(background).resize(size).removeAlpha().png();
await opaque(1024).toFile("assets/icon.png");
await sharp(foreground).resize(1024).png().toFile("assets/splash-icon.png");
await sharp(foreground)
  .resize(600)
  .extend({
    top: 212,
    bottom: 212,
    left: 212,
    right: 212,
    background: "#00000000",
  })
  .png()
  .toFile("assets/adaptive-icon.png");
await sharp(foreground)
  .resize(160)
  .png()
  .toFile(brand + "/mark.png");

for (const size of [
  16, 32, 48, 64, 96, 120, 144, 152, 167, 180, 192, 256, 512,
]) {
  const file = web + "/icon-" + size + ".png";
  await opaque(size).toFile(file);
  if ([152, 167, 180].includes(size))
    await copyFile(
      file,
      web + "/apple-touch-icon-" + size + "x" + size + ".png",
    );
  if ([180, 192, 512].includes(size)) await copyFile(file, "public/" + file);
}
for (const dir of ["public", "assets"]) {
  await copyFile(web + "/icon-64.png", dir + "/favicon.png");
}

await opaque(512).toFile(store + "/store-icon-512.png");
const joker = await sharp(jokerSource).resize(720).png().toBuffer();
const fan = await sharp(Buffer.from(hand), { density: 216 }).png().toBuffer();
await sharp({
  create: { width: 1500, height: 1200, channels: 4, background: "#00000000" },
})
  .composite([
    { input: joker, top: 0, left: 368 },
    { input: fan, top: 0, left: 0 },
  ])
  .png()
  .toFile(brand + "/escalera.png");
const cards = await sharp(brand + "/escalera.png")
  .resize(430)
  .png()
  .toBuffer();
const title = await sharp({
  text: {
    text: '<span foreground="#006644">Chinchón</span>',
    rgba: true,
    font: "Caprasimo 96",
    fontfile: "assets/fonts/Caprasimo.ttf",
  },
})
  .png()
  .toBuffer();
await sharp({
  create: { width: 1024, height: 500, channels: 3, background: paper },
})
  .composite([
    { input: cards, left: 552, top: 78 },
    { input: title, left: 58, top: 210 },
  ])
  .png()
  .toFile(store + "/feature-graphic-1024x500.png");
