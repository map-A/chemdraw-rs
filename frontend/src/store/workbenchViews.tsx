import React from 'react';
import {
  Files,
  Search,
  Terminal,
  AlertCircle,
  FileText,
  SlidersHorizontal,
  Puzzle,
} from 'lucide-react';
import { ExplorerPanel } from '../components/panels/ExplorerPanel';
import { SearchPanel } from '../components/panels/SearchPanel';
import { TerminalPanel } from '../components/panels/TerminalPanel';
import { ProblemsPanel } from '../components/panels/ProblemsPanel';
import { OutputPanel } from '../components/panels/OutputPanel';
import { featureRegistry } from '../plugin/featureRegistry';
import { t } from '../i18n';

export interface ViewMeta {
  id: string;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
}

export function getViewMeta(viewId: string): ViewMeta {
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
    case 'inspector':
      return {
        id: 'inspector',
        title: t('sidebar.properties_inspector', 'Inspector'),
        icon: SlidersHorizontal,
      };
    default:
      return {
        id: viewId,
        title: viewId.toUpperCase(),
        icon: Puzzle,
      };
  }
}

export function renderViewContent(viewId: string): React.ReactNode {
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
