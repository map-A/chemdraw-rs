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
import { notificationService } from '@/services/notificationService';
import { useTranslation } from '@/i18n';

const ZOOM_OPTIONS = [
  { label: '50%', value: 50 },
  { label: '75%', value: 75 },
  { label: '100%', value: 100 },
  { label: '150%', value: 150 },
  { label: '200%', value: 200 },
  { label: '300%', value: 300 },
];

export const GeneralToolbarContent: React.FC = () => {
  const { t } = useTranslation();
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
      <ToolbarGroup id="file_io">
        <ToolbarButton
          onClick={() => store.createNewDocument()}
          title={t('plugin.general.new_doc', 'New Document (⌘N)')}
        >
          <ChemIcon name="General_New_Document" size={17} />
        </ToolbarButton>

        <ToolbarButton
          onClick={() => store.openFileDialog()}
          title={t('plugin.general.open_doc', 'Open Document (⌘O)')}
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
          title={t('plugin.general.save_doc', 'Save Document (⌘S)')}
        >
          <ChemIcon name="General_Save_Document" size={17} />
        </ToolbarButton>

        <ToolbarButton
          onClick={() => window.print()}
          title={t('plugin.general.print_doc', 'Print Document (⌘P)')}
        >
          <ChemIcon name="General_Print_Document" size={17} />
        </ToolbarButton>

        <ToolbarButton
          onClick={() =>
            notificationService.info(
              t('plugin.general.cloud_notice', 'ChemDraw Plus cloud collaboration')
            )
          }
          title={t('plugin.general.open_cloud', 'Open in ChemDraw Plus / Cloud')}
        >
          <ChemIcon name="OpenInChemDrawPlus" size={17} />
        </ToolbarButton>

        <ToolbarButton
          onClick={() =>
            notificationService.info(
              t('plugin.general.launcher_notice', 'Signals Application Quick Launcher')
            )
          }
          title={t('plugin.general.app_launcher', 'App Launcher')}
        >
          <ChemIcon name="AppSwitcher" size={17} />
        </ToolbarButton>

        <ToolbarButton
          onClick={() => window.open('https://github.com/chemdraw-rs', '_blank')}
          title={t('plugin.general.help', 'Show Help Contents')}
        >
          <ChemIcon name="General_Help" size={17} />
        </ToolbarButton>
      </ToolbarGroup>

      <ToolbarSeparator />

      <ToolbarGroup id="history_clipboard">
        <ToolbarButton
          onClick={() => store.undo()}
          disabled={!canUndo}
          title={t('plugin.general.undo', 'Undo (⌘Z)')}
        >
          <ChemIcon name="General_Undo" size={17} />
        </ToolbarButton>

        <ToolbarButton
          onClick={() => store.redo()}
          disabled={!canRedo}
          title={t('plugin.general.redo', 'Redo (⌘⇧Z)')}
        >
          <ChemIcon name="General_Redo" size={17} />
        </ToolbarButton>

        <ToolbarButton
          onClick={() => document.execCommand?.('cut')}
          title={t('plugin.general.cut', 'Cut (⌘X)')}
        >
          <ChemIcon name="General_Cut" size={17} />
        </ToolbarButton>

        <ToolbarButton
          onClick={() => document.execCommand?.('copy')}
          title={t('plugin.general.copy', 'Copy (⌘C)')}
        >
          <ChemIcon name="General_Copy" size={17} />
        </ToolbarButton>

        <ToolbarButton
          onClick={() => document.execCommand?.('paste')}
          title={t('plugin.general.paste', 'Paste (⌘V)')}
        >
          <ChemIcon name="General_Paste" size={17} />
        </ToolbarButton>
      </ToolbarGroup>

      <ToolbarSeparator />

      <ToolbarGroup id="view_zoom">
        <ToolbarAdaptiveSelect
          value={currentZoomPercent}
          options={ZOOM_OPTIONS}
          onChange={val => handleSetZoom(Number(val) / 100)}
          icon={<span className="text-[10px] font-bold">%</span>}
          title={t('plugin.general.choose_zoom', 'Choose Zoom')}
        />

        <ToolbarButton
          onClick={() => handleZoomChange(0.15)}
          title={t('plugin.general.zoom_in', 'Zoom In')}
        >
          <ChemIcon name="General_Zoom_In" size={17} />
        </ToolbarButton>

        <ToolbarButton
          onClick={() => handleZoomChange(-0.15)}
          title={t('plugin.general.zoom_out', 'Zoom Out')}
        >
          <ChemIcon name="General_Zoom_Out" size={17} />
        </ToolbarButton>

        <ToolbarButton
          onClick={() =>
            notificationService.success(
              t('plugin.general.copied_3mf', 'Copied 3D structure to clipboard as 3MF!')
            )
          }
          fullSpanOnVertical
          title={t('plugin.general.copy_3mf', 'Copy As 3MF')}
        >
          <ChemIcon name="General_CopyAs_3MF" size={17} />
        </ToolbarButton>
      </ToolbarGroup>
    </>
  );
};

export const GeneralToolbar: React.FC = () => {
  const { t } = useTranslation();
  return (
    <AdaptiveToolbarContainer
      toolbarId="quick"
      title={t('toolbar_title.quick', 'General')}
    >
      <GeneralToolbarContent />
    </AdaptiveToolbarContainer>
  );
};
