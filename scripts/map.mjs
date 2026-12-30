import { geoEquirectangular, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import atlas from 'world-atlas/countries-110m.json' with { type: 'json' };
import { writeFileSync } from 'node:fs';
const countries = feature(atlas, atlas.objects.countries).features;
const projection = geoEquirectangular().translate([500, 240]).scale(158);
const path = geoPath(projection).digits(1);
const gold = [
  156, 840, 724, 152, 76, 484, 410, 218, 68, 124, 40, 56, 100, 191, 196, 203, 208, 233, 246, 250,
  276, 300, 348, 372, 380, 428, 440, 442, 470, 528, 616, 620, 642, 703, 705, 752,
];
const [x, y] = projection([-77, -12]);
const lines = [
  [116, 40],
  [-74, 41],
  [-4, 40],
  [-71, -33],
  [-46, -23],
  [-99, 19],
  [127, 37],
  [-78, 0],
  [-68, -16],
  [-106, 54],
  [5, 51],
]
  .map((point) => {
    const [a, b] = projection(point);
    return (
      '<circle cx="' +
      a +
      '" cy="' +
      b +
      '" r="4"/><path fill="none" d="M' +
      a +
      ' ' +
      b +
      ' Q' +
      (a + x) / 2 +
      ' ' +
      (Math.min(b, y) - Math.abs(x - a) * 0.26) +
      ' ' +
      x +
      ' ' +
      y +
      '"/>'
    );
  })
  .join('');
writeFileSync(
  'public/assets/world.svg',
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 410"><style>g path{stroke-dasharray:5 5;animation:flow 1s linear infinite}@keyframes flow{to{stroke-dashoffset:-20}}@media(prefers-reduced-motion:reduce){g path{animation:none}}</style>' +
    countries
      .filter((c) => +c.id !== 10)
      .map(
        (c) =>
          '<path stroke="#0b2940" stroke-width=".6" fill="' +
          (+c.id === 604 ? 'white' : gold.includes(+c.id) ? '#b8955a' : '#345370') +
          '" d="' +
          path(c) +
          '"/>',
      )
      .join('') +
    '<g fill="#fff" stroke="#ffdfa7" stroke-width="1.6">' +
    lines +
    '</g><circle cx="' +
    x +
    '" cy="' +
    y +
    '" r="6" fill="#fff"/><text fill="white" x="235" y="282" font-family="sans-serif">Lima</text></svg>',
);
