# 类反汇编规范：`XMLElementHandler`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `XMLElementHandler::endElement(char const*)` | 1 | Trivial/Inline |
| `XMLElementHandler::charData(char const*, int)` | 1 | Trivial/Inline |
| `XMLElementHandler::startElement(char const*, char const**)` | 19 | Medium |
| `XMLElementHandler::~XMLElementHandler()` | 1 | Trivial/Inline |
| `XMLElementHandler::~XMLElementHandler()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `XMLElementHandler::startElement(char const*, char const**)`

- **符号原名**：`__ZN17XMLElementHandler12startElementEPKcPS1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
00000000004b8ac0	sub	sp, sp, #0x30
00000000004b8ac4	stp	x20, x19, [sp, #0x10]
00000000004b8ac8	stp	x29, x30, [sp, #0x20]
00000000004b8acc	add	x29, sp, #0x20
00000000004b8ad0	ldr	x19, [x0, #0x8]
00000000004b8ad4	mov	w0, #0x10
00000000004b8ad8	bl	0x889298 ; symbol stub for: __Znwm
00000000004b8adc	adrp	x8, 1298 ; 0x9ca000
00000000004b8ae0	add	x8, x8, #0x1a8
00000000004b8ae4	add	x8, x8, #0x10
00000000004b8ae8	stp	x8, x19, [x0]
00000000004b8aec	str	x0, [sp, #0x8]
00000000004b8af0	add	x0, x19, #0x40
00000000004b8af4	add	x1, sp, #0x8
00000000004b8af8	bl	__ZNSt3__15dequeIP17XMLElementHandlerNS_9allocatorIS2_EEE9push_backERKS2_
00000000004b8afc	ldp	x29, x30, [sp, #0x20]
00000000004b8b00	ldp	x20, x19, [sp, #0x10]
00000000004b8b04	add	sp, sp, #0x30
00000000004b8b08	ret
```

