# 类反汇编规范：`CDXChemProp`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase/CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXChemProp::~CDXChemProp()` | 16 | Medium |
| `CDXChemProp::CDXChemProp(unsigned short, CDXString)` | 42 | Complex |
| `CDXChemProp::~CDXChemProp()` | 16 | Medium |
| `CDXChemProp::CDXChemProp(unsigned short, CDXString)` | 42 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXChemProp::CDXChemProp(unsigned short, CDXString)`

- **符号原名**：`__ZN11CDXChemPropC2Et9CDXString`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：42 行

```asm
0000000000418f8c	stp	x22, x21, [sp, #-0x30]!
0000000000418f90	stp	x20, x19, [sp, #0x10]
0000000000418f94	stp	x29, x30, [sp, #0x20]
0000000000418f98	add	x29, sp, #0x20
0000000000418f9c	mov	x21, x2
0000000000418fa0	mov	x20, x0
0000000000418fa4	mov	x19, x0
0000000000418fa8	strh	w1, [x19], #0x8
0000000000418fac	ldrsb	w8, [x2, #0x17]
0000000000418fb0	tbnz	w8, #0x1f, 0x418fc8
0000000000418fb4	ldr	q0, [x21]
0000000000418fb8	ldr	x8, [x21, #0x10]
0000000000418fbc	str	x8, [x19, #0x10]
0000000000418fc0	str	q0, [x19]
0000000000418fc4	b	0x418fd4
0000000000418fc8	ldp	x1, x2, [x21]
0000000000418fcc	mov	x0, x19
0000000000418fd0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000418fd4	mov	x0, x20
0000000000418fd8	str	xzr, [x0, #0x20]!
0000000000418fdc	stp	xzr, xzr, [x0, #0x8]
0000000000418fe0	ldp	x1, x2, [x21, #0x18]
0000000000418fe4	sub	x8, x2, x1
0000000000418fe8	asr	x8, x8, #1
0000000000418fec	mov	x9, #0x6db7
0000000000418ff0	movk	x9, #0xb6db, lsl #16
0000000000418ff4	movk	x9, #0xdb6d, lsl #32
0000000000418ff8	movk	x9, #0x6db6, lsl #48
0000000000418ffc	mul	x3, x8, x9
0000000000419000	bl	__ZNSt3__16vectorI8CDXStyleNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
0000000000419004	mov	x0, x20
0000000000419008	ldp	x29, x30, [sp, #0x20]
000000000041900c	ldp	x20, x19, [sp, #0x10]
0000000000419010	ldp	x22, x21, [sp], #0x30
0000000000419014	ret
0000000000419018	mov	x21, x0
000000000041901c	ldrsb	w8, [x20, #0x1f]
0000000000419020	tbz	w8, #0x1f, 0x41902c
0000000000419024	ldr	x0, [x19]
0000000000419028	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000041902c	mov	x0, x21
0000000000419030	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDXChemProp::CDXChemProp(unsigned short, CDXString)`

- **符号原名**：`__ZN11CDXChemPropC2Et9CDXString`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
0000000000375d88	stp	x22, x21, [sp, #-0x30]!
0000000000375d8c	stp	x20, x19, [sp, #0x10]
0000000000375d90	stp	x29, x30, [sp, #0x20]
0000000000375d94	add	x29, sp, #0x20
0000000000375d98	mov	x21, x2
0000000000375d9c	mov	x20, x0
0000000000375da0	mov	x19, x0
0000000000375da4	strh	w1, [x19], #0x8
0000000000375da8	ldrsb	w8, [x2, #0x17]
0000000000375dac	tbnz	w8, #0x1f, 0x375dc4
0000000000375db0	ldr	q0, [x21]
0000000000375db4	ldr	x8, [x21, #0x10]
0000000000375db8	str	x8, [x19, #0x10]
0000000000375dbc	str	q0, [x19]
0000000000375dc0	b	0x375dd0
0000000000375dc4	ldp	x1, x2, [x21]
0000000000375dc8	mov	x0, x19
0000000000375dcc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000375dd0	mov	x0, x20
0000000000375dd4	str	xzr, [x0, #0x20]!
0000000000375dd8	stp	xzr, xzr, [x0, #0x8]
0000000000375ddc	ldp	x1, x2, [x21, #0x18]
0000000000375de0	sub	x8, x2, x1
0000000000375de4	asr	x8, x8, #1
0000000000375de8	mov	x9, #0x6db7
0000000000375dec	movk	x9, #0xb6db, lsl #16
0000000000375df0	movk	x9, #0xdb6d, lsl #32
0000000000375df4	movk	x9, #0x6db6, lsl #48
0000000000375df8	mul	x3, x8, x9
0000000000375dfc	bl	__ZNSt3__16vectorI8CDXStyleNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
0000000000375e00	mov	x0, x20
0000000000375e04	ldp	x29, x30, [sp, #0x20]
0000000000375e08	ldp	x20, x19, [sp, #0x10]
0000000000375e0c	ldp	x22, x21, [sp], #0x30
0000000000375e10	ret
0000000000375e14	mov	x21, x0
0000000000375e18	ldrsb	w8, [x20, #0x1f]
0000000000375e1c	tbz	w8, #0x1f, 0x375e28
0000000000375e20	ldr	x0, [x19]
0000000000375e24	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000375e28	mov	x0, x21
0000000000375e2c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXChemProp::~CDXChemProp()`

- **符号原名**：`__ZN11CDXChemPropD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
0000000000415fc4	stp	x20, x19, [sp, #-0x20]!
0000000000415fc8	stp	x29, x30, [sp, #0x10]
0000000000415fcc	add	x29, sp, #0x10
0000000000415fd0	mov	x19, x0
0000000000415fd4	ldr	x0, [x0, #0x20]
0000000000415fd8	cbz	x0, 0x415fe4
0000000000415fdc	str	x0, [x19, #0x28]
0000000000415fe0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000415fe4	ldrsb	w8, [x19, #0x1f]
0000000000415fe8	tbz	w8, #0x1f, 0x415ff4
0000000000415fec	ldr	x0, [x19, #0x8]
0000000000415ff0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000415ff4	mov	x0, x19
0000000000415ff8	ldp	x29, x30, [sp, #0x10]
0000000000415ffc	ldp	x20, x19, [sp], #0x20
0000000000416000	ret
```

### `CDXChemProp::~CDXChemProp()`

- **符号原名**：`__ZN11CDXChemPropD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
0000000000373220	stp	x20, x19, [sp, #-0x20]!
0000000000373224	stp	x29, x30, [sp, #0x10]
0000000000373228	add	x29, sp, #0x10
000000000037322c	mov	x19, x0
0000000000373230	ldr	x0, [x0, #0x20]
0000000000373234	cbz	x0, 0x373240
0000000000373238	str	x0, [x19, #0x28]
000000000037323c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000373240	ldrsb	w8, [x19, #0x1f]
0000000000373244	tbz	w8, #0x1f, 0x373250
0000000000373248	ldr	x0, [x19, #0x8]
000000000037324c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000373250	mov	x0, x19
0000000000373254	ldp	x29, x30, [sp, #0x10]
0000000000373258	ldp	x20, x19, [sp], #0x20
000000000037325c	ret
```

