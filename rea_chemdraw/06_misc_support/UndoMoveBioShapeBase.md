# 类反汇编规范：`UndoMoveBioShapeBase`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoMoveBioShapeBase::UndoMoveBioShapeBase(CDBioShapeBase*)` | 90 | Complex |
| `UndoMoveBioShapeBase::UndoMoveBioShapeBase(CDBioShapeBase*)` | 1 | Trivial/Inline |
| `UndoMoveBioShapeBase::Perform()` | 68 | Complex |
| `UndoMoveBioShapeBase::~UndoMoveBioShapeBase()` | 1 | Trivial/Inline |
| `UndoMoveBioShapeBase::~UndoMoveBioShapeBase()` | 5 | Medium |
| `UndoMoveBioShapeBase::~UndoMoveBioShapeBase()` | 15 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoMoveBioShapeBase::UndoMoveBioShapeBase(CDBioShapeBase*)`

- **符号原名**：`__ZN20UndoMoveBioShapeBaseC2EP14CDBioShapeBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：90 行

```asm
00000000001cdc78	stp	d9, d8, [sp, #-0x60]!
00000000001cdc7c	stp	x26, x25, [sp, #0x10]
00000000001cdc80	stp	x24, x23, [sp, #0x20]
00000000001cdc84	stp	x22, x21, [sp, #0x30]
00000000001cdc88	stp	x20, x19, [sp, #0x40]
00000000001cdc8c	stp	x29, x30, [sp, #0x50]
00000000001cdc90	add	x29, sp, #0x50
00000000001cdc94	mov	x21, x1
00000000001cdc98	mov	x19, x0
00000000001cdc9c	ldr	x8, [x1, #0x70]
00000000001cdca0	ldr	x1, [x8, #0x8]
00000000001cdca4	mov	w2, #0xcb
00000000001cdca8	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000001cdcac	adrp	x8, 1215 ; 0x68c000
00000000001cdcb0	add	x8, x8, #0x940
00000000001cdcb4	str	x8, [x0]
00000000001cdcb8	mov	x20, x0
00000000001cdcbc	str	xzr, [x20, #0x20]!
00000000001cdcc0	str	x21, [x0, #0x18]
00000000001cdcc4	stp	xzr, xzr, [x0, #0x28]
00000000001cdcc8	ldp	x23, x8, [x21, #0x1c0]
00000000001cdccc	cmp	x23, x8
00000000001cdcd0	b.eq	0x1cdd8c
00000000001cdcd4	add	x22, x19, #0x30
00000000001cdcd8	mov	x24, #0x7ffffffffffffff8
00000000001cdcdc	mov	x25, #0x1fffffffffffffff
00000000001cdce0	ldr	d8, [x23, #0x8]
00000000001cdce4	ldp	x9, x8, [x19, #0x28]
00000000001cdce8	cmp	x9, x8
00000000001cdcec	b.hs	0x1cdcfc
00000000001cdcf0	str	d8, [x9], #0x8
00000000001cdcf4	str	x9, [x19, #0x28]
00000000001cdcf8	b	0x1cdd7c
00000000001cdcfc	ldr	x0, [x20]
00000000001cdd00	sub	x10, x9, x0
00000000001cdd04	asr	x26, x10, #3
00000000001cdd08	add	x10, x26, #0x1
00000000001cdd0c	lsr	x11, x10, #61
00000000001cdd10	cbnz	x11, 0x1cddac
00000000001cdd14	sub	x8, x8, x0
00000000001cdd18	asr	x11, x8, #2
00000000001cdd1c	cmp	x11, x10
00000000001cdd20	csel	x10, x11, x10, hi
00000000001cdd24	cmp	x8, x24
00000000001cdd28	csel	x1, x10, x25, lo
00000000001cdd2c	cbz	x1, 0x1cdd44
00000000001cdd30	mov	x0, x22
00000000001cdd34	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIdEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000001cdd38	mov	x8, x0
00000000001cdd3c	ldp	x0, x9, [x19, #0x20]
00000000001cdd40	b	0x1cdd48
00000000001cdd44	mov	x8, #0x0
00000000001cdd48	add	x10, x8, x26, lsl #3
00000000001cdd4c	mov	x11, x10
00000000001cdd50	str	d8, [x11], #0x8
00000000001cdd54	cmp	x9, x0
00000000001cdd58	b.eq	0x1cdd68
00000000001cdd5c	ldr	d0, [x9, #-0x8]!
00000000001cdd60	str	d0, [x10, #-0x8]!
00000000001cdd64	b	0x1cdd54
00000000001cdd68	add	x8, x8, x1, lsl #3
00000000001cdd6c	stp	x10, x11, [x19, #0x20]
00000000001cdd70	str	x8, [x19, #0x30]
00000000001cdd74	cbz	x0, 0x1cdd7c
00000000001cdd78	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001cdd7c	add	x23, x23, #0x20
00000000001cdd80	ldr	x8, [x21, #0x1c8]
00000000001cdd84	cmp	x23, x8
00000000001cdd88	b.ne	0x1cdce0
00000000001cdd8c	mov	x0, x19
00000000001cdd90	ldp	x29, x30, [sp, #0x50]
00000000001cdd94	ldp	x20, x19, [sp, #0x40]
00000000001cdd98	ldp	x22, x21, [sp, #0x30]
00000000001cdd9c	ldp	x24, x23, [sp, #0x20]
00000000001cdda0	ldp	x26, x25, [sp, #0x10]
00000000001cdda4	ldp	d9, d8, [sp], #0x60
00000000001cdda8	ret
00000000001cddac	mov	x0, x20
00000000001cddb0	bl	__ZNKSt3__16vectorIdNS_9allocatorIdEEE20__throw_length_errorB8ue170006Ev
00000000001cddb4	brk	#0x1
00000000001cddb8	b	0x1cddbc
00000000001cddbc	mov	x21, x0
00000000001cddc0	ldr	x0, [x20]
00000000001cddc4	cbz	x0, 0x1cddd0
00000000001cddc8	str	x0, [x19, #0x28]
00000000001cddcc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001cddd0	mov	x0, x19
00000000001cddd4	bl	__ZN11UndoCommandD2Ev
00000000001cddd8	mov	x0, x21
00000000001cdddc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoMoveBioShapeBase::Perform()`

- **符号原名**：`__ZN20UndoMoveBioShapeBase7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：68 行

```asm
00000000001cdde4	sub	sp, sp, #0x50
00000000001cdde8	stp	x22, x21, [sp, #0x20]
00000000001cddec	stp	x20, x19, [sp, #0x30]
00000000001cddf0	stp	x29, x30, [sp, #0x40]
00000000001cddf4	add	x29, sp, #0x40
00000000001cddf8	mov	x19, x0
00000000001cddfc	ldr	x20, [x0, #0x18]
00000000001cde00	mov	w0, #0x38
00000000001cde04	bl	0x5759bc ; symbol stub for: __Znwm
00000000001cde08	mov	x21, x0
00000000001cde0c	mov	x1, x20
00000000001cde10	bl	__ZN20UndoMoveBioShapeBaseC2EP14CDBioShapeBase
00000000001cde14	ldr	x8, [x20]
00000000001cde18	ldr	x8, [x8, #0x1c8]
00000000001cde1c	mov	x0, x20
00000000001cde20	mov	x1, x21
00000000001cde24	mov	w2, #0x1
00000000001cde28	blr	x8
00000000001cde2c	ldr	x8, [x19, #0x18]
00000000001cde30	stp	xzr, xzr, [sp, #0x8]
00000000001cde34	str	xzr, [sp]
00000000001cde38	ldp	x1, x2, [x8, #0x1c0]
00000000001cde3c	sub	x8, x2, x1
00000000001cde40	asr	x3, x8, #5
00000000001cde44	mov	x0, sp
00000000001cde48	bl	__ZNSt3__16vectorI8CDPParamNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
00000000001cde4c	ldp	x10, x8, [sp]
00000000001cde50	subs	x8, x8, x10
00000000001cde54	b.eq	0x1cde9c
00000000001cde58	asr	x9, x8, #5
00000000001cde5c	ldr	x8, [x19, #0x20]
00000000001cde60	cmp	x9, #0x1
00000000001cde64	csinc	x9, x9, xzr, hi
00000000001cde68	add	x10, x10, #0x10
00000000001cde6c	ldr	d0, [x8]
00000000001cde70	ldr	d1, [x10]
00000000001cde74	fcmp	d1, d0
00000000001cde78	b.gt	0x1cde88
00000000001cde7c	ldr	d1, [x10, #0x8]
00000000001cde80	fcmp	d1, d0
00000000001cde84	fcsel	d1, d1, d0, mi
00000000001cde88	stur	d1, [x10, #-0x8]
00000000001cde8c	add	x10, x10, #0x20
00000000001cde90	add	x8, x8, #0x8
00000000001cde94	subs	x9, x9, #0x1
00000000001cde98	b.ne	0x1cde6c
00000000001cde9c	ldr	x0, [x19, #0x18]
00000000001cdea0	mov	x20, sp
00000000001cdea4	mov	x1, sp
00000000001cdea8	bl	__ZN14CDBioShapeBase9SetParamsERKNSt3__16vectorI8CDPParamNS0_9allocatorIS2_EEEE
00000000001cdeac	str	x20, [sp, #0x18]
00000000001cdeb0	add	x0, sp, #0x18
00000000001cdeb4	bl	__ZNSt3__16vectorI8CDPParamNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000001cdeb8	ldp	x29, x30, [sp, #0x40]
00000000001cdebc	ldp	x20, x19, [sp, #0x30]
00000000001cdec0	ldp	x22, x21, [sp, #0x20]
00000000001cdec4	add	sp, sp, #0x50
00000000001cdec8	ret
00000000001cdecc	mov	x19, x0
00000000001cded0	str	x20, [sp, #0x18]
00000000001cded4	add	x0, sp, #0x18
00000000001cded8	bl	__ZNSt3__16vectorI8CDPParamNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000001cdedc	b	0x1cdeec
00000000001cdee0	mov	x19, x0
00000000001cdee4	mov	x0, x21
00000000001cdee8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001cdeec	mov	x0, x19
00000000001cdef0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoMoveBioShapeBase::~UndoMoveBioShapeBase()`

- **符号原名**：`__ZN20UndoMoveBioShapeBaseD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
00000000001d6bc8	stp	x20, x19, [sp, #-0x20]!
00000000001d6bcc	stp	x29, x30, [sp, #0x10]
00000000001d6bd0	add	x29, sp, #0x10
00000000001d6bd4	mov	x19, x0
00000000001d6bd8	adrp	x8, 1206 ; 0x68c000
00000000001d6bdc	add	x8, x8, #0x940
00000000001d6be0	str	x8, [x0]
00000000001d6be4	ldr	x0, [x0, #0x20]
00000000001d6be8	cbz	x0, 0x1d6bf4
00000000001d6bec	str	x0, [x19, #0x28]
00000000001d6bf0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001d6bf4	mov	x0, x19
00000000001d6bf8	ldp	x29, x30, [sp, #0x10]
00000000001d6bfc	ldp	x20, x19, [sp], #0x20
00000000001d6c00	b	__ZN11UndoCommandD2Ev
```

### `UndoMoveBioShapeBase::~UndoMoveBioShapeBase()`

- **符号原名**：`__ZN20UndoMoveBioShapeBaseD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000001d5b70	stp	x29, x30, [sp, #-0x10]!
00000000001d5b74	mov	x29, sp
00000000001d5b78	bl	__ZN20UndoMoveBioShapeBaseD2Ev
00000000001d5b7c	ldp	x29, x30, [sp], #0x10
00000000001d5b80	b	0x5759a4 ; symbol stub for: __ZdlPv
```

