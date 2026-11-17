# 类反汇编规范：`CdxToCcFragPostProcessing`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CdxToCcFragPostProcessing::CdxToCcFragPostProcessing()` | 58 | Complex |
| `CdxToCcFragPostProcessing::~CdxToCcFragPostProcessing()` | 37 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CdxToCcFragPostProcessing::CdxToCcFragPostProcessing()`

- **符号原名**：`__ZN25CdxToCcFragPostProcessingC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：58 行

```asm
0000000000721bc8	stp	x22, x21, [sp, #-0x30]!
0000000000721bcc	stp	x20, x19, [sp, #0x10]
0000000000721bd0	stp	x29, x30, [sp, #0x20]
0000000000721bd4	add	x29, sp, #0x20
0000000000721bd8	mov	x19, x0
0000000000721bdc	mov	x8, x0
0000000000721be0	str	xzr, [x8, #0x8]!
0000000000721be4	str	xzr, [x0, #0x10]
0000000000721be8	str	x8, [x0]
0000000000721bec	strh	wzr, [x0, #0x18]
0000000000721bf0	mov	x8, x0
0000000000721bf4	str	xzr, [x8, #0x28]!
0000000000721bf8	strb	wzr, [x0, #0x1a]
0000000000721bfc	mov	x20, x0
0000000000721c00	str	x8, [x20, #0x20]!
0000000000721c04	str	xzr, [x0, #0x30]
0000000000721c08	add	x21, x0, #0x38
0000000000721c0c	mov	x0, x21
0000000000721c10	mov	w1, #-0x1
0000000000721c14	bl	__ZN5ccSetC1Ei
0000000000721c18	add	x22, x19, #0x90
0000000000721c1c	mov	x0, x22
0000000000721c20	mov	w1, #-0x1
0000000000721c24	bl	__ZN5ccSetC1Ei
0000000000721c28	add	x0, x19, #0xe8
0000000000721c2c	mov	w1, #-0x1
0000000000721c30	bl	__ZN5ccSetC1Ei
0000000000721c34	add	x8, x19, #0x148
0000000000721c38	stp	xzr, xzr, [x19, #0x148]
0000000000721c3c	str	x8, [x19, #0x140]
0000000000721c40	add	x8, x19, #0x158
0000000000721c44	str	xzr, [x19, #0x198]
0000000000721c48	movi.2d	v0, #0000000000000000
0000000000721c4c	stp	q0, q0, [x8]
0000000000721c50	stp	q0, q0, [x8, #0x20]
0000000000721c54	mov	x0, x19
0000000000721c58	ldp	x29, x30, [sp, #0x20]
0000000000721c5c	ldp	x20, x19, [sp, #0x10]
0000000000721c60	ldp	x22, x21, [sp], #0x30
0000000000721c64	ret
0000000000721c68	mov	x8, x22
0000000000721c6c	mov	x22, x0
0000000000721c70	mov	x0, x8
0000000000721c74	bl	__ZN5ccSetD1Ev
0000000000721c78	b	0x721c80
0000000000721c7c	mov	x22, x0
0000000000721c80	mov	x0, x21
0000000000721c84	bl	__ZN5ccSetD1Ev
0000000000721c88	b	0x721c90
0000000000721c8c	mov	x22, x0
0000000000721c90	ldr	x1, [x19, #0x28]
0000000000721c94	mov	x0, x20
0000000000721c98	bl	__ZNSt3__16__treeINS_12__value_typeIiPK7CDXNodeEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
0000000000721c9c	ldr	x1, [x19, #0x8]
0000000000721ca0	mov	x0, x19
0000000000721ca4	bl	__ZNSt3__16__treeINS_12__value_typeIPK7CDXNodeNS_6vectorIPS2_NS_9allocatorIS6_EEEEEENS_19__map_value_compareIS4_SA_NS_4lessIS4_EELb1EEENS7_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
0000000000721ca8	mov	x0, x22
0000000000721cac	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CdxToCcFragPostProcessing::~CdxToCcFragPostProcessing()`

- **符号原名**：`__ZN25CdxToCcFragPostProcessingD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：37 行

```asm
0000000000721cb0	sub	sp, sp, #0x30
0000000000721cb4	stp	x20, x19, [sp, #0x10]
0000000000721cb8	stp	x29, x30, [sp, #0x20]
0000000000721cbc	add	x29, sp, #0x20
0000000000721cc0	mov	x19, x0
0000000000721cc4	add	x8, x0, #0x188
0000000000721cc8	str	x8, [sp, #0x8]
0000000000721ccc	add	x0, sp, #0x8
0000000000721cd0	bl	__ZNSt3__16vectorINS_4pairIiNS0_IiNS_9allocatorIiEEEEEENS2_IS5_EEE16__destroy_vectorclB8ue170006Ev
0000000000721cd4	add	x8, x19, #0x170
0000000000721cd8	str	x8, [sp, #0x8]
0000000000721cdc	add	x0, sp, #0x8
0000000000721ce0	bl	__ZNSt3__16vectorINS_4pairIiNS0_IiNS_9allocatorIiEEEEEENS2_IS5_EEE16__destroy_vectorclB8ue170006Ev
0000000000721ce4	ldr	x0, [x19, #0x158]
0000000000721ce8	cbz	x0, 0x721cf4
0000000000721cec	str	x0, [x19, #0x160]
0000000000721cf0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000721cf4	add	x0, x19, #0x140
0000000000721cf8	ldr	x1, [x19, #0x148]
0000000000721cfc	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000721d00	add	x0, x19, #0xe8
0000000000721d04	bl	__ZN5ccSetD1Ev
0000000000721d08	add	x0, x19, #0x90
0000000000721d0c	bl	__ZN5ccSetD1Ev
0000000000721d10	add	x0, x19, #0x38
0000000000721d14	bl	__ZN5ccSetD1Ev
0000000000721d18	add	x0, x19, #0x20
0000000000721d1c	ldr	x1, [x19, #0x28]
0000000000721d20	bl	__ZNSt3__16__treeINS_12__value_typeIiPK7CDXNodeEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
0000000000721d24	ldr	x1, [x19, #0x8]
0000000000721d28	mov	x0, x19
0000000000721d2c	bl	__ZNSt3__16__treeINS_12__value_typeIPK7CDXNodeNS_6vectorIPS2_NS_9allocatorIS6_EEEEEENS_19__map_value_compareIS4_SA_NS_4lessIS4_EELb1EEENS7_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
0000000000721d30	mov	x0, x19
0000000000721d34	ldp	x29, x30, [sp, #0x20]
0000000000721d38	ldp	x20, x19, [sp, #0x10]
0000000000721d3c	add	sp, sp, #0x30
0000000000721d40	ret
```

