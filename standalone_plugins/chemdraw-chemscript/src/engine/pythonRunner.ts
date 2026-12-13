/**
 * Standalone Python Runner (via Pyodide WebAssembly)
 * Loads Pyodide asynchronously on demand so it does not block the application startup.
 */

export interface PyodideRuntime {
  registerJsModule: (name: string, module: Record<string, unknown>) => void;
  setStdout: (opts: { batched: (text: string) => void }) => void;
  setStderr: (opts: { batched: (text: string) => void }) => void;
  runPythonAsync: (code: string) => Promise<unknown>;
}

interface PyodideWindow extends Window {
  loadPyodide?: (opts: { indexURL: string }) => Promise<PyodideRuntime>;
}

let pyodideInstance: PyodideRuntime | null = null;
let pyodideLoadingPromise: Promise<PyodideRuntime> | null = null;

const PYODIDE_CDN = 'https://cdn.jsdelivr.net/pyodide/v0.26.2/full/pyodide.js';

export async function getPyodide(onProgress?: (msg: string) => void): Promise<PyodideRuntime> {
  if (pyodideInstance) {
    return pyodideInstance;
  }

  if (pyodideLoadingPromise) {
    return pyodideLoadingPromise;
  }

  pyodideLoadingPromise = (async () => {
    onProgress?.('正在从 CDN 载入 Python (Pyodide Wasm) 运行环境...');

    const pyWin = window as PyodideWindow;
    // Load pyodide script if not present
    if (typeof pyWin.loadPyodide !== 'function') {
      await new Promise<void>((resolve, reject) => {
        const script = document.createElement('script');
        script.src = PYODIDE_CDN;
        script.onload = () => resolve();
        script.onerror = () => reject(new Error('无法从网络加载 Pyodide Wasm 核心，请检查网络连接'));
        document.head.appendChild(script);
      });
    }

    onProgress?.('正在初始化 Python 3.12 虚拟解释器内核...');
    const loadPyodideFn = pyWin.loadPyodide;
    if (typeof loadPyodideFn !== 'function') {
      throw new Error('Pyodide loader unavailable');
    }
    const pyodide = await loadPyodideFn({
      indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.2/full/',
    });

    onProgress?.('Python 运行环境就绪！');
    pyodideInstance = pyodide;
    return pyodide;
  })();

  return pyodideLoadingPromise;
}

export function isPyodideLoaded(): boolean {
  return pyodideInstance !== null;
}
