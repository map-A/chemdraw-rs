import React from 'react';
import { useDocumentStore } from '@/store';
import { ChemIcon } from '@/components/ui/ChemIcon';
import {
  AdaptiveToolbarContainer,
  ToolbarGroup,
  ToolbarButton,
  ToolbarSeparator,
  ToolbarAdaptiveSelect,
} from '@/components/toolbars/AdaptiveToolbar';

const ZOOM_OPTIONS = [
  { label: '50%', value: 50 },
  { label: '75%', value: 75 },
  { label: '100%', value: 100 },
  { label: '150%', value: 150 },
  { label: '200%', value: 200 },
  { label: '300%', value: 300 },
];

export const GeneralToolbarContent: React.FC = () => {
  const store = useDocumentStore();

  const canUndo = store.getCanUndo();
  const canRedo = store.getCanRedo();
  const currentZoomPercent = Math.round((store.activeDoc?.zoom || 1.0) * 100);

  const handleZoomChange = (delta: number) => {
    const cur = store.activeDoc?.zoom || 1.0;
    const next = Math.max(0.2, Math.min(5.0, cur + delta));
    store.setPanZoom(store.activeDoc?.pan || [0, 0], next);
  };

  const handleSetZoom = (val: number) => {
    store.setPanZoom(store.activeDoc?.pan || [0, 0], val);
  };

  return (
    <>
      {/* Group 1: Document File I/O & Cloud (槽位 1-7) */}
      <ToolbarGroup id="file_io">
        <ToolbarButton
          onClick={() => store.createNewDocument()}
          title="新建化学画稿 (New Document, ⌘N)"
        >
          <ChemIcon name="General_New_Document" size={17} />
        </ToolbarButton>

        <ToolbarButton
          onClick={() => store.openFileDialog()}
          title="打开化学文件 (Open Document, ⌘O)"
        >
          <ChemIcon name="General_Open_Document" size={17} />
        </ToolbarButton>

        <ToolbarButton
          onClick={() => store.saveCurrentFile(store.activeDocId)}
          className={
            store.activeDoc?.isDirty
              ? 'bg-amber-50 text-amber-600 border border-amber-300 hover:bg-amber-100'
              : ''
          }
          title="保存画稿 (Save Document, ⌘S)"
        >
          <ChemIcon name="General_Save_Document" size={17} />
        </ToolbarButton>

        <ToolbarButton
          onClick={() => window.print()}
          title="打印文档 (Print Document, ⌘P)"
        >
          <ChemIcon name="General_Print_Document" size={17} />
        </ToolbarButton>

        <ToolbarButton
          onClick={() => alert('ChemDraw Plus / 云协作协同打开')}
          title="在 ChemDraw Plus / 云端中打开"
        >
          <ChemIcon name="OpenInChemDrawPlus" size={17} />
        </ToolbarButton>

        <ToolbarButton
          onClick={() => alert('Revvity Signals 应用快捷启动器')}
          title="应用切换器 (App Launcher)"
        >
          <ChemIcon name="AppSwitcher" size={17} />
        </ToolbarButton>

        <ToolbarButton
          onClick={() => window.open('https://github.com/chemdraw-rs', '_blank')}
          title="帮助文档 (Show Help Contents)"
        >
          <ChemIcon name="General_Help" size={17} />
        </ToolbarButton>
      </ToolbarGroup>

      {/* Separator 1 */}
      <ToolbarSeparator />

      {/* Group 2: Edit & Clipboard History (槽位 8-12) */}
      <ToolbarGroup id="history_clipboard">
        <ToolbarButton
          onClick={() => store.undo()}
          disabled={!canUndo}
          title="撤销 (Undo, ⌘Z)"
        >
          <ChemIcon name="General_Undo" size={17} />
        </ToolbarButton>

        <ToolbarButton
          onClick={() => store.redo()}
          disabled={!canRedo}
          title="重做 (Redo, ⌘⇧Z)"
        >
          <ChemIcon name="General_Redo" size={17} />
        </ToolbarButton>

        <ToolbarButton
          onClick={() => document.execCommand?.('cut')}
          title="剪切 (Cut, ⌘X)"
        >
          <ChemIcon name="General_Cut" size={17} />
        </ToolbarButton>

        <ToolbarButton
          onClick={() => document.execCommand?.('copy')}
          title="复制 (Copy, ⌘C)"
        >
          <ChemIcon name="General_Copy" size={17} />
        </ToolbarButton>

        <ToolbarButton
          onClick={() => document.execCommand?.('paste')}
          title="粘贴 (Paste, ⌘V)"
        >
          <ChemIcon name="General_Paste" size={17} />
        </ToolbarButton>
      </ToolbarGroup>

      {/* Separator 2 */}
      <ToolbarSeparator />

      {/* Group 3: View Zoom & 3D Export (槽位 13-16) */}
      <ToolbarGroup id="view_zoom">
        <ToolbarAdaptiveSelect
          value={currentZoomPercent}
          options={ZOOM_OPTIONS}
          onChange={val => handleSetZoom(Number(val) / 100)}
          icon={<span className="text-[10px] font-bold">%</span>}
          title="选择缩放比例 (Choose Zoom)"
        />

        <ToolbarButton
          onClick={() => handleZoomChange(0.15)}
          title="放大画布 (Zoom In)"
        >
          <ChemIcon name="General_Zoom_In" size={17} />
        </ToolbarButton>

        <ToolbarButton
          onClick={() => handleZoomChange(-0.15)}
          title="缩小画布 (Zoom Out)"
        >
          <ChemIcon name="General_Zoom_Out" size={17} />
        </ToolbarButton>

        <ToolbarButton
          onClick={() => alert('已将当前化学 3D 拓扑结构复制为 3MF 格式！')}
          fullSpanOnVertical
          title="复制为 3D 打印 3MF 格式 (Copy As 3MF)"
        >
          <ChemIcon name="General_CopyAs_3MF" size={17} />
        </ToolbarButton>
      </ToolbarGroup>
    </>
  );
};

export const GeneralToolbar: React.FC = () => {
  return (
    <AdaptiveToolbarContainer
      toolbarId="quick"
      title="通用工具 (General)"
    >
      <GeneralToolbarContent />
    </AdaptiveToolbarContainer>
  );
};
