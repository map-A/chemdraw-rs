# 类反汇编规范：`UndoRemoveTag`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoRemoveTag::UndoRemoveTag(CDObject const*, CDObjectTag*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `UndoRemoveTag::UndoRemoveTag(CDObject const*, CDObjectTag*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 37 | Complex |
| `UndoRemoveTag::Perform()` | 56 | Complex |
| `UndoRemoveTag::~UndoRemoveTag()` | 1 | Trivial/Inline |
| `UndoRemoveTag::~UndoRemoveTag()` | 5 | Medium |
| `UndoRemoveTag::~UndoRemoveTag()` | 15 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoRemoveTag::Perform()`

- **符号原名**：`__ZN13UndoRemoveTag7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：56 行

```asm
0000000000200dcc	stp	x22, x21, [sp, #-0x30]!
0000000000200dd0	stp	x20, x19, [sp, #0x10]
0000000000200dd4	stp	x29, x30, [sp, #0x20]
0000000000200dd8	add	x29, sp, #0x20
0000000000200ddc	mov	x19, x0
0000000000200de0	ldr	x21, [x0, #0x18]
0000000000200de4	mov	w0, #0x40
0000000000200de8	bl	0x5759bc ; symbol stub for: __Znwm
0000000000200dec	mov	x22, x0
0000000000200df0	mov	x20, x19
0000000000200df4	ldr	x2, [x20, #0x38]!
0000000000200df8	sub	x3, x20, #0x18
0000000000200dfc	mov	x1, x21
0000000000200e00	bl	__ZN13UndoInsertTagC2EPK8CDObjectP11CDObjectTagRKNSt3__112basic_stringIcNS5_11char_traitsIcEENS5_9allocatorIcEEEE
0000000000200e04	ldr	x8, [x21]
0000000000200e08	ldr	x8, [x8, #0x1c8]
0000000000200e0c	mov	x0, x21
0000000000200e10	mov	x1, x22
0000000000200e14	mov	w2, #0x1
0000000000200e18	blr	x8
0000000000200e1c	ldr	x8, [x19, #0x18]
0000000000200e20	ldr	x11, [x8, #0xb8]!
0000000000200e24	cbz	x11, 0x200e60
0000000000200e28	ldr	x9, [x20]
0000000000200e2c	mov	x10, x8
0000000000200e30	ldr	x12, [x11, #0x20]
0000000000200e34	add	x13, x11, #0x8
0000000000200e38	cmp	x12, x9
0000000000200e3c	csel	x12, x13, x11, lo
0000000000200e40	csel	x10, x10, x11, lo
0000000000200e44	ldr	x11, [x12]
0000000000200e48	cbnz	x11, 0x200e30
0000000000200e4c	cmp	x10, x8
0000000000200e50	b.eq	0x200e60
0000000000200e54	ldr	x10, [x10, #0x20]
0000000000200e58	cmp	x9, x10
0000000000200e5c	b.hs	0x200e84
0000000000200e60	sub	x0, x8, #0x8
0000000000200e64	mov	x1, x20
0000000000200e68	mov	x2, x20
0000000000200e6c	bl	__ZNSt3__16__treeIP11CDObjectTagNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000200e70	ldr	x0, [x19, #0x38]
0000000000200e74	ldr	x1, [x19, #0x18]
0000000000200e78	bl	__ZN11CDObjectTag8SetOwnerEP8CDObject
0000000000200e7c	ldr	x8, [x19, #0x38]
0000000000200e80	strb	wzr, [x8, #0x38]
0000000000200e84	str	xzr, [x20]
0000000000200e88	ldp	x29, x30, [sp, #0x20]
0000000000200e8c	ldp	x20, x19, [sp, #0x10]
0000000000200e90	ldp	x22, x21, [sp], #0x30
0000000000200e94	ret
0000000000200e98	mov	x19, x0
0000000000200e9c	mov	x0, x22
0000000000200ea0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000200ea4	mov	x0, x19
0000000000200ea8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoRemoveTag::UndoRemoveTag(CDObject const*, CDObjectTag*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN13UndoRemoveTagC2EPK8CDObjectP11CDObjectTagRKNSt3__112basic_stringIcNS5_11char_traitsIcEENS5_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
0000000000200d38	stp	x22, x21, [sp, #-0x30]!
0000000000200d3c	stp	x20, x19, [sp, #0x10]
0000000000200d40	stp	x29, x30, [sp, #0x20]
0000000000200d44	add	x29, sp, #0x20
0000000000200d48	mov	x21, x3
0000000000200d4c	mov	x20, x2
0000000000200d50	mov	x22, x1
0000000000200d54	mov	x19, x0
0000000000200d58	ldr	x8, [x1, #0x70]
0000000000200d5c	ldr	x1, [x8, #0x8]
0000000000200d60	mov	w2, #0xfb
0000000000200d64	bl	__ZN11UndoCommandC2EP11DocumentMaci
0000000000200d68	adrp	x8, 1171 ; 0x693000
0000000000200d6c	add	x8, x8, #0x880
0000000000200d70	str	x8, [x0]
0000000000200d74	str	x22, [x0, #0x18]
0000000000200d78	add	x0, x0, #0x20
0000000000200d7c	ldrsb	w8, [x21, #0x17]
0000000000200d80	tbnz	w8, #0x1f, 0x200d98
0000000000200d84	ldr	q0, [x21]
0000000000200d88	ldr	x8, [x21, #0x10]
0000000000200d8c	str	x8, [x0, #0x10]
0000000000200d90	str	q0, [x0]
0000000000200d94	b	0x200da0
0000000000200d98	ldp	x1, x2, [x21]
0000000000200d9c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000200da0	str	x20, [x19, #0x38]
0000000000200da4	mov	x0, x19
0000000000200da8	ldp	x29, x30, [sp, #0x20]
0000000000200dac	ldp	x20, x19, [sp, #0x10]
0000000000200db0	ldp	x22, x21, [sp], #0x30
0000000000200db4	ret
0000000000200db8	mov	x20, x0
0000000000200dbc	mov	x0, x19
0000000000200dc0	bl	__ZN11UndoCommandD2Ev
0000000000200dc4	mov	x0, x20
0000000000200dc8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoRemoveTag::~UndoRemoveTag()`

- **符号原名**：`__ZN13UndoRemoveTagD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
00000000002059ac	stp	x20, x19, [sp, #-0x20]!
00000000002059b0	stp	x29, x30, [sp, #0x10]
00000000002059b4	add	x29, sp, #0x10
00000000002059b8	mov	x19, x0
00000000002059bc	adrp	x8, 1166 ; 0x693000
00000000002059c0	add	x8, x8, #0x880
00000000002059c4	str	x8, [x0]
00000000002059c8	ldrsb	w8, [x0, #0x37]
00000000002059cc	tbz	w8, #0x1f, 0x2059d8
00000000002059d0	ldr	x0, [x19, #0x20]
00000000002059d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002059d8	mov	x0, x19
00000000002059dc	ldp	x29, x30, [sp, #0x10]
00000000002059e0	ldp	x20, x19, [sp], #0x20
00000000002059e4	b	__ZN11UndoCommandD2Ev
```

### `UndoRemoveTag::~UndoRemoveTag()`

- **符号原名**：`__ZN13UndoRemoveTagD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000205668	stp	x29, x30, [sp, #-0x10]!
000000000020566c	mov	x29, sp
0000000000205670	bl	__ZN13UndoRemoveTagD2Ev
0000000000205674	ldp	x29, x30, [sp], #0x10
0000000000205678	b	0x5759a4 ; symbol stub for: __ZdlPv
```

