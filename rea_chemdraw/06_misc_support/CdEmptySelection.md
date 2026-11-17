# 类反汇编规范：`CdEmptySelection`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CdEmptySelection::CdEmptySelection(Page*)` | 9 | Medium |
| `CdEmptySelection::CdEmptySelection(Page*)` | 9 | Medium |
| `CdEmptySelection::Contains(CDObject const*) const` | 2 | Trivial/Inline |
| `CdEmptySelection::~CdEmptySelection()` | 1 | Trivial/Inline |
| `CdEmptySelection::~CdEmptySelection()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CdEmptySelection::CdEmptySelection(Page*)`

- **符号原名**：`__ZN16CdEmptySelectionC2EP4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
00000000003575d0	stp	x29, x30, [sp, #-0x10]!
00000000003575d4	mov	x29, sp
00000000003575d8	mov	w2, #0x0
00000000003575dc	bl	__ZN11CdSelectionC2EPK4Pageb
00000000003575e0	adrp	x8, 840 ; 0x69f000
00000000003575e4	add	x8, x8, #0x838
00000000003575e8	str	x8, [x0]
00000000003575ec	ldp	x29, x30, [sp], #0x10
00000000003575f0	ret
```

### `CdEmptySelection::CdEmptySelection(Page*)`

- **符号原名**：`__ZN16CdEmptySelectionC1EP4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
00000000003575f4	stp	x29, x30, [sp, #-0x10]!
00000000003575f8	mov	x29, sp
00000000003575fc	mov	w2, #0x0
0000000000357600	bl	__ZN11CdSelectionC2EPK4Pageb
0000000000357604	adrp	x8, 840 ; 0x69f000
0000000000357608	add	x8, x8, #0x838
000000000035760c	str	x8, [x0]
0000000000357610	ldp	x29, x30, [sp], #0x10
0000000000357614	ret
```

### `CdEmptySelection::~CdEmptySelection()`

- **符号原名**：`__ZN16CdEmptySelectionD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000357624	stp	x29, x30, [sp, #-0x10]!
0000000000357628	mov	x29, sp
000000000035762c	bl	__ZN11CdSelectionD2Ev
0000000000357630	ldp	x29, x30, [sp], #0x10
0000000000357634	b	0x5759a4 ; symbol stub for: __ZdlPv
```

