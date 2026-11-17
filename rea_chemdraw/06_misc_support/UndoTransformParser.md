# 类反汇编规范：`UndoTransformParser`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoTransformParser::Perform()` | 64 | Complex |
| `UndoTransformParser::~UndoTransformParser()` | 1 | Trivial/Inline |
| `UndoTransformParser::~UndoTransformParser()` | 5 | Medium |
| `UndoTransformParser::UndoTransformParser(DocumentBase*, LabelParser*)` | 64 | Complex |
| `UndoTransformParser::~UndoTransformParser()` | 22 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoTransformParser::Perform()`

- **符号原名**：`__ZN19UndoTransformParser7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：64 行

```asm
000000000030ca0c	stp	x22, x21, [sp, #-0x30]!
000000000030ca10	stp	x20, x19, [sp, #0x10]
000000000030ca14	stp	x29, x30, [sp, #0x20]
000000000030ca18	add	x29, sp, #0x20
000000000030ca1c	mov	x19, x0
000000000030ca20	mov	w0, #0x50
000000000030ca24	bl	0x5759bc ; symbol stub for: __Znwm
000000000030ca28	mov	x20, x0
000000000030ca2c	ldp	x1, x2, [x19, #0x10]
000000000030ca30	bl	__ZN19UndoTransformParserC2EP12DocumentBaseP11LabelParser
000000000030ca34	mov	x0, x19
000000000030ca38	mov	x1, x20
000000000030ca3c	mov	w2, #0x1
000000000030ca40	bl	__ZN11UndoCommand12UndoByObjectEPS_b
000000000030ca44	add	x21, x19, #0x20
000000000030ca48	ldr	x20, [x19, #0x18]
000000000030ca4c	ldrb	w8, [x20, #0x38]
000000000030ca50	cbnz	w8, 0x30ca64
000000000030ca54	ldr	x8, [x20]
000000000030ca58	ldr	x8, [x8, #0x10]
000000000030ca5c	mov	x0, x20
000000000030ca60	blr	x8
000000000030ca64	add	x0, x20, #0x8
000000000030ca68	cmp	x0, x21
000000000030ca6c	b.eq	0x30ca94
000000000030ca70	ldp	x1, x2, [x19, #0x20]
000000000030ca74	sub	x8, x2, x1
000000000030ca78	asr	x8, x8, #4
000000000030ca7c	mov	x9, #0x4ec5
000000000030ca80	movk	x9, #0xc4ec, lsl #16
000000000030ca84	movk	x9, #0xec4e, lsl #32
000000000030ca88	movk	x9, #0x4ec4, lsl #48
000000000030ca8c	mul	x3, x8, x9
000000000030ca90	bl	__ZNSt3__16vectorI12AtomTabEntryNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
000000000030ca94	add	x21, x19, #0x38
000000000030ca98	ldr	x20, [x19, #0x18]
000000000030ca9c	ldrb	w8, [x20, #0x38]
000000000030caa0	cbnz	w8, 0x30cab4
000000000030caa4	ldr	x8, [x20]
000000000030caa8	ldr	x8, [x8, #0x10]
000000000030caac	mov	x0, x20
000000000030cab0	blr	x8
000000000030cab4	add	x0, x20, #0x20
000000000030cab8	cmp	x0, x21
000000000030cabc	b.eq	0x30cae8
000000000030cac0	ldp	x1, x2, [x19, #0x38]
000000000030cac4	sub	x8, x2, x1
000000000030cac8	asr	x8, x8, #1
000000000030cacc	mov	x9, #-0x5555555555555556
000000000030cad0	movk	x9, #0xaaab
000000000030cad4	mul	x3, x8, x9
000000000030cad8	ldp	x29, x30, [sp, #0x20]
000000000030cadc	ldp	x20, x19, [sp, #0x10]
000000000030cae0	ldp	x22, x21, [sp], #0x30
000000000030cae4	b	__ZNSt3__16vectorI12BondTabEntryNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
000000000030cae8	ldp	x29, x30, [sp, #0x20]
000000000030caec	ldp	x20, x19, [sp, #0x10]
000000000030caf0	ldp	x22, x21, [sp], #0x30
000000000030caf4	ret
000000000030caf8	mov	x19, x0
000000000030cafc	mov	x0, x20
000000000030cb00	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000030cb04	mov	x0, x19
000000000030cb08	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoTransformParser::UndoTransformParser(DocumentBase*, LabelParser*)`

- **符号原名**：`__ZN19UndoTransformParserC2EP12DocumentBaseP11LabelParser`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：64 行

```asm
000000000030e72c	sub	sp, sp, #0x40
000000000030e730	stp	x22, x21, [sp, #0x10]
000000000030e734	stp	x20, x19, [sp, #0x20]
000000000030e738	stp	x29, x30, [sp, #0x30]
000000000030e73c	add	x29, sp, #0x30
000000000030e740	mov	x20, x2
000000000030e744	mov	x19, x0
000000000030e748	mov	w2, #0xcb
000000000030e74c	bl	__ZN11UndoCommandC2EP12DocumentBasei
000000000030e750	adrp	x8, 910 ; 0x69c000
000000000030e754	add	x8, x8, #0x590
000000000030e758	str	x8, [x0]
000000000030e75c	str	x20, [x0, #0x18]
000000000030e760	ldrb	w8, [x20, #0x38]
000000000030e764	cbnz	w8, 0x30e778
000000000030e768	ldr	x8, [x20]
000000000030e76c	ldr	x8, [x8, #0x10]
000000000030e770	mov	x0, x20
000000000030e774	blr	x8
000000000030e778	add	x21, x19, #0x20
000000000030e77c	stp	xzr, xzr, [x21, #0x8]
000000000030e780	str	xzr, [x21]
000000000030e784	ldp	x1, x2, [x20, #0x8]
000000000030e788	sub	x8, x2, x1
000000000030e78c	asr	x8, x8, #4
000000000030e790	mov	x9, #0x4ec5
000000000030e794	movk	x9, #0xc4ec, lsl #16
000000000030e798	movk	x9, #0xec4e, lsl #32
000000000030e79c	movk	x9, #0x4ec4, lsl #48
000000000030e7a0	mul	x3, x8, x9
000000000030e7a4	mov	x0, x21
000000000030e7a8	bl	__ZNSt3__16vectorI12AtomTabEntryNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
000000000030e7ac	ldrb	w8, [x20, #0x38]
000000000030e7b0	cbnz	w8, 0x30e7c4
000000000030e7b4	ldr	x8, [x20]
000000000030e7b8	ldr	x8, [x8, #0x10]
000000000030e7bc	mov	x0, x20
000000000030e7c0	blr	x8
000000000030e7c4	mov	x0, x19
000000000030e7c8	str	xzr, [x0, #0x38]!
000000000030e7cc	stp	xzr, xzr, [x0, #0x8]
000000000030e7d0	ldp	x1, x2, [x20, #0x20]
000000000030e7d4	sub	x8, x2, x1
000000000030e7d8	asr	x8, x8, #1
000000000030e7dc	mov	x9, #-0x5555555555555556
000000000030e7e0	movk	x9, #0xaaab
000000000030e7e4	mul	x3, x8, x9
000000000030e7e8	bl	__ZNSt3__16vectorI12BondTabEntryNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
000000000030e7ec	mov	x0, x19
000000000030e7f0	ldp	x29, x30, [sp, #0x30]
000000000030e7f4	ldp	x20, x19, [sp, #0x20]
000000000030e7f8	ldp	x22, x21, [sp, #0x10]
000000000030e7fc	add	sp, sp, #0x40
000000000030e800	ret
000000000030e804	mov	x20, x0
000000000030e808	str	x21, [sp, #0x8]
000000000030e80c	add	x0, sp, #0x8
000000000030e810	bl	__ZNSt3__16vectorI12AtomTabEntryNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000030e814	b	0x30e81c
000000000030e818	mov	x20, x0
000000000030e81c	mov	x0, x19
000000000030e820	bl	__ZN11UndoCommandD2Ev
000000000030e824	mov	x0, x20
000000000030e828	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoTransformParser::~UndoTransformParser()`

- **符号原名**：`__ZN19UndoTransformParserD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
000000000030e82c	sub	sp, sp, #0x30
000000000030e830	stp	x20, x19, [sp, #0x10]
000000000030e834	stp	x29, x30, [sp, #0x20]
000000000030e838	add	x29, sp, #0x20
000000000030e83c	mov	x19, x0
000000000030e840	adrp	x8, 910 ; 0x69c000
000000000030e844	add	x8, x8, #0x590
000000000030e848	str	x8, [x0]
000000000030e84c	ldr	x0, [x0, #0x38]
000000000030e850	cbz	x0, 0x30e85c
000000000030e854	str	x0, [x19, #0x40]
000000000030e858	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000030e85c	add	x8, x19, #0x20
000000000030e860	str	x8, [sp, #0x8]
000000000030e864	add	x0, sp, #0x8
000000000030e868	bl	__ZNSt3__16vectorI12AtomTabEntryNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000030e86c	mov	x0, x19
000000000030e870	bl	__ZN11UndoCommandD2Ev
000000000030e874	ldp	x29, x30, [sp, #0x20]
000000000030e878	ldp	x20, x19, [sp, #0x10]
000000000030e87c	add	sp, sp, #0x30
000000000030e880	ret
```

### `UndoTransformParser::~UndoTransformParser()`

- **符号原名**：`__ZN19UndoTransformParserD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000030d7e8	stp	x29, x30, [sp, #-0x10]!
000000000030d7ec	mov	x29, sp
000000000030d7f0	bl	__ZN19UndoTransformParserD2Ev
000000000030d7f4	ldp	x29, x30, [sp], #0x10
000000000030d7f8	b	0x5759a4 ; symbol stub for: __ZdlPv
```

