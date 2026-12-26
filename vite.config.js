import { defineConfig } from 'vite';
import { cp, readdir, rm } from 'node:fs/promises';
import { join } from 'node:path';
const ARMAS = ['19x', 'kuna', 'scorpion', 'fiveseven', 'm82', 'pitviper', 'glock18', 'glock17g6', 'glock19g6', 'glock17g5', 'glock22', 'glock20', 'tti34', 'ppsh41', 'kimber', 'luger', 'staccato', 'fnx45', 'p211', 'm4a1', 'scar', 'beretta93r', 'colt1911', 'deagle', 'mp40', 'ppk', 'ak47', 'draco', 'tx22', 'mc9', 'shadow2'];
/** Los modelos viven en la carpeta de cada arma: al compilar se copian junto a la web, con la misma dirección. Para la web pública van comprimidos. */
const recursos = (web) => {
  let salida;
  return { name: 'recursos-de-armas', apply: 'build', configResolved: (c) => { salida = c.build.outDir; }, closeBundle: async () => {
    for (const a of ARMAS) await cp(`${a}/recursos`, join(salida, a, 'recursos'), { recursive: true });
    if (!web) return;
    // Las texturas sueltas solo sirven para generar los modelos, que ya las llevan dentro; la mesa sí usa las suyas (tapete y aluminio)
    await rm(join(salida, '19x/recursos/texturas'), { recursive: true }); const t = join(salida, 'recursos/texturas'); for (const f of await readdir(t)) if (!/^(tapete|aluminio)/.test(f)) await rm(join(t, f));
    const { comprimir } = await import('./tools/comprimir.mjs'); for (const a of ARMAS) for (const f of await readdir(join(salida, a, 'recursos'))) if (f.endsWith('.glb') && !['escenario.glb', 'campo.glb'].includes(f)) await comprimir(join(salida, a, 'recursos', f));
  } };
};
/** En la web pública el navegador solo acepta contenido de la propia página: nada de scripts ni conexiones de fuera. */
const CSP = "default-src 'none'; script-src 'self' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; media-src 'self' blob:; connect-src 'self' data: blob:; worker-src 'self' blob:; base-uri 'none'; form-action 'none'";
const seguridad = { name: 'seguridad', apply: 'build', transformIndexHtml: () => [{ tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: CSP }, injectTo: 'head-prepend' }, { tag: 'meta', attrs: { name: 'referrer', content: 'no-referrer' }, injectTo: 'head-prepend' }] };
export default defineConfig(({ mode }) => ({ base: './', plugins: [recursos(mode === 'web'), mode === 'web' && seguridad], build: { target: 'es2022', chunkSizeWarningLimit: 4000 } }));
