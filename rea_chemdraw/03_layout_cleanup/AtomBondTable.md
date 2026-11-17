# 类反汇编规范：`AtomBondTable`

- **所属子系统**：`03_layout_cleanup`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `AtomBondTable::~AtomBondTable()` | 17 | Medium |
| `AtomBondTable::NumConnections() const` | 15 | Medium |
| `AtomBondTable::RemoveAttachment()` | 64 | Complex |
| `AtomBondTable::operator=(AtomBondTable const&)` | 30 | Medium |
| `AtomBondTable::AtomBondTable(AtomBondTable const&)` | 39 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `AtomBondTable::RemoveAttachment()`

- **符号原名**：`__ZN13AtomBondTable16RemoveAttachmentEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：64 行

```asm
00000000000e8c70	stp	x26, x25, [sp, #-0x50]!
00000000000e8c74	stp	x24, x23, [sp, #0x10]
00000000000e8c78	stp	x22, x21, [sp, #0x20]
00000000000e8c7c	stp	x20, x19, [sp, #0x30]
00000000000e8c80	stp	x29, x30, [sp, #0x40]
00000000000e8c84	add	x29, sp, #0x40
00000000000e8c88	mov	x19, x0
00000000000e8c8c	mov	x9, #0x0
00000000000e8c90	ldp	x10, x8, [x0, #0x18]
00000000000e8c94	add	x11, x8, x9
00000000000e8c98	cmp	x11, x10
00000000000e8c9c	b.eq	0xe8d58
00000000000e8ca0	ldursh	w11, [x11, #-0x6]
00000000000e8ca4	sub	x9, x9, #0x6
00000000000e8ca8	tbz	w11, #0x1f, 0xe8c94
00000000000e8cac	add	x20, x8, x9
00000000000e8cb0	ldrsh	w11, [x20, #0x2]
00000000000e8cb4	tbnz	w11, #0x1f, 0xe8d58
00000000000e8cb8	and	x22, x11, #0xffff
00000000000e8cbc	ldr	x23, [x19]
00000000000e8cc0	sub	x10, x8, x10
00000000000e8cc4	add	x9, x10, x9
00000000000e8cc8	lsr	x24, x9, #1
00000000000e8ccc	mov	w25, #0xaaab
00000000000e8cd0	movk	w25, #0xaaaa, lsl #16
00000000000e8cd4	add	x1, x20, #0x6
00000000000e8cd8	subs	x21, x8, x1
00000000000e8cdc	b.eq	0xe8cec
00000000000e8ce0	mov	x0, x20
00000000000e8ce4	mov	x2, x21
00000000000e8ce8	bl	0x575e9c ; symbol stub for: _memmove
00000000000e8cec	mov	x8, #0x0
00000000000e8cf0	mul	w9, w24, w25
00000000000e8cf4	add	x10, x20, x21
00000000000e8cf8	str	x10, [x19, #0x20]
00000000000e8cfc	mov	w10, #0xd0
00000000000e8d00	smaddl	x21, w22, w10, x23
00000000000e8d04	ldr	x10, [x21, #0x40]!
00000000000e8d08	ldrh	w11, [x21, #0x12]
00000000000e8d0c	add	w11, w11, #0x1
00000000000e8d10	strh	w11, [x21, #0x12]
00000000000e8d14	ldur	x11, [x21, #-0x8]
00000000000e8d18	add	x12, x10, x8
00000000000e8d1c	cmp	x12, x11
00000000000e8d20	b.eq	0xe8d58
00000000000e8d24	ldur	w12, [x12, #-0x4]
00000000000e8d28	sub	x8, x8, #0x4
00000000000e8d2c	cmp	w12, w9
00000000000e8d30	b.ne	0xe8d18
00000000000e8d34	add	x19, x10, x8
00000000000e8d38	add	x1, x19, #0x4
00000000000e8d3c	subs	x20, x10, x1
00000000000e8d40	b.eq	0xe8d50
00000000000e8d44	mov	x0, x19
00000000000e8d48	mov	x2, x20
00000000000e8d4c	bl	0x575e9c ; symbol stub for: _memmove
00000000000e8d50	add	x8, x19, x20
00000000000e8d54	str	x8, [x21]
00000000000e8d58	ldp	x29, x30, [sp, #0x40]
00000000000e8d5c	ldp	x20, x19, [sp, #0x30]
00000000000e8d60	ldp	x22, x21, [sp, #0x20]
00000000000e8d64	ldp	x24, x23, [sp, #0x10]
00000000000e8d68	ldp	x26, x25, [sp], #0x50
00000000000e8d6c	ret
```

### `AtomBondTable::AtomBondTable(AtomBondTable const&)`

- **符号原名**：`__ZN13AtomBondTableC1ERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：39 行

```asm
000000000030b494	sub	sp, sp, #0x30
000000000030b498	stp	x20, x19, [sp, #0x10]
000000000030b49c	stp	x29, x30, [sp, #0x20]
000000000030b4a0	add	x29, sp, #0x20
000000000030b4a4	mov	x20, x1
000000000030b4a8	mov	x19, x0
000000000030b4ac	stp	xzr, xzr, [x0, #0x8]
000000000030b4b0	str	xzr, [x0]
000000000030b4b4	ldr	x1, [x1]
000000000030b4b8	ldr	x2, [x20, #0x8]
000000000030b4bc	sub	x8, x2, x1
000000000030b4c0	asr	x8, x8, #4
000000000030b4c4	mov	x9, #0x4ec5
000000000030b4c8	movk	x9, #0xc4ec, lsl #16
000000000030b4cc	movk	x9, #0xec4e, lsl #32
000000000030b4d0	movk	x9, #0x4ec4, lsl #48
000000000030b4d4	mul	x3, x8, x9
000000000030b4d8	bl	__ZNSt3__16vectorI12AtomTabEntryNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
000000000030b4dc	mov	x0, x19
000000000030b4e0	str	xzr, [x0, #0x18]!
000000000030b4e4	stp	xzr, xzr, [x0, #0x8]
000000000030b4e8	ldp	x1, x2, [x20, #0x18]
000000000030b4ec	sub	x8, x2, x1
000000000030b4f0	asr	x8, x8, #1
000000000030b4f4	mov	x9, #-0x5555555555555556
000000000030b4f8	movk	x9, #0xaaab
000000000030b4fc	mul	x3, x8, x9
000000000030b500	bl	__ZNSt3__16vectorI12BondTabEntryNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
000000000030b504	mov	x0, x19
000000000030b508	ldp	x29, x30, [sp, #0x20]
000000000030b50c	ldp	x20, x19, [sp, #0x10]
000000000030b510	add	sp, sp, #0x30
000000000030b514	ret
000000000030b518	mov	x20, x0
000000000030b51c	str	x19, [sp, #0x8]
000000000030b520	add	x0, sp, #0x8
000000000030b524	bl	__ZNSt3__16vectorI12AtomTabEntryNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000030b528	mov	x0, x20
000000000030b52c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `AtomBondTable::operator=(AtomBondTable const&)`

- **符号原名**：`__ZN13AtomBondTableaSERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
0000000000305c68	stp	x20, x19, [sp, #-0x20]!
0000000000305c6c	stp	x29, x30, [sp, #0x10]
0000000000305c70	add	x29, sp, #0x10
0000000000305c74	mov	x19, x0
0000000000305c78	cmp	x0, x1
0000000000305c7c	b.eq	0x305cd0
0000000000305c80	mov	x20, x1
0000000000305c84	ldr	x1, [x1]
0000000000305c88	ldr	x2, [x20, #0x8]
0000000000305c8c	sub	x8, x2, x1
0000000000305c90	asr	x8, x8, #4
0000000000305c94	mov	x9, #0x4ec5
0000000000305c98	movk	x9, #0xc4ec, lsl #16
0000000000305c9c	movk	x9, #0xec4e, lsl #32
0000000000305ca0	movk	x9, #0x4ec4, lsl #48
0000000000305ca4	mul	x3, x8, x9
0000000000305ca8	mov	x0, x19
0000000000305cac	bl	__ZNSt3__16vectorI12AtomTabEntryNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
0000000000305cb0	add	x0, x19, #0x18
0000000000305cb4	ldp	x1, x2, [x20, #0x18]
0000000000305cb8	sub	x8, x2, x1
0000000000305cbc	asr	x8, x8, #1
0000000000305cc0	mov	x9, #-0x5555555555555556
0000000000305cc4	movk	x9, #0xaaab
0000000000305cc8	mul	x3, x8, x9
0000000000305ccc	bl	__ZNSt3__16vectorI12BondTabEntryNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
0000000000305cd0	mov	x0, x19
0000000000305cd4	ldp	x29, x30, [sp, #0x10]
0000000000305cd8	ldp	x20, x19, [sp], #0x20
0000000000305cdc	ret
```

### `AtomBondTable::~AtomBondTable()`

- **符号原名**：`__ZN13AtomBondTableD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
0000000000081000	sub	sp, sp, #0x30
0000000000081004	stp	x20, x19, [sp, #0x10]
0000000000081008	stp	x29, x30, [sp, #0x20]
000000000008100c	add	x29, sp, #0x20
0000000000081010	mov	x19, x0
0000000000081014	ldr	x0, [x0, #0x18]
0000000000081018	cbz	x0, 0x81024
000000000008101c	str	x0, [x19, #0x20]
0000000000081020	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000081024	str	x19, [sp, #0x8]
0000000000081028	add	x0, sp, #0x8
000000000008102c	bl	__ZNSt3__16vectorI12AtomTabEntryNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000081030	mov	x0, x19
0000000000081034	ldp	x29, x30, [sp, #0x20]
0000000000081038	ldp	x20, x19, [sp, #0x10]
000000000008103c	add	sp, sp, #0x30
0000000000081040	ret
```

### `AtomBondTable::NumConnections() const`

- **符号原名**：`__ZNK13AtomBondTable14NumConnectionsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
00000000000e8c34	ldp	x8, x9, [x0, #0x18]
00000000000e8c38	cmp	x8, x9
00000000000e8c3c	b.eq	0xe8c68
00000000000e8c40	mov	w0, #0x0
00000000000e8c44	ldrsh	w10, [x8]
00000000000e8c48	tbnz	w10, #0x1f, 0xe8c54
00000000000e8c4c	ldrsh	w10, [x8, #0x2]
00000000000e8c50	tbz	w10, #0x1f, 0xe8c58
00000000000e8c54	add	w0, w0, #0x1
00000000000e8c58	add	x8, x8, #0x6
00000000000e8c5c	cmp	x8, x9
00000000000e8c60	b.ne	0xe8c44
00000000000e8c64	ret
00000000000e8c68	mov	w0, #0x0
00000000000e8c6c	ret
```

