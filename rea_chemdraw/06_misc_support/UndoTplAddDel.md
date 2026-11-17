# 类反汇编规范：`UndoTplAddDel`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoTplAddDel::UndoTplAddDel(DocumentMac*, bool, bool, int, int)` | 52 | Complex |
| `UndoTplAddDel::UndoTplAddDel(DocumentMac*, bool, bool, int, int)` | 1 | Trivial/Inline |
| `UndoTplAddDel::~UndoTplAddDel()` | 90 | Complex |
| `UndoTplAddDel::~UndoTplAddDel()` | 1 | Trivial/Inline |
| `UndoTplAddDel::~UndoTplAddDel()` | 5 | Medium |
| `UndoTplAddDel::Perform()` | 143 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoTplAddDel::Perform()`

- **符号原名**：`__ZN13UndoTplAddDel7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：143 行

```asm
000000000049e43c	stp	x22, x21, [sp, #-0x30]!
000000000049e440	stp	x20, x19, [sp, #0x10]
000000000049e444	stp	x29, x30, [sp, #0x20]
000000000049e448	add	x29, sp, #0x20
000000000049e44c	mov	x19, x0
000000000049e450	ldr	w21, [x0, #0x48]
000000000049e454	tbnz	w21, #0x1f, 0x49e5cc
000000000049e458	mov	w0, #0x50
000000000049e45c	bl	0x5759bc ; symbol stub for: __Znwm
000000000049e460	mov	x20, x0
000000000049e464	ldr	x1, [x19, #0x18]
000000000049e468	ldrb	w8, [x19, #0x44]
000000000049e46c	cmp	w8, #0x0
000000000049e470	cset	w2, eq
000000000049e474	ldrb	w3, [x19, #0x45]
000000000049e478	ldr	w4, [x19, #0x8]
000000000049e47c	mov	x5, x21
000000000049e480	bl	__ZN13UndoTplAddDelC1EP11DocumentMacbbii
000000000049e484	mov	x0, x19
000000000049e488	mov	x1, x20
000000000049e48c	mov	w2, #0x1
000000000049e490	bl	__ZN11UndoCommand12UndoByObjectEPS_b
000000000049e494	adrp	x8, 554 ; 0x6c8000
000000000049e498	ldr	x0, [x8, #0x9a8] ; Objc class ref: bad class ref
000000000049e49c	ldr	x2, [x19, #0x18]
000000000049e4a0	bl	"_objc_msgSend$CDTemplateDocumentForDocument:"
000000000049e4a4	mov	x29, x29
000000000049e4a8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000049e4ac	mov	x20, x0
000000000049e4b0	adrp	x2, 531 ; 0x6b1000
000000000049e4b4	add	x2, x2, #0x398 ; Objc cfstring ref: @"bad cfstring ref"
000000000049e4b8	bl	"_objc_msgSend$willChangeValueForKey:"
000000000049e4bc	adrp	x2, 531 ; 0x6b1000
000000000049e4c0	add	x2, x2, #0x3b8 ; Objc cfstring ref: @"bad cfstring ref"
000000000049e4c4	mov	x0, x20
000000000049e4c8	bl	"_objc_msgSend$willChangeValueForKey:"
000000000049e4cc	adrp	x2, 532 ; 0x6b2000
000000000049e4d0	add	x2, x2, #0x278 ; Objc cfstring ref: @"bad cfstring ref"
000000000049e4d4	mov	x0, x20
000000000049e4d8	bl	"_objc_msgSend$willChangeValueForKey:"
000000000049e4dc	adrp	x2, 534 ; 0x6b4000
000000000049e4e0	add	x2, x2, #0x8b8 ; Objc cfstring ref: @"bad cfstring ref"
000000000049e4e4	mov	x0, x20
000000000049e4e8	bl	"_objc_msgSend$willChangeValueForKey:"
000000000049e4ec	adrp	x2, 534 ; 0x6b4000
000000000049e4f0	add	x2, x2, #0x8d8 ; Objc cfstring ref: @"bad cfstring ref"
000000000049e4f4	mov	x0, x20
000000000049e4f8	bl	"_objc_msgSend$willChangeValueForKey:"
000000000049e4fc	add	x9, x19, #0x20
000000000049e500	ldr	x0, [x19, #0x18]
000000000049e504	add	x8, x0, #0x188
000000000049e508	cmp	x8, x9
000000000049e50c	b.eq	0x49e528
000000000049e510	ldp	x1, x2, [x19, #0x20]
000000000049e514	sub	x9, x2, x1
000000000049e518	asr	x3, x9, #3
000000000049e51c	mov	x0, x8
000000000049e520	bl	__ZNSt3__16vectorIP4PageNS_9allocatorIS2_EEE18__assign_with_sizeB8ue170006IPS2_S7_EEvT_T0_l
000000000049e524	ldr	x0, [x19, #0x18]
000000000049e528	ldp	w8, w9, [x19, #0x38]
000000000049e52c	strh	w8, [x0, #0x1da]
000000000049e530	strh	w9, [x0, #0x1dc]
000000000049e534	ldr	w1, [x19, #0x40]
000000000049e538	bl	__ZN12DocumentBase10SetCurPageEi
000000000049e53c	mov	x0, x20
000000000049e540	bl	_objc_msgSend$invalidateThumbnails
000000000049e544	adrp	x2, 531 ; 0x6b1000
000000000049e548	add	x2, x2, #0x398 ; Objc cfstring ref: @"bad cfstring ref"
000000000049e54c	mov	x0, x20
000000000049e550	bl	"_objc_msgSend$didChangeValueForKey:"
000000000049e554	adrp	x2, 531 ; 0x6b1000
000000000049e558	add	x2, x2, #0x3b8 ; Objc cfstring ref: @"bad cfstring ref"
000000000049e55c	mov	x0, x20
000000000049e560	bl	"_objc_msgSend$didChangeValueForKey:"
000000000049e564	adrp	x2, 532 ; 0x6b2000
000000000049e568	add	x2, x2, #0x278 ; Objc cfstring ref: @"bad cfstring ref"
000000000049e56c	mov	x0, x20
000000000049e570	bl	"_objc_msgSend$didChangeValueForKey:"
000000000049e574	adrp	x2, 534 ; 0x6b4000
000000000049e578	add	x2, x2, #0x8b8 ; Objc cfstring ref: @"bad cfstring ref"
000000000049e57c	mov	x0, x20
000000000049e580	bl	"_objc_msgSend$didChangeValueForKey:"
000000000049e584	adrp	x2, 534 ; 0x6b4000
000000000049e588	add	x2, x2, #0x8d8 ; Objc cfstring ref: @"bad cfstring ref"
000000000049e58c	mov	x0, x20
000000000049e590	bl	"_objc_msgSend$didChangeValueForKey:"
000000000049e594	ldr	x8, [x19, #0x20]
000000000049e598	str	x8, [x19, #0x28]
000000000049e59c	bl	__Z27GetSelectedTemplateDocumentv
000000000049e5a0	ldr	x8, [x19, #0x18]
000000000049e5a4	cmp	x0, x8
000000000049e5a8	b.ne	0x49e5b8
000000000049e5ac	mov	x0, #0x0
000000000049e5b0	mov	x1, #-0x1
000000000049e5b4	bl	__Z31SetSelectedTemplateToolDocumentP18CDTemplateDocumentl
000000000049e5b8	mov	x0, x20
000000000049e5bc	ldp	x29, x30, [sp, #0x20]
000000000049e5c0	ldp	x20, x19, [sp, #0x10]
000000000049e5c4	ldp	x22, x21, [sp], #0x30
000000000049e5c8	b	0x575fd4 ; symbol stub for: _objc_release
000000000049e5cc	ldrb	w8, [x19, #0x44]
000000000049e5d0	cbz	w8, 0x49e608
000000000049e5d4	ldrb	w21, [x19, #0x45]
000000000049e5d8	mov	w0, #0x50
000000000049e5dc	bl	0x5759bc ; symbol stub for: __Znwm
000000000049e5e0	mov	x20, x0
000000000049e5e4	ldr	x1, [x19, #0x18]
000000000049e5e8	ldr	w4, [x19, #0x8]
000000000049e5ec	cbz	w21, 0x49e630
000000000049e5f0	ldr	w5, [x19, #0x38]
000000000049e5f4	mov	x0, x20
000000000049e5f8	mov	w2, #0x0
000000000049e5fc	mov	w3, #0x1
000000000049e600	bl	__ZN13UndoTplAddDelC1EP11DocumentMacbbii
000000000049e604	b	0x49e484
000000000049e608	mov	w0, #0x50
000000000049e60c	bl	0x5759bc ; symbol stub for: __Znwm
000000000049e610	mov	x20, x0
000000000049e614	ldr	x1, [x19, #0x18]
000000000049e618	ldrb	w3, [x19, #0x45]
000000000049e61c	ldr	w4, [x19, #0x8]
000000000049e620	mov	w2, #0x1
000000000049e624	mov	w5, #-0x1
000000000049e628	bl	__ZN13UndoTplAddDelC1EP11DocumentMacbbii
000000000049e62c	b	0x49e484
000000000049e630	ldr	w5, [x19, #0x3c]
000000000049e634	mov	x0, x20
000000000049e638	mov	w2, #0x0
000000000049e63c	mov	w3, #0x0
000000000049e640	bl	__ZN13UndoTplAddDelC1EP11DocumentMacbbii
000000000049e644	b	0x49e484
000000000049e648	b	0x49e654
000000000049e64c	b	0x49e654
000000000049e650	b	0x49e654
000000000049e654	mov	x19, x0
000000000049e658	mov	x0, x20
000000000049e65c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000049e660	b	0x49e670
000000000049e664	mov	x19, x0
000000000049e668	mov	x0, x20
000000000049e66c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000049e670	mov	x0, x19
000000000049e674	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoTplAddDel::~UndoTplAddDel()`

- **符号原名**：`__ZN13UndoTplAddDelD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：90 行

```asm
000000000003a37c	stp	x22, x21, [sp, #-0x30]!
000000000003a380	stp	x20, x19, [sp, #0x10]
000000000003a384	stp	x29, x30, [sp, #0x20]
000000000003a388	add	x29, sp, #0x20
000000000003a38c	mov	x19, x0
000000000003a390	adrp	x8, 1603 ; 0x67d000
000000000003a394	add	x8, x8, #0x90
000000000003a398	str	x8, [x0]
000000000003a39c	ldrb	w8, [x0, #0x44]
000000000003a3a0	cbz	w8, 0x3a3c8
000000000003a3a4	ldr	x0, [x19, #0x20]
000000000003a3a8	cbz	x0, 0x3a3b4
000000000003a3ac	str	x0, [x19, #0x28]
000000000003a3b0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003a3b4	mov	x0, x19
000000000003a3b8	ldp	x29, x30, [sp, #0x20]
000000000003a3bc	ldp	x20, x19, [sp, #0x10]
000000000003a3c0	ldp	x22, x21, [sp], #0x30
000000000003a3c4	b	__ZN11UndoCommandD2Ev
000000000003a3c8	ldrb	w8, [x19, #0x45]
000000000003a3cc	cbz	w8, 0x3a454
000000000003a3d0	ldr	w20, [x19, #0x48]
000000000003a3d4	ldr	w8, [x19, #0x3c]
000000000003a3d8	mul	w10, w8, w20
000000000003a3dc	add	w9, w8, w10
000000000003a3e0	cmp	w9, w10
000000000003a3e4	b.le	0x3a3a4
000000000003a3e8	sxtw	x21, w9
000000000003a3ec	sub	x21, x21, #0x1
000000000003a3f0	ldp	x9, x10, [x19, #0x20]
000000000003a3f4	sub	x10, x10, x9
000000000003a3f8	cmp	x21, x10, asr #3
000000000003a3fc	b.hs	0x3a444
000000000003a400	ldr	x10, [x19, #0x18]
000000000003a404	ldp	x11, x10, [x10, #0x188]
000000000003a408	cmp	x11, x10
000000000003a40c	b.eq	0x3a430
000000000003a410	ldr	x12, [x9, x21, lsl #3]
000000000003a414	ldr	x13, [x11]
000000000003a418	cmp	x13, x12
000000000003a41c	b.eq	0x3a430
000000000003a420	add	x11, x11, #0x8
000000000003a424	cmp	x11, x10
000000000003a428	b.ne	0x3a414
000000000003a42c	mov	x11, x10
000000000003a430	cmp	x11, x10
000000000003a434	b.ne	0x3a444
000000000003a438	ldr	x0, [x9, x21, lsl #3]
000000000003a43c	bl	__ZN4Page14KillAllObjectsEv
000000000003a440	ldr	w8, [x19, #0x3c]
000000000003a444	mul	w9, w8, w20
000000000003a448	cmp	x21, w9, sxtw
000000000003a44c	b.gt	0x3a3ec
000000000003a450	b	0x3a3a4
000000000003a454	ldr	w8, [x19, #0x38]
000000000003a458	subs	w10, w8, #0x1
000000000003a45c	b.lt	0x3a3a4
000000000003a460	mov	w20, #0x0
000000000003a464	ldr	w9, [x19, #0x3c]
000000000003a468	ldr	w11, [x19, #0x48]
000000000003a46c	madd	w10, w10, w9, w11
000000000003a470	sxtw	x21, w10
000000000003a474	ldp	x10, x11, [x19, #0x20]
000000000003a478	sub	x11, x11, x10
000000000003a47c	cmp	x21, x11, asr #3
000000000003a480	b.hs	0x3a4c8
000000000003a484	ldr	x11, [x19, #0x18]
000000000003a488	ldp	x12, x11, [x11, #0x188]
000000000003a48c	cmp	x12, x11
000000000003a490	b.eq	0x3a4b4
000000000003a494	ldr	x13, [x10, x21, lsl #3]
000000000003a498	ldr	x14, [x12]
000000000003a49c	cmp	x14, x13
000000000003a4a0	b.eq	0x3a4b4
000000000003a4a4	add	x12, x12, #0x8
000000000003a4a8	cmp	x12, x11
000000000003a4ac	b.ne	0x3a498
000000000003a4b0	mov	x12, x11
000000000003a4b4	cmp	x12, x11
000000000003a4b8	b.ne	0x3a4c8
000000000003a4bc	ldr	x0, [x10, x21, lsl #3]
000000000003a4c0	bl	__ZN4Page14KillAllObjectsEv
000000000003a4c4	ldp	w8, w9, [x19, #0x38]
000000000003a4c8	add	w20, w20, #0x1
000000000003a4cc	sub	w10, w21, w9
000000000003a4d0	cmp	w20, w8
000000000003a4d4	b.lt	0x3a470
000000000003a4d8	b	0x3a3a4
000000000003a4dc	bl	___clang_call_terminate
000000000003a4e0	bl	___clang_call_terminate
```

### `UndoTplAddDel::UndoTplAddDel(DocumentMac*, bool, bool, int, int)`

- **符号原名**：`__ZN13UndoTplAddDelC2EP11DocumentMacbbii`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：52 行

```asm
000000000003a2a8	stp	x24, x23, [sp, #-0x40]!
000000000003a2ac	stp	x22, x21, [sp, #0x10]
000000000003a2b0	stp	x20, x19, [sp, #0x20]
000000000003a2b4	stp	x29, x30, [sp, #0x30]
000000000003a2b8	add	x29, sp, #0x30
000000000003a2bc	mov	x22, x5
000000000003a2c0	mov	x23, x3
000000000003a2c4	mov	x24, x2
000000000003a2c8	mov	x21, x1
000000000003a2cc	mov	x19, x0
000000000003a2d0	mov	x2, x4
000000000003a2d4	bl	__ZN11UndoCommandC2EP11DocumentMaci
000000000003a2d8	adrp	x8, 1603 ; 0x67d000
000000000003a2dc	add	x8, x8, #0x90
000000000003a2e0	str	x8, [x0]
000000000003a2e4	mov	x20, x0
000000000003a2e8	str	xzr, [x20, #0x20]!
000000000003a2ec	str	x21, [x0, #0x18]
000000000003a2f0	stp	xzr, xzr, [x0, #0x28]
000000000003a2f4	ldrsh	w8, [x21, #0x1da]
000000000003a2f8	ldrsh	w9, [x21, #0x1dc]
000000000003a2fc	stp	w8, w9, [x0, #0x38]
000000000003a300	ldr	w8, [x21, #0x2f8]
000000000003a304	str	w8, [x0, #0x40]
000000000003a308	strb	w24, [x0, #0x44]
000000000003a30c	strb	w23, [x0, #0x45]
000000000003a310	str	w22, [x0, #0x48]
000000000003a314	mov	x0, x21
000000000003a318	bl	__Z17InvalAllTemplatesP11DocumentMac
000000000003a31c	add	x8, x21, #0x188
000000000003a320	cmp	x20, x8
000000000003a324	b.eq	0x3a33c
000000000003a328	ldp	x1, x2, [x21, #0x188]
000000000003a32c	sub	x8, x2, x1
000000000003a330	asr	x3, x8, #3
000000000003a334	mov	x0, x20
000000000003a338	bl	__ZNSt3__16vectorIP4PageNS_9allocatorIS2_EEE18__assign_with_sizeB8ue170006IPS2_S7_EEvT_T0_l
000000000003a33c	mov	x0, x19
000000000003a340	ldp	x29, x30, [sp, #0x30]
000000000003a344	ldp	x20, x19, [sp, #0x20]
000000000003a348	ldp	x22, x21, [sp, #0x10]
000000000003a34c	ldp	x24, x23, [sp], #0x40
000000000003a350	ret
000000000003a354	mov	x21, x0
000000000003a358	ldr	x0, [x20]
000000000003a35c	cbz	x0, 0x3a368
000000000003a360	str	x0, [x19, #0x28]
000000000003a364	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003a368	mov	x0, x19
000000000003a36c	bl	__ZN11UndoCommandD2Ev
000000000003a370	mov	x0, x21
000000000003a374	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoTplAddDel::~UndoTplAddDel()`

- **符号原名**：`__ZN13UndoTplAddDelD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000003a4e8	stp	x29, x30, [sp, #-0x10]!
000000000003a4ec	mov	x29, sp
000000000003a4f0	bl	__ZN13UndoTplAddDelD2Ev
000000000003a4f4	ldp	x29, x30, [sp], #0x10
000000000003a4f8	b	0x5759a4 ; symbol stub for: __ZdlPv
```

