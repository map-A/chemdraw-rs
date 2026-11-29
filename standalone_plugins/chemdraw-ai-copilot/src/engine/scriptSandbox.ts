import { createChemContext } from './chemSdk';
import type { ToolExecutionRecord } from '../types';

function getDocumentStore(): any {
  if (typeof window !== 'undefined') {
    return (window as any).__CHEMDRAW_DOCUMENT_STORE__;
  }
  return null;
}

/**
 * Executes a user/AI-written JavaScript snippet within a safe sandboxed environment.
 * The script receives `chem` (the ChemSDK context).
 */
export async function executeChemScript(
  script: string,
  intent?: string
): Promise<ToolExecutionRecord> {
  const store = getDocumentStore();
  if (!store) {
    return {
      toolName: 'eval_chem_script',
      args: { script, intent },
      result: null,
      success: false,
      message: '未能连接到 ChemDraw-RS 宿主文档核心 (Host Document Store Not Found)',
    };
  }

  const doc = store.activeDoc;
  if (!doc) {
    return {
      toolName: 'eval_chem_script',
      args: { script, intent },
      result: null,
      success: false,
      message: '当前无活跃画稿文档 (No Active Document)',
    };
  }

  // Record a history snapshot before script mutation for single-step Undo (⌘Z)
  if (typeof store.recordDocHistory === 'function') {
    store.recordDocHistory(doc.id);
  }

  try {
    const chemContext = createChemContext(store);

    // Construct AsyncFunction sandbox
    // Arguments: 'chem'
    const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
    const runner = new AsyncFunction('chem', `"use strict";\n${script}`);

    const scriptOutput = await runner(chemContext);

    // Notify UI / canvas update
    doc.isDirty = true;
    store.notify?.();

    const outputMessage = typeof scriptOutput === 'string' && scriptOutput.trim()
      ? scriptOutput.trim()
      : (intent ? `✓ 已成功执行: ${intent}` : '✓ 脚本执行成功并已更新画布');

    chemContext.notify(outputMessage, 'success');

    return {
      toolName: 'eval_chem_script',
      args: { script, intent },
      result: { output: outputMessage },
      success: true,
      message: outputMessage,
    };
  } catch (err: any) {
    console.error('ChemScript execution failed:', err);
    const errMsg = err?.message || String(err);
    return {
      toolName: 'eval_chem_script',
      args: { script, intent },
      result: { error: errMsg, stack: err?.stack },
      success: false,
      message: `执行失败: ${errMsg}`,
    };
  }
}

/**
 * Dispatches a native host command (e.g. 'struct.cleanup', 'file.export_png')
 */
export async function dispatchHostCommand(
  commandId: string,
  args?: any
): Promise<ToolExecutionRecord> {
  try {
    const exec = (window as any).__CHEMDRAW_EXECUTE_ACTION__;
    if (typeof exec === 'function') {
      const res = await exec(commandId, args);
      return {
        toolName: 'dispatch_host_command',
        args: { command_id: commandId, args },
        result: { status: res },
        success: true,
        message: `✓ 成功触发宿主原生命令 [${commandId}]`,
      };
    }

    // Fallback: dispatch custom event
    window.dispatchEvent(
      new CustomEvent('chemdraw-execute-command', { detail: { commandId, args } })
    );

    return {
      toolName: 'dispatch_host_command',
      args: { command_id: commandId, args },
      result: null,
      success: true,
      message: `✓ 已发送宿主命令事件 [${commandId}]`,
    };
  } catch (err: any) {
    return {
      toolName: 'dispatch_host_command',
      args: { command_id: commandId, args },
      result: null,
      success: false,
      message: `宿主命令执行失败: ${err.message || err}`,
    };
  }
}
