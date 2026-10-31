# ChemDraw-RS 全局通知系统架构设计规范 (Notification System Specification)

## 1. 概述与背景
在化学专业桌面与 CAD 软件中，用户在执行诸如“2D 结构整理”、“3D 构象优化”、“价态合规性检查”、“反应映射 (AAM)”、“文件导入导出”等复杂计算与编辑操作时，需要即时、可靠且非阻断性的状态反馈。

参考 Visual Studio Code 的分层通知系统与事件模型，ChemDraw-RS 确立统一的全局通知总线与服务架构，为 Rust Crate / Wasm 模块、内置菜单动作、模态框以及扩展插件生态提供统一、类型安全且高内聚的通知与交互通道。

---

## 2. 核心架构设计

### 2.1 整体架构拓扑
```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                        ChemDraw-RS 全局业务调用方                                       │
│ (Wasm / Crate / StructureActions / ObjectToolbar / PluginSDK / Modals / DocumentStore) │
└────────────────────────────────────────┬───────────────────────────────────────────────┘
                                         │ 统一调用 (强类型 API)
                                         ▼
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                  Notification Service 单例 (`notificationService`)                     │
│  - notificationService.info(msg, { actions, source, timeout })                         │
│  - notificationService.success(msg, { actions, source, timeout })                      │
│  - notificationService.warn(msg, { actions, source })                                  │
│  - notificationService.error(msg, { actions, source, detail })                         │
│  - notificationService.notify({ id, type, title, message, actions, timestamp, ... })   │
└────────────────────────────────────────┬───────────────────────────────────────────────┘
                                         │ 驱动响应式状态
                                         ▼
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                        Zustand `useNotificationStore`                                  │
│  - activeToasts: NotificationItem[]       (右下角正展示的浮动气泡)                      │
│  - history: NotificationItem[]            (全量历史归档队列，支持清空/单条删除)         │
│  - isCenterOpen: boolean                  (通知中心抽屉是否展开)                       │
│  - unreadCount: number                    (状态栏徽标数)                               │
└───────────────────┬────────────────────────────────────────────────┬───────────────────┘
                    │                                                │
                    ▼                                                ▼
┌───────────────────────────────────────┐        ┌───────────────────────────────────────┐
│     NotificationToaster (右下角浮层)   │        │     NotificationCenter (通知中心抽屉) │
│  - 自下而上堆叠浮现                   │        │  - 状态栏右下角钟形图标点击呼出       │
│  - Info/Success 4.5s 优雅平滑退场     │        │  - 查看全部未清空历史通知             │
│  - Warning/Error 常驻直到手动处理     │        │  - 支持一键“全部清除 (Clear All)”    │
│  - Action 按钮即时交互回调            │        │  - 支持逐条处理 Action / 删除         │
└───────────────────────────────────────┘        └───────────────────────────────────────┘
```

---

## 3. 信息边界与分层标准（Notification vs Terminal Output）

为了避免信息过载与视觉污染，系统遵循明确的分层准则：

1. **通知系统 (Notification System)**
   - **定位**：处理**高价值、离散、需要用户感知或介入**的状态事件。
   - **典型场景**：
     - 文件保存成功、格式导出完成；
     - 结构检查发现价态异常并提供“定位问题”动作；
     - 反应自动编号已完成；
     - 扩展插件加载异常与安全警示。
2. **终端与输出面板 (Terminal & Output Channels)**
   - **定位**：承载**高频、连续、流式输出的深层日志**。
   - **典型场景**：
     - Python ChemScript 脚本的标准控制台输出；
     - DFT 量化计算与分子动力学步进 log；
     - 批量 SDF/Mol2 文件转换的逐行解析日志。

---

## 4. 数据结构与接口定义

```typescript
export type NotificationType = 'info' | 'success' | 'warning' | 'error';

export interface NotificationAction {
  /** 按钮展示文本 */
  label: string;
  /** 是否突出显示为主要按钮 */
  primary?: boolean;
  /** 点击回调处理 */
  run: () => void | Promise<void>;
}

export interface NotificationOptions {
  title?: string;
  source?: string;
  actions?: NotificationAction[];
  timeout?: number;
  priority?: 'low' | 'normal' | 'high';
}

export interface NotificationItem {
  id: string;
  type: NotificationType;
  title?: string;
  message: string;
  source?: string;
  timestamp: number;
  actions?: NotificationAction[];
  timeout?: number;
  read?: boolean;
}
```

---

## 5. 交互行为规范

1. **弹出与堆叠策略**：
   - 右下角以卡片形式向上堆叠（最大并发显示 5 条，超出部分静默归入通知中心历史）；
   - 卡片出现带有淡入与向上滑动缓动动画。
2. **停留与退场时效**：
   - `info` 与 `success` 级别：默认展示 **4.5 秒** 后自动平滑淡出；
   - `warning` 与 `error` 级别：**常驻显示**，直到用户点击关闭图标或触发 Action 动作。
   - 鼠标悬停在 Toast 卡片上时，自动暂停倒计时计时器；鼠标离开后恢复。
3. **通知中心历史与未读数**：
   - 状态栏右侧常驻钟形图标（Bell 图标）；
   - 当有新增通知产生且用户未打开通知中心时，显示高亮红色/黄色未读小红点徽标；
   - 点击状态栏钟形图标，自右侧平滑滑出通知中心侧边抽屉，列出所有历史通知；
   - 支持逐条删除、单条 Action 点击执行、以及顶部的“全部清除 (Clear All)”按钮。

---

## 6. 统一迁移路线

全量淘汰散落在前端代码中的 `window.dispatchEvent(new CustomEvent('chemdraw-notification', ...))`，统一硬替换为：
```typescript
import { notificationService } from '@/services/notificationService';

// 成功通知
notificationService.success('结构整理完成');

// 警告通知带 Action 回调
notificationService.warn('检测到未饱和价态', {
  actions: [
    {
      label: '定位到原子',
      primary: true,
      run: () => focusProblemAtom(atomId),
    }
  ]
});

// 错误通知
notificationService.error('3D 构象优化求解发散');
```
并在 `PluginSDK` 中暴露 `context.notification` 接口，使外部扩展享有同等规范的一等公民通知能力。
