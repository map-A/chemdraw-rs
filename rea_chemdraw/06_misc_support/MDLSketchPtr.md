# 类反汇编规范：`MDLSketchPtr`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLSketchPtr::MDLSketchPtr(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 43 | Complex |
| `MDLSketchPtr::MDLSketchPtr(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `MDLSketchPtr::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 40 | Complex |
| `MDLSketchPtr::~MDLSketchPtr()` | 15 | Medium |
| `MDLSketchPtr::~MDLSketchPtr()` | 16 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLSketchPtr::MDLSketchPtr(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN12MDLSketchPtrC2E11MDLSketchIDRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：43 行

```asm
00000000000a1e74	sub	sp, sp, #0x50
00000000000a1e78	stp	x22, x21, [sp, #0x20]
00000000000a1e7c	stp	x20, x19, [sp, #0x30]
00000000000a1e80	stp	x29, x30, [sp, #0x40]
00000000000a1e84	add	x29, sp, #0x40
00000000000a1e88	mov	x19, x0
00000000000a1e8c	str	w1, [x0, #0x8]
00000000000a1e90	stp	xzr, xzr, [x0, #0x18]
00000000000a1e94	str	xzr, [x0, #0x10]
00000000000a1e98	str	wzr, [x0, #0x28]
00000000000a1e9c	adrp	x8, 2358 ; 0x9d7000
00000000000a1ea0	add	x8, x8, #0xc30
00000000000a1ea4	add	x8, x8, #0x10
00000000000a1ea8	str	x8, [x0]
00000000000a1eac	mov	x21, x0
00000000000a1eb0	str	xzr, [x21, #0x30]!
00000000000a1eb4	stp	xzr, xzr, [x0, #0x38]
00000000000a1eb8	add	x8, sp, #0x8
00000000000a1ebc	mov	x1, x2
00000000000a1ec0	bl	__ZN12MDLSketchObj7TrimPtrERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000a1ec4	ldrsb	w8, [x19, #0x47]
00000000000a1ec8	tbz	w8, #0x1f, 0xa1ed4
00000000000a1ecc	ldr	x0, [x21]
00000000000a1ed0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a1ed4	ldur	q0, [sp, #0x8]
00000000000a1ed8	str	q0, [x21]
00000000000a1edc	ldr	x8, [sp, #0x18]
00000000000a1ee0	str	x8, [x21, #0x10]
00000000000a1ee4	mov	x0, x19
00000000000a1ee8	ldp	x29, x30, [sp, #0x40]
00000000000a1eec	ldp	x20, x19, [sp, #0x30]
00000000000a1ef0	ldp	x22, x21, [sp, #0x20]
00000000000a1ef4	add	sp, sp, #0x50
00000000000a1ef8	ret
00000000000a1efc	mov	x20, x0
00000000000a1f00	ldrsb	w8, [x19, #0x47]
00000000000a1f04	tbz	w8, #0x1f, 0xa1f10
00000000000a1f08	ldr	x0, [x21]
00000000000a1f0c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a1f10	mov	x0, x19
00000000000a1f14	bl	__ZN12MDLSketchObjD2Ev
00000000000a1f18	mov	x0, x20
00000000000a1f1c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchPtr::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK12MDLSketchPtr5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：40 行

```asm
0000000000753bdc	sub	sp, sp, #0x50
0000000000753be0	stp	x22, x21, [sp, #0x20]
0000000000753be4	stp	x20, x19, [sp, #0x30]
0000000000753be8	stp	x29, x30, [sp, #0x40]
0000000000753bec	add	x29, sp, #0x40
0000000000753bf0	mov	x19, x1
0000000000753bf4	mov	x20, x0
0000000000753bf8	mov	x21, x8
0000000000753bfc	ldrsb	w8, [x0, #0x47]
0000000000753c00	tbnz	w8, #0x1f, 0x753c1c
0000000000753c04	add	x8, x20, #0x30
0000000000753c08	ldr	q0, [x8]
0000000000753c0c	str	q0, [sp]
0000000000753c10	ldr	x8, [x8, #0x10]
0000000000753c14	str	x8, [sp, #0x10]
0000000000753c18	b	0x753c28
0000000000753c1c	ldp	x1, x2, [x20, #0x30]
0000000000753c20	mov	x0, sp
0000000000753c24	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000753c28	mov	x2, sp
0000000000753c2c	mov	x8, x21
0000000000753c30	mov	x0, x20
0000000000753c34	mov	x1, x19
0000000000753c38	bl	__ZNK12MDLSketchObj5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
0000000000753c3c	ldrsb	w8, [sp, #0x17]
0000000000753c40	tbz	w8, #0x1f, 0x753c4c
0000000000753c44	ldr	x0, [sp]
0000000000753c48	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000753c4c	ldp	x29, x30, [sp, #0x40]
0000000000753c50	ldp	x20, x19, [sp, #0x30]
0000000000753c54	ldp	x22, x21, [sp, #0x20]
0000000000753c58	add	sp, sp, #0x50
0000000000753c5c	ret
0000000000753c60	mov	x19, x0
0000000000753c64	ldrsb	w8, [sp, #0x17]
0000000000753c68	tbz	w8, #0x1f, 0x753c74
0000000000753c6c	ldr	x0, [sp]
0000000000753c70	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000753c74	mov	x0, x19
0000000000753c78	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchPtr::~MDLSketchPtr()`

- **符号原名**：`__ZN12MDLSketchPtrD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
0000000000759540	stp	x20, x19, [sp, #-0x20]!
0000000000759544	stp	x29, x30, [sp, #0x10]
0000000000759548	add	x29, sp, #0x10
000000000075954c	mov	x19, x0
0000000000759550	adrp	x8, 638 ; 0x9d7000
0000000000759554	add	x8, x8, #0xc40
0000000000759558	str	x8, [x0]
000000000075955c	ldrsb	w8, [x0, #0x47]
0000000000759560	tbz	w8, #0x1f, 0x75956c
0000000000759564	ldr	x0, [x19, #0x30]
0000000000759568	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075956c	mov	x0, x19
0000000000759570	bl	__ZN12MDLSketchObjD2Ev
0000000000759574	ldp	x29, x30, [sp, #0x10]
0000000000759578	ldp	x20, x19, [sp], #0x20
000000000075957c	b	0x889280 ; symbol stub for: __ZdlPv
```

### `MDLSketchPtr::~MDLSketchPtr()`

- **符号原名**：`__ZN12MDLSketchPtrD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
0000000000759504	stp	x20, x19, [sp, #-0x20]!
0000000000759508	stp	x29, x30, [sp, #0x10]
000000000075950c	add	x29, sp, #0x10
0000000000759510	mov	x19, x0
0000000000759514	adrp	x8, 638 ; 0x9d7000
0000000000759518	add	x8, x8, #0xc40
000000000075951c	str	x8, [x0]
0000000000759520	ldrsb	w8, [x0, #0x47]
0000000000759524	tbz	w8, #0x1f, 0x759530
0000000000759528	ldr	x0, [x19, #0x30]
000000000075952c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000759530	mov	x0, x19
0000000000759534	ldp	x29, x30, [sp, #0x10]
0000000000759538	ldp	x20, x19, [sp], #0x20
000000000075953c	b	__ZN12MDLSketchObjD2Ev
```

