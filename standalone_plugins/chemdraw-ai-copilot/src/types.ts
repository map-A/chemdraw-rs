export type LLMProvider = 'openai' | 'claude' | 'deepseek' | 'ollama' | 'custom';
export type APIProtocol = 'openai' | 'anthropic';

export interface LLMConfig {
  provider: LLMProvider;
  protocol: APIProtocol;
  apiKey: string;
  baseUrl: string;
  model: string;
  temperature: number;
  systemPromptExtra?: string;
}

export interface ChatMessage {
  id: string;
  role: 'system' | 'user' | 'assistant' | 'tool';
  content: string;
  tool_calls?: ToolCall[];
  tool_call_id?: string;
  name?: string;
  timestamp: number;
  tool_executions?: ToolExecutionRecord[];
}

export interface ToolCall {
  id: string;
  type: 'function';
  function: {
    name: string;
    arguments: string; // JSON string
  };
}

export interface ToolExecutionRecord {
  toolName: string;
  args: any;
  result: any;
  success: boolean;
  message: string;
  script?: string;
  intent?: string;
}

export interface SelectionContext {
  hasSelection: boolean;
  selectedAtomCount: number;
  selectedBondCount: number;
  totalAtomCount: number;
  totalBondCount: number;
  centroid: [number, number];
  elementsSummary: Record<string, number>;
  formula: string;
  approxMw: number;
  description: string;
}
