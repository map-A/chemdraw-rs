# 类反汇编规范：`MDLConnTab3DFeature`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLConnTab3DFeature::~MDLConnTab3DFeature()` | 20 | Medium |
| `MDLConnTab3DFeature::MDLConnTab3DFeature(MDLConnTab3DFeature const&)` | 61 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLConnTab3DFeature::MDLConnTab3DFeature(MDLConnTab3DFeature const&)`

- **符号原名**：`__ZN19MDLConnTab3DFeatureC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：61 行

```asm
000000000018ae48	stp	x22, x21, [sp, #-0x30]!
000000000018ae4c	stp	x20, x19, [sp, #0x10]
000000000018ae50	stp	x29, x30, [sp, #0x20]
000000000018ae54	add	x29, sp, #0x20
000000000018ae58	mov	x21, x1
000000000018ae5c	mov	x19, x0
000000000018ae60	ldr	x8, [x1]
000000000018ae64	mov	x20, x0
000000000018ae68	str	x8, [x20], #0x8
000000000018ae6c	ldrsb	w8, [x1, #0x1f]
000000000018ae70	tbnz	w8, #0x1f, 0x18ae8c
000000000018ae74	add	x8, x21, #0x8
000000000018ae78	ldr	q0, [x8]
000000000018ae7c	ldr	x8, [x8, #0x10]
000000000018ae80	str	x8, [x20, #0x10]
000000000018ae84	str	q0, [x20]
000000000018ae88	b	0x18ae98
000000000018ae8c	ldp	x1, x2, [x21, #0x8]
000000000018ae90	mov	x0, x20
000000000018ae94	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000018ae98	add	x22, x19, #0x20
000000000018ae9c	ldrsb	w8, [x21, #0x37]
000000000018aea0	tbnz	w8, #0x1f, 0x18aebc
000000000018aea4	add	x8, x21, #0x20
000000000018aea8	ldr	q0, [x8]
000000000018aeac	ldr	x8, [x8, #0x10]
000000000018aeb0	str	x8, [x22, #0x10]
000000000018aeb4	str	q0, [x22]
000000000018aeb8	b	0x18aec8
000000000018aebc	ldp	x1, x2, [x21, #0x20]
000000000018aec0	mov	x0, x22
000000000018aec4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000018aec8	mov	x0, x19
000000000018aecc	str	xzr, [x0, #0x38]!
000000000018aed0	stp	xzr, xzr, [x0, #0x8]
000000000018aed4	ldp	x1, x2, [x21, #0x38]
000000000018aed8	sub	x8, x2, x1
000000000018aedc	asr	x3, x8, #2
000000000018aee0	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
000000000018aee4	ldr	q0, [x21, #0x50]
000000000018aee8	ldrb	w8, [x21, #0x60]
000000000018aeec	strb	w8, [x19, #0x60]
000000000018aef0	str	q0, [x19, #0x50]
000000000018aef4	mov	x0, x19
000000000018aef8	ldp	x29, x30, [sp, #0x20]
000000000018aefc	ldp	x20, x19, [sp, #0x10]
000000000018af00	ldp	x22, x21, [sp], #0x30
000000000018af04	ret
000000000018af08	mov	x21, x0
000000000018af0c	b	0x18af24
000000000018af10	mov	x21, x0
000000000018af14	ldrsb	w8, [x19, #0x37]
000000000018af18	tbz	w8, #0x1f, 0x18af24
000000000018af1c	ldr	x0, [x22]
000000000018af20	bl	0x889280 ; symbol stub for: __ZdlPv
000000000018af24	ldrsb	w8, [x19, #0x1f]
000000000018af28	tbz	w8, #0x1f, 0x18af34
000000000018af2c	ldr	x0, [x20]
000000000018af30	bl	0x889280 ; symbol stub for: __ZdlPv
000000000018af34	mov	x0, x21
000000000018af38	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLConnTab3DFeature::~MDLConnTab3DFeature()`

- **符号原名**：`__ZN19MDLConnTab3DFeatureD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
00000000001713e4	stp	x20, x19, [sp, #-0x20]!
00000000001713e8	stp	x29, x30, [sp, #0x10]
00000000001713ec	add	x29, sp, #0x10
00000000001713f0	mov	x19, x0
00000000001713f4	ldr	x0, [x0, #0x38]
00000000001713f8	cbz	x0, 0x171404
00000000001713fc	str	x0, [x19, #0x40]
0000000000171400	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000171404	ldrsb	w8, [x19, #0x37]
0000000000171408	tbz	w8, #0x1f, 0x171414
000000000017140c	ldr	x0, [x19, #0x20]
0000000000171410	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000171414	ldrsb	w8, [x19, #0x1f]
0000000000171418	tbz	w8, #0x1f, 0x171424
000000000017141c	ldr	x0, [x19, #0x8]
0000000000171420	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000171424	mov	x0, x19
0000000000171428	ldp	x29, x30, [sp, #0x10]
000000000017142c	ldp	x20, x19, [sp], #0x20
0000000000171430	ret
```

