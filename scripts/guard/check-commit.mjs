#!/usr/bin/env node

/**
 * ChemDraw-RS Pre-Commit AI & Code Quality Guard
 * 
 * 核心检查项：
 * 1. 垃圾与误传文件拦截 (.DS_Store, target/, node_modules/ 等)
 * 2. 跨边界智能判定 (Smart Scope Guard)
 *    - 纯前端 UI 调整严禁暗自修改 Rust 核心算法 (crates/chemdraw-core)
 *    - 纯文档/配置改动严禁夹带业务代码
 * 3. 架构契约与代码卫生扫描 (Architecture & Hygiene Guard)
 *    - 禁止在暂存区遗留调试代码: console.log, dbg!, println!, todo!
 *    - 警告/拦截前端直接突变化学状态的反模式
 */

import { execSync } from "node:child_process";
import fs from "node:fs";

const RED = "\x1b[31m";
const YELLOW = "\x1b[33m";
const GREEN = "\x1b[32m";
const BLUE = "\x1b[34m";
const BOLD = "\x1b[1m";
const RESET = "\x1b[0m";

function logError(msg) {
  console.error(`${RED}${BOLD}✖ [GUARD ERROR]${RESET} ${msg}`);
}

function logWarn(msg) {
  console.warn(`${YELLOW}${BOLD}⚠ [GUARD WARN]${RESET} ${msg}`);
}

function logSuccess(msg) {
  console.log(`${GREEN}${BOLD}✔ [GUARD PASS]${RESET} ${msg}`);
}

function logInfo(msg) {
  console.log(`${BLUE}${BOLD}ℹ [GUARD]${RESET} ${msg}`);
}

// 1. 获取当前暂存区中的文件列表
let stagedFiles = [];
try {
  const output = execSync("git diff --cached --name-only --diff-filter=ACM", { encoding: "utf8" });
  stagedFiles = output.split("\n").map(f => f.trim()).filter(Boolean);
} catch (e) {
  logError("无法获取暂存区文件列表: " + e.message);
  process.exit(1);
}

if (stagedFiles.length === 0) {
  // 没有暂存文件，跳过
  process.exit(0);
}

logInfo(`正在对 ${stagedFiles.length} 个暂存文件执行质量与边界守卫检查...`);

let hasErrors = false;

// -------------------------------------------------------------
// 检查项 1: 垃圾产物与误传文件拦截
// -------------------------------------------------------------
const FORBIDDEN_FILE_PATTERNS = [
  /\.DS_Store$/i,
  /^target\//i,
  /^dist\//i,
  /^dist-dmg\/.*\.dmg$/i,
  /\.log$/i,
  /npm-debug\.log/i,
  /pnpm-debug\.log/i,
  /yarn-error\.log/i,
];

for (const file of stagedFiles) {
  for (const pattern of FORBIDDEN_FILE_PATTERNS) {
    if (pattern.test(file)) {
      logError(`禁止提交垃圾文件或构建产物: ${file}`);
      hasErrors = true;
    }
  }
}

// -------------------------------------------------------------
// 检查项 2: 跨边界智能判定 (Smart Scope Guard)
// -------------------------------------------------------------
// 分类判定
const hasFrontendUI = stagedFiles.some(f => 
  f.startsWith("frontend/src/canvas/") || 
  f.startsWith("frontend/src/components/") || 
  f.startsWith("frontend/src/menus/") ||
  f.startsWith("plugins/chem_tools/ui/")
);

const hasRustCore = stagedFiles.some(f => 
  f.startsWith("crates/chemdraw-core/") || 
  f.startsWith("crates/chemdraw-structure/")
);

const hasContractOrBridge = stagedFiles.some(f => 
  f.startsWith("src-tauri/") || 
  f.startsWith("frontend/src/api/") ||
  f.startsWith("crates/chemdraw-plugin-api/")
);

const hasDocsOnly = stagedFiles.every(f => f.startsWith("docs/") || f.endsWith(".md"));
const hasDocsMixed = stagedFiles.some(f => f.startsWith("docs/") || f.endsWith(".md")) && stagedFiles.some(f => !f.startsWith("docs/") && !f.endsWith(".md"));

if (hasDocsOnly) {
  logInfo("仅文档变更，跳过跨边界与代码卫生检查。");
  process.exit(0);
}
if (hasDocsMixed) {
  logWarn("检测到文档/Markdown 与代码混改，请确认未夹带无关重构或文档外溢。");
}

// 边界规则 A: 纯前端 UI 调整 + Rust 核心计算联动，但缺少 IPC/API 契约
if (hasFrontendUI && hasRustCore && !hasContractOrBridge) {
  logError(`检测到非预期的跨边界修改！
   当前提交同时包含了【前端渲染/UI层】和【Rust核心计算层】，但未包含任何 Tauri IPC / API 契约联动更新 (src-tauri 或 frontend/src/api)。
   依据 AGENTS.md 规范，这极有可能是 AI 顺手引入的不必要内核改动。
   请分步提交：
     1. 若确实为端到端功能，请一并提交相关的 IPC 契约或桥接定义；
     2. 若为单纯 UI 修复，请撤销对 crates/chemdraw-core 的改动。`);
  hasErrors = true;
}

// -------------------------------------------------------------
// 检查项 3: 暂存区 Diff 深度扫描 (Hygiene & Architecture Invariants)
// -------------------------------------------------------------
for (const file of stagedFiles) {
  // 排除已删除或不存在的文件
  if (!fs.existsSync(file)) continue;

  // 获取该文件在暂存区中的新增内容 (+ 开头的行)
  let diffContent = "";
  try {
    diffContent = execSync(`git diff --cached -U0 -- "${file}"`, { encoding: "utf8" });
  } catch (err) {
    continue;
  }

  const addedLines = diffContent
    .split("\n")
    .filter(line => line.startsWith("+") && !line.startsWith("+++"))
    .map(line => line.substring(1));

  const isJsTs = /\.(jsx?|tsx?)$/.test(file);
  const isRust = /\.rs$/.test(file);
  const isDoc = /\.md$/.test(file);

  // 对代码文件进行卫生扫描
  if (isJsTs || isRust) {
    let inTestBlock = false;

    for (let i = 0; i < addedLines.length; i++) {
      const line = addedLines[i].trim();

      // 识别 Rust 单元测试块
      if (isRust && (line.includes("#[cfg(test)]") || line.includes("mod tests {"))) {
        inTestBlock = true;
      }

      // 跳过注释行
      if (line.startsWith("//") || line.startsWith("/*") || line.startsWith("*")) continue;

      // 调试输出与类型检查
      if (isJsTs) {
        if (/console\.(log|debug|info)\s*\(/.test(line)) {
          logError(`在 ${file} 中发现残留的调试语句: \`${line}\``);
          hasErrors = true;
        }
        // 零 any 准则拦截 (排除声明文件 *.d.ts)
        if (!file.endsWith(".d.ts")) {
          if (/\bas\s+any\b/.test(line) || /:\s*any\b/.test(line)) {
            logError(`[前端编码规范违规] 在 ${file} 中发现滥用 \`any\` 类型: \`${line}\`
   请参考 frontend/CODING_STANDARDS.md，定义明确类型或使用类型守卫收窄！`);
            hasErrors = true;
          }
        }
      }

      if (isRust) {
        // unwrap 拦截 (排除测试文件与测试模块 #[cfg(test)])
        if (!inTestBlock && !file.startsWith("tests/") && !file.includes("test_") && !file.includes("/tests/") && /\.unwrap\s*\(/.test(line)) {
          logError(`[Rust编码规范违规] 在 ${file} 中发现盲目使用 \`.unwrap()\`: \`${line}\`
   生产与内核代码严禁 unwrap()！请使用 Result 错误传播 (?) 或改用 .expect("明确排查理由")。详见 crates/CODING_STANDARDS.md。`);
          hasErrors = true;
        }
        // dbg!(...) 拦截
        if (/\bdbg!\s*\(/.test(line)) {
          logError(`在 ${file} 中发现残留的 Rust \`dbg!\` 宏: \`${line}\``);
          hasErrors = true;
        }
        // println!(...) / eprintln!(...) 拦截 (排除测试目录与 bin 工具)
        if (!file.startsWith("tests/") && !file.startsWith("src/bin/") && /\b(println!|eprintln!)\s*\(/.test(line)) {
          logError(`在核心库 ${file} 中发现 \`println!/eprintln!\` 调试输出: \`${line}\``);
          hasErrors = true;
        }
        // todo!() 拦截 (防止 AI 生成未完成代码后提交)
        if (/\btodo!\s*\(/.test(line) || /\bunimplemented!\s*\(/.test(line)) {
          logError(`在 ${file} 中发现未实现的 \`todo!()\` 或 \`unimplemented!()\`: \`${line}\``);
          hasErrors = true;
        }
      }

      // 架构契约检查 (前端与插件严禁直接突变化学状态)
      if (
        file.startsWith("frontend/src/") ||
        file.startsWith("plugins/") ||
        file.startsWith("standalone_plugins/")
      ) {
        // 禁止直接修改 molecule 内部对象
        if (
          /(molecule\.(atoms|bonds)\s*(\[\w+\]|\.push|\.splice|\.pop|\.shift|\.unshift|\.delete\b))/.test(line) ||
          /Object\.assign\s*\(\s*(atom|bond|b|a)\b/.test(line)
        ) {
          logError(`[架构契约违规] 在 ${file} 中检测到直接突变化学 Molecule 状态: \`${line}\`
   依据权威后端架构 (backend_authoritative_architecture.md)，前端只读，必须通过 docSessionApi.applyOp 发送 TransactionOp！`);
          hasErrors = true;
        }
      }
    }
  }
}

// -------------------------------------------------------------
// 最终判断
// -------------------------------------------------------------
if (hasErrors) {
  console.error(`\n${RED}${BOLD}================================================================${RESET}`);
  console.error(`${RED}${BOLD}❌ Pre-Commit 检查未通过！请根据上方提示修正代码后重新提交。${RESET}`);
  console.error(`${YELLOW}💡 提示：详细规则可参考项目根目录的 AGENTS.md 规范。${RESET}`);
  console.error(`${RED}${BOLD}================================================================${RESET}\n`);
  process.exit(1);
} else {
  logSuccess("边界与代码卫生检查全部通过！");
  process.exit(0);
}
