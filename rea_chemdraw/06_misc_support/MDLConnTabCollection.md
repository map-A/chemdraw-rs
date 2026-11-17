# 类反汇编规范：`MDLConnTabCollection`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLConnTabCollection::~MDLConnTabCollection()` | 30 | Medium |
| `MDLConnTabCollection::MDLConnTabCollection(MDLConnTabCollection&&)` | 91 | Complex |
| `MDLConnTabCollection::MDLConnTabCollection(MDLConnTabCollection const&)` | 80 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLConnTabCollection::MDLConnTabCollection(MDLConnTabCollection&&)`

- **符号原名**：`__ZN20MDLConnTabCollectionC2EOS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：91 行

```asm
000000000018c978	ldr	q0, [x1]
000000000018c97c	ldr	x8, [x1, #0x10]
000000000018c980	str	x8, [x0, #0x10]
000000000018c984	str	q0, [x0]
000000000018c988	stp	xzr, xzr, [x1, #0x8]
000000000018c98c	str	xzr, [x1]
000000000018c990	ldr	x8, [x1, #0x18]
000000000018c994	str	x8, [x0, #0x18]
000000000018c998	mov	x8, x1
000000000018c99c	ldr	x10, [x8, #0x20]!
000000000018c9a0	mov	x9, x0
000000000018c9a4	str	x10, [x9, #0x20]!
000000000018c9a8	ldr	x11, [x8, #0x8]
000000000018c9ac	str	x11, [x9, #0x8]
000000000018c9b0	cbz	x11, 0x18c9c4
000000000018c9b4	str	x9, [x10, #0x10]
000000000018c9b8	str	x8, [x1, #0x18]
000000000018c9bc	stp	xzr, xzr, [x8]
000000000018c9c0	b	0x18c9c8
000000000018c9c4	str	x9, [x0, #0x18]
000000000018c9c8	ldr	x8, [x1, #0x30]
000000000018c9cc	str	x8, [x0, #0x30]
000000000018c9d0	mov	x8, x1
000000000018c9d4	ldr	x10, [x8, #0x38]!
000000000018c9d8	mov	x9, x0
000000000018c9dc	str	x10, [x9, #0x38]!
000000000018c9e0	ldr	x11, [x8, #0x8]
000000000018c9e4	str	x11, [x9, #0x8]
000000000018c9e8	cbz	x11, 0x18c9fc
000000000018c9ec	str	x9, [x10, #0x10]
000000000018c9f0	str	x8, [x1, #0x30]
000000000018c9f4	stp	xzr, xzr, [x8]
000000000018c9f8	b	0x18ca00
000000000018c9fc	str	x9, [x0, #0x30]
000000000018ca00	ldr	x8, [x1, #0x48]
000000000018ca04	str	x8, [x0, #0x48]
000000000018ca08	mov	x8, x1
000000000018ca0c	ldr	x10, [x8, #0x50]!
000000000018ca10	mov	x9, x0
000000000018ca14	str	x10, [x9, #0x50]!
000000000018ca18	ldr	x11, [x8, #0x8]
000000000018ca1c	str	x11, [x9, #0x8]
000000000018ca20	cbz	x11, 0x18ca34
000000000018ca24	str	x9, [x10, #0x10]
000000000018ca28	str	x8, [x1, #0x48]
000000000018ca2c	stp	xzr, xzr, [x8]
000000000018ca30	b	0x18ca38
000000000018ca34	str	x9, [x0, #0x48]
000000000018ca38	ldr	x8, [x1, #0x60]
000000000018ca3c	str	x8, [x0, #0x60]
000000000018ca40	mov	x8, x1
000000000018ca44	ldr	x10, [x8, #0x68]!
000000000018ca48	mov	x9, x0
000000000018ca4c	str	x10, [x9, #0x68]!
000000000018ca50	ldr	x11, [x8, #0x8]
000000000018ca54	str	x11, [x9, #0x8]
000000000018ca58	cbz	x11, 0x18ca6c
000000000018ca5c	str	x9, [x10, #0x10]
000000000018ca60	str	x8, [x1, #0x60]
000000000018ca64	stp	xzr, xzr, [x8]
000000000018ca68	b	0x18ca70
000000000018ca6c	str	x9, [x0, #0x60]
000000000018ca70	ldr	x8, [x1, #0x78]
000000000018ca74	str	x8, [x0, #0x78]
000000000018ca78	mov	x8, x1
000000000018ca7c	ldr	x10, [x8, #0x80]!
000000000018ca80	mov	x9, x0
000000000018ca84	str	x10, [x9, #0x80]!
000000000018ca88	ldr	x11, [x8, #0x8]
000000000018ca8c	str	x11, [x9, #0x8]
000000000018ca90	cbz	x11, 0x18caa4
000000000018ca94	str	x9, [x10, #0x10]
000000000018ca98	str	x8, [x1, #0x78]
000000000018ca9c	stp	xzr, xzr, [x8]
000000000018caa0	b	0x18caa8
000000000018caa4	str	x9, [x0, #0x78]
000000000018caa8	ldr	x8, [x1, #0x90]
000000000018caac	str	x8, [x0, #0x90]
000000000018cab0	mov	x8, x1
000000000018cab4	ldr	x10, [x8, #0x98]!
000000000018cab8	mov	x9, x0
000000000018cabc	str	x10, [x9, #0x98]!
000000000018cac0	ldr	x11, [x8, #0x8]
000000000018cac4	str	x11, [x9, #0x8]
000000000018cac8	cbz	x11, 0x18cadc
000000000018cacc	str	x9, [x10, #0x10]
000000000018cad0	str	x8, [x1, #0x90]
000000000018cad4	stp	xzr, xzr, [x8]
000000000018cad8	ret
000000000018cadc	str	x9, [x0, #0x90]
000000000018cae0	ret
```

### `MDLConnTabCollection::MDLConnTabCollection(MDLConnTabCollection const&)`

- **符号原名**：`__ZN20MDLConnTabCollectionC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：80 行

```asm
000000000018ce7c	stp	x26, x25, [sp, #-0x50]!
000000000018ce80	stp	x24, x23, [sp, #0x10]
000000000018ce84	stp	x22, x21, [sp, #0x20]
000000000018ce88	stp	x20, x19, [sp, #0x30]
000000000018ce8c	stp	x29, x30, [sp, #0x40]
000000000018ce90	add	x29, sp, #0x40
000000000018ce94	mov	x23, x1
000000000018ce98	mov	x19, x0
000000000018ce9c	ldrsb	w8, [x1, #0x17]
000000000018cea0	tbnz	w8, #0x1f, 0x18ceb8
000000000018cea4	ldr	q0, [x23]
000000000018cea8	ldr	x8, [x23, #0x10]
000000000018ceac	str	x8, [x19, #0x10]
000000000018ceb0	str	q0, [x19]
000000000018ceb4	b	0x18cec4
000000000018ceb8	ldp	x1, x2, [x23]
000000000018cebc	mov	x0, x19
000000000018cec0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000018cec4	add	x20, x19, #0x18
000000000018cec8	add	x1, x23, #0x18
000000000018cecc	mov	x0, x20
000000000018ced0	bl	__ZNSt3__13setIiNS_4lessIiEENS_9allocatorIiEEEC2B8ue170006ERKS5_
000000000018ced4	add	x21, x19, #0x30
000000000018ced8	add	x1, x23, #0x30
000000000018cedc	mov	x0, x21
000000000018cee0	bl	__ZNSt3__13setIiNS_4lessIiEENS_9allocatorIiEEEC2B8ue170006ERKS5_
000000000018cee4	add	x22, x19, #0x48
000000000018cee8	add	x1, x23, #0x48
000000000018ceec	mov	x0, x22
000000000018cef0	bl	__ZNSt3__13setIiNS_4lessIiEENS_9allocatorIiEEEC2B8ue170006ERKS5_
000000000018cef4	add	x24, x19, #0x60
000000000018cef8	add	x1, x23, #0x60
000000000018cefc	mov	x0, x24
000000000018cf00	bl	__ZNSt3__13setIiNS_4lessIiEENS_9allocatorIiEEEC2B8ue170006ERKS5_
000000000018cf04	add	x25, x19, #0x78
000000000018cf08	add	x1, x23, #0x78
000000000018cf0c	mov	x0, x25
000000000018cf10	bl	__ZNSt3__13setINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEEC2B8ue170006ERKSA_
000000000018cf14	add	x0, x19, #0x90
000000000018cf18	add	x1, x23, #0x90
000000000018cf1c	bl	__ZNSt3__13setINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEEC2B8ue170006ERKSA_
000000000018cf20	mov	x0, x19
000000000018cf24	ldp	x29, x30, [sp, #0x40]
000000000018cf28	ldp	x20, x19, [sp, #0x30]
000000000018cf2c	ldp	x22, x21, [sp, #0x20]
000000000018cf30	ldp	x24, x23, [sp, #0x10]
000000000018cf34	ldp	x26, x25, [sp], #0x50
000000000018cf38	ret
000000000018cf3c	mov	x23, x0
000000000018cf40	ldr	x1, [x19, #0x80]
000000000018cf44	mov	x0, x25
000000000018cf48	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
000000000018cf4c	b	0x18cf54
000000000018cf50	mov	x23, x0
000000000018cf54	ldr	x1, [x19, #0x68]
000000000018cf58	mov	x0, x24
000000000018cf5c	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
000000000018cf60	b	0x18cf68
000000000018cf64	mov	x23, x0
000000000018cf68	ldr	x1, [x19, #0x50]
000000000018cf6c	mov	x0, x22
000000000018cf70	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
000000000018cf74	b	0x18cf7c
000000000018cf78	mov	x23, x0
000000000018cf7c	ldr	x1, [x19, #0x38]
000000000018cf80	mov	x0, x21
000000000018cf84	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
000000000018cf88	b	0x18cf90
000000000018cf8c	mov	x23, x0
000000000018cf90	ldr	x1, [x19, #0x20]
000000000018cf94	mov	x0, x20
000000000018cf98	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
000000000018cf9c	ldrsb	w8, [x19, #0x17]
000000000018cfa0	tbz	w8, #0x1f, 0x18cfac
000000000018cfa4	ldr	x0, [x19]
000000000018cfa8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000018cfac	mov	x0, x23
000000000018cfb0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
000000000018cfb4	mov	x23, x0
000000000018cfb8	b	0x18cf9c
```

### `MDLConnTabCollection::~MDLConnTabCollection()`

- **符号原名**：`__ZN20MDLConnTabCollectionD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
0000000000175364	stp	x20, x19, [sp, #-0x20]!
0000000000175368	stp	x29, x30, [sp, #0x10]
000000000017536c	add	x29, sp, #0x10
0000000000175370	mov	x19, x0
0000000000175374	add	x0, x0, #0x90
0000000000175378	ldr	x1, [x19, #0x98]
000000000017537c	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
0000000000175380	add	x0, x19, #0x78
0000000000175384	ldr	x1, [x19, #0x80]
0000000000175388	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
000000000017538c	add	x0, x19, #0x60
0000000000175390	ldr	x1, [x19, #0x68]
0000000000175394	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
0000000000175398	add	x0, x19, #0x48
000000000017539c	ldr	x1, [x19, #0x50]
00000000001753a0	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000001753a4	add	x0, x19, #0x30
00000000001753a8	ldr	x1, [x19, #0x38]
00000000001753ac	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000001753b0	add	x0, x19, #0x18
00000000001753b4	ldr	x1, [x19, #0x20]
00000000001753b8	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000001753bc	ldrsb	w8, [x19, #0x17]
00000000001753c0	tbz	w8, #0x1f, 0x1753cc
00000000001753c4	ldr	x0, [x19]
00000000001753c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001753cc	mov	x0, x19
00000000001753d0	ldp	x29, x30, [sp, #0x10]
00000000001753d4	ldp	x20, x19, [sp], #0x20
00000000001753d8	ret
```

