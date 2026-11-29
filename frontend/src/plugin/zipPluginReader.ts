import { t } from '../i18n';
import { isTauri, unpackPluginZip, importPluginZipDialog } from '@/api';

export interface UnpackedPlugin {
  manifest: any;
  files: Record<string, string>;
}

/**
 * Unpacks a plugin package (.zip / .cdxpkg) from ArrayBuffer or via native file dialog.
 */
export async function unpackPluginFile(
  fileOrBuffer?: File | ArrayBuffer
): Promise<UnpackedPlugin | null> {
  if (!fileOrBuffer) {
    if (isTauri) {
      const res = await importPluginZipDialog();
      if (!res) return null;
      return {
        manifest: JSON.parse(res.manifest_json),
        files: res.files,
      };
    } else {
      throw new Error(t('zip.no_file', 'No file provided'));
    }
  }

  let buffer: ArrayBuffer;
  if (fileOrBuffer instanceof File) {
    buffer = await fileOrBuffer.arrayBuffer();
  } else {
    buffer = fileOrBuffer;
  }

  const bytes = Array.from(new Uint8Array(buffer));

  if (isTauri) {
    const res = await unpackPluginZip(bytes);
    return {
      manifest: JSON.parse(res.manifest_json),
      files: res.files,
    };
  }

  // Pure Web Fallback for ZIP files (handles standard uncompressed or deflated zip)
  try {
    const u8 = new Uint8Array(buffer);
    const textDecoder = new TextDecoder('utf-8');
    const files: Record<string, string> = {};

    let offset = 0;
    while (offset < u8.length - 4) {
      // Look for ZIP Local file header signature 0x04034b50 ("PK\x03\x04")
      if (
        u8[offset] === 0x50 &&
        u8[offset + 1] === 0x4b &&
        u8[offset + 2] === 0x03 &&
        u8[offset + 3] === 0x04
      ) {
        const view = new DataView(buffer, offset);
        const compMethod = view.getUint16(8, true);
        const compSize = view.getUint32(18, true);
        const nameLen = view.getUint16(26, true);
        const extraLen = view.getUint16(28, true);

        const nameBytes = u8.slice(offset + 30, offset + 30 + nameLen);
        const fileName = textDecoder.decode(nameBytes);
        const dataStart = offset + 30 + nameLen + extraLen;
        const rawData = u8.slice(dataStart, dataStart + compSize);

        if (compMethod === 0) {
          // Uncompressed
          files[fileName] = textDecoder.decode(rawData);
        } else if (compMethod === 8 && typeof DecompressionStream !== 'undefined') {
          // Deflate compressed via native Web Stream
          try {
            const ds = new DecompressionStream('deflate-raw');
            const stream = new Response(rawData).body?.pipeThrough(ds);
            const decompressedBuffer = await new Response(stream).arrayBuffer();
            files[fileName] = textDecoder.decode(decompressedBuffer);
          } catch {
            // ignore entry decompression error
          }
        }

        offset = dataStart + compSize;
      } else {
        offset++;
      }
    }

    let manifestStr = files['plugin.json'] || files['manifest.json'];
    if (!manifestStr) {
      for (const [k, v] of Object.entries(files)) {
        const norm = k.replace(/\\/g, '/');
        if (!norm.startsWith('__MACOSX/') && (norm.endsWith('/plugin.json') || norm.endsWith('/manifest.json'))) {
          manifestStr = v;
          break;
        }
      }
    }
    if (!manifestStr) {
      throw new Error(t('zip.no_manifest', 'plugin.json not found in zip archive'));
    }

    return {
      manifest: JSON.parse(manifestStr),
      files,
    };
  } catch (err: any) {
    throw new Error(t('zip.failed_parse', 'Failed to parse zip plugin: {err}', { err: err.message || err }));
  }
}
