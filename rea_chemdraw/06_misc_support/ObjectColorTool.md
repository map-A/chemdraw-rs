# 类反汇编规范：`ObjectColorTool`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ObjectColorTool::ObjectColorTool(CdSelection const&)` | 2 | Trivial/Inline |
| `ObjectColorTool::ObjectColorTool(CdSelection const&)` | 2 | Trivial/Inline |
| `ObjectColorTool::HasColor() const` | 37 | Complex |
| `ObjectColorTool::GetColor() const` | 92 | Complex |
| `ObjectColorTool::SetColor(CDColor const&) const` | 3 | Trivial/Inline |
| `ObjectColorTool::GetHexColor() const` | 14 | Medium |
| `ObjectColorTool::SetHexColor(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 19 | Medium |
| `ObjectColorTool::ReplaceColor(CDColor const&, CDColor const&) const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ObjectColorTool::GetColor() const`

- **符号原名**：`__ZNK15ObjectColorTool8GetColorEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：92 行

```asm
0000000000025730	sub	sp, sp, #0x60
0000000000025734	stp	x22, x21, [sp, #0x30]
0000000000025738	stp	x20, x19, [sp, #0x40]
000000000002573c	stp	x29, x30, [sp, #0x50]
0000000000025740	add	x29, sp, #0x50
0000000000025744	mov	x19, x8
0000000000025748	ldr	x20, [x0]
000000000002574c	mov	x0, x20
0000000000025750	bl	__ZNK11CdSelection33RefreshCachedAllSelectableObjectsEv
0000000000025754	ldr	x21, [x20, #0x68]
0000000000025758	ldr	x22, [x21], #0x8
000000000002575c	cmp	x22, x21
0000000000025760	b.eq	0x257b8
0000000000025764	ldr	x20, [x22, #0x20]
0000000000025768	ldr	x8, [x20]
000000000002576c	ldr	x8, [x8, #0x60]
0000000000025770	mov	x0, x20
0000000000025774	mov	w1, #0x301
0000000000025778	blr	x8
000000000002577c	tbnz	w0, #0x0, 0x2581c
0000000000025780	ldr	x9, [x22, #0x8]
0000000000025784	cbz	x9, 0x25798
0000000000025788	mov	x8, x9
000000000002578c	ldr	x9, [x9]
0000000000025790	cbnz	x9, 0x25788
0000000000025794	b	0x257ac
0000000000025798	ldr	x8, [x22, #0x10]
000000000002579c	ldr	x9, [x8]
00000000000257a0	cmp	x9, x22
00000000000257a4	mov	x22, x8
00000000000257a8	b.ne	0x25798
00000000000257ac	mov	x22, x8
00000000000257b0	cmp	x8, x21
00000000000257b4	b.ne	0x25764
00000000000257b8	mov	w0, #0x20
00000000000257bc	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000000257c0	mov	x19, x0
00000000000257c4	adrp	x1, 1520 ; 0x615000
00000000000257c8	add	x1, x1, #0x883 ; literal pool for: "false"
00000000000257cc	add	x0, sp, #0x18
00000000000257d0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000257d4	adrp	x1, 1520 ; 0x615000
00000000000257d8	add	x1, x1, #0x889 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/ObjectColorTool.cpp"
00000000000257dc	mov	x0, sp
00000000000257e0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000257e4	mov	w21, #0x1
00000000000257e8	add	x1, sp, #0x18
00000000000257ec	mov	x2, sp
00000000000257f0	mov	x0, x19
00000000000257f4	mov	w3, #0x60
00000000000257f8	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000000257fc	mov	w21, #0x0
0000000000025800	adrp	x1, 1621 ; 0x67a000
0000000000025804	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
0000000000025808	adrp	x2, 1620 ; 0x679000
000000000002580c	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
0000000000025810	mov	x0, x19
0000000000025814	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000025818	brk	#0x1
000000000002581c	ldr	x8, [x20]
0000000000025820	ldr	x1, [x8, #0x308]
0000000000025824	mov	x8, x19
0000000000025828	mov	x0, x20
000000000002582c	ldp	x29, x30, [sp, #0x50]
0000000000025830	ldp	x20, x19, [sp, #0x40]
0000000000025834	ldp	x22, x21, [sp, #0x30]
0000000000025838	add	sp, sp, #0x60
000000000002583c	br	x1
0000000000025840	mov	x20, x0
0000000000025844	ldrsb	w8, [sp, #0x17]
0000000000025848	tbz	w8, #0x1f, 0x25854
000000000002584c	ldr	x0, [sp]
0000000000025850	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000025854	ldrsb	w8, [sp, #0x2f]
0000000000025858	tbz	w8, #0x1f, 0x2586c
000000000002585c	ldr	x0, [sp, #0x18]
0000000000025860	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000025864	tbnz	w21, #0x0, 0x25890
0000000000025868	b	0x25898
000000000002586c	cbnz	w21, 0x25890
0000000000025870	b	0x25898
0000000000025874	mov	x20, x0
0000000000025878	ldrsb	w8, [sp, #0x2f]
000000000002587c	tbz	w8, #0x1f, 0x25890
0000000000025880	ldr	x0, [sp, #0x18]
0000000000025884	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000025888	b	0x25890
000000000002588c	mov	x20, x0
0000000000025890	mov	x0, x19
0000000000025894	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000025898	mov	x0, x20
000000000002589c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ObjectColorTool::HasColor() const`

- **符号原名**：`__ZNK15ObjectColorTool8HasColorEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
000000000002569c	stp	x20, x19, [sp, #-0x20]!
00000000000256a0	stp	x29, x30, [sp, #0x10]
00000000000256a4	add	x29, sp, #0x10
00000000000256a8	ldr	x19, [x0]
00000000000256ac	mov	x0, x19
00000000000256b0	bl	__ZNK11CdSelection33RefreshCachedAllSelectableObjectsEv
00000000000256b4	ldr	x19, [x19, #0x68]
00000000000256b8	ldr	x20, [x19], #0x8
00000000000256bc	cmp	x20, x19
00000000000256c0	b.eq	0x25718
00000000000256c4	ldr	x0, [x20, #0x20]
00000000000256c8	ldr	x8, [x0]
00000000000256cc	ldr	x8, [x8, #0x60]
00000000000256d0	mov	w1, #0x301
00000000000256d4	blr	x8
00000000000256d8	tbnz	w0, #0x0, 0x25720
00000000000256dc	ldr	x9, [x20, #0x8]
00000000000256e0	cbz	x9, 0x256f4
00000000000256e4	mov	x8, x9
00000000000256e8	ldr	x9, [x9]
00000000000256ec	cbnz	x9, 0x256e4
00000000000256f0	b	0x25708
00000000000256f4	ldr	x8, [x20, #0x10]
00000000000256f8	ldr	x9, [x8]
00000000000256fc	cmp	x9, x20
0000000000025700	mov	x20, x8
0000000000025704	b.ne	0x256f4
0000000000025708	mov	x20, x8
000000000002570c	cmp	x8, x19
0000000000025710	b.ne	0x256c4
0000000000025714	b	0x25724
0000000000025718	mov	w0, #0x0
000000000002571c	b	0x25724
0000000000025720	mov	w0, #0x1
0000000000025724	ldp	x29, x30, [sp, #0x10]
0000000000025728	ldp	x20, x19, [sp], #0x20
000000000002572c	ret
```

### `ObjectColorTool::SetHexColor(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK15ObjectColorTool11SetHexColorERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
0000000000025a84	sub	sp, sp, #0x30
0000000000025a88	stp	x20, x19, [sp, #0x10]
0000000000025a8c	stp	x29, x30, [sp, #0x20]
0000000000025a90	add	x29, sp, #0x20
0000000000025a94	mov	x19, x1
0000000000025a98	mov	x20, x0
0000000000025a9c	mov	x0, sp
0000000000025aa0	bl	__ZN7CDColorC1Ev
0000000000025aa4	mov	x0, sp
0000000000025aa8	mov	x1, x19
0000000000025aac	bl	__ZN7CDColor6SetHexERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000025ab0	ldr	x0, [x20]
0000000000025ab4	mov	x1, sp
0000000000025ab8	mov	x2, #0x0
0000000000025abc	bl	__ZN12_GLOBAL__N_110ApplyColorERK11CdSelectionRK7CDColorPS4_
0000000000025ac0	ldp	x29, x30, [sp, #0x20]
0000000000025ac4	ldp	x20, x19, [sp, #0x10]
0000000000025ac8	add	sp, sp, #0x30
0000000000025acc	ret
```

### `ObjectColorTool::GetHexColor() const`

- **符号原名**：`__ZNK15ObjectColorTool11GetHexColorEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
0000000000025a4c	sub	sp, sp, #0x30
0000000000025a50	stp	x20, x19, [sp, #0x10]
0000000000025a54	stp	x29, x30, [sp, #0x20]
0000000000025a58	add	x29, sp, #0x20
0000000000025a5c	mov	x19, x8
0000000000025a60	mov	x8, sp
0000000000025a64	bl	__ZNK15ObjectColorTool8GetColorEv
0000000000025a68	mov	x0, sp
0000000000025a6c	mov	x8, x19
0000000000025a70	bl	__ZNK7CDColor9GetHexRGBEv
0000000000025a74	ldp	x29, x30, [sp, #0x20]
0000000000025a78	ldp	x20, x19, [sp, #0x10]
0000000000025a7c	add	sp, sp, #0x30
0000000000025a80	ret
```

