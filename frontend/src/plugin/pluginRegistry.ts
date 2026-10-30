import { structureAnalysisStore } from "@plugins/structure_analysis/ui";
import type {
  ChemdrawPluginManifest,
  PluginContext,
  PluginInstance,
  PluginSlotType,
  CommandContribution,
  ToolContribution,
  ViewContribution,
  OverlayContribution,
} from './pluginTypes';
import { documentStore } from '../store/documentStore';
import { toolboxStore } from '../store/toolboxStore';
import { externalPluginLoader } from './externalPluginLoader';

export interface MarketplacePluginItem {
  id: string;
  name: string;
  version: string;
  category: string;
  slotType: PluginSlotType;
  description: string;
  zipFileName: string;
  iconName?: string;
  manifest: ChemdrawPluginManifest;
}

export const MARKETPLACE_PLUGINS: MarketplacePluginItem[] = [
  // 1. Sidebar Slot Plugins
  {
    id: 'chemdraw.plugin.ai_copilot',
    name: 'AI 智能对话助手 (Copilot)',
    version: '1.0.0',
    category: '智能计算与辅助',
    slotType: 'sidebar',
    description: '通过自然语言对话交互式操作 ChemDraw-RS：接入 Claude / OpenAI / DeepSeek API，实时感知画布选区结构、解释分子骨架、执行选区旋转/缩放/平移，以及智能结构修饰与理化计算。',
    zipFileName: 'chemdraw_ai_copilot.cdxpkg',
    iconName: 'Bot',
    manifest: {
      id: 'chemdraw.plugin.ai_copilot',
      name: 'AI 智能对话助手 (Copilot)',
      version: '1.0.0',
      description: '通过自然语言对话交互式操作 ChemDraw-RS：接入 Claude / OpenAI / DeepSeek API，实时感知画布选区结构、解释分子骨架、执行选区旋转/缩放/平移，以及智能结构修饰与理化计算。',
      author: 'ChemDraw-RS Community',
      type: 'sidebar',
      slot: 'sidebar',
      slotConfig: {
        slot: 'sidebar',
        id: 'ai_copilot',
        title: 'AI 智能绘图助手 (Copilot)',
        icon: 'Bot',
      },
      contributes: {
        menus: [
          {
            menu_path: ['Tools', 'AI 智能助手'],
            command_id: 'ai_copilot.toggle',
            label: '🤖 开启 AI 智能对话助手 (Copilot)...',
            shortcut: 'CommandOrControl+Shift+A',
            order: 1,
          },
        ],
        commands: [
          {
            id: 'ai_copilot.toggle',
            title: '开启 AI 智能对话助手',
            description: '呼出 AI 辅助绘图会话面板/窗口',
          },
        ],
      },
    },
  },
  {
    id: 'chemdraw.plugin.retrosynthesis',
    name: '逆合成路线树 (Retrosynthesis Tree)',
    version: '1.0.0',
    category: '化学合成',
    slotType: 'sidebar',
    description: '多步逆合成路线规划、逆向断键推导、全路线累计收率计算与前体结构画布置入。',
    zipFileName: 'retrosynthesis_plugin.zip',
    iconName: 'GitFork',
    manifest: {
      id: 'chemdraw.plugin.retrosynthesis',
      name: '逆合成路线树 (Retrosynthesis Tree)',
      version: '1.0.0',
      description: '多步逆合成路线规划、逆向断键推导、全路线累计收率计算与前体结构画布置入。',
      author: 'ChemDraw-RS Official',
      slot: 'sidebar',
      slotConfig: { slot: 'sidebar', id: 'retrosynthesis', title: '逆合成路线树 (Retrosynthesis)', icon: 'GitFork' },
    },
  },
  {
    id: 'chemdraw.plugin.eln',
    name: 'ELN 实验记录本 (Lab Notebook)',
    version: '1.0.0',
    category: '实验数据',
    slotType: 'sidebar',
    description: '电子实验记录本，支持化学计量计算快照、TLC 薄层色谱监控记录与 Markdown 报告导出。',
    zipFileName: 'eln_plugin.zip',
    iconName: 'BookMarked',
    manifest: {
      id: 'chemdraw.plugin.eln',
      name: 'ELN 实验记录本 (Lab Notebook)',
      version: '1.0.0',
      description: '电子实验记录本，支持化学计量计算快照、TLC 薄层色谱监控记录与 Markdown 报告导出。',
      author: 'ChemDraw-RS Official',
      slot: 'sidebar',
      slotConfig: { slot: 'sidebar', id: 'eln', title: 'ELN 实验记录本 (Notebook)', icon: 'BookMarked' },
    },
  },
  {
    id: 'chemdraw.plugin.chem_library',
    name: '分子库筛选抽屉 (Screening Drawer)',
    version: '1.0.0',
    category: '药物化学',
    slotType: 'sidebar',
    description: '激酶抑制剂、FDA 批准药物、常用合成砌块与天然产物库筛选，支持 Lipinski 五规则过滤与一键置入画布。',
    zipFileName: 'chem_library_plugin.zip',
    iconName: 'Layers',
    manifest: {
      id: 'chemdraw.plugin.chem_library',
      name: '分子库筛选抽屉 (Screening Drawer)',
      version: '1.0.0',
      description: '激酶抑制剂、FDA 批准药物、常用合成砌块与天然产物库筛选，支持 Lipinski 五规则过滤与一键置入画布。',
      author: 'ChemDraw-RS Official',
      slot: 'sidebar',
      slotConfig: { slot: 'sidebar', id: 'library', title: '分子库筛选抽屉 (Library)', icon: 'Layers' },
    },
  },

  // 2. Bottom-Panel Slot Plugins
  {
    id: 'chemdraw.plugin.chemscript',
    name: 'Python ChemScript 交互终端 (ChemScript REPL)',
    version: '1.0.0',
    category: '计算化学',
    slotType: 'bottom-panel',
    description: 'Python / JavaScript 双引擎化学脚本控制台，支持分子描述符批量计算、结构拓扑操作、MMFF94 构象模拟与画卷自动化批处理。',
    zipFileName: 'chemdraw_chemscript.cdxpkg',
    iconName: 'Terminal',
    manifest: {
      id: 'chemdraw.plugin.chemscript',
      name: 'Python ChemScript 交互终端 (ChemScript REPL)',
      version: '1.0.0',
      description: 'Python / JavaScript 双引擎化学脚本控制台，支持分子描述符批量计算、结构拓扑操作、MMFF94 构象模拟与画卷自动化批处理。',
      author: 'ChemDraw-RS Official',
      slot: 'bottom-panel',
      slotConfig: { slot: 'bottom-panel', id: 'chemscript', title: '🐍 Python ChemScript', icon: 'Terminal' },
    },
  },
  {
    id: 'chemdraw.plugin.dft_monitor',
    name: 'DFT 计算日志与能级监控 (DFT Monitor)',
    version: '1.0.0',
    category: '量子化学',
    slotType: 'bottom-panel',
    description: '量子化学泛函计算 (B3LYP / wB97X-D / PBE0) 监控，实时 SCF 能量收敛历程、HOMO/LUMO 能隙与 Gaussian 输入文件导出。',
    zipFileName: 'dft_monitor_plugin.zip',
    iconName: 'Activity',
    manifest: {
      id: 'chemdraw.plugin.dft_monitor',
      name: 'DFT 计算日志与能级监控 (DFT Monitor)',
      version: '1.0.0',
      description: '量子化学泛函计算 (B3LYP / wB97X-D / PBE0) 监控，实时 SCF 能量收敛历程、HOMO/LUMO 能隙与 Gaussian 输入文件导出。',
      author: 'ChemDraw-RS Official',
      slot: 'bottom-panel',
      slotConfig: { slot: 'bottom-panel', id: 'dft_monitor', title: '⚛ DFT 计算监控', icon: 'Activity' },
    },
  },

  // 3. Inspector Slot Plugins
  {
    id: 'chemdraw.plugin.crystal_cell',
    name: '晶体学空间群与单胞计算 (Crystal Cell)',
    version: '1.0.0',
    category: '晶体结构',
    slotType: 'inspector',
    description: '属性检查器插槽扩展: 晶体学 230 种空间群、单胞常数输入、单胞体积 V 与理论晶体密度计算。',
    zipFileName: 'crystal_cell_plugin.zip',
    iconName: 'Boxes',
    manifest: {
      id: 'chemdraw.plugin.crystal_cell',
      name: '晶体学空间群与单胞计算 (Crystal Cell)',
      version: '1.0.0',
      description: '属性检查器插槽扩展: 晶体学 230 种空间群、单胞常数输入、单胞体积 V 与理论晶体密度计算。',
      author: 'ChemDraw-RS Official',
      slot: 'inspector',
      slotConfig: { slot: 'inspector', id: 'crystal_cell', title: '晶体学空间群与单胞 (Crystal Cell)', icon: 'Boxes' },
    },
  },
  {
    id: 'chemdraw.plugin.biomacromolecules',
    name: '生物大分子与单体图元 (Biomacromolecules & HELM)',
    version: '1.2.0',
    category: '生物大分子',
    slotType: 'floating-toolbar',
    description: '提供多肽链、α-螺旋与β-折叠二级结构、氨基酸、核酸链及用户自定义大分子图元库，支持PDB链标号、HELM聚合物标识与等电点pI分析。',
    zipFileName: 'biomacromolecules_plugin.zip',
    iconName: 'Dna',
    manifest: {
      id: 'chemdraw.plugin.biomacromolecules',
      name: '生物大分子与单体图元 (Biomacromolecules & HELM)',
      version: '1.2.0',
      description: '提供多肽链、α-螺旋与β-折叠二级结构、氨基酸、核酸链及用户自定义大分子图元库，支持PDB链标号、HELM聚合物标识与等电点pI分析。',
      author: 'ChemDraw-RS Official',
      slot: 'inspector',
      toolbar: { id: 'biomacromolecules', title: '生物大分子与单体 (Biomacromolecules)', category: 'standard', dock: 'floating', pos: { x: 220, y: 140 } },
      slotConfig: { slot: 'inspector', id: 'biomacromolecules', title: '生物大分子与残基 (Residues & HELM)', icon: 'Dna' },
    },
  },

  // 4. Floating Toolbars Plugins
  {
    id: 'chemdraw.plugin.helm_monomer',
    name: 'HELM 单体工具栏 (HELM Monomers)',
    version: '1.0.0',
    category: '生物单体',
    slotType: 'floating-toolbar',
    description: '提供多肽、核酸碱基 (A, C, G, U, T)、核糖、磷酸根以及连接子单体，支持序列批量构建。',
    zipFileName: 'helm_monomer_plugin.zip',
    iconName: 'Dna',
    manifest: {
      id: 'chemdraw.plugin.helm_monomer',
      name: 'HELM 单体工具栏 (HELM Monomers)',
      version: '1.0.0',
      description: '提供多肽、核酸碱基 (A, C, G, U, T)、核糖、磷酸根以及连接子单体，支持序列批量构建。',
      author: 'ChemDraw-RS Community',
      type: 'toolbar',
      toolbar: { id: 'helm', title: 'HELM 单体 (HELM Monomers)', category: 'standard', dock: 'floating', pos: { x: 160, y: 100 } },
      contributes: {
        menus: [
          {
            menu_path: ['View', '工具栏 (Toolbars)'],
            command_id: 'toggle_toolbar_helm',
            label: 'HELM 单体工具栏 (HELM Monomers)',
            type: 'checkbox',
            order: 30,
          },
          {
            menu_path: ['Structure', '生物大分子 (Biopolymers)'],
            command_id: 'helm.open_sequence_builder',
            label: 'HELM 序列与多聚体构建器 (HELM Builder)...',
            order: 20,
          },
        ],
      },
    },
  },
  {
    id: 'chemdraw.plugin.biodraw',
    name: 'BioDraw 生物绘制工具栏 (BioDraw)',
    version: '1.0.0',
    category: '生物示意图',
    slotType: 'floating-toolbar',
    description: '绘制质粒图谱、细胞膜磷脂双分子层、双螺旋 DNA、球状蛋白质及 IgG 抗体示意图元。',
    zipFileName: 'biodraw_plugin.zip',
    iconName: 'HeartPulse',
    manifest: {
      id: 'chemdraw.plugin.biodraw',
      name: 'BioDraw 生物绘制工具栏 (BioDraw)',
      version: '1.0.0',
      description: '绘制质粒图谱、细胞膜磷脂双分子层、双螺旋 DNA、球状蛋白质及 IgG 抗体示意图元。',
      author: 'ChemDraw-RS Community',
      type: 'toolbar',
      toolbar: { id: 'biodraw', title: 'BioDraw 工具栏 (BioDraw)', category: 'standard', dock: 'floating', pos: { x: 200, y: 120 } },
    },
  },
  {
    id: 'chemdraw.plugin.chromatography',
    name: '薄层色谱板图元 (Chromatography TLC)',
    version: '1.0.0',
    category: '分析工具',
    slotType: 'floating-toolbar',
    description: '薄层色谱 TLC 跑板模拟，支持溶剂前沿、基线、样品斑点点样与 Rf 值动态计算。',
    zipFileName: 'chromatography_plugin.zip',
    iconName: 'FlaskConical',
    manifest: {
      id: 'chemdraw.plugin.chromatography',
      name: '薄层色谱板图元 (Chromatography TLC)',
      version: '1.0.0',
      description: '薄层色谱 TLC 跑板模拟，支持溶剂前沿、基线、样品斑点点样与 Rf 值动态计算。',
      author: 'ChemDraw-RS Community',
      type: 'toolbar',
      toolbar: { id: 'chromatography', title: '薄层色谱 (Chromatography)', category: 'plugin', dock: 'floating', pos: { x: 260, y: 240 } },
    },
  },
  {
    id: 'chemdraw.plugin.orbitals',
    name: '原子轨道基元工具栏 (Orbitals)',
    version: '1.0.0',
    category: '化学理论',
    slotType: 'floating-toolbar',
    description: '提供 s、p、d 原子轨道杂化图元、π 键电子云与重叠轨道图形符号。',
    zipFileName: 'orbitals_plugin.zip',
    iconName: 'CircleDot',
    manifest: {
      id: 'chemdraw.plugin.orbitals',
      name: '原子轨道基元工具栏 (Orbitals)',
      version: '1.0.0',
      description: '提供 s、p、d 原子轨道杂化图元、π 键电子云与重叠轨道图形符号。',
      author: 'ChemDraw-RS Community',
      type: 'toolbar',
      toolbar: { id: 'orbitals', title: '轨道图元 (Orbitals)', category: 'plugin', dock: 'floating', pos: { x: 400, y: 380 } },
    },
  },
  {
    id: 'chemdraw.plugin.query_tools',
    name: '数据库检索标记工具 (Query Tools)',
    version: '1.0.0',
    category: '结构检索',
    slotType: 'floating-toolbar',
    description: '支持任何杂原子 Q、任意原子 A、卤素 X、金属 M 等 Markush 与数据库查询通配标记。',
    zipFileName: 'query_tools_plugin.zip',
    iconName: 'Search',
    manifest: {
      id: 'chemdraw.plugin.query_tools',
      name: '数据库检索标记工具 (Query Tools)',
      version: '1.0.0',
      description: '支持任何杂原子 Q、任意原子 A、卤素 X、金属 M 等 Markush 与数据库查询通配标记。',
      author: 'ChemDraw-RS Community',
      type: 'toolbar',
      toolbar: { id: 'query_tools', title: '查询工具 (Query Tools)', category: 'plugin', dock: 'floating', pos: { x: 440, y: 420 } },
    },
  },
  {
    id: 'chemdraw.plugin.accessories',
    name: '实验仪器配件与常用溶剂 (Accessories)',
    version: '1.2.0',
    category: '实验装置',
    slotType: 'floating-toolbar',
    description: '烧瓶、分液漏斗、冷凝管、磁力搅拌器等有机实验装置与常用溶剂置入。',
    zipFileName: 'accessories_plugin.zip',
    iconName: 'Beaker',
    manifest: {
      id: 'chemdraw.plugin.accessories',
      name: '实验装置与配件工具栏 (Accessories)',
      version: '1.0.0',
      description: '烧瓶、分液漏斗、冷凝管、磁力搅拌器等有机实验装置与常用溶剂置入。',
      author: 'ChemDraw-RS Community',
      type: 'toolbar',
      toolbar: { id: 'accessories', title: '实验仪器 (Accessories)', category: 'plugin', dock: 'floating', pos: { x: 300, y: 220 } },
    },
  },
  {
    id: 'chemdraw.plugin.template_library',
    name: 'ChemDraw 经典模板库 (Templates)',
    version: '1.0.0',
    category: '结构模板',
    slotType: 'floating-toolbar',
    description: '分类化学模板库 (稠环芳烃、氨基酸、单糖 Hexose、双环系统与官能团基团)。',
    zipFileName: 'template_library_plugin.zip',
    iconName: 'BookOpen',
    manifest: {
      id: 'chemdraw.plugin.template_library',
      name: 'ChemDraw 经典模板库 (Templates)',
      version: '1.0.0',
      description: '分类化学模板库 (稠环芳烃、氨基酸、单糖 Hexose、双环系统与官能团基团)。',
      author: 'ChemDraw-RS Community',
      type: 'toolbar',
      toolbar: { id: 'templates_plugin', title: '模板库 (Templates)', category: 'plugin', dock: 'floating', pos: { x: 320, y: 240 } },
    },
  },
  {
    id: 'chemdraw.plugin.markush_query',
    name: 'Markush 专利检索工具 (Markush Query)',
    version: '1.0.0',
    category: '专利检索',
    slotType: 'floating-toolbar',
    description: 'Markush 专利通用母核、R1-R4 取代基变量范围定义与通配化合物枚举。',
    zipFileName: 'markush_query_plugin.zip',
    iconName: 'Compass',
    manifest: {
      id: 'chemdraw.plugin.markush_query',
      name: 'Markush 专利检索工具 (Markush Query)',
      version: '1.0.0',
      description: 'Markush 专利通用母核、R1-R4 取代基变量范围定义与通配化合物枚举。',
      author: 'ChemDraw-RS Community',
      type: 'toolbar',
      toolbar: { id: 'markush_query', title: 'Markush 专利检索工具', category: 'plugin', dock: 'floating', pos: { x: 340, y: 260 } },
    },
  },
  {
    id: 'chemdraw.plugin.polymorph_monomers',
    name: '多肽与多态单体库 (Polymorph Monomers)',
    version: '1.0.0',
    category: '生物大分子',
    slotType: 'floating-toolbar',
    description: '包含 20 种天然氨基酸、D-对映多态构型与非天然氨基酸单体标准插件包。',
    zipFileName: 'polymorph_monomers_plugin.zip',
    iconName: 'Package',
    manifest: {
      id: 'chemdraw.plugin.polymorph_monomers',
      name: '多肽与多态单体库 (Polymorph Monomers)',
      version: '1.0.0',
      description: '包含 20 种天然氨基酸、D-对映多态构型与非天然氨基酸单体标准插件包。',
      author: 'ChemDraw-RS Official',
      type: 'toolbar',
      toolbar: { id: 'polymorph_monomers', title: '多肽/多态单体库', category: 'plugin', dock: 'floating', pos: { x: 260, y: 140 } },
    },
  },
  {
    id: 'chemdraw.plugin.lang.ja',
    name: '日本語 言語パック (Japanese Language Pack)',
    version: '1.0.0',
    category: '国际化与语言',
    slotType: 'editor',
    description: 'ChemDraw-RS 公式の日本語ローカライゼーション言語パックプラグイン。',
    zipFileName: 'chemdraw_lang_ja.cdxpkg',
    iconName: 'Globe',
    manifest: {
      id: 'chemdraw.plugin.lang.ja',
      name: '日本語 言語パック (Japanese Language Pack)',
      version: '1.0.0',
      description: 'ChemDraw-RS 公式の日本語ローカライゼーション言語パックプラグイン。',
      author: 'ChemDraw-RS Community',
      type: 'language-pack',
      contributes: {
        localizations: [
          {
            locale: 'ja-JP',
            name: '日本語 (Japanese)',
            translations: {
              'menu.file': 'ファイル',
              'menu.edit': '編集',
              'menu.view': '表示',
              'menu.object': 'オブジェクト',
              'menu.structure': '構造',
              'menu.spectroscopy': 'スペクトルと分析',
              'menu.tools': 'ツール',
              'menu.plugins': 'プラグインと拡張',
              'menu.help': 'ヘルプ',
              'activity.explorer': 'エクスプローラー (Explorer)',
              'activity.search': '全体検索 (Search)',
              'settings.title': '環境設定とシステム設定',
              'settings.language': '表示言語 (Display Language)',
              'status.ready': '準備完了',
            },
          },
        ],
      },
    },
  },
];

/**
 * Singleton Plugin Registry managing declarative extensions and lifecycle.
 */
class PluginRegistry {
  private plugins = new Map<string, PluginInstance>();
  private installedUserPlugins = new Map<string, ChemdrawPluginManifest>();
  private commandHandlers = new Map<string, () => void | Promise<void>>();
  private listeners = new Set<() => void>();

  constructor() {
    this.registerBuiltinCorePlugins();
    this.loadInstalledPlugins();
  }

  public subscribe(fn: () => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  private notify() {
    for (const listener of this.listeners) {
      listener();
    }
    window.dispatchEvent(new CustomEvent('chemdraw-plugin-changed'));
  }

  private loadInstalledPlugins() {
    try {
      const raw = localStorage.getItem('chemdraw_installed_plugins');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          for (const item of parsed) {
            let manifest: ChemdrawPluginManifest | undefined;
            if (typeof item === 'string') {
              const market = MARKETPLACE_PLUGINS.find(m => m.id === item);
              if (market) manifest = market.manifest;
            } else if (item && item.id) {
              manifest = item;
            }
            if (manifest) {
              this.installedUserPlugins.set(manifest.id, manifest);
              this.registerPlugin(manifest);
              externalPluginLoader.loadPlugin(manifest).then(() => {
                this.notify();
              }).catch(() => {});
            }
          }
        }
      }
    } catch {
      // ignore
    }
  }

  private saveInstalledPlugins() {
    try {
      const list = Array.from(this.installedUserPlugins.values());
      localStorage.setItem('chemdraw_installed_plugins', JSON.stringify(list));
    } catch {
      // ignore
    }
  }

  /**
   * Install a plugin from manifest
   */
  public async installPlugin(manifest: ChemdrawPluginManifest) {
    this.installedUserPlugins.set(manifest.id, manifest);
    this.registerPlugin(manifest);
    this.saveInstalledPlugins();

    // Dynamically load external plugin components into featureRegistry
    await externalPluginLoader.loadPlugin(manifest);

    // Enable corresponding slot layout
    const slot = manifest.slot || manifest.slotConfig?.slot;
    const slotId = manifest.slotConfig?.id;

    if (slot === 'sidebar' && slotId) {
      toolboxStore.installPluginSidebarTab(slotId);
    }
    if (manifest.toolbar) {
      toolboxStore.registerDynamicToolbar({
        id: manifest.toolbar.id,
        title: manifest.toolbar.title || manifest.name,
        category: manifest.toolbar.category || 'plugin',
        visible: false,
        dock: manifest.toolbar.dock || 'floating',
        pos: manifest.toolbar.pos || { x: 300, y: 150 },
      });
    }

    this.notify();
  }

  /**
   * Uninstall an installed user plugin
   */
  public uninstallPlugin(pluginId: string) {
    const manifest = this.installedUserPlugins.get(pluginId);
    if (!manifest) return;

    externalPluginLoader.unloadPlugin(pluginId);

    this.installedUserPlugins.delete(pluginId);
    this.plugins.delete(pluginId);
    this.saveInstalledPlugins();

    // Disable corresponding slot layout
    const slot = manifest.slot || manifest.slotConfig?.slot;
    const slotId = manifest.slotConfig?.id;

    if (slot === 'sidebar' && slotId) {
      toolboxStore.uninstallPluginSidebarTab(slotId);
    }
    if (manifest.toolbar) {
      toolboxStore.unregisterDynamicToolbar(manifest.toolbar.id);
    }

    this.notify();
  }

  public isPluginInstalled(pluginId?: string): boolean {
    if (!pluginId) return false;
    return this.installedUserPlugins.has(pluginId);
  }

  public isSidebarTabInstalled(tabId: string): boolean {
    if (tabId === 'explorer' || tabId === 'search') return true;
    for (const manifest of this.installedUserPlugins.values()) {
      if (manifest.slot === 'sidebar' || manifest.slotConfig?.slot === 'sidebar') {
        if (manifest.slotConfig?.id === tabId) return true;
      }
    }
    return false;
  }

  public isBottomPanelInstalled(panelId: string): boolean {
    for (const manifest of this.installedUserPlugins.values()) {
      if (manifest.slot === 'bottom-panel' || manifest.slotConfig?.slot === 'bottom-panel') {
        if (manifest.slotConfig?.id === panelId) return true;
      }
    }
    return false;
  }

  public isInspectorSectionInstalled(sectionId: string): boolean {
    for (const manifest of this.installedUserPlugins.values()) {
      if (manifest.slot === 'inspector' || manifest.slotConfig?.slot === 'inspector') {
        if (manifest.slotConfig?.id === sectionId) return true;
      }
    }
    return false;
  }

  public getMarketplacePlugins(): MarketplacePluginItem[] {
    return MARKETPLACE_PLUGINS;
  }

  public getInstalledPlugins(): ChemdrawPluginManifest[] {
    return Array.from(this.installedUserPlugins.values());
  }

  public getInstalledUserPlugins(): ChemdrawPluginManifest[] {
    return Array.from(this.installedUserPlugins.values());
  }

  /**
   * Register a new plugin manifest and optional activate/deactivate lifecycle hooks
   */
  public registerPlugin(
    manifest: ChemdrawPluginManifest,
    activate?: (ctx: PluginContext) => Promise<void> | void,
    deactivate?: () => Promise<void> | void
  ) {
    const instance: PluginInstance = {
      manifest,
      activated: false,
      activate,
      deactivate,
    };

    this.plugins.set(manifest.id, instance);

    if (
      manifest.activationEvents?.includes('*') ||
      manifest.activationEvents?.includes('onStartup')
    ) {
      this.activatePlugin(manifest.id);
    }
  }

  public async activatePlugin(pluginId: string): Promise<boolean> {
    const plugin = this.plugins.get(pluginId);
    if (!plugin) return false;
    if (plugin.activated) return true;

    try {
      if (plugin.activate) {
        const ctx: PluginContext = {
          pluginId,
          getMolecule: () => {
            const doc = documentStore.activeDoc;
            return doc ? doc.molecule : { atoms: [], bonds: [] };
          },
          applyTransaction: (op) => {
            documentStore.applyTransaction(op);
          },
          registerCommand: (commandId, handler) => {
            this.commandHandlers.set(commandId, handler);
          },
          activeTool: documentStore.activeTool,
          setActiveTool: (tool) => {
            documentStore.setActiveTool(tool);
          },
          
        };
        await plugin.activate(ctx);
      }
      plugin.activated = true;
      return true;
    } catch {
      return false;
    }
  }

  public getAllPlugins(): ChemdrawPluginManifest[] {
    return Array.from(this.plugins.values()).map((p) => p.manifest);
  }

  public getContributedCommands(): CommandContribution[] {
    const commands: CommandContribution[] = [];
    for (const p of this.plugins.values()) {
      if (p.manifest.contributes?.commands) {
        commands.push(...p.manifest.contributes.commands);
      }
    }
    return commands;
  }

  public getContributedTools(): ToolContribution[] {
    const tools: ToolContribution[] = [];
    for (const p of this.plugins.values()) {
      if (p.manifest.contributes?.tools) {
        tools.push(...p.manifest.contributes.tools);
      }
    }
    return tools;
  }

  public getContributedViews(): ViewContribution[] {
    const views: ViewContribution[] = [];
    for (const p of this.plugins.values()) {
      if (p.manifest.contributes?.views) {
        views.push(...p.manifest.contributes.views);
      }
    }
    return views;
  }

  public getContributedOverlays(): OverlayContribution[] {
    const overlays: OverlayContribution[] = [];
    for (const p of this.plugins.values()) {
      if (p.manifest.contributes?.overlays) {
        overlays.push(...p.manifest.contributes.overlays);
      }
    }
    return overlays;
  }

  /**
   * Register default built-in core plugins (ChemTools, Properties, NMR, Overlays)
   */
  private registerBuiltinCorePlugins() {
    this.registerPlugin({
      id: 'chemdraw.builtin.chemtools',
      name: 'Chemical Drawing Tools',
      version: '1.0.0',
      description: 'Standard chemical drawing tools (Single, Double, Triple, Wedges, Rings, Arrows, Brackets)',
      activationEvents: ['onStartup'],
      contributes: {
        tools: [
          { id: 'single', label: '单键 (Single)', icon: 'Slash', category: 'bond', shortcut: '1' },
          { id: 'double', label: '双键 (Double)', icon: 'Equal', category: 'bond', shortcut: '2' },
          { id: 'triple', label: '三键 (Triple)', icon: 'Menu', category: 'bond', shortcut: '3' },
          { id: 'wedge', label: '实楔形键 (Wedge)', icon: 'Play', category: 'bond', shortcut: 'w' },
          { id: 'dash', label: '虚楔形键 (Dash)', icon: 'Square', category: 'bond', shortcut: 'd' },
          { id: 'ring_benzene', label: '苯环 (Benzene)', icon: 'Hexagon', category: 'ring', shortcut: 'b' },
          { id: 'ring_cyclopentane', label: '环戊烷 (Cyclopentane)', icon: 'Pentagon', category: 'ring' },
          { id: 'ring_cyclohexane', label: '环己烷 (Cyclohexane)', icon: 'Hexagon', category: 'ring' },
        ],
      },
    });

    this.registerPlugin(
      {
        id: 'chemdraw.builtin.properties',
        name: 'Chemical Properties Inspector',
        version: '1.0.0',
        description: 'Instant calculation of molecular formula, molecular weight, elemental analysis, exact mass',
        activationEvents: ['*'],
        contributes: {
          views: [
            { id: 'properties', title: '属性检查器', location: 'sidebar', icon: 'Calculator' },
          ],
          commands: [
            { id: 'chemdraw.properties.refresh', title: '刷新理化属性计算', category: 'Structure' },
          ],
        },
      },
      (ctx) => {
        ctx.registerCommand('chemdraw.properties.refresh', () => {
          structureAnalysisStore.refreshAnalysis();
        });
      }
    );

    this.registerPlugin(
      {
        id: 'chemdraw.builtin.nmr',
        name: 'NMR Spectrum Predictor',
        version: '1.0.0',
        description: 'Interactive 1H and 13C NMR chemical shift and multiplicity spectrum simulation',
        activationEvents: ['*'],
        contributes: {
          views: [
            { id: 'nmr', title: '核磁共振谱图', location: 'panel', icon: 'Activity' },
          ],
          commands: [
            { id: 'chemdraw.nmr.predict1h', title: '预测 1H-NMR 核磁谱图', category: 'Analysis' },
            { id: 'chemdraw.nmr.predict13c', title: '预测 13C-NMR 核磁谱图', category: 'Analysis' },
          ],
        },
      },
      (ctx) => {
        ctx.registerCommand('chemdraw.nmr.predict1h', () => {
          structureAnalysisStore.refreshAnalysis();
        });
        ctx.registerCommand('chemdraw.nmr.predict13c', () => {
          structureAnalysisStore.refreshAnalysis();
        });
      }
    );

    this.registerPlugin(
      {
        id: 'chemdraw.builtin.overlays',
        name: 'CAD Viewport Overlays',
        version: '1.0.0',
        description: 'CAD-grade Crosshair hairline, mm/px Rulers, and Grid snapping aids',
        activationEvents: ['onStartup'],
        contributes: {
          overlays: [
            { id: 'crosshair', title: '十字准星 (Crosshair)', enabledByDefault: false },
            { id: 'ruler', title: 'CAD 标尺 (Ruler)', enabledByDefault: false },
            { id: 'grid', title: '点阵对齐参考网格 (Grid)', enabledByDefault: true },
          ],
        },
      }
    );
  }
}

export const pluginRegistry = new PluginRegistry();

if (typeof window !== 'undefined') {
  (window as any).__CHEMDRAW_PLUGIN_REGISTRY__ = pluginRegistry;
}
