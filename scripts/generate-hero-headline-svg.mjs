import fs from 'fs';
import https from 'https';
import opentype from 'opentype.js';

const FONT_URL =
  'https://fonts.gstatic.com/s/cormorantgaramond/v21/co3umX5slCNuHLi8bLeY9MK7whWMhyjypVO7abI26QOD_v86GnM.ttf';

function fetchBuffer(url) {
  return new Promise((resolve, reject) => {
    const request = (target) => {
      https
        .get(target, (res) => {
          if ([301, 302, 307, 308].includes(res.statusCode)) {
            return request(res.headers.location);
          }

          const chunks = [];
          res.on('data', (chunk) => chunks.push(chunk));
          res.on('end', () => resolve(Buffer.concat(chunks)));
        })
        .on('error', reject);
    };

    request(url);
  });
}

function linePaths(font, text, x, y, fontSize, letterSpacingEm) {
  const tracking = letterSpacingEm * fontSize;
  let cursorX = x;
  const pathData = [];

  for (const char of text) {
    const glyph = font.charToGlyph(char);
    const path = glyph.getPath(cursorX, y, fontSize);
    pathData.push(path.toPathData(2));
    cursorX += (glyph.advanceWidth * fontSize) / font.unitsPerEm + tracking;
  }

  return pathData.filter(Boolean);
}

async function main() {
  const buffer = await fetchBuffer(FONT_URL);
  const font = opentype.parse(
    buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength),
  );

  const fontSize = 60;
  const lineHeight = fontSize * 1.25;
  const letterSpacing = -0.0037;

  const line1 = 'All homes are for a lifetime.';
  const line2 = 'This one is once in a lifetime.';

  const ascender = (font.ascender * fontSize) / font.unitsPerEm;
  const y1 = ascender;
  const y2 = y1 + lineHeight;

  const paths = [
    ...linePaths(font, line1, 0, y1, fontSize, letterSpacing),
    ...linePaths(font, line2, 0, y2, fontSize, letterSpacing),
  ];

  const svg = [
    '<svg width="726" height="150" viewBox="0 0 726 150" fill="none" xmlns="http://www.w3.org/2000/svg">',
    ...paths.map((d) => `  <path d="${d}" fill="#FFFFFF"/>`),
    '</svg>',
  ].join('\n');

  fs.writeFileSync('public/images/hero-headline-text.svg', svg);
  console.log('Wrote public/images/hero-headline-text.svg');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
