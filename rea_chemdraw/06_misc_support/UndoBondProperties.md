# 类反汇编规范：`UndoBondProperties`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoBondProperties::UndoBondProperties(CDBond*)` | 10 | Medium |
| `UndoBondProperties::UndoBondProperties(CDBond*)` | 10 | Medium |
| `UndoBondProperties::Perform()` | 49 | Complex |
| `UndoBondProperties::~UndoBondProperties()` | 1 | Trivial/Inline |
| `UndoBondProperties::~UndoBondProperties()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoBondProperties::Perform()`

- **符号原名**：`__ZN18UndoBondProperties7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：49 行

```asm
0000000000018914	sub	sp, sp, #0x40
0000000000018918	stp	x22, x21, [sp, #0x10]
000000000001891c	stp	x20, x19, [sp, #0x20]
0000000000018920	stp	x29, x30, [sp, #0x30]
0000000000018924	add	x29, sp, #0x30
0000000000018928	mov	x19, x0
000000000001892c	ldr	x20, [x0, #0x20]
0000000000018930	add	x0, x20, #0x518
0000000000018934	ldr	x8, [x20, #0x518]
0000000000018938	ldr	x8, [x8, #0xf0]
000000000001893c	blr	x8
0000000000018940	ldr	x20, [x20, #0x540]
0000000000018944	ldr	x8, [x19, #0x18]
0000000000018948	str	x8, [sp, #0x8]
000000000001894c	cbz	x8, 0x189b0
0000000000018950	add	x1, sp, #0x8
0000000000018954	mov	x0, x20
0000000000018958	bl	__ZNKSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000001895c	add	x8, x20, #0x8
0000000000018960	cmp	x8, x0
0000000000018964	b.eq	0x189b0
0000000000018968	ldr	x20, [x19, #0x18]
000000000001896c	mov	w0, #0x70
0000000000018970	bl	0x5759bc ; symbol stub for: __Znwm
0000000000018974	mov	x21, x0
0000000000018978	mov	w1, #0xce
000000000001897c	mov	x2, x20
0000000000018980	bl	__ZN14UndoBondValuesC2EiP6CDBond
0000000000018984	adrp	x8, 1636 ; 0x67c000
0000000000018988	add	x8, x8, #0x138
000000000001898c	str	x8, [x21]
0000000000018990	ldr	x8, [x20]
0000000000018994	ldr	x8, [x8, #0x1c8]
0000000000018998	mov	x0, x20
000000000001899c	mov	x1, x21
00000000000189a0	mov	w2, #0x1
00000000000189a4	blr	x8
00000000000189a8	mov	x0, x19
00000000000189ac	bl	__ZN14UndoBondValues7PerformEv
00000000000189b0	ldp	x29, x30, [sp, #0x30]
00000000000189b4	ldp	x20, x19, [sp, #0x20]
00000000000189b8	ldp	x22, x21, [sp, #0x10]
00000000000189bc	add	sp, sp, #0x40
00000000000189c0	ret
00000000000189c4	mov	x19, x0
00000000000189c8	mov	x0, x21
00000000000189cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000189d0	mov	x0, x19
00000000000189d4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoBondProperties::UndoBondProperties(CDBond*)`

- **符号原名**：`__ZN18UndoBondPropertiesC2EP6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
00000000000188c4	stp	x29, x30, [sp, #-0x10]!
00000000000188c8	mov	x29, sp
00000000000188cc	mov	x2, x1
00000000000188d0	mov	w1, #0xce
00000000000188d4	bl	__ZN14UndoBondValuesC2EiP6CDBond
00000000000188d8	adrp	x8, 1636 ; 0x67c000
00000000000188dc	add	x8, x8, #0x138
00000000000188e0	str	x8, [x0]
00000000000188e4	ldp	x29, x30, [sp], #0x10
00000000000188e8	ret
```

### `UndoBondProperties::UndoBondProperties(CDBond*)`

- **符号原名**：`__ZN18UndoBondPropertiesC1EP6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
00000000000188ec	stp	x29, x30, [sp, #-0x10]!
00000000000188f0	mov	x29, sp
00000000000188f4	mov	x2, x1
00000000000188f8	mov	w1, #0xce
00000000000188fc	bl	__ZN14UndoBondValuesC2EiP6CDBond
0000000000018900	adrp	x8, 1636 ; 0x67c000
0000000000018904	add	x8, x8, #0x138
0000000000018908	str	x8, [x0]
000000000001890c	ldp	x29, x30, [sp], #0x10
0000000000018910	ret
```

### `UndoBondProperties::~UndoBondProperties()`

- **符号原名**：`__ZN18UndoBondPropertiesD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000000190e4	stp	x29, x30, [sp, #-0x10]!
00000000000190e8	mov	x29, sp
00000000000190ec	bl	__ZN11UndoCommandD2Ev
00000000000190f0	ldp	x29, x30, [sp], #0x10
00000000000190f4	b	0x5759a4 ; symbol stub for: __ZdlPv
```

