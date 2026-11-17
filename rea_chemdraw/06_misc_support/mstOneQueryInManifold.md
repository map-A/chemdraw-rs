# 类反汇编规范：`mstOneQueryInManifold`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `mstOneQueryInManifold::mstOneQueryInManifold(mstOneQueryInManifold const&)` | 77 | Complex |
| `mstOneQueryInManifold::mstOneQueryInManifold()` | 32 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `mstOneQueryInManifold::mstOneQueryInManifold(mstOneQueryInManifold const&)`

- **符号原名**：`__ZN21mstOneQueryInManifoldC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：77 行

```asm
00000000004efe24	stp	x24, x23, [sp, #-0x40]!
00000000004efe28	stp	x22, x21, [sp, #0x10]
00000000004efe2c	stp	x20, x19, [sp, #0x20]
00000000004efe30	stp	x29, x30, [sp, #0x30]
00000000004efe34	add	x29, sp, #0x30
00000000004efe38	mov	x21, x1
00000000004efe3c	mov	x19, x0
00000000004efe40	bl	__ZN16ScreenParametersC1ERKS_
00000000004efe44	ldr	x8, [x21, #0x50]
00000000004efe48	str	x8, [x0, #0x50]
00000000004efe4c	add	x20, x0, #0x58
00000000004efe50	add	x1, x21, #0x58
00000000004efe54	mov	x0, x20
00000000004efe58	bl	__ZN9ccFormulaC2ERKS_
00000000004efe5c	adrp	x23, 1256 ; 0x9d7000
00000000004efe60	add	x23, x23, #0x518
00000000004efe64	add	x8, x23, #0x10
00000000004efe68	str	x8, [x19, #0x58]
00000000004efe6c	ldrh	w8, [x21, #0x148]
00000000004efe70	strh	w8, [x19, #0x148]
00000000004efe74	add	x22, x19, #0x150
00000000004efe78	add	x1, x21, #0x150
00000000004efe7c	mov	x0, x22
00000000004efe80	bl	__ZNSt3__13mapIN2cs15AnalyzedElementEdNS_4lessIS2_EENS_9allocatorINS_4pairIKS2_dEEEEEC2B8ue170006ERKSA_
00000000004efe84	add	x0, x19, #0x168
00000000004efe88	add	x1, x21, #0x168
00000000004efe8c	bl	__ZNSt3__13mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEdNS_4lessIS6_EENS4_INS_4pairIKS6_dEEEEEC2B8ue170006ERKSD_
00000000004efe90	add	x22, x19, #0x180
00000000004efe94	add	x1, x21, #0x180
00000000004efe98	mov	x0, x22
00000000004efe9c	bl	__ZN9ccFormulaC2ERKS_
00000000004efea0	add	x8, x23, #0x10
00000000004efea4	str	x8, [x19, #0x180]
00000000004efea8	ldrh	w8, [x21, #0x270]
00000000004efeac	strh	w8, [x19, #0x270]
00000000004efeb0	add	x23, x19, #0x278
00000000004efeb4	add	x1, x21, #0x278
00000000004efeb8	mov	x0, x23
00000000004efebc	bl	__ZNSt3__13mapIN2cs15AnalyzedElementEdNS_4lessIS2_EENS_9allocatorINS_4pairIKS2_dEEEEEC2B8ue170006ERKSA_
00000000004efec0	add	x0, x19, #0x290
00000000004efec4	add	x1, x21, #0x290
00000000004efec8	bl	__ZNSt3__13mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEdNS_4lessIS6_EENS4_INS_4pairIKS6_dEEEEEC2B8ue170006ERKSD_
00000000004efecc	ldr	w8, [x21, #0x2a8]
00000000004efed0	str	w8, [x19, #0x2a8]
00000000004efed4	mov	x0, x19
00000000004efed8	ldp	x29, x30, [sp, #0x30]
00000000004efedc	ldp	x20, x19, [sp, #0x20]
00000000004efee0	ldp	x22, x21, [sp, #0x10]
00000000004efee4	ldp	x24, x23, [sp], #0x40
00000000004efee8	ret
00000000004efeec	mov	x21, x0
00000000004efef0	ldr	x1, [x19, #0x280]
00000000004efef4	mov	x0, x23
00000000004efef8	bl	__ZNSt3__16__treeINS_12__value_typeIN2cs15AnalyzedElementEdEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004efefc	b	0x4eff04
00000000004eff00	mov	x21, x0
00000000004eff04	mov	x0, x22
00000000004eff08	bl	__ZN9ccFormulaD2Ev
00000000004eff0c	b	0x4eff14
00000000004eff10	mov	x21, x0
00000000004eff14	mov	x0, x20
00000000004eff18	bl	__ZN14ccFormulaQueryD1Ev
00000000004eff1c	b	0x4eff48
00000000004eff20	mov	x21, x0
00000000004eff24	ldr	x1, [x19, #0x158]
00000000004eff28	mov	x0, x22
00000000004eff2c	bl	__ZNSt3__16__treeINS_12__value_typeIN2cs15AnalyzedElementEdEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004eff30	b	0x4eff38
00000000004eff34	mov	x21, x0
00000000004eff38	mov	x0, x20
00000000004eff3c	bl	__ZN9ccFormulaD2Ev
00000000004eff40	b	0x4eff48
00000000004eff44	mov	x21, x0
00000000004eff48	mov	x0, x19
00000000004eff4c	bl	__ZN16ScreenParametersD1Ev
00000000004eff50	mov	x0, x21
00000000004eff54	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `mstOneQueryInManifold::mstOneQueryInManifold()`

- **符号原名**：`__ZN21mstOneQueryInManifoldC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
00000000004f0ae4	stp	x22, x21, [sp, #-0x30]!
00000000004f0ae8	stp	x20, x19, [sp, #0x10]
00000000004f0aec	stp	x29, x30, [sp, #0x20]
00000000004f0af0	add	x29, sp, #0x20
00000000004f0af4	mov	x19, x0
00000000004f0af8	mov	w1, #0x2
00000000004f0afc	mov	w2, #0x0
00000000004f0b00	mov	w3, #0x0
00000000004f0b04	mov	w4, #-0x1
00000000004f0b08	mov	w5, #0x0
00000000004f0b0c	bl	__ZN16ScreenParametersC1E11mstFileTypetiij
00000000004f0b10	str	xzr, [x0, #0x50]
00000000004f0b14	add	x20, x0, #0x58
00000000004f0b18	mov	x0, x20
00000000004f0b1c	bl	__ZN14ccFormulaQueryC1Ev
00000000004f0b20	add	x0, x19, #0x180
00000000004f0b24	bl	__ZN14ccFormulaQueryC1Ev
00000000004f0b28	str	wzr, [x19, #0x2a8]
00000000004f0b2c	mov	x0, x19
00000000004f0b30	ldp	x29, x30, [sp, #0x20]
00000000004f0b34	ldp	x20, x19, [sp, #0x10]
00000000004f0b38	ldp	x22, x21, [sp], #0x30
00000000004f0b3c	ret
00000000004f0b40	mov	x21, x0
00000000004f0b44	mov	x0, x20
00000000004f0b48	bl	__ZN14ccFormulaQueryD1Ev
00000000004f0b4c	b	0x4f0b54
00000000004f0b50	mov	x21, x0
00000000004f0b54	mov	x0, x19
00000000004f0b58	bl	__ZN16ScreenParametersD1Ev
00000000004f0b5c	mov	x0, x21
00000000004f0b60	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

