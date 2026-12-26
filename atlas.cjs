// Generate portfolio plates from frontend/public/data/sumbar_kecamatan.geojson in rely-s/GIS-KEBENCANAAN-SUMBAR-MOBILE
const fs = require("node:fs");
fs.mkdirSync("public", { recursive: true });
const navy = "#003f7f";
let paths = "";
for (const { geometry: g, properties: p } of require("./map.json").features) {
  const rings = g.type === "Polygon" ? g.coordinates : g.coordinates.flat();
  for (const ring of rings) {
    const coords = ring.map(([x, y]) => [
      Math.round(280 + (x - 100.36) * 400),
      Math.round(340 - (y + 0.95) * 400),
    ]);
    if (
      coords.every(([x, y]) => x < 0 || y < 0 || x > 640 || y > 640) &&
      !coords.some(([x, y]) => x >= 0 && y >= 0 && x <= 640 && y <= 640)
    )
      continue;
    let last = [];
    const d = coords
      .filter(([x, y]) => {
        if (x === last[0] && y === last[1]) return false;
        last = [x, y];
        return true;
      })
      .map((v) => v.join(","))
      .join(" ");
    paths +=
      '<path fill="' +
      ["#e8fbfc", "#fff", "#c4f1f3", "#d9f6f7", "#efffff"][p.id % 5] +
      '" d="M' +
      d +
      'Z"/>';
  }
}
const defs =
  '<defs><pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M0 40V0H40" stroke="#003f7f" fill="none" stroke-width="1.2"/></pattern><pattern id="dots" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r=".95" fill="#003f7f"/></pattern><clipPath id="box"><rect width="640" height="640"/></clipPath></defs>';
const map =
  '<g clip-path="url(#box)"><rect width="640" height="640" fill="#9cdee7"/><rect width="640" height="640" fill="url(#dots)" opacity=".35"/><g stroke="#003f7f" stroke-width="1.4" stroke-linejoin="round">' +
  paths +
  '</g><rect width="640" height="640" fill="url(#grid)" opacity=".42"/></g>';
const pin =
  '<path d="M0 0Q-34 -42 -34 -60a34 34 0 1 1 68 0Q34 -42 0 0Z" fill="#ffe787" stroke="#003f7f" stroke-width="3"/><circle cy="-60" r="12" fill="#003f7f"/>';
function save(name, box, body) {
  fs.writeFileSync(
    "public/" + name + ".svg",
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' +
      box +
      '">' +
      defs +
      body +
      "</svg>",
  );
}
save(
  "atlas",
  "0 120 640 400",
  map +
    '<g transform="translate(280 340) scale(.55)">' +
    pin +
    '</g><text x="305" y="332" fill="#003f7f" font-family="monospace" font-size="18" font-weight="bold">Padang</text>',
);
function plate(y, fill, inner) {
  return (
    '<g transform="translate(320 ' +
    y +
    ')"><path d="M-288 149v6L0 304l288 -149v-6" fill="' +
    navy +
    '"/><g transform="matrix(.45 .233 -.45 .233 0 0)"><rect width="640" height="640" fill="' +
    fill +
    '"/>' +
    inner +
    '<rect width="640" height="640" stroke="#003f7f" stroke-width="4" fill="none"/></g></g>'
  );
}
let mesh = "";
for (let i = 0; i < 55; i++) {
  const v = i * 12;
  let points = [];
  for (let x = 0; x <= 640; x += 4) {
    points.push(
      x +
        "," +
        (
          v -
          65 *
            Math.sin(x / 65 + v / 140) *
            Math.sin(v / 204) *
            Math.sin(x / 204)
        ).toFixed(1),
    );
  }
  mesh +=
    '<polyline points="' +
    points.join(" ") +
    '" stroke="#9cdee7" stroke-width="1.1" fill="none"/>';
}
save("map-base", "0 0 640 480", plate(155, navy, mesh));
save(
  "map-grid",
  "0 0 640 480",
  plate(85, "#aae9ee", '<rect width="640" height="640" fill="url(#grid)"/>'),
);
save(
  "layers",
  "0 0 640 480",
  plate(15, "white", map) +
    '<g transform="translate(293 160)"><ellipse rx="30" ry="15" fill="#ffe787" stroke="#003f7f" stroke-width="2"/><ellipse rx="12" ry="6" fill="#003f7f"/>' +
    pin +
    "</g>",
);
