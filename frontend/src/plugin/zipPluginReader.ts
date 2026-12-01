import { t } from '../i18n';
import { isTauri, unpackPluginZip, importPluginZipDialog } from '@/api';
import type { ChemdrawPluginManifest } from './pluginTypes';

export interface UnpackedPlugin {
  manifest: ChemdrawPluginManifest;
  files: Record<string, string>;
}

/**
 * Unpacks a plugin package (.zip / .cdxpkg) via native Rust backend.
 */
export async function unpackPluginFile(
  fileOrBuffer?: File | ArrayBuffer
): Promise<UnpackedPlugin | null> {
  if (!isTauri) {
    throw new Error(t('zip.desktop_required', 'Plugin archive unpacking requires desktop runtime'));
  }

  if (!fileOrBuffer) {
    const res = await importPluginZipDialog();
    if (!res) return null;
    return {
      manifest: JSON.parse(res.manifest_json) as ChemdrawPluginManifest,
      files: res.files,
    };
  }

  const buffer = fileOrBuffer instanceof File ? await fileOrBuffer.arrayBuffer() : fileOrBuffer;
  const bytes = Array.from(new Uint8Array(buffer));
  const res = await unpackPluginZip(bytes);
  return {
    manifest: JSON.parse(res.manifest_json) as ChemdrawPluginManifest,
    files: res.files,
  };
}
