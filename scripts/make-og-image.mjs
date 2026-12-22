// Renders the default social preview image (the picture shown when a link to
// the site is shared on LinkedIn, Slack, etc.) to public/og-default.png.
//
// Run by hand when the text changes:  node scripts/make-og-image.mjs
// It is not part of the build. It uses `sharp`, which Astro already installs.

import sharp from 'sharp';

const WIDTH = 1200;
const HEIGHT = 630;
const FONT = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif";

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}">
  <rect width="100%" height="100%" fill="#ffffff"/>
  <rect x="0" y="0" width="16" height="${HEIGHT}" fill="#2337ff"/>
  <text x="96" y="270" font-family="${FONT}" font-size="88" font-weight="700" fill="#0f1219">Furkan Salman</text>
  <text x="96" y="350" font-family="${FONT}" font-size="40" fill="#222939">Data scientist · Machine learning and NLP</text>
  <text x="96" y="404" font-family="${FONT}" font-size="40" fill="#222939">MSc AI, University of Zurich</text>
  <text x="96" y="540" font-family="${FONT}" font-size="32" fill="#60739f">furkansalman.com</text>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile('public/og-default.png');
console.log('Wrote public/og-default.png');
