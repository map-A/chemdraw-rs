# 类反汇编规范：`FragNumCompareBySizeDescending`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `FragNumCompareBySizeDescending::FragNumCompareBySizeDescending(ccAdj const&)` | 37 | Complex |
| `FragNumCompareBySizeDescending::operator()(int, int) const` | 76 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `FragNumCompareBySizeDescending::operator()(int, int) const`

- **符号原名**：`__ZNK30FragNumCompareBySizeDescendingclEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：76 行

```asm
000000000003e7a8	stp	x24, x23, [sp, #-0x40]!
000000000003e7ac	stp	x22, x21, [sp, #0x10]
000000000003e7b0	stp	x20, x19, [sp, #0x20]
000000000003e7b4	stp	x29, x30, [sp, #0x30]
000000000003e7b8	add	x29, sp, #0x30
000000000003e7bc	mov	x19, x2
000000000003e7c0	mov	x23, x1
000000000003e7c4	mov	x20, x0
000000000003e7c8	ldr	w21, [x0, #0x58]
000000000003e7cc	ldr	x0, [x0]
000000000003e7d0	bl	__ZNK5ccAdj11GetFragInfoEv
000000000003e7d4	add	x0, x0, #0x18
000000000003e7d8	mov	x1, x23
000000000003e7dc	bl	__ZNK10ccSetArrayixEi
000000000003e7e0	mov	x24, x0
000000000003e7e4	ldr	w22, [x0, #0x54]
000000000003e7e8	cmn	w21, #0x1
000000000003e7ec	b.eq	0x3e87c
000000000003e7f0	add	x21, x20, #0x8
000000000003e7f4	tbz	w22, #0x1f, 0x3e808
000000000003e7f8	mov	x0, x24
000000000003e7fc	bl	__ZNK5ccSet14CountTotalBitsEv
000000000003e800	mov	x22, x0
000000000003e804	str	w0, [x24, #0x54]
000000000003e808	ldr	x0, [x20]
000000000003e80c	bl	__ZNK5ccAdj11GetFragInfoEv
000000000003e810	add	x0, x0, #0x18
000000000003e814	mov	x1, x23
000000000003e818	bl	__ZNK10ccSetArrayixEi
000000000003e81c	mov	x1, x21
000000000003e820	bl	__ZNK5ccSet16IntersectionSizeERKS_
000000000003e824	sub	w24, w22, w0
000000000003e828	ldr	x0, [x20]
000000000003e82c	bl	__ZNK5ccAdj11GetFragInfoEv
000000000003e830	add	x0, x0, #0x18
000000000003e834	mov	x1, x19
000000000003e838	bl	__ZNK10ccSetArrayixEi
000000000003e83c	ldr	w22, [x0, #0x54]
000000000003e840	tbz	w22, #0x1f, 0x3e854
000000000003e844	mov	x23, x0
000000000003e848	bl	__ZNK5ccSet14CountTotalBitsEv
000000000003e84c	mov	x22, x0
000000000003e850	str	w0, [x23, #0x54]
000000000003e854	ldr	x0, [x20]
000000000003e858	bl	__ZNK5ccAdj11GetFragInfoEv
000000000003e85c	add	x0, x0, #0x18
000000000003e860	mov	x1, x19
000000000003e864	bl	__ZNK10ccSetArrayixEi
000000000003e868	mov	x1, x21
000000000003e86c	bl	__ZNK5ccSet16IntersectionSizeERKS_
000000000003e870	sub	w8, w22, w0
000000000003e874	cmp	w24, w8
000000000003e878	b	0x3e8c0
000000000003e87c	tbz	w22, #0x1f, 0x3e890
000000000003e880	mov	x0, x24
000000000003e884	bl	__ZNK5ccSet14CountTotalBitsEv
000000000003e888	mov	x22, x0
000000000003e88c	str	w0, [x24, #0x54]
000000000003e890	ldr	x0, [x20]
000000000003e894	bl	__ZNK5ccAdj11GetFragInfoEv
000000000003e898	add	x0, x0, #0x18
000000000003e89c	mov	x1, x19
000000000003e8a0	bl	__ZNK10ccSetArrayixEi
000000000003e8a4	mov	x19, x0
000000000003e8a8	ldr	w0, [x0, #0x54]
000000000003e8ac	tbz	w0, #0x1f, 0x3e8bc
000000000003e8b0	mov	x0, x19
000000000003e8b4	bl	__ZNK5ccSet14CountTotalBitsEv
000000000003e8b8	str	w0, [x19, #0x54]
000000000003e8bc	cmp	w22, w0
000000000003e8c0	cset	w0, gt
000000000003e8c4	ldp	x29, x30, [sp, #0x30]
000000000003e8c8	ldp	x20, x19, [sp, #0x20]
000000000003e8cc	ldp	x22, x21, [sp, #0x10]
000000000003e8d0	ldp	x24, x23, [sp], #0x40
000000000003e8d4	ret
```

### `FragNumCompareBySizeDescending::FragNumCompareBySizeDescending(ccAdj const&)`

- **符号原名**：`__ZN30FragNumCompareBySizeDescendingC2ERK5ccAdj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：37 行

```asm
000000000003cc44	stp	x22, x21, [sp, #-0x30]!
000000000003cc48	stp	x20, x19, [sp, #0x10]
000000000003cc4c	stp	x29, x30, [sp, #0x20]
000000000003cc50	add	x29, sp, #0x20
000000000003cc54	mov	x21, x1
000000000003cc58	mov	x20, x0
000000000003cc5c	mov	x19, x0
000000000003cc60	str	x1, [x19], #0x8
000000000003cc64	mov	x0, x19
000000000003cc68	mov	w1, #-0x1
000000000003cc6c	bl	__ZN5ccSetC1Ei
000000000003cc70	ldr	w8, [x21, #0x20]
000000000003cc74	cmp	w8, #0x1
000000000003cc78	b.lt	0x3ccb0
000000000003cc7c	mov	w22, #0x0
000000000003cc80	mov	x0, x21
000000000003cc84	mov	x1, x22
000000000003cc88	bl	__ZNK5ccAdj18IsExplicitHydrogenEi
000000000003cc8c	cbz	w0, 0x3cca0
000000000003cc90	mov	x0, x19
000000000003cc94	mov	x1, x22
000000000003cc98	mov	w2, #0x1
000000000003cc9c	bl	__ZN5ccSet6SetMemEib
000000000003cca0	add	w22, w22, #0x1
000000000003cca4	ldr	w8, [x21, #0x20]
000000000003cca8	cmp	w22, w8
000000000003ccac	b.lt	0x3cc80
000000000003ccb0	mov	x0, x20
000000000003ccb4	ldp	x29, x30, [sp, #0x20]
000000000003ccb8	ldp	x20, x19, [sp, #0x10]
000000000003ccbc	ldp	x22, x21, [sp], #0x30
000000000003ccc0	ret
000000000003ccc4	mov	x20, x0
000000000003ccc8	mov	x0, x19
000000000003cccc	bl	__ZN5ccSetD1Ev
000000000003ccd0	mov	x0, x20
000000000003ccd4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

