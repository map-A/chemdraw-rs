import React, { useState, useEffect, useRef } from 'react';
import {
  Bot,
  Send,
  Settings,
  Trash2,
  Minimize2,
  Maximize2,
  Sparkles,
  Loader2,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  RotateCw,
  Layers,
  Undo2,
  X,
  Compass,
  Code2,
  ChevronDown,
  ChevronRight,
} from 'lucide-react';
import type { ChatMessage, LLMConfig, SelectionContext, ToolExecutionRecord } from '../types';
import { extractSelectionContext } from '../engine/contextExtractor';
import { getStoredConfig, sendChatMessage } from '../api/llmClient';
import { QuickActionChips } from './QuickActionChips';
import { CopilotSettingsModal } from './CopilotSettingsModal';

export interface AICopilotToolbarProps {
  onClose?: () => void;
  mode?: 'floating' | 'panel';
}

export const AICopilotToolbar: React.FC<AICopilotToolbarProps> = ({ onClose, mode = 'floating' }) => {
  const [config, setConfig] = useState<LLMConfig>(getStoredConfig());
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [expandedScripts, setExpandedScripts] = useState<Record<string, boolean>>({});
  const [selectionContext, setSelectionContext] = useState<SelectionContext>({
    hasSelection: false,
    selectedAtomCount: 0,
    selectedBondCount: 0,
    totalAtomCount: 0,
    totalBondCount: 0,
    centroid: [0, 0],
    elementsSummary: {},
    formula: '',
    approxMw: 0,
    description: '正在连接画布...',
  });

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: `👋 您好！我是 **ChemDraw 智能对话助手 (Copilot)**。\n\n我基于类似 **Codex 的代码驱动架构**：通过向画布注入执行原语与化学数学库，将您的自然语言实时转化为画布操作：\n- 🔍 **结构感知**：框选结构后提问“*我选中的是什么*”\n- 🔄 **几何旋转**：“*帮我将苯环顺时针旋转50度*”、“*逆时针旋转45度*”\n- 🧪 **杂原子修饰**：“*把4号位碳原子换成氮*”、“*在对位添加羟基*”\n- ✨ **结构整理**：“*美化当前分子的2D键角*”、“*计算理化指标*”\n- ⏪ **可逆历史**：所有操作均支持随时按 \`⌘Z\` 撤销。\n\n请在画布上选择任意结构，或在下方输入您的绘图指令！`,
      timestamp: Date.now(),
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Position state for floating dragging
  const [pos, setPos] = useState({ x: 380, y: 80 });
  const [isDragging, setIsDragging] = useState(false);
  const dragOffsetRef = useRef({ x: 0, y: 0 });

  // 1. Subscribe to Host Document Store for Live Selection Context
  useEffect(() => {
    const store = (window as any).__CHEMDRAW_DOCUMENT_STORE__;
    const updateContext = () => {
      if (store && store.activeDoc) {
        const ctx = extractSelectionContext(store.activeDoc);
        setSelectionContext(ctx);
      }
    };

    updateContext();

    let unsubscribe: (() => void) | undefined;
    if (store && typeof store.subscribe === 'function') {
      unsubscribe = store.subscribe(() => {
        updateContext();
      });
    }

    const handleCanvasSelection = () => updateContext();
    window.addEventListener('chemdraw-selection-changed', handleCanvasSelection);

    return () => {
      if (unsubscribe) unsubscribe();
      window.removeEventListener('chemdraw-selection-changed', handleCanvasSelection);
    };
  }, []);

  // 2. Auto-scroll chat to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // 3. Floating drag handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('button')) return;
    setIsDragging(true);
    dragOffsetRef.current = {
      x: e.clientX - pos.x,
      y: e.clientY - pos.y,
    };
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const nx = Math.max(20, Math.min(window.innerWidth - 400, e.clientX - dragOffsetRef.current.x));
      const ny = Math.max(40, Math.min(window.innerHeight - 100, e.clientY - dragOffsetRef.current.y));
      setPos({ x: nx, y: ny });
    };

    const handleMouseUp = () => {
      if (isDragging) setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  // 4. Send Message Action
  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputText).trim();
    if (!text || isLoading) return;

    if (!config.apiKey && config.provider !== 'ollama') {
      setIsSettingsOpen(true);
      return;
    }

    const userMsg: ChatMessage = {
      id: `msg_${Date.now()}_u`,
      role: 'user',
      content: text,
      timestamp: Date.now(),
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInputText('');
    setIsLoading(true);

    try {
      const res = await sendChatMessage(nextHistory, selectionContext.description, config);

      const assistantMsg: ChatMessage = {
        id: `msg_${Date.now()}_a`,
        role: 'assistant',
        content: res.reply,
        timestamp: Date.now(),
        tool_executions: res.toolExecutions,
      };

      setMessages(prev => [...prev, assistantMsg]);
    } catch (err: any) {
      const errorMsg: ChatMessage = {
        id: `msg_${Date.now()}_err`,
        role: 'assistant',
        content: `❌ **请求遇到问题**：${err.message || err}\n\n请检查右上角「设置」中的 API Key、Base URL 以及模型状态是否正常。`,
        timestamp: Date.now(),
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
      setTimeout(() => textareaRef.current?.focus(), 50);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleClearHistory = () => {
    setMessages([
      {
        id: 'reset',
        role: 'assistant',
        content: '✓ 会话记录已重置。您可以随时发起新的化学绘图或结构咨询！',
        timestamp: Date.now(),
      },
    ]);
  };

  const toggleScriptExpand = (key: string) => {
    setExpandedScripts(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <>
      <div
        style={mode === 'panel' ? undefined : { left: `${pos.x}px`, top: `${pos.y}px` }}
        className={
          mode === 'panel'
            ? 'w-full h-full flex flex-col bg-white overflow-hidden text-slate-800 select-none'
            : 'fixed z-40 w-96 max-w-[95vw] bg-white rounded-xl shadow-2xl border border-slate-200/90 flex flex-col overflow-hidden text-slate-800 transition-shadow duration-200'
        }
      >
        {/* 1. Header Toolbar */}
        <div
          onMouseDown={mode === 'panel' ? undefined : handleMouseDown}
          className={`flex items-center justify-between px-3 py-2 bg-gradient-to-r from-slate-900 via-sky-950 to-indigo-950 text-white select-none border-b border-sky-800/40 shrink-0 ${mode === "panel" ? "cursor-default" : "cursor-move"}`}
        >
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-sky-500/20 border border-sky-400/40 flex items-center justify-center text-sky-300">
              <Bot className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-semibold flex items-center gap-1.5 leading-none">
                <span>ChemDraw AI Copilot</span>
                <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-sky-500/30 text-sky-200 border border-sky-400/30 font-normal">
                  Codex-Engine
                </span>
              </div>
              <div className="text-[10px] text-slate-300 mt-0.5 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="truncate max-w-[130px]">{config.model || '未配置模型'}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-0.5">
            <button
              onClick={handleClearHistory}
              className="p-1 rounded text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
              title="清空当前会话"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setIsSettingsOpen(true)}
              className="p-1 rounded text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
              title="配置 API 密钥与模型"
            >
              <Settings className="w-3.5 h-3.5" />
            </button>
            {mode !== 'panel' && (
              <>
                <button
                  onClick={() => setIsCollapsed(!isCollapsed)}
                  className="p-1 rounded text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                  title={isCollapsed ? '展开窗口' : '收起窗口'}
                >
                  {isCollapsed ? <Maximize2 className="w-3.5 h-3.5" /> : <Minimize2 className="w-3.5 h-3.5" />}
                </button>
                {onClose && (
                  <button
                    onClick={onClose}
                    className="p-1 rounded text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                    title="关闭"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </>
            )}
          </div>
        </div>

        {/* Collapsed view */}
        {!isCollapsed && (
          <>
            {/* 2. Selection Context Sensor Bar */}
            <div className="px-3 py-1.5 bg-slate-50 border-b border-slate-100 flex items-center justify-between text-[11px]">
              <div className="flex items-center gap-1.5 text-slate-600 truncate">
                <Compass className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                {selectionContext.hasSelection ? (
                  <span className="truncate">
                    <strong className="text-sky-700 font-medium">选区已感知:</strong>{' '}
                    {selectionContext.formula ? `${selectionContext.formula} · ` : ''}
                    {selectionContext.selectedAtomCount} 原子 · 质心 ({selectionContext.centroid[0]},{' '}
                    {selectionContext.centroid[1]})
                  </span>
                ) : (
                  <span className="text-slate-400 italic">画布全景 (未单独框选原子)</span>
                )}
              </div>
              <span
                className={`w-2 h-2 rounded-full shrink-0 ${
                  selectionContext.hasSelection ? 'bg-sky-500 ring-2 ring-sky-200' : 'bg-slate-300'
                }`}
                title={selectionContext.hasSelection ? '已高亮选区' : '待选区'}
              />
            </div>

            {/* 3. Messages Stream */}
            <div className={`p-3 overflow-y-auto space-y-3 bg-slate-50/40 text-xs min-h-[160px] ${mode === "panel" ? "flex-1 min-h-0" : "max-h-[340px]"}`}>
              {messages.map((m) => {
                const isUser = m.role === 'user';
                return (
                  <div key={m.id} className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
                    <div
                      className={`max-w-[90%] rounded-2xl px-3 py-2 leading-relaxed shadow-2xs ${
                        isUser
                          ? 'bg-sky-600 text-white rounded-br-xs'
                          : 'bg-white text-slate-800 border border-slate-200/80 rounded-bl-xs'
                      }`}
                    >
                      {/* Message Content */}
                      <div className="whitespace-pre-wrap font-sans text-[11.5px] select-text">
                        {m.content}
                      </div>

                      {/* Tool Executions & Code Pills (Codex-style code block) */}
                      {m.tool_executions && m.tool_executions.length > 0 && (
                        <div className="mt-2 pt-1.5 border-t border-slate-100 space-y-1.5">
                          {m.tool_executions.map((tool, idx) => {
                            const scriptKey = `${m.id}_tool_${idx}`;
                            const isExpanded = Boolean(expandedScripts[scriptKey]);

                            return (
                              <div
                                key={idx}
                                className={`rounded-lg border text-[10px] font-mono transition-all overflow-hidden ${
                                  tool.success
                                    ? 'bg-slate-50/80 border-slate-200 text-slate-800'
                                    : 'bg-rose-50/80 border-rose-200 text-rose-800'
                                }`}
                              >
                                <div className="flex items-center justify-between p-1.5 bg-white/70">
                                  <div className="flex items-center gap-1.5 truncate">
                                    {tool.success ? (
                                      <CheckCircle2 className="w-3 h-3 shrink-0 text-emerald-600" />
                                    ) : (
                                      <AlertCircle className="w-3 h-3 shrink-0 text-rose-600" />
                                    )}
                                    <span className="font-semibold text-sky-800">
                                      {tool.intent || tool.message}
                                    </span>
                                  </div>
                                  {tool.script && (
                                    <button
                                      type="button"
                                      onClick={() => toggleScriptExpand(scriptKey)}
                                      className="flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[9px] bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
                                    >
                                      <Code2 className="w-3 h-3 text-slate-500" />
                                      <span>{isExpanded ? '收起脚本' : '查看代码'}</span>
                                      {isExpanded ? <ChevronDown className="w-2.5 h-2.5" /> : <ChevronRight className="w-2.5 h-2.5" />}
                                    </button>
                                  )}
                                </div>

                                {/* Collapsible Code View */}
                                {isExpanded && tool.script && (
                                  <pre className="p-2 bg-slate-900 text-slate-100 text-[9.5px] leading-tight overflow-x-auto max-h-36 border-t border-slate-200 font-mono">
                                    <code>{tool.script.trim()}</code>
                                  </pre>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                    <span className="text-[9px] text-slate-400 mt-0.5 px-1">
                      {new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                );
              })}

              {isLoading && (
                <div className="flex items-center gap-2 text-sky-600 bg-white border border-sky-100 rounded-lg p-2 w-fit shadow-2xs text-[11px] animate-pulse">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>正在编写化学脚本并执行画布操作...</span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* 4. Quick Action Chips */}
            <QuickActionChips
              disabled={isLoading}
              onSelectAction={(text) => handleSendMessage(text)}
            />

            {/* 5. Input Controls Area */}
            <div className="p-2.5 bg-white border-t border-slate-200 flex items-end gap-2">
              <textarea
                ref={textareaRef}
                rows={2}
                value={inputText}
                disabled={isLoading}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="提问结构，或指挥绘图 (例如：将苯环顺时针旋转50度)..."
                className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-sky-500 focus:bg-white resize-none transition-colors"
              />
              <button
                type="button"
                disabled={!inputText.trim() || isLoading}
                onClick={() => handleSendMessage()}
                className="h-8 px-3 rounded-lg bg-sky-600 hover:bg-sky-700 active:bg-sky-800 disabled:opacity-40 text-white flex items-center justify-center transition-colors shadow-2xs shrink-0"
                title="发送 (Enter)"
              >
                {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              </button>
            </div>
          </>
        )}
      </div>

      {/* Settings Modal */}
      <CopilotSettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        config={config}
        onConfigSaved={(cfg) => setConfig(cfg)}
      />
    </>
  );
};


export const AICopilotPanel: React.FC = () => {
  return <AICopilotToolbar mode="panel" />;
};
