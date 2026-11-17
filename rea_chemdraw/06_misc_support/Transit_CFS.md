# 类反汇编规范：`Transit_CFS`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `Transit_CFS::CycleToFront(int)` | 41 | Complex |
| `Transit_CFS::ReverseSense()` | 34 | Complex |
| `Transit_CFS::~Transit_CFS()` | 14 | Medium |
| `Transit_CFS::~Transit_CFS()` | 15 | Medium |
| `Transit_CFS::Transit_CFS(ccMolecule const&, int, cs::CW_Sense)` | 38 | Complex |
| `Transit_CFS::CFS_ByIndex(int) const` | 54 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `Transit_CFS::CFS_ByIndex(int) const`

- **符号原名**：`__ZNK11Transit_CFS11CFS_ByIndexEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：54 行

```asm
000000000001b7e4	ldr	w9, [x0, #0x28]
000000000001b7e8	add	w10, w1, w9
000000000001b7ec	sub	w10, w10, #0x1
000000000001b7f0	sdiv	w11, w10, w9
000000000001b7f4	msub	w11, w11, w9, w10
000000000001b7f8	sxtw	x9, w1
000000000001b7fc	ldr	x10, [x0, #0x98]
000000000001b800	lsr	x12, x9, #3
000000000001b804	and	x12, x12, #0x1ffffffffffffff8
000000000001b808	ldr	x10, [x10, x12]
000000000001b80c	lsr	x10, x10, x9
000000000001b810	tbz	w10, #0x0, 0x1b868
000000000001b814	ldr	x10, [x0, #0x68]
000000000001b818	ldr	d0, [x10, w11, sxtw #3]
000000000001b81c	adrp	x11, 2365 ; 0x958000
000000000001b820	ldr	d1, [x11, #0x3d0]
000000000001b824	fadd	d0, d0, d1
000000000001b828	adrp	x11, 2365 ; 0x958000
000000000001b82c	ldr	d1, [x11, #0x3c8]
000000000001b830	fcmp	d0, d1
000000000001b834	b.lt	0x1b854
000000000001b838	adrp	x11, 2365 ; 0x958000
000000000001b83c	ldr	d2, [x11, #0x3d8]
000000000001b840	fadd	d0, d0, d2
000000000001b844	fcmp	d0, d1
000000000001b848	b.ge	0x1b840
000000000001b84c	b	0x1b854
000000000001b850	fadd	d0, d0, d1
000000000001b854	fcmp	d0, #0.0
000000000001b858	b.mi	0x1b850
000000000001b85c	ldr	d1, [x10, x9, lsl #3]
000000000001b860	stp	d1, d0, [x8]
000000000001b864	ret
000000000001b868	ldr	x10, [x0, #0x68]
000000000001b86c	ldr	d0, [x10, w11, sxtw #3]
000000000001b870	adrp	x11, 2365 ; 0x958000
000000000001b874	ldr	d1, [x11, #0x3d0]
000000000001b878	fadd	d0, d0, d1
000000000001b87c	adrp	x11, 2365 ; 0x958000
000000000001b880	ldr	d1, [x11, #0x3c8]
000000000001b884	fcmp	d0, d1
000000000001b888	b.lt	0x1b8a8
000000000001b88c	adrp	x11, 2365 ; 0x958000
000000000001b890	ldr	d2, [x11, #0x3d8]
000000000001b894	fadd	d0, d0, d2
000000000001b898	fcmp	d0, d1
000000000001b89c	b.ge	0x1b894
000000000001b8a0	b	0x1b8a8
000000000001b8a4	fadd	d0, d0, d1
000000000001b8a8	fcmp	d0, #0.0
000000000001b8ac	b.mi	0x1b8a4
000000000001b8b0	ldr	d1, [x10, x9, lsl #3]
000000000001b8b4	stp	d0, d1, [x8]
000000000001b8b8	ret
```

### `Transit_CFS::CycleToFront(int)`

- **符号原名**：`__ZN11Transit_CFS12CycleToFrontEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
00000000000196f4	sub	sp, sp, #0x70
00000000000196f8	stp	x22, x21, [sp, #0x40]
00000000000196fc	stp	x20, x19, [sp, #0x50]
0000000000019700	stp	x29, x30, [sp, #0x60]
0000000000019704	add	x29, sp, #0x60
0000000000019708	mov	x19, x1
000000000001970c	mov	x20, x0
0000000000019710	bl	__ZNK13ccRingTransit10AtomsIndexEi
0000000000019714	mov	x21, x0
0000000000019718	mov	x0, x20
000000000001971c	mov	x1, x19
0000000000019720	bl	__ZN24ccRingTransit_WithAngles12CycleToFrontEi
0000000000019724	ldp	x8, x9, [x20, #0x98]
0000000000019728	str	x8, [sp, #0x30]
000000000001972c	str	wzr, [sp, #0x38]
0000000000019730	mov	w10, #0x3f
0000000000019734	sub	w10, w10, w21
0000000000019738	lsr	w10, w10, #6
000000000001973c	lsr	w11, w21, #6
0000000000019740	cmp	w21, #0x0
0000000000019744	csneg	x10, x11, x10, ge
0000000000019748	add	x10, x8, x10, lsl #3
000000000001974c	str	x10, [sp, #0x20]
0000000000019750	and	w10, w21, #0x3f
0000000000019754	str	w10, [sp, #0x28]
0000000000019758	lsr	x10, x9, #3
000000000001975c	and	x10, x10, #0x1ffffffffffffff8
0000000000019760	add	x8, x8, x10
0000000000019764	and	w9, w9, #0x3f
0000000000019768	str	x8, [sp, #0x10]
000000000001976c	str	w9, [sp, #0x18]
0000000000019770	mov	x8, sp
0000000000019774	add	x0, sp, #0x30
0000000000019778	add	x1, sp, #0x20
000000000001977c	add	x2, sp, #0x10
0000000000019780	bl	__ZNSt3__16rotateB8ue170006INS_6vectorIbNS_9allocatorIbEEEEEENS_14__bit_iteratorIT_Lb0EXLi0EEEES7_S7_S7_
0000000000019784	ldp	x29, x30, [sp, #0x60]
0000000000019788	ldp	x20, x19, [sp, #0x50]
000000000001978c	ldp	x22, x21, [sp, #0x40]
0000000000019790	add	sp, sp, #0x70
0000000000019794	ret
```

### `Transit_CFS::Transit_CFS(ccMolecule const&, int, cs::CW_Sense)`

- **符号原名**：`__ZN11Transit_CFSC2ERK10ccMoleculeiN2cs8CW_SenseE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：38 行

```asm
000000000001af48	sub	sp, sp, #0x40
000000000001af4c	stp	x22, x21, [sp, #0x10]
000000000001af50	stp	x20, x19, [sp, #0x20]
000000000001af54	stp	x29, x30, [sp, #0x30]
000000000001af58	add	x29, sp, #0x30
000000000001af5c	mov	x19, x0
000000000001af60	bl	__ZN24ccRingTransit_WithAnglesC2ERK10ccMoleculeiN2cs8CW_SenseE
000000000001af64	adrp	x8, 2443 ; 0x9a5000
000000000001af68	add	x8, x8, #0x848
000000000001af6c	str	x8, [x0]
000000000001af70	mov	x20, x0
000000000001af74	str	xzr, [x20, #0x98]!
000000000001af78	stp	xzr, xzr, [x0, #0xa0]
000000000001af7c	ldrsw	x1, [x0, #0x28]
000000000001af80	mov	x0, x20
000000000001af84	mov	w2, #0x0
000000000001af88	bl	__ZNSt3__16vectorIbNS_9allocatorIbEEE6resizeEmb
000000000001af8c	ldr	x1, [x19, #0xa0]
000000000001af90	cbz	x1, 0x1afa8
000000000001af94	ldr	x8, [x19, #0x98]
000000000001af98	str	x8, [sp]
000000000001af9c	str	wzr, [sp, #0x8]
000000000001afa0	mov	x0, sp
000000000001afa4	bl	__ZNSt3__114__fill_n_falseB8ue170006INS_6vectorIbNS_9allocatorIbEEEEEEvNS_14__bit_iteratorIT_Lb0EXLi0EEEENS6_9size_typeE
000000000001afa8	mov	x0, x19
000000000001afac	ldp	x29, x30, [sp, #0x30]
000000000001afb0	ldp	x20, x19, [sp, #0x20]
000000000001afb4	ldp	x22, x21, [sp, #0x10]
000000000001afb8	add	sp, sp, #0x40
000000000001afbc	ret
000000000001afc0	mov	x21, x0
000000000001afc4	ldr	x0, [x20]
000000000001afc8	cbz	x0, 0x1afd0
000000000001afcc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000001afd0	mov	x0, x19
000000000001afd4	bl	__ZN24ccRingTransit_WithAnglesD2Ev
000000000001afd8	mov	x0, x21
000000000001afdc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Transit_CFS::ReverseSense()`

- **符号原名**：`__ZN11Transit_CFS12ReverseSenseEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：34 行

```asm
0000000000019cb4	ldr	w11, [x0, #0x28]
0000000000019cb8	cmp	w11, #0x2
0000000000019cbc	b.lt	0x19d38
0000000000019cc0	mov	x8, #0x0
0000000000019cc4	lsr	x9, x11, #1
0000000000019cc8	ldr	x10, [x0, #0x98]
0000000000019ccc	sub	w11, w11, #0x1
0000000000019cd0	mov	w12, #0x1
0000000000019cd4	lsr	x13, x8, #3
0000000000019cd8	and	x15, x13, #0x1ffffffffffffff8
0000000000019cdc	lsl	x16, x12, x8
0000000000019ce0	ldr	x17, [x10, x15]
0000000000019ce4	sxtw	x14, w11
0000000000019ce8	lsr	x13, x14, #6
0000000000019cec	lsl	x14, x12, x14
0000000000019cf0	ldr	x0, [x10, x13, lsl #3]
0000000000019cf4	orr	x1, x17, x16
0000000000019cf8	bic	x2, x17, x16
0000000000019cfc	tst	x0, x14
0000000000019d00	csel	x0, x2, x1, eq
0000000000019d04	str	x0, [x10, x15]
0000000000019d08	and	x15, x17, x16
0000000000019d0c	cbz	x15, 0x19d1c
0000000000019d10	ldr	x15, [x10, x13, lsl #3]
0000000000019d14	orr	x14, x15, x14
0000000000019d18	b	0x19d24
0000000000019d1c	ldr	x15, [x10, x13, lsl #3]
0000000000019d20	bic	x14, x15, x14
0000000000019d24	str	x14, [x10, x13, lsl #3]
0000000000019d28	add	x8, x8, #0x1
0000000000019d2c	sub	w11, w11, #0x1
0000000000019d30	cmp	x9, x8
0000000000019d34	b.ne	0x19cd4
0000000000019d38	ret
```

### `Transit_CFS::~Transit_CFS()`

- **符号原名**：`__ZN11Transit_CFSD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
000000000001af0c	stp	x20, x19, [sp, #-0x20]!
000000000001af10	stp	x29, x30, [sp, #0x10]
000000000001af14	add	x29, sp, #0x10
000000000001af18	mov	x19, x0
000000000001af1c	adrp	x8, 2443 ; 0x9a5000
000000000001af20	add	x8, x8, #0x848
000000000001af24	str	x8, [x0]
000000000001af28	ldr	x0, [x0, #0x98]
000000000001af2c	cbz	x0, 0x1af34
000000000001af30	bl	0x889280 ; symbol stub for: __ZdlPv
000000000001af34	mov	x0, x19
000000000001af38	bl	__ZN24ccRingTransit_WithAnglesD2Ev
000000000001af3c	ldp	x29, x30, [sp, #0x10]
000000000001af40	ldp	x20, x19, [sp], #0x20
000000000001af44	b	0x889280 ; symbol stub for: __ZdlPv
```

### `Transit_CFS::~Transit_CFS()`

- **符号原名**：`__ZN11Transit_CFSD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
000000000001a844	stp	x20, x19, [sp, #-0x20]!
000000000001a848	stp	x29, x30, [sp, #0x10]
000000000001a84c	add	x29, sp, #0x10
000000000001a850	mov	x19, x0
000000000001a854	adrp	x8, 2443 ; 0x9a5000
000000000001a858	add	x8, x8, #0x848
000000000001a85c	str	x8, [x0]
000000000001a860	ldr	x0, [x0, #0x98]
000000000001a864	cbz	x0, 0x1a86c
000000000001a868	bl	0x889280 ; symbol stub for: __ZdlPv
000000000001a86c	mov	x0, x19
000000000001a870	ldp	x29, x30, [sp, #0x10]
000000000001a874	ldp	x20, x19, [sp], #0x20
000000000001a878	b	__ZN24ccRingTransit_WithAnglesD2Ev
```

