import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { KNIGHT_PATH } from '../lib/knight';

// A red knight on an ivory square, rasterised at build time.
export const GET: APIRoute = async () => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 100 100"><rect width="100" height="100" fill="#F5F1E8"/><path transform="translate(7 5) scale(.88)" fill="#EF0107" fill-rule="evenodd" d="${KNIGHT_PATH}"/></svg>`;
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
