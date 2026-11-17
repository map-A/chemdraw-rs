# 类反汇编规范：`UndoInsertTag`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoInsertTag::UndoInsertTag(CDObject const*, CDObjectTag*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 37 | Complex |
| `UndoInsertTag::UndoInsertTag(CDObject const*, CDObjectTag*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `UndoInsertTag::Perform()` | 69 | Complex |
| `UndoInsertTag::~UndoInsertTag()` | 1 | Trivial/Inline |
| `UndoInsertTag::~UndoInsertTag()` | 5 | Medium |
| `UndoInsertTag::~UndoInsertTag()` | 15 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoInsertTag::Perform()`

- **符号原名**：`__ZN13UndoInsertTag7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：69 行

```asm
0000000000200c20	stp	x22, x21, [sp, #-0x30]!
0000000000200c24	stp	x20, x19, [sp, #0x10]
0000000000200c28	stp	x29, x30, [sp, #0x20]
0000000000200c2c	add	x29, sp, #0x20
0000000000200c30	mov	x19, x0
0000000000200c34	ldr	x20, [x0, #0x18]
0000000000200c38	mov	w0, #0x40
0000000000200c3c	bl	0x5759bc ; symbol stub for: __Znwm
0000000000200c40	mov	x21, x0
0000000000200c44	ldr	x2, [x19, #0x38]
0000000000200c48	add	x3, x19, #0x20
0000000000200c4c	mov	x1, x20
0000000000200c50	bl	__ZN13UndoRemoveTagC2EPK8CDObjectP11CDObjectTagRKNSt3__112basic_stringIcNS5_11char_traitsIcEENS5_9allocatorIcEEEE
0000000000200c54	ldr	x8, [x20]
0000000000200c58	ldr	x8, [x8, #0x1c8]
0000000000200c5c	mov	x0, x20
0000000000200c60	mov	x1, x21
0000000000200c64	mov	w2, #0x1
0000000000200c68	blr	x8
0000000000200c6c	ldr	x8, [x19, #0x18]
0000000000200c70	ldr	x10, [x8, #0xb8]!
0000000000200c74	cbz	x10, 0x200d0c
0000000000200c78	sub	x0, x8, #0x8
0000000000200c7c	ldr	x9, [x19, #0x38]
0000000000200c80	mov	x11, x8
0000000000200c84	mov	x12, x10
0000000000200c88	ldr	x13, [x12, #0x20]
0000000000200c8c	add	x14, x12, #0x8
0000000000200c90	cmp	x13, x9
0000000000200c94	csel	x13, x14, x12, lo
0000000000200c98	csel	x11, x11, x12, lo
0000000000200c9c	ldr	x12, [x13]
0000000000200ca0	cbnz	x12, 0x200c88
0000000000200ca4	cmp	x11, x8
0000000000200ca8	b.eq	0x200d0c
0000000000200cac	ldr	x11, [x11, #0x20]
0000000000200cb0	cmp	x9, x11
0000000000200cb4	b.lo	0x200d0c
0000000000200cb8	mov	x20, x8
0000000000200cbc	ldr	x11, [x10, #0x20]
0000000000200cc0	add	x12, x10, #0x8
0000000000200cc4	cmp	x11, x9
0000000000200cc8	csel	x11, x12, x10, lo
0000000000200ccc	csel	x20, x20, x10, lo
0000000000200cd0	ldr	x10, [x11]
0000000000200cd4	cbnz	x10, 0x200cbc
0000000000200cd8	cmp	x20, x8
0000000000200cdc	b.eq	0x200cec
0000000000200ce0	ldr	x10, [x20, #0x20]
0000000000200ce4	cmp	x9, x10
0000000000200ce8	b.hs	0x200cf0
0000000000200cec	mov	x20, x8
0000000000200cf0	mov	x1, x20
0000000000200cf4	bl	__ZNSt3__16__treeIP11CDObjectTagNS_4lessIS2_EENS_9allocatorIS2_EEE21__remove_node_pointerEPNS_11__tree_nodeIS2_PvEE
0000000000200cf8	mov	x0, x20
0000000000200cfc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000200d00	ldr	x0, [x19, #0x38]
0000000000200d04	mov	x1, #0x0
0000000000200d08	bl	__ZN11CDObjectTag8SetOwnerEP8CDObject
0000000000200d0c	str	xzr, [x19, #0x38]
0000000000200d10	ldp	x29, x30, [sp, #0x20]
0000000000200d14	ldp	x20, x19, [sp, #0x10]
0000000000200d18	ldp	x22, x21, [sp], #0x30
0000000000200d1c	ret
0000000000200d20	mov	x19, x0
0000000000200d24	mov	x0, x21
0000000000200d28	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000200d2c	mov	x0, x19
0000000000200d30	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoInsertTag::UndoInsertTag(CDObject const*, CDObjectTag*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN13UndoInsertTagC2EPK8CDObjectP11CDObjectTagRKNSt3__112basic_stringIcNS5_11char_traitsIcEENS5_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
0000000000200b88	stp	x22, x21, [sp, #-0x30]!
0000000000200b8c	stp	x20, x19, [sp, #0x10]
0000000000200b90	stp	x29, x30, [sp, #0x20]
0000000000200b94	add	x29, sp, #0x20
0000000000200b98	mov	x21, x3
0000000000200b9c	mov	x20, x2
0000000000200ba0	mov	x22, x1
0000000000200ba4	mov	x19, x0
0000000000200ba8	ldr	x8, [x1, #0x70]
0000000000200bac	ldr	x1, [x8, #0x8]
0000000000200bb0	mov	w2, #0xfb
0000000000200bb4	bl	__ZN11UndoCommandC2EP11DocumentMaci
0000000000200bb8	adrp	x8, 1171 ; 0x693000
0000000000200bbc	add	x8, x8, #0x850
0000000000200bc0	str	x8, [x0]
0000000000200bc4	str	x22, [x0, #0x18]
0000000000200bc8	add	x0, x0, #0x20
0000000000200bcc	ldrsb	w8, [x21, #0x17]
0000000000200bd0	tbnz	w8, #0x1f, 0x200be8
0000000000200bd4	ldr	q0, [x21]
0000000000200bd8	ldr	x8, [x21, #0x10]
0000000000200bdc	str	x8, [x0, #0x10]
0000000000200be0	str	q0, [x0]
0000000000200be4	b	0x200bf0
0000000000200be8	ldp	x1, x2, [x21]
0000000000200bec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000200bf0	str	x20, [x19, #0x38]
0000000000200bf4	mov	x0, x19
0000000000200bf8	ldp	x29, x30, [sp, #0x20]
0000000000200bfc	ldp	x20, x19, [sp, #0x10]
0000000000200c00	ldp	x22, x21, [sp], #0x30
0000000000200c04	ret
0000000000200c08	mov	x20, x0
0000000000200c0c	mov	x0, x19
0000000000200c10	bl	__ZN11UndoCommandD2Ev
0000000000200c14	mov	x0, x20
0000000000200c18	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoInsertTag::~UndoInsertTag()`

- **符号原名**：`__ZN13UndoInsertTagD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
0000000000205970	stp	x20, x19, [sp, #-0x20]!
0000000000205974	stp	x29, x30, [sp, #0x10]
0000000000205978	add	x29, sp, #0x10
000000000020597c	mov	x19, x0
0000000000205980	adrp	x8, 1166 ; 0x693000
0000000000205984	add	x8, x8, #0x850
0000000000205988	str	x8, [x0]
000000000020598c	ldrsb	w8, [x0, #0x37]
0000000000205990	tbz	w8, #0x1f, 0x20599c
0000000000205994	ldr	x0, [x19, #0x20]
0000000000205998	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020599c	mov	x0, x19
00000000002059a0	ldp	x29, x30, [sp, #0x10]
00000000002059a4	ldp	x20, x19, [sp], #0x20
00000000002059a8	b	__ZN11UndoCommandD2Ev
```

### `UndoInsertTag::~UndoInsertTag()`

- **符号原名**：`__ZN13UndoInsertTagD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000205650	stp	x29, x30, [sp, #-0x10]!
0000000000205654	mov	x29, sp
0000000000205658	bl	__ZN13UndoInsertTagD2Ev
000000000020565c	ldp	x29, x30, [sp], #0x10
0000000000205660	b	0x5759a4 ; symbol stub for: __ZdlPv
```

