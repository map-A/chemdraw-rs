/**
 * Codex-style Universal ACI Tools (Meta-Tools)
 * Instead of hardcoding endless specific tools, we expose:
 * 1. `eval_chem_script`: Runs JavaScript using the `chem` SDK in a safe transaction sandbox
 * 2. `dispatch_host_command`: Triggers native ChemDraw-RS commands (cleanup, export, etc.)
 */
export const COPILOT_TOOLS = [
  {
    type: 'function',
    function: {
      name: 'eval_chem_script',
      description: '在当前 ChemDraw-RS 画布环境中执行一段操作化学分子 AST 的 JavaScript 脚本。脚本可直接访问注入的 `chem` 全局 SDK 对象（包含 `chem.doc`, `chem.getSelectedAtoms()`, `chem.updateAtom()`, `chem.math.rotatePoint()`, `chem.insertMolecule()`, `chem.commands.cleanUp2D()` 等完整能力）。脚本必须以 `return "描述信息";` 返回操作结果。',
      parameters: {
        type: 'object',
        properties: {
          script: {
            type: 'string',
            description: '待执行的 JavaScript 源码字符串。例如旋转选区、缩放、平移、替换元素或基于 SMILES 置入分子。必须严格遵循 ChemSDK 规范。',
          },
          intent: {
            type: 'string',
            description: '该脚本的操作目的与化学意图摘要。例如："将选中的苯环顺时针旋转50度"。',
          },
        },
        required: ['script', 'intent'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'dispatch_host_command',
      description: '直接触发 ChemDraw-RS 宿主系统级原生命令 (例如 2D 美化结构、撤销、重做、导出等)。',
      parameters: {
        type: 'object',
        properties: {
          command_id: {
            type: 'string',
            description: '宿主命令 ID，例如 "struct.cleanup", "edit.undo", "edit.redo", "file.export_png", "view.zoom_fit"',
          },
          args: {
            type: 'object',
            description: '可选的命令附加参数',
          },
        },
        required: ['command_id'],
      },
    },
  },
];

/**
 * Converts OpenAI function schema to Anthropic Claude Tools format:
 * { name, description, input_schema }
 */
export function getClaudeTools() {
  return COPILOT_TOOLS.map(t => ({
    name: t.function.name,
    description: t.function.description,
    input_schema: t.function.parameters,
  }));
}
