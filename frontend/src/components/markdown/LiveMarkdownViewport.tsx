import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  FileText,
  Heading2,
  Bold,
  Atom,
  Table as TableIcon,
  Columns2,
  Eye,
  Edit3,
  Save,
  Check,
  Copy,
  Info,
  Lightbulb,
  AlertTriangle,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import { documentStore, useDocumentStore } from '../../store';
import { workbenchLayoutStore } from '../../store/workbenchLayoutStore';
import { t, useTranslation } from '../../i18n';

export const DEFAULT_MARKDOWN_TEMPLATE = `# Suzuki-Miyaura Cross-Coupling Synthesis Protocol

## 1. Target Product
\`\`\`chem
Compound: 4-Methylbiphenyl
Formula: C13H12
MW: 168.24 g/mol
CAS: 644-08-6
Description: White crystalline solid (Yield: 94.2%)
\`\`\`

## 2. Procedure & Conditions
Charge a dry 50 mL Schlenk flask equipped with a stir bar with 4-bromotoluene (1.0 eq), phenylboronic acid (1.2 eq), Pd(PPh3)4 (2 mol%), and anhydrous K2CO3 (2.0 eq). Evacuate and backfill with argon three times.

- **Temperature**: 80 °C oil bath
- **Solvent**: Degassed Toluene / EtOH / H2O (4:1:1)
- **Duration**: 6 h (monitored by TLC)
- **Isolated Yield**: 94.2%

## 3. Catalyst Specification
\`\`\`chem
Compound: Pd(PPh3)4
Formula: C72H60P4Pd
MW: 1155.56 g/mol
CAS: 14221-01-3
Description: Tetrakis(triphenylphosphine)palladium(0)
\`\`\`

## 4. Reaction Parameters
| Step | Reagent | Equiv | Solvent | Temp | Time | Yield |
|:---:|:---|:---:|:---:|:---:|:---:|:---:|
| 1 | 4-Bromotoluene | 1.0 eq | Toluene | 80 °C | 6 h | 94.2% |
| 2 | Phenylboronic acid | 1.2 eq | EtOH/H2O | 80 °C | 6 h | — |
| 3 | Pd(PPh3)4 | 0.02 eq | In situ | 80 °C | 6 h | — |

> [!NOTE]
> Maintain strictly anhydrous and oxygen-free conditions to prevent catalyst deactivation.

> [!WARNING]
> Handle aryl halides inside a certified fume hood wearing nitrile gloves.
`;

export function getDefaultMarkdownTemplate(): string {
  return t('markdown.default_template', DEFAULT_MARKDOWN_TEMPLATE);
}

export interface LiveMarkdownViewportProps {
  docId: string;
}

export const LiveMarkdownViewport: React.FC<LiveMarkdownViewportProps> = ({ docId }) => {
  const { t: tr } = useTranslation();
  const store = useDocumentStore();
  const doc = store.getDocument(docId);

  const [content, setContent] = useState<string>(
    () => doc?.markdownContent || getDefaultMarkdownTemplate()
  );
  const [viewMode, setViewMode] = useState<'split' | 'edit' | 'preview'>(
    () => doc?.markdownMode || 'split'
  );
  const [isSaved, setIsSaved] = useState<boolean>(!(doc?.isDirty ?? true));
  const editorRef = useRef<HTMLTextAreaElement>(null);

  // Sync content with DocumentItem
  useEffect(() => {
    if (doc) {
      doc.markdownContent = content;
      doc.markdownMode = viewMode;
    }
  }, [content, viewMode, doc]);

  const handleContentChange = (newVal: string) => {
    setContent(newVal);
    setIsSaved(false);
    if (doc) {
      doc.isDirty = true;
      doc.markdownContent = newVal;
      store.notify();
    }
  };

  const handleSave = async () => {
    if (doc) {
      await store.saveCurrentFile(doc.id);
      setIsSaved(true);
      doc.isDirty = false;
      store.notify();
    }
  };

  // Quick insertion helpers
  const insertText = (snippet: string) => {
    const textarea = editorRef.current;
    if (!textarea) {
      handleContentChange(content + snippet);
      return;
    }
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const updated = content.substring(0, start) + snippet + content.substring(end);
    handleContentChange(updated);
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + snippet.length, start + snippet.length);
    }, 0);
  };

  const wordCount = useMemo(() => {
    return content.trim().split(/\s+/).filter(Boolean).length;
  }, [content]);

  const charCount = useMemo(() => {
    return content.length;
  }, [content]);

  const docTitle = doc?.fileName || 'Notebook.md';

  return (
    <div
      className="size-full flex flex-col bg-white overflow-hidden select-text"
      onPointerDownCapture={() => {
        if (docId && store.activeDocId !== docId) {
          store.setActiveDocument(docId);
        }
      }}
    >
      {/* 1. Header Action Bar */}
      <div className="h-9 px-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-xs select-none shrink-0">
        {/* Left: Document Identity & Snippet Insertions */}
        <div className="flex items-center gap-2 min-w-0">
          <FileText className="w-4 h-4 text-sky-600 shrink-0" />
          <span className="font-semibold text-slate-800 truncate text-[11px]">
            {docTitle}
          </span>
          <span className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-sky-100 text-sky-700 uppercase tracking-wider">
            {viewMode === 'split' ? 'Split' : viewMode === 'edit' ? 'Edit' : 'Preview'}
          </span>

          {/* Quick Insert Buttons (active when in Edit or Split mode) */}
          {viewMode !== 'preview' && (
            <div className="flex items-center gap-1 pl-3 border-l border-slate-200">
              <button
                onClick={() => insertText(`\n## ${tr('markdown.snippet_h2', 'Section Heading')}\n`)}
                className="p-1 rounded hover:bg-slate-200 text-slate-600 hover:text-slate-900 transition-colors flex items-center gap-0.5"
                title={tr('markdown.insert_h2', 'Insert Heading (H2)')}
              >
                <Heading2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => insertText(`**${tr('markdown.snippet_bold', 'Bold Text')}**`)}
                className="p-1 rounded hover:bg-slate-200 text-slate-600 hover:text-slate-900 transition-colors flex items-center gap-0.5"
                title={tr('markdown.insert_bold', 'Insert Bold Text')}
              >
                <Bold className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() =>
                  insertText(
                    '\n```chem\nCompound: Benzoic acid\nFormula: C7H6O2\nMW: 122.12 g/mol\nCAS: 65-85-0\nDescription: White monoclinic needles\n```\n'
                  )
                }
                className="p-1 rounded hover:bg-slate-200 text-slate-600 hover:text-slate-900 transition-colors flex items-center gap-0.5"
                title={tr('markdown.insert_chemcard', 'Insert ChemCard Block (```chem)')}
              >
                <Atom className="w-3.5 h-3.5 text-sky-600" />
              </button>
              <button
                onClick={() =>
                  insertText(
                    '\n| Step | Reagent | Equiv | Solvent | Temp | Time | Yield |\n|:---:|:---|:---:|:---:|:---:|:---:|:---:|\n| 1 | 4-Bromotoluene | 1.0 eq | Toluene | 80 °C | 6 h | 94.2% |\n'
                  )
                }
                className="p-1 rounded hover:bg-slate-200 text-slate-600 hover:text-slate-900 transition-colors flex items-center gap-0.5"
                title={tr('markdown.insert_table', 'Insert Reaction Table')}
              >
                <TableIcon className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Right: Word Count, View Mode Switcher & Save Status */}
        <div className="flex items-center gap-3 shrink-0">
          <span className="text-[11px] text-slate-400">
            {wordCount} {tr('common.words', 'words')} • {charCount} {tr('common.chars', 'chars')}
          </span>

          {/* Mode Switcher */}
          <div className="flex items-center bg-slate-200/80 p-0.5 rounded border border-slate-300/60">
            <button
              onClick={() => setViewMode('split')}
              className={`p-1 rounded text-xs transition-colors cursor-pointer ${
                viewMode === 'split' ? 'bg-white shadow-2xs text-sky-700 font-semibold' : 'text-slate-600 hover:text-slate-900'
              }`}
              title={tr('markdown.mode_split', 'Split View')}
            >
              <Columns2 className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setViewMode('edit')}
              className={`p-1 rounded text-xs transition-colors cursor-pointer ${
                viewMode === 'edit' ? 'bg-white shadow-2xs text-sky-700 font-semibold' : 'text-slate-600 hover:text-slate-900'
              }`}
              title={tr('markdown.mode_edit', 'Edit Only')}
            >
              <Edit3 className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setViewMode('preview')}
              className={`p-1 rounded text-xs transition-colors cursor-pointer ${
                viewMode === 'preview' ? 'bg-white shadow-2xs text-sky-700 font-semibold' : 'text-slate-600 hover:text-slate-900'
              }`}
              title={tr('markdown.mode_preview', 'Preview Only')}
            >
              <Eye className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Save Status Button */}
          {!isSaved ? (
            <button
              onClick={handleSave}
              className="flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium bg-amber-50 border border-amber-300 text-amber-700 hover:bg-amber-100 transition-colors cursor-pointer shadow-2xs"
              title={tr('markdown.save_hint', 'Save changes to disk')}
            >
              <Save className="w-3 h-3 text-amber-600" />
              <span>● {tr('markdown.unsaved_btn', 'Unsaved (Click to Save)')}</span>
            </button>
          ) : (
            <div className="flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium bg-slate-100 border border-slate-200 text-slate-500">
              <Check className="w-3 h-3 text-emerald-600" />
              <span>{tr('markdown.saved', 'Saved')}</span>
            </div>
          )}
        </div>
      </div>

      {/* 2. Main Dual-Pane Body */}
      <div className="flex-1 flex overflow-hidden min-h-0">
        {/* Left: Code Editor */}
        {viewMode !== 'preview' && (
          <div
            className={`h-full flex flex-col bg-slate-50/50 ${
              viewMode === 'split' ? 'w-1/2 border-r border-slate-200' : 'w-full'
            }`}
          >
            <textarea
              ref={editorRef}
              value={content}
              onChange={(e) => handleContentChange(e.target.value)}
              placeholder={tr('markdown.placeholder', 'Write reaction protocol or chemical notes (Markdown & ```chem cards)...')}
              className="size-full p-4 font-mono text-xs text-slate-800 bg-transparent resize-none focus:outline-hidden leading-relaxed"
              spellCheck={false}
            />
          </div>
        )}

        {/* Right: Live Dynamic GFM & ChemCard Preview */}
        {viewMode !== 'edit' && (
          <div
            className={`h-full overflow-y-auto p-6 ${
              viewMode === 'split' ? 'w-1/2' : 'w-full'
            } bg-white`}
          >
            <div className="max-w-3xl mx-auto">
              <DynamicMarkdownPreview content={content} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * Dynamic Markdown Preview Renderer with Callouts & Interactive ChemCards
 */
export const DynamicMarkdownPreview: React.FC<{ content: string }> = ({ content }) => {
  const lines = content.split('\n');
  const elements: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // 1. Fenced Code Block / Chem Block
    if (line.trim().startsWith('```')) {
      const lang = line.trim().slice(3).trim();
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      const codeString = codeLines.join('\n');

      if (lang === 'chem') {
        elements.push(<InteractiveChemCard key={`chem-${i}`} rawContent={codeString} />);
      } else {
        elements.push(<CodeSnippetBlock key={`code-${i}`} code={codeString} lang={lang} />);
      }
      i++;
      continue;
    }

    // 2. Headings (H1 to H6)
    if (line.startsWith('# ')) {
      elements.push(
        <h1 key={i} className="text-xl font-bold text-slate-900 tracking-tight mt-6 mb-3 pb-2 border-b border-slate-200">
          {renderInlineSpans(line.slice(2))}
        </h1>
      );
      i++;
      continue;
    }
    if (line.startsWith('## ')) {
      elements.push(
        <h2 key={i} className="text-base font-bold text-slate-800 tracking-tight mt-5 mb-2 pb-1 border-b border-slate-100 flex items-center gap-2">
          <span className="w-1.5 h-4 bg-sky-500 rounded-xs" />
          {renderInlineSpans(line.slice(3))}
        </h2>
      );
      i++;
      continue;
    }
    if (line.startsWith('### ')) {
      elements.push(
        <h3 key={i} className="text-sm font-semibold text-slate-800 mt-4 mb-1.5">
          {renderInlineSpans(line.slice(4))}
        </h3>
      );
      i++;
      continue;
    }
    if (line.startsWith('#### ')) {
      elements.push(
        <h4 key={i} className="text-xs font-bold text-slate-700 uppercase tracking-wider mt-3 mb-1">
          {renderInlineSpans(line.slice(5))}
        </h4>
      );
      i++;
      continue;
    }

    // 3. Horizontal Rule
    if (line.trim() === '---' || line.trim() === '***') {
      elements.push(<hr key={i} className="border-t border-slate-200 my-5" />);
      i++;
      continue;
    }

    // 4. GitHub-style Callouts / Blockquotes
    if (line.startsWith('> ')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].startsWith('> ')) {
        quoteLines.push(lines[i].slice(2).trim());
        i++;
      }
      elements.push(renderCalloutBlock(quoteLines, `callout-${i}`));
      continue;
    }

    // 5. GFM Tables
    if (line.includes('|') && lines[i + 1] && lines[i + 1].includes('|') && lines[i + 1].includes('-')) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].includes('|')) {
        tableLines.push(lines[i]);
        i++;
      }
      elements.push(renderTableBlock(tableLines, `table-${i}`));
      continue;
    }

    // 6. Ordered Lists
    if (/^\d+\.\s/.test(line.trim())) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s/, ''));
        i++;
      }
      elements.push(
        <ol key={`ol-${i}`} className="list-decimal pl-5 my-2.5 space-y-1 text-xs text-slate-600">
          {items.map((item, idx) => (
            <li key={idx} className="leading-relaxed">
              {renderInlineSpans(item)}
            </li>
          ))}
        </ol>
      );
      continue;
    }

    // 7. Unordered / Task Lists
    if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
      const listItems: { text: string; task?: boolean; checked?: boolean }[] = [];
      while (i < lines.length && (lines[i].trim().startsWith('- ') || lines[i].trim().startsWith('* '))) {
        const raw = lines[i].trim().slice(2);
        const taskMatch = raw.match(/^\[([ xX])\]\s+(.*)/);
        if (taskMatch) {
          listItems.push({
            text: taskMatch[2],
            task: true,
            checked: taskMatch[1].toLowerCase() === 'x',
          });
        } else {
          listItems.push({ text: raw });
        }
        i++;
      }
      elements.push(
        <ul key={`ul-${i}`} className="my-2.5 space-y-1 text-xs text-slate-600">
          {listItems.map((item, idx) => (
            <li key={idx} className={`leading-relaxed flex items-start gap-2 ${item.task ? '' : 'list-disc ml-5'}`}>
              {item.task && (
                <input
                  type="checkbox"
                  checked={item.checked}
                  readOnly
                  className="mt-0.5 rounded text-sky-600 focus:ring-0 pointer-events-none"
                />
              )}
              <span className={item.checked ? 'line-through text-slate-400' : ''}>
                {renderInlineSpans(item.text)}
              </span>
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // 8. Plain Paragraphs
    if (line.trim().length > 0) {
      elements.push(
        <p key={i} className="text-xs text-slate-600 leading-relaxed my-2">
          {renderInlineSpans(line)}
        </p>
      );
    }

    i++;
  }

  return <div className="space-y-1">{elements}</div>;
};

/**
 * Interactive Molecular ChemCard (aligned 1:1 with GPUI's card_render.rs)
 */
export const InteractiveChemCard: React.FC<{ rawContent: string }> = ({ rawContent }) => {
  const fields = useMemo(() => {
    const map = new Map<string, string>();
    for (const l of rawContent.split('\n')) {
      const colon = l.indexOf(':');
      if (colon > 0) {
        const k = l.slice(0, colon).trim().toLowerCase();
        const v = l.slice(colon + 1).trim();
        map.set(k, v);
      }
    }
    return {
      compound: map.get('compound') || 'Unknown Compound',
      formula: map.get('formula') || '—',
      mw: map.get('mw') || '—',
      cas: map.get('cas') || undefined,
      description: map.get('description') || undefined,
    };
  }, [rawContent]);

  const handleOpenInCad = () => {
    for (const d of documentStore.documents.values()) {
      if (
        d.surfaceKind === 'canvas' &&
        (d.fileName === `${fields.compound}.cdxml` || d.metadata.title === fields.compound)
      ) {
        documentStore.setActiveDocument(d.id);
        workbenchLayoutStore.openDocument(d.id);
        return;
      }
    }

    const docId = documentStore.createNewDocument('canvas');
    const doc = documentStore.getDocument(docId);
    if (doc) {
      doc.fileName = `${fields.compound}.cdxml`;
      doc.metadata.title = fields.compound;
    }
    workbenchLayoutStore.openDocument(docId);
    void documentStore.applyRingTool('ring_benzene', { type: 'BlankSpace', id: [250, 250] }, 0, 1.0, docId);
  };

  return (
    <div className="my-3 rounded-xl border border-sky-200/90 bg-sky-50/40 p-4 shadow-2xs hover:shadow-xs transition-shadow">
      <div className="flex items-center justify-between pb-2 mb-2 border-b border-sky-100">
        <div className="flex items-center gap-2">
          <div className="p-1 rounded-md bg-sky-500 text-white shadow-2xs">
            <Atom className="w-3.5 h-3.5" />
          </div>
          <span className="text-xs font-bold text-sky-900 tracking-tight">
            {fields.compound}
          </span>
          <span className="text-[10px] font-medium px-1.5 py-0.2 rounded bg-sky-100 text-sky-700">
            {t('markdown.chemcard_badge', 'ChemCard')}
          </span>
        </div>

        <button
          onClick={handleOpenInCad}
          className="flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold bg-white border border-sky-300 text-sky-700 hover:bg-sky-600 hover:text-white hover:border-transparent transition-all shadow-2xs cursor-pointer group"
          title={t('markdown.open_in_cad_hint', 'Open and edit molecule in 2D CAD canvas')}
        >
          <ExternalLink className="w-3 h-3 group-hover:scale-110 transition-transform" />
          <span>{t('markdown.open_in_cad', 'Open in CAD')}</span>
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
        <div className="bg-white/80 p-2 rounded-lg border border-sky-100/80">
          <span className="text-[10px] text-slate-400 block font-medium">{t('analysis.formula', 'Formula')}</span>
          <span className="font-mono font-bold text-slate-800 text-xs">{fields.formula}</span>
        </div>
        <div className="bg-white/80 p-2 rounded-lg border border-sky-100/80">
          <span className="text-[10px] text-slate-400 block font-medium">{t('analysis.mw', 'MW')}</span>
          <span className="font-mono font-bold text-slate-800 text-xs">{fields.mw}</span>
        </div>
        {fields.cas && (
          <div className="bg-white/80 p-2 rounded-lg border border-sky-100/80">
            <span className="text-[10px] text-slate-400 block font-medium">CAS</span>
            <span className="font-mono font-bold text-slate-800 text-xs">{fields.cas}</span>
          </div>
        )}
        {fields.description && (
          <div className="bg-white/80 p-2 rounded-lg border border-sky-100/80 col-span-2">
            <span className="text-[10px] text-slate-400 block font-medium">{t('markdown.description_label', 'Description')}</span>
            <span className="text-slate-700 text-xs leading-tight line-clamp-2">{fields.description}</span>
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * Render Callout Alert Blocks or Standard Blockquotes
 */
function renderCalloutBlock(lines: string[], key: string): React.ReactNode {
  const firstLine = lines[0] || '';
  const match = firstLine.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]/i);

  if (!match) {
    return (
      <blockquote
        key={key}
        className="my-3 pl-3.5 border-l-3 border-slate-300 text-slate-600 italic bg-slate-50/40 py-1 rounded-r space-y-1"
      >
        {lines.map((l, idx) => (
          <p key={idx} className="text-xs leading-relaxed">
            {renderInlineSpans(l)}
          </p>
        ))}
      </blockquote>
    );
  }

  const kind = match[1].toLowerCase();
  const contentLines = [
    firstLine.replace(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]/i, '').trim(),
    ...lines.slice(1),
  ].filter(Boolean);

  const styles: Record<string, { border: string; bg: string; text: string; icon: React.ReactNode; label: string }> = {
    note: {
      border: 'border-sky-500',
      bg: 'bg-sky-50/60',
      text: 'text-sky-900',
      icon: <Info className="w-4 h-4 text-sky-600" />,
      label: 'NOTE',
    },
    tip: {
      border: 'border-emerald-500',
      bg: 'bg-emerald-50/60',
      text: 'text-emerald-900',
      icon: <Lightbulb className="w-4 h-4 text-emerald-600" />,
      label: 'TIP',
    },
    important: {
      border: 'border-purple-500',
      bg: 'bg-purple-50/60',
      text: 'text-purple-900',
      icon: <AlertCircle className="w-4 h-4 text-purple-600" />,
      label: 'IMPORTANT',
    },
    warning: {
      border: 'border-amber-500',
      bg: 'bg-amber-50/60',
      text: 'text-amber-900',
      icon: <AlertTriangle className="w-4 h-4 text-amber-600" />,
      label: 'WARNING',
    },
    caution: {
      border: 'border-rose-500',
      bg: 'bg-rose-50/60',
      text: 'text-rose-900',
      icon: <AlertCircle className="w-4 h-4 text-rose-600" />,
      label: 'CAUTION',
    },
  };

  const style = styles[kind] || styles.note;

  return (
    <div key={key} className={`my-3 p-3.5 rounded-r-xl border-l-4 ${style.border} ${style.bg} space-y-1`}>
      <div className="flex items-center gap-1.5 font-bold text-xs uppercase tracking-wider mb-1">
        {style.icon}
        <span className={style.text}>{style.label}</span>
      </div>
      <div className="text-xs text-slate-700 leading-relaxed pl-5 space-y-1">
        {contentLines.map((l, idx) => (
          <p key={idx}>{renderInlineSpans(l)}</p>
        ))}
      </div>
    </div>
  );
}

/**
 * Render GFM Tables
 */
function renderTableBlock(lines: string[], key: string): React.ReactNode {
  const parseRow = (line: string) => {
    return line
      .split('|')
      .slice(1, -1)
      .map((c) => c.trim());
  };

  const headers = parseRow(lines[0]);
  const rows = lines.slice(2).map(parseRow);

  return (
    <div key={key} className="my-3 overflow-x-auto rounded-lg border border-slate-200">
      <table className="w-full text-xs text-left border-collapse">
        <thead className="bg-slate-50 border-b border-slate-200 text-slate-700 font-semibold">
          <tr>
            {headers.map((h, idx) => (
              <th key={idx} className="px-3 py-2 border-r last:border-r-0 border-slate-200">
                {renderInlineSpans(h)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {rows.map((row, rIdx) => (
            <tr key={rIdx} className={rIdx % 2 === 1 ? 'bg-slate-50/50' : 'bg-white'}>
              {row.map((cell, cIdx) => (
                <td key={cIdx} className="px-3 py-1.5 border-r last:border-r-0 border-slate-100 text-slate-600">
                  {renderInlineSpans(cell)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * Render Code Snippet with Copy Button
 */
const CodeSnippetBlock: React.FC<{ code: string; lang?: string }> = ({ code, lang }) => {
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
          className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
        >
          {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
          <span>{copied ? t('common.copied', 'Copied') : t('common.copy', 'Copy')}</span>
        </button>
      </div>
      <pre className="p-3.5 overflow-x-auto text-xs font-mono text-slate-200 leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
};

/**
 * Inline formatting helper (supports **bold**, *italic*, ~~strikethrough~~, and `inline code`)
 */
function renderInlineSpans(text: string): React.ReactNode {
  const parts = text.split(/(\*\*.*?\*\*|`.*?`|~~.*?~~|\*[^*\n]+?\*)/g);

  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length >= 4) {
      return (
        <strong key={index} className="font-semibold text-slate-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
      return (
        <code
          key={index}
          className="px-1.5 py-0.5 mx-0.5 rounded bg-slate-100 text-sky-700 font-mono text-[11px] border border-slate-200"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('~~') && part.endsWith('~~') && part.length >= 4) {
      return (
        <del key={index} className="line-through text-slate-400">
          {part.slice(2, -2)}
        </del>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length >= 2) {
      return (
        <em key={index} className="italic text-slate-800">
          {part.slice(1, -1)}
        </em>
      );
    }
    return part;
  });
}
