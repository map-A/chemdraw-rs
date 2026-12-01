import React from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import { useToolboxStore } from '@/store/toolboxStore';
import { Square, Circle, Minus, Type } from 'lucide-react';
import { useTranslation } from '@/i18n';

export const DrawingElementsToolbar: React.FC = () => {
  const { t } = useTranslation();
  const store = useDocumentStore();
  const toolbox = useToolboxStore();
  const toolbarConfig = toolbox.getToolbar('drawing_elements');

  const tools = [
    { id: 'rect', tool: 'marquee', title: t('plugin.drawing.rectangle', 'Rectangle'), icon: <Square className="w-3.5 h-3.5" /> },
    { id: 'circle', tool: 'lasso', title: t('plugin.drawing.circle', 'Oval / Circle'), icon: <Circle className="w-3.5 h-3.5" /> },
    { id: 'line', tool: 'bond_single', title: t('plugin.drawing.line', 'Line Segment'), icon: <Minus className="w-3.5 h-3.5" /> },
    { id: 'text', tool: 'text', title: t('plugin.drawing.text', 'Text Label'), icon: <Type className="w-3.5 h-3.5" /> },
  ] as const;

  const curWidth = toolbarConfig?.size?.width ?? 132;
  const currentCols = Math.max(1, Math.min(tools.length, Math.round((curWidth - 4) / 32)));

  return (
    <DockableToolbarFrame
      toolbarId="drawing_elements"
      title={t('toolbar_title.drawing_elements', 'Drawing Elements')}
      defaultWidth={132}
      minWidth={36}
      contentClassName="p-0 overflow-hidden"
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${currentCols}, 28px)`,
          gap: '4px',
          padding: '3px',
        }}
        className="w-full h-full select-none items-start content-start overflow-hidden"
      >
        {tools.map(item => {
          const isActive = store.activeTool === item.tool;
          return (
            <button
              key={item.id}
              onClick={() => store.setActiveTool(item.tool)}
              className={`w-7 h-7 rounded-md border flex items-center justify-center transition-all cursor-pointer ${
                isActive
                  ? 'bg-slate-200 text-slate-900 border-slate-300/80 shadow-xs font-medium'
                  : 'border-transparent text-slate-700 hover:bg-slate-100 hover:text-slate-900 active:bg-slate-200/80'
              }`}
              title={item.title}
            >
              {item.icon}
            </button>
          );
        })}
      </div>
    </DockableToolbarFrame>
  );
};
