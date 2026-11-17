# 类反汇编规范：`HELMUnregisteredMonomerFinder`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `HELMUnregisteredMonomerFinder::FindUnregisteredMonomersInHELMString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 314 | Complex |
| `HELMUnregisteredMonomerFinder::RemoveMonomerFromLibrary(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cceMonomerIdentifier const&) const` | 89 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `HELMUnregisteredMonomerFinder::FindUnregisteredMonomersInHELMString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN29HELMUnregisteredMonomerFinder36FindUnregisteredMonomersInHELMStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：314 行

```asm
000000000011bba8	sub	sp, sp, #0x1f0
000000000011bbac	stp	x28, x27, [sp, #0x190]
000000000011bbb0	stp	x26, x25, [sp, #0x1a0]
000000000011bbb4	stp	x24, x23, [sp, #0x1b0]
000000000011bbb8	stp	x22, x21, [sp, #0x1c0]
000000000011bbbc	stp	x20, x19, [sp, #0x1d0]
000000000011bbc0	stp	x29, x30, [sp, #0x1e0]
000000000011bbc4	add	x29, sp, #0x1e0
000000000011bbc8	mov	x21, x1
000000000011bbcc	mov	x19, x8
000000000011bbd0	sub	x8, x29, #0x80
000000000011bbd4	mov	x0, x1
000000000011bbd8	bl	0x57340c ; symbol stub for: __Z9ParseHELMRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000011bbdc	ldur	x1, [x29, #-0x80]
000000000011bbe0	cbz	x1, 0x11bf9c
000000000011bbe4	sub	x8, x29, #0x98
000000000011bbe8	stp	xzr, xzr, [x29, #-0x90]
000000000011bbec	add	x20, x8, #0x8
000000000011bbf0	stur	x20, [x29, #-0x98]
000000000011bbf4	sub	x21, x29, #0xc8
000000000011bbf8	sub	x0, x29, #0xc8
000000000011bbfc	bl	__ZN41cceBioMoleculePolymerParseOrderEnumeratorC2ER14cceBioMolecule
000000000011bc00	add	x24, x21, #0x18
000000000011bc04	ldur	x8, [x29, #-0xa0]
000000000011bc08	cmp	x8, x24
000000000011bc0c	b.eq	0x11bf50
000000000011bc10	add	x8, sp, #0x8
000000000011bc14	add	x21, x8, #0x8
000000000011bc18	mov	w25, #0x1
000000000011bc1c	stp	xzr, xzr, [x29, #-0xe0]
000000000011bc20	stur	xzr, [x29, #-0xd0]
000000000011bc24	sub	x0, x29, #0xc8
000000000011bc28	sub	x1, x29, #0xe0
000000000011bc2c	sub	x2, x29, #0xe8
000000000011bc30	bl	__ZN41cceBioMoleculePolymerParseOrderEnumerator4NextERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERP10ccePolymer
000000000011bc34	mov	x22, x0
000000000011bc38	tbz	w0, #0x0, 0x11bf2c
000000000011bc3c	ldur	x1, [x29, #-0xe8]
000000000011bc40	add	x0, sp, #0x38
000000000011bc44	mov	w2, #0x0
000000000011bc48	mov	w3, #0x0
000000000011bc4c	bl	0x574144 ; symbol stub for: __ZN27ccePolymerMonomerEnumeratorC1ERK10ccePolymerNS_19ccePMEAmbiguityTypeENS_27ccePMERepeatCountExpandTypeE
000000000011bc50	stp	x25, xzr, [sp, #0x28]
000000000011bc54	stp	xzr, xzr, [sp, #0x18]
000000000011bc58	add	x0, sp, #0x38
000000000011bc5c	add	x1, sp, #0x30
000000000011bc60	add	x2, sp, #0x20
000000000011bc64	add	x3, sp, #0x18
000000000011bc68	add	x4, sp, #0x28
000000000011bc6c	bl	0x574138 ; symbol stub for: __ZN27ccePolymerMonomerEnumerator4NextERmRP10cceMonomerS3_S0_
000000000011bc70	cmp	w0, #0x1
000000000011bc74	b.eq	0x11bf24
000000000011bc78	ldr	x0, [sp, #0x20]
000000000011bc7c	ldrb	w8, [x0, #0xe3]
000000000011bc80	cbnz	w8, 0x11bc58
000000000011bc84	bl	__ZN14MonomerHandler21GetMonomerPolymerTypeERK10cceMonomer
000000000011bc88	cmp	w0, #0x20
000000000011bc8c	b.eq	0x11bc58
000000000011bc90	ldr	x8, [sp, #0x20]
000000000011bc94	ldp	x0, x8, [x8, #0xd0]
000000000011bc98	stp	x0, x8, [sp, #0x8]
000000000011bc9c	cbz	x8, 0x11bca8
000000000011bca0	add	x8, x8, #0x8
000000000011bca4	ldadd	w25, w8, [x8]
000000000011bca8	bl	0x574ef4 ; symbol stub for: __ZNK18cceMonomerTemplate7IsValidEv
000000000011bcac	tbnz	w0, #0x0, 0x11bf18
000000000011bcb0	ldur	x8, [x29, #-0x90]
000000000011bcb4	mov	x26, x20
000000000011bcb8	mov	x27, x20
000000000011bcbc	cbz	x8, 0x11beac
000000000011bcc0	mov	x26, x20
000000000011bcc4	mov	x27, x8
000000000011bcc8	ldr	x0, [sp, #0x8]
000000000011bccc	bl	0x574e64 ; symbol stub for: __ZNK18cceMonomerTemplate14GetPolymerTypeEv
000000000011bcd0	mov	x23, x0
000000000011bcd4	ldr	x0, [x27, #0x20]
000000000011bcd8	bl	0x574e64 ; symbol stub for: __ZNK18cceMonomerTemplate14GetPolymerTypeEv
000000000011bcdc	mov	x8, x0
000000000011bce0	ldr	x0, [sp, #0x8]
000000000011bce4	cmp	w23, w8
000000000011bce8	b.ne	0x11be2c
000000000011bcec	bl	0x574e58 ; symbol stub for: __ZNK18cceMonomerTemplate14GetMonomerTypeEv
000000000011bcf0	mov	x23, x0
000000000011bcf4	ldr	x0, [x27, #0x20]
000000000011bcf8	bl	0x574e58 ; symbol stub for: __ZNK18cceMonomerTemplate14GetMonomerTypeEv
000000000011bcfc	mov	x8, x0
000000000011bd00	ldr	x0, [sp, #0x8]
000000000011bd04	cmp	w23, w8
000000000011bd08	b.ne	0x11be40
000000000011bd0c	bl	0x574f00 ; symbol stub for: __ZNK18cceMonomerTemplate9GetSymbolEv
000000000011bd10	mov	x23, x0
000000000011bd14	ldr	x0, [x27, #0x20]
000000000011bd18	bl	0x574f00 ; symbol stub for: __ZNK18cceMonomerTemplate9GetSymbolEv
000000000011bd1c	ldrb	w9, [x0, #0x17]
000000000011bd20	sxtb	w10, w9
000000000011bd24	ldp	x11, x12, [x0]
000000000011bd28	ldrb	w8, [x23, #0x17]
000000000011bd2c	sxtb	w13, w8
000000000011bd30	ldp	x15, x14, [x23]
000000000011bd34	cmp	w13, #0x0
000000000011bd38	csel	x28, x14, x8, lt
000000000011bd3c	csel	x8, x15, x23, lt
000000000011bd40	cmp	w10, #0x0
000000000011bd44	csel	x23, x12, x9, lt
000000000011bd48	csel	x1, x11, x0, lt
000000000011bd4c	cmp	x23, x28
000000000011bd50	csel	x2, x23, x28, lo
000000000011bd54	mov	x0, x8
000000000011bd58	bl	0x575e84 ; symbol stub for: _memcmp
000000000011bd5c	cmp	x28, x23
000000000011bd60	cset	w8, lo
000000000011bd64	cmp	w0, #0x0
000000000011bd68	cset	w9, lt
000000000011bd6c	csel	w8, w8, w9, eq
000000000011bd70	cmp	w8, #0x1
000000000011bd74	b.eq	0x11be58
000000000011bd78	ldr	x0, [x27, #0x20]
000000000011bd7c	bl	0x574e64 ; symbol stub for: __ZNK18cceMonomerTemplate14GetPolymerTypeEv
000000000011bd80	mov	x23, x0
000000000011bd84	ldr	x0, [sp, #0x8]
000000000011bd88	bl	0x574e64 ; symbol stub for: __ZNK18cceMonomerTemplate14GetPolymerTypeEv
000000000011bd8c	mov	x8, x0
000000000011bd90	ldr	x0, [x27, #0x20]
000000000011bd94	cmp	w23, w8
000000000011bd98	b.ne	0x11be68
000000000011bd9c	bl	0x574e58 ; symbol stub for: __ZNK18cceMonomerTemplate14GetMonomerTypeEv
000000000011bda0	mov	x23, x0
000000000011bda4	ldr	x0, [sp, #0x8]
000000000011bda8	bl	0x574e58 ; symbol stub for: __ZNK18cceMonomerTemplate14GetMonomerTypeEv
000000000011bdac	mov	x8, x0
000000000011bdb0	ldr	x0, [x27, #0x20]
000000000011bdb4	cmp	w23, w8
000000000011bdb8	b.ne	0x11be7c
000000000011bdbc	bl	0x574f00 ; symbol stub for: __ZNK18cceMonomerTemplate9GetSymbolEv
000000000011bdc0	mov	x23, x0
000000000011bdc4	ldr	x0, [sp, #0x8]
000000000011bdc8	bl	0x574f00 ; symbol stub for: __ZNK18cceMonomerTemplate9GetSymbolEv
000000000011bdcc	ldrb	w9, [x0, #0x17]
000000000011bdd0	sxtb	w10, w9
000000000011bdd4	ldp	x11, x12, [x0]
000000000011bdd8	ldrb	w8, [x23, #0x17]
000000000011bddc	sxtb	w13, w8
000000000011bde0	ldp	x15, x14, [x23]
000000000011bde4	cmp	w13, #0x0
000000000011bde8	csel	x28, x14, x8, lt
000000000011bdec	csel	x8, x15, x23, lt
000000000011bdf0	cmp	w10, #0x0
000000000011bdf4	csel	x23, x12, x9, lt
000000000011bdf8	csel	x1, x11, x0, lt
000000000011bdfc	cmp	x23, x28
000000000011be00	csel	x2, x23, x28, lo
000000000011be04	mov	x0, x8
000000000011be08	bl	0x575e84 ; symbol stub for: _memcmp
000000000011be0c	cmp	x28, x23
000000000011be10	cset	w8, lo
000000000011be14	cmp	w0, #0x0
000000000011be18	cset	w9, lt
000000000011be1c	csel	w8, w8, w9, eq
000000000011be20	cmp	w8, #0x1
000000000011be24	b.eq	0x11be94
000000000011be28	b	0x11bea4
000000000011be2c	bl	0x574e64 ; symbol stub for: __ZNK18cceMonomerTemplate14GetPolymerTypeEv
000000000011be30	mov	x23, x0
000000000011be34	ldr	x0, [x27, #0x20]
000000000011be38	bl	0x574e64 ; symbol stub for: __ZNK18cceMonomerTemplate14GetPolymerTypeEv
000000000011be3c	b	0x11be50
000000000011be40	bl	0x574e58 ; symbol stub for: __ZNK18cceMonomerTemplate14GetMonomerTypeEv
000000000011be44	mov	x23, x0
000000000011be48	ldr	x0, [x27, #0x20]
000000000011be4c	bl	0x574e58 ; symbol stub for: __ZNK18cceMonomerTemplate14GetMonomerTypeEv
000000000011be50	cmp	w23, w0
000000000011be54	b.ge	0x11bd78
000000000011be58	ldr	x8, [x27]
000000000011be5c	mov	x26, x27
000000000011be60	cbnz	x8, 0x11bcc4
000000000011be64	b	0x11beac
000000000011be68	bl	0x574e64 ; symbol stub for: __ZNK18cceMonomerTemplate14GetPolymerTypeEv
000000000011be6c	mov	x23, x0
000000000011be70	ldr	x0, [sp, #0x8]
000000000011be74	bl	0x574e64 ; symbol stub for: __ZNK18cceMonomerTemplate14GetPolymerTypeEv
000000000011be78	b	0x11be8c
000000000011be7c	bl	0x574e58 ; symbol stub for: __ZNK18cceMonomerTemplate14GetMonomerTypeEv
000000000011be80	mov	x23, x0
000000000011be84	ldr	x0, [sp, #0x8]
000000000011be88	bl	0x574e58 ; symbol stub for: __ZNK18cceMonomerTemplate14GetMonomerTypeEv
000000000011be8c	cmp	w23, w0
000000000011be90	b.ge	0x11bea4
000000000011be94	mov	x26, x27
000000000011be98	ldr	x8, [x26, #0x8]!
000000000011be9c	cbnz	x8, 0x11bcc4
000000000011bea0	b	0x11beac
000000000011bea4	ldr	x8, [x26]
000000000011bea8	cbnz	x8, 0x11bf18
000000000011beac	mov	w0, #0x30
000000000011beb0	bl	0x5759bc ; symbol stub for: __Znwm
000000000011beb4	mov	x1, x0
000000000011beb8	stp	x1, x20, [x29, #-0x70]
000000000011bebc	ldp	x9, x8, [sp, #0x8]
000000000011bec0	stp	x9, x8, [x1, #0x20]
000000000011bec4	cbz	x8, 0x11bed0
000000000011bec8	add	x8, x8, #0x8
000000000011becc	ldadd	w25, w8, [x8]
000000000011bed0	sturb	w25, [x29, #-0x60]
000000000011bed4	stp	xzr, xzr, [x1]
000000000011bed8	str	x27, [x1, #0x10]
000000000011bedc	str	x1, [x26]
000000000011bee0	ldur	x8, [x29, #-0x98]
000000000011bee4	ldr	x8, [x8]
000000000011bee8	cbz	x8, 0x11bef4
000000000011beec	stur	x8, [x29, #-0x98]
000000000011bef0	ldr	x1, [x26]
000000000011bef4	ldur	x0, [x29, #-0x90]
000000000011bef8	bl	__ZNSt3__127__tree_balance_after_insertB8ue170006IPNS_16__tree_node_baseIPvEEEEvT_S5_
000000000011befc	ldur	x8, [x29, #-0x88]
000000000011bf00	add	x8, x8, #0x1
000000000011bf04	stur	x8, [x29, #-0x88]
000000000011bf08	stur	xzr, [x29, #-0x70]
000000000011bf0c	sub	x0, x29, #0x70
000000000011bf10	mov	x1, #0x0
000000000011bf14	bl	__ZNSt3__110unique_ptrINS_11__tree_nodeIN5boost10shared_ptrIK18cceMonomerTemplateEEPvEENS_22__tree_node_destructorINS_9allocatorIS8_EEEEE5resetB8ue170006EPS8_
000000000011bf18	mov	x0, x21
000000000011bf1c	bl	__ZN5boost6detail12shared_countD2Ev
000000000011bf20	b	0x11bc58
000000000011bf24	add	x0, sp, #0x38
000000000011bf28	bl	0x574150 ; symbol stub for: __ZN27ccePolymerMonomerEnumeratorD1Ev
000000000011bf2c	ldursb	w8, [x29, #-0xc9]
000000000011bf30	tbz	w8, #0x1f, 0x11bf3c
000000000011bf34	ldur	x0, [x29, #-0xe0]
000000000011bf38	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000011bf3c	ldur	x8, [x29, #-0xa0]
000000000011bf40	cmp	x8, x24
000000000011bf44	cset	w8, ne
000000000011bf48	and	w8, w22, w8
000000000011bf4c	tbnz	w8, #0x0, 0x11bc1c
000000000011bf50	ldur	x1, [x29, #-0x98]
000000000011bf54	mov	x0, x19
000000000011bf58	mov	x2, x20
000000000011bf5c	bl	__ZNSt3__16vectorIN5boost10shared_ptrIK18cceMonomerTemplateEENS_9allocatorIS5_EEEC2INS_21__tree_const_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEELi0EEET_SG_
000000000011bf60	sub	x0, x29, #0xc8
000000000011bf64	bl	__ZN41cceBioMoleculePolymerParseOrderEnumeratorD2Ev
000000000011bf68	ldur	x0, [x29, #-0x90]
000000000011bf6c	bl	__ZNSt3__16__treeIN5boost10shared_ptrIK18cceMonomerTemplateEEZN29HELMUnregisteredMonomerFinder36FindUnregisteredMonomersInHELMStringERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEE3$_0NSA_IS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000011bf70	sub	x8, x29, #0x80
000000000011bf74	add	x0, x8, #0x8
000000000011bf78	bl	__ZN5boost6detail12shared_countD2Ev
000000000011bf7c	ldp	x29, x30, [sp, #0x1e0]
000000000011bf80	ldp	x20, x19, [sp, #0x1d0]
000000000011bf84	ldp	x22, x21, [sp, #0x1c0]
000000000011bf88	ldp	x24, x23, [sp, #0x1b0]
000000000011bf8c	ldp	x26, x25, [sp, #0x1a0]
; ... (truncated 64 instructions)
```

### `HELMUnregisteredMonomerFinder::RemoveMonomerFromLibrary(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cceMonomerIdentifier const&) const`

- **符号原名**：`__ZNK29HELMUnregisteredMonomerFinder24RemoveMonomerFromLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK20cceMonomerIdentifier`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：89 行

```asm
000000000011c108	sub	sp, sp, #0x70
000000000011c10c	stp	x22, x21, [sp, #0x40]
000000000011c110	stp	x20, x19, [sp, #0x50]
000000000011c114	stp	x29, x30, [sp, #0x60]
000000000011c118	add	x29, sp, #0x60
000000000011c11c	ldrb	w8, [x1, #0x17]
000000000011c120	sxtb	w9, w8
000000000011c124	ldr	x10, [x1, #0x8]
000000000011c128	cmp	w9, #0x0
000000000011c12c	csel	x8, x10, x8, lt
000000000011c130	cbz	x8, 0x11c180
000000000011c134	mov	x19, x2
000000000011c138	mov	x20, x1
000000000011c13c	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
000000000011c140	mov	x1, x20
000000000011c144	bl	0x574d68 ; symbol stub for: __ZNK17cceMonomerManager13LibraryExistsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000011c148	cbz	w0, 0x11c180
000000000011c14c	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
000000000011c150	add	x8, sp, #0x30
000000000011c154	mov	x1, x20
000000000011c158	bl	0x574d5c ; symbol stub for: __ZNK17cceMonomerManager10GetLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000011c15c	ldr	x0, [sp, #0x30]
000000000011c160	cbz	x0, 0x11c194
000000000011c164	ldr	x8, [x0]
000000000011c168	ldr	x8, [x8, #0x40]
000000000011c16c	mov	x1, x19
000000000011c170	blr	x8
000000000011c174	add	x8, sp, #0x30
000000000011c178	add	x0, x8, #0x8
000000000011c17c	bl	__ZN5boost6detail12shared_countD2Ev
000000000011c180	ldp	x29, x30, [sp, #0x60]
000000000011c184	ldp	x20, x19, [sp, #0x50]
000000000011c188	ldp	x22, x21, [sp, #0x40]
000000000011c18c	add	sp, sp, #0x70
000000000011c190	ret
000000000011c194	mov	w0, #0x20
000000000011c198	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000011c19c	mov	x19, x0
000000000011c1a0	adrp	x1, 1273 ; 0x615000
000000000011c1a4	add	x1, x1, #0xf3e ; literal pool for: "library"
000000000011c1a8	add	x0, sp, #0x18
000000000011c1ac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000011c1b0	adrp	x1, 1277 ; 0x619000
000000000011c1b4	add	x1, x1, #0x1ea ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/HELMUnregisteredMonomerFinder.cpp"
000000000011c1b8	mov	x0, sp
000000000011c1bc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000011c1c0	mov	w21, #0x1
000000000011c1c4	add	x1, sp, #0x18
000000000011c1c8	mov	x2, sp
000000000011c1cc	mov	x0, x19
000000000011c1d0	mov	w3, #0x5e
000000000011c1d4	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
000000000011c1d8	mov	w21, #0x0
000000000011c1dc	adrp	x1, 1374 ; 0x67a000
000000000011c1e0	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
000000000011c1e4	adrp	x2, 1373 ; 0x679000
000000000011c1e8	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
000000000011c1ec	mov	x0, x19
000000000011c1f0	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000011c1f4	brk	#0x1
000000000011c1f8	mov	x20, x0
000000000011c1fc	ldrsb	w8, [sp, #0x17]
000000000011c200	tbz	w8, #0x1f, 0x11c20c
000000000011c204	ldr	x0, [sp]
000000000011c208	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000011c20c	ldrsb	w8, [sp, #0x2f]
000000000011c210	tbz	w8, #0x1f, 0x11c224
000000000011c214	ldr	x0, [sp, #0x18]
000000000011c218	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000011c21c	tbnz	w21, #0x0, 0x11c248
000000000011c220	b	0x11c258
000000000011c224	cbnz	w21, 0x11c248
000000000011c228	b	0x11c258
000000000011c22c	mov	x20, x0
000000000011c230	ldrsb	w8, [sp, #0x2f]
000000000011c234	tbz	w8, #0x1f, 0x11c248
000000000011c238	ldr	x0, [sp, #0x18]
000000000011c23c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000011c240	b	0x11c248
000000000011c244	mov	x20, x0
000000000011c248	mov	x0, x19
000000000011c24c	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000011c250	b	0x11c258
000000000011c254	mov	x20, x0
000000000011c258	add	x8, sp, #0x30
000000000011c25c	add	x0, x8, #0x8
000000000011c260	bl	__ZN5boost6detail12shared_countD2Ev
000000000011c264	mov	x0, x20
000000000011c268	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

