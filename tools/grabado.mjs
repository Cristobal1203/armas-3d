// Relieve de las marcas: a partir del atlas de rótulos calcula una textura en la que los bordes de cada letra se inclinan hacia dentro, como un grabado.
import sharp from 'sharp';
export async function hundir(png) {
  const { width: W, height: H } = await sharp(png).metadata(), a = await sharp(png).extractChannel(3).blur(1.5).raw().toBuffer(), b = Buffer.alloc(W * H * 3), v = (x, y) => a[Math.max(0, Math.min(H - 1, y)) * W + Math.max(0, Math.min(W - 1, x))] / 255;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const u = (v(x + 1, y) - v(x - 1, y)) * 5, w = (v(x, y - 1) - v(x, y + 1)) * 5, l = Math.hypot(u, w, 1), i = (y * W + x) * 3; b[i] = 127.5 + (127.5 * u) / l; b[i + 1] = 127.5 + (127.5 * w) / l; b[i + 2] = 127.5 + 127.5 / l; }
  return sharp(b, { raw: { width: W, height: H, channels: 3 } }).png().toBuffer();
}
