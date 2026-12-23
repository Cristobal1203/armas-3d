// Comprime un GLB sin cambiar su aspecto: geometría con meshopt y texturas en WebP de alta calidad.
import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS, EXTMeshoptCompression } from '@gltf-transform/extensions'; import { reorder, textureCompress } from '@gltf-transform/functions';
import { MeshoptEncoder, MeshoptDecoder } from 'meshoptimizer'; import sharp from 'sharp'; import { stat } from 'node:fs/promises';
export async function comprimir(f) {
  await Promise.all([MeshoptEncoder.ready, MeshoptDecoder.ready]); const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder }), antes = (await stat(f)).size, d = await io.read(f);
  await d.transform(reorder({ encoder: MeshoptEncoder }), textureCompress({ encoder: sharp, targetFormat: 'webp', quality: 90 }));
  d.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.QUANTIZE }); await io.write(f, d); console.log(f, (antes / 1e6).toFixed(1), '→', ((await stat(f)).size / 1e6).toFixed(1), 'MB');
}
