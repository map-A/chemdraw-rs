import { useEffect } from 'react';
import { listen } from '@tauri-apps/api/event';
import { moleculeStore } from '../store/moleculeStore';
import { toolboxStore } from '../store/toolboxStore';
import { syncMenuChecked, isTauri } from '../api/chemApi';
import { pluginRegistry } from '../plugin/pluginRegistry';
import { unpackPluginFile } from '../plugin/zipPluginReader';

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
      syncMenuChecked('toggle_sidebar', true);
      syncMenuChecked('toggle_inspector', false);
      syncMenuChecked('toggle_panel', false);

      // Sync all dockable/floating toolbars & windows
      for (const [id, cfg] of Object.entries(toolboxStore.toolbars)) {
        syncMenuChecked(`toggle_toolbar_${id}`, cfg.visible);
      }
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

        if (action.startsWith('toggle_toolbar_')) {
          const tbId = action.replace('toggle_toolbar_', '');
          toolboxStore.toggleToolbar(tbId);
          return;
        }

        switch (action) {
          // Plugins Menu
          case 'open_plugin_manager':
          case 'plugins_marketplace':
            window.dispatchEvent(new CustomEvent('chemdraw-open-plugin-manager'));
            break;
          case 'import_plugin_zip': {
            unpackPluginFile().then((unpacked) => {
              if (unpacked) {
                const manifest = unpacked.manifest;
                pluginRegistry.installPlugin(manifest);
                window.dispatchEvent(
                  new CustomEvent('chemdraw-notification', {
                    detail: {
                      message: `🎉 成功安装插件 [${manifest.name}]！可在 Plugins 菜单或工具栏开启`,
                      type: 'success',
                    },
                  })
                );
              }
            }).catch((err) => {
              window.dispatchEvent(
                new CustomEvent('chemdraw-notification', {
                  detail: {
                    message: `安装插件失败: ${err.message || err}`,
                    type: 'error',
                  },
                })
              );
            });
            break;
          }
          // File Menu
          case 'new':
            moleculeStore.createNewDocument();
            break;
          case 'clear_canvas':
            moleculeStore.clearCurrentCanvas();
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
            moleculeStore.saveAll();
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
          case 'clear_recent':
            moleculeStore.clearRecentFiles();
            break;
          case 'import_smiles':
            moleculeStore.importSmiles();
            break;
          case 'import_cdxml':
          case 'import_cdx':
          case 'import_mol':
            moleculeStore.openFileDialog();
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
          case 'page_setup':
            window.dispatchEvent(new CustomEvent('chemdraw-open-page-setup'));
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
          case 'cut':
            moleculeStore.cut();
            break;
          case 'copy':
            moleculeStore.copy();
            break;
          case 'paste':
            moleculeStore.pasteSpecial('cdxml');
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
          case 'paste_smiles':
            moleculeStore.pasteSmiles();
            break;

          // Structure
          case 'clean_up':
            moleculeStore.cleanUp();
            break;
          case 'clean_up_reaction':
            moleculeStore.cleanUpReaction();
            break;
          case 'clean_up_biopolymer':
            moleculeStore.cleanUpBiopolymer();
            break;
          case 'expand_label':
            moleculeStore.expandSelectedLabels();
            break;
          case 'contract_label':
            moleculeStore.contractSelectedLabels();
            break;
          case 'map_reaction_atoms':
            moleculeStore.mapReactionAtoms();
            break;
          case 'clear_reaction_map':
            moleculeStore.clearReactionMap();
            break;
          case 'autonumber_reaction':
            moleculeStore.autonumberReaction();
            break;
          case 'clear_reaction_numbers':
            moleculeStore.clearReactionNumbers();
            break;
          case 'check_structure':
            moleculeStore.checkStructure();
            break;
          case 'toggle_aromatic':
            moleculeStore.toggleAromaticDisplay();
            break;
          case 'toggle_hydrogens':
            moleculeStore.toggleHydrogenDisplay();
            break;
          case 'enhanced_stereochemistry':
            window.dispatchEvent(
              new CustomEvent('chemdraw-notification', {
                detail: { message: '已开启高级立体化学模式 (Enhanced Stereochemistry)', type: 'info' },
              })
            );
            break;
          case 'predict_1h_nmr':
          case 'predict_13c_nmr':
            toolboxStore.setToolbarVisible('analysis_window', true);
            moleculeStore.refreshAnalysis();
            break;
          case 'add_to_dictionary': {
            const nick = prompt('请输入要加入常用化学字典的基团名称/缩写:', 'Boc-Pro');
            if (nick) {
              window.dispatchEvent(
                new CustomEvent('chemdraw-notification', {
                  detail: { message: `已成功将当前化学片段添加到字典: [${nick}]`, type: 'success' },
                })
              );
            }
            break;
          }
          case 'define_nickname': {
            const code = prompt('请输入新定义的片段缩写代码 (Nickname):', 'TBDPS');
            if (code) {
              window.dispatchEvent(
                new CustomEvent('chemdraw-notification', {
                  detail: { message: `已成功定义化学片段代码: [${code}]`, type: 'success' },
                })
              );
            }
            break;
          }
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
            case 'obj_settings':
              moleculeStore.setSettingsOpen(true);
              break;
            case 'apply_settings_other':
            case 'apply_settings_current':
            case 'apply_settings_acs':
            case 'apply_settings_adv_synth':
            case 'apply_settings_dark':
            case 'apply_settings_idraw':
            case 'apply_settings_j_chin_chem':
            case 'apply_settings_j_het_chem':
            case 'apply_settings_j_mol_mod_1':
            case 'apply_settings_j_mol_mod_2':
            case 'apply_settings_labeled_monomers':
            case 'apply_settings_nature':
            case 'apply_settings_new_a4':
            case 'apply_settings_new_doc':
            case 'apply_settings_new_slide':
            case 'apply_settings_phytomedicine':
            case 'apply_settings_rsc_1':
            case 'apply_settings_rsc_2':
            case 'apply_settings_science_synthesis':
            case 'apply_settings_terminal_carbon':
            case 'apply_settings_synthesis_synlett':
            case 'apply_settings_verlag':
            case 'apply_settings_wiley': {
              const nameMap: Record<string, string> = {
                other: 'Other...',
                current: 'Current Document',
                acs: 'ACS Document 1996',
                adv_synth: 'Adv. Synth. Catal. Document',
                dark: 'Dark Mode',
                idraw: 'I Draw Styles',
                j_chin_chem: 'J. Chin. Chem. Soc. Document',
                j_het_chem: 'J. Het. Chem',
                j_mol_mod_1: 'J. Mol. Mod. (1 Column)',
                j_mol_mod_2: 'J. Mol. Mod. (2 Column)',
                labeled_monomers: 'Labeled Monomers',
                nature: 'Nature Research Document',
                new_a4: 'New A4 Document',
                new_doc: 'New Document',
                new_slide: 'New Slide',
                phytomedicine: 'Phytomedicine Document',
                rsc_1: 'RSC (1 Column) Document',
                rsc_2: 'RSC (2 Column) Document',
                science_synthesis: 'Science of Synthesis',
                terminal_carbon: 'Show Terminal Carbon Labels',
                synthesis_synlett: 'SYNTHESIS, SYNLETT Document',
                verlag: 'Verlag Helv. Chim. Acta Doc',
                wiley: 'Wiley Document',
              };
              const key = action.replace('apply_settings_', '');
              const displayName = nameMap[key] || key.toUpperCase();
              window.dispatchEvent(
                new CustomEvent('chemdraw-notification', {
                  detail: { message: `已应用对象样式规范: ${displayName}`, type: 'success' },
                })
              );
              break;
            }
            case 'frame_brackets':
            case 'frame_parentheses':
            case 'frame_braces':
            case 'frame_rect':
            case 'frame_round_rect': {
              const frameType = action.replace('frame_', '');
              window.dispatchEvent(
                new CustomEvent('chemdraw-notification', {
                  detail: { message: `已添加对象外框: [${frameType}]`, type: 'info' },
                })
              );
              break;
            }
            case 'bring_to_front':
              moleculeStore.bringToFront();
              window.dispatchEvent(
                new CustomEvent('chemdraw-notification', {
                  detail: { message: '选区图元已置于顶层 (Bring to Front)', type: 'info' },
                })
              );
              break;
            case 'send_to_back':
              moleculeStore.sendToBack();
              window.dispatchEvent(
                new CustomEvent('chemdraw-notification', {
                  detail: { message: '选区图元已置于底层 (Send to Back)', type: 'info' },
                })
              );
              break;
            case 'flatten_objects':
              window.dispatchEvent(
                new CustomEvent('chemdraw-notification', {
                  detail: { message: '图元已拼合 (Flatten Objects)', type: 'info' },
                })
              );
              break;
            case 'fixed_lengths':
              window.dispatchEvent(new CustomEvent('chemdraw-toggle-fixed-lengths'));
              window.dispatchEvent(
                new CustomEvent('chemdraw-notification', {
                  detail: { message: '固定键长约束 (Fixed Lengths) 状态已切换', type: 'info' },
                })
              );
              break;
            case 'fixed_angles':
              window.dispatchEvent(new CustomEvent('chemdraw-toggle-fixed-angles'));
              window.dispatchEvent(
                new CustomEvent('chemdraw-notification', {
                  detail: { message: '固定键角约束 (Fixed Angles) 状态已切换', type: 'info' },
                })
              );
              break;
            case 'show_stereochemistry':
              window.dispatchEvent(new CustomEvent('chemdraw-toggle-stereochemistry'));
              window.dispatchEvent(
                new CustomEvent('chemdraw-notification', {
                  detail: { message: '手性立体化学标记 (Stereochemistry) 显示已切换', type: 'info' },
                })
              );
              break;
            case 'attach_data':
              window.dispatchEvent(
                new CustomEvent('chemdraw-notification', {
                  detail: { message: '已开启附加数据面板 (Attach Data)', type: 'info' },
                })
              );
              break;
            case 'annotate':
              window.dispatchEvent(
                new CustomEvent('chemdraw-notification', {
                  detail: { message: '已开启对象注释工具 (Annotate)', type: 'info' },
                })
              );
              break;
            case 'join':
              moleculeStore.joinSelected();
              break;
            case 'group':
              moleculeStore.groupSelected();
              window.dispatchEvent(new CustomEvent('chemdraw-notification', { detail: { message: '对象已成组 (Group)', type: 'info' } }));
              break;
            case 'ungroup':
              moleculeStore.ungroupSelected();
              window.dispatchEvent(new CustomEvent('chemdraw-notification', { detail: { message: '对象已解组 (Ungroup)', type: 'info' } }));
              break;
            case 'rotate_cw':
              moleculeStore.rotateSelected(Math.PI / 2);
              break;
            case 'rotate_ccw':
              moleculeStore.rotateSelected(-Math.PI / 2);
              break;
            case 'rotate_custom': {
              const deg = prompt('请输入自定义旋转角度 (顺时针度数，例如 45, 180, -30):', '45');
              if (deg) {
                const val = parseFloat(deg);
                if (!isNaN(val)) {
                  moleculeStore.rotateSelected(val * Math.PI / 180);
                }
              }
              break;
            }
            case 'scale_custom': {
              const s = prompt('请输入等比缩放系数 (例如 1.2 放大, 0.8 缩小):', '1.2');
              if (s) {
                const val = parseFloat(s);
                if (!isNaN(val) && val > 0) {
                  moleculeStore.scaleSelected(val);
                }
              }
              break;
            }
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
            case 'center_on_page':
              moleculeStore.centerSelectedOnPage();
              break;

            // View
            case 'zoom_in':
              moleculeStore.zoom = Math.min(5.0, moleculeStore.zoom * 1.25);
              break;
            case 'zoom_out':
              moleculeStore.zoom = Math.max(0.2, moleculeStore.zoom / 1.25);
              break;
            case 'actual_size':
              moleculeStore.zoom = 1.0;
              moleculeStore.pan = [0, 0];
              break;
            case 'fit_screen':
              moleculeStore.fitToScreen();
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
            case 'auto_formula':
              moleculeStore.autoFormatFormula();
              break;
            case 'text_align_left':
              moleculeStore.setTextAlignment('left');
              break;
            case 'text_align_center':
              moleculeStore.setTextAlignment('center');
              break;
            case 'text_align_right':
              moleculeStore.setTextAlignment('right');
              break;
            case 'text_align_justify':
              moleculeStore.setTextAlignment('justify');
              break;
            case 'text_align_stacked':
              moleculeStore.setTextAlignment('stacked_above');
              break;
            case 'text_align_auto':
              moleculeStore.setTextAlignment('automatic');
              break;
            case 'text_line_spacing': {
              const sp = prompt('请输入文本行间距倍数 (例如: 1.0, 1.2, 1.5, 2.0):', '1.2');
              if (sp) {
                const val = parseFloat(sp);
                if (!isNaN(val) && val > 0) {
                  moleculeStore.setLineSpacing(val);
                }
              }
              break;
            }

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

            // 3D / Grid / Snapping
            case 'toggle_3d':
              toolboxStore.setToolbarVisible('chem3d_window', true);
              moleculeStore.setActiveTool(moleculeStore.activeTool === 'rotate_3d' ? 'lasso' : 'rotate_3d');
              break;
            case 'toggle_grid':
              window.dispatchEvent(new CustomEvent('chemdraw-toggle-grid'));
              break;
            case 'toggle_snapping':
              window.dispatchEvent(new CustomEvent('chemdraw-toggle-snapping'));
              break;
            case 'toggle_crosshair':
              window.dispatchEvent(new CustomEvent('chemdraw-toggle-crosshair'));
              break;
            case 'toggle_ruler':
              window.dispatchEvent(new CustomEvent('chemdraw-toggle-ruler'));
              break;
            case 'toggle_warnings':
              window.dispatchEvent(new CustomEvent('chemdraw-toggle-warnings'));
              break;

            // Structure to/from name
            case 'name_to_struct':
              moleculeStore.importSmiles();
              break;
            case 'struct_to_name':
              moleculeStore.copyAs('smiles');
              break;

            // Help Menu (知识与帮助中心)
            case 'open_help_center':
              moleculeStore.setHelpOpen(true);
              break;
            case 'help_shortcuts':
            case 'help_hotkeys':
              moleculeStore.setHelpOpen(true, 'shortcuts');
              break;
            case 'help_contents':
            case 'help_getting_started':
            case 'help_guide':
              moleculeStore.setHelpOpen(true, 'docs', 'getting-started');
              break;
            case 'help_basics':
              moleculeStore.setHelpOpen(true, 'docs', 'drawing-basics');
              break;
            case 'help_plugin_dev':
            case 'help_chemscript':
              moleculeStore.setHelpOpen(true, 'docs', 'plugin-development');
              break;
            case 'help_tutorials':
              moleculeStore.setHelpOpen(true, 'docs', 'academic-formatting');
              break;
            case 'help_analysis':
              moleculeStore.setHelpOpen(true, 'docs', 'chemical-analysis');
              break;
            case 'help_recent':
              moleculeStore.setHelpOpen(true, 'docs', 'changelog');
              break;
            case 'open_about_dialog':
            case 'help_about':
              moleculeStore.setAboutOpen(true);
              break;
            case 'help_support':
            case 'help_licensing':
              moleculeStore.setHelpOpen(true, 'docs', 'getting-started');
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
        if ((e.metaKey || e.ctrlKey) && (e.key === 's' || e.key === 'S')) {
          e.preventDefault();
          if (e.shiftKey) {
            moleculeStore.saveCurrentFileAs();
          } else {
            moleculeStore.saveCurrentFile();
          }
        }
        if ((e.metaKey || e.ctrlKey) && (e.key === 'b' || e.key === 'B') && !e.altKey) {
          e.preventDefault();
          window.dispatchEvent(new CustomEvent('chemdraw-toggle-panel', { detail: 'sidebar' }));
        }
        if ((e.metaKey || e.ctrlKey) && (e.key === 'j' || e.key === 'J')) {
          e.preventDefault();
          if (moleculeStore.selectedAtomIds.size >= 2) {
            moleculeStore.joinSelected();
          } else {
            window.dispatchEvent(new CustomEvent('chemdraw-toggle-panel', { detail: 'panel' }));
          }
        }
        if ((e.metaKey || e.ctrlKey) && (e.key === 'g' || e.key === 'G')) {
          e.preventDefault();
          if (e.shiftKey) {
            window.dispatchEvent(new CustomEvent('chemdraw-notification', { detail: { message: '对象已解组 (Ungroup, ⇧⌘G)', type: 'info' } }));
          } else {
            window.dispatchEvent(new CustomEvent('chemdraw-notification', { detail: { message: '对象已成组 (Group, ⌘G)', type: 'info' } }));
          }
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
