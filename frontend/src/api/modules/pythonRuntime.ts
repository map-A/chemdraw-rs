import { invoke } from '@tauri-apps/api/core';
import { isTauri } from './common';
import type { Molecule } from '../../types/chem';

export interface PythonRuntimeInfo {
  is_embedded: boolean;
  python_path: string;
  python_version: string;
  uv_path?: string;
  chemdraw_sdk_version?: string;
  ipykernel_available: boolean;
  packages: string[];
}

export interface PythonExecResult {
  success: boolean;
  stdout: string;
  stderr: string;
  exit_code: number;
  duration_ms: number;
}

export interface CanvasAction {
  action: 'paste_smiles' | 'stamp_ring' | 'stamp_molecule' | 'stamp_template' | 'clear' | 'apply_structure';
  smiles?: string;
  kind?: string;
  tool_id?: string;
  template_id?: string;
  name?: string;
  cdxml?: string;
  is_figure?: boolean;
  pos?: [number, number];
  angle?: number;
  target?: import('./documentSession').StructureTargetDto;
  rotation?: number;
  scale?: number;
  molecule?: Molecule;
  center?: [number, number];
  bond_length?: number;
}

/**
 * Dispatches a canvas action triggered from Python SDK execution onto active ChemDraw layout.
 * Dynamically resolves canvas stamp APIs at runtime to prevent static ESM circular dependencies.
 */
export async function executeCanvasAction(act: CanvasAction): Promise<void> {
  if (typeof window === 'undefined') return;

  try {
    const { documentStore } = await import('@/store/documentStore');
    let doc = documentStore.activeDoc;
    if (!doc) {
      const { workbenchLayoutStore } = await import('@/store/workbenchLayoutStore');
      const newId = documentStore.createNewDocument();
      workbenchLayoutStore.openDocument(newId);
      doc = documentStore.activeDoc;
    }

    if (act.action === 'stamp_template') {
      await documentStore.stampTemplateItem(
        {
          id: act.template_id,
          name: act.name || act.template_id,
          cdxml: act.cdxml,
          isFigure: act.is_figure,
          molecule: act.molecule || { atoms: [], bonds: [] },
        },
        act.pos || act.center,
        act.angle ?? act.rotation ?? 0,
        act.scale ?? 1.0
      );
    } else if (act.action === 'stamp_molecule' && act.molecule) {
      await documentStore.stampMolecule(act.molecule, act.center);
    } else if (act.action === 'stamp_ring') {
      const ringKind = act.kind || 'benzene';
      const safeZoom = doc && Number.isFinite(doc.zoom) ? Math.max(0.1, doc.zoom) : 1.0;
      const cx = doc ? (500 - doc.pan[0]) / safeZoom : 400;
      const cy = doc ? (350 - doc.pan[1]) / safeZoom : 300;
      const pos: [number, number] = act.center || [cx, cy];
      const ok = await documentStore.applyRingTool(ringKind, { type: 'BlankSpace', id: pos });
      if (!ok && act.molecule) {
        await documentStore.stampMolecule(act.molecule, pos);
      } else if (!ok && act.smiles) {
        await documentStore.pasteSmiles(act.smiles, pos);
      }
    } else if (act.action === 'paste_smiles' && act.smiles) {
      if (act.molecule && act.molecule.atoms && act.molecule.atoms.length > 0) {
        await documentStore.stampMolecule(act.molecule, act.center);
      } else {
        await documentStore.pasteSmiles(act.smiles, act.center);
      }
    } else if (act.action === 'apply_structure' && act.tool_id) {
      const target: import('./documentSession').StructureTargetDto =
        act.target || { type: 'BlankSpace', id: act.center || [400, 300] };
      await documentStore.applyStructureTool(act.tool_id, target, act.rotation, act.scale);
    } else if (act.action === 'clear') {
      await documentStore.clearCurrentCanvas();
    }
  } catch (err: unknown) {
    console.warn('[Python Canvas Bridge] Failed to execute canvas action:', err);
  }
}

/**
 * Filter canvas IPC command lines from stdout and execute them against the active canvas.
 */
export async function interceptCanvasActions(rawStdout: string): Promise<string> {
  if (!rawStdout.includes('__CHEMDRAW_CANVAS_ACTION__:')) {
    return rawStdout;
  }

  const lines = rawStdout.split('\n');
  const visibleLines: string[] = [];

  for (const line of lines) {
    if (line.startsWith('__CHEMDRAW_CANVAS_ACTION__:')) {
      const jsonStr = line.slice('__CHEMDRAW_CANVAS_ACTION__:'.length).trim();
      try {
        const action = JSON.parse(jsonStr) as CanvasAction;
        await executeCanvasAction(action);
        if (action.action === 'stamp_molecule') {
          visibleLines.push('🎨 [Canvas Layout] Inserted molecule structure onto active canvas.');
        } else if (action.action === 'stamp_ring') {
          visibleLines.push(`🎨 [Canvas Layout] Stamped ${action.kind || 'ring'} onto active canvas.`);
        } else if (action.action === 'paste_smiles' && action.smiles) {
          visibleLines.push(`🎨 [Canvas Layout] Inserted structure (${action.smiles}) onto canvas.`);
        } else if (action.action === 'apply_structure' && action.tool_id) {
          visibleLines.push(`🎨 [Canvas Layout] Applied structure '${action.tool_id}' onto active canvas.`);
        } else if (action.action === 'clear') {
          visibleLines.push('🎨 [Canvas Layout] Cleared active canvas.');
        }
      } catch {
        // ignore malformed action
      }
    } else {
      visibleLines.push(line);
    }
  }

  return visibleLines.join('\n');
}

/**
 * Query information about the embedded Python runtime configured by uv.
 */
export async function pyGetRuntimeInfo(): Promise<PythonRuntimeInfo> {
  if (!isTauri) {
    return {
      is_embedded: true,
      python_path: 'mock/embedded_python/bin/python',
      python_version: 'Python 3.11.14 (Mock Web Mode)',
      uv_path: 'mock/bin/uv',
      chemdraw_sdk_version: '0.1.0',
      ipykernel_available: true,
      packages: ['chemdraw==0.1.0', 'ipykernel==7.4.0', 'rdkit==2026.09.2', 'numpy==2.4.6'],
    };
  }

  return await invoke<PythonRuntimeInfo>('py_get_runtime_info');
}

/**
 * Execute standalone Python code using the embedded Python environment.
 */
export async function pyExecCode(code: string): Promise<PythonExecResult> {
  if (!isTauri) {
    return {
      success: true,
      stdout: `[Mock Execution] Ran code in web environment:\n${code}\nResult: OK`,
      stderr: '',
      exit_code: 0,
      duration_ms: 12,
    };
  }

  const res = await invoke<PythonExecResult>('py_exec_code', { code });
  const processedStdout = await interceptCanvasActions(res.stdout);
  return {
    ...res,
    stdout: processedStdout,
  };
}

/**
 * Execute an interactive Jupyter notebook cell preserving session variables and imports.
 */
export async function pyExecCell(sessionId: string, code: string): Promise<PythonExecResult> {
  if (!isTauri) {
    return {
      success: true,
      stdout: `[Mock Jupyter Cell - Session: ${sessionId}]\nExecuted cell successfully.\n>>> Output: OK`,
      stderr: '',
      exit_code: 0,
      duration_ms: 24,
    };
  }

  const res = await invoke<PythonExecResult>('py_exec_cell', { sessionId, code });
  const processedStdout = await interceptCanvasActions(res.stdout);
  return {
    ...res,
    stdout: processedStdout,
  };
}

/**
 * Reset the interactive session state in the embedded Python runtime.
 */
export async function pyResetSession(sessionId: string): Promise<void> {
  if (!isTauri) {
    return;
  }

  await invoke<void>('py_reset_session', { sessionId });
}
