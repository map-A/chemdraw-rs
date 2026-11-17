# 类反汇编规范：`LassoHighlighter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `LassoHighlighter::LassoHighlighter(Page*, CwPortBase*)` | 19 | Medium |
| `LassoHighlighter::LassoHighlighter(Page*, CwPortBase*)` | 1 | Trivial/Inline |
| `LassoHighlighter::~LassoHighlighter()` | 1 | Trivial/Inline |
| `LassoHighlighter::~LassoHighlighter()` | 1 | Trivial/Inline |
| `LassoHighlighter::~LassoHighlighter()` | 5 | Medium |
| `LassoHighlighter::GetPenSize() const` | 24 | Medium |
| `LassoHighlighter::GetFrameOutset() const` | 2 | Trivial/Inline |
| `LassoHighlighter::GetTolerance() const` | 24 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `LassoHighlighter::GetPenSize() const`

- **符号原名**：`__ZNK16LassoHighlighter10GetPenSizeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
000000000048aa6c	sub	sp, sp, #0x30
000000000048aa70	stp	x20, x19, [sp, #0x10]
000000000048aa74	stp	x29, x30, [sp, #0x20]
000000000048aa78	add	x29, sp, #0x20
000000000048aa7c	adrp	x8, 543 ; 0x6a9000
000000000048aa80	add	x8, x8, #0xbf0
000000000048aa84	add	x8, x8, #0x10
000000000048aa88	str	x8, [sp, #0x8]
000000000048aa8c	add	x0, sp, #0x8
000000000048aa90	fmov	d0, #2.00000000
000000000048aa94	bl	__ZNK13DisplayScreen23LogicalToPhysicalPixelsEd
000000000048aa98	fcvtzs	w19, d0
000000000048aa9c	add	x0, sp, #0x8
000000000048aaa0	bl	__ZN17DisplayScreenBaseD2Ev
000000000048aaa4	mov	x0, x19
000000000048aaa8	ldp	x29, x30, [sp, #0x20]
000000000048aaac	ldp	x20, x19, [sp, #0x10]
000000000048aab0	add	sp, sp, #0x30
000000000048aab4	ret
000000000048aab8	mov	x19, x0
000000000048aabc	add	x0, sp, #0x8
000000000048aac0	bl	__ZN17DisplayScreenBaseD2Ev
000000000048aac4	mov	x0, x19
000000000048aac8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LassoHighlighter::GetTolerance() const`

- **符号原名**：`__ZNK16LassoHighlighter12GetToleranceEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
000000000048aad4	sub	sp, sp, #0x30
000000000048aad8	stp	x20, x19, [sp, #0x10]
000000000048aadc	stp	x29, x30, [sp, #0x20]
000000000048aae0	add	x29, sp, #0x20
000000000048aae4	adrp	x8, 543 ; 0x6a9000
000000000048aae8	add	x8, x8, #0xbf0
000000000048aaec	add	x8, x8, #0x10
000000000048aaf0	str	x8, [sp, #0x8]
000000000048aaf4	add	x0, sp, #0x8
000000000048aaf8	fmov	d0, #2.00000000
000000000048aafc	bl	__ZNK13DisplayScreen23LogicalToPhysicalPixelsEd
000000000048ab00	fcvtzs	w19, d0
000000000048ab04	add	x0, sp, #0x8
000000000048ab08	bl	__ZN17DisplayScreenBaseD2Ev
000000000048ab0c	mov	x0, x19
000000000048ab10	ldp	x29, x30, [sp, #0x20]
000000000048ab14	ldp	x20, x19, [sp, #0x10]
000000000048ab18	add	sp, sp, #0x30
000000000048ab1c	ret
000000000048ab20	mov	x19, x0
000000000048ab24	add	x0, sp, #0x8
000000000048ab28	bl	__ZN17DisplayScreenBaseD2Ev
000000000048ab2c	mov	x0, x19
000000000048ab30	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LassoHighlighter::LassoHighlighter(Page*, CwPortBase*)`

- **符号原名**：`__ZN16LassoHighlighterC2EP4PageP10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
000000000048aa00	stp	x20, x19, [sp, #-0x20]!
000000000048aa04	stp	x29, x30, [sp, #0x10]
000000000048aa08	add	x29, sp, #0x10
000000000048aa0c	mov	x19, x0
000000000048aa10	bl	__ZN17ObjectHighlighterC2EP4PageP10CwPortBase
000000000048aa14	adrp	x8, 543 ; 0x6a9000
000000000048aa18	add	x8, x8, #0xc48
000000000048aa1c	str	x8, [x0]
000000000048aa20	mov	w1, #0x1
000000000048aa24	bl	__ZN17ObjectHighlighter19SetObliterateOthersEb
000000000048aa28	mov	x0, x19
000000000048aa2c	ldp	x29, x30, [sp, #0x10]
000000000048aa30	ldp	x20, x19, [sp], #0x20
000000000048aa34	ret
000000000048aa38	mov	x20, x0
000000000048aa3c	mov	x0, x19
000000000048aa40	bl	__ZN17ObjectHighlighterD2Ev
000000000048aa44	mov	x0, x20
000000000048aa48	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LassoHighlighter::~LassoHighlighter()`

- **符号原名**：`__ZN16LassoHighlighterD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000048aa58	stp	x29, x30, [sp, #-0x10]!
000000000048aa5c	mov	x29, sp
000000000048aa60	bl	__ZN17ObjectHighlighterD2Ev
000000000048aa64	ldp	x29, x30, [sp], #0x10
000000000048aa68	b	0x5759a4 ; symbol stub for: __ZdlPv
```

