import React, { useState, useEffect } from 'react';
import {
  X,
  Key,
  Globe,
  Cpu,
  Thermometer,
  ShieldCheck,
  Check,
  Eye,
  EyeOff,
  Sparkles,
  Zap,
} from 'lucide-react';
import type { LLMConfig, LLMProvider, APIProtocol } from '../types';
import { PROVIDER_PRESETS, saveStoredConfig, getStoredConfig } from '../api/llmClient';

interface CopilotSettingsModalProps {
  isOpen?: boolean;
  onClose?: () => void;
  config?: LLMConfig;
  onConfigSaved?: (newConfig: LLMConfig) => void;
}

export const CopilotSettingsModal: React.FC<CopilotSettingsModalProps> = ({
  isOpen: propIsOpen,
  onClose: propOnClose,
  config: propConfig,
  onConfigSaved,
}) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const isVisible = propIsOpen !== undefined ? propIsOpen : internalOpen;

  const initialConfig = propConfig || getStoredConfig();
  const [provider, setProvider] = useState<LLMProvider>(initialConfig.provider);
  const [protocol, setProtocol] = useState<APIProtocol>(initialConfig.protocol || 'openai');
  const [apiKey, setApiKey] = useState<string>(initialConfig.apiKey);
  const [baseUrl, setBaseUrl] = useState<string>(initialConfig.baseUrl);
  const [model, setModel] = useState<string>(initialConfig.model);
  const [temperature, setTemperature] = useState<number>(initialConfig.temperature ?? 0.3);
  const [systemPromptExtra, setSystemPromptExtra] = useState<string>(initialConfig.systemPromptExtra || '');
  const [showApiKey, setShowApiKey] = useState(false);
  const [testStatus, setTestStatus] = useState<{ status: 'idle' | 'testing' | 'success' | 'error'; msg: string }>({
    status: 'idle',
    msg: '',
  });

  useEffect(() => {
    const handleOpen = () => {
      const cfg = getStoredConfig();
      setProvider(cfg.provider);
      setProtocol(cfg.protocol || 'openai');
      setApiKey(cfg.apiKey);
      setBaseUrl(cfg.baseUrl);
      setModel(cfg.model);
      setTemperature(cfg.temperature ?? 0.3);
      setSystemPromptExtra(cfg.systemPromptExtra || '');
      setInternalOpen(true);
    };
    window.addEventListener('chemdraw-open-ai-copilot-settings', handleOpen);
    return () => {
      window.removeEventListener('chemdraw-open-ai-copilot-settings', handleOpen);
    };
  }, []);

  const handleClose = () => {
    setInternalOpen(false);
    if (propOnClose) propOnClose();
  };

  if (!isVisible) return null;

  const handleProviderChange = (newProvider: LLMProvider) => {
    setProvider(newProvider);
    const preset = PROVIDER_PRESETS[newProvider];
    setBaseUrl(preset.defaultBaseUrl);
    setModel(preset.defaultModel);
    setProtocol(preset.defaultProtocol);
  };

  const handleSave = () => {
    const updated: LLMConfig = {
      provider,
      protocol,
      apiKey: apiKey.trim(),
      baseUrl: baseUrl.trim(),
      model: model.trim(),
      temperature,
      systemPromptExtra: systemPromptExtra.trim(),
    };
    saveStoredConfig(updated);
    onConfigSaved(updated);
    handleClose();
  };

  const handleTestConnection = async () => {
    setTestStatus({ status: 'testing', msg: '正在连接端点验证连通性...' });
    try {
      if (protocol === 'anthropic') {
        const ep = `${baseUrl.replace(/\/+$/, '')}/v1/messages`;
        const res = await fetch(ep, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-api-key': apiKey.trim(),
            'anthropic-version': '2023-06-01',
            'anthropic-dangerous-direct-browser-access': 'true',
          },
          body: JSON.stringify({
            model: model.trim() || 'claude-3-5-sonnet-20241022',
            max_tokens: 10,
            messages: [{ role: 'user', content: 'Ping' }],
          }),
        });
        if (!res.ok) {
          const t = await res.text();
          throw new Error(`HTTP ${res.status}: ${t.slice(0, 80)}`);
        }
      } else {
        let ep = baseUrl.replace(/\/+$/, '');
        if (!ep.endsWith('/chat/completions')) ep = `${ep}/chat/completions`;
        const headers: Record<string, string> = { 'Content-Type': 'application/json' };
        if (apiKey.trim()) headers['Authorization'] = `Bearer ${apiKey.trim()}`;

        const res = await fetch(ep, {
          method: 'POST',
          headers,
          body: JSON.stringify({
            model: model.trim() || 'gpt-4o',
            messages: [{ role: 'user', content: 'Ping' }],
            max_tokens: 5,
          }),
        });
        if (!res.ok) {
          const t = await res.text();
          throw new Error(`HTTP ${res.status}: ${t.slice(0, 80)}`);
        }
      }
      setTestStatus({ status: 'success', msg: '✓ 连接测试成功！API Key 及模型响应正常。' });
    } catch (err: any) {
      setTestStatus({ status: 'error', msg: `连接失败: ${err.message || err}` });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4">
      <div className="bg-white rounded-xl shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-gradient-to-r from-sky-600 via-sky-500 to-indigo-600 text-white">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-300" />
            <h3 className="text-sm font-semibold tracking-wide">AI Copilot 模型服务接入设置</h3>
          </div>
          <button
            onClick={handleClose}
            className="p-1 rounded-md text-sky-100 hover:text-white hover:bg-white/20 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4 max-h-[75vh] overflow-y-auto text-xs text-slate-700">
          {/* Provider Selection */}
          <div>
            <label className="block font-medium text-slate-700 mb-1.5">选择 AI 模型提供商 (Provider)</label>
            <div className="grid grid-cols-3 gap-2">
              {(Object.keys(PROVIDER_PRESETS) as LLMProvider[]).map((pKey) => {
                const item = PROVIDER_PRESETS[pKey];
                const isSelected = provider === pKey;
                return (
                  <button
                    key={pKey}
                    type="button"
                    onClick={() => handleProviderChange(pKey)}
                    className={`py-2 px-2.5 rounded-lg border text-left flex flex-col justify-between transition-all ${
                      isSelected
                        ? 'border-sky-500 bg-sky-50/70 text-sky-900 ring-2 ring-sky-300/60 shadow-2xs'
                        : 'border-slate-200 bg-slate-50/50 hover:bg-slate-100 text-slate-600'
                    }`}
                  >
                    <span className="font-semibold text-[11px] truncate">{item.name.split(' ')[0]}</span>
                    <span className="text-[10px] text-slate-400 mt-0.5 truncate">{item.defaultModel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Protocol Toggle */}
          <div className="flex items-center justify-between p-2.5 bg-slate-50 rounded-lg border border-slate-200/80">
            <div>
              <div className="font-medium text-slate-800">通信协议接口规范 (Protocol)</div>
              <div className="text-[10px] text-slate-400">Claude 原生 /v1/messages 或 OpenAI /chat/completions</div>
            </div>
            <div className="flex items-center gap-1 bg-white p-0.5 rounded-md border border-slate-200">
              <button
                type="button"
                onClick={() => setProtocol('openai')}
                className={`px-2 py-1 rounded text-[10px] font-medium transition-all ${
                  protocol === 'openai' ? 'bg-sky-600 text-white shadow-2xs' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                OpenAI 格式
              </button>
              <button
                type="button"
                onClick={() => setProtocol('anthropic')}
                className={`px-2 py-1 rounded text-[10px] font-medium transition-all ${
                  protocol === 'anthropic' ? 'bg-sky-600 text-white shadow-2xs' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                Claude 原生
              </button>
            </div>
          </div>

          {/* API Key */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="font-medium text-slate-700 flex items-center gap-1.5">
                <Key className="w-3.5 h-3.5 text-slate-400" />
                API Key 密钥
              </label>
              <span className="text-[10px] text-slate-400">仅保存在当前浏览器本地 LocalStorage</span>
            </div>
            <div className="relative">
              <input
                type={showApiKey ? 'text' : 'password'}
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder={PROVIDER_PRESETS[provider].placeholderKey}
                className="w-full pl-3 pr-8 py-2 rounded-lg border border-slate-300 focus:border-sky-500 focus:ring-2 focus:ring-sky-100 font-mono text-[11px] outline-none"
              />
              <button
                type="button"
                onClick={() => setShowApiKey(!showApiKey)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                {showApiKey ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* Base URL */}
          <div>
            <label className="block font-medium text-slate-700 mb-1 flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-slate-400" />
              API 基础端点 (Base URL)
            </label>
            <input
              type="text"
              value={baseUrl}
              onChange={(e) => setBaseUrl(e.target.value)}
              placeholder="https://api.openai.com/v1"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-sky-500 focus:ring-2 focus:ring-sky-100 font-mono text-[11px] outline-none"
            />
          </div>

          {/* Model Name */}
          <div>
            <label className="block font-medium text-slate-700 mb-1 flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-slate-400" />
              模型代号 (Model ID)
            </label>
            <input
              type="text"
              value={model}
              onChange={(e) => setModel(e.target.value)}
              placeholder="例如 claude-3-5-sonnet-20241022 或 gpt-4o"
              className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-sky-500 focus:ring-2 focus:ring-sky-100 font-mono text-[11px] outline-none"
            />
          </div>

          {/* Temperature */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="font-medium text-slate-700 flex items-center gap-1.5">
                <Thermometer className="w-3.5 h-3.5 text-slate-400" />
                随机采样温度 (Temperature): {temperature}
              </label>
              <span className="text-[10px] text-slate-400">CAD 绘图建议 0.2 ~ 0.4 保障化学结构准确性</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={temperature}
              onChange={(e) => setTemperature(parseFloat(e.target.value))}
              className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-sky-600"
            />
          </div>

          {/* System Prompt Extra */}
          <div>
            <label className="block font-medium text-slate-700 mb-1">
              补充自定义指令 (Custom System Instructions, 可选)
            </label>
            <textarea
              rows={2}
              value={systemPromptExtra}
              onChange={(e) => setSystemPromptExtra(e.target.value)}
              placeholder="例如：回答时一律附带 IUPAC 规范名称；默认使用 Kekulé 结构；角度按有机化学常规投影..."
              className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-sky-500 focus:ring-2 focus:ring-sky-100 text-[11px] outline-none resize-none"
            />
          </div>

          {/* Privacy Note */}
          <div className="flex items-start gap-2 p-2.5 rounded-lg bg-emerald-50/70 border border-emerald-200 text-emerald-800 text-[11px]">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold">端到端隐私保护承诺：</span>
              所有绘图指令与结构上下文仅直接发送给您所配置的官方或自建端点，本地插件不设任何中转代理服务器，绝不在云端存储您的 API 密钥与画稿。
            </div>
          </div>

          {/* Test Status feedback */}
          {testStatus.msg && (
            <div
              className={`p-2 rounded text-[11px] ${
                testStatus.status === 'success'
                  ? 'bg-emerald-100 text-emerald-800'
                  : testStatus.status === 'error'
                  ? 'bg-rose-100 text-rose-800'
                  : 'bg-sky-100 text-sky-800'
              }`}
            >
              {testStatus.msg}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-5 py-3 bg-slate-50 border-t border-slate-200">
          <button
            type="button"
            disabled={testStatus.status === 'testing'}
            onClick={handleTestConnection}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-slate-300 text-slate-700 hover:bg-slate-100 transition-colors text-xs font-medium disabled:opacity-50"
          >
            <Zap className="w-3.5 h-3.5 text-amber-500" />
            <span>测试连接</span>
          </button>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleClose}
              className="px-3 py-1.5 rounded-md border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs transition-colors"
            >
              取消
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="flex items-center gap-1.5 px-4 py-1.5 rounded-md bg-sky-600 hover:bg-sky-700 text-white font-medium text-xs shadow-2xs transition-colors"
            >
              <Check className="w-3.5 h-3.5" />
              <span>保存配置</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
