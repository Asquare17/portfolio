import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import satori from 'satori';
import sharp from 'sharp';
import { KNIGHT_PATH } from './knight';

export interface OgProps {
  label: string;
  title: string;
  footer: string;
}

const W = 1200;
const H = 630;
const SQ = 150;
const C = { ivory: '#F5F1E8', square: '#ECE6D9', ink: '#111111', soft: '#55504A', red: '#EF0107', redInk: '#C8000A' };

// The board, one red stripe and the knight. Plain SVG, so it never depends on fonts.
function backdrop(): string {
  let squares = '';
  for (let y = 0; y * SQ < H; y++) {
    for (let x = 0; x < 8; x++) {
      if ((x + y) % 2 === 1) squares += `<rect x="${x * SQ}" y="${y * SQ}" width="${SQ}" height="${SQ}"/>`;
    }
  }
  return [
    `<rect width="${W}" height="${H}" fill="${C.ivory}"/>`,
    `<g fill="${C.square}">${squares}</g>`,
    `<rect width="${W}" height="8" fill="${C.red}"/>`,
    `<path transform="translate(1066 464) scale(1.14)" fill="${C.red}" fill-rule="evenodd" d="${KNIGHT_PATH}"/>`,
  ].join('');
}

const box = (style: Record<string, unknown>, children: unknown) => ({
  type: 'div',
  props: { style: { display: 'flex', ...style }, children },
});

const font = (pkg: string, file: string) =>
  readFile(join(process.cwd(), 'node_modules', '@fontsource', pkg, 'files', file));

async function textLayer({ label, title, footer }: OgProps): Promise<string> {
  const [serif, mono] = await Promise.all([
    font('instrument-serif', 'instrument-serif-latin-400-normal.woff'),
    font('jetbrains-mono', 'jetbrains-mono-latin-500-normal.woff'),
  ]);

  const tree = box(
    {
      flexDirection: 'column',
      justifyContent: 'space-between',
      width: W,
      height: H,
      padding: '72px 75px 64px',
      fontFamily: 'JetBrains Mono',
      color: C.ink,
    },
    [
      box({ fontSize: 26, color: C.redInk }, label),
      box(
        {
          maxWidth: 900,
          fontFamily: 'Instrument Serif',
          fontSize: title.length > 48 ? 76 : 104,
          lineHeight: 1.02,
          letterSpacing: -1.5,
        },
        title,
      ),
      box({ fontSize: 24, color: C.soft }, footer),
    ],
  );

  return satori(tree as unknown as Parameters<typeof satori>[0], {
    width: W,
    height: H,
    fonts: [
      { name: 'Instrument Serif', data: serif, weight: 400, style: 'normal' },
      { name: 'JetBrains Mono', data: mono, weight: 500, style: 'normal' },
    ],
  });
}

export async function renderOg(props: OgProps): Promise<Uint8Array> {
  let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${backdrop()}</svg>`;
  try {
    const text = await textLayer(props);
    svg = text.replace(/<svg[^>]*>/, (tag) => `${tag}${backdrop()}`);
  } catch (error) {
    // The build never fails because of an OG image. Worst case: the board without text.
    console.warn('[og] Text layer skipped, using the plain board.', error);
  }
  return new Uint8Array(await sharp(Buffer.from(svg)).png().toBuffer());
}
