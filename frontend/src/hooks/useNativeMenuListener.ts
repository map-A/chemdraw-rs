import { useEffect } from 'react';
import { listen } from '@tauri-apps/api/event';
import { moleculeStore } from '../store/moleculeStore';
import { toolboxStore } from '../store/toolboxStore';
import { syncMenuChecked, isTauri } from '../api/chemApi';

// Module-level singleton state to prevent duplicate registration in React StrictMode
let hasRegisteredListener = false;
let lastProcessedAction = '';
let lastProcessedTime = 0;

export function useNativeMenuListener() {
  useEffect(() => {
    // Initial sync of checkmarks with native menu
    const syncInitial = () => {
      syncMenuChecked('toggle_activity_bar', toolboxStore.activityBarVisible);
      syncMenuChecked('toggle_status_bar', toolboxStore.statusBarVisible);
      syncMenuChecked('toggle_tools', toolboxStore.chemToolsVisible);
      syncMenuChecked('toggle_quick_toolbar', toolboxStore.quickToolbarVisible);
      syncMenuChecked('toggle_sidebar', true);
      syncMenuChecked('toggle_inspector', false);
      syncMenuChecked('toggle_panel', false);
    };
    syncInitial();
    setTimeout(syncInitial, 350);

    // Register native menu listener exactly once
    if (!hasRegisteredListener) {
      hasRegisteredListener = true;
      listen<any>('menu-event', (event) => {
        const payload = event.payload;
        const action = typeof payload === 'string'
          ? payload
          : payload?.id || payload?.[0] || String(payload);

        const now = Date.now();
        if (action === lastProcessedAction && now - lastProcessedTime < 250) {
          return;
        }
        lastProcessedAction = action;
        lastProcessedTime = now;

        switch (action) {
          // File Menu
          case 'new':
          case 'clear_canvas':
            moleculeStore.createNewDocument();
            break;
            case 'open':
              moleculeStore.openFileDialog();
              break;
            case 'open_folder':
              moleculeStore.openFolderDialog();
              break;
            case 'save':
              moleculeStore.saveCurrentFile();
              break;
            case 'save_as':
              moleculeStore.saveCurrentFileAs();
              break;
            case 'save_all':
              moleculeStore.saveCurrentFile();
              break;
            case 'template_acs':
              moleculeStore.loadTemplate('acs');
              break;
            case 'template_nature':
              moleculeStore.loadTemplate('nature');
              break;
            case 'template_rsc':
              moleculeStore.loadTemplate('rsc');
              break;
            case 'template_reaction':
              moleculeStore.loadTemplate('reaction');
              break;
            case 'recent_benzene':
              moleculeStore.loadPreset('benzene');
              break;
            case 'recent_aspirin':
              moleculeStore.loadPreset('aspirin');
              break;
            case 'recent_mechanism':
              moleculeStore.loadPreset('ethanol');
              break;
            case 'recent_graphene':
              moleculeStore.loadBenchmark('graphene');
              break;
            case 'export_cdxml':
              moleculeStore.exportAndSave('cdxml');
              break;
            case 'export_cdx':
              moleculeStore.exportAndSave('cdx');
              break;
            case 'export_xcdx':
              moleculeStore.exportAndSave('xcdx');
              break;
            case 'export_mol':
              moleculeStore.exportAndSave('mol');
              break;
            case 'export_svg':
              moleculeStore.exportAndSave('svg');
              break;
            case 'export_png':
              moleculeStore.exportAndSave('png');
              break;
            case 'export_pdf':
              moleculeStore.exportAndSave('pdf');
              break;
            case 'print':
              window.print();
              break;
            // Edit
            case 'undo':
              moleculeStore.undo();
              break;
            case 'redo':
              moleculeStore.redo();
              break;
            case 'select_all':
              moleculeStore.selectAll();
              break;
            case 'copy_smiles':
              moleculeStore.copyAs('smiles');
              break;
            case 'copy_cdxml':
              moleculeStore.copyAs('cdxml');
              break;
            case 'copy_mol':
              moleculeStore.copyAs('mol');
              break;
            case 'copy_svg':
              moleculeStore.copyAs('svg');
              break;
            case 'copy_inchi':
              moleculeStore.copyAs('inchi');
              break;

            // Structure
            case 'clean_up':
              moleculeStore.cleanUp();
              break;
            case 'check_structure':
            case 'calc_properties':
            case 'predict_1h_nmr':
            case 'predict_13c_nmr':
              moleculeStore.refreshAnalysis();
              break;
            case 'periodic_table':
            case 'open_periodic_table':
              window.dispatchEvent(new CustomEvent('chemdraw-open-periodic-table'));
              break;
            case 'stamp_phenyl':
              moleculeStore.stampGroup('phenyl');
              break;
            case 'stamp_tbutyl':
              moleculeStore.stampGroup('tertbutyl');
              break;
            case 'stamp_carboxyl':
              moleculeStore.stampGroup('carboxyl');
              break;
            case 'stamp_nitro':
              moleculeStore.stampGroup('nitro');
              break;
            case 'stamp_sulfonic':
              moleculeStore.stampGroup('sulfonic');
              break;
            case 'stamp_cf3':
              moleculeStore.stampGroup('trifluoromethyl');
              break;
            case 'stamp_acetyl':
              moleculeStore.stampGroup('acetyl');
              break;

            // Object
            case 'rotate_cw':
              moleculeStore.rotateSelected(Math.PI / 2);
              break;
            case 'rotate_ccw':
              moleculeStore.rotateSelected(-Math.PI / 2);
              break;
            case 'flip_h':
              moleculeStore.flipSelected(true);
              break;
            case 'flip_v':
              moleculeStore.flipSelected(false);
              break;
            case 'align_left':
              moleculeStore.alignSelected('left');
              break;
            case 'align_right':
              moleculeStore.alignSelected('right');
              break;
            case 'align_top':
              moleculeStore.alignSelected('top');
              break;
            case 'align_bottom':
              moleculeStore.alignSelected('bottom');
              break;
            case 'center_x':
              moleculeStore.alignSelected('center_x');
              break;
            case 'center_y':
              moleculeStore.alignSelected('center_y');
              break;
            case 'dist_h':
              moleculeStore.distributeSelected('horizontal');
              break;
            case 'dist_v':
              moleculeStore.distributeSelected('vertical');
              break;

            // View
            case 'zoom_in':
              moleculeStore.zoom = Math.min(5.0, moleculeStore.zoom * 1.25);
              break;
            case 'zoom_out':
              moleculeStore.zoom = Math.max(0.2, moleculeStore.zoom / 1.25);
              break;
            case 'actual_size':
            case 'fit_screen':
              moleculeStore.zoom = 1.0;
              moleculeStore.pan = [0, 0];
              break;

            // Benchmarks (Other Menu)
            case 'load_graphene':
              moleculeStore.loadBenchmark('graphene');
              break;
            case 'load_nanolattice':
              moleculeStore.loadBenchmark('nanolattice');
              break;

            // Curves & Bio Tools Selection
            case 'curve_freehand':
              moleculeStore.setActiveTool('lasso');
              break;
            case 'curve_rect':
              moleculeStore.setActiveTool('marquee');
              break;
            case 'bio_polymer':
              moleculeStore.setActiveTool('bracket');
              break;

            // Color Manager & Colors Menu
            case 'color_manager':
              moleculeStore.setColorManagerOpen(true);
              break;
            case 'color_black':
              moleculeStore.setCurrentColor('#0f172a');
              break;
            case 'color_red':
              moleculeStore.setCurrentColor('#dc2626');
              break;
            case 'color_blue':
              moleculeStore.setCurrentColor('#2563eb');
              break;
            case 'color_green':
              moleculeStore.setCurrentColor('#16a34a');
              break;
            case 'color_orange':
              moleculeStore.setCurrentColor('#ea580c');
              break;
            case 'color_purple':
              moleculeStore.setCurrentColor('#9333ea');
              break;
            case 'color_cyan':
              moleculeStore.setCurrentColor('#0284c7');
              break;
            case 'color_slate':
              moleculeStore.setCurrentColor('#64748b');
              break;
            case 'apply_color_to_selection':
              moleculeStore.setCurrentColor(moleculeStore.currentColor);
              break;

            // Font Manager & Text Menu
            case 'font_manager':
            case 'style_journal':
              moleculeStore.setFontManagerOpen(true);
              break;
            case 'font_bold':
              moleculeStore.setCurrentFont({ bold: !moleculeStore.currentFont.bold });
              break;
            case 'font_italic':
              moleculeStore.setCurrentFont({ italic: !moleculeStore.currentFont.italic });
              break;
            case 'superscript':
              moleculeStore.setCurrentFont({
                superscript: !moleculeStore.currentFont.superscript,
                subscript: false,
              });
              break;
            case 'subscript':
              moleculeStore.setCurrentFont({
                subscript: !moleculeStore.currentFont.subscript,
                superscript: false,
              });
              break;

            // Settings / Preferences
            case 'settings':
              moleculeStore.setSettingsOpen(true);
              break;

            // Appearance & Layout (View -> Appearance)
            case 'toggle_sidebar':
              window.dispatchEvent(new CustomEvent('chemdraw-toggle-panel', { detail: 'sidebar' }));
              break;
            case 'toggle_inspector':
              window.dispatchEvent(new CustomEvent('chemdraw-toggle-panel', { detail: 'inspector' }));
              break;
            case 'toggle_panel':
              window.dispatchEvent(new CustomEvent('chemdraw-toggle-panel', { detail: 'panel' }));
              break;
            case 'toggle_activity_bar':
              toolboxStore.toggleActivityBar();
              break;
            case 'toggle_status_bar':
              toolboxStore.toggleStatusBar();
              break;
            case 'toggle_tools':
              toolboxStore.toggleChemToolsVisible();
              break;
            case 'toggle_quick_toolbar':
              toolboxStore.toggleQuickToolbar();
              break;
            case 'reset_layout':
              toolboxStore.resetAppearance();
              window.dispatchEvent(new CustomEvent('chemdraw-toggle-panel', { detail: 'reset' }));
              break;

            default:
              break;
          }
        }).catch(() => {
          // Ignored in non-Tauri browser preview
        });
      }

    const handleKeyDown = (e: KeyboardEvent) => {
      // ⌘, or Ctrl+, to open settings dialog
      if ((e.metaKey || e.ctrlKey) && e.key === ',') {
        e.preventDefault();
        moleculeStore.setSettingsOpen(true);
      }

      // Keyboard shortcuts only for non-Tauri browser mode (in Tauri desktop, native menu accelerators handle these)
      if (!isTauri) {
        if ((e.metaKey || e.ctrlKey) && (e.key === 'n' || e.key === 'N') && !e.shiftKey) {
          e.preventDefault();
          moleculeStore.createNewDocument();
        }
        if ((e.metaKey || e.ctrlKey) && (e.key === 'b' || e.key === 'B') && !e.altKey) {
          e.preventDefault();
          window.dispatchEvent(new CustomEvent('chemdraw-toggle-panel', { detail: 'sidebar' }));
        }
        if ((e.metaKey || e.ctrlKey) && (e.key === 'j' || e.key === 'J')) {
          e.preventDefault();
          window.dispatchEvent(new CustomEvent('chemdraw-toggle-panel', { detail: 'panel' }));
        }
        if ((e.metaKey || e.ctrlKey) && e.altKey && (e.key === 'b' || e.key === 'B')) {
          e.preventDefault();
          window.dispatchEvent(new CustomEvent('chemdraw-toggle-panel', { detail: 'inspector' }));
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);
}
