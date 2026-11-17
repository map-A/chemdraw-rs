# 类反汇编规范：`ChemNMRDisposer`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ChemNMRDisposer::~ChemNMRDisposer()` | 1 | Trivial/Inline |
| `ChemNMRDisposer::~ChemNMRDisposer()` | 5 | Medium |
| `ChemNMRDisposer::~ChemNMRDisposer()` | 18 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ChemNMRDisposer::~ChemNMRDisposer()`

- **符号原名**：`__ZN15ChemNMRDisposerD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
00000000000c72b8	stp	x20, x19, [sp, #-0x20]!
00000000000c72bc	stp	x29, x30, [sp, #0x10]
00000000000c72c0	add	x29, sp, #0x10
00000000000c72c4	mov	x19, x0
00000000000c72c8	adrp	x8, 1467 ; 0x682000
00000000000c72cc	add	x8, x8, #0x2e0
00000000000c72d0	add	x8, x8, #0x10
00000000000c72d4	str	x8, [x0]
00000000000c72d8	adrp	x20, 1544 ; 0x6cf000
00000000000c72dc	ldrb	w8, [x20, #0xe85]
00000000000c72e0	cbz	w8, 0xc72ec
00000000000c72e4	bl	__Z14ReleaseNMRDatav
00000000000c72e8	strb	wzr, [x20, #0xe85]
00000000000c72ec	mov	x0, x19
00000000000c72f0	ldp	x29, x30, [sp, #0x10]
00000000000c72f4	ldp	x20, x19, [sp], #0x20
00000000000c72f8	ret
00000000000c72fc	bl	___clang_call_terminate
```

### `ChemNMRDisposer::~ChemNMRDisposer()`

- **符号原名**：`__ZN15ChemNMRDisposerD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000000c72a4	stp	x29, x30, [sp, #-0x10]!
00000000000c72a8	mov	x29, sp
00000000000c72ac	bl	__ZN15ChemNMRDisposerD2Ev
00000000000c72b0	ldp	x29, x30, [sp], #0x10
00000000000c72b4	b	0x5759a4 ; symbol stub for: __ZdlPv
```

