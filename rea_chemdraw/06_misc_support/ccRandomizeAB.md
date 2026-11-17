# 类反汇编规范：`ccRandomizeAB`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：10

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccRandomizeAB::RandomizeAllComponentsOfReaction(ccReaction&)` | 18 | Medium |
| `ccRandomizeAB::RandomizeAllComponentsOfReaction(ccReaction&, csRandom&)` | 44 | Complex |
| `ccRandomizeAB::ccRandomizeAB(ccMolecule&)` | 1 | Trivial/Inline |
| `ccRandomizeAB::Execute(csRandom&)` | 110 | Complex |
| `ccRandomizeAB::~ccRandomizeAB()` | 24 | Medium |
| `ccRandomizeAB::ccRandomizeAB(ccMolecule&)` | 36 | Complex |
| `ccRandomizeAB::ExecuteSwapsFromMap(std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>> const&)` | 3 | Trivial/Inline |
| `ccRandomizeAB::Undo()` | 30 | Medium |
| `ccRandomizeAB::GetAtomMap_NewToOld() const` | 30 | Medium |
| `ccRandomizeAB::GetBondMap_NewToOld() const` | 30 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccRandomizeAB::Execute(csRandom&)`

- **符号原名**：`__ZN13ccRandomizeAB7ExecuteER8csRandom`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：110 行

```asm
00000000001189d4	stp	x22, x21, [sp, #-0x30]!
00000000001189d8	stp	x20, x19, [sp, #0x10]
00000000001189dc	stp	x29, x30, [sp, #0x20]
00000000001189e0	add	x29, sp, #0x20
00000000001189e4	ldrb	w8, [x0, #0x30]
00000000001189e8	cbz	w8, 0x1189fc
00000000001189ec	ldp	x29, x30, [sp, #0x20]
00000000001189f0	ldp	x20, x19, [sp, #0x10]
00000000001189f4	ldp	x22, x21, [sp], #0x30
00000000001189f8	ret
00000000001189fc	mov	x20, x1
0000000000118a00	mov	x19, x0
0000000000118a04	mov	w8, #0x1
0000000000118a08	strb	w8, [x0, #0x30]
0000000000118a0c	ldr	x0, [x0, #0x38]
0000000000118a10	ldr	x8, [x0]
0000000000118a14	ldr	x8, [x8, #0x130]
0000000000118a18	blr	x8
0000000000118a1c	cmp	w0, #0x1
0000000000118a20	b.lt	0x118a4c
0000000000118a24	mov	x21, #0x0
0000000000118a28	ldr	x8, [x19]
0000000000118a2c	str	w21, [x8, x21, lsl #2]
0000000000118a30	add	x21, x21, #0x1
0000000000118a34	ldr	x0, [x19, #0x38]
0000000000118a38	ldr	x8, [x0]
0000000000118a3c	ldr	x8, [x8, #0x130]
0000000000118a40	blr	x8
0000000000118a44	cmp	x21, w0, sxtw
0000000000118a48	b.lt	0x118a28
0000000000118a4c	ldr	x0, [x19, #0x38]
0000000000118a50	ldr	x8, [x0]
0000000000118a54	ldr	x8, [x8, #0x138]
0000000000118a58	blr	x8
0000000000118a5c	cmp	w0, #0x1
0000000000118a60	b.lt	0x118a8c
0000000000118a64	mov	x21, #0x0
0000000000118a68	ldr	x8, [x19, #0x18]
0000000000118a6c	str	w21, [x8, x21, lsl #2]
0000000000118a70	add	x21, x21, #0x1
0000000000118a74	ldr	x0, [x19, #0x38]
0000000000118a78	ldr	x8, [x0]
0000000000118a7c	ldr	x8, [x8, #0x138]
0000000000118a80	blr	x8
0000000000118a84	cmp	x21, w0, sxtw
0000000000118a88	b.lt	0x118a68
0000000000118a8c	ldr	x0, [x19, #0x38]
0000000000118a90	ldr	x8, [x0]
0000000000118a94	ldr	x8, [x8, #0x130]
0000000000118a98	blr	x8
0000000000118a9c	sub	w8, w0, #0x1
0000000000118aa0	stp	wzr, w8, [x20, #0x4]
0000000000118aa4	ldr	x0, [x19, #0x38]
0000000000118aa8	ldr	x8, [x0]
0000000000118aac	ldr	x8, [x8, #0x130]
0000000000118ab0	blr	x8
0000000000118ab4	cmp	w0, #0x1
0000000000118ab8	b.lt	0x118afc
0000000000118abc	mov	x21, #0x0
0000000000118ac0	ldr	x22, [x19]
0000000000118ac4	mov	x0, x20
0000000000118ac8	bl	__ZN8csRandomclEv
0000000000118acc	ldr	x8, [x19]
0000000000118ad0	ldr	w9, [x22, x21, lsl #2]
0000000000118ad4	ldr	w10, [x8, w0, sxtw #2]
0000000000118ad8	str	w10, [x22, x21, lsl #2]
0000000000118adc	str	w9, [x8, w0, sxtw #2]
0000000000118ae0	add	x21, x21, #0x1
0000000000118ae4	ldr	x0, [x19, #0x38]
0000000000118ae8	ldr	x8, [x0]
0000000000118aec	ldr	x8, [x8, #0x130]
0000000000118af0	blr	x8
0000000000118af4	cmp	x21, w0, sxtw
0000000000118af8	b.lt	0x118ac0
0000000000118afc	ldr	x0, [x19, #0x38]
0000000000118b00	ldr	x8, [x0]
0000000000118b04	ldr	x8, [x8, #0x138]
0000000000118b08	blr	x8
0000000000118b0c	sub	w8, w0, #0x1
0000000000118b10	stp	wzr, w8, [x20, #0x4]
0000000000118b14	ldr	x0, [x19, #0x38]
0000000000118b18	ldr	x8, [x0]
0000000000118b1c	ldr	x8, [x8, #0x138]
0000000000118b20	blr	x8
0000000000118b24	cmp	w0, #0x1
0000000000118b28	b.lt	0x118b6c
0000000000118b2c	mov	x21, #0x0
0000000000118b30	ldr	x22, [x19, #0x18]
0000000000118b34	mov	x0, x20
0000000000118b38	bl	__ZN8csRandomclEv
0000000000118b3c	ldr	x8, [x19, #0x18]
0000000000118b40	ldr	w9, [x22, x21, lsl #2]
0000000000118b44	ldr	w10, [x8, w0, sxtw #2]
0000000000118b48	str	w10, [x22, x21, lsl #2]
0000000000118b4c	str	w9, [x8, w0, sxtw #2]
0000000000118b50	add	x21, x21, #0x1
0000000000118b54	ldr	x0, [x19, #0x38]
0000000000118b58	ldr	x8, [x0]
0000000000118b5c	ldr	x8, [x8, #0x138]
0000000000118b60	blr	x8
0000000000118b64	cmp	x21, w0, sxtw
0000000000118b68	b.lt	0x118b30
0000000000118b6c	add	x2, x19, #0x18
0000000000118b70	ldr	x0, [x19, #0x38]
0000000000118b74	mov	x1, x19
0000000000118b78	mov	w3, #0x1
0000000000118b7c	ldp	x29, x30, [sp, #0x20]
0000000000118b80	ldp	x20, x19, [sp, #0x10]
0000000000118b84	ldp	x22, x21, [sp], #0x30
0000000000118b88	b	__ZN10ccMolecule7RemapAbERKNSt3__16vectorIiNS0_9allocatorIiEEEEPS5_b
```

### `ccRandomizeAB::RandomizeAllComponentsOfReaction(ccReaction&, csRandom&)`

- **符号原名**：`__ZN13ccRandomizeAB32RandomizeAllComponentsOfReactionER10ccReactionR8csRandom`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
0000000000118920	sub	sp, sp, #0xa0
0000000000118924	stp	x22, x21, [sp, #0x70]
0000000000118928	stp	x20, x19, [sp, #0x80]
000000000011892c	stp	x29, x30, [sp, #0x90]
0000000000118930	add	x29, sp, #0x90
0000000000118934	ldp	x20, x21, [x0, #0xb8]
0000000000118938	cmp	x20, x21
000000000011893c	b.eq	0x1189a8
0000000000118940	mov	x19, x1
0000000000118944	ldr	x1, [x20]
0000000000118948	mov	x0, sp
000000000011894c	bl	__ZN13ccRandomizeABC2ER10ccMolecule
0000000000118950	mov	x0, sp
0000000000118954	mov	x1, x19
0000000000118958	bl	__ZN13ccRandomizeAB7ExecuteER8csRandom
000000000011895c	ldr	x0, [sp, #0x58]
0000000000118960	cbz	x0, 0x11896c
0000000000118964	str	x0, [sp, #0x60]
0000000000118968	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011896c	ldr	x0, [sp, #0x40]
0000000000118970	cbz	x0, 0x11897c
0000000000118974	str	x0, [sp, #0x48]
0000000000118978	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011897c	ldr	x0, [sp, #0x18]
0000000000118980	cbz	x0, 0x11898c
0000000000118984	str	x0, [sp, #0x20]
0000000000118988	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011898c	ldr	x0, [sp]
0000000000118990	cbz	x0, 0x11899c
0000000000118994	str	x0, [sp, #0x8]
0000000000118998	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011899c	add	x20, x20, #0x8
00000000001189a0	cmp	x20, x21
00000000001189a4	b.ne	0x118944
00000000001189a8	ldp	x29, x30, [sp, #0x90]
00000000001189ac	ldp	x20, x19, [sp, #0x80]
00000000001189b0	ldp	x22, x21, [sp, #0x70]
00000000001189b4	add	sp, sp, #0xa0
00000000001189b8	ret
00000000001189bc	mov	x19, x0
00000000001189c0	mov	x0, sp
00000000001189c4	bl	__ZN13ccRandomizeABD1Ev
00000000001189c8	mov	x0, x19
00000000001189cc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccRandomizeAB::ccRandomizeAB(ccMolecule&)`

- **符号原名**：`__ZN13ccRandomizeABC2ER10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
0000000000118bec	stp	x20, x19, [sp, #-0x20]!
0000000000118bf0	stp	x29, x30, [sp, #0x10]
0000000000118bf4	add	x29, sp, #0x10
0000000000118bf8	mov	x20, x1
0000000000118bfc	mov	x19, x0
0000000000118c00	ldr	x8, [x1]
0000000000118c04	ldr	x8, [x8, #0x130]
0000000000118c08	mov	x0, x1
0000000000118c0c	blr	x8
0000000000118c10	sxtw	x1, w0
0000000000118c14	mov	x0, x19
0000000000118c18	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2Em
0000000000118c1c	ldr	x8, [x20]
0000000000118c20	ldr	x8, [x8, #0x138]
0000000000118c24	mov	x0, x20
0000000000118c28	blr	x8
0000000000118c2c	add	x8, x19, #0x18
0000000000118c30	sxtw	x1, w0
0000000000118c34	mov	x0, x8
0000000000118c38	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2Em
0000000000118c3c	strb	wzr, [x19, #0x30]
0000000000118c40	str	x20, [x19, #0x38]
0000000000118c44	movi.2d	v0, #0000000000000000
0000000000118c48	stp	q0, q0, [x19, #0x40]
0000000000118c4c	str	q0, [x19, #0x60]
0000000000118c50	mov	x0, x19
0000000000118c54	ldp	x29, x30, [sp, #0x10]
0000000000118c58	ldp	x20, x19, [sp], #0x20
0000000000118c5c	ret
0000000000118c60	mov	x20, x0
0000000000118c64	ldr	x0, [x19]
0000000000118c68	cbz	x0, 0x118c74
0000000000118c6c	str	x0, [x19, #0x8]
0000000000118c70	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000118c74	mov	x0, x20
0000000000118c78	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccRandomizeAB::Undo()`

- **符号原名**：`__ZN13ccRandomizeAB4UndoEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
0000000000118c88	stp	x20, x19, [sp, #-0x20]!
0000000000118c8c	stp	x29, x30, [sp, #0x10]
0000000000118c90	add	x29, sp, #0x10
0000000000118c94	ldrb	w8, [x0, #0x30]
0000000000118c98	cbz	w8, 0x118cf4
0000000000118c9c	mov	x19, x0
0000000000118ca0	ldr	x0, [x0, #0x38]
0000000000118ca4	ldr	x8, [x0]
0000000000118ca8	ldr	x8, [x8, #0x128]
0000000000118cac	blr	x8
0000000000118cb0	tbnz	w0, #0x0, 0x118cf4
0000000000118cb4	mov	x0, x19
0000000000118cb8	bl	__ZNK13ccRandomizeAB19GetAtomMap_NewToOldEv
0000000000118cbc	ldr	x0, [x19, #0x38]
0000000000118cc0	ldr	x8, [x0]
0000000000118cc4	ldr	x8, [x8, #0x138]
0000000000118cc8	blr	x8
0000000000118ccc	cmp	w0, #0x1
0000000000118cd0	b.lt	0x118cdc
0000000000118cd4	mov	x0, x19
0000000000118cd8	bl	__ZNK13ccRandomizeAB19GetBondMap_NewToOldEv
0000000000118cdc	add	x1, x19, #0x40
0000000000118ce0	add	x2, x19, #0x58
0000000000118ce4	ldr	x0, [x19, #0x38]
0000000000118ce8	mov	w3, #0x1
0000000000118cec	bl	__ZN10ccMolecule7RemapAbERKNSt3__16vectorIiNS0_9allocatorIiEEEEPS5_b
0000000000118cf0	strb	wzr, [x19, #0x30]
0000000000118cf4	ldp	x29, x30, [sp, #0x10]
0000000000118cf8	ldp	x20, x19, [sp], #0x20
0000000000118cfc	ret
```

### `ccRandomizeAB::GetAtomMap_NewToOld() const`

- **符号原名**：`__ZNK13ccRandomizeAB19GetAtomMap_NewToOldEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
0000000000118d00	stp	x20, x19, [sp, #-0x20]!
0000000000118d04	stp	x29, x30, [sp, #0x10]
0000000000118d08	add	x29, sp, #0x10
0000000000118d0c	mov	x19, x0
0000000000118d10	ldp	x8, x9, [x19, #0x40]!
0000000000118d14	cmp	x8, x9
0000000000118d18	b.ne	0x118d68
0000000000118d1c	mov	x20, x0
0000000000118d20	ldp	x9, x8, [x0]
0000000000118d24	sub	x8, x8, x9
0000000000118d28	asr	x1, x8, #2
0000000000118d2c	mov	x0, x19
0000000000118d30	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEm
0000000000118d34	ldp	x8, x9, [x20]
0000000000118d38	subs	x10, x9, x8
0000000000118d3c	b.eq	0x118d68
0000000000118d40	mov	x9, #0x0
0000000000118d44	asr	x11, x10, #2
0000000000118d48	ldr	x10, [x19]
0000000000118d4c	cmp	x11, #0x1
0000000000118d50	csinc	x11, x11, xzr, hi
0000000000118d54	ldrsw	x12, [x8, x9, lsl #2]
0000000000118d58	str	w9, [x10, x12, lsl #2]
0000000000118d5c	add	x9, x9, #0x1
0000000000118d60	cmp	x11, x9
0000000000118d64	b.ne	0x118d54
0000000000118d68	mov	x0, x19
0000000000118d6c	ldp	x29, x30, [sp, #0x10]
0000000000118d70	ldp	x20, x19, [sp], #0x20
0000000000118d74	ret
```

### `ccRandomizeAB::GetBondMap_NewToOld() const`

- **符号原名**：`__ZNK13ccRandomizeAB19GetBondMap_NewToOldEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
0000000000118d78	stp	x20, x19, [sp, #-0x20]!
0000000000118d7c	stp	x29, x30, [sp, #0x10]
0000000000118d80	add	x29, sp, #0x10
0000000000118d84	mov	x19, x0
0000000000118d88	ldp	x8, x9, [x19, #0x58]!
0000000000118d8c	cmp	x8, x9
0000000000118d90	b.ne	0x118de0
0000000000118d94	mov	x20, x0
0000000000118d98	ldp	x9, x8, [x0, #0x18]
0000000000118d9c	sub	x8, x8, x9
0000000000118da0	asr	x1, x8, #2
0000000000118da4	mov	x0, x19
0000000000118da8	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEm
0000000000118dac	ldp	x8, x9, [x20, #0x18]
0000000000118db0	subs	x10, x9, x8
0000000000118db4	b.eq	0x118de0
0000000000118db8	mov	x9, #0x0
0000000000118dbc	asr	x11, x10, #2
0000000000118dc0	ldr	x10, [x19]
0000000000118dc4	cmp	x11, #0x1
0000000000118dc8	csinc	x11, x11, xzr, hi
0000000000118dcc	ldrsw	x12, [x8, x9, lsl #2]
0000000000118dd0	str	w9, [x10, x12, lsl #2]
0000000000118dd4	add	x9, x9, #0x1
0000000000118dd8	cmp	x11, x9
0000000000118ddc	b.ne	0x118dcc
0000000000118de0	mov	x0, x19
0000000000118de4	ldp	x29, x30, [sp, #0x10]
0000000000118de8	ldp	x20, x19, [sp], #0x20
0000000000118dec	ret
```

### `ccRandomizeAB::~ccRandomizeAB()`

- **符号原名**：`__ZN13ccRandomizeABD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
0000000000118b8c	stp	x20, x19, [sp, #-0x20]!
0000000000118b90	stp	x29, x30, [sp, #0x10]
0000000000118b94	add	x29, sp, #0x10
0000000000118b98	mov	x19, x0
0000000000118b9c	ldr	x0, [x0, #0x58]
0000000000118ba0	cbz	x0, 0x118bac
0000000000118ba4	str	x0, [x19, #0x60]
0000000000118ba8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000118bac	ldr	x0, [x19, #0x40]
0000000000118bb0	cbz	x0, 0x118bbc
0000000000118bb4	str	x0, [x19, #0x48]
0000000000118bb8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000118bbc	ldr	x0, [x19, #0x18]
0000000000118bc0	cbz	x0, 0x118bcc
0000000000118bc4	str	x0, [x19, #0x20]
0000000000118bc8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000118bcc	ldr	x0, [x19]
0000000000118bd0	cbz	x0, 0x118bdc
0000000000118bd4	str	x0, [x19, #0x8]
0000000000118bd8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000118bdc	mov	x0, x19
0000000000118be0	ldp	x29, x30, [sp, #0x10]
0000000000118be4	ldp	x20, x19, [sp], #0x20
0000000000118be8	ret
```

### `ccRandomizeAB::RandomizeAllComponentsOfReaction(ccReaction&)`

- **符号原名**：`__ZN13ccRandomizeAB32RandomizeAllComponentsOfReactionER10ccReaction`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
00000000001188d8	sub	sp, sp, #0x30
00000000001188dc	stp	x20, x19, [sp, #0x10]
00000000001188e0	stp	x29, x30, [sp, #0x20]
00000000001188e4	add	x29, sp, #0x20
00000000001188e8	mov	x19, x0
00000000001188ec	mov	x0, #0x0
00000000001188f0	bl	0x889c4c ; symbol stub for: _time
00000000001188f4	adrp	x8, 2112 ; 0x958000
00000000001188f8	ldr	d0, [x8, #0x8c0]
00000000001188fc	stur	d0, [sp, #0x4]
0000000000118900	str	w0, [sp]
0000000000118904	mov	x1, sp
0000000000118908	mov	x0, x19
000000000011890c	bl	__ZN13ccRandomizeAB32RandomizeAllComponentsOfReactionER10ccReactionR8csRandom
0000000000118910	ldp	x29, x30, [sp, #0x20]
0000000000118914	ldp	x20, x19, [sp, #0x10]
0000000000118918	add	sp, sp, #0x30
000000000011891c	ret
```

