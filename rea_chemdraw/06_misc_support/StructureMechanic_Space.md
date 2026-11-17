# 类反汇编规范：`StructureMechanic_Space`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `StructureMechanic_Space::SMechCorrector_Packet::~SMechCorrector_Packet()` | 14 | Medium |
| `StructureMechanic_Space::Correct_Valence_SetDefaultValence(StructureMechanic_Space::SMechCorrector_Packet&)` | 54 | Complex |
| `StructureMechanic_Space::SMechCorrector_Packet::SMechCorrector_Packet(bool (*)(StructureMechanic_Space::SMechCorrector_Packet&), std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, void*)` | 34 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `StructureMechanic_Space::Correct_Valence_SetDefaultValence(StructureMechanic_Space::SMechCorrector_Packet&)`

- **符号原名**：`__ZN23StructureMechanic_Space33Correct_Valence_SetDefaultValenceERNS_21SMechCorrector_PacketE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：54 行

```asm
0000000000123a44	stp	x24, x23, [sp, #-0x40]!
0000000000123a48	stp	x22, x21, [sp, #0x10]
0000000000123a4c	stp	x20, x19, [sp, #0x20]
0000000000123a50	stp	x29, x30, [sp, #0x30]
0000000000123a54	add	x29, sp, #0x30
0000000000123a58	ldr	x8, [x0]
0000000000123a5c	ldr	x23, [x8, #0x78]
0000000000123a60	add	x22, x8, #0x80
0000000000123a64	cmp	x23, x22
0000000000123a68	b.eq	0x123b04
0000000000123a6c	ldr	x19, [x23, #0x20]
0000000000123a70	add	x20, x23, #0x28
0000000000123a74	mov	x0, x20
0000000000123a78	mov	w1, #-0x1
0000000000123a7c	bl	__ZNK5ccSet7NextMemEi
0000000000123a80	cmn	w0, #0x1
0000000000123a84	b.eq	0x123abc
0000000000123a88	mov	x21, x0
0000000000123a8c	ldr	x8, [x19]
0000000000123a90	ldr	x8, [x8, #0x190]
0000000000123a94	mov	x0, x19
0000000000123a98	mov	x1, x21
0000000000123a9c	blr	x8
0000000000123aa0	str	wzr, [x0, #0x3c]
0000000000123aa4	mov	x0, x20
0000000000123aa8	mov	x1, x21
0000000000123aac	bl	__ZNK5ccSet7NextMemEi
0000000000123ab0	mov	x21, x0
0000000000123ab4	cmn	w0, #0x1
0000000000123ab8	b.ne	0x123a8c
0000000000123abc	ldr	x8, [x19]
0000000000123ac0	ldr	x8, [x8, #0x28]
0000000000123ac4	mov	x0, x19
0000000000123ac8	blr	x8
0000000000123acc	ldr	x9, [x23, #0x8]
0000000000123ad0	cbz	x9, 0x123ae4
0000000000123ad4	mov	x8, x9
0000000000123ad8	ldr	x9, [x9]
0000000000123adc	cbnz	x9, 0x123ad4
0000000000123ae0	b	0x123af8
0000000000123ae4	ldr	x8, [x23, #0x10]
0000000000123ae8	ldr	x9, [x8]
0000000000123aec	cmp	x9, x23
0000000000123af0	mov	x23, x8
0000000000123af4	b.ne	0x123ae4
0000000000123af8	mov	x23, x8
0000000000123afc	cmp	x8, x22
0000000000123b00	b.ne	0x123a6c
0000000000123b04	mov	w0, #0x1
0000000000123b08	ldp	x29, x30, [sp, #0x30]
0000000000123b0c	ldp	x20, x19, [sp, #0x20]
0000000000123b10	ldp	x22, x21, [sp, #0x10]
0000000000123b14	ldp	x24, x23, [sp], #0x40
0000000000123b18	ret
```

### `StructureMechanic_Space::SMechCorrector_Packet::SMechCorrector_Packet(bool (*)(StructureMechanic_Space::SMechCorrector_Packet&), std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, void*)`

- **符号原名**：`__ZN23StructureMechanic_Space21SMechCorrector_PacketC2EPFbRS0_ENSt3__112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEEPv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：34 行

```asm
0000000000124114	stp	x22, x21, [sp, #-0x30]!
0000000000124118	stp	x20, x19, [sp, #0x10]
000000000012411c	stp	x29, x30, [sp, #0x20]
0000000000124120	add	x29, sp, #0x20
0000000000124124	mov	x20, x3
0000000000124128	mov	x19, x0
000000000012412c	stp	xzr, x1, [x0]
0000000000124130	add	x21, x0, #0x10
0000000000124134	ldrsb	w8, [x2, #0x17]
0000000000124138	tbnz	w8, #0x1f, 0x124150
000000000012413c	ldr	q0, [x2]
0000000000124140	ldr	x8, [x2, #0x10]
0000000000124144	str	x8, [x21, #0x10]
0000000000124148	str	q0, [x21]
000000000012414c	b	0x12415c
0000000000124150	ldp	x1, x2, [x2]
0000000000124154	mov	x0, x21
0000000000124158	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000012415c	add	x0, x19, #0x28
0000000000124160	mov	x1, #0x0
0000000000124164	bl	__ZN6ccErr2C1EP5ccErr
0000000000124168	str	x20, [x19, #0x40]
000000000012416c	mov	x0, x19
0000000000124170	ldp	x29, x30, [sp, #0x20]
0000000000124174	ldp	x20, x19, [sp, #0x10]
0000000000124178	ldp	x22, x21, [sp], #0x30
000000000012417c	ret
0000000000124180	mov	x20, x0
0000000000124184	ldrsb	w8, [x19, #0x27]
0000000000124188	tbz	w8, #0x1f, 0x124194
000000000012418c	ldr	x0, [x21]
0000000000124190	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000124194	mov	x0, x20
0000000000124198	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `StructureMechanic_Space::SMechCorrector_Packet::~SMechCorrector_Packet()`

- **符号原名**：`__ZN23StructureMechanic_Space21SMechCorrector_PacketD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
0000000000122b74	stp	x20, x19, [sp, #-0x20]!
0000000000122b78	stp	x29, x30, [sp, #0x10]
0000000000122b7c	add	x29, sp, #0x10
0000000000122b80	mov	x19, x0
0000000000122b84	add	x0, x0, #0x28
0000000000122b88	bl	__ZN6ccErr2D1Ev
0000000000122b8c	ldrsb	w8, [x19, #0x27]
0000000000122b90	tbz	w8, #0x1f, 0x122b9c
0000000000122b94	ldr	x0, [x19, #0x10]
0000000000122b98	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000122b9c	mov	x0, x19
0000000000122ba0	ldp	x29, x30, [sp, #0x10]
0000000000122ba4	ldp	x20, x19, [sp], #0x20
0000000000122ba8	ret
```

