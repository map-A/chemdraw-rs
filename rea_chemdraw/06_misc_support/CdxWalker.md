# 类反汇编规范：`CdxWalker`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CdxWalker::~CdxWalker()` | 16 | Medium |
| `CdxWalker::~CdxWalker()` | 16 | Medium |
| `CdxWalker::Next(CDXObject const*&)` | 28 | Medium |
| `CdxWalker::Build(CDXObject const*)` | 81 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CdxWalker::Build(CDXObject const*)`

- **符号原名**：`__ZN9CdxWalker5BuildEPK9CDXObject`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：81 行

```asm
0000000000692f70	stp	x22, x21, [sp, #-0x30]!
0000000000692f74	stp	x20, x19, [sp, #0x10]
0000000000692f78	stp	x29, x30, [sp, #0x20]
0000000000692f7c	add	x29, sp, #0x20
0000000000692f80	mov	x20, x1
0000000000692f84	mov	x19, x0
0000000000692f88	ldr	x9, [x0, #0x20]!
0000000000692f8c	ldur	x8, [x0, #-0x8]
0000000000692f90	cmp	x8, x9
0000000000692f94	b.eq	0x692fa4
0000000000692f98	str	x20, [x8], #0x8
0000000000692f9c	str	x8, [x19, #0x18]
0000000000692fa0	b	0x69302c
0000000000692fa4	sub	x21, x0, #0x10
0000000000692fa8	ldr	x9, [x21]
0000000000692fac	sub	x8, x8, x9
0000000000692fb0	asr	x22, x8, #3
0000000000692fb4	add	x9, x22, #0x1
0000000000692fb8	lsr	x10, x9, #61
0000000000692fbc	cbnz	x10, 0x6930ac
0000000000692fc0	asr	x10, x8, #2
0000000000692fc4	cmp	x10, x9
0000000000692fc8	csel	x9, x10, x9, hi
0000000000692fcc	mov	x10, #0x7ffffffffffffff8
0000000000692fd0	mov	x11, #0x1fffffffffffffff
0000000000692fd4	cmp	x8, x10
0000000000692fd8	csel	x1, x9, x11, lo
0000000000692fdc	cbz	x1, 0x692fe8
0000000000692fe0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPK9CDXObjectEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
0000000000692fe4	b	0x692fec
0000000000692fe8	mov	x0, #0x0
0000000000692fec	add	x9, x0, x22, lsl #3
0000000000692ff0	add	x8, x0, x1, lsl #3
0000000000692ff4	mov	x10, x9
0000000000692ff8	str	x20, [x10], #0x8
0000000000692ffc	ldp	x11, x0, [x19, #0x10]
0000000000693000	cmp	x0, x11
0000000000693004	b.eq	0x69301c
0000000000693008	ldr	x12, [x0, #-0x8]!
000000000069300c	str	x12, [x9, #-0x8]!
0000000000693010	cmp	x0, x11
0000000000693014	b.ne	0x693008
0000000000693018	ldr	x0, [x21]
000000000069301c	stp	x9, x10, [x19, #0x10]
0000000000693020	str	x8, [x19, #0x20]
0000000000693024	cbz	x0, 0x69302c
0000000000693028	bl	0x889280 ; symbol stub for: __ZdlPv
000000000069302c	ldr	x8, [x20, #0x10]
0000000000693030	add	x9, x8, #0x10
0000000000693034	adrp	x10, 866 ; 0x9f5000
0000000000693038	add	x10, x10, #0xe38
000000000069303c	cmp	x8, #0x0
0000000000693040	csel	x8, x10, x8, eq
0000000000693044	ldr	x21, [x8, #0x8]
0000000000693048	add	x8, x10, #0x10
000000000069304c	csel	x20, x8, x9, eq
0000000000693050	cmp	x21, x20
0000000000693054	b.eq	0x69309c
0000000000693058	ldr	x1, [x21, #0x28]
000000000069305c	mov	x0, x19
0000000000693060	bl	__ZN9CdxWalker5BuildEPK9CDXObject
0000000000693064	ldr	x9, [x21, #0x8]
0000000000693068	cbz	x9, 0x69307c
000000000069306c	mov	x8, x9
0000000000693070	ldr	x9, [x9]
0000000000693074	cbnz	x9, 0x69306c
0000000000693078	b	0x693090
000000000069307c	ldr	x8, [x21, #0x10]
0000000000693080	ldr	x9, [x8]
0000000000693084	cmp	x9, x21
0000000000693088	mov	x21, x8
000000000069308c	b.ne	0x69307c
0000000000693090	mov	x21, x8
0000000000693094	cmp	x8, x20
0000000000693098	b.ne	0x693058
000000000069309c	ldp	x29, x30, [sp, #0x20]
00000000006930a0	ldp	x20, x19, [sp, #0x10]
00000000006930a4	ldp	x22, x21, [sp], #0x30
00000000006930a8	ret
00000000006930ac	mov	x0, x21
00000000006930b0	bl	__ZNKSt3__16vectorIPK9CDXObjectNS_9allocatorIS3_EEE20__throw_length_errorB8ue170006Ev
```

### `CdxWalker::Next(CDXObject const*&)`

- **符号原名**：`__ZN9CdxWalker4NextERPK9CDXObject`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
0000000000692f00	stp	x20, x19, [sp, #-0x20]!
0000000000692f04	stp	x29, x30, [sp, #0x10]
0000000000692f08	add	x29, sp, #0x10
0000000000692f0c	mov	x19, x1
0000000000692f10	mov	x20, x0
0000000000692f14	ldr	w10, [x0, #0x28]
0000000000692f18	cbnz	w10, 0x692f2c
0000000000692f1c	ldr	x1, [x20, #0x8]
0000000000692f20	mov	x0, x20
0000000000692f24	bl	__ZN9CdxWalker5BuildEPK9CDXObject
0000000000692f28	ldr	w10, [x20, #0x28]
0000000000692f2c	sxtw	x8, w10
0000000000692f30	ldp	x11, x9, [x20, #0x10]
0000000000692f34	sub	x9, x9, x11
0000000000692f38	asr	x9, x9, #3
0000000000692f3c	cmp	x9, w10, sxtw
0000000000692f40	b.ls	0x692f58
0000000000692f44	add	w10, w8, #0x1
0000000000692f48	str	w10, [x20, #0x28]
0000000000692f4c	ldr	x10, [x11, x8, lsl #3]
0000000000692f50	str	x10, [x19]
0000000000692f54	b	0x692f5c
0000000000692f58	str	wzr, [x20, #0x28]
0000000000692f5c	cmp	x9, x8
0000000000692f60	cset	w0, hi
0000000000692f64	ldp	x29, x30, [sp, #0x10]
0000000000692f68	ldp	x20, x19, [sp], #0x20
0000000000692f6c	ret
```

### `CdxWalker::~CdxWalker()`

- **符号原名**：`__ZN9CdxWalkerD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
000000000017c3b8	stp	x20, x19, [sp, #-0x20]!
000000000017c3bc	stp	x29, x30, [sp, #0x10]
000000000017c3c0	add	x29, sp, #0x10
000000000017c3c4	mov	x19, x0
000000000017c3c8	adrp	x8, 2118 ; 0x9c2000
000000000017c3cc	add	x8, x8, #0x450
000000000017c3d0	add	x8, x8, #0x10
000000000017c3d4	str	x8, [x0]
000000000017c3d8	ldr	x0, [x0, #0x10]
000000000017c3dc	cbz	x0, 0x17c3e8
000000000017c3e0	str	x0, [x19, #0x18]
000000000017c3e4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000017c3e8	mov	x0, x19
000000000017c3ec	ldp	x29, x30, [sp, #0x10]
000000000017c3f0	ldp	x20, x19, [sp], #0x20
000000000017c3f4	ret
```

### `CdxWalker::~CdxWalker()`

- **符号原名**：`__ZN9CdxWalkerD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
000000000018bebc	stp	x20, x19, [sp, #-0x20]!
000000000018bec0	stp	x29, x30, [sp, #0x10]
000000000018bec4	add	x29, sp, #0x10
000000000018bec8	mov	x19, x0
000000000018becc	adrp	x8, 2103 ; 0x9c2000
000000000018bed0	add	x8, x8, #0x450
000000000018bed4	add	x8, x8, #0x10
000000000018bed8	str	x8, [x0]
000000000018bedc	ldr	x0, [x0, #0x10]
000000000018bee0	cbz	x0, 0x18beec
000000000018bee4	str	x0, [x19, #0x18]
000000000018bee8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000018beec	mov	x0, x19
000000000018bef0	ldp	x29, x30, [sp, #0x10]
000000000018bef4	ldp	x20, x19, [sp], #0x20
000000000018bef8	b	0x889280 ; symbol stub for: __ZdlPv
```

