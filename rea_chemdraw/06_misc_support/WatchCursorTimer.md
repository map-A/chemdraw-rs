# 类反汇编规范：`WatchCursorTimer`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：9

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `WatchCursorTimer::WatchCursorTimer(long)` | 5 | Medium |
| `WatchCursorTimer::WatchCursorTimer(long)` | 5 | Medium |
| `WatchCursorTimer::~WatchCursorTimer()` | 1 | Trivial/Inline |
| `WatchCursorTimer::~WatchCursorTimer()` | 1 | Trivial/Inline |
| `WatchCursorTimer::~WatchCursorTimer()` | 1 | Trivial/Inline |
| `WatchCursorTimer::WatchShowing()` | 2 | Trivial/Inline |
| `WatchCursorTimer::ShowWatchCursor()` | 1 | Trivial/Inline |
| `WatchCursorTimer::MaybeShowWatchCursor()` | 1 | Trivial/Inline |
| `WatchCursorTimer::Tick()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `WatchCursorTimer::WatchCursorTimer(long)`

- **符号原名**：`__ZN16WatchCursorTimerC2El`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000016cc4c	adrp	x8, 1307 ; 0x687000
000000000016cc50	add	x8, x8, #0x168
000000000016cc54	mov	x9, #0x7ff8000000000000
000000000016cc58	stp	x8, x9, [x0]
000000000016cc5c	ret
```

### `WatchCursorTimer::WatchCursorTimer(long)`

- **符号原名**：`__ZN16WatchCursorTimerC1El`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000016cc60	adrp	x8, 1307 ; 0x687000
000000000016cc64	add	x8, x8, #0x168
000000000016cc68	mov	x9, #0x7ff8000000000000
000000000016cc6c	stp	x8, x9, [x0]
000000000016cc70	ret
```

