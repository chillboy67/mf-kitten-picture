import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One AI-generated picture of a kitten, as endearing as possible: a tiny
// fluffy orange tabby wedged in a cardboard box, mid-yawn, big amber eyes.
// The picture is the entry; main.ts copies it to the output directory.
const O = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(O, { recursive: true });
writeFileSync(
  O + "/entry.jpg",
  readFileSync(new URL("./kitten.jpg", import.meta.url))
);
