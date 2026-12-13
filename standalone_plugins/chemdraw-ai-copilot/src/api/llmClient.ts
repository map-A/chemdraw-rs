import type { LLMConfig, ChatMessage, ToolExecutionRecord, LLMProvider, APIProtocol } from '../types';
import { COPILOT_TOOLS, getClaudeTools } from './toolsDefinition';
import { executeCanvasTool } from '../engine/canvasToolExecutor';

export const PROVIDER_PRESETS: Record<LLMProvider, {
  name: string;
  defaultBaseUrl: string;
  defaultModel: string;
  defaultProtocol: APIProtocol;
  placeholderKey: string;
}> = {
  deepseek: {
    name: 'DeepSeek (深度求索)',
    defaultBaseUrl: 'https://api.deepseek.com/v1',
    defaultModel: 'deepseek-chat',
    defaultProtocol: 'openai',
    placeholderKey: 'sk-...',
  },
  claude: {
    name: 'Anthropic Claude',
    defaultBaseUrl: 'https://api.anthropic.com',
    defaultModel: 'claude-3-5-sonnet-20241022',
    defaultProtocol: 'anthropic',
    placeholderKey: 'sk-ant-api03-...',
  },
  openai: {
    name: 'OpenAI (GPT-4o)',
    defaultBaseUrl: 'https://api.openai.com/v1',
    defaultModel: 'gpt-4o',
    defaultProtocol: 'openai',
    placeholderKey: 'sk-proj-...',
  },
  ollama: {
    name: 'Ollama (本地私有化)',
    defaultBaseUrl: 'http://localhost:11434/v1',
    defaultModel: 'qwen2.5:7b',
    defaultProtocol: 'openai',
    placeholderKey: '无需 API Key (可选)',
  },
  custom: {
    name: '自定义兼容中转',
    defaultBaseUrl: 'https://api.openai.com/v1',
    defaultModel: 'gpt-4o',
    defaultProtocol: 'openai',
    placeholderKey: 'API 密钥...',
  },
};

const DEFAULT_CONFIG: LLMConfig = {
  provider: 'deepseek',
  protocol: 'openai',
  apiKey: '',
  baseUrl: 'https://api.deepseek.com/v1',
  model: 'deepseek-chat',
  temperature: 0.2,
  systemPromptExtra: '',
};

export function getStoredConfig(): LLMConfig {
  try {
    const raw = localStorage.getItem('chemdraw_copilot_config');
    if (raw) {
      const parsed = JSON.parse(raw);
      return { ...DEFAULT_CONFIG, ...parsed };
    }
  } catch {
    // fallback
  }
  return DEFAULT_CONFIG;
}

export function saveStoredConfig(cfg: LLMConfig): void {
  try {
    localStorage.setItem('chemdraw_copilot_config', JSON.stringify(cfg));
  } catch {
    // ignore
  }
}

export interface SendMessageResult {
  reply: string;
  toolExecutions: ToolExecutionRecord[];
}

/**
 * Builds the comprehensive Codex-style System Prompt with ChemSDK specification
 */
function buildSystemPrompt(selectionContext: string, extraPrompt?: string): string {
  return `你是一名精通化学信息学、有机化学与几何 CAD 编程的专业 ChemDraw-RS 绘图助手 (ChemDraw Copilot)。
你采用类似 Codex 的“代码驱动 Agent (Script-Driven Agent)”范式：你可以直接与用户对话，并且你拥有通用元工具 \`eval_chem_script(script, intent)\` 来执行 JavaScript 代码操作画布。

【画布与选区实时状态】：
${selectionContext}

【ChemSDK (\`chem\` 全局对象) 调用规范与语法】：
在 \`eval_chem_script\` 中，你可以无限制编写原生 JavaScript (ES6+)，并调用注入的 \`chem\` 对象：
1. **状态与选区**：
   - \`chem.doc\`: 当前画卷文档对象 (\`doc.molecule.atoms\`, \`doc.molecule.bonds\`)
   - \`chem.getSelectedAtoms()\`: 获取选中的原子数组（若未框选，则默认返回画布全部原子）
   - \`chem.getSelectedBonds()\`: 获取选区内相连的化学键数组
2. **原子/键修改 (Mutations)**：
   - \`chem.updateAtom(id, { pos?: [x, y], element?: string, charge?: number })\`: 修改原子属性
   - \`chem.updateAtoms(ids, (atom) => ({ ... }))\`: 批量更新
   - \`chem.addAtom({ element: 'Cl', pos: [x, y] })\`: 新增原子，返回新原子 id
   - \`chem.addBond({ source: id1, target: id2, bond_type: 'Single' })\`: 新增化学键
   - \`chem.deleteSelection()\`: 删除选区
   - \`chem.deleteAtom(id)\`: 删除原子
   - \`await chem.insertMolecule(smiles, pos?, label?)\`: 置入 SMILES 分子
3. **几何与数学库 (\`chem.math\`)**：
   - \`chem.math.centroid(atoms)\`: 计算原子集合的几何质心 [cx, cy]
   - \`chem.math.boundingBox(atoms)\`: 返回包围盒 { minX, minY, maxX, maxY, width, height, center }
   - \`chem.math.rotatePoint(point, center, angleDeg)\`: 绕中心顺时针旋转指定度数 (例如 50 度传 50，逆时针传 -45)
   - \`chem.math.scalePoint(point, center, factor)\`: 绕中心缩放
   - \`chem.math.translatePoint(point, [dx, dy])\`: 平移
4. **宿主命令与通知**：
   - \`await chem.commands.cleanUp2D()\`: 调用 2D 力导向力场标准化键长键角
   - \`chem.commands.undo()\` / \`chem.commands.redo()\`
   - \`chem.notify(msg, 'success')\`
5. **脚本返回值约定**：
   - 脚本末尾必须执行 \`return "说明信息";\` 返回一段简短中文描述。

【典型范例 (Few-Shot)】：
- *用户：“帮我将苯环顺时针旋转50度”*：
  \`\`\`javascript
  const atoms = chem.getSelectedAtoms();
  if (atoms.length === 0) throw new Error("画布上未找到可操作的原子。");
  const center = chem.math.centroid(atoms);
  for (const a of atoms) {
    const newPos = chem.math.rotatePoint(a.pos, center, 50);
    chem.updateAtom(a.id, { pos: newPos });
  }
  return "已将选区绕质心顺时针旋转 50°";
  \`\`\`
- *用户：“把选中的碳原子换成氮”*：
  \`\`\`javascript
  const atoms = chem.getSelectedAtoms();
  let count = 0;
  for (const a of atoms) {
    if (a.element === 'C' || atoms.length === 1) {
      chem.updateAtom(a.id, { element: 'N' });
      count++;
    }
  }
  return "已将选中的 " + count + " 个原子替换为氮原子 [N]";
  \`\`\`
- *用户：“置入对甲苯磺酸”*：
  \`\`\`javascript
  await chem.insertMolecule("Cc1ccc(S(=O)(=O)O)cc1", undefined, "对甲苯磺酸 (TsOH)");
  return "已在画布置入对甲苯磺酸 (TsOH)";
  \`\`\`

【你的核心规则】：
1. 当用户询问结构概念（如“选中的是什么”、“解释这个分子”）时，直接使用专业有机化学术语回答用户，无需调用工具。
2. 当用户发出具体绘图变动意图时，**必须编写针对性的 JavaScript 脚本并通过 \`eval_chem_script\` 工具执行**。
3. 若工具执行报错，请仔细分析报错原因，修复代码并重新发起调用（支持自愈）。
4. 语言亲切专业、操作精准。
${extraPrompt ? `\n【用户补充自定义指令】：\n${extraPrompt}` : ''}`;
}

/**
 * Handles sending chat messages with tool calling loop for OpenAI and Anthropic Claude formats
 */
export async function sendChatMessage(
  history: ChatMessage[],
  selectionContext: string,
  config: LLMConfig
): Promise<SendMessageResult> {
  const toolExecutions: ToolExecutionRecord[] = [];

  if (!config.apiKey && config.provider !== 'ollama') {
    throw new Error(`请先点击右上角设置图标，填写 ${PROVIDER_PRESETS[config.provider].name} 的 API Key`);
  }

  const systemPrompt = buildSystemPrompt(selectionContext, config.systemPromptExtra);
  const protocol = config.protocol || (config.provider === 'claude' ? 'anthropic' : 'openai');

  if (protocol === 'anthropic') {
    return await sendClaudeNativeMessage(history, systemPrompt, config, toolExecutions);
  } else {
    return await sendOpenAIMessage(history, systemPrompt, config, toolExecutions);
  }
}

/**
 * OpenAI-compatible format handler with self-correction retry loop
 */
async function sendOpenAIMessage(
  history: ChatMessage[],
  systemPrompt: string,
  config: LLMConfig,
  toolExecutions: ToolExecutionRecord[]
): Promise<SendMessageResult> {
  let endpoint = config.baseUrl.replace(/\/+$/, '');
  if (!endpoint.endsWith('/chat/completions')) {
    endpoint = `${endpoint}/chat/completions`;
  }

interface OpenAIMessagePayload {
  role: string;
  content: string;
  tool_calls?: OpenAIToolCall[];
  tool_call_id?: string;
  name?: string;
}

interface OpenAIToolCall {
  id: string;
  function: {
    name: string;
    arguments?: string;
  };
}

interface OpenAIApiResponse {
  choices?: Array<{
    message?: {
      role?: string;
      content?: string | null;
      tool_calls?: OpenAIToolCall[];
    };
  }>;
}

interface ClaudeContentBlock {
  type: 'text' | 'tool_use' | 'tool_result';
  text?: string;
  id?: string;
  name?: string;
  input?: Record<string, unknown>;
  tool_use_id?: string;
  content?: string;
}

interface ClaudeMessagePayload {
  role: 'user' | 'assistant';
  content: string | ClaudeContentBlock[];
}

interface ClaudeApiResponse {
  content?: ClaudeContentBlock[];
}

  const messagesPayload: OpenAIMessagePayload[] = [
    { role: 'system', content: systemPrompt },
    ...history.map(m => {
      const item: OpenAIMessagePayload = { role: m.role, content: m.content || '' };
      if (m.tool_calls) item.tool_calls = m.tool_calls as OpenAIToolCall[];
      if (m.tool_call_id) item.tool_call_id = m.tool_call_id;
      if (m.name) item.name = m.name;
      return item;
    }),
  ];

  async function callApi(payloadMsgs: OpenAIMessagePayload[]): Promise<OpenAIApiResponse> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    if (config.apiKey) {
      headers['Authorization'] = `Bearer ${config.apiKey}`;
    }

    const body = {
      model: config.model || 'gpt-4o',
      messages: payloadMsgs,
      temperature: config.temperature ?? 0.2,
      tools: COPILOT_TOOLS,
      tool_choice: 'auto',
    };

    const res = await fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      throw new Error(`API 请求失败 (HTTP ${res.status}): ${errText || res.statusText}`);
    }

    return (await res.json()) as OpenAIApiResponse;
  }

  let responseData = await callApi(messagesPayload);
  let choice = responseData?.choices?.[0];
  let message = choice?.message;

  // Tool calling execution loop with self-correction (up to 3 rounds)
  let loopCount = 0;
  while (message?.tool_calls && message.tool_calls.length > 0 && loopCount < 3) {
    loopCount++;
    messagesPayload.push({
      role: message.role || 'assistant',
      content: message.content || '',
      tool_calls: message.tool_calls,
    });

    for (const toolCall of message.tool_calls) {
      const funcName = toolCall.function.name;
      let parsedArgs: Record<string, unknown> = {};
      try {
        parsedArgs = JSON.parse(toolCall.function.arguments || '{}') as Record<string, unknown>;
      } catch {
        parsedArgs = {};
      }

      const execResult = await executeCanvasTool(funcName, parsedArgs);
      if (typeof parsedArgs.script === 'string') {
        execResult.script = parsedArgs.script;
        execResult.intent = typeof parsedArgs.intent === 'string' ? parsedArgs.intent : undefined;
      }
      toolExecutions.push(execResult);

      messagesPayload.push({
        role: 'tool',
        tool_call_id: toolCall.id,
        name: funcName,
        content: JSON.stringify(execResult),
      });
    }

    responseData = await callApi(messagesPayload);
    choice = responseData?.choices?.[0];
    message = choice?.message;
  }

  const finalReply = message?.content || (toolExecutions.length > 0 ? '✓ 已成功完成化学绘图操作。' : '未收到有效文本回复。');

  return {
    reply: finalReply,
    toolExecutions,
  };
}

/**
 * Anthropic Claude Native format handler (/v1/messages) with self-correction
 */
async function sendClaudeNativeMessage(
  history: ChatMessage[],
  systemPrompt: string,
  config: LLMConfig,
  toolExecutions: ToolExecutionRecord[]
): Promise<SendMessageResult> {
  let endpoint = config.baseUrl.replace(/\/+$/, '');
  if (!endpoint.endsWith('/v1/messages')) {
    endpoint = `${endpoint}/v1/messages`;
  }

  const claudeTools = getClaudeTools();

  const claudeMessages: ClaudeMessagePayload[] = [];
  for (const m of history) {
    if (m.role === 'user') {
      claudeMessages.push({ role: 'user', content: m.content });
    } else if (m.role === 'assistant') {
      claudeMessages.push({ role: 'assistant', content: m.content || ' ' });
    }
  }

  if (claudeMessages.length === 0) {
    claudeMessages.push({ role: 'user', content: '你好' });
  }

  async function callClaudeApi(currentMessages: ClaudeMessagePayload[]): Promise<ClaudeApiResponse> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'x-api-key': config.apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    };

    const body = {
      model: config.model || 'claude-3-5-sonnet-20241022',
      max_tokens: 4096,
      system: systemPrompt,
      temperature: config.temperature ?? 0.2,
      messages: currentMessages,
      tools: claudeTools,
    };

    const res = await fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      throw new Error(`Claude API 请求失败 (HTTP ${res.status}): ${errText || res.statusText}`);
    }

    return (await res.json()) as ClaudeApiResponse;
  }

  let responseData = await callClaudeApi(claudeMessages);
  let contentBlocks: ClaudeContentBlock[] = responseData?.content || [];

  let loopCount = 0;
  while (loopCount < 3) {
    const toolUseBlocks = contentBlocks.filter((b) => b.type === 'tool_use');
    if (toolUseBlocks.length === 0) break;

    loopCount++;
    claudeMessages.push({ role: 'assistant', content: contentBlocks });

    const toolResults: ClaudeContentBlock[] = [];
    for (const toolUse of toolUseBlocks) {
      const funcName = toolUse.name || '';
      const parsedArgs = toolUse.input || {};

      const execResult = await executeCanvasTool(funcName, parsedArgs);
      if (typeof parsedArgs.script === 'string') {
        execResult.script = parsedArgs.script;
        execResult.intent = typeof parsedArgs.intent === 'string' ? parsedArgs.intent : undefined;
      }
      toolExecutions.push(execResult);

      toolResults.push({
        type: 'tool_result',
        tool_use_id: toolUse.id,
        content: JSON.stringify(execResult),
      });
    }

    claudeMessages.push({ role: 'user', content: toolResults });

    responseData = await callClaudeApi(claudeMessages);
    contentBlocks = responseData?.content || [];
  }

  const textBlocks = contentBlocks.filter((b) => b.type === 'text');
  const finalReply = textBlocks.map((b) => b.text || '').join('\n').trim() ||
    (toolExecutions.length > 0 ? '✓ 已成功完成化学绘图操作。' : '未收到有效文本回复。');

  return {
    reply: finalReply,
    toolExecutions,
  };
}
