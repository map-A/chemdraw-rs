# 类反汇编规范：`algICPPoint`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `algICPPoint::Clone()` | 39 | Complex |
| `algICPPoint::Merge(algPoint*, algPointParams*)` | 90 | Complex |
| `algICPPoint::~algICPPoint()` | 1 | Trivial/Inline |
| `algICPPoint::~algICPPoint()` | 5 | Medium |
| `algICPPoint::ComputeDistance(algPoint*, algPointParams*)` | 6 | Medium |
| `algICPPoint::Dump(std::__1::basic_ostream<char, std::__1::char_traits<char>>&)` | 1 | Trivial/Inline |
| `algICPPoint::algICPPoint(unsigned int, std::__1::vector<cc_IdealCmpdProfPropVal*, std::__1::allocator<cc_IdealCmpdProfPropVal*>> const&)` | 97 | Complex |
| `algICPPoint::~algICPPoint()` | 32 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `algICPPoint::algICPPoint(unsigned int, std::__1::vector<cc_IdealCmpdProfPropVal*, std::__1::allocator<cc_IdealCmpdProfPropVal*>> const&)`

- **符号原名**：`__ZN11algICPPointC2EjRKNSt3__16vectorIP23cc_IdealCmpdProfPropValNS0_9allocatorIS3_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：97 行

```asm
00000000003a6818	stp	x28, x27, [sp, #-0x60]!
00000000003a681c	stp	x26, x25, [sp, #0x10]
00000000003a6820	stp	x24, x23, [sp, #0x20]
00000000003a6824	stp	x22, x21, [sp, #0x30]
00000000003a6828	stp	x20, x19, [sp, #0x40]
00000000003a682c	stp	x29, x30, [sp, #0x50]
00000000003a6830	add	x29, sp, #0x50
00000000003a6834	mov	x21, x2
00000000003a6838	mov	x19, x0
00000000003a683c	adrp	x8, 1569 ; 0x9c7000
00000000003a6840	add	x8, x8, #0xa58
00000000003a6844	str	x8, [x0]
00000000003a6848	mov	x20, x0
00000000003a684c	str	xzr, [x20, #0x8]!
00000000003a6850	stp	xzr, xzr, [x0, #0x10]
00000000003a6854	ldp	x9, x8, [x2]
00000000003a6858	sub	x8, x8, x9
00000000003a685c	asr	x1, x8, #3
00000000003a6860	mov	x0, x20
00000000003a6864	bl	__ZNSt3__16vectorIP23cc_IdealCmpdProfPropValNS_9allocatorIS2_EEE7reserveEm
00000000003a6868	ldp	x8, x9, [x21]
00000000003a686c	cmp	x9, x8
00000000003a6870	b.eq	0x3a694c
00000000003a6874	mov	x24, #0x0
00000000003a6878	add	x22, x19, #0x18
00000000003a687c	mov	x25, #0x7ffffffffffffff8
00000000003a6880	mov	x26, #0x1fffffffffffffff
00000000003a6884	ldr	x0, [x8, x24, lsl #3]
00000000003a6888	ldr	x8, [x0]
00000000003a688c	ldr	x8, [x8, #0x20]
00000000003a6890	blr	x8
00000000003a6894	mov	x23, x0
00000000003a6898	ldp	x9, x8, [x19, #0x10]
00000000003a689c	cmp	x9, x8
00000000003a68a0	b.hs	0x3a68b0
00000000003a68a4	str	x23, [x9], #0x8
00000000003a68a8	str	x9, [x19, #0x10]
00000000003a68ac	b	0x3a6938
00000000003a68b0	ldr	x10, [x20]
00000000003a68b4	sub	x9, x9, x10
00000000003a68b8	asr	x27, x9, #3
00000000003a68bc	add	x9, x27, #0x1
00000000003a68c0	lsr	x11, x9, #61
00000000003a68c4	cbnz	x11, 0x3a696c
00000000003a68c8	sub	x8, x8, x10
00000000003a68cc	asr	x10, x8, #2
00000000003a68d0	cmp	x10, x9
00000000003a68d4	csel	x9, x10, x9, hi
00000000003a68d8	cmp	x8, x25
00000000003a68dc	csel	x1, x9, x26, lo
00000000003a68e0	cbz	x1, 0x3a68f0
00000000003a68e4	mov	x0, x22
00000000003a68e8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP23cc_IdealCmpdProfPropValEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000003a68ec	b	0x3a68f4
00000000003a68f0	mov	x0, #0x0
00000000003a68f4	add	x9, x0, x27, lsl #3
00000000003a68f8	mov	x10, x9
00000000003a68fc	str	x23, [x10], #0x8
00000000003a6900	ldp	x11, x8, [x19, #0x8]
00000000003a6904	cmp	x8, x11
00000000003a6908	b.eq	0x3a6920
00000000003a690c	ldr	x12, [x8, #-0x8]!
00000000003a6910	str	x12, [x9, #-0x8]!
00000000003a6914	cmp	x8, x11
00000000003a6918	b.ne	0x3a690c
00000000003a691c	ldr	x8, [x20]
00000000003a6920	add	x11, x0, x1, lsl #3
00000000003a6924	stp	x9, x10, [x19, #0x8]
00000000003a6928	str	x11, [x19, #0x18]
00000000003a692c	cbz	x8, 0x3a6938
00000000003a6930	mov	x0, x8
00000000003a6934	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a6938	add	x24, x24, #0x1
00000000003a693c	ldp	x8, x9, [x21]
00000000003a6940	sub	x9, x9, x8
00000000003a6944	cmp	x24, x9, asr #3
00000000003a6948	b.lo	0x3a6884
00000000003a694c	mov	x0, x19
00000000003a6950	ldp	x29, x30, [sp, #0x50]
00000000003a6954	ldp	x20, x19, [sp, #0x40]
00000000003a6958	ldp	x22, x21, [sp, #0x30]
00000000003a695c	ldp	x24, x23, [sp, #0x20]
00000000003a6960	ldp	x26, x25, [sp, #0x10]
00000000003a6964	ldp	x28, x27, [sp], #0x60
00000000003a6968	ret
00000000003a696c	mov	x0, x20
00000000003a6970	bl	__ZNKSt3__16vectorIP23cc_IdealCmpdProfPropValNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
00000000003a6974	brk	#0x1
00000000003a6978	b	0x3a6980
00000000003a697c	b	0x3a6980
00000000003a6980	mov	x21, x0
00000000003a6984	ldr	x0, [x20]
00000000003a6988	cbz	x0, 0x3a6994
00000000003a698c	str	x0, [x19, #0x10]
00000000003a6990	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a6994	mov	x0, x21
00000000003a6998	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `algICPPoint::Merge(algPoint*, algPointParams*)`

- **符号原名**：`__ZN11algICPPoint5MergeEP8algPointP14algPointParams`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：90 行

```asm
00000000003a6368	sub	sp, sp, #0x80
00000000003a636c	stp	x22, x21, [sp, #0x50]
00000000003a6370	stp	x20, x19, [sp, #0x60]
00000000003a6374	stp	x29, x30, [sp, #0x70]
00000000003a6378	add	x29, sp, #0x70
00000000003a637c	mov	x19, x1
00000000003a6380	stp	xzr, xzr, [sp, #0x38]
00000000003a6384	str	xzr, [sp, #0x48]
00000000003a6388	ldp	x1, x2, [x0, #0x8]
00000000003a638c	sub	x8, x2, x1
00000000003a6390	asr	x3, x8, #3
00000000003a6394	add	x0, sp, #0x38
00000000003a6398	bl	__ZNSt3__16vectorIP23cc_IdealCmpdProfPropValNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000003a639c	ldp	x22, x21, [sp, #0x38]
00000000003a63a0	stp	xzr, xzr, [sp, #0x20]
00000000003a63a4	str	xzr, [sp, #0x30]
00000000003a63a8	ldp	x1, x2, [x19, #0x8]
00000000003a63ac	sub	x8, x2, x1
00000000003a63b0	asr	x3, x8, #3
00000000003a63b4	add	x0, sp, #0x20
00000000003a63b8	bl	__ZNSt3__16vectorIP23cc_IdealCmpdProfPropValNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000003a63bc	sub	x20, x21, x22
00000000003a63c0	asr	x19, x20, #3
00000000003a63c4	add	x0, sp, #0x8
00000000003a63c8	mov	x1, x19
00000000003a63cc	bl	__ZNSt3__16vectorIP23cc_IdealCmpdProfPropValNS_9allocatorIS2_EEEC2Em
00000000003a63d0	cmp	x21, x22
00000000003a63d4	b.eq	0x3a640c
00000000003a63d8	mov	x21, #0x0
00000000003a63dc	ldr	x8, [sp, #0x38]
00000000003a63e0	ldr	x0, [x8, x21, lsl #3]
00000000003a63e4	ldr	x8, [sp, #0x20]
00000000003a63e8	ldr	x1, [x8, x21, lsl #3]
00000000003a63ec	ldr	x8, [x0]
00000000003a63f0	ldr	x8, [x8, #0x18]
00000000003a63f4	blr	x8
00000000003a63f8	ldr	x8, [sp, #0x8]
00000000003a63fc	str	x0, [x8, x21, lsl #3]
00000000003a6400	add	w21, w21, #0x1
00000000003a6404	cmp	x19, x21
00000000003a6408	b.hi	0x3a63dc
00000000003a640c	mov	w0, #0x20
00000000003a6410	bl	0x889298 ; symbol stub for: __Znwm
00000000003a6414	mov	x19, x0
00000000003a6418	lsr	x1, x20, #3
00000000003a641c	add	x2, sp, #0x8
00000000003a6420	bl	__ZN11algICPPointC2EjRKNSt3__16vectorIP23cc_IdealCmpdProfPropValNS0_9allocatorIS3_EEEE
00000000003a6424	ldr	x0, [sp, #0x8]
00000000003a6428	cbz	x0, 0x3a6434
00000000003a642c	str	x0, [sp, #0x10]
00000000003a6430	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a6434	ldr	x0, [sp, #0x20]
00000000003a6438	cbz	x0, 0x3a6444
00000000003a643c	str	x0, [sp, #0x28]
00000000003a6440	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a6444	ldr	x0, [sp, #0x38]
00000000003a6448	cbz	x0, 0x3a6454
00000000003a644c	str	x0, [sp, #0x40]
00000000003a6450	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a6454	mov	x0, x19
00000000003a6458	ldp	x29, x30, [sp, #0x70]
00000000003a645c	ldp	x20, x19, [sp, #0x60]
00000000003a6460	ldp	x22, x21, [sp, #0x50]
00000000003a6464	add	sp, sp, #0x80
00000000003a6468	ret
00000000003a646c	mov	x1, x19
00000000003a6470	mov	x19, x0
00000000003a6474	mov	x0, x1
00000000003a6478	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a647c	b	0x3a6498
00000000003a6480	b	0x3a6494
00000000003a6484	mov	x19, x0
00000000003a6488	b	0x3a64a8
00000000003a648c	mov	x19, x0
00000000003a6490	b	0x3a64b8
00000000003a6494	mov	x19, x0
00000000003a6498	ldr	x0, [sp, #0x8]
00000000003a649c	cbz	x0, 0x3a64a8
00000000003a64a0	str	x0, [sp, #0x10]
00000000003a64a4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a64a8	ldr	x0, [sp, #0x20]
00000000003a64ac	cbz	x0, 0x3a64b8
00000000003a64b0	str	x0, [sp, #0x28]
00000000003a64b4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a64b8	ldr	x0, [sp, #0x38]
00000000003a64bc	cbz	x0, 0x3a64c8
00000000003a64c0	str	x0, [sp, #0x40]
00000000003a64c4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a64c8	mov	x0, x19
00000000003a64cc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `algICPPoint::Clone()`

- **符号原名**：`__ZN11algICPPoint5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：39 行

```asm
00000000003a62cc	sub	sp, sp, #0x40
00000000003a62d0	stp	x20, x19, [sp, #0x20]
00000000003a62d4	stp	x29, x30, [sp, #0x30]
00000000003a62d8	add	x29, sp, #0x30
00000000003a62dc	stp	xzr, xzr, [sp, #0x8]
00000000003a62e0	str	xzr, [sp, #0x18]
00000000003a62e4	ldp	x1, x2, [x0, #0x8]
00000000003a62e8	sub	x8, x2, x1
00000000003a62ec	asr	x3, x8, #3
00000000003a62f0	add	x0, sp, #0x8
00000000003a62f4	bl	__ZNSt3__16vectorIP23cc_IdealCmpdProfPropValNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000003a62f8	mov	w0, #0x20
00000000003a62fc	bl	0x889298 ; symbol stub for: __Znwm
00000000003a6300	mov	x19, x0
00000000003a6304	ldp	x9, x8, [sp, #0x8]
00000000003a6308	sub	x8, x8, x9
00000000003a630c	lsr	x1, x8, #3
00000000003a6310	add	x2, sp, #0x8
00000000003a6314	bl	__ZN11algICPPointC2EjRKNSt3__16vectorIP23cc_IdealCmpdProfPropValNS0_9allocatorIS3_EEEE
00000000003a6318	ldr	x0, [sp, #0x8]
00000000003a631c	cbz	x0, 0x3a6328
00000000003a6320	str	x0, [sp, #0x10]
00000000003a6324	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a6328	mov	x0, x19
00000000003a632c	ldp	x29, x30, [sp, #0x30]
00000000003a6330	ldp	x20, x19, [sp, #0x20]
00000000003a6334	add	sp, sp, #0x40
00000000003a6338	ret
00000000003a633c	mov	x20, x0
00000000003a6340	mov	x0, x19
00000000003a6344	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a6348	b	0x3a6350
00000000003a634c	mov	x20, x0
00000000003a6350	ldr	x0, [sp, #0x8]
00000000003a6354	cbz	x0, 0x3a6360
00000000003a6358	str	x0, [sp, #0x10]
00000000003a635c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a6360	mov	x0, x20
00000000003a6364	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `algICPPoint::~algICPPoint()`

- **符号原名**：`__ZN11algICPPointD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
00000000003a6bf0	stp	x20, x19, [sp, #-0x20]!
00000000003a6bf4	stp	x29, x30, [sp, #0x10]
00000000003a6bf8	add	x29, sp, #0x10
00000000003a6bfc	mov	x19, x0
00000000003a6c00	adrp	x8, 1569 ; 0x9c7000
00000000003a6c04	add	x8, x8, #0xa58
00000000003a6c08	str	x8, [x0]
00000000003a6c0c	ldp	x0, x9, [x0, #0x8]
00000000003a6c10	cmp	x9, x0
00000000003a6c14	b.eq	0x3a6c64
00000000003a6c18	mov	x20, #0x0
00000000003a6c1c	ldr	x8, [x0, x20, lsl #3]
00000000003a6c20	cbz	x8, 0x3a6c38
00000000003a6c24	ldr	x9, [x8]
00000000003a6c28	ldr	x9, [x9, #0x8]
00000000003a6c2c	mov	x0, x8
00000000003a6c30	blr	x9
00000000003a6c34	ldp	x0, x9, [x19, #0x8]
00000000003a6c38	add	w20, w20, #0x1
00000000003a6c3c	sub	x8, x9, x0
00000000003a6c40	cmp	x20, x8, asr #3
00000000003a6c44	b.lo	0x3a6c1c
00000000003a6c48	cbz	x0, 0x3a6c54
00000000003a6c4c	str	x0, [x19, #0x10]
00000000003a6c50	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a6c54	mov	x0, x19
00000000003a6c58	ldp	x29, x30, [sp, #0x10]
00000000003a6c5c	ldp	x20, x19, [sp], #0x20
00000000003a6c60	ret
00000000003a6c64	mov	x0, x9
00000000003a6c68	cbnz	x0, 0x3a6c4c
00000000003a6c6c	b	0x3a6c54
```

### `algICPPoint::ComputeDistance(algPoint*, algPointParams*)`

- **符号原名**：`__ZN11algICPPoint15ComputeDistanceEP8algPointP14algPointParams`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：6 行

```asm
00000000003a66ac	ldr	x8, [x2]
00000000003a66b0	add	x9, x0, #0x8
00000000003a66b4	add	x2, x1, #0x8
00000000003a66b8	mov	x0, x8
00000000003a66bc	mov	x1, x9
00000000003a66c0	b	__ZN20cc_IdealCmpdProfiler15ComputeDistanceERKNSt3__16vectorIP23cc_IdealCmpdProfPropValNS0_9allocatorIS3_EEEES8_
```

### `algICPPoint::~algICPPoint()`

- **符号原名**：`__ZN11algICPPointD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000003a6698	stp	x29, x30, [sp, #-0x10]!
00000000003a669c	mov	x29, sp
00000000003a66a0	bl	__ZN11algICPPointD2Ev
00000000003a66a4	ldp	x29, x30, [sp], #0x10
00000000003a66a8	b	0x889280 ; symbol stub for: __ZdlPv
```

