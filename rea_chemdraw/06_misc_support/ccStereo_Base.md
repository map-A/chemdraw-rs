# 类反汇编规范：`ccStereo_Base`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccStereo_Base::~ccStereo_Base()` | 17 | Medium |
| `ccStereo_Base::~ccStereo_Base()` | 1 | Trivial/Inline |
| `ccStereo_Base::~ccStereo_Base()` | 1 | Trivial/Inline |
| `ccStereo_Base::ccStereo_Base(ccStereoType, int, int, int, int, int, ccStereoCode)` | 11 | Medium |
| `ccStereo_Base::Init(ccStereoType, int, ccMolecule const*, ccRingInfo const*, ccStereoCode)` | 8 | Medium |
| `ccStereo_Base::operator=(ccStereo_Base const&)` | 39 | Complex |
| `ccStereo_Base::SetError(ccErr*)` | 29 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccStereo_Base::operator=(ccStereo_Base const&)`

- **符号原名**：`__ZN13ccStereo_BaseaSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：39 行

```asm
0000000000137458	stp	x22, x21, [sp, #-0x30]!
000000000013745c	stp	x20, x19, [sp, #0x10]
0000000000137460	stp	x29, x30, [sp, #0x20]
0000000000137464	add	x29, sp, #0x20
0000000000137468	mov	x19, x0
000000000013746c	ldr	x8, [x1, #0x28]
0000000000137470	str	x8, [x0, #0x28]
0000000000137474	ldur	d0, [x1, #0x1c]
0000000000137478	stur	d0, [x0, #0x1c]
000000000013747c	ldrb	w8, [x1, #0x31]
0000000000137480	strb	w8, [x0, #0x31]
0000000000137484	ldr	w8, [x1, #0x8]
0000000000137488	str	w8, [x0, #0x8]
000000000013748c	ldr	w8, [x1, #0xc]
0000000000137490	str	w8, [x0, #0xc]
0000000000137494	ldr	w8, [x1, #0x10]
0000000000137498	str	w8, [x0, #0x10]
000000000013749c	ldur	d0, [x1, #0x14]
00000000001374a0	stur	d0, [x0, #0x14]
00000000001374a4	ldr	x21, [x1, #0x40]
00000000001374a8	cbz	x21, 0x1374c4
00000000001374ac	mov	w0, #0x18
00000000001374b0	bl	0x889298 ; symbol stub for: __Znwm
00000000001374b4	mov	x20, x0
00000000001374b8	mov	x1, x21
00000000001374bc	bl	__ZN6ccErr2C1ERKS_
00000000001374c0	b	0x1374c8
00000000001374c4	mov	x20, #0x0
00000000001374c8	str	x20, [x19, #0x40]
00000000001374cc	mov	x0, x19
00000000001374d0	ldp	x29, x30, [sp, #0x20]
00000000001374d4	ldp	x20, x19, [sp, #0x10]
00000000001374d8	ldp	x22, x21, [sp], #0x30
00000000001374dc	ret
00000000001374e0	mov	x19, x0
00000000001374e4	mov	x0, x20
00000000001374e8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001374ec	mov	x0, x19
00000000001374f0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccStereo_Base::SetError(ccErr*)`

- **符号原名**：`__ZN13ccStereo_Base8SetErrorEP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
00000000001374f4	stp	x22, x21, [sp, #-0x30]!
00000000001374f8	stp	x20, x19, [sp, #0x10]
00000000001374fc	stp	x29, x30, [sp, #0x20]
0000000000137500	add	x29, sp, #0x20
0000000000137504	mov	x19, x1
0000000000137508	ldr	x20, [x0, #0x40]
000000000013750c	cbnz	x20, 0x13752c
0000000000137510	mov	x21, x0
0000000000137514	mov	w0, #0x18
0000000000137518	bl	0x889298 ; symbol stub for: __Znwm
000000000013751c	mov	x20, x0
0000000000137520	mov	x1, #0x0
0000000000137524	bl	__ZN6ccErr2C1EP5ccErr
0000000000137528	str	x20, [x21, #0x40]
000000000013752c	ldr	x0, [x20, #0x10]
0000000000137530	cbz	x0, 0x137540
0000000000137534	ldr	x8, [x0]
0000000000137538	ldr	x8, [x8, #0x8]
000000000013753c	blr	x8
0000000000137540	str	x19, [x20, #0x10]
0000000000137544	ldp	x29, x30, [sp, #0x20]
0000000000137548	ldp	x20, x19, [sp, #0x10]
000000000013754c	ldp	x22, x21, [sp], #0x30
0000000000137550	ret
0000000000137554	mov	x19, x0
0000000000137558	mov	x0, x20
000000000013755c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000137560	mov	x0, x19
0000000000137564	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccStereo_Base::~ccStereo_Base()`

- **符号原名**：`__ZN13ccStereo_BaseD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
00000000001361a8	stp	x20, x19, [sp, #-0x20]!
00000000001361ac	stp	x29, x30, [sp, #0x10]
00000000001361b0	add	x29, sp, #0x10
00000000001361b4	mov	x19, x0
00000000001361b8	adrp	x8, 2187 ; 0x9c1000
00000000001361bc	add	x8, x8, #0x320
00000000001361c0	str	x8, [x0]
00000000001361c4	ldr	x0, [x0, #0x40]
00000000001361c8	cbz	x0, 0x1361d8
00000000001361cc	ldr	x8, [x0]
00000000001361d0	ldr	x8, [x8, #0x8]
00000000001361d4	blr	x8
00000000001361d8	str	xzr, [x19, #0x40]
00000000001361dc	mov	x0, x19
00000000001361e0	ldp	x29, x30, [sp, #0x10]
00000000001361e4	ldp	x20, x19, [sp], #0x20
00000000001361e8	ret
```

### `ccStereo_Base::ccStereo_Base(ccStereoType, int, int, int, int, int, ccStereoCode)`

- **符号原名**：`__ZN13ccStereo_BaseC2E12ccStereoTypeiiiii12ccStereoCode`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
000000000013740c	adrp	x8, 2186 ; 0x9c1000
0000000000137410	add	x8, x8, #0x320
0000000000137414	str	x8, [x0]
0000000000137418	stp	w1, w2, [x0, #0x18]
000000000013741c	str	xzr, [x0, #0x28]
0000000000137420	stp	xzr, xzr, [x0, #0x38]
0000000000137424	strh	wzr, [x0, #0x30]
0000000000137428	str	w7, [x0, #0x20]
000000000013742c	stp	w3, w4, [x0, #0x8]
0000000000137430	stp	w5, w6, [x0, #0x10]
0000000000137434	ret
```

### `ccStereo_Base::Init(ccStereoType, int, ccMolecule const*, ccRingInfo const*, ccStereoCode)`

- **符号原名**：`__ZN13ccStereo_Base4InitE12ccStereoTypeiPK10ccMoleculePK10ccRingInfo12ccStereoCode`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
0000000000137438	stp	w1, w2, [x0, #0x18]
000000000013743c	str	x3, [x0, #0x28]
0000000000137440	strh	wzr, [x0, #0x30]
0000000000137444	str	wzr, [x0, #0x20]
0000000000137448	mov	x8, #-0x1
000000000013744c	stp	x8, x8, [x0, #0x8]
0000000000137450	stp	x4, xzr, [x0, #0x38]
0000000000137454	ret
```

