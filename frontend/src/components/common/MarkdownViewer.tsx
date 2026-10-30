import { t } from '../../i18n';
import React, { useState } from 'react';
import { Copy, Check, Lightbulb, AlertCircle, Info, AlertTriangle } from 'lucide-react';

interface MarkdownViewerProps {
  content: string;
}

export const MarkdownViewer: React.FC<MarkdownViewerProps> = ({ content }) => {
  // Parse blocks: headers, lists, code blocks, tables, blockquotes/alerts, paragraphs
  const renderBlocks = () => {
    const lines = content.split('\n');
    const elements: React.ReactNode[] = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];

      // 1. Fenced Code Block
      if (line.trim().startsWith('```')) {
        const lang = line.trim().slice(3).trim();
        const codeLines: string[] = [];
        i++;
        while (i < lines.length && !lines[i].trim().startsWith('```')) {
          codeLines.push(lines[i]);
          i++;
        }
        const codeString = codeLines.join('\n');
        elements.push(
          <CodeBlock key={`code-${i}`} code={codeString} lang={lang} />
        );
        i++;
        continue;
      }

      // 2. Headings
      if (line.startsWith('# ')) {
        elements.push(
          <h1 key={i} className="text-xl font-bold text-slate-800 tracking-tight mt-1 mb-3">
            {formatInline(line.slice(2))}
          </h1>
        );
        i++;
        continue;
      }
      if (line.startsWith('## ')) {
        elements.push(
          <h2
            key={i}
            className="text-base font-bold text-slate-800 tracking-tight mt-5 mb-2 pb-1 border-b border-slate-100 flex items-center gap-2"
          >
            <span className="w-1.5 h-4 bg-sky-500 rounded-xs" />
            {formatInline(line.slice(3))}
          </h2>
        );
        i++;
        continue;
      }
      if (line.startsWith('### ')) {
        elements.push(
          <h3 key={i} className="text-sm font-semibold text-slate-800 mt-4 mb-1.5">
            {formatInline(line.slice(4))}
          </h3>
        );
        i++;
        continue;
      }

      // 3. Horizontal Rule
      if (line.trim() === '---' || line.trim() === '***') {
        elements.push(<hr key={i} className="border-t border-slate-100 my-4" />);
        i++;
        continue;
      }

      // 4. GitHub-style Callout Alerts / Blockquotes
      if (line.startsWith('> ')) {
        const quoteLines: string[] = [];
        while (i < lines.length && lines[i].startsWith('> ')) {
          quoteLines.push(lines[i].slice(2).trim());
          i++;
        }
        elements.push(renderAlert(quoteLines, `alert-${i}`));
        continue;
      }

      // 5. Tables
      if (line.includes('|') && lines[i + 1] && lines[i + 1].includes('|') && lines[i + 1].includes('-')) {
        const tableLines: string[] = [];
        while (i < lines.length && lines[i].includes('|')) {
          tableLines.push(lines[i]);
          i++;
        }
        elements.push(renderTable(tableLines, `table-${i}`));
        continue;
      }

      // 6. Unordered Lists
      if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
        const listItems: string[] = [];
        while (
          i < lines.length &&
          (lines[i].trim().startsWith('- ') || lines[i].trim().startsWith('* '))
        ) {
          listItems.push(lines[i].trim().slice(2));
          i++;
        }
        elements.push(
          <ul key={`ul-${i}`} className="list-disc pl-5 my-2 space-y-1 text-xs text-slate-600">
            {listItems.map((item, idx) => (
              <li key={idx} className="leading-relaxed">
                {formatInline(item)}
              </li>
            ))}
          </ul>
        );
        continue;
      }

      // 7. Numbered Lists
      if (/^\d+\.\s/.test(line.trim())) {
        const listItems: string[] = [];
        while (i < lines.length && /^\d+\.\s/.test(lines[i].trim())) {
          listItems.push(lines[i].trim().replace(/^\d+\.\s/, ''));
          i++;
        }
        elements.push(
          <ol key={`ol-${i}`} className="list-decimal pl-5 my-2 space-y-1 text-xs text-slate-600">
            {listItems.map((item, idx) => (
              <li key={idx} className="leading-relaxed">
                {formatInline(item)}
              </li>
            ))}
          </ol>
        );
        continue;
      }

      // 8. Plain Paragraphs (skip empty lines)
      if (line.trim().length > 0) {
        elements.push(
          <p key={i} className="text-xs text-slate-600 leading-relaxed my-1.5">
            {formatInline(line)}
          </p>
        );
      }

      i++;
    }

    return elements;
  };

  return <div className="space-y-1">{renderBlocks()}</div>;
};

// Inline markdown formatting helper (bold, code, links, badges)
function formatInline(text: string): React.ReactNode {
  // Split on bold, inline code, and key badges
  const parts = text.split(/(\*\*.*?\*\*|`.*?`)/g);

  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={index} className="font-semibold text-slate-800">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={index}
          className="px-1.5 py-0.2 mx-0.5 rounded bg-slate-100 text-sky-700 font-mono text-[11px] border border-slate-200"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

// Code Block with Copy
const CodeBlock: React.FC<{ code: string; lang?: string }> = ({ code, lang }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="relative my-3 rounded-xl overflow-hidden border border-slate-800 bg-slate-900 group">
      <div className="flex items-center justify-between px-3.5 py-1.5 bg-slate-950/60 border-b border-slate-800/80 text-[10px] text-slate-400 font-mono">
        <span>{lang || 'code'}</span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1 hover:text-white transition-colors"
          title={t('markdown.copy_code', 'Copy code')}
        >
          {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
          <span>{copied ? t('action.copied', 'Copied') : t('action.copy', 'Copy')}</span>
        </button>
      </div>
      <pre className="p-3 text-[11px] font-mono text-slate-200 overflow-x-auto leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
};

// Callout Alert box
function renderAlert(lines: string[], key: string) {
  const first = lines[0] || '';
  let type: 'note' | 'tip' | 'important' | 'warning' = 'note';
  let bodyLines = lines;

  if (first.startsWith('[!NOTE]')) {
    type = 'note';
    bodyLines = lines.slice(1);
  } else if (first.startsWith('[!TIP]')) {
    type = 'tip';
    bodyLines = lines.slice(1);
  } else if (first.startsWith('[!IMPORTANT]')) {
    type = 'important';
    bodyLines = lines.slice(1);
  } else if (first.startsWith('[!WARNING]')) {
    type = 'warning';
    bodyLines = lines.slice(1);
  }

  const styles = {
    note: { bg: 'bg-sky-50/80 border-sky-200 text-sky-900', icon: Info, iconColor: 'text-sky-500' },
    tip: { bg: 'bg-emerald-50/80 border-emerald-200 text-emerald-900', icon: Lightbulb, iconColor: 'text-emerald-500' },
    important: { bg: 'bg-purple-50/80 border-purple-200 text-purple-900', icon: AlertCircle, iconColor: 'text-purple-500' },
    warning: { bg: 'bg-amber-50/80 border-amber-200 text-amber-900', icon: AlertTriangle, iconColor: 'text-amber-500' },
  }[type];

  const Icon = styles.icon;

  return (
    <div key={key} className={`my-3 p-3 rounded-xl border ${styles.bg} text-xs flex gap-2.5 items-start`}>
      <Icon className={`w-4 h-4 shrink-0 mt-0.5 ${styles.iconColor}`} />
      <div className="space-y-1">
        {bodyLines.map((line, idx) => (
          <p key={idx} className="leading-relaxed">
            {formatInline(line)}
          </p>
        ))}
      </div>
    </div>
  );
}

// Markdown Table renderer
function renderTable(tableLines: string[], key: string) {
  if (tableLines.length < 2) return null;

  const headerCells = tableLines[0]
    .split('|')
    .map(c => c.trim())
    .filter(Boolean);

  const rowLines = tableLines.slice(2); // skip header and separator row

  return (
    <div key={key} className="my-3 overflow-x-auto rounded-xl border border-slate-200">
      <table className="w-full text-left text-xs border-collapse">
        <thead className="bg-slate-50 border-b border-slate-200 text-slate-700 font-semibold">
          <tr>
            {headerCells.map((h, i) => (
              <th key={i} className="p-2.5">
                {formatInline(h)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 text-slate-600">
          {rowLines.map((row, ri) => {
            const cells = row
              .split('|')
              .map(c => c.trim())
              .filter(Boolean);
            return (
              <tr key={ri} className="hover:bg-slate-50/50">
                {cells.map((cell, ci) => (
                  <td key={ci} className="p-2.5 leading-relaxed">
                    {formatInline(cell)}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
