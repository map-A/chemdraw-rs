# 类反汇编规范：`TextSet`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `TextSet::AddSubelement(boost::shared_ptr<LiteXMLNode> const&)` | 189 | Complex |
| `TextSet::~TextSet()` | 1 | Trivial/Inline |
| `TextSet::~TextSet()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `TextSet::AddSubelement(boost::shared_ptr<LiteXMLNode> const&)`

- **符号原名**：`__ZN7TextSet13AddSubelementERKN5boost10shared_ptrI11LiteXMLNodeEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：189 行

```asm
00000000004c680c	sub	sp, sp, #0xe0
00000000004c6810	stp	x22, x21, [sp, #0xb0]
00000000004c6814	stp	x20, x19, [sp, #0xc0]
00000000004c6818	stp	x29, x30, [sp, #0xd0]
00000000004c681c	add	x29, sp, #0xd0
00000000004c6820	mov	x21, x1
00000000004c6824	mov	x20, x0
00000000004c6828	adrp	x8, 436 ; 0x67a000
00000000004c682c	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000004c6830	ldr	x8, [x8]
00000000004c6834	stur	x8, [x29, #-0x28]
00000000004c6838	bl	__ZN14XMLBasedObject13AddSubelementERKN5boost10shared_ptrI11LiteXMLNodeEE
00000000004c683c	tbz	w0, #0x0, 0x4c6848
00000000004c6840	mov	w19, #0x1
00000000004c6844	b	0x4c6a64
00000000004c6848	ldr	x0, [x21]
00000000004c684c	ldr	x8, [x0]
00000000004c6850	ldr	x9, [x8, #0x28]
00000000004c6854	add	x8, sp, #0x40
00000000004c6858	blr	x9
00000000004c685c	ldrsb	w8, [sp, #0x57]
00000000004c6860	tbnz	w8, #0x1f, 0x4c6874
00000000004c6864	cmp	w8, #0x4
00000000004c6868	b.ne	0x4c68a4
00000000004c686c	add	x9, sp, #0x40
00000000004c6870	b	0x4c6884
00000000004c6874	ldr	x9, [sp, #0x48]
00000000004c6878	cmp	x9, #0x4
00000000004c687c	b.ne	0x4c68ac
00000000004c6880	ldr	x9, [sp, #0x40]
00000000004c6884	ldr	w9, [x9]
00000000004c6888	mov	w10, #0x6554
00000000004c688c	movk	w10, #0x7478, lsl #16
00000000004c6890	cmp	w9, w10
00000000004c6894	cset	w19, eq
00000000004c6898	b.eq	0x4c68b4
00000000004c689c	tbz	w8, #0x7, 0x4c6a64
00000000004c68a0	b	0x4c6a5c
00000000004c68a4	mov	w19, #0x0
00000000004c68a8	b	0x4c6a64
00000000004c68ac	mov	w19, #0x0
00000000004c68b0	b	0x4c6a5c
00000000004c68b4	ldr	x0, [x21]
00000000004c68b8	ldr	x8, [x0]
00000000004c68bc	ldr	x8, [x8, #0x30]
00000000004c68c0	blr	x8
00000000004c68c4	str	x0, [sp, #0x38]
00000000004c68c8	ldr	x21, [x21]
00000000004c68cc	adrp	x1, 365 ; 0x633000
00000000004c68d0	add	x1, x1, #0xb81 ; literal pool for: "uniqueID"
00000000004c68d4	sub	x0, x29, #0x50
00000000004c68d8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004c68dc	ldr	x8, [x21]
00000000004c68e0	ldr	x9, [x8, #0x40]
00000000004c68e4	add	x8, sp, #0x20
00000000004c68e8	sub	x1, x29, #0x50
00000000004c68ec	mov	x0, x21
00000000004c68f0	blr	x9
00000000004c68f4	ldursb	w8, [x29, #-0x39]
00000000004c68f8	tbz	w8, #0x1f, 0x4c6904
00000000004c68fc	ldur	x0, [x29, #-0x50]
00000000004c6900	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c6904	ldrb	w8, [sp, #0x37]
00000000004c6908	sxtb	w9, w8
00000000004c690c	ldr	x10, [sp, #0x28]
00000000004c6910	cmp	w9, #0x0
00000000004c6914	csel	x8, x10, x8, lt
00000000004c6918	cbz	x8, 0x4c692c
00000000004c691c	add	x0, sp, #0x20
00000000004c6920	add	x1, sp, #0x38
00000000004c6924	mov	w2, #0x1
00000000004c6928	bl	__ZN14ToolbarContext7Context17SSetLocalizedTextERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERKPK10__CFStringb
00000000004c692c	ldrsb	w8, [x20, #0x1f]
00000000004c6930	tbnz	w8, #0x1f, 0x4c6940
00000000004c6934	and	x8, x8, #0xff
00000000004c6938	cbnz	x8, 0x4c6948
00000000004c693c	b	0x4c6a44
00000000004c6940	ldr	x8, [x20, #0x10]
00000000004c6944	cbz	x8, 0x4c6a44
00000000004c6948	ldr	w22, [x20, #0x38]
00000000004c694c	add	w8, w22, #0x1
00000000004c6950	str	w8, [x20, #0x38]
00000000004c6954	stp	xzr, xzr, [sp, #0x10]
00000000004c6958	str	xzr, [sp, #0x8]
00000000004c695c	sub	x8, x29, #0x50
00000000004c6960	add	x21, x8, #0x15
00000000004c6964	stp	x8, x21, [x29, #-0x38]
00000000004c6968	cmp	w22, #0x0
00000000004c696c	cneg	w8, w22, mi
00000000004c6970	str	w8, [sp, #0x58]
00000000004c6974	str	x21, [sp, #0x60]
00000000004c6978	mov	w8, #0x30
00000000004c697c	strb	w8, [sp, #0x68]
00000000004c6980	str	w8, [sp, #0x6c]
00000000004c6984	add	x0, sp, #0x58
00000000004c6988	bl	__ZN5boost6detail18lcast_put_unsignedINSt3__111char_traitsIcEEjcE7convertEv
00000000004c698c	mov	x1, x0
00000000004c6990	tbz	w22, #0x1f, 0x4c699c
00000000004c6994	mov	w8, #0x2d
00000000004c6998	strb	w8, [x1, #-0x1]!
00000000004c699c	stp	x1, x21, [x29, #-0x38]
00000000004c69a0	sub	x3, x21, x1
00000000004c69a4	add	x0, sp, #0x8
00000000004c69a8	mov	x2, x21
00000000004c69ac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE16__assign_trivialB8ue170006IPKcS8_EEvT_T0_m
00000000004c69b0	add	x8, x20, #0x8
00000000004c69b4	ldrb	w9, [x20, #0x1f]
00000000004c69b8	sxtb	w10, w9
00000000004c69bc	ldp	x11, x12, [x20, #0x8]
00000000004c69c0	cmp	w10, #0x0
00000000004c69c4	csel	x2, x11, x8, lt
00000000004c69c8	csel	x3, x12, x9, lt
00000000004c69cc	add	x0, sp, #0x8
00000000004c69d0	mov	x1, #0x0
00000000004c69d4	bl	0x5754e8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKcm
00000000004c69d8	add	x8, sp, #0x20
00000000004c69dc	add	x20, x8, #0x8
00000000004c69e0	ldp	x21, x8, [x0]
00000000004c69e4	stur	x8, [x29, #-0x60]
00000000004c69e8	ldur	x8, [x0, #0xf]
00000000004c69ec	stur	x8, [x29, #-0x59]
00000000004c69f0	ldrb	w22, [x0, #0x17]
00000000004c69f4	stp	xzr, xzr, [x0, #0x8]
00000000004c69f8	str	xzr, [x0]
00000000004c69fc	ldrsb	w8, [sp, #0x37]
00000000004c6a00	tbz	w8, #0x1f, 0x4c6a0c
00000000004c6a04	ldr	x0, [sp, #0x20]
00000000004c6a08	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c6a0c	str	x21, [sp, #0x20]
00000000004c6a10	ldur	x8, [x29, #-0x60]
00000000004c6a14	str	x8, [x20]
00000000004c6a18	ldur	x8, [x29, #-0x59]
00000000004c6a1c	stur	x8, [x20, #0x7]
00000000004c6a20	strb	w22, [sp, #0x37]
00000000004c6a24	ldrsb	w8, [sp, #0x1f]
00000000004c6a28	tbz	w8, #0x1f, 0x4c6a34
00000000004c6a2c	ldr	x0, [sp, #0x8]
00000000004c6a30	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c6a34	add	x0, sp, #0x20
00000000004c6a38	add	x1, sp, #0x38
00000000004c6a3c	mov	w2, #0x1
00000000004c6a40	bl	__ZN14ToolbarContext7Context17SSetLocalizedTextERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERKPK10__CFStringb
00000000004c6a44	ldrsb	w8, [sp, #0x37]
00000000004c6a48	tbz	w8, #0x1f, 0x4c6a54
00000000004c6a4c	ldr	x0, [sp, #0x20]
00000000004c6a50	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c6a54	ldrb	w8, [sp, #0x57]
00000000004c6a58	tbz	w8, #0x7, 0x4c6a64
00000000004c6a5c	ldr	x0, [sp, #0x40]
00000000004c6a60	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c6a64	ldur	x8, [x29, #-0x28]
00000000004c6a68	adrp	x9, 436 ; 0x67a000
00000000004c6a6c	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000004c6a70	ldr	x9, [x9]
00000000004c6a74	cmp	x9, x8
00000000004c6a78	b.ne	0x4c6a94
00000000004c6a7c	mov	x0, x19
00000000004c6a80	ldp	x29, x30, [sp, #0xd0]
00000000004c6a84	ldp	x20, x19, [sp, #0xc0]
00000000004c6a88	ldp	x22, x21, [sp, #0xb0]
00000000004c6a8c	add	sp, sp, #0xe0
00000000004c6a90	ret
00000000004c6a94	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000004c6a98	b	0x4c6ac4
00000000004c6a9c	mov	x19, x0
00000000004c6aa0	ldursb	w8, [x29, #-0x39]
00000000004c6aa4	tbz	w8, #0x1f, 0x4c6ae8
00000000004c6aa8	ldur	x0, [x29, #-0x50]
00000000004c6aac	b	0x4c6ae4
00000000004c6ab0	b	0x4c6ab4
00000000004c6ab4	mov	x19, x0
00000000004c6ab8	b	0x4c6ae8
00000000004c6abc	mov	x19, x0
00000000004c6ac0	b	0x4c6ad8
00000000004c6ac4	mov	x19, x0
00000000004c6ac8	ldrsb	w8, [sp, #0x1f]
00000000004c6acc	tbz	w8, #0x1f, 0x4c6ad8
00000000004c6ad0	ldr	x0, [sp, #0x8]
00000000004c6ad4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c6ad8	ldrsb	w8, [sp, #0x37]
00000000004c6adc	tbz	w8, #0x1f, 0x4c6ae8
00000000004c6ae0	ldr	x0, [sp, #0x20]
00000000004c6ae4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c6ae8	ldrsb	w8, [sp, #0x57]
00000000004c6aec	tbz	w8, #0x1f, 0x4c6af8
00000000004c6af0	ldr	x0, [sp, #0x40]
00000000004c6af4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004c6af8	mov	x0, x19
00000000004c6afc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TextSet::~TextSet()`

- **符号原名**：`__ZN7TextSetD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004c7a8c	stp	x29, x30, [sp, #-0x10]!
00000000004c7a90	mov	x29, sp
00000000004c7a94	bl	__ZN14XMLBasedObjectD2Ev
00000000004c7a98	ldp	x29, x30, [sp], #0x10
00000000004c7a9c	b	0x5759a4 ; symbol stub for: __ZdlPv
```

