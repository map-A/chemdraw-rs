/**
 * Standalone Python Runner (via Pyodide WebAssembly)
 * Loads Pyodide asynchronously on demand so it does not block the application startup.
 */

let pyodideInstance: any = null;
let pyodideLoadingPromise: Promise<any> | null = null;

const PYODIDE_CDN = 'https://cdn.jsdelivr.net/pyodide/v0.26.2/full/pyodide.js';

export async function getPyodide(onProgress?: (msg: string) => void): Promise<any> {
  if (pyodideInstance) {
    return pyodideInstance;
  }

  if (pyodideLoadingPromise) {
    return pyodideLoadingPromise;
  }

  pyodideLoadingPromise = (async () => {
    onProgress?.('正在从 CDN 载入 Python (Pyodide Wasm) 运行环境...');

    // Load pyodide script if not present
    if (typeof (window as any).loadPyodide !== 'function') {
      await new Promise<void>((resolve, reject) => {
        const script = document.createElement('script');
        script.src = PYODIDE_CDN;
        script.onload = () => resolve();
        script.onerror = () => reject(new Error('无法从网络加载 Pyodide Wasm 核心，请检查网络连接'));
        document.head.appendChild(script);
      });
    }

    onProgress?.('正在初始化 Python 3.12 虚拟解释器内核...');
    const loadPyodideFn = (window as any).loadPyodide;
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
