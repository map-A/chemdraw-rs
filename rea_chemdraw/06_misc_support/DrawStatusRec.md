# 类反汇编规范：`DrawStatusRec`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `DrawStatusRec::Tick(CDObject*)` | 2 | Trivial/Inline |
| `DrawStatusRec::DoDrawTask(AbortArg)` | 1 | Trivial/Inline |
| `DrawStatusRec::DrawStatusRec(CdSelection const*, cs::RectTemplate<double> const&, CdScrapDataList const&, CwPictMac*, Page*)` | 63 | Complex |
| `DrawStatusRec::~DrawStatusRec()` | 12 | Medium |
| `DrawStatusRec::~DrawStatusRec()` | 1 | Trivial/Inline |
| `DrawStatusRec::~DrawStatusRec()` | 1 | Trivial/Inline |
| `DrawStatusRec::IsDrawTaskRunning()` | 10 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `DrawStatusRec::DrawStatusRec(CdSelection const*, cs::RectTemplate<double> const&, CdScrapDataList const&, CwPictMac*, Page*)`

- **符号原名**：`__ZN13DrawStatusRecC2EPK11CdSelectionRKN2cs12RectTemplateIdEERK15CdScrapDataListP9CwPictMacP4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：63 行

```asm
0000000000302c0c	stp	x24, x23, [sp, #-0x40]!
0000000000302c10	stp	x22, x21, [sp, #0x10]
0000000000302c14	stp	x20, x19, [sp, #0x20]
0000000000302c18	stp	x29, x30, [sp, #0x30]
0000000000302c1c	add	x29, sp, #0x30
0000000000302c20	mov	x21, x5
0000000000302c24	mov	x22, x4
0000000000302c28	mov	x23, x3
0000000000302c2c	mov	x20, x1
0000000000302c30	mov	x19, x0
0000000000302c34	adrp	x8, 922 ; 0x69c000
0000000000302c38	add	x8, x8, #0x360
0000000000302c3c	str	x8, [x0]
0000000000302c40	mov	w8, #0x1
0000000000302c44	str	w8, [x0, #0x8]
0000000000302c48	strb	w8, [x0, #0xc]
0000000000302c4c	str	xzr, [x0, #0x10]
0000000000302c50	strb	wzr, [x0, #0x18]
0000000000302c54	ldr	q0, [x2]
0000000000302c58	str	q0, [x0, #0x20]
0000000000302c5c	ldr	q0, [x2, #0x10]
0000000000302c60	str	q0, [x0, #0x30]
0000000000302c64	strh	wzr, [x0, #0x40]
0000000000302c68	strb	wzr, [x0, #0x42]
0000000000302c6c	mov	x0, x5
0000000000302c70	bl	__ZNK4Page7GetPortEv
0000000000302c74	stp	x0, x21, [x19, #0x48]
0000000000302c78	add	x21, x19, #0x58
0000000000302c7c	mov	x0, x21
0000000000302c80	mov	x1, x23
0000000000302c84	bl	__ZN15CdScrapDataListC1ERKS_
0000000000302c88	stp	x22, x20, [x19, #0x80]
0000000000302c8c	mov	x0, x20
0000000000302c90	bl	__ZNK11CdSelection27RefreshCachedOrderedObjectsEv
0000000000302c94	ldr	x8, [x20, #0x60]
0000000000302c98	ldr	x22, [x8]
0000000000302c9c	mov	x0, x20
0000000000302ca0	bl	__ZNK11CdSelection27RefreshCachedOrderedObjectsEv
0000000000302ca4	ldr	x8, [x20, #0x60]
0000000000302ca8	add	x8, x8, #0x8
0000000000302cac	cmp	x22, x8
0000000000302cb0	b.eq	0x302ccc
0000000000302cb4	mov	x0, x20
0000000000302cb8	bl	__ZNK11CdSelection27RefreshCachedOrderedObjectsEv
0000000000302cbc	ldr	x8, [x20, #0x60]
0000000000302cc0	ldr	x8, [x8]
0000000000302cc4	ldr	x8, [x8, #0x20]
0000000000302cc8	b	0x302cd0
0000000000302ccc	mov	x8, #0x0
0000000000302cd0	str	x8, [x19, #0x90]
0000000000302cd4	mov	x0, x19
0000000000302cd8	ldp	x29, x30, [sp, #0x30]
0000000000302cdc	ldp	x20, x19, [sp, #0x20]
0000000000302ce0	ldp	x22, x21, [sp, #0x10]
0000000000302ce4	ldp	x24, x23, [sp], #0x40
0000000000302ce8	ret
0000000000302cec	b	0x302cf4
0000000000302cf0	b	0x302cf4
0000000000302cf4	mov	x19, x0
0000000000302cf8	mov	x0, x21
0000000000302cfc	bl	__ZN15CdScrapDataListD2Ev
0000000000302d00	mov	x0, x19
0000000000302d04	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DrawStatusRec::~DrawStatusRec()`

- **符号原名**：`__ZN13DrawStatusRecD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
0000000000302d08	stp	x20, x19, [sp, #-0x20]!
0000000000302d0c	stp	x29, x30, [sp, #0x10]
0000000000302d10	add	x29, sp, #0x10
0000000000302d14	mov	x19, x0
0000000000302d18	adrp	x8, 922 ; 0x69c000
0000000000302d1c	add	x8, x8, #0x360
0000000000302d20	str	x8, [x0], #0x58
0000000000302d24	bl	__ZN15CdScrapDataListD2Ev
0000000000302d28	mov	x0, x19
0000000000302d2c	ldp	x29, x30, [sp, #0x10]
0000000000302d30	ldp	x20, x19, [sp], #0x20
0000000000302d34	ret
```

### `DrawStatusRec::IsDrawTaskRunning()`

- **符号原名**：`__ZN13DrawStatusRec17IsDrawTaskRunningEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
0000000000302d40	adrp	x8, 1034 ; 0x70c000
0000000000302d44	add	x8, x8, #0x828
0000000000302d48	ldr	x8, [x8]
0000000000302d4c	cbz	x8, 0x302d60
0000000000302d50	ldrb	w8, [x8, #0x42]
0000000000302d54	cmp	w8, #0x0
0000000000302d58	cset	w0, eq
0000000000302d5c	ret
0000000000302d60	mov	w0, #0x0
0000000000302d64	ret
```

