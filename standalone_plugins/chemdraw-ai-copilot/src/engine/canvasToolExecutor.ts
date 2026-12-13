import type { ToolExecutionRecord } from '../types';
import { executeChemScript, dispatchHostCommand } from './scriptSandbox';

/**
 * Universal tool router: handles `eval_chem_script`, `dispatch_host_command`,
 * and bridges any direct legacy operations.
 */
export async function executeCanvasTool(
  name: string,
  args: Record<string, unknown>
): Promise<ToolExecutionRecord> {
  if (name === 'eval_chem_script') {
    const script = String(args.script || '').trim();
    const intent = args.intent ? String(args.intent) : undefined;
    if (!script) {
      return {
        toolName: name,
        args,
        result: null,
        success: false,
        message: '脚本内容不能为空 (Empty Script)',
      };
    }
    return await executeChemScript(script, intent);
  }

  if (name === 'dispatch_host_command') {
    const commandId = String(args.command_id || '').trim();
    const cmdArgs =
      args.args && typeof args.args === 'object' ? (args.args as Record<string, unknown>) : undefined;
    return await dispatchHostCommand(commandId, cmdArgs);
  }

  // Graceful fallback for direct legacy commands: convert into script execution
  if (name === 'rotate_selection') {
    const angle = Number(args.angle_degrees) || 0;
    const script = `
const atoms = chem.getSelectedAtoms();
if (atoms.length === 0) throw new Error("画布上未找到可操作的原子。");
const center = chem.math.centroid(atoms);
for (const a of atoms) {
  const newPos = chem.math.rotatePoint(a.pos, center, ${angle});
  chem.updateAtom(a.id, { pos: newPos });
}
return "已将选中的 " + atoms.length + " 个原子绕质心顺时针旋转 ${angle}°";
`;
    return await executeChemScript(script, `顺时针旋转选区 ${angle}°`);
  }

  if (name === 'clean_structure') {
    return await dispatchHostCommand('struct.cleanup');
  }

  if (name === 'insert_molecule') {
    const smiles = String(args.smiles || '').trim();
    const label = String(args.name || 'AI 置入分子');
    const script = `await chem.insertMolecule(${JSON.stringify(smiles)}, undefined, ${JSON.stringify(label)}); return "已在画布置入分子: ${label}";`;
    return await executeChemScript(script, `置入分子 ${label}`);
  }

  if (name === 'undo_action') {
    return await dispatchHostCommand('edit.undo');
  }

  if (name === 'redo_action') {
    return await dispatchHostCommand('edit.redo');
  }

  return {
    toolName: name,
    args,
    result: null,
    success: false,
    message: `未知工具指令: ${name}`,
  };
}
