# 类反汇编规范：`ccStereo_sp2`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccStereo_sp2::ccStereo_sp2(ccMolecule const&, int, ccStereoCode)` | 1 | Trivial/Inline |
| `ccStereo_sp2::ccStereo_sp2(ccMolecule const&, int, ccRingInfo const*)` | 49 | Complex |
| `ccStereo_sp2::ccStereo_sp2(ccMolecule const&, int, ccRingInfo const*)` | 1 | Trivial/Inline |
| `ccStereo_sp2::ccStereo_sp2(ccMolecule const&, int, ccStereoCode)` | 44 | Complex |
| `ccStereo_sp2::~ccStereo_sp2()` | 17 | Medium |
| `ccStereo_sp2::~ccStereo_sp2()` | 16 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccStereo_sp2::ccStereo_sp2(ccMolecule const&, int, ccRingInfo const*)`

- **符号原名**：`__ZN12ccStereo_sp2C2ERK10ccMoleculeiPK10ccRingInfo`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：49 行

```asm
000000000013c368	stp	x20, x19, [sp, #-0x20]!
000000000013c36c	stp	x29, x30, [sp, #0x10]
000000000013c370	add	x29, sp, #0x10
000000000013c374	mov	x19, x0
000000000013c378	mov	w8, #0x2
000000000013c37c	stp	w8, w2, [x0, #0x18]
000000000013c380	str	x1, [x0, #0x28]
000000000013c384	strh	wzr, [x0, #0x30]
000000000013c388	mov	x8, #-0x1
000000000013c38c	str	x8, [x0, #0x10]
000000000013c390	stp	x3, xzr, [x0, #0x38]
000000000013c394	strb	wzr, [x0, #0x54]
000000000013c398	str	wzr, [x0, #0x50]
000000000013c39c	movi.2d	v0, #0xffffffffffffffff
000000000013c3a0	str	d0, [x0, #0x48]
000000000013c3a4	adrp	x9, 2181 ; 0x9c1000
000000000013c3a8	add	x9, x9, #0x3b8
000000000013c3ac	add	x9, x9, #0x10
000000000013c3b0	stp	x9, x8, [x0]
000000000013c3b4	str	wzr, [x0, #0x20]
000000000013c3b8	ldr	x8, [x1]
000000000013c3bc	ldr	x8, [x8, #0x1a8]
000000000013c3c0	mov	x0, x1
000000000013c3c4	mov	x1, x2
000000000013c3c8	blr	x8
000000000013c3cc	ldr	w8, [x0, #0x1c]
000000000013c3d0	cmp	w8, #0x2
000000000013c3d4	b.ne	0x13c3ec
000000000013c3d8	mov	x0, x19
000000000013c3dc	bl	__ZN17ccStereoModel_Dbd28DefineDoubleBondSubstituentsEv
000000000013c3e0	mov	x0, x19
000000000013c3e4	bl	__ZN17ccStereoModel_Dbd14PerceiveParityEv
000000000013c3e8	str	w0, [x19, #0x20]
000000000013c3ec	mov	x0, x19
000000000013c3f0	ldp	x29, x30, [sp, #0x10]
000000000013c3f4	ldp	x20, x19, [sp], #0x20
000000000013c3f8	ret
000000000013c3fc	mov	x20, x0
000000000013c400	adrp	x8, 2181 ; 0x9c1000
000000000013c404	add	x8, x8, #0x320
000000000013c408	str	x8, [x19]
000000000013c40c	ldr	x0, [x19, #0x40]
000000000013c410	cbz	x0, 0x13c420
000000000013c414	ldr	x8, [x0]
000000000013c418	ldr	x8, [x8, #0x8]
000000000013c41c	blr	x8
000000000013c420	str	xzr, [x19, #0x40]
000000000013c424	mov	x0, x20
000000000013c428	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccStereo_sp2::ccStereo_sp2(ccMolecule const&, int, ccStereoCode)`

- **符号原名**：`__ZN12ccStereo_sp2C2ERK10ccMoleculei12ccStereoCode`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
000000000013c430	stp	x22, x21, [sp, #-0x30]!
000000000013c434	stp	x20, x19, [sp, #0x10]
000000000013c438	stp	x29, x30, [sp, #0x20]
000000000013c43c	add	x29, sp, #0x20
000000000013c440	mov	x20, x3
000000000013c444	mov	x22, x2
000000000013c448	mov	x21, x1
000000000013c44c	mov	x19, x0
000000000013c450	mov	w8, #0x2
000000000013c454	stp	w8, w2, [x0, #0x18]
000000000013c458	str	x1, [x0, #0x28]
000000000013c45c	stp	xzr, xzr, [x0, #0x38]
000000000013c460	strh	wzr, [x0, #0x30]
000000000013c464	str	wzr, [x0, #0x20]
000000000013c468	mov	x8, #-0x1
000000000013c46c	str	x8, [x0, #0x10]
000000000013c470	str	wzr, [x0, #0x50]
000000000013c474	strb	wzr, [x0, #0x54]
000000000013c478	movi.2d	v0, #0xffffffffffffffff
000000000013c47c	str	d0, [x0, #0x48]
000000000013c480	adrp	x9, 2181 ; 0x9c1000
000000000013c484	add	x9, x9, #0x3b8
000000000013c488	add	x9, x9, #0x10
000000000013c48c	stp	x9, x8, [x0]
000000000013c490	bl	__ZN17ccStereoModel_Dbd28DefineDoubleBondSubstituentsEv
000000000013c494	stp	w22, w20, [x19, #0x1c]
000000000013c498	str	x21, [x19, #0x28]
000000000013c49c	mov	x0, x19
000000000013c4a0	ldp	x29, x30, [sp, #0x20]
000000000013c4a4	ldp	x20, x19, [sp, #0x10]
000000000013c4a8	ldp	x22, x21, [sp], #0x30
000000000013c4ac	ret
000000000013c4b0	mov	x20, x0
000000000013c4b4	adrp	x8, 2181 ; 0x9c1000
000000000013c4b8	add	x8, x8, #0x320
000000000013c4bc	str	x8, [x19]
000000000013c4c0	ldr	x0, [x19, #0x40]
000000000013c4c4	cbz	x0, 0x13c4d4
000000000013c4c8	ldr	x8, [x0]
000000000013c4cc	ldr	x8, [x8, #0x8]
000000000013c4d0	blr	x8
000000000013c4d4	str	xzr, [x19, #0x40]
000000000013c4d8	mov	x0, x20
000000000013c4dc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccStereo_sp2::~ccStereo_sp2()`

- **符号原名**：`__ZN12ccStereo_sp2D1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
000000000013e87c	stp	x20, x19, [sp, #-0x20]!
000000000013e880	stp	x29, x30, [sp, #0x10]
000000000013e884	add	x29, sp, #0x10
000000000013e888	mov	x19, x0
000000000013e88c	adrp	x8, 2179 ; 0x9c1000
000000000013e890	add	x8, x8, #0x320
000000000013e894	str	x8, [x0]
000000000013e898	ldr	x0, [x0, #0x40]
000000000013e89c	cbz	x0, 0x13e8ac
000000000013e8a0	ldr	x8, [x0]
000000000013e8a4	ldr	x8, [x8, #0x8]
000000000013e8a8	blr	x8
000000000013e8ac	str	xzr, [x19, #0x40]
000000000013e8b0	mov	x0, x19
000000000013e8b4	ldp	x29, x30, [sp, #0x10]
000000000013e8b8	ldp	x20, x19, [sp], #0x20
000000000013e8bc	ret
```

### `ccStereo_sp2::~ccStereo_sp2()`

- **符号原名**：`__ZN12ccStereo_sp2D0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000001470e0	stp	x20, x19, [sp, #-0x20]!
00000000001470e4	stp	x29, x30, [sp, #0x10]
00000000001470e8	add	x29, sp, #0x10
00000000001470ec	mov	x19, x0
00000000001470f0	adrp	x8, 2170 ; 0x9c1000
00000000001470f4	add	x8, x8, #0x320
00000000001470f8	str	x8, [x0]
00000000001470fc	ldr	x0, [x0, #0x40]
0000000000147100	cbz	x0, 0x147110
0000000000147104	ldr	x8, [x0]
0000000000147108	ldr	x8, [x8, #0x8]
000000000014710c	blr	x8
0000000000147110	mov	x0, x19
0000000000147114	ldp	x29, x30, [sp, #0x10]
0000000000147118	ldp	x20, x19, [sp], #0x20
000000000014711c	b	0x889280 ; symbol stub for: __ZdlPv
```

