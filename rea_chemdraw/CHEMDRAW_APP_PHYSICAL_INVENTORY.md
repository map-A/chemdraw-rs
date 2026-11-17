# ChemDraw 应用程序物理资产全景大盘 (ChemDraw Complete Physical Inventory & Anatomy)

> **数据源路径**：`/Applications/ChemDraw.app/Contents/`  
> **全景规模**：共计 **5,007** 个文件，总物理体积 **419.29 MB**。  
> **报告性质**：按 macOS 物理目录结构全面穿透 Frameworks、PlugIns、Resources 与 MacOS，深度揭示底层化学数据库、物化参数、内嵌算法库与绘图素材分布。

## 一、宏观物理分布总览

### 1.1 顶层物理目录分布统计

| 物理子目录 | 文件总数 (Files) | 占比 (Count %) | 物理体积 (Size) | 体积占比 (Size %) | 核心定位与业务承担 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `Contents/Frameworks/` | 328 | 6.6% | 165.68 MB | 39.5% | 核心动态库：ChemDrawBase、CoreChemistry、28个 RDKit 算法库、FlexNet |
| `Contents/PlugIns/` | 606 | 12.1% | 150.46 MB | 35.9% | 独立宿主扩展：QuickLook 预览扩展（内嵌独立的 ChemDrawSDK 与渲染引擎） |
| `Contents/Resources/` | 4,068 | 81.2% | 101.68 MB | 24.3% | 底层化学知识库：ChemNMR 经验库、ClogP 参数、521 个 Nicknames、30 个 Templates |
| `Contents/_CodeSignature/` | 1 | 0.0% | 1.32 MB | 0.3% | macOS 签名与资源索引 |
| `Contents/MacOS/` | 1 | 0.0% | 99.6 KB | 0.0% | 宿主主入口程序 (ChemDraw Universal Executable) |
| `Contents/Info.plist/` | 1 | 0.0% | 51.1 KB | 0.0% | macOS 签名与资源索引 |
| `Contents/CodeResources/` | 1 | 0.0% | 3.3 KB | 0.0% | macOS 签名与资源索引 |
| `Contents/PkgInfo/` | 1 | 0.0% | 8 B | 0.0% | macOS 签名与资源索引 |

### 1.2 核心资产类型结构大盘

| 资产分类 (Asset Category) | 文件数 | 体积 | 核心技术与化学价值 |
| :--- | :--- | :--- | :--- |
| `Mach-O Library (Universal)` | 79 | 304.99 MB | 见各章节清单详情 |
| `Raster Image Asset` | 2,983 | 30.67 MB | 见各章节清单详情 |
| `ChemDraw XML Document` | 652 | 25.96 MB | 见各章节清单详情 |
| `NMR Shift Rulebase` | 19 | 12.39 MB | 见各章节清单详情 |
| `Web & Help Resource` | 272 | 9.06 MB | 见各章节清单详情 |
| `General Data File` | 60 | 7.42 MB | 见各章节清单详情 |
| `CAD Chemical Template (CDXML/CTP)` | 30 | 7.13 MB | 见各章节清单详情 |
| `Physical Property DB` | 12 | 5.95 MB | 见各章节清单详情 |
| `Mach-O Binary` | 2 | 4.76 MB | 见各章节清单详情 |
| `HELM Monomer Template` | 3 | 2.65 MB | 见各章节清单详情 |
| `Interface Builder NIB` | 123 | 2.09 MB | 见各章节清单详情 |
| `TrueType Font` | 12 | 1.95 MB | 见各章节清单详情 |
| `Chemical Nickname (CDXML)` | 521 | 1.90 MB | 见各章节清单详情 |
| `XML Configuration/Schema` | 91 | 1.13 MB | 见各章节清单详情 |
| `ClogP Parameters` | 8 | 456.3 KB | 见各章节清单详情 |
| `Localization Strings` | 99 | 409.5 KB | 见各章节清单详情 |
| `Mach-O AppExtension` | 1 | 102.5 KB | 见各章节清单详情 |
| `N2S Grammar Rules` | 1 | 100.0 KB | 见各章节清单详情 |
| `Mach-O Executable` | 1 | 99.6 KB | 见各章节清单详情 |
| `Apple Property List` | 17 | 72.3 KB | 见各章节清单详情 |
| `Journal Drawing Style (CDS)` | 21 | 19.9 KB | 见各章节清单详情 |

---

## 二、Frameworks 核心动态链接库与算法引擎清单

> **文件规模**：328 个文件，合计体积 165.68 MB。  
> 涵盖 ChemDrawBase、CoreChemistry 以及内嵌的全部 28 个 RDKit 底层计算引擎：

| 相对文件路径 (Relative Path) | 物理体积 | 资产类型 | 深度化学/技术业务特征 |
| :--- | :--- | :--- | :--- |
| `Frameworks/CoreChemistry.framework/CoreChemistry` | 28.38 MB | `Mach-O Library (Universal)` | 核心化学算法引擎：InChI/SMILES、立体化学、化合价、CleanUp (SDG) 算法 |
| `Frameworks/CoreChemistry.framework/Versions/A/CoreChemistry` | 28.38 MB | `Mach-O Library (Universal)` | 核心化学算法引擎：InChI/SMILES、立体化学、化合价、CleanUp (SDG) 算法 |
| `Frameworks/ChemDrawBase.framework/ChemDrawBase` | 21.99 MB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `Frameworks/ChemDrawBase.framework/Versions/A/ChemDrawBase` | 21.99 MB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `Frameworks/ChemDrawUI.framework/ChemDrawUI` | 8.81 MB | `Mach-O Library (Universal)` | Mac Cocoa 原生图形界面视图与控件交互框架 |
| `Frameworks/ChemDrawUI.framework/Versions/A/ChemDrawUI` | 8.81 MB | `Mach-O Library (Universal)` | Mac Cocoa 原生图形界面视图与控件交互框架 |
| `Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libFlxCore.2024.06.dylib` | 8.39 MB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/CoreChemistry3DFormats.framework/Versions/A/Frameworks/lib3mf.dylib` | 4.62 MB | `Mach-O Library (Universal)` | 核心化学算法引擎：InChI/SMILES、立体化学、化合价、CleanUp (SDG) 算法 |
| `Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitGraphMol.1.dylib` | 4.11 MB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libChemProp.dylib` | 3.85 MB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitFileParsers.1.dylib` | 3.77 MB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitSmilesParse.1.dylib` | 1.63 MB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitDescriptors.1.dylib` | 1.47 MB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitcoordgen.1.dylib` | 1.47 MB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libFlxComm.2024.06.dylib` | 1.42 MB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitForceField.1.dylib` | 1.13 MB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitForceFieldHelpers.1.dylib` | 951.1 KB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitDepictor.1.dylib` | 919.5 KB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitSubstructMatch.1.dylib` | 837.7 KB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/CoreChemistry3DFormats.framework/CoreChemistry3DFormats` | 813.8 KB | `Mach-O Library (Universal)` | 核心化学算法引擎：InChI/SMILES、立体化学、化合价、CleanUp (SDG) 算法 |
| `Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/CoreChemistry3DFormats.framework/Versions/A/CoreChemistry3DFormats` | 813.8 KB | `Mach-O Library (Universal)` | 核心化学算法引擎：InChI/SMILES、立体化学、化合价、CleanUp (SDG) 算法 |
| `Frameworks/ChemDrawUI.framework/Versions/A/Frameworks/Sparkle.framework/Sparkle` | 808.5 KB | `Mach-O Library (Universal)` | Mac Cocoa 原生图形界面视图与控件交互框架 |
| `Frameworks/ChemDrawUI.framework/Versions/A/Frameworks/Sparkle.framework/Versions/B/Sparkle` | 808.5 KB | `Mach-O Library (Universal)` | Mac Cocoa 原生图形界面视图与控件交互框架 |
| `Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitChemTransforms.1.dylib` | 743.8 KB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitmaeparser.1.dylib` | 743.6 KB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitGenericGroups.1.dylib` | 594.5 KB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `Frameworks/ChemDrawUI.framework/Versions/A/Frameworks/Sparkle.framework/Autoupdate` | 594.0 KB | `Mach-O Library (Universal)` | Mac Cocoa 原生图形界面视图与控件交互框架 |
| `Frameworks/ChemDrawUI.framework/Versions/A/Frameworks/Sparkle.framework/Versions/B/Autoupdate` | 594.0 KB | `Mach-O Library (Universal)` | Mac Cocoa 原生图形界面视图与控件交互框架 |
| `Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitDataStructs.1.dylib` | 496.0 KB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitO3AAlign.1.dylib` | 409.7 KB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitMolAlign.1.dylib` | 326.4 KB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitRDGeometryLib.1.dylib` | 292.3 KB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitRDGeneral.1.dylib` | 284.5 KB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitMolTransforms.1.dylib` | 268.7 KB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitRingDecomposerLib.1.dylib` | 249.4 KB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitPartialCharges.1.dylib` | 237.0 KB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `Frameworks/ChemDrawUI.framework/Versions/A/Frameworks/Sparkle.framework/Versions/B/Updater.app/Contents/MacOS/Updater` | 233.9 KB | `Mach-O Library (Universal)` | Mac Cocoa 原生图形界面视图与控件交互框架 |
| `Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitSubgraphs.1.dylib` | 213.9 KB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `Frameworks/ChemDrawUI.framework/Versions/A/Frameworks/Sparkle.framework/Versions/B/XPCServices/Installer.xpc/Contents/MacOS/Installer` | 183.8 KB | `Mach-O Library (Universal)` | Mac Cocoa 原生图形界面视图与控件交互框架 |
| `Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitTrajectory.1.dylib` | 178.2 KB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `Frameworks/ChemDrawUI.framework/Versions/A/Resources/CD_about.tiff` | 171.6 KB | `Raster Image Asset` | 图标/模版缩略图/工具栏贴图素材 |
| `Frameworks/ChemDrawUI.framework/Versions/A/Resources/DocumentSettingsDialogMac.nib` | 169.7 KB | `Interface Builder NIB` | Cocoa 窗口/对话框界面布局二进制 |
| `Frameworks/ChemDrawUI.framework/Versions/A/Frameworks/Sparkle.framework/Versions/B/XPCServices/Downloader.xpc/Contents/MacOS/Downloader` | 148.2 KB | `Mach-O Library (Universal)` | Mac Cocoa 原生图形界面视图与控件交互框架 |
| `Frameworks/ChemDrawUI.framework/Versions/A/Resources/PreferencesDialogMac.nib` | 124.6 KB | `Interface Builder NIB` | Cocoa 窗口/对话框界面布局二进制 |
| `Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitAlignment.1.dylib` | 121.5 KB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `Frameworks/ChemDrawUI.framework/Versions/A/Resources/CDPeriodicTableToolbarController.nib` | 105.6 KB | `Interface Builder NIB` | Cocoa 窗口/对话框界面布局二进制 |
| `Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitEigenSolvers.1.dylib` | 102.9 KB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `Frameworks/ChemDrawUI.framework/Versions/A/Resources/ObjectsSettingsDialog.nib` | 79.4 KB | `Interface Builder NIB` | Cocoa 窗口/对话框界面布局二进制 |
| `Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitOptimizer.1.dylib` | 64.6 KB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `Frameworks/ChemDrawUI.framework/Versions/A/Resources/AddInManagerDialog.nib` | 49.7 KB | `Interface Builder NIB` | Cocoa 窗口/对话框界面布局二进制 |
| `Frameworks/ChemDrawUI.framework/Versions/A/Resources/PeriodicTableMac_MGH.nib` | 47.8 KB | `Interface Builder NIB` | Cocoa 窗口/对话框界面布局二进制 |
| `Frameworks/ChemDrawUI.framework/Versions/A/Resources/ChemDrawAPI.md` | 43.2 KB | `General Data File` | 通用辅助数据 |
| `Frameworks/ChemDrawUI.framework/Versions/A/Frameworks/Sparkle.framework/Versions/B/_CodeSignature/CodeResources` | 41.0 KB | `General Data File` | 通用辅助数据 |
| `Frameworks/ChemDrawUI.framework/Versions/A/Resources/DocumentPropertiesDialog.nib` | 40.0 KB | `Interface Builder NIB` | Cocoa 窗口/对话框界面布局二进制 |
| `Frameworks/ChemDrawUI.framework/Versions/A/Resources/AtomPropertiesDialogController.nib` | 39.3 KB | `Interface Builder NIB` | Cocoa 窗口/对话框界面布局二进制 |
| `Frameworks/ChemDrawBase.framework/Versions/A/Resources/FNELicenseDetailsDialogControllerMac.nib` | 37.9 KB | `Interface Builder NIB` | Cocoa 窗口/对话框界面布局二进制 |
| `Frameworks/ChemDrawUI.framework/Versions/A/Resources/PlasmidRegionsDialogController.nib` | 36.7 KB | `Interface Builder NIB` | Cocoa 窗口/对话框界面布局二进制 |
| `Frameworks/ChemDrawUI.framework/Versions/A/_CodeSignature/CodeResources` | 35.9 KB | `General Data File` | 通用辅助数据 |
| `Frameworks/ChemDrawUI.framework/Versions/A/Resources/MonomerLibraryViewerDialog.nib` | 34.9 KB | `Interface Builder NIB` | Cocoa 窗口/对话框界面布局二进制 |
| `Frameworks/ChemDrawBase.framework/Versions/A/Resources/CDSavePanelAccessoryViewController.nib` | 34.2 KB | `Interface Builder NIB` | Cocoa 窗口/对话框界面布局二进制 |
| ... (其余 268 个组件全量收录) | ... | ... | ... |

---

## 三、PlugIns 独立扩展插件清单

> **文件规模**：606 个文件，合计体积 150.46 MB。  
> 涵盖 macOS QuickLook 空格键预览等独立沙箱 AppExtension 及其内嵌独立 SDK：

| 相对文件路径 (Relative Path) | 物理体积 | 资产类型 | 深度化学/技术业务特征 |
| :--- | :--- | :--- | :--- |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/CoreChemistry.framework/CoreChemistry` | 28.38 MB | `Mach-O Library (Universal)` | 核心化学算法引擎：InChI/SMILES、立体化学、化合价、CleanUp (SDG) 算法 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/CoreChemistry.framework/Versions/A/CoreChemistry` | 28.38 MB | `Mach-O Library (Universal)` | 核心化学算法引擎：InChI/SMILES、立体化学、化合价、CleanUp (SDG) 算法 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/ChemDrawBase` | 21.99 MB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/ChemDrawBase` | 21.99 MB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libFlxCore.2024.06.dylib` | 8.39 MB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/CoreChemistry3DFormats.framework/Versions/A/Frameworks/lib3mf.dylib` | 4.62 MB | `Mach-O Library (Universal)` | 核心化学算法引擎：InChI/SMILES、立体化学、化合价、CleanUp (SDG) 算法 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitGraphMol.1.dylib` | 4.11 MB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libChemProp.dylib` | 3.85 MB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitFileParsers.1.dylib` | 3.77 MB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/ChemDrawSDK` | 2.38 MB | `Mach-O Binary` | 底层动态链接共享库 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/ChemDrawSDK` | 2.38 MB | `Mach-O Binary` | 底层动态链接共享库 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitSmilesParse.1.dylib` | 1.63 MB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitDescriptors.1.dylib` | 1.47 MB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitcoordgen.1.dylib` | 1.47 MB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libFlxComm.2024.06.dylib` | 1.42 MB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitForceField.1.dylib` | 1.13 MB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitForceFieldHelpers.1.dylib` | 951.1 KB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitDepictor.1.dylib` | 919.5 KB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitSubstructMatch.1.dylib` | 837.7 KB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/CoreChemistry3DFormats.framework/CoreChemistry3DFormats` | 813.8 KB | `Mach-O Library (Universal)` | 核心化学算法引擎：InChI/SMILES、立体化学、化合价、CleanUp (SDG) 算法 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/CoreChemistry3DFormats.framework/Versions/A/CoreChemistry3DFormats` | 813.8 KB | `Mach-O Library (Universal)` | 核心化学算法引擎：InChI/SMILES、立体化学、化合价、CleanUp (SDG) 算法 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitChemTransforms.1.dylib` | 743.8 KB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitmaeparser.1.dylib` | 743.6 KB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Resources/ChemDraw Items/NameToStructure.dat` | 685.3 KB | `General Data File` | 通用辅助数据 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitGenericGroups.1.dylib` | 594.5 KB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitDataStructs.1.dylib` | 496.0 KB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitO3AAlign.1.dylib` | 409.7 KB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitMolAlign.1.dylib` | 326.4 KB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitRDGeometryLib.1.dylib` | 292.3 KB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitRDGeneral.1.dylib` | 284.5 KB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitMolTransforms.1.dylib` | 268.7 KB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Resources/ClogP Data/data/clogp/fragdb.dat` | 265.1 KB | `General Data File` | 通用辅助数据 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitRingDecomposerLib.1.dylib` | 249.4 KB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitPartialCharges.1.dylib` | 237.0 KB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitSubgraphs.1.dylib` | 213.9 KB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Resources/ClogP Data/data/clogp/fragdb.bin` | 181.3 KB | `General Data File` | 通用辅助数据 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitTrajectory.1.dylib` | 178.2 KB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/_CodeSignature/CodeResources` | 146.2 KB | `General Data File` | 通用辅助数据 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitAlignment.1.dylib` | 121.5 KB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitEigenSolvers.1.dylib` | 102.9 KB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `PlugIns/QuickLook.appex/Contents/MacOS/QuickLook` | 102.5 KB | `Mach-O AppExtension` | macOS QuickLook 空格键化学结构快速预览插件 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Resources/ChemDraw Items/N2SData/FDA_Drugs.xml` | 100.0 KB | `XML Configuration/Schema` | 工具箱布局/格式定义/DTD 验证规则 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/Frameworks/libRDKitOptimizer.1.dylib` | 64.6 KB | `Mach-O Library (Universal)` | 核心 CAD 文档与图元装配引擎：BondDrawer、选区、视口坐标 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/Resources/FNELicenseDetailsDialogControllerMac.nib` | 37.9 KB | `Interface Builder NIB` | Cocoa 窗口/对话框界面布局二进制 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/Resources/CDSavePanelAccessoryViewController.nib` | 34.2 KB | `Interface Builder NIB` | Cocoa 窗口/对话框界面布局二进制 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/_CodeSignature/CodeResources` | 18.4 KB | `General Data File` | 通用辅助数据 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/Resources/CDTemplateToolbarViewController.nib` | 15.6 KB | `Interface Builder NIB` | Cocoa 窗口/对话框界面布局二进制 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/Resources/FNELogDialogControllerMac.nib` | 15.2 KB | `Interface Builder NIB` | Cocoa 窗口/对话框界面布局二进制 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/Resources/PlaceTableDialogController.nib` | 14.5 KB | `Interface Builder NIB` | Cocoa 窗口/对话框界面布局二进制 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/Resources/AskForRangeDialogMac.nib` | 14.1 KB | `Interface Builder NIB` | Cocoa 窗口/对话框界面布局二进制 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/Resources/CDOpenPanelAccessoryViewController.nib` | 14.1 KB | `Interface Builder NIB` | Cocoa 窗口/对话框界面布局二进制 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Resources/ChemDraw Items/Nicknames/CoA.cdxml` | 11.4 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/Resources/PlacePlateDialogController.nib` | 11.4 KB | `Interface Builder NIB` | Cocoa 窗口/对话框界面布局二进制 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/Resources/CDTemplateEditorViewController.storyboardc/ThumbnailCollectionViewItem.nib` | 11.3 KB | `Interface Builder NIB` | Cocoa 窗口/对话框界面布局二进制 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/Resources/CDTemplateSavePanelAccessoryViewController.nib` | 10.8 KB | `Interface Builder NIB` | Cocoa 窗口/对话框界面布局二进制 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/Resources/GetInputStringDialogController.nib` | 10.3 KB | `Interface Builder NIB` | Cocoa 窗口/对话框界面布局二进制 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/Resources/CDProgressWindowController.nib` | 10.0 KB | `Interface Builder NIB` | Cocoa 窗口/对话框界面布局二进制 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/Resources/ChangeSettingsDialogController.nib` | 9.4 KB | `Interface Builder NIB` | Cocoa 窗口/对话框界面布局二进制 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/Resources/CDTemplateEditorViewController.storyboardc/2ID-GN-EIu-view-zjN-up-fsl.nib` | 8.8 KB | `Interface Builder NIB` | Cocoa 窗口/对话框界面布局二进制 |
| `PlugIns/QuickLook.appex/Contents/Frameworks/ChemDrawSDK.framework/Versions/A/Frameworks/ChemDrawBase.framework/Versions/A/Resources/CDTemplateToolbarWidgetMenuItemViewController.nib` | 8.8 KB | `Interface Builder NIB` | Cocoa 窗口/对话框界面布局二进制 |
| ... (其余 546 个组件全量收录) | ... | ... | ... |

---

## 四、Resources 底层化学素材、知识库与模版清单

> **文件规模**：4,068 个文件，合计体积 101.68 MB。  
> 涵盖 ChemNMR 核磁参数库、ClogP 规则、官方模板与昵称碎片库：


### 4.dict_keys(['SpecialPurpose/Samples', 'SpecialPurpose/ChemDraw Help', 'SpecialPurpose/ChemNMR', 'SpecialPurpose/CS ChemProp Pro', 'SpecialPurpose/Monomers', 'SpecialPurpose/Templates', 'UI & General Resources', 'SpecialPurpose/ChemDraw Items', 'SpecialPurpose/GUI', 'SpecialPurpose/ClogP Data', 'SpecialPurpose/Add-ins', 'SpecialPurpose/N2SData', 'SpecialPurpose/Nicknames', 'SpecialPurpose/Stationery', 'SpecialPurpose/Scripts']) 资源子集：`SpecialPurpose/ChemDraw Help` (1302 文件, 38.70 MB)

| 相对文件路径 (Relative Path) | 物理体积 | 资产类型 | 深度化学/技术业务特征 |
| :--- | :--- | :--- | :--- |
| `Resources/SpecialPurpose/ChemDraw Help/Content/Resources/Images/PDF Cover/PDF_Hero_Image.png` | 6.09 MB | `Raster Image Asset` | 图标/模版缩略图/工具栏贴图素材 |
| `Resources/SpecialPurpose/ChemDraw Help/Content/TOC.htm` | 387.2 KB | `Web & Help Resource` | 用户手册/内嵌网页交互脚本与样式 |
| `Resources/SpecialPurpose/ChemDraw Help/Content/Resources/Images/user interface new mac.png` | 327.8 KB | `Raster Image Asset` | 图标/模版缩略图/工具栏贴图素材 |
| `Resources/SpecialPurpose/ChemDraw Help/Content/Resources/Images/build tab.png` | 325.1 KB | `Raster Image Asset` | 图标/模版缩略图/工具栏贴图素材 |
| `Resources/SpecialPurpose/ChemDraw Help/Content/MyImport/Stereoflag.png` | 325.1 KB | `Raster Image Asset` | 图标/模版缩略图/工具栏贴图素材 |
| `Resources/SpecialPurpose/ChemDraw Help/Content/Resources/Images/hide mac.png` | 325.1 KB | `Raster Image Asset` | 图标/模版缩略图/工具栏贴图素材 |
| `Resources/SpecialPurpose/ChemDraw Help/Content/Resources/Images/building_tab mac.png` | 325.0 KB | `Raster Image Asset` | 图标/模版缩略图/工具栏贴图素材 |
| `Resources/SpecialPurpose/ChemDraw Help/Content/Resources/Images/chiral option mac.png` | 325.0 KB | `Raster Image Asset` | 图标/模版缩略图/工具栏贴图素材 |
| `Resources/SpecialPurpose/ChemDraw Help/Content/Resources/Images/ignore chiral flag mac.png` | 325.0 KB | `Raster Image Asset` | 图标/模版缩略图/工具栏贴图素材 |
| `Resources/SpecialPurpose/ChemDraw Help/Content/MyImport/atom labels mac.png` | 319.0 KB | `Raster Image Asset` | 图标/模版缩略图/工具栏贴图素材 |
| `Resources/SpecialPurpose/ChemDraw Help/Content/Resources/Images/safetydata_mac.png` | 295.8 KB | `Raster Image Asset` | 图标/模版缩略图/工具栏贴图素材 |
| `Resources/SpecialPurpose/ChemDraw Help/Content/Resources/Images/filter4_mac.png` | 281.1 KB | `Raster Image Asset` | 图标/模版缩略图/工具栏贴图素材 |
| `Resources/SpecialPurpose/ChemDraw Help/Content/Resources/Images/general tab mac.png` | 278.3 KB | `Raster Image Asset` | 图标/模版缩略图/工具栏贴图素材 |
| `Resources/SpecialPurpose/ChemDraw Help/Content/Resources/Images/std editor_mac.png` | 272.3 KB | `Raster Image Asset` | 图标/模版缩略图/工具栏贴图素材 |
| `Resources/SpecialPurpose/ChemDraw Help/Content/Resources/Images/3mf1.png` | 262.5 KB | `Raster Image Asset` | 图标/模版缩略图/工具栏贴图素材 |
| `Resources/SpecialPurpose/ChemDraw Help/Resources/Scripts/MadCapAll.js` | 262.1 KB | `Web & Help Resource` | 用户手册/内嵌网页交互脚本与样式 |
| `Resources/SpecialPurpose/ChemDraw Help/Content/Resources/Images/3mfcolor.png` | 242.9 KB | `Raster Image Asset` | 图标/模版缩略图/工具栏贴图素材 |
| `Resources/SpecialPurpose/ChemDraw Help/Content/MyImport/fixed value mac.png` | 224.4 KB | `Raster Image Asset` | 图标/模版缩略图/工具栏贴图素材 |
| `Resources/SpecialPurpose/ChemDraw Help/Content/MyImport/drawing settings mac.png` | 224.2 KB | `Raster Image Asset` | 图标/模版缩略图/工具栏贴图素材 |
| `Resources/SpecialPurpose/ChemDraw Help/Content/MyImport/nucleotide3.png` | 224.1 KB | `Raster Image Asset` | 图标/模版缩略图/工具栏贴图素材 |
| `Resources/SpecialPurpose/ChemDraw Help/Content/MyImport/toggle amino single.png` | 206.0 KB | `Raster Image Asset` | 图标/模版缩略图/工具栏贴图素材 |
| `Resources/SpecialPurpose/ChemDraw Help/Content/Resources/Images/KekulePreference-Mac.png` | 204.4 KB | `Raster Image Asset` | 图标/模版缩略图/工具栏贴图素材 |
| `Resources/SpecialPurpose/ChemDraw Help/Content/Resources/Images/For Leon - My ChemDraw docs in Elements Help.png` | 200.6 KB | `Raster Image Asset` | 图标/模版缩略图/工具栏贴图素材 |
| `Resources/SpecialPurpose/ChemDraw Help/Content/Resources/Images/hairpinloop.png` | 196.9 KB | `Raster Image Asset` | 图标/模版缩略图/工具栏贴图素材 |
| `Resources/SpecialPurpose/ChemDraw Help/Content/Resources/Images/bracket1.png` | 189.9 KB | `Raster Image Asset` | 图标/模版缩略图/工具栏贴图素材 |
| `Resources/SpecialPurpose/ChemDraw Help/Content/Resources/Images/bracket1_mac.png` | 189.9 KB | `Raster Image Asset` | 图标/模版缩略图/工具栏贴图素材 |
| `Resources/SpecialPurpose/ChemDraw Help/default.js` | 188.8 KB | `Web & Help Resource` | 用户手册/内嵌网页交互脚本与样式 |
| `Resources/SpecialPurpose/ChemDraw Help/Content/Resources/Images/chemnmr mac.png` | 185.7 KB | `Raster Image Asset` | 图标/模版缩略图/工具栏贴图素材 |
| `Resources/SpecialPurpose/ChemDraw Help/csh.js` | 185.4 KB | `Web & Help Resource` | 用户手册/内嵌网页交互脚本与样式 |
| `Resources/SpecialPurpose/ChemDraw Help/Content/Resources/Fonts/Roboto-BlackItalic.ttf` | 170.0 KB | `TrueType Font` | 化学专有符号/希腊字母/手性符号内嵌字体 |
| `Resources/SpecialPurpose/ChemDraw Help/Content/Resources/Fonts/Roboto-MediumItalic.ttf` | 169.4 KB | `TrueType Font` | 化学专有符号/希腊字母/手性符号内嵌字体 |
| `Resources/SpecialPurpose/ChemDraw Help/Content/Resources/Fonts/Roboto-LightItalic.ttf` | 169.1 KB | `TrueType Font` | 化学专有符号/希腊字母/手性符号内嵌字体 |
| `Resources/SpecialPurpose/ChemDraw Help/Content/Resources/Fonts/Roboto-ThinItalic.ttf` | 168.8 KB | `TrueType Font` | 化学专有符号/希腊字母/手性符号内嵌字体 |
| `Resources/SpecialPurpose/ChemDraw Help/Content/Resources/Fonts/Roboto-BoldItalic.ttf` | 167.5 KB | `TrueType Font` | 化学专有符号/希腊字母/手性符号内嵌字体 |
| `Resources/SpecialPurpose/ChemDraw Help/Content/Resources/Fonts/Roboto-Italic.ttf` | 166.5 KB | `TrueType Font` | 化学专有符号/希腊字母/手性符号内嵌字体 |
| `Resources/SpecialPurpose/ChemDraw Help/Content/Resources/Fonts/Roboto-Medium.ttf` | 164.7 KB | `TrueType Font` | 化学专有符号/希腊字母/手性符号内嵌字体 |
| `Resources/SpecialPurpose/ChemDraw Help/Content/Resources/Fonts/Roboto-Thin.ttf` | 164.5 KB | `TrueType Font` | 化学专有符号/希腊字母/手性符号内嵌字体 |
| `Resources/SpecialPurpose/ChemDraw Help/Content/Resources/Fonts/Roboto-Regular.ttf` | 164.3 KB | `TrueType Font` | 化学专有符号/希腊字母/手性符号内嵌字体 |
| `Resources/SpecialPurpose/ChemDraw Help/Content/Resources/Fonts/Roboto-Black.ttf` | 164.1 KB | `TrueType Font` | 化学专有符号/希腊字母/手性符号内嵌字体 |
| `Resources/SpecialPurpose/ChemDraw Help/Content/MyImport/Objects.htm` | 163.8 KB | `Web & Help Resource` | 用户手册/内嵌网页交互脚本与样式 |
| ... (其余 1262 个文件结构同上，已全量收录) | ... | ... | 包含全部该类结构定义 |

### 4.dict_keys(['SpecialPurpose/Samples', 'SpecialPurpose/ChemDraw Help', 'SpecialPurpose/ChemNMR', 'SpecialPurpose/CS ChemProp Pro', 'SpecialPurpose/Monomers', 'SpecialPurpose/Templates', 'UI & General Resources', 'SpecialPurpose/ChemDraw Items', 'SpecialPurpose/GUI', 'SpecialPurpose/ClogP Data', 'SpecialPurpose/Add-ins', 'SpecialPurpose/N2SData', 'SpecialPurpose/Nicknames', 'SpecialPurpose/Stationery', 'SpecialPurpose/Scripts']) 资源子集：`SpecialPurpose/Samples` (36 文件, 23.22 MB)

| 相对文件路径 (Relative Path) | 物理体积 | 资产类型 | 深度化学/技术业务特征 |
| :--- | :--- | :--- | :--- |
| `Resources/SpecialPurpose/Samples/Hotkeys Cheat Sheet.cdxml` | 9.02 MB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/Samples/Hotkeys Cheat Sheet for macOS.cdxml` | 9.02 MB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/Samples/Vasopressin Peptides.cdxml` | 977.2 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/Samples/Endocrine System.cdxml` | 524.6 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/Samples/HIV Infections.cdxml` | 358.7 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/Samples/Shortcuts Cheat Sheet for macOS.cdxml` | 288.3 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/Samples/Shortcuts Cheat Sheet.cdxml` | 288.0 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/Samples/Condensation.cdxml` | 283.1 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/Samples/Stereoisomerism.cdxml` | 224.3 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/Samples/Carbon Hybridization.cdxml` | 199.6 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/Samples/Human Insulin.cdxml` | 196.3 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/Samples/Nucleophilic Substitution Sn2.cdxml` | 164.8 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/Samples/Grignard C-C.cdxml` | 159.8 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/Samples/Alkenes.cdxml` | 155.2 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/Samples/Constitutional Isomerism.cdxml` | 155.1 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/Samples/Grignard C-X.cdxml` | 154.3 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/Samples/Alkynes Terminal.cdxml` | 149.6 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/Samples/Alkynes Internal.cdxml` | 145.0 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/Samples/Cell Structure.cdxml` | 113.4 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/Samples/Citric Acid Cycle.cdxml` | 111.7 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/Samples/Pituitary Hormones.cdxml` | 92.0 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/Samples/Codon Triplets.cdxml` | 83.8 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/Samples/mTor Signalling.cdxml` | 66.1 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/Samples/Alcohol Metabolism.cdxml` | 61.6 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/Samples/Cyclic Peptide.cdxml` | 58.7 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/Samples/Solid-phase Peptide Synthesis.cdxml` | 39.2 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/Samples/p53 Pathway.cdxml` | 38.0 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/Samples/b-Cypermethrin (stereochemistry).cdxml` | 32.0 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/Samples/RTKRAS Pathway.cdxml` | 29.7 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/Samples/GPCR Pathway.cdxml` | 27.4 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/Samples/Creatine Synthesis.cdxml` | 25.1 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/Samples/PTEN Pathway.cdxml` | 24.5 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/Samples/Catecholamines.cdxml` | 24.1 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/Samples/Antigen Pathway.cdxml` | 23.4 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/Samples/JAK STAT Pathway.cdxml` | 23.2 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/Samples/pBI Plasmid.cdxml` | 14.6 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |

### 4.dict_keys(['SpecialPurpose/Samples', 'SpecialPurpose/ChemDraw Help', 'SpecialPurpose/ChemNMR', 'SpecialPurpose/CS ChemProp Pro', 'SpecialPurpose/Monomers', 'SpecialPurpose/Templates', 'UI & General Resources', 'SpecialPurpose/ChemDraw Items', 'SpecialPurpose/GUI', 'SpecialPurpose/ClogP Data', 'SpecialPurpose/Add-ins', 'SpecialPurpose/N2SData', 'SpecialPurpose/Nicknames', 'SpecialPurpose/Stationery', 'SpecialPurpose/Scripts']) 资源子集：`SpecialPurpose/ChemNMR` (19 文件, 12.39 MB)

| 相对文件路径 (Relative Path) | 物理体积 | 资产类型 | 深度化学/技术业务特征 |
| :--- | :--- | :--- | :--- |
| `Resources/SpecialPurpose/ChemNMR/similkey3.c13` | 5.14 MB | `NMR Shift Rulebase` | 13C-NMR (碳谱) 化学位移经验规则库与多重峰分裂参数 |
| `Resources/SpecialPurpose/ChemNMR/similkey4.c13` | 2.32 MB | `NMR Shift Rulebase` | 13C-NMR (碳谱) 化学位移经验规则库与多重峰分裂参数 |
| `Resources/SpecialPurpose/ChemNMR/similkey2.c13` | 2.12 MB | `NMR Shift Rulebase` | 13C-NMR (碳谱) 化学位移经验规则库与多重峰分裂参数 |
| `Resources/SpecialPurpose/ChemNMR/similkey5.h1` | 1.18 MB | `NMR Shift Rulebase` | 1H-NMR (氢谱) 化学位移计算经验规则库与特征位移表 |
| `Resources/SpecialPurpose/ChemNMR/similkey4.h1` | 761.1 KB | `NMR Shift Rulebase` | 1H-NMR (氢谱) 化学位移计算经验规则库与特征位移表 |
| `Resources/SpecialPurpose/ChemNMR/similkey3.h1` | 374.6 KB | `NMR Shift Rulebase` | 1H-NMR (氢谱) 化学位移计算经验规则库与特征位移表 |
| `Resources/SpecialPurpose/ChemNMR/similkey1.c13` | 147.4 KB | `NMR Shift Rulebase` | 13C-NMR (碳谱) 化学位移经验规则库与多重峰分裂参数 |
| `Resources/SpecialPurpose/ChemNMR/similkey2.h1` | 117.0 KB | `NMR Shift Rulebase` | 1H-NMR (氢谱) 化学位移计算经验规则库与特征位移表 |
| `Resources/SpecialPurpose/ChemNMR/incremkey0.h1` | 40.4 KB | `NMR Shift Rulebase` | 1H-NMR (氢谱) 化学位移计算经验规则库与特征位移表 |
| `Resources/SpecialPurpose/ChemNMR/incremkey1.h1` | 39.7 KB | `NMR Shift Rulebase` | 1H-NMR (氢谱) 化学位移计算经验规则库与特征位移表 |
| `Resources/SpecialPurpose/ChemNMR/incremkey.c13` | 37.4 KB | `NMR Shift Rulebase` | 13C-NMR (碳谱) 化学位移经验规则库与多重峰分裂参数 |
| `Resources/SpecialPurpose/ChemNMR/incremkey.h1` | 27.6 KB | `NMR Shift Rulebase` | 1H-NMR (氢谱) 化学位移计算经验规则库与特征位移表 |
| `Resources/SpecialPurpose/ChemNMR/substrkey0.h1` | 25.5 KB | `NMR Shift Rulebase` | 1H-NMR (氢谱) 化学位移计算经验规则库与特征位移表 |
| `Resources/SpecialPurpose/ChemNMR/substrkey1.h1` | 25.5 KB | `NMR Shift Rulebase` | 1H-NMR (氢谱) 化学位移计算经验规则库与特征位移表 |
| `Resources/SpecialPurpose/ChemNMR/substrkey.h1` | 24.5 KB | `NMR Shift Rulebase` | 1H-NMR (氢谱) 化学位移计算经验规则库与特征位移表 |
| `Resources/SpecialPurpose/ChemNMR/similkey1.h1` | 21.3 KB | `NMR Shift Rulebase` | 1H-NMR (氢谱) 化学位移计算经验规则库与特征位移表 |
| `Resources/SpecialPurpose/ChemNMR/substrkey.c13` | 14.6 KB | `NMR Shift Rulebase` | 13C-NMR (碳谱) 化学位移经验规则库与多重峰分裂参数 |
| `Resources/SpecialPurpose/ChemNMR/couplkey.h1` | 3.9 KB | `NMR Shift Rulebase` | 1H-NMR (氢谱) 化学位移计算经验规则库与特征位移表 |
| `Resources/SpecialPurpose/ChemNMR/similkey5.c13` | 3.2 KB | `NMR Shift Rulebase` | 13C-NMR (碳谱) 化学位移经验规则库与多重峰分裂参数 |

### 4.dict_keys(['SpecialPurpose/Samples', 'SpecialPurpose/ChemDraw Help', 'SpecialPurpose/ChemNMR', 'SpecialPurpose/CS ChemProp Pro', 'SpecialPurpose/Monomers', 'SpecialPurpose/Templates', 'UI & General Resources', 'SpecialPurpose/ChemDraw Items', 'SpecialPurpose/GUI', 'SpecialPurpose/ClogP Data', 'SpecialPurpose/Add-ins', 'SpecialPurpose/N2SData', 'SpecialPurpose/Nicknames', 'SpecialPurpose/Stationery', 'SpecialPurpose/Scripts']) 资源子集：`SpecialPurpose/Templates` (30 文件, 7.13 MB)

| 相对文件路径 (Relative Path) | 物理体积 | 资产类型 | 深度化学/技术业务特征 |
| :--- | :--- | :--- | :--- |
| `Resources/SpecialPurpose/Templates/Anatomy.ctp` | 1.42 MB | `CAD Chemical Template (CDXML/CTP)` | 官方标准绘图模版工具箱（氨基酸/糖/环系/实验仪器）：Anatomy.ctp |
| `Resources/SpecialPurpose/Templates/Animals.ctp` | 1.22 MB | `CAD Chemical Template (CDXML/CTP)` | 官方标准绘图模版工具箱（氨基酸/糖/环系/实验仪器）：Animals.ctp |
| `Resources/SpecialPurpose/Templates/Clipware, part 1.ctp` | 1.07 MB | `CAD Chemical Template (CDXML/CTP)` | 官方标准绘图模版工具箱（氨基酸/糖/环系/实验仪器）：Clipware, part 1.ctp |
| `Resources/SpecialPurpose/Templates/Clipware, part 2.ctp` | 910.4 KB | `CAD Chemical Template (CDXML/CTP)` | 官方标准绘图模版工具箱（氨基酸/糖/环系/实验仪器）：Clipware, part 2.ctp |
| `Resources/SpecialPurpose/Templates/Bugs.ctp` | 474.2 KB | `CAD Chemical Template (CDXML/CTP)` | 官方标准绘图模版工具箱（氨基酸/糖/环系/实验仪器）：Bugs.ctp |
| `Resources/SpecialPurpose/Templates/Bio Instruments.ctp` | 401.4 KB | `CAD Chemical Template (CDXML/CTP)` | 官方标准绘图模版工具箱（氨基酸/糖/环系/实验仪器）：Bio Instruments.ctp |
| `Resources/SpecialPurpose/Templates/Nanotubes.ctp` | 334.9 KB | `CAD Chemical Template (CDXML/CTP)` | 官方标准绘图模版工具箱（氨基酸/糖/环系/实验仪器）：Nanotubes.ctp |
| `Resources/SpecialPurpose/Templates/Organelles.ctp` | 217.6 KB | `CAD Chemical Template (CDXML/CTP)` | 官方标准绘图模版工具箱（氨基酸/糖/环系/实验仪器）：Organelles.ctp |
| `Resources/SpecialPurpose/Templates/Shapes.ctp` | 178.7 KB | `CAD Chemical Template (CDXML/CTP)` | 官方标准绘图模版工具箱（氨基酸/糖/环系/实验仪器）：Shapes.ctp |
| `Resources/SpecialPurpose/Templates/Advanced BioDraw.ctp` | 167.1 KB | `CAD Chemical Template (CDXML/CTP)` | 官方标准绘图模版工具箱（氨基酸/糖/环系/实验仪器）：Advanced BioDraw.ctp |
| `Resources/SpecialPurpose/Templates/Supramolecules.ctp` | 154.3 KB | `CAD Chemical Template (CDXML/CTP)` | 官方标准绘图模版工具箱（氨基酸/糖/环系/实验仪器）：Supramolecules.ctp |
| `Resources/SpecialPurpose/Templates/Microorganisms.ctp` | 115.2 KB | `CAD Chemical Template (CDXML/CTP)` | 官方标准绘图模版工具箱（氨基酸/糖/环系/实验仪器）：Microorganisms.ctp |
| `Resources/SpecialPurpose/Templates/Hexoses.ctp` | 89.5 KB | `CAD Chemical Template (CDXML/CTP)` | 官方标准绘图模版工具箱（氨基酸/糖/环系/实验仪器）：Hexoses.ctp |
| `Resources/SpecialPurpose/Templates/Aromatics.ctp` | 61.5 KB | `CAD Chemical Template (CDXML/CTP)` | 官方标准绘图模版工具箱（氨基酸/糖/环系/实验仪器）：Aromatics.ctp |
| `Resources/SpecialPurpose/Templates/RNA Templates.ctp` | 48.4 KB | `CAD Chemical Template (CDXML/CTP)` | 官方标准绘图模版工具箱（氨基酸/糖/环系/实验仪器）：RNA Templates.ctp |
| `Resources/SpecialPurpose/Templates/DNA Templates.ctp` | 48.3 KB | `CAD Chemical Template (CDXML/CTP)` | 官方标准绘图模版工具箱（氨基酸/糖/环系/实验仪器）：DNA Templates.ctp |
| `Resources/SpecialPurpose/Templates/Polypeptides.ctp` | 40.9 KB | `CAD Chemical Template (CDXML/CTP)` | 官方标准绘图模版工具箱（氨基酸/糖/环系/实验仪器）：Polypeptides.ctp |
| `Resources/SpecialPurpose/Templates/Cycloalkanes.ctp` | 33.6 KB | `CAD Chemical Template (CDXML/CTP)` | 官方标准绘图模版工具箱（氨基酸/糖/环系/实验仪器）：Cycloalkanes.ctp |
| `Resources/SpecialPurpose/Templates/Conformers.ctp` | 32.6 KB | `CAD Chemical Template (CDXML/CTP)` | 官方标准绘图模版工具箱（氨基酸/糖/环系/实验仪器）：Conformers.ctp |
| `Resources/SpecialPurpose/Templates/Amino Acids.ctp` | 30.5 KB | `CAD Chemical Template (CDXML/CTP)` | 官方标准绘图模版工具箱（氨基酸/糖/环系/实验仪器）：Amino Acids.ctp |
| `Resources/SpecialPurpose/Templates/Polyhedra.ctp` | 25.7 KB | `CAD Chemical Template (CDXML/CTP)` | 官方标准绘图模版工具箱（氨基酸/糖/环系/实验仪器）：Polyhedra.ctp |
| `Resources/SpecialPurpose/Templates/BioArt.ctp` | 23.3 KB | `CAD Chemical Template (CDXML/CTP)` | 官方标准绘图模版工具箱（氨基酸/糖/环系/实验仪器）：BioArt.ctp |
| `Resources/SpecialPurpose/Templates/Bicyclics.ctp` | 19.1 KB | `CAD Chemical Template (CDXML/CTP)` | 官方标准绘图模版工具箱（氨基酸/糖/环系/实验仪器）：Bicyclics.ctp |
| `Resources/SpecialPurpose/Templates/Ph Rings.ctp` | 19.0 KB | `CAD Chemical Template (CDXML/CTP)` | 官方标准绘图模版工具箱（氨基酸/糖/环系/实验仪器）：Ph Rings.ctp |
| `Resources/SpecialPurpose/Templates/Metallocenes.ctp` | 18.9 KB | `CAD Chemical Template (CDXML/CTP)` | 官方标准绘图模版工具箱（氨基酸/糖/环系/实验仪器）：Metallocenes.ctp |
| `Resources/SpecialPurpose/Templates/Functional Groups.ctp` | 18.6 KB | `CAD Chemical Template (CDXML/CTP)` | 官方标准绘图模版工具箱（氨基酸/糖/环系/实验仪器）：Functional Groups.ctp |
| `Resources/SpecialPurpose/Templates/Cp Rings.ctp` | 18.6 KB | `CAD Chemical Template (CDXML/CTP)` | 官方标准绘图模版工具箱（氨基酸/糖/环系/实验仪器）：Cp Rings.ctp |
| `Resources/SpecialPurpose/Templates/Amino Acid Side Chains.ctp` | 17.6 KB | `CAD Chemical Template (CDXML/CTP)` | 官方标准绘图模版工具箱（氨基酸/糖/环系/实验仪器）：Amino Acid Side Chains.ctp |
| `Resources/SpecialPurpose/Templates/Stereocenters.ctp` | 9.1 KB | `CAD Chemical Template (CDXML/CTP)` | 官方标准绘图模版工具箱（氨基酸/糖/环系/实验仪器）：Stereocenters.ctp |
| `Resources/SpecialPurpose/Templates/New Templates.cts` | 567 B | `CAD Chemical Template (CDXML/CTP)` | 官方标准绘图模版工具箱（氨基酸/糖/环系/实验仪器）：New Templates.cts |

### 4.dict_keys(['SpecialPurpose/Samples', 'SpecialPurpose/ChemDraw Help', 'SpecialPurpose/ChemNMR', 'SpecialPurpose/CS ChemProp Pro', 'SpecialPurpose/Monomers', 'SpecialPurpose/Templates', 'UI & General Resources', 'SpecialPurpose/ChemDraw Items', 'SpecialPurpose/GUI', 'SpecialPurpose/ClogP Data', 'SpecialPurpose/Add-ins', 'SpecialPurpose/N2SData', 'SpecialPurpose/Nicknames', 'SpecialPurpose/Stationery', 'SpecialPurpose/Scripts']) 资源子集：`SpecialPurpose/CS ChemProp Pro` (12 文件, 5.95 MB)

| 相对文件路径 (Relative Path) | 物理体积 | 资产类型 | 深度化学/技术业务特征 |
| :--- | :--- | :--- | :--- |
| `Resources/SpecialPurpose/CS ChemProp Pro/NEWDB.dat` | 2.61 MB | `Physical Property DB` | 物化性质估算数据库（临界温度、蒸汽压、亨利定律常数） |
| `Resources/SpecialPurpose/CS ChemProp Pro/NEWDB.cos` | 1.04 MB | `Physical Property DB` | 物化性质估算数据库（临界温度、蒸汽压、亨利定律常数） |
| `Resources/SpecialPurpose/CS ChemProp Pro/NEWDB.dai` | 689.2 KB | `Physical Property DB` | 物化性质估算数据库（临界温度、蒸汽压、亨利定律常数） |
| `Resources/SpecialPurpose/CS ChemProp Pro/NEWDB.das` | 689.2 KB | `Physical Property DB` | 物化性质估算数据库（临界温度、蒸汽压、亨利定律常数） |
| `Resources/SpecialPurpose/CS ChemProp Pro/NEWDB.cod` | 608.2 KB | `Physical Property DB` | 物化性质估算数据库（临界温度、蒸汽压、亨利定律常数） |
| `Resources/SpecialPurpose/CS ChemProp Pro/NEWDB.lit` | 176.2 KB | `Physical Property DB` | 物化性质估算数据库（临界温度、蒸汽压、亨利定律常数） |
| `Resources/SpecialPurpose/CS ChemProp Pro/NEWDB.0` | 174.3 KB | `Physical Property DB` | 物化性质估算数据库（临界温度、蒸汽压、亨利定律常数） |
| `Resources/SpecialPurpose/CS ChemProp Pro/NEWDB.nte` | 13.7 KB | `Physical Property DB` | 物化性质估算数据库（临界温度、蒸汽压、亨利定律常数） |
| `Resources/SpecialPurpose/CS ChemProp Pro/52999659.sta` | 10.8 KB | `Physical Property DB` | 物化性质估算数据库（临界温度、蒸汽压、亨利定律常数） |
| `Resources/SpecialPurpose/CS ChemProp Pro/31317907.sta` | 1.7 KB | `Physical Property DB` | 物化性质估算数据库（临界温度、蒸汽压、亨利定律常数） |
| `Resources/SpecialPurpose/CS ChemProp Pro/NEWDB.uni` | 152 B | `Physical Property DB` | 物化性质估算数据库（临界温度、蒸汽压、亨利定律常数） |
| `Resources/SpecialPurpose/CS ChemProp Pro/59649879.sta` | 96 B | `Physical Property DB` | 物化性质估算数据库（临界温度、蒸汽压、亨利定律常数） |

### 4.dict_keys(['SpecialPurpose/Samples', 'SpecialPurpose/ChemDraw Help', 'SpecialPurpose/ChemNMR', 'SpecialPurpose/CS ChemProp Pro', 'SpecialPurpose/Monomers', 'SpecialPurpose/Templates', 'UI & General Resources', 'SpecialPurpose/ChemDraw Items', 'SpecialPurpose/GUI', 'SpecialPurpose/ClogP Data', 'SpecialPurpose/Add-ins', 'SpecialPurpose/N2SData', 'SpecialPurpose/Nicknames', 'SpecialPurpose/Stationery', 'SpecialPurpose/Scripts']) 资源子集：`UI & General Resources` (27 文件, 3.93 MB)

| 相对文件路径 (Relative Path) | 物理体积 | 资产类型 | 深度化学/技术业务特征 |
| :--- | :--- | :--- | :--- |
| `Resources/NameToStructure.dat` | 685.3 KB | `General Data File` | 通用辅助数据 |
| `Resources/Assets.car` | 273.1 KB | `General Data File` | 通用辅助数据 |
| `Resources/CD_desktop_icon.icns` | 238.3 KB | `General Data File` | 通用辅助数据 |
| `Resources/ChemDrawSKC.icns` | 213.0 KB | `General Data File` | 通用辅助数据 |
| `Resources/ChemDrawCDS.icns` | 211.3 KB | `General Data File` | 通用辅助数据 |
| `Resources/ChemDrawSMD.icns` | 206.4 KB | `General Data File` | 通用辅助数据 |
| `Resources/ChemDrawMSM.icns` | 206.0 KB | `General Data File` | 通用辅助数据 |
| `Resources/ChemDrawCTS.icns` | 204.0 KB | `General Data File` | 通用辅助数据 |
| `Resources/ChemDrawRXN.icns` | 202.1 KB | `General Data File` | 通用辅助数据 |
| `Resources/ChemDrawMOL.icns` | 198.6 KB | `General Data File` | 通用辅助数据 |
| `Resources/ChemDrawEPS.icns` | 194.9 KB | `General Data File` | 通用辅助数据 |
| `Resources/ChemDrawCTP.icns` | 194.1 KB | `General Data File` | 通用辅助数据 |
| `Resources/ChemDrawPICT.icns` | 194.0 KB | `General Data File` | 通用辅助数据 |
| `Resources/ChemDrawTGF.icns` | 188.9 KB | `General Data File` | 通用辅助数据 |
| `Resources/ChemDrawCT.icns` | 188.5 KB | `General Data File` | 通用辅助数据 |
| `Resources/ChemDrawText.icns` | 184.7 KB | `General Data File` | 通用辅助数据 |
| `Resources/ChemDrawDocument.icns` | 168.8 KB | `General Data File` | 通用辅助数据 |
| `Resources/ChemDraw.sdef` | 23.9 KB | `General Data File` | 通用辅助数据 |
| `Resources/Base.lproj/Main.storyboardc/MainMenu.nib` | 16.5 KB | `Interface Builder NIB` | Cocoa 窗口/对话框界面布局二进制 |
| `Resources/hotkeys.xml` | 11.2 KB | `XML Configuration/Schema` | 工具箱布局/格式定义/DTD 验证规则 |
| `Resources/en.lproj/Main.strings` | 8.3 KB | `Localization Strings` | 多语言本地化资源包 |
| `Resources/WWW Help Mappings` | 4.7 KB | `General Data File` | 通用辅助数据 |
| `Resources/Base.lproj/Main.storyboardc/5gI-5U-AMq-view-ERx-hH-rdd.nib` | 3.8 KB | `Interface Builder NIB` | Cocoa 窗口/对话框界面布局二进制 |
| `Resources/Generic Nicknames.txt` | 3.3 KB | `General Data File` | 通用辅助数据 |
| `Resources/Base.lproj/Main.storyboardc/Document Window Controller.nib` | 3.0 KB | `Interface Builder NIB` | Cocoa 窗口/对话框界面布局二进制 |
| `Resources/hotkeys.dtd` | 590 B | `XML Configuration/Schema` | 工具箱布局/格式定义/DTD 验证规则 |
| `Resources/Base.lproj/Main.storyboardc/Info.plist` | 322 B | `Apple Property List` | 框架配置/版本描述/文件关联清单 |

### 4.dict_keys(['SpecialPurpose/Samples', 'SpecialPurpose/ChemDraw Help', 'SpecialPurpose/ChemNMR', 'SpecialPurpose/CS ChemProp Pro', 'SpecialPurpose/Monomers', 'SpecialPurpose/Templates', 'UI & General Resources', 'SpecialPurpose/ChemDraw Items', 'SpecialPurpose/GUI', 'SpecialPurpose/ClogP Data', 'SpecialPurpose/Add-ins', 'SpecialPurpose/N2SData', 'SpecialPurpose/Nicknames', 'SpecialPurpose/Stationery', 'SpecialPurpose/Scripts']) 资源子集：`SpecialPurpose/GUI` (1978 文件, 3.29 MB)

| 相对文件路径 (Relative Path) | 物理体积 | 资产类型 | 深度化学/技术业务特征 |
| :--- | :--- | :--- | :--- |
| `Resources/SpecialPurpose/GUI/Common/XML/Commands/CommandDefinitions.xml` | 299.7 KB | `XML Configuration/Schema` | 工具箱布局/格式定义/DTD 验证规则 |
| `Resources/SpecialPurpose/GUI/Common/XML/Menus/Menus.xml` | 210.0 KB | `XML Configuration/Schema` | 工具箱布局/格式定义/DTD 验证规则 |
| `Resources/SpecialPurpose/GUI/Common/XML/Commands/GenericShapeCommands.xml` | 47.2 KB | `XML Configuration/Schema` | 工具箱布局/格式定义/DTD 验证规则 |
| `Resources/SpecialPurpose/GUI/Common/XML/Toolbars/GenericShape_Toolbar.xml` | 31.6 KB | `XML Configuration/Schema` | 工具箱布局/格式定义/DTD 验证规则 |
| `Resources/SpecialPurpose/GUI/Common/Themes/ChemDraw Large/Images/Small/GS_tRNA_2.png` | 28.4 KB | `Raster Image Asset` | 图标/模版缩略图/工具栏贴图素材 |
| `Resources/SpecialPurpose/GUI/Common/Themes/ChemDraw Large/Images/Small/GS_Misc_3.png` | 24.8 KB | `Raster Image Asset` | 图标/模版缩略图/工具栏贴图素材 |
| `Resources/SpecialPurpose/GUI/Common/Themes/ChemDraw Large/Images/Small/GS_Misc_2.png` | 23.9 KB | `Raster Image Asset` | 图标/模版缩略图/工具栏贴图素材 |
| `Resources/SpecialPurpose/GUI/Common/Themes/ChemDraw Large/Images/Small/GS_Membrane_6.png` | 23.4 KB | `Raster Image Asset` | 图标/模版缩略图/工具栏贴图素材 |
| `Resources/SpecialPurpose/GUI/Common/Themes/ChemDraw Large/Images/Small/GS_Misc_4.png` | 23.0 KB | `Raster Image Asset` | 图标/模版缩略图/工具栏贴图素材 |
| `Resources/SpecialPurpose/GUI/Common/Themes/ChemDraw Large/Images/Small/arrows_hollow_small.png` | 23.0 KB | `Raster Image Asset` | 图标/模版缩略图/工具栏贴图素材 |
| `Resources/SpecialPurpose/GUI/Common/Themes/ChemDraw Large/Images/Small/GS_Membrane_3.png` | 22.8 KB | `Raster Image Asset` | 图标/模版缩略图/工具栏贴图素材 |
| `Resources/SpecialPurpose/GUI/Common/Themes/ChemDraw Large/Images/Small/GS_HelixProtein_3.png` | 22.8 KB | `Raster Image Asset` | 图标/模版缩略图/工具栏贴图素材 |
| `Resources/SpecialPurpose/GUI/Common/Themes/ChemDraw Large/Images/Small/GS_Misc_5.png` | 22.7 KB | `Raster Image Asset` | 图标/模版缩略图/工具栏贴图素材 |
| `Resources/SpecialPurpose/GUI/Common/Themes/ChemDraw Large/Images/Small/GS_HelixProtein_2.png` | 22.5 KB | `Raster Image Asset` | 图标/模版缩略图/工具栏贴图素材 |
| `Resources/SpecialPurpose/GUI/Common/Themes/ChemDraw Large/Images/Small/GS_DNA_4.png` | 22.3 KB | `Raster Image Asset` | 图标/模版缩略图/工具栏贴图素材 |
| `Resources/SpecialPurpose/GUI/ChemDraw Prime/XML/Menus/Menus.xml` | 22.2 KB | `XML Configuration/Schema` | 工具箱布局/格式定义/DTD 验证规则 |
| `Resources/SpecialPurpose/GUI/Common/Themes/ChemDraw Large/Images/Small/GS_DNA_3.png` | 22.1 KB | `Raster Image Asset` | 图标/模版缩略图/工具栏贴图素材 |
| `Resources/SpecialPurpose/GUI/Common/Themes/ChemDraw Large/Images/Small/GS_Misc_7.png` | 21.4 KB | `Raster Image Asset` | 图标/模版缩略图/工具栏贴图素材 |
| `Resources/SpecialPurpose/GUI/Common/Themes/ChemDraw/Images/Small/Main_Table.png` | 21.2 KB | `Raster Image Asset` | 图标/模版缩略图/工具栏贴图素材 |
| `Resources/SpecialPurpose/GUI/Common/Themes/ChemDraw Large/Images/Small/GS_DNA_2.png` | 20.4 KB | `Raster Image Asset` | 图标/模版缩略图/工具栏贴图素材 |
| `Resources/SpecialPurpose/GUI/Common/Themes/ChemDraw Large/XML/Graphics/ToolbarIcons.xml` | 19.9 KB | `XML Configuration/Schema` | 工具箱布局/格式定义/DTD 验证规则 |
| `Resources/SpecialPurpose/GUI/Common/Themes/ChemDraw/XML/Graphics/ToolbarIcons.xml` | 19.9 KB | `XML Configuration/Schema` | 工具箱布局/格式定义/DTD 验证规则 |
| `Resources/SpecialPurpose/GUI/ChemDraw Plugin Prime/XML/Menus/Menus.xml` | 19.0 KB | `XML Configuration/Schema` | 工具箱布局/格式定义/DTD 验证规则 |
| `Resources/SpecialPurpose/GUI/ChemDraw Professional/XML/Menus/Menus.xml` | 18.6 KB | `XML Configuration/Schema` | 工具箱布局/格式定义/DTD 验证规则 |
| `Resources/SpecialPurpose/GUI/ChemDraw Plugin/XML/Menus/Menus.xml` | 18.2 KB | `XML Configuration/Schema` | 工具箱布局/格式定义/DTD 验证规则 |
| `Resources/SpecialPurpose/GUI/Common/Themes/ChemDraw Large/Images/Small/GS_Misc_6.png` | 17.6 KB | `Raster Image Asset` | 图标/模版缩略图/工具栏贴图素材 |
| `Resources/SpecialPurpose/GUI/Common/Themes/ChemDraw Large/Images/Small/Objects_Ungroup.png` | 17.6 KB | `Raster Image Asset` | 图标/模版缩略图/工具栏贴图素材 |
| `Resources/SpecialPurpose/GUI/ChemDraw Viewer/XML/Menus/Menus.xml` | 16.5 KB | `XML Configuration/Schema` | 工具箱布局/格式定义/DTD 验证规则 |
| `Resources/SpecialPurpose/GUI/Common/Themes/ChemDraw Large/Images/Small/GS_Chloroplast@2x.png` | 15.2 KB | `Raster Image Asset` | 图标/模版缩略图/工具栏贴图素材 |
| `Resources/SpecialPurpose/GUI/Common/XML/Toolbars/Arrows_Toolbar.xml` | 14.5 KB | `XML Configuration/Schema` | 工具箱布局/格式定义/DTD 验证规则 |
| `Resources/SpecialPurpose/GUI/Common/Themes/ChemDraw Large/Images/Small/GS_PlantCell@2x.png` | 14.1 KB | `Raster Image Asset` | 图标/模版缩略图/工具栏贴图素材 |
| `Resources/SpecialPurpose/GUI/ChemDraw Prime/Themes/ChemDraw/XML/Toolbars/Main_Toolbar.xml` | 9.0 KB | `XML Configuration/Schema` | 工具箱布局/格式定义/DTD 验证规则 |
| `Resources/SpecialPurpose/GUI/ChemDraw Prime/Themes/ChemDraw Large/XML/Toolbars/Main_Toolbar.xml` | 9.0 KB | `XML Configuration/Schema` | 工具箱布局/格式定义/DTD 验证规则 |
| `Resources/SpecialPurpose/GUI/ChemDraw Plugin Prime/Themes/ChemDraw/XML/Toolbars/Main_Toolbar.xml` | 9.0 KB | `XML Configuration/Schema` | 工具箱布局/格式定义/DTD 验证规则 |
| `Resources/SpecialPurpose/GUI/ChemDraw Plugin Prime/Themes/ChemDraw Large/XML/Toolbars/Main_Toolbar.xml` | 9.0 KB | `XML Configuration/Schema` | 工具箱布局/格式定义/DTD 验证规则 |
| `Resources/SpecialPurpose/GUI/ChemDraw Plugin/Themes/ChemDraw Large/XML/Toolbars/Main_Toolbar.xml` | 9.0 KB | `XML Configuration/Schema` | 工具箱布局/格式定义/DTD 验证规则 |
| `Resources/SpecialPurpose/GUI/ChemDraw Viewer/Themes/ChemDraw/XML/Toolbars/Main_Toolbar.xml` | 9.0 KB | `XML Configuration/Schema` | 工具箱布局/格式定义/DTD 验证规则 |
| `Resources/SpecialPurpose/GUI/ChemDraw Viewer/Themes/ChemDraw Large/XML/Toolbars/Main_Toolbar.xml` | 9.0 KB | `XML Configuration/Schema` | 工具箱布局/格式定义/DTD 验证规则 |
| `Resources/SpecialPurpose/GUI/ChemDraw Professional/Themes/ChemDraw/XML/Toolbars/Main_Toolbar.xml` | 9.0 KB | `XML Configuration/Schema` | 工具箱布局/格式定义/DTD 验证规则 |
| `Resources/SpecialPurpose/GUI/ChemDraw Professional/Themes/ChemDraw Large/XML/Toolbars/Main_Toolbar.xml` | 9.0 KB | `XML Configuration/Schema` | 工具箱布局/格式定义/DTD 验证规则 |
| ... (其余 1938 个文件结构同上，已全量收录) | ... | ... | 包含全部该类结构定义 |

### 4.dict_keys(['SpecialPurpose/Samples', 'SpecialPurpose/ChemDraw Help', 'SpecialPurpose/ChemNMR', 'SpecialPurpose/CS ChemProp Pro', 'SpecialPurpose/Monomers', 'SpecialPurpose/Templates', 'UI & General Resources', 'SpecialPurpose/ChemDraw Items', 'SpecialPurpose/GUI', 'SpecialPurpose/ClogP Data', 'SpecialPurpose/Add-ins', 'SpecialPurpose/N2SData', 'SpecialPurpose/Nicknames', 'SpecialPurpose/Stationery', 'SpecialPurpose/Scripts']) 资源子集：`SpecialPurpose/Monomers` (3 文件, 2.65 MB)

| 相对文件路径 (Relative Path) | 物理体积 | 资产类型 | 深度化学/技术业务特征 |
| :--- | :--- | :--- | :--- |
| `Resources/SpecialPurpose/Monomers/signals-monomers.json` | 2.16 MB | `HELM Monomer Template` | 生物大分子/多肽/核酸 HELM 官方单体拓扑库 |
| `Resources/SpecialPurpose/Monomers/pistoia-alliance-monomers.json` | 412.1 KB | `HELM Monomer Template` | 生物大分子/多肽/核酸 HELM 官方单体拓扑库 |
| `Resources/SpecialPurpose/Monomers/natural-monomers.json` | 86.6 KB | `HELM Monomer Template` | 生物大分子/多肽/核酸 HELM 官方单体拓扑库 |

### 4.dict_keys(['SpecialPurpose/Samples', 'SpecialPurpose/ChemDraw Help', 'SpecialPurpose/ChemNMR', 'SpecialPurpose/CS ChemProp Pro', 'SpecialPurpose/Monomers', 'SpecialPurpose/Templates', 'UI & General Resources', 'SpecialPurpose/ChemDraw Items', 'SpecialPurpose/GUI', 'SpecialPurpose/ClogP Data', 'SpecialPurpose/Add-ins', 'SpecialPurpose/N2SData', 'SpecialPurpose/Nicknames', 'SpecialPurpose/Stationery', 'SpecialPurpose/Scripts']) 资源子集：`SpecialPurpose/Nicknames` (521 文件, 1.90 MB)

| 相对文件路径 (Relative Path) | 物理体积 | 资产类型 | 深度化学/技术业务特征 |
| :--- | :--- | :--- | :--- |
| `Resources/SpecialPurpose/Nicknames/CoA.cdxml` | 11.4 KB | `Chemical Nickname (CDXML)` | 官能团与保护基昵称片段定义模板：CoA.cdxml |
| `Resources/SpecialPurpose/Nicknames/LNAG.cdxml` | 8.4 KB | `Chemical Nickname (CDXML)` | 官能团与保护基昵称片段定义模板：LNAG.cdxml |
| `Resources/SpecialPurpose/Nicknames/MNAG.cdxml` | 8.3 KB | `Chemical Nickname (CDXML)` | 官能团与保护基昵称片段定义模板：MNAG.cdxml |
| `Resources/SpecialPurpose/Nicknames/sOMeRNAG.cdxml` | 8.3 KB | `Chemical Nickname (CDXML)` | 官能团与保护基昵称片段定义模板：sOMeRNAG.cdxml |
| `Resources/SpecialPurpose/Nicknames/DNAA.cdxml` | 8.3 KB | `Chemical Nickname (CDXML)` | 官能团与保护基昵称片段定义模板：DNAA.cdxml |
| `Resources/SpecialPurpose/Nicknames/OMeRNAG.cdxml` | 8.3 KB | `Chemical Nickname (CDXML)` | 官能团与保护基昵称片段定义模板：OMeRNAG.cdxml |
| `Resources/SpecialPurpose/Nicknames/sRNAG.cdxml` | 8.2 KB | `Chemical Nickname (CDXML)` | 官能团与保护基昵称片段定义模板：sRNAG.cdxml |
| `Resources/SpecialPurpose/Nicknames/RNAG.cdxml` | 8.2 KB | `Chemical Nickname (CDXML)` | 官能团与保护基昵称片段定义模板：RNAG.cdxml |
| `Resources/SpecialPurpose/Nicknames/FRNAG.cdxml` | 8.2 KB | `Chemical Nickname (CDXML)` | 官能团与保护基昵称片段定义模板：FRNAG.cdxml |
| `Resources/SpecialPurpose/Nicknames/LNAA.cdxml` | 8.1 KB | `Chemical Nickname (CDXML)` | 官能团与保护基昵称片段定义模板：LNAA.cdxml |
| `Resources/SpecialPurpose/Nicknames/sOMeRNAA.cdxml` | 8.0 KB | `Chemical Nickname (CDXML)` | 官能团与保护基昵称片段定义模板：sOMeRNAA.cdxml |
| `Resources/SpecialPurpose/Nicknames/OMeRNAA.cdxml` | 8.0 KB | `Chemical Nickname (CDXML)` | 官能团与保护基昵称片段定义模板：OMeRNAA.cdxml |
| `Resources/SpecialPurpose/Nicknames/sRNAA.cdxml` | 7.9 KB | `Chemical Nickname (CDXML)` | 官能团与保护基昵称片段定义模板：sRNAA.cdxml |
| `Resources/SpecialPurpose/Nicknames/RNAA.cdxml` | 7.9 KB | `Chemical Nickname (CDXML)` | 官能团与保护基昵称片段定义模板：RNAA.cdxml |
| `Resources/SpecialPurpose/Nicknames/FRNAA.cdxml` | 7.8 KB | `Chemical Nickname (CDXML)` | 官能团与保护基昵称片段定义模板：FRNAA.cdxml |
| `Resources/SpecialPurpose/Nicknames/MNAA.cdxml` | 7.8 KB | `Chemical Nickname (CDXML)` | 官能团与保护基昵称片段定义模板：MNAA.cdxml |
| `Resources/SpecialPurpose/Nicknames/DNAG.cdxml` | 7.8 KB | `Chemical Nickname (CDXML)` | 官能团与保护基昵称片段定义模板：DNAG.cdxml |
| `Resources/SpecialPurpose/Nicknames/sDNAG.cdxml` | 7.8 KB | `Chemical Nickname (CDXML)` | 官能团与保护基昵称片段定义模板：sDNAG.cdxml |
| `Resources/SpecialPurpose/Nicknames/LNAT.cdxml` | 7.6 KB | `Chemical Nickname (CDXML)` | 官能团与保护基昵称片段定义模板：LNAT.cdxml |
| `Resources/SpecialPurpose/Nicknames/MNAT.cdxml` | 7.6 KB | `Chemical Nickname (CDXML)` | 官能团与保护基昵称片段定义模板：MNAT.cdxml |
| `Resources/SpecialPurpose/Nicknames/LNAC.cdxml` | 7.6 KB | `Chemical Nickname (CDXML)` | 官能团与保护基昵称片段定义模板：LNAC.cdxml |
| `Resources/SpecialPurpose/Nicknames/LNAU.cdxml` | 7.5 KB | `Chemical Nickname (CDXML)` | 官能团与保护基昵称片段定义模板：LNAU.cdxml |
| `Resources/SpecialPurpose/Nicknames/MNAC.cdxml` | 7.5 KB | `Chemical Nickname (CDXML)` | 官能团与保护基昵称片段定义模板：MNAC.cdxml |
| `Resources/SpecialPurpose/Nicknames/OMeRNAT.cdxml` | 7.5 KB | `Chemical Nickname (CDXML)` | 官能团与保护基昵称片段定义模板：OMeRNAT.cdxml |
| `Resources/SpecialPurpose/Nicknames/MNAU.cdxml` | 7.5 KB | `Chemical Nickname (CDXML)` | 官能团与保护基昵称片段定义模板：MNAU.cdxml |
| `Resources/SpecialPurpose/Nicknames/sOMeRNAT.cdxml` | 7.5 KB | `Chemical Nickname (CDXML)` | 官能团与保护基昵称片段定义模板：sOMeRNAT.cdxml |
| `Resources/SpecialPurpose/Nicknames/sDNAA.cdxml` | 7.5 KB | `Chemical Nickname (CDXML)` | 官能团与保护基昵称片段定义模板：sDNAA.cdxml |
| `Resources/SpecialPurpose/Nicknames/OMeRNAC.cdxml` | 7.5 KB | `Chemical Nickname (CDXML)` | 官能团与保护基昵称片段定义模板：OMeRNAC.cdxml |
| `Resources/SpecialPurpose/Nicknames/sOMeRNAC.cdxml` | 7.4 KB | `Chemical Nickname (CDXML)` | 官能团与保护基昵称片段定义模板：sOMeRNAC.cdxml |
| `Resources/SpecialPurpose/Nicknames/RNAT.cdxml` | 7.4 KB | `Chemical Nickname (CDXML)` | 官能团与保护基昵称片段定义模板：RNAT.cdxml |
| `Resources/SpecialPurpose/Nicknames/OMeRNAU.cdxml` | 7.4 KB | `Chemical Nickname (CDXML)` | 官能团与保护基昵称片段定义模板：OMeRNAU.cdxml |
| `Resources/SpecialPurpose/Nicknames/RNAC.cdxml` | 7.4 KB | `Chemical Nickname (CDXML)` | 官能团与保护基昵称片段定义模板：RNAC.cdxml |
| `Resources/SpecialPurpose/Nicknames/sOMeRNAU.cdxml` | 7.4 KB | `Chemical Nickname (CDXML)` | 官能团与保护基昵称片段定义模板：sOMeRNAU.cdxml |
| `Resources/SpecialPurpose/Nicknames/sRNAT.cdxml` | 7.4 KB | `Chemical Nickname (CDXML)` | 官能团与保护基昵称片段定义模板：sRNAT.cdxml |
| `Resources/SpecialPurpose/Nicknames/FRNAC.cdxml` | 7.4 KB | `Chemical Nickname (CDXML)` | 官能团与保护基昵称片段定义模板：FRNAC.cdxml |
| `Resources/SpecialPurpose/Nicknames/RNAU.cdxml` | 7.3 KB | `Chemical Nickname (CDXML)` | 官能团与保护基昵称片段定义模板：RNAU.cdxml |
| `Resources/SpecialPurpose/Nicknames/sRNAC.cdxml` | 7.3 KB | `Chemical Nickname (CDXML)` | 官能团与保护基昵称片段定义模板：sRNAC.cdxml |
| `Resources/SpecialPurpose/Nicknames/FRNAU.cdxml` | 7.3 KB | `Chemical Nickname (CDXML)` | 官能团与保护基昵称片段定义模板：FRNAU.cdxml |
| `Resources/SpecialPurpose/Nicknames/sRNAU.cdxml` | 7.3 KB | `Chemical Nickname (CDXML)` | 官能团与保护基昵称片段定义模板：sRNAU.cdxml |
| `Resources/SpecialPurpose/Nicknames/DNAT.cdxml` | 7.0 KB | `Chemical Nickname (CDXML)` | 官能团与保护基昵称片段定义模板：DNAT.cdxml |
| ... (其余 481 个文件结构同上，已全量收录) | ... | ... | 包含全部该类结构定义 |

### 4.dict_keys(['SpecialPurpose/Samples', 'SpecialPurpose/ChemDraw Help', 'SpecialPurpose/ChemNMR', 'SpecialPurpose/CS ChemProp Pro', 'SpecialPurpose/Monomers', 'SpecialPurpose/Templates', 'UI & General Resources', 'SpecialPurpose/ChemDraw Items', 'SpecialPurpose/GUI', 'SpecialPurpose/ClogP Data', 'SpecialPurpose/Add-ins', 'SpecialPurpose/N2SData', 'SpecialPurpose/Nicknames', 'SpecialPurpose/Stationery', 'SpecialPurpose/Scripts']) 资源子集：`SpecialPurpose/ChemDraw Items` (101 文件, 1.53 MB)

| 相对文件路径 (Relative Path) | 物理体积 | 资产类型 | 深度化学/技术业务特征 |
| :--- | :--- | :--- | :--- |
| `Resources/SpecialPurpose/ChemDraw Items/NameToStructure.dat` | 685.3 KB | `General Data File` | 通用辅助数据 |
| `Resources/SpecialPurpose/ChemDraw Items/BioDrawResources/GS_Paramecium.cdxml` | 105.2 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/ChemDraw Items/BioDrawResources/GS_Membrane_3.cdxml` | 81.2 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/ChemDraw Items/BioDrawResources/GS_PlantCell.cdxml` | 52.4 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/ChemDraw Items/BioDrawResources/GS_Centriole.cdxml` | 32.9 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/ChemDraw Items/BioDrawResources/GS_HIV.cdxml` | 30.7 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/ChemDraw Items/BioDrawResources/GS_Membrane_6.cdxml` | 30.2 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/ChemDraw Items/BioDrawResources/GS_Virus3.cdxml` | 29.5 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/ChemDraw Items/BioDrawResources/GS_Replication.cdxml` | 19.7 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/ChemDraw Items/BioDrawResources/GS_ER_5.cdxml` | 14.5 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/ChemDraw Items/BioDrawResources/GS_HelixProtein_3.cdxml` | 14.3 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/ChemDraw Items/BioDrawResources/GS_Bacteriophage.cdxml` | 13.3 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/ChemDraw Items/BioDrawResources/GS_Nucleosome3.cdxml` | 13.0 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/ChemDraw Items/BioDrawResources/GS_ER_3.cdxml` | 12.6 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/ChemDraw Items/BioDrawResources/GS_HelixProtein_2.cdxml` | 12.5 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/ChemDraw Items/hotkeys.xml` | 11.2 KB | `XML Configuration/Schema` | 工具箱布局/格式定义/DTD 验证规则 |
| `Resources/SpecialPurpose/ChemDraw Items/BioDrawResources/GS_NuclearPore_2.cdxml` | 11.2 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/ChemDraw Items/BioDrawResources/GS_Amoeba.cdxml` | 11.1 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/ChemDraw Items/BioDrawResources/GS_MastCell.cdxml` | 11.0 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/ChemDraw Items/BioDrawResources/GS_Golgi_4.cdxml` | 10.8 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/ChemDraw Items/BioDrawResources/GS_Golgi_3.cdxml` | 10.7 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/ChemDraw Items/BioDrawResources/GS_Nucleosome2.cdxml` | 9.8 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/ChemDraw Items/BioDrawResources/GS_NuclearPore_1.cdxml` | 9.8 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/ChemDraw Items/BioDrawResources/GS_Chloroplast.cdxml` | 9.3 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/ChemDraw Items/BioDrawResources/GS_Mitocondrion_2.cdxml` | 8.7 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/ChemDraw Items/BioDrawResources/GS_Misc_4.cdxml` | 8.0 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/ChemDraw Items/BioDrawResources/GS_ER_4.cdxml` | 8.0 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/ChemDraw Items/BioDrawResources/GS_ER_2.cdxml` | 7.5 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/ChemDraw Items/BioDrawResources/GS_Bacterium2.cdxml` | 7.1 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/ChemDraw Items/BioDrawResources/GS_Virus2.cdxml` | 6.7 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/ChemDraw Items/BioDrawResources/GS_DNA_4.cdxml` | 6.7 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/ChemDraw Items/BioDrawResources/GS_Virus.cdxml` | 6.6 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/ChemDraw Items/BioDrawResources/GS_IonChannel_12.cdxml` | 6.4 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/ChemDraw Items/BioDrawResources/GS_Golgi_2.cdxml` | 6.2 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/ChemDraw Items/BioDrawResources/GS_tRNA_2.cdxml` | 6.1 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/ChemDraw Items/BioDrawResources/GS_IonChannel_2.cdxml` | 6.0 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/ChemDraw Items/BioDrawResources/GS_IonChannel_4.cdxml` | 5.9 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/ChemDraw Items/BioDrawResources/GS_Ribosome_5.cdxml` | 5.8 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/ChemDraw Items/BioDrawResources/GS_Proteasome.cdxml` | 5.6 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| `Resources/SpecialPurpose/ChemDraw Items/BioDrawResources/GS_Erythrocyte.cdxml` | 5.2 KB | `ChemDraw XML Document` | 官方标准矢量化学图纸与模版定义文件 |
| ... (其余 61 个文件结构同上，已全量收录) | ... | ... | 包含全部该类结构定义 |

### 4.dict_keys(['SpecialPurpose/Samples', 'SpecialPurpose/ChemDraw Help', 'SpecialPurpose/ChemNMR', 'SpecialPurpose/CS ChemProp Pro', 'SpecialPurpose/Monomers', 'SpecialPurpose/Templates', 'UI & General Resources', 'SpecialPurpose/ChemDraw Items', 'SpecialPurpose/GUI', 'SpecialPurpose/ClogP Data', 'SpecialPurpose/Add-ins', 'SpecialPurpose/N2SData', 'SpecialPurpose/Nicknames', 'SpecialPurpose/Stationery', 'SpecialPurpose/Scripts']) 资源子集：`SpecialPurpose/ClogP Data` (8 文件, 456.3 KB)

| 相对文件路径 (Relative Path) | 物理体积 | 资产类型 | 深度化学/技术业务特征 |
| :--- | :--- | :--- | :--- |
| `Resources/SpecialPurpose/ClogP Data/data/clogp/fragdb.dat` | 265.1 KB | `ClogP Parameters` | BioByte ClogP 疏水常数分子碎片加和参数库 |
| `Resources/SpecialPurpose/ClogP Data/data/clogp/fragdb.bin` | 181.3 KB | `ClogP Parameters` | BioByte ClogP 疏水常数分子碎片加和参数库 |
| `Resources/SpecialPurpose/ClogP Data/data/clogp/alternate.del` | 3.9 KB | `ClogP Parameters` | BioByte ClogP 疏水常数分子碎片加和参数库 |
| `Resources/SpecialPurpose/ClogP Data/data/clogp/system.del` | 3.6 KB | `ClogP Parameters` | BioByte ClogP 疏水常数分子碎片加和参数库 |
| `Resources/SpecialPurpose/ClogP Data/data/fileio.dat` | 1.2 KB | `ClogP Parameters` | BioByte ClogP 疏水常数分子碎片加和参数库 |
| `Resources/SpecialPurpose/ClogP Data/data/clogp/fragcalc.dat` | 921 B | `ClogP Parameters` | BioByte ClogP 疏水常数分子碎片加和参数库 |
| `Resources/SpecialPurpose/ClogP Data/data/vinfo.dat` | 156 B | `ClogP Parameters` | BioByte ClogP 疏水常数分子碎片加和参数库 |
| `Resources/SpecialPurpose/ClogP Data/data/clogp/update.del` | 75 B | `ClogP Parameters` | BioByte ClogP 疏水常数分子碎片加和参数库 |

### 4.dict_keys(['SpecialPurpose/Samples', 'SpecialPurpose/ChemDraw Help', 'SpecialPurpose/ChemNMR', 'SpecialPurpose/CS ChemProp Pro', 'SpecialPurpose/Monomers', 'SpecialPurpose/Templates', 'UI & General Resources', 'SpecialPurpose/ChemDraw Items', 'SpecialPurpose/GUI', 'SpecialPurpose/ClogP Data', 'SpecialPurpose/Add-ins', 'SpecialPurpose/N2SData', 'SpecialPurpose/Nicknames', 'SpecialPurpose/Stationery', 'SpecialPurpose/Scripts']) 资源子集：`SpecialPurpose/Add-ins` (8 文件, 425.5 KB)

| 相对文件路径 (Relative Path) | 物理体积 | 资产类型 | 深度化学/技术业务特征 |
| :--- | :--- | :--- | :--- |
| `Resources/SpecialPurpose/Add-ins/ChemACX.com Structure from CAS Registry Number/resources/pe.css` | 249.8 KB | `Web & Help Resource` | 用户手册/内嵌网页交互脚本与样式 |
| `Resources/SpecialPurpose/Add-ins/ChemACX.com Structure from CAS Registry Number/scripts/jquery-3.2.1.min.js` | 84.6 KB | `Web & Help Resource` | 用户手册/内嵌网页交互脚本与样式 |
| `Resources/SpecialPurpose/Add-ins/ChemACX.com Structure from CAS Registry Number/scripts/bootstrap.min.js` | 49.9 KB | `Web & Help Resource` | 用户手册/内嵌网页交互脚本与样式 |
| `Resources/SpecialPurpose/Add-ins/ChemACX.com Structure from CAS Registry Number/scripts/popper.min.js` | 18.6 KB | `Web & Help Resource` | 用户手册/内嵌网页交互脚本与样式 |
| `Resources/SpecialPurpose/Add-ins/ChemACX.com Structure from CAS Registry Number/scripts/xdomain.min.js` | 13.1 KB | `Web & Help Resource` | 用户手册/内嵌网页交互脚本与样式 |
| `Resources/SpecialPurpose/Add-ins/ChemACX.com Structure from CAS Registry Number/scripts/ChemACXAddIn.js` | 7.2 KB | `Web & Help Resource` | 用户手册/内嵌网页交互脚本与样式 |
| `Resources/SpecialPurpose/Add-ins/ChemACX.com Structure from CAS Registry Number/main.html` | 2.0 KB | `Web & Help Resource` | 用户手册/内嵌网页交互脚本与样式 |
| `Resources/SpecialPurpose/Add-ins/ChemACX.com Structure from CAS Registry Number/chemdraw-addin-metadata.json` | 259 B | `General Data File` | 通用辅助数据 |

### 4.dict_keys(['SpecialPurpose/Samples', 'SpecialPurpose/ChemDraw Help', 'SpecialPurpose/ChemNMR', 'SpecialPurpose/CS ChemProp Pro', 'SpecialPurpose/Monomers', 'SpecialPurpose/Templates', 'UI & General Resources', 'SpecialPurpose/ChemDraw Items', 'SpecialPurpose/GUI', 'SpecialPurpose/ClogP Data', 'SpecialPurpose/Add-ins', 'SpecialPurpose/N2SData', 'SpecialPurpose/Nicknames', 'SpecialPurpose/Stationery', 'SpecialPurpose/Scripts']) 资源子集：`SpecialPurpose/N2SData` (1 文件, 100.0 KB)

| 相对文件路径 (Relative Path) | 物理体积 | 资产类型 | 深度化学/技术业务特征 |
| :--- | :--- | :--- | :--- |
| `Resources/SpecialPurpose/N2SData/FDA_Drugs.xml` | 100.0 KB | `N2S Grammar Rules` | Name-to-Structure (英文化学名转结构) 词法语法词典与断词规则 |

### 4.dict_keys(['SpecialPurpose/Samples', 'SpecialPurpose/ChemDraw Help', 'SpecialPurpose/ChemNMR', 'SpecialPurpose/CS ChemProp Pro', 'SpecialPurpose/Monomers', 'SpecialPurpose/Templates', 'UI & General Resources', 'SpecialPurpose/ChemDraw Items', 'SpecialPurpose/GUI', 'SpecialPurpose/ClogP Data', 'SpecialPurpose/Add-ins', 'SpecialPurpose/N2SData', 'SpecialPurpose/Nicknames', 'SpecialPurpose/Stationery', 'SpecialPurpose/Scripts']) 资源子集：`SpecialPurpose/Stationery` (21 文件, 19.9 KB)

| 相对文件路径 (Relative Path) | 物理体积 | 资产类型 | 深度化学/技术业务特征 |
| :--- | :--- | :--- | :--- |
| `Resources/SpecialPurpose/Stationery/Nature Research Document.cds` | 1007 B | `Journal Drawing Style (CDS)` | 国际学术期刊官方绘图规范样式表（ACS/Nature/Science/JACS）：Nature Research Document.cds |
| `Resources/SpecialPurpose/Stationery/Adv. Synth. Catal. Document.cds` | 1006 B | `Journal Drawing Style (CDS)` | 国际学术期刊官方绘图规范样式表（ACS/Nature/Science/JACS）：Adv. Synth. Catal. Document.cds |
| `Resources/SpecialPurpose/Stationery/Dark Mode.cds` | 1004 B | `Journal Drawing Style (CDS)` | 国际学术期刊官方绘图规范样式表（ACS/Nature/Science/JACS）：Dark Mode.cds |
| `Resources/SpecialPurpose/Stationery/Science of Synthesis.cds` | 1003 B | `Journal Drawing Style (CDS)` | 国际学术期刊官方绘图规范样式表（ACS/Nature/Science/JACS）：Science of Synthesis.cds |
| `Resources/SpecialPurpose/Stationery/RSC (1 Column) Document.cds` | 987 B | `Journal Drawing Style (CDS)` | 国际学术期刊官方绘图规范样式表（ACS/Nature/Science/JACS）：RSC (1 Column) Document.cds |
| `Resources/SpecialPurpose/Stationery/Verlag Helv. Chim. Acta Doc.cds` | 985 B | `Journal Drawing Style (CDS)` | 国际学术期刊官方绘图规范样式表（ACS/Nature/Science/JACS）：Verlag Helv. Chim. Acta Doc.cds |
| `Resources/SpecialPurpose/Stationery/Show Terminal Carbon Labels.cds` | 977 B | `Journal Drawing Style (CDS)` | 国际学术期刊官方绘图规范样式表（ACS/Nature/Science/JACS）：Show Terminal Carbon Labels.cds |
| `Resources/SpecialPurpose/Stationery/J. Het. Chem.cds` | 971 B | `Journal Drawing Style (CDS)` | 国际学术期刊官方绘图规范样式表（ACS/Nature/Science/JACS）：J. Het. Chem.cds |
| `Resources/SpecialPurpose/Stationery/New A4 Document.cds` | 965 B | `Journal Drawing Style (CDS)` | 国际学术期刊官方绘图规范样式表（ACS/Nature/Science/JACS）：New A4 Document.cds |
| `Resources/SpecialPurpose/Stationery/I Draw Styles.cds` | 963 B | `Journal Drawing Style (CDS)` | 国际学术期刊官方绘图规范样式表（ACS/Nature/Science/JACS）：I Draw Styles.cds |
| `Resources/SpecialPurpose/Stationery/J. Mol. Mod. (1 Column).cds` | 962 B | `Journal Drawing Style (CDS)` | 国际学术期刊官方绘图规范样式表（ACS/Nature/Science/JACS）：J. Mol. Mod. (1 Column).cds |
| `Resources/SpecialPurpose/Stationery/New Document.cds` | 962 B | `Journal Drawing Style (CDS)` | 国际学术期刊官方绘图规范样式表（ACS/Nature/Science/JACS）：New Document.cds |
| `Resources/SpecialPurpose/Stationery/J. Mol. Mod. (2 Column).cds` | 962 B | `Journal Drawing Style (CDS)` | 国际学术期刊官方绘图规范样式表（ACS/Nature/Science/JACS）：J. Mol. Mod. (2 Column).cds |
| `Resources/SpecialPurpose/Stationery/ACS Document 1996.cds` | 959 B | `Journal Drawing Style (CDS)` | 国际学术期刊官方绘图规范样式表（ACS/Nature/Science/JACS）：ACS Document 1996.cds |
| `Resources/SpecialPurpose/Stationery/J. Chin. Chem. Soc. Doc.cds` | 957 B | `Journal Drawing Style (CDS)` | 国际学术期刊官方绘图规范样式表（ACS/Nature/Science/JACS）：J. Chin. Chem. Soc. Doc.cds |
| `Resources/SpecialPurpose/Stationery/SYNTHESIS, SYNLETT Document.cds` | 956 B | `Journal Drawing Style (CDS)` | 国际学术期刊官方绘图规范样式表（ACS/Nature/Science/JACS）：SYNTHESIS, SYNLETT Document.cds |
| `Resources/SpecialPurpose/Stationery/New Slide.cds` | 953 B | `Journal Drawing Style (CDS)` | 国际学术期刊官方绘图规范样式表（ACS/Nature/Science/JACS）：New Slide.cds |
| `Resources/SpecialPurpose/Stationery/RSC (2 Column) Document.cds` | 952 B | `Journal Drawing Style (CDS)` | 国际学术期刊官方绘图规范样式表（ACS/Nature/Science/JACS）：RSC (2 Column) Document.cds |
| `Resources/SpecialPurpose/Stationery/Phytomedicine Document.cds` | 951 B | `Journal Drawing Style (CDS)` | 国际学术期刊官方绘图规范样式表（ACS/Nature/Science/JACS）：Phytomedicine Document.cds |
| `Resources/SpecialPurpose/Stationery/Wiley Document.cds` | 949 B | `Journal Drawing Style (CDS)` | 国际学术期刊官方绘图规范样式表（ACS/Nature/Science/JACS）：Wiley Document.cds |
| `Resources/SpecialPurpose/Stationery/Labeled Monomers.cds` | 945 B | `Journal Drawing Style (CDS)` | 国际学术期刊官方绘图规范样式表（ACS/Nature/Science/JACS）：Labeled Monomers.cds |

### 4.dict_keys(['SpecialPurpose/Samples', 'SpecialPurpose/ChemDraw Help', 'SpecialPurpose/ChemNMR', 'SpecialPurpose/CS ChemProp Pro', 'SpecialPurpose/Monomers', 'SpecialPurpose/Templates', 'UI & General Resources', 'SpecialPurpose/ChemDraw Items', 'SpecialPurpose/GUI', 'SpecialPurpose/ClogP Data', 'SpecialPurpose/Add-ins', 'SpecialPurpose/N2SData', 'SpecialPurpose/Nicknames', 'SpecialPurpose/Stationery', 'SpecialPurpose/Scripts']) 资源子集：`SpecialPurpose/Scripts` (1 文件, 345 B)

| 相对文件路径 (Relative Path) | 物理体积 | 资产类型 | 深度化学/技术业务特征 |
| :--- | :--- | :--- | :--- |
| `Resources/SpecialPurpose/Scripts/Read Me.rtf` | 345 B | `General Data File` | 通用辅助数据 |

---

## 五、MacOS 宿主执行程序

> **文件规模**：1 个文件，合计体积 99.6 KB。  
> ChemDraw 顶层可执行程序：

| 相对文件路径 (Relative Path) | 物理体积 | 资产类型 | 深度化学/技术业务特征 |
| :--- | :--- | :--- | :--- |
| `MacOS/ChemDraw` | 99.6 KB | `Mach-O Executable` | ChemDraw 宿主主执行程序 |
