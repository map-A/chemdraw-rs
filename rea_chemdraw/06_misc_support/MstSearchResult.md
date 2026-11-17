# 类反汇编规范：`MstSearchResult`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MstSearchResult::operator==(MstSearchResult const&) const` | 22 | Medium |
| `MstSearchResult::~MstSearchResult()` | 16 | Medium |
| `MstSearchResult::MstSearchResult(MolQuery const&)` | 62 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MstSearchResult::MstSearchResult(MolQuery const&)`

- **符号原名**：`__ZN15MstSearchResultC2ERK8MolQuery`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：62 行

```asm
00000000003096d0	sub	sp, sp, #0x50
00000000003096d4	stp	x22, x21, [sp, #0x20]
00000000003096d8	stp	x20, x19, [sp, #0x30]
00000000003096dc	stp	x29, x30, [sp, #0x40]
00000000003096e0	add	x29, sp, #0x40
00000000003096e4	mov	x19, x0
00000000003096e8	bl	__ZN8MolQueryC1ERKS_
00000000003096ec	mov	x20, x0
00000000003096f0	stp	xzr, xzr, [x20, #0x60]!
00000000003096f4	str	xzr, [x20, #0x10]
00000000003096f8	add	x0, x20, #0x20
00000000003096fc	mov	w1, #0x1
0000000000309700	bl	__ZN11csSetVectorC1Ei
0000000000309704	ldr	x1, [x19, #0x20]
0000000000309708	mov	x0, sp
000000000030970c	mov	w2, #0x0
0000000000309710	mov	w3, #0x0
0000000000309714	mov	w4, #0x1
0000000000309718	mov	x5, #0x0
000000000030971c	bl	__ZN15ccCanonicalCodeC1ERK20ccMoleculeOrReactionjtbPKNSt3__13mapIPK10ccMolecule10ccSetArrayNS3_4lessIS7_EENS3_9allocatorINS3_4pairIKS7_S8_EEEEEE
0000000000309720	mov	x0, sp
0000000000309724	bl	__ZNK10ccSerCtOut20BinaryRepresentationEv
0000000000309728	cmp	x20, x0
000000000030972c	b.eq	0x309740
0000000000309730	ldp	x1, x2, [x0]
0000000000309734	sub	x3, x2, x1
0000000000309738	mov	x0, x20
000000000030973c	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEE18__assign_with_sizeB8ue170006IPhS5_EEvT_T0_l
0000000000309740	mov	x0, sp
0000000000309744	bl	__ZN10ccSerCtOutD2Ev
0000000000309748	mov	x0, x19
000000000030974c	mov	x1, #0x0
0000000000309750	mov	w2, #0x1
0000000000309754	bl	__ZN8MolQuery6SetMolEPK20ccMoleculeOrReaction17TransferOwnership
0000000000309758	add	x0, x19, #0x78
000000000030975c	bl	0x889c4c ; symbol stub for: _time
0000000000309760	mov	x0, x19
0000000000309764	ldp	x29, x30, [sp, #0x40]
0000000000309768	ldp	x20, x19, [sp, #0x30]
000000000030976c	ldp	x22, x21, [sp, #0x20]
0000000000309770	add	sp, sp, #0x50
0000000000309774	ret
0000000000309778	b	0x309794
000000000030977c	mov	x21, x0
0000000000309780	b	0x3097a8
0000000000309784	mov	x21, x0
0000000000309788	mov	x0, sp
000000000030978c	bl	__ZN10ccSerCtOutD2Ev
0000000000309790	b	0x309798
0000000000309794	mov	x21, x0
0000000000309798	ldr	x0, [x19, #0x88]
000000000030979c	cbz	x0, 0x3097a8
00000000003097a0	str	x0, [x19, #0x90]
00000000003097a4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003097a8	ldr	x0, [x20]
00000000003097ac	cbz	x0, 0x3097b8
00000000003097b0	str	x0, [x19, #0x68]
00000000003097b4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003097b8	mov	x0, x19
00000000003097bc	bl	__ZN8MolQueryD1Ev
00000000003097c0	mov	x0, x21
00000000003097c4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MstSearchResult::operator==(MstSearchResult const&) const`

- **符号原名**：`__ZNK15MstSearchResulteqERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
0000000000308d80	stp	x20, x19, [sp, #-0x20]!
0000000000308d84	stp	x29, x30, [sp, #0x10]
0000000000308d88	add	x29, sp, #0x10
0000000000308d8c	mov	x19, x1
0000000000308d90	mov	x20, x0
0000000000308d94	ldp	x0, x8, [x0, #0x60]
0000000000308d98	sub	x2, x8, x0
0000000000308d9c	ldp	x1, x8, [x1, #0x60]
0000000000308da0	sub	x8, x8, x1
0000000000308da4	cmp	x2, x8
0000000000308da8	b.ne	0x308db4
0000000000308dac	bl	0x88967c ; symbol stub for: _memcmp
0000000000308db0	cbz	w0, 0x308dc4
0000000000308db4	mov	w0, #0x0
0000000000308db8	ldp	x29, x30, [sp, #0x10]
0000000000308dbc	ldp	x20, x19, [sp], #0x20
0000000000308dc0	ret
0000000000308dc4	mov	x0, x20
0000000000308dc8	mov	x1, x19
0000000000308dcc	ldp	x29, x30, [sp, #0x10]
0000000000308dd0	ldp	x20, x19, [sp], #0x20
0000000000308dd4	b	__ZNK8MolQueryeqERKS_
```

### `MstSearchResult::~MstSearchResult()`

- **符号原名**：`__ZN15MstSearchResultD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
0000000000308dd8	stp	x20, x19, [sp, #-0x20]!
0000000000308ddc	stp	x29, x30, [sp, #0x10]
0000000000308de0	add	x29, sp, #0x10
0000000000308de4	mov	x19, x0
0000000000308de8	ldr	x0, [x0, #0x88]
0000000000308dec	cbz	x0, 0x308df8
0000000000308df0	str	x0, [x19, #0x90]
0000000000308df4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000308df8	ldr	x0, [x19, #0x60]
0000000000308dfc	cbz	x0, 0x308e08
0000000000308e00	str	x0, [x19, #0x68]
0000000000308e04	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000308e08	mov	x0, x19
0000000000308e0c	ldp	x29, x30, [sp, #0x10]
0000000000308e10	ldp	x20, x19, [sp], #0x20
0000000000308e14	b	__ZN8MolQueryD1Ev
```

