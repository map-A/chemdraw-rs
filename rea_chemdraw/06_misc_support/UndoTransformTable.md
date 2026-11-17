# 类反汇编规范：`UndoTransformTable`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoTransformTable::UndoTransformTable(CDTable*)` | 1 | Trivial/Inline |
| `UndoTransformTable::UndoTransformTable(CDTable*)` | 60 | Complex |
| `UndoTransformTable::Perform()` | 50 | Complex |
| `UndoTransformTable::~UndoTransformTable()` | 1 | Trivial/Inline |
| `UndoTransformTable::~UndoTransformTable()` | 5 | Medium |
| `UndoTransformTable::~UndoTransformTable()` | 19 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoTransformTable::UndoTransformTable(CDTable*)`

- **符号原名**：`__ZN18UndoTransformTableC2EP7CDTable`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：60 行

```asm
0000000000433704	stp	x22, x21, [sp, #-0x30]!
0000000000433708	stp	x20, x19, [sp, #0x10]
000000000043370c	stp	x29, x30, [sp, #0x20]
0000000000433710	add	x29, sp, #0x20
0000000000433714	mov	x21, x1
0000000000433718	mov	x19, x0
000000000043371c	ldr	x8, [x1, #0x70]
0000000000433720	ldr	x1, [x8, #0x8]
0000000000433724	mov	w2, #0xcb
0000000000433728	bl	__ZN11UndoCommandC2EP11DocumentMaci
000000000043372c	adrp	x8, 628 ; 0x6a7000
0000000000433730	add	x8, x8, #0x808
0000000000433734	str	x8, [x0]
0000000000433738	str	x21, [x0, #0x18]
000000000043373c	movi.2d	v0, #0000000000000000
0000000000433740	mov	x20, x0
0000000000433744	str	q0, [x20, #0x20]!
0000000000433748	add	x22, x0, #0x38
000000000043374c	stp	q0, q0, [x0, #0x30]
0000000000433750	ldrb	w8, [x21, #0x150]
0000000000433754	strb	w8, [x0, #0x50]
0000000000433758	add	x8, x0, #0x58
000000000043375c	ldr	x9, [x21]
0000000000433760	ldr	x9, [x9, #0x1d0]
0000000000433764	mov	x0, x21
0000000000433768	blr	x9
000000000043376c	add	x8, x21, #0xf0
0000000000433770	cmp	x20, x8
0000000000433774	b.eq	0x43378c
0000000000433778	ldp	x1, x2, [x21, #0xf0]
000000000043377c	sub	x8, x2, x1
0000000000433780	asr	x3, x8, #3
0000000000433784	mov	x0, x20
0000000000433788	bl	__ZNSt3__16vectorIdNS_9allocatorIdEEE18__assign_with_sizeB8ue170006IPdS5_EEvT_T0_l
000000000043378c	add	x8, x21, #0x108
0000000000433790	cmp	x22, x8
0000000000433794	b.eq	0x4337ac
0000000000433798	ldp	x1, x2, [x21, #0x108]
000000000043379c	sub	x8, x2, x1
00000000004337a0	asr	x3, x8, #3
00000000004337a4	mov	x0, x22
00000000004337a8	bl	__ZNSt3__16vectorIdNS_9allocatorIdEEE18__assign_with_sizeB8ue170006IPdS5_EEvT_T0_l
00000000004337ac	mov	x0, x19
00000000004337b0	ldp	x29, x30, [sp, #0x20]
00000000004337b4	ldp	x20, x19, [sp, #0x10]
00000000004337b8	ldp	x22, x21, [sp], #0x30
00000000004337bc	ret
00000000004337c0	mov	x21, x0
00000000004337c4	ldr	x0, [x22]
00000000004337c8	cbz	x0, 0x4337d4
00000000004337cc	str	x0, [x19, #0x40]
00000000004337d0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004337d4	ldr	x0, [x20]
00000000004337d8	cbz	x0, 0x4337e4
00000000004337dc	str	x0, [x19, #0x28]
00000000004337e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004337e4	mov	x0, x19
00000000004337e8	bl	__ZN11UndoCommandD2Ev
00000000004337ec	mov	x0, x21
00000000004337f0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoTransformTable::Perform()`

- **符号原名**：`__ZN18UndoTransformTable7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：50 行

```asm
00000000004337f4	stp	x22, x21, [sp, #-0x30]!
00000000004337f8	stp	x20, x19, [sp, #0x10]
00000000004337fc	stp	x29, x30, [sp, #0x20]
0000000000433800	add	x29, sp, #0x20
0000000000433804	mov	x19, x0
0000000000433808	ldr	x20, [x0, #0x18]
000000000043380c	mov	w0, #0x78
0000000000433810	bl	0x5759bc ; symbol stub for: __Znwm
0000000000433814	mov	x21, x0
0000000000433818	mov	x1, x20
000000000043381c	bl	__ZN18UndoTransformTableC2EP7CDTable
0000000000433820	ldr	x8, [x20]
0000000000433824	ldr	x8, [x8, #0x1c8]
0000000000433828	mov	x0, x20
000000000043382c	mov	x1, x21
0000000000433830	mov	w2, #0x1
0000000000433834	blr	x8
0000000000433838	add	x9, x19, #0x20
000000000043383c	ldr	x0, [x19, #0x18]
0000000000433840	add	x8, x0, #0xf0
0000000000433844	cmp	x8, x9
0000000000433848	b.eq	0x433864
000000000043384c	ldp	x1, x2, [x19, #0x20]
0000000000433850	sub	x9, x2, x1
0000000000433854	asr	x3, x9, #3
0000000000433858	mov	x0, x8
000000000043385c	bl	__ZNSt3__16vectorIdNS_9allocatorIdEEE18__assign_with_sizeB8ue170006IPdS5_EEvT_T0_l
0000000000433860	ldr	x0, [x19, #0x18]
0000000000433864	add	x9, x19, #0x38
0000000000433868	add	x8, x0, #0x108
000000000043386c	cmp	x8, x9
0000000000433870	b.eq	0x43388c
0000000000433874	ldp	x1, x2, [x19, #0x38]
0000000000433878	sub	x9, x2, x1
000000000043387c	asr	x3, x9, #3
0000000000433880	mov	x0, x8
0000000000433884	bl	__ZNSt3__16vectorIdNS_9allocatorIdEEE18__assign_with_sizeB8ue170006IPdS5_EEvT_T0_l
0000000000433888	ldr	x0, [x19, #0x18]
000000000043388c	ldrb	w8, [x19, #0x50]
0000000000433890	strb	w8, [x0, #0x150]
0000000000433894	add	x1, x19, #0x58
0000000000433898	ldp	x29, x30, [sp, #0x20]
000000000043389c	ldp	x20, x19, [sp, #0x10]
00000000004338a0	ldp	x22, x21, [sp], #0x30
00000000004338a4	b	__ZN7CDTable7RescaleERKN2cs12RectTemplateIdEE
00000000004338a8	mov	x19, x0
00000000004338ac	mov	x0, x21
00000000004338b0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004338b4	mov	x0, x19
00000000004338b8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoTransformTable::~UndoTransformTable()`

- **符号原名**：`__ZN18UndoTransformTableD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
0000000000433e1c	stp	x20, x19, [sp, #-0x20]!
0000000000433e20	stp	x29, x30, [sp, #0x10]
0000000000433e24	add	x29, sp, #0x10
0000000000433e28	mov	x19, x0
0000000000433e2c	adrp	x8, 628 ; 0x6a7000
0000000000433e30	add	x8, x8, #0x808
0000000000433e34	str	x8, [x0]
0000000000433e38	ldr	x0, [x0, #0x38]
0000000000433e3c	cbz	x0, 0x433e48
0000000000433e40	str	x0, [x19, #0x40]
0000000000433e44	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000433e48	ldr	x0, [x19, #0x20]
0000000000433e4c	cbz	x0, 0x433e58
0000000000433e50	str	x0, [x19, #0x28]
0000000000433e54	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000433e58	mov	x0, x19
0000000000433e5c	ldp	x29, x30, [sp, #0x10]
0000000000433e60	ldp	x20, x19, [sp], #0x20
0000000000433e64	b	__ZN11UndoCommandD2Ev
```

### `UndoTransformTable::~UndoTransformTable()`

- **符号原名**：`__ZN18UndoTransformTableD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000433c5c	stp	x29, x30, [sp, #-0x10]!
0000000000433c60	mov	x29, sp
0000000000433c64	bl	__ZN18UndoTransformTableD2Ev
0000000000433c68	ldp	x29, x30, [sp], #0x10
0000000000433c6c	b	0x5759a4 ; symbol stub for: __ZdlPv
```

