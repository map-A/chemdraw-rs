# 类反汇编规范：`ccMapperShell`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccMapperShell::~ccMapperShell()` | 25 | Medium |
| `ccMapperShell::ccMapperShell(ccReaction const&, ccReactionStep const*, unsigned short)` | 69 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccMapperShell::ccMapperShell(ccReaction const&, ccReactionStep const*, unsigned short)`

- **符号原名**：`__ZN13ccMapperShellC2ERK10ccReactionPK14ccReactionStept`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：69 行

```asm
000000000003ce44	stp	x24, x23, [sp, #-0x40]!
000000000003ce48	stp	x22, x21, [sp, #0x10]
000000000003ce4c	stp	x20, x19, [sp, #0x20]
000000000003ce50	stp	x29, x30, [sp, #0x30]
000000000003ce54	add	x29, sp, #0x30
000000000003ce58	mov	x21, x3
000000000003ce5c	mov	x22, x2
000000000003ce60	mov	x23, x1
000000000003ce64	mov	x19, x0
000000000003ce68	bl	__ZN9ccGestaltC2Ev
000000000003ce6c	add	x20, x0, #0x188
000000000003ce70	mov	x0, x20
000000000003ce74	bl	__ZN9ccGestaltC2Ev
000000000003ce78	cbz	x22, 0x3cee4
000000000003ce7c	ldr	x8, [x22]
000000000003ce80	cbz	x8, 0x3ce90
000000000003ce84	ldp	x9, x8, [x8]
000000000003ce88	cmp	x9, x8
000000000003ce8c	b.ne	0x3ceb8
000000000003ce90	ldr	x8, [x22, #0x8]
000000000003ce94	cbz	x8, 0x3cea4
000000000003ce98	ldp	x9, x8, [x8]
000000000003ce9c	cmp	x9, x8
000000000003cea0	b.ne	0x3ceb8
000000000003cea4	ldr	x8, [x22, #0x10]
000000000003cea8	cbz	x8, 0x3cee4
000000000003ceac	ldp	x9, x8, [x8]
000000000003ceb0	cmp	x9, x8
000000000003ceb4	b.eq	0x3cee4
000000000003ceb8	ldr	x8, [x22, #0x18]
000000000003cebc	cbz	x8, 0x3cee4
000000000003cec0	ldp	x9, x8, [x8]
000000000003cec4	cmp	x9, x8
000000000003cec8	b.eq	0x3cee4
000000000003cecc	mov	x0, x19
000000000003ced0	mov	x1, x22
000000000003ced4	bl	__ZN9ccGestalt12UseReactantsEPK14ccReactionStep
000000000003ced8	mov	x0, x20
000000000003cedc	mov	x1, x22
000000000003cee0	bl	__ZN9ccGestalt11UseProductsEPK14ccReactionStep
000000000003cee4	mov	w0, #0x548
000000000003cee8	bl	0x889298 ; symbol stub for: __Znwm
000000000003ceec	mov	x24, x0
000000000003cef0	mov	x1, x23
000000000003cef4	mov	x2, x22
000000000003cef8	mov	x3, x19
000000000003cefc	mov	x4, x20
000000000003cf00	mov	x5, x21
000000000003cf04	bl	__ZN13AaMapper_ImplC2ERK10ccReactionPK14ccReactionStepRK9ccGestaltS8_t
000000000003cf08	str	x24, [x19, #0x310]
000000000003cf0c	mov	x0, x19
000000000003cf10	ldp	x29, x30, [sp, #0x30]
000000000003cf14	ldp	x20, x19, [sp, #0x20]
000000000003cf18	ldp	x22, x21, [sp, #0x10]
000000000003cf1c	ldp	x24, x23, [sp], #0x40
000000000003cf20	ret
000000000003cf24	mov	x21, x0
000000000003cf28	mov	x0, x24
000000000003cf2c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000003cf30	b	0x3cf40
000000000003cf34	mov	x21, x0
000000000003cf38	b	0x3cf48
000000000003cf3c	mov	x21, x0
000000000003cf40	mov	x0, x20
000000000003cf44	bl	__ZN9ccGestaltD1Ev
000000000003cf48	mov	x0, x19
000000000003cf4c	bl	__ZN9ccGestaltD1Ev
000000000003cf50	mov	x0, x21
000000000003cf54	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccMapperShell::~ccMapperShell()`

- **符号原名**：`__ZN13ccMapperShellD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
000000000003cdac	stp	x20, x19, [sp, #-0x20]!
000000000003cdb0	stp	x29, x30, [sp, #0x10]
000000000003cdb4	add	x29, sp, #0x10
000000000003cdb8	mov	x19, x0
000000000003cdbc	ldr	x0, [x0, #0x310]
000000000003cdc0	cbz	x0, 0x3cdcc
000000000003cdc4	bl	__ZN13AaMapper_ImplD2Ev
000000000003cdc8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000003cdcc	add	x20, x19, #0x188
000000000003cdd0	add	x0, x19, #0x2f8
000000000003cdd4	ldr	x1, [x19, #0x300]
000000000003cdd8	bl	__ZNSt3__16__treeINS_12__value_typeIi15ccComponentAtomEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
000000000003cddc	add	x0, x19, #0x1e0
000000000003cde0	bl	__ZN10ccMoleculeD1Ev
000000000003cde4	mov	x0, x20
000000000003cde8	bl	__ZN5ccSetD1Ev
000000000003cdec	add	x0, x19, #0x170
000000000003cdf0	ldr	x1, [x19, #0x178]
000000000003cdf4	bl	__ZNSt3__16__treeINS_12__value_typeIi15ccComponentAtomEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
000000000003cdf8	add	x0, x19, #0x58
000000000003cdfc	bl	__ZN10ccMoleculeD1Ev
000000000003ce00	mov	x0, x19
000000000003ce04	ldp	x29, x30, [sp, #0x10]
000000000003ce08	ldp	x20, x19, [sp], #0x20
000000000003ce0c	b	__ZN5ccSetD1Ev
```

