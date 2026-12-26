// Windows can export nested App Router segments as directories.
// Supply the dotted paths requested by the Next.js browser runtime.
const fs = require("node:fs");
const path = require("node:path");
const output = "pages-dist";
for (const name of fs.readdirSync(output, { recursive: true })) {
  const parts = name.split(path.sep);
  const index = parts.findIndex((part) => part.startsWith("__next."));
  if (index < 0 || index === parts.length - 1 || !name.endsWith(".txt")) continue;
  const alias = path.join(output, ...parts.slice(0, index), parts.slice(index).join("."));
  fs.copyFileSync(path.join(output, name), alias);
}
fs.writeFileSync(path.join(output, ".nojekyll"), "");

