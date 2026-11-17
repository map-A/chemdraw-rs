# 类反汇编规范：`nodeAdjustment`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `nodeAdjustment::~nodeAdjustment()` | 16 | Medium |
| `nodeAdjustment::nodeAdjustment(CDXNode*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, MDLSketchFont*, int, int, int, int, std::__1::vector<MDLSketchObj*, std::__1::allocator<MDLSketchObj*>> const&, bool, int, bool)` | 55 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `nodeAdjustment::nodeAdjustment(CDXNode*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, MDLSketchFont*, int, int, int, int, std::__1::vector<MDLSketchObj*, std::__1::allocator<MDLSketchObj*>> const&, bool, int, bool)`

- **符号原名**：`__ZN14nodeAdjustmentC2EP7CDXNodeRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEP13MDLSketchFontiiiiRKNS2_6vectorIP12MDLSketchObjNS6_ISF_EEEEbib`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：55 行

```asm
00000000003ca538	stp	x26, x25, [sp, #-0x50]!
00000000003ca53c	stp	x24, x23, [sp, #0x10]
00000000003ca540	stp	x22, x21, [sp, #0x20]
00000000003ca544	stp	x20, x19, [sp, #0x30]
00000000003ca548	stp	x29, x30, [sp, #0x40]
00000000003ca54c	add	x29, sp, #0x40
00000000003ca550	mov	x21, x7
00000000003ca554	mov	x22, x6
00000000003ca558	mov	x23, x5
00000000003ca55c	mov	x24, x4
00000000003ca560	mov	x25, x3
00000000003ca564	mov	x19, x0
00000000003ca568	ldr	x26, [x29, #0x10]
00000000003ca56c	mov	x20, x0
00000000003ca570	str	x1, [x20], #0x8
00000000003ca574	ldrsb	w8, [x2, #0x17]
00000000003ca578	tbnz	w8, #0x1f, 0x3ca590
00000000003ca57c	ldr	q0, [x2]
00000000003ca580	ldr	x8, [x2, #0x10]
00000000003ca584	str	x8, [x20, #0x10]
00000000003ca588	str	q0, [x20]
00000000003ca58c	b	0x3ca59c
00000000003ca590	ldp	x1, x2, [x2]
00000000003ca594	mov	x0, x20
00000000003ca598	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003ca59c	mov	x0, x19
00000000003ca5a0	str	xzr, [x0, #0x38]!
00000000003ca5a4	stur	x25, [x0, #-0x18]
00000000003ca5a8	stp	w24, w23, [x0, #-0x10]
00000000003ca5ac	stp	w22, w21, [x0, #-0x8]
00000000003ca5b0	stp	xzr, xzr, [x0, #0x8]
00000000003ca5b4	ldp	x1, x2, [x26]
00000000003ca5b8	sub	x8, x2, x1
00000000003ca5bc	asr	x3, x8, #3
00000000003ca5c0	bl	__ZNSt3__16vectorIP12MDLSketchObjNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000003ca5c4	ldrb	w8, [x29, #0x20]
00000000003ca5c8	ldr	w9, [x29, #0x1c]
00000000003ca5cc	ldrb	w10, [x29, #0x18]
00000000003ca5d0	strb	w10, [x19, #0x50]
00000000003ca5d4	str	w9, [x19, #0x54]
00000000003ca5d8	strb	w8, [x19, #0x58]
00000000003ca5dc	mov	x0, x19
00000000003ca5e0	ldp	x29, x30, [sp, #0x40]
00000000003ca5e4	ldp	x20, x19, [sp, #0x30]
00000000003ca5e8	ldp	x22, x21, [sp, #0x20]
00000000003ca5ec	ldp	x24, x23, [sp, #0x10]
00000000003ca5f0	ldp	x26, x25, [sp], #0x50
00000000003ca5f4	ret
00000000003ca5f8	mov	x21, x0
00000000003ca5fc	ldrsb	w8, [x19, #0x1f]
00000000003ca600	tbz	w8, #0x1f, 0x3ca60c
00000000003ca604	ldr	x0, [x20]
00000000003ca608	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003ca60c	mov	x0, x21
00000000003ca610	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `nodeAdjustment::~nodeAdjustment()`

- **符号原名**：`__ZN14nodeAdjustmentD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000003bf5d4	stp	x20, x19, [sp, #-0x20]!
00000000003bf5d8	stp	x29, x30, [sp, #0x10]
00000000003bf5dc	add	x29, sp, #0x10
00000000003bf5e0	mov	x19, x0
00000000003bf5e4	ldr	x0, [x0, #0x38]
00000000003bf5e8	cbz	x0, 0x3bf5f4
00000000003bf5ec	str	x0, [x19, #0x40]
00000000003bf5f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003bf5f4	ldrsb	w8, [x19, #0x1f]
00000000003bf5f8	tbz	w8, #0x1f, 0x3bf604
00000000003bf5fc	ldr	x0, [x19, #0x8]
00000000003bf600	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003bf604	mov	x0, x19
00000000003bf608	ldp	x29, x30, [sp, #0x10]
00000000003bf60c	ldp	x20, x19, [sp], #0x20
00000000003bf610	ret
```

