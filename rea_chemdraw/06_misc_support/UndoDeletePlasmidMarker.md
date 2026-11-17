# 类反汇编规范：`UndoDeletePlasmidMarker`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoDeletePlasmidMarker::Perform()` | 88 | Complex |
| `UndoDeletePlasmidMarker::~UndoDeletePlasmidMarker()` | 16 | Medium |
| `UndoDeletePlasmidMarker::~UndoDeletePlasmidMarker()` | 16 | Medium |
| `UndoDeletePlasmidMarker::~UndoDeletePlasmidMarker()` | 17 | Medium |
| `UndoDeletePlasmidMarker::UndoDeletePlasmidMarker(CDPlasmidMarker*)` | 27 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoDeletePlasmidMarker::Perform()`

- **符号原名**：`__ZN23UndoDeletePlasmidMarker7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：88 行

```asm
000000000001e5bc	stp	x22, x21, [sp, #-0x30]!
000000000001e5c0	stp	x20, x19, [sp, #0x10]
000000000001e5c4	stp	x29, x30, [sp, #0x20]
000000000001e5c8	add	x29, sp, #0x20
000000000001e5cc	mov	x19, x0
000000000001e5d0	ldr	x0, [x0, #0x18]
000000000001e5d4	mov	w1, #0x0
000000000001e5d8	bl	__ZN8CDObject10SetDeletedEb
000000000001e5dc	ldr	x20, [x19, #0x18]
000000000001e5e0	mov	w0, #0x30
000000000001e5e4	bl	0x5759bc ; symbol stub for: __Znwm
000000000001e5e8	mov	x21, x0
000000000001e5ec	mov	x1, x20
000000000001e5f0	bl	__ZN16UndoCreateObjectC1EP8CDObject
000000000001e5f4	ldr	x8, [x20]
000000000001e5f8	ldr	x8, [x8, #0x1c8]
000000000001e5fc	mov	x0, x20
000000000001e600	mov	x1, x21
000000000001e604	mov	w2, #0x1
000000000001e608	blr	x8
000000000001e60c	ldr	x21, [x19, #0x20]
000000000001e610	ldp	x8, x9, [x21, #0x110]
000000000001e614	cmp	x8, x9
000000000001e618	b.eq	0x1e62c
000000000001e61c	ldr	x9, [x19, #0x18]
000000000001e620	str	x9, [x8], #0x8
000000000001e624	str	x8, [x21, #0x110]
000000000001e628	b	0x1e6bc
000000000001e62c	add	x20, x21, #0x108
000000000001e630	ldr	x9, [x20]
000000000001e634	sub	x8, x8, x9
000000000001e638	asr	x22, x8, #3
000000000001e63c	add	x9, x22, #0x1
000000000001e640	lsr	x10, x9, #61
000000000001e644	cbnz	x10, 0x1e700
000000000001e648	asr	x10, x8, #2
000000000001e64c	cmp	x10, x9
000000000001e650	csel	x9, x10, x9, hi
000000000001e654	mov	x10, #0x7ffffffffffffff8
000000000001e658	mov	x11, #0x1fffffffffffffff
000000000001e65c	cmp	x8, x10
000000000001e660	csel	x1, x9, x11, lo
000000000001e664	cbz	x1, 0x1e674
000000000001e668	add	x0, x21, #0x118
000000000001e66c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP15CDPlasmidMarkerEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000001e670	b	0x1e678
000000000001e674	mov	x0, #0x0
000000000001e678	add	x9, x0, x22, lsl #3
000000000001e67c	add	x8, x0, x1, lsl #3
000000000001e680	ldr	x11, [x19, #0x18]
000000000001e684	mov	x10, x9
000000000001e688	str	x11, [x10], #0x8
000000000001e68c	ldp	x11, x0, [x21, #0x108]
000000000001e690	cmp	x0, x11
000000000001e694	b.eq	0x1e6ac
000000000001e698	ldr	x12, [x0, #-0x8]!
000000000001e69c	str	x12, [x9, #-0x8]!
000000000001e6a0	cmp	x0, x11
000000000001e6a4	b.ne	0x1e698
000000000001e6a8	ldr	x0, [x20]
000000000001e6ac	stp	x9, x10, [x21, #0x108]
000000000001e6b0	str	x8, [x21, #0x118]
000000000001e6b4	cbz	x0, 0x1e6bc
000000000001e6b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001e6bc	ldr	x20, [x19, #0x18]
000000000001e6c0	bl	__Z14GetCurrentToolv
000000000001e6c4	cmp	w0, #0x6
000000000001e6c8	cset	w1, eq
000000000001e6cc	ldr	x8, [x20]
000000000001e6d0	ldr	x8, [x8, #0x10]
000000000001e6d4	mov	x0, x20
000000000001e6d8	blr	x8
000000000001e6dc	ldr	x0, [x19, #0x20]
000000000001e6e0	ldr	x8, [x0]
000000000001e6e4	ldr	x8, [x8, #0x348]
000000000001e6e8	blr	x8
000000000001e6ec	str	xzr, [x19, #0x18]
000000000001e6f0	ldp	x29, x30, [sp, #0x20]
000000000001e6f4	ldp	x20, x19, [sp, #0x10]
000000000001e6f8	ldp	x22, x21, [sp], #0x30
000000000001e6fc	ret
000000000001e700	mov	x0, x20
000000000001e704	bl	__ZNKSt3__16vectorIP15CDPlasmidMarkerNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
000000000001e708	mov	x19, x0
000000000001e70c	mov	x0, x21
000000000001e710	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001e714	mov	x0, x19
000000000001e718	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoDeletePlasmidMarker::UndoDeletePlasmidMarker(CDPlasmidMarker*)`

- **符号原名**：`__ZN23UndoDeletePlasmidMarkerC2EP15CDPlasmidMarker`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
00000000003eb8ec	stp	x20, x19, [sp, #-0x20]!
00000000003eb8f0	stp	x29, x30, [sp, #0x10]
00000000003eb8f4	add	x29, sp, #0x10
00000000003eb8f8	mov	x20, x1
00000000003eb8fc	mov	x19, x0
00000000003eb900	ldr	x8, [x1, #0x70]
00000000003eb904	ldr	x1, [x8, #0x8]
00000000003eb908	mov	w2, #0xcf
00000000003eb90c	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000003eb910	adrp	x8, 657 ; 0x67c000
00000000003eb914	add	x8, x8, #0x5e0
00000000003eb918	add	x8, x8, #0x10
00000000003eb91c	str	x8, [x0]
00000000003eb920	str	x20, [x0, #0x18]
00000000003eb924	ldr	x0, [x20, #0x68]
00000000003eb928	cbz	x0, 0x3eb944
00000000003eb92c	adrp	x1, 680 ; 0x693000
00000000003eb930	add	x1, x1, #0x818
00000000003eb934	adrp	x2, 699 ; 0x6a6000
00000000003eb938	add	x2, x2, #0x388
00000000003eb93c	mov	x3, #0x0
00000000003eb940	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003eb944	str	x0, [x19, #0x20]
00000000003eb948	mov	x0, x19
00000000003eb94c	ldp	x29, x30, [sp, #0x10]
00000000003eb950	ldp	x20, x19, [sp], #0x20
00000000003eb954	ret
```

### `UndoDeletePlasmidMarker::~UndoDeletePlasmidMarker()`

- **符号原名**：`__ZN23UndoDeletePlasmidMarkerD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
000000000001e79c	stp	x20, x19, [sp, #-0x20]!
000000000001e7a0	stp	x29, x30, [sp, #0x10]
000000000001e7a4	add	x29, sp, #0x10
000000000001e7a8	mov	x19, x0
000000000001e7ac	adrp	x8, 1630 ; 0x67c000
000000000001e7b0	add	x8, x8, #0x5f0
000000000001e7b4	str	x8, [x0]
000000000001e7b8	ldr	x0, [x0, #0x18]
000000000001e7bc	cbz	x0, 0x1e7cc
000000000001e7c0	ldr	x8, [x0]
000000000001e7c4	ldr	x8, [x8, #0x8]
000000000001e7c8	blr	x8
000000000001e7cc	mov	x0, x19
000000000001e7d0	bl	__ZN11UndoCommandD2Ev
000000000001e7d4	ldp	x29, x30, [sp, #0x10]
000000000001e7d8	ldp	x20, x19, [sp], #0x20
000000000001e7dc	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `UndoDeletePlasmidMarker::~UndoDeletePlasmidMarker()`

- **符号原名**：`__ZN23UndoDeletePlasmidMarkerD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
000000000001e71c	stp	x20, x19, [sp, #-0x20]!
000000000001e720	stp	x29, x30, [sp, #0x10]
000000000001e724	add	x29, sp, #0x10
000000000001e728	mov	x19, x0
000000000001e72c	adrp	x8, 1630 ; 0x67c000
000000000001e730	add	x8, x8, #0x5f0
000000000001e734	str	x8, [x0]
000000000001e738	ldr	x0, [x0, #0x18]
000000000001e73c	cbz	x0, 0x1e74c
000000000001e740	ldr	x8, [x0]
000000000001e744	ldr	x8, [x8, #0x8]
000000000001e748	blr	x8
000000000001e74c	mov	x0, x19
000000000001e750	ldp	x29, x30, [sp, #0x10]
000000000001e754	ldp	x20, x19, [sp], #0x20
000000000001e758	b	__ZN11UndoCommandD2Ev
```

### `UndoDeletePlasmidMarker::~UndoDeletePlasmidMarker()`

- **符号原名**：`__ZN23UndoDeletePlasmidMarkerD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
000000000001e75c	stp	x20, x19, [sp, #-0x20]!
000000000001e760	stp	x29, x30, [sp, #0x10]
000000000001e764	add	x29, sp, #0x10
000000000001e768	mov	x19, x0
000000000001e76c	adrp	x8, 1630 ; 0x67c000
000000000001e770	add	x8, x8, #0x5f0
000000000001e774	str	x8, [x0]
000000000001e778	ldr	x0, [x0, #0x18]
000000000001e77c	cbz	x0, 0x1e78c
000000000001e780	ldr	x8, [x0]
000000000001e784	ldr	x8, [x8, #0x8]
000000000001e788	blr	x8
000000000001e78c	mov	x0, x19
000000000001e790	ldp	x29, x30, [sp, #0x10]
000000000001e794	ldp	x20, x19, [sp], #0x20
000000000001e798	b	__ZN11UndoCommandD2Ev
```

