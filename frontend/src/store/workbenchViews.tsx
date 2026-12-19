import React from 'react';
import {
  Files,
  Search,
  Terminal,
  AlertCircle,
  FileText,
  SlidersHorizontal,
  Puzzle,
  Atom,
  BookOpen,
  Image as ImageIcon,
  FileCode,
  FileArchive,
} from 'lucide-react';
import { ExplorerPanel } from '../components/panels/ExplorerPanel';
import { SearchPanel } from '../components/panels/SearchPanel';
import { TerminalPanel } from '../components/panels/TerminalPanel';
import { ProblemsPanel } from '../components/panels/ProblemsPanel';
import { OutputPanel } from '../components/panels/OutputPanel';
import { InfiniteCanvas } from '../canvas/InfiniteCanvas';
import { LiveMarkdownViewport } from '../components/markdown';
import { ReadonlyFileViewport } from '../components/common/ReadonlyFileViewport';
import { featureRegistry } from '../plugin/featureRegistry';
import { documentStore } from './documentStore';
import { resolveContextualInspectorTitle } from './contextualInspectorTitle';
import { t } from '../i18n';

export interface ViewMeta {
  id: string;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  isDocument?: boolean;
  isPreview?: boolean;
  isMissingOnDisk?: boolean;
}

export function getViewMeta(viewId: string): ViewMeta {
  if (viewId.startsWith('doc_')) {
    const docId = viewId.replace('doc_', '');
    const doc = documentStore.getDocument(docId);
    const title = doc ? `${doc.fileName}${doc.isDirty ? '*' : ''}` : `Document ${docId}`;
    const isMd = doc?.surfaceKind === 'markdown' || doc?.fileName?.endsWith('.md') || doc?.fileName?.endsWith('.markdown');
    const isReadonly = doc?.surfaceKind === 'readonly_preview';
    let docIcon: React.ComponentType<{ className?: string }> = Atom;
    if (isReadonly) {
      const kind = doc?.readonlyPreview?.kind;
      docIcon = kind === 'image' ? ImageIcon : kind === 'text' ? FileCode : FileArchive;
    } else if (isMd) {
      docIcon = FileText;
    }
    return {
      id: viewId,
      title,
      icon: docIcon,
      isDocument: true,
      isPreview: Boolean(doc?.isPreview),
      isMissingOnDisk: Boolean(doc?.isMissingOnDisk),
    };
  }

  switch (viewId) {
    case 'explorer':
      return {
        id: 'explorer',
        title: t('sidebar.explorer', 'Explorer'),
        icon: Files,
      };
    case 'search':
      return {
        id: 'search',
        title: t('sidebar.search', 'Search'),
        icon: Search,
      };
    case 'terminal':
      return {
        id: 'terminal',
        title: t('panel.terminal', 'Terminal'),
        icon: Terminal,
      };
    case 'jupyter':
      return {
        id: 'jupyter',
        title: t('view_title.jupyter', 'Jupyter Notebook'),
        icon: BookOpen,
      };
    case 'problems':
      return {
        id: 'problems',
        title: t('panel.problems', 'Problems'),
        icon: AlertCircle,
      };
    case 'output':
      return {
        id: 'output',
        title: t('panel.output', 'Output'),
        icon: FileText,
      };
    case 'inspector': {
      const contextualTitle = resolveContextualInspectorTitle({
        atomCount: documentStore.selectedAtomIds.size,
        bondCount: documentStore.selectedBondIds.size,
        textCount: documentStore.selectedTextIds.size,
        arrowCount: documentStore.selectedArrowIds.size,
        bracketCount: documentStore.selectedBracketIds.size,
        shapeCount: documentStore.selectedShapeIds.size,
      });

      return {
        id: 'inspector',
        title: contextualTitle,
        icon: SlidersHorizontal,
      };
    }
    default:
      return {
        id: viewId,
        title: t(`view_title.${viewId}`, viewId.toUpperCase()),
        icon: Puzzle,
      };
  }
}

export function renderViewContent(viewId: string): React.ReactNode {
  if (viewId.startsWith('doc_')) {
    const docId = viewId.replace('doc_', '');
    const doc = documentStore.getDocument(docId);
    if (doc?.surfaceKind === 'readonly_preview') {
      return (
        <div key={viewId} className="size-full overflow-hidden bg-slate-50">
          <ReadonlyFileViewport docId={docId} />
        </div>
      );
    }
    const isMd = doc?.surfaceKind === 'markdown' || doc?.fileName?.endsWith('.md') || doc?.fileName?.endsWith('.markdown');
    if (isMd) {
      return (
        <div key={viewId} className="size-full overflow-hidden bg-slate-900">
          <LiveMarkdownViewport docId={docId} />
        </div>
      );
    }
    return (
      <div key={viewId} className="size-full overflow-hidden bg-white">
        <InfiniteCanvas key={viewId} docId={docId} />
      </div>
    );
  }

  switch (viewId) {
    case 'explorer':
      return <ExplorerPanel />;
    case 'search':
      return <SearchPanel />;
    case 'terminal':
      return <TerminalPanel />;
    case 'problems':
      return <ProblemsPanel />;
    case 'output':
      return <OutputPanel />;
    case 'inspector': {
      const PluginInspector = featureRegistry.getPanel('inspector');
      if (PluginInspector) {
        return <PluginInspector />;
      }
      return (
        <div className="p-4 text-xs text-slate-500 italic">
          {t('sidebar.no_selection', 'Select an object to inspect properties')}
        </div>
      );
    }
    default: {
      const PluginComp = featureRegistry.getPanel(viewId);
      if (PluginComp) {
        return <PluginComp />;
      }
      return (
        <div className="p-4 text-xs text-slate-400 italic">
          {t('common.view_not_found', 'View [{viewId}] not registered', { viewId })}
        </div>
      );
    }
  }
}
