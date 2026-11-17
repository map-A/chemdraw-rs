# 类反汇编规范：`CDXDataSource`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXDataSource::GetUINT16()` | 22 | Medium |
| `CDXDataSource::GetString(unsigned long)` | 51 | Complex |
| `CDXDataSource::GetUINT32()` | 32 | Medium |
| `CDXDataSource::GetFLOAT64()` | 12 | Medium |
| `CDXDataSource::GetUINT(unsigned long)` | 43 | Complex |
| `CDXDataSource::GetINT(unsigned long)` | 44 | Complex |
| `CDXDataSource::IgnoreTag(unsigned short, CDXObject const*) const` | 2 | Trivial/Inline |
| `CDXDataSource::IgnoreObject(unsigned short, CDXObject const*) const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXDataSource::GetString(unsigned long)`

- **符号原名**：`__ZN13CDXDataSource9GetStringEm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：51 行

```asm
000000000064091c	stp	x24, x23, [sp, #-0x40]!
0000000000640920	stp	x22, x21, [sp, #0x10]
0000000000640924	stp	x20, x19, [sp, #0x20]
0000000000640928	stp	x29, x30, [sp, #0x30]
000000000064092c	add	x29, sp, #0x30
0000000000640930	mov	x21, x8
0000000000640934	cbz	x1, 0x640960
0000000000640938	mov	x22, x1
000000000064093c	mov	x23, x0
0000000000640940	ands	x20, x1, #0xffffffff
0000000000640944	b.eq	0x64096c
0000000000640948	mov	x0, x20
000000000064094c	bl	0x88928c ; symbol stub for: __Znam
0000000000640950	mov	x19, x0
0000000000640954	mov	x1, x20
0000000000640958	bl	0x889454 ; symbol stub for: _bzero
000000000064095c	b	0x640970
0000000000640960	stp	xzr, xzr, [x21]
0000000000640964	str	xzr, [x21, #0x10]
0000000000640968	b	0x6409b8
000000000064096c	mov	x19, #0x0
0000000000640970	ldr	x8, [x23]
0000000000640974	ldr	x8, [x8, #0x10]
0000000000640978	mov	x0, x23
000000000064097c	mov	x1, x19
0000000000640980	mov	x2, x22
0000000000640984	blr	x8
0000000000640988	mov	x0, x21
000000000064098c	mov	x1, x19
0000000000640990	mov	x2, x22
0000000000640994	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006EPKcm
0000000000640998	cbz	x20, 0x6409b8
000000000064099c	cbz	x19, 0x6409b8
00000000006409a0	mov	x0, x19
00000000006409a4	ldp	x29, x30, [sp, #0x30]
00000000006409a8	ldp	x20, x19, [sp, #0x20]
00000000006409ac	ldp	x22, x21, [sp, #0x10]
00000000006409b0	ldp	x24, x23, [sp], #0x40
00000000006409b4	b	0x889274 ; symbol stub for: __ZdaPv
00000000006409b8	ldp	x29, x30, [sp, #0x30]
00000000006409bc	ldp	x20, x19, [sp, #0x20]
00000000006409c0	ldp	x22, x21, [sp, #0x10]
00000000006409c4	ldp	x24, x23, [sp], #0x40
00000000006409c8	ret
00000000006409cc	mov	x21, x0
00000000006409d0	cbz	x20, 0x6409e0
00000000006409d4	cbz	x19, 0x6409e0
00000000006409d8	mov	x0, x19
00000000006409dc	bl	0x889274 ; symbol stub for: __ZdaPv
00000000006409e0	mov	x0, x21
00000000006409e4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXDataSource::GetINT(unsigned long)`

- **符号原名**：`__ZN13CDXDataSource6GetINTEm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
0000000000641064	sub	sp, sp, #0x30
0000000000641068	stp	x20, x19, [sp, #0x10]
000000000064106c	stp	x29, x30, [sp, #0x20]
0000000000641070	add	x29, sp, #0x20
0000000000641074	cmp	x1, #0x4
0000000000641078	b.eq	0x6410a8
000000000064107c	cmp	x1, #0x2
0000000000641080	b.eq	0x6410b8
0000000000641084	cmp	x1, #0x1
0000000000641088	b.ne	0x6410d0
000000000064108c	ldr	x8, [x0]
0000000000641090	ldr	x8, [x8, #0x10]
0000000000641094	add	x1, sp, #0xf
0000000000641098	mov	w2, #0x1
000000000064109c	blr	x8
00000000006410a0	ldrsb	w0, [sp, #0xf]
00000000006410a4	b	0x6410c0
00000000006410a8	ldp	x29, x30, [sp, #0x20]
00000000006410ac	ldp	x20, x19, [sp, #0x10]
00000000006410b0	add	sp, sp, #0x30
00000000006410b4	b	__ZN13CDXDataSource9GetUINT32Ev
00000000006410b8	bl	__ZN13CDXDataSource9GetUINT16Ev
00000000006410bc	sxth	w0, w0
00000000006410c0	ldp	x29, x30, [sp, #0x20]
00000000006410c4	ldp	x20, x19, [sp, #0x10]
00000000006410c8	add	sp, sp, #0x30
00000000006410cc	ret
00000000006410d0	mov	w0, #0x10
00000000006410d4	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000006410d8	mov	x19, x0
00000000006410dc	adrp	x1, 760 ; 0x939000
00000000006410e0	add	x1, x1, #0x9f3 ; literal pool for: "Invalid integer size"
00000000006410e4	bl	__ZNSt16invalid_argumentC1B8ue170006EPKc
00000000006410e8	adrp	x1, 867 ; 0x9a4000
00000000006410ec	ldr	x1, [x1, #0x9d0] ; literal pool symbol address: __ZTISt16invalid_argument
00000000006410f0	adrp	x2, 867 ; 0x9a4000
00000000006410f4	ldr	x2, [x2, #0x478] ; literal pool symbol address: __ZNSt16invalid_argumentD1Ev
00000000006410f8	mov	x0, x19
00000000006410fc	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000641100	mov	x20, x0
0000000000641104	mov	x0, x19
0000000000641108	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000064110c	mov	x0, x20
0000000000641110	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXDataSource::GetUINT(unsigned long)`

- **符号原名**：`__ZN13CDXDataSource7GetUINTEm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：43 行

```asm
0000000000640fb8	sub	sp, sp, #0x30
0000000000640fbc	stp	x20, x19, [sp, #0x10]
0000000000640fc0	stp	x29, x30, [sp, #0x20]
0000000000640fc4	add	x29, sp, #0x20
0000000000640fc8	mov	x20, x1
0000000000640fcc	mov	x19, x0
0000000000640fd0	cmp	x20, #0x1
0000000000640fd4	b.eq	0x641018
0000000000640fd8	cmp	x20, #0x2
0000000000640fdc	b.eq	0x641038
0000000000640fe0	cmp	x20, #0x4
0000000000640fe4	b.eq	0x641050
0000000000640fe8	cmp	x20, #0x5
0000000000640fec	b.lo	0x64100c
0000000000640ff0	mov	x0, x19
0000000000640ff4	bl	__ZN13CDXDataSource9GetUINT32Ev
0000000000640ff8	sub	x20, x20, #0x4
0000000000640ffc	cmp	x20, #0x4
0000000000641000	b.hi	0x640ff0
0000000000641004	cbnz	x20, 0x640fd0
0000000000641008	b	0x641040
000000000064100c	mov	w0, #0x0
0000000000641010	cbnz	x20, 0x640fd0
0000000000641014	b	0x641040
0000000000641018	ldr	x8, [x19]
000000000064101c	ldr	x8, [x8, #0x10]
0000000000641020	add	x1, sp, #0xf
0000000000641024	mov	x0, x19
0000000000641028	mov	w2, #0x1
000000000064102c	blr	x8
0000000000641030	ldrb	w0, [sp, #0xf]
0000000000641034	b	0x641040
0000000000641038	mov	x0, x19
000000000064103c	bl	__ZN13CDXDataSource9GetUINT16Ev
0000000000641040	ldp	x29, x30, [sp, #0x20]
0000000000641044	ldp	x20, x19, [sp, #0x10]
0000000000641048	add	sp, sp, #0x30
000000000064104c	ret
0000000000641050	mov	x0, x19
0000000000641054	ldp	x29, x30, [sp, #0x20]
0000000000641058	ldp	x20, x19, [sp, #0x10]
000000000064105c	add	sp, sp, #0x30
0000000000641060	b	__ZN13CDXDataSource9GetUINT32Ev
```

### `CDXDataSource::GetUINT32()`

- **符号原名**：`__ZN13CDXDataSource9GetUINT32Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
0000000000640f08	sub	sp, sp, #0x30
0000000000640f0c	stp	x20, x19, [sp, #0x10]
0000000000640f10	stp	x29, x30, [sp, #0x20]
0000000000640f14	add	x29, sp, #0x20
0000000000640f18	mov	x19, x0
0000000000640f1c	ldr	x8, [x0]
0000000000640f20	ldr	x8, [x8, #0x10]
0000000000640f24	add	x1, sp, #0xc
0000000000640f28	mov	w2, #0x4
0000000000640f2c	blr	x8
0000000000640f30	ldrb	w8, [x19, #0x8]
0000000000640f34	cbz	w8, 0x640f58
0000000000640f38	ldrb	w8, [sp, #0xc]
0000000000640f3c	lsl	w8, w8, #24
0000000000640f40	ldrb	w9, [sp, #0xd]
0000000000640f44	bfi	w8, w9, #16, #8
0000000000640f48	ldrb	w9, [sp, #0xe]
0000000000640f4c	bfi	w8, w9, #8, #8
0000000000640f50	ldrb	w9, [sp, #0xf]
0000000000640f54	b	0x640f74
0000000000640f58	ldrb	w8, [sp, #0xf]
0000000000640f5c	lsl	w8, w8, #24
0000000000640f60	ldrb	w9, [sp, #0xe]
0000000000640f64	bfi	w8, w9, #16, #8
0000000000640f68	ldrb	w9, [sp, #0xd]
0000000000640f6c	bfi	w8, w9, #8, #8
0000000000640f70	ldrb	w9, [sp, #0xc]
0000000000640f74	orr	w0, w8, w9
0000000000640f78	ldp	x29, x30, [sp, #0x20]
0000000000640f7c	ldp	x20, x19, [sp, #0x10]
0000000000640f80	add	sp, sp, #0x30
0000000000640f84	ret
```

### `CDXDataSource::GetUINT16()`

- **符号原名**：`__ZN13CDXDataSource9GetUINT16Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
0000000000640598	sub	sp, sp, #0x30
000000000064059c	stp	x20, x19, [sp, #0x10]
00000000006405a0	stp	x29, x30, [sp, #0x20]
00000000006405a4	add	x29, sp, #0x20
00000000006405a8	mov	x19, x0
00000000006405ac	ldr	x8, [x0]
00000000006405b0	ldr	x8, [x8, #0x10]
00000000006405b4	add	x1, sp, #0xe
00000000006405b8	mov	w2, #0x2
00000000006405bc	blr	x8
00000000006405c0	ldrb	w8, [x19, #0x8]
00000000006405c4	ldrb	w9, [sp, #0xf]
00000000006405c8	ldrb	w10, [sp, #0xe]
00000000006405cc	cmp	w8, #0x0
00000000006405d0	csel	w8, w10, w9, eq
00000000006405d4	csel	w9, w9, w10, eq
00000000006405d8	bfi	w8, w9, #8, #24
00000000006405dc	and	w0, w8, #0xffff
00000000006405e0	ldp	x29, x30, [sp, #0x20]
00000000006405e4	ldp	x20, x19, [sp, #0x10]
00000000006405e8	add	sp, sp, #0x30
00000000006405ec	ret
```

### `CDXDataSource::GetFLOAT64()`

- **符号原名**：`__ZN13CDXDataSource10GetFLOAT64Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
0000000000640f88	sub	sp, sp, #0x20
0000000000640f8c	stp	x29, x30, [sp, #0x10]
0000000000640f90	add	x29, sp, #0x10
0000000000640f94	ldr	x8, [x0]
0000000000640f98	ldr	x8, [x8, #0x10]
0000000000640f9c	add	x1, sp, #0x8
0000000000640fa0	mov	w2, #0x8
0000000000640fa4	blr	x8
0000000000640fa8	ldr	d0, [sp, #0x8]
0000000000640fac	ldp	x29, x30, [sp, #0x10]
0000000000640fb0	add	sp, sp, #0x20
0000000000640fb4	ret
```

