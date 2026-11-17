# 类反汇编规范：`cceBioMoleculePolymerParseOrderEnumerator`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `cceBioMoleculePolymerParseOrderEnumerator::Next(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, ccePolymer*&)` | 30 | Medium |
| `cceBioMoleculePolymerParseOrderEnumerator::cceBioMoleculePolymerParseOrderEnumerator(cceBioMolecule&)` | 77 | Complex |
| `cceBioMoleculePolymerParseOrderEnumerator::~cceBioMoleculePolymerParseOrderEnumerator()` | 14 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `cceBioMoleculePolymerParseOrderEnumerator::cceBioMoleculePolymerParseOrderEnumerator(cceBioMolecule&)`

- **符号原名**：`__ZN41cceBioMoleculePolymerParseOrderEnumeratorC2ER14cceBioMolecule`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：77 行

```asm
000000000011c26c	sub	sp, sp, #0x70
000000000011c270	stp	x24, x23, [sp, #0x30]
000000000011c274	stp	x22, x21, [sp, #0x40]
000000000011c278	stp	x20, x19, [sp, #0x50]
000000000011c27c	stp	x29, x30, [sp, #0x60]
000000000011c280	add	x29, sp, #0x60
000000000011c284	mov	x21, x1
000000000011c288	mov	x20, x0
000000000011c28c	add	x22, x1, #0x98
000000000011c290	mov	x23, x0
000000000011c294	str	xzr, [x23, #0x18]!
000000000011c298	str	x22, [x0]
000000000011c29c	mov	x19, x0
000000000011c2a0	str	x23, [x19, #0x10]!
000000000011c2a4	stp	xzr, xzr, [x0, #0x20]
000000000011c2a8	mov	w0, #0x10
000000000011c2ac	bl	0x5759bc ; symbol stub for: __Znwm
000000000011c2b0	ldr	x8, [x21, #0xa0]
000000000011c2b4	stp	x22, x8, [x0]
000000000011c2b8	str	x0, [x20, #0x8]
000000000011c2bc	stp	xzr, xzr, [sp, #0x18]
000000000011c2c0	str	xzr, [sp, #0x28]
000000000011c2c4	add	x9, x21, #0xa8
000000000011c2c8	cmp	x8, x9
000000000011c2cc	b.eq	0x11c34c
000000000011c2d0	adrp	x21, 1374 ; 0x67a000
000000000011c2d4	ldr	x21, [x21, #0x8b0] ; literal pool symbol address: __ZTI7cceNode
000000000011c2d8	adrp	x22, 1374 ; 0x67a000
000000000011c2dc	ldr	x22, [x22, #0x738] ; literal pool symbol address: __ZTI10ccePolymer
000000000011c2e0	add	x1, sp, #0x18
000000000011c2e4	add	x2, sp, #0x10
000000000011c2e8	bl	__ZN39cceOwnerRandomAccessContainerEnumeratorINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE7cceNodeE4NextERS6_RPS7_
000000000011c2ec	ldr	x0, [sp, #0x10]
000000000011c2f0	cbz	x0, 0x11c324
000000000011c2f4	mov	x1, x21
000000000011c2f8	mov	x2, x22
000000000011c2fc	mov	x3, #0x0
000000000011c300	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000011c304	cbz	x0, 0x11c324
000000000011c308	ldr	x8, [x0, #0xc0]
000000000011c30c	cmn	x8, #0x1
000000000011c310	b.eq	0x11c324
000000000011c314	stp	x8, x0, [sp]
000000000011c318	mov	x1, sp
000000000011c31c	mov	x0, x19
000000000011c320	bl	__ZNSt3__16__treeINS_12__value_typeImP10ccePolymerEENS_19__map_value_compareImS4_NS_4lessImEELb1EEENS_9allocatorIS4_EEE15__emplace_multiIJNS_4pairImS3_EEEEENS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEDpOT_
000000000011c324	ldp	x0, x8, [x20, #0x8]
000000000011c328	str	x8, [x20, #0x28]
000000000011c32c	ldp	x8, x9, [x0]
000000000011c330	add	x8, x8, #0x10
000000000011c334	cmp	x9, x8
000000000011c338	b.ne	0x11c2e0
000000000011c33c	ldrsb	w8, [sp, #0x2f]
000000000011c340	tbz	w8, #0x1f, 0x11c34c
000000000011c344	ldr	x0, [sp, #0x18]
000000000011c348	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000011c34c	mov	x0, x20
000000000011c350	ldp	x29, x30, [sp, #0x60]
000000000011c354	ldp	x20, x19, [sp, #0x50]
000000000011c358	ldp	x22, x21, [sp, #0x40]
000000000011c35c	ldp	x24, x23, [sp, #0x30]
000000000011c360	add	sp, sp, #0x70
000000000011c364	ret
000000000011c368	mov	x20, x0
000000000011c36c	mov	x1, #0x0
000000000011c370	b	0x11c390
000000000011c374	b	0x11c378
000000000011c378	mov	x20, x0
000000000011c37c	ldrsb	w8, [sp, #0x2f]
000000000011c380	tbz	w8, #0x1f, 0x11c38c
000000000011c384	ldr	x0, [sp, #0x18]
000000000011c388	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000011c38c	ldr	x1, [x23]
000000000011c390	mov	x0, x19
000000000011c394	bl	__ZNSt3__16__treeINS_12__value_typeImP10ccePolymerEENS_19__map_value_compareImS4_NS_4lessImEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000011c398	mov	x0, x20
000000000011c39c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `cceBioMoleculePolymerParseOrderEnumerator::Next(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, ccePolymer*&)`

- **符号原名**：`__ZN41cceBioMoleculePolymerParseOrderEnumerator4NextERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERP10ccePolymer`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
000000000011c090	stp	x20, x19, [sp, #-0x20]!
000000000011c094	stp	x29, x30, [sp, #0x10]
000000000011c098	add	x29, sp, #0x10
000000000011c09c	mov	x20, x2
000000000011c0a0	mov	x8, x1
000000000011c0a4	mov	x19, x0
000000000011c0a8	ldr	x9, [x0, #0x28]
000000000011c0ac	ldrsb	w1, [x9, #0x20]
000000000011c0b0	mov	x0, x8
000000000011c0b4	bl	0x57556c ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSEc
000000000011c0b8	ldr	x8, [x19, #0x28]
000000000011c0bc	ldr	x8, [x8, #0x28]
000000000011c0c0	str	x8, [x20]
000000000011c0c4	ldr	x9, [x19, #0x28]
000000000011c0c8	ldr	x10, [x9, #0x8]
000000000011c0cc	cbz	x10, 0x11c0e0
000000000011c0d0	mov	x8, x10
000000000011c0d4	ldr	x10, [x10]
000000000011c0d8	cbnz	x10, 0x11c0d0
000000000011c0dc	b	0x11c0f4
000000000011c0e0	ldr	x8, [x9, #0x10]
000000000011c0e4	ldr	x10, [x8]
000000000011c0e8	cmp	x10, x9
000000000011c0ec	mov	x9, x8
000000000011c0f0	b.ne	0x11c0e0
000000000011c0f4	str	x8, [x19, #0x28]
000000000011c0f8	mov	w0, #0x1
000000000011c0fc	ldp	x29, x30, [sp, #0x10]
000000000011c100	ldp	x20, x19, [sp], #0x20
000000000011c104	ret
```

### `cceBioMoleculePolymerParseOrderEnumerator::~cceBioMoleculePolymerParseOrderEnumerator()`

- **符号原名**：`__ZN41cceBioMoleculePolymerParseOrderEnumeratorD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
000000000011c4c0	stp	x20, x19, [sp, #-0x20]!
000000000011c4c4	stp	x29, x30, [sp, #0x10]
000000000011c4c8	add	x29, sp, #0x10
000000000011c4cc	mov	x19, x0
000000000011c4d0	ldr	x0, [x0, #0x8]
000000000011c4d4	cbz	x0, 0x11c4dc
000000000011c4d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000011c4dc	add	x0, x19, #0x10
000000000011c4e0	ldr	x1, [x19, #0x18]
000000000011c4e4	bl	__ZNSt3__16__treeINS_12__value_typeImP10ccePolymerEENS_19__map_value_compareImS4_NS_4lessImEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000011c4e8	mov	x0, x19
000000000011c4ec	ldp	x29, x30, [sp, #0x10]
000000000011c4f0	ldp	x20, x19, [sp], #0x20
000000000011c4f4	ret
```

