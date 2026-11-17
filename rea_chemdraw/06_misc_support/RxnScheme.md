# 类反汇编规范：`RxnScheme`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `RxnScheme::GetHashString() const` | 61 | Complex |
| `RxnScheme::GetType() const` | 199 | Complex |
| `RxnScheme::GetAllObjects(CDObjectSet<CDObject>&) const` | 20 | Medium |
| `RxnScheme::GetObjectID() const` | 62 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `RxnScheme::GetType() const`

- **符号原名**：`__ZNK9RxnScheme7GetTypeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：199 行

```asm
000000000012ea84	sub	sp, sp, #0x1a0
000000000012ea88	stp	x28, x27, [sp, #0x140]
000000000012ea8c	stp	x26, x25, [sp, #0x150]
000000000012ea90	stp	x24, x23, [sp, #0x160]
000000000012ea94	stp	x22, x21, [sp, #0x170]
000000000012ea98	stp	x20, x19, [sp, #0x180]
000000000012ea9c	stp	x29, x30, [sp, #0x190]
000000000012eaa0	add	x29, sp, #0x190
000000000012eaa4	mov	x19, x0
000000000012eaa8	ldr	w0, [x0]
000000000012eaac	cbnz	w0, 0x12ece4
000000000012eab0	stp	xzr, xzr, [x29, #-0x78]
000000000012eab4	stur	xzr, [x29, #-0x68]
000000000012eab8	sub	x8, x29, #0x90
000000000012eabc	add	x8, x8, #0x8
000000000012eac0	stp	xzr, xzr, [x29, #-0x88]
000000000012eac4	stp	xzr, x8, [x29, #-0x98]
000000000012eac8	sub	x8, x29, #0xa8
000000000012eacc	add	x8, x8, #0x8
000000000012ead0	stp	x8, xzr, [x29, #-0xa8]
000000000012ead4	ldp	x23, x8, [x19, #0x8]
000000000012ead8	cmp	x23, x8
000000000012eadc	b.eq	0x12ec6c
000000000012eae0	sub	x9, x29, #0xc0
000000000012eae4	add	x25, x9, #0x8
000000000012eae8	add	x26, sp, #0xb8
000000000012eaec	add	x27, x26, #0x8
000000000012eaf0	mov	x9, sp
000000000012eaf4	add	x20, x9, #0x18
000000000012eaf8	add	x28, sp, #0xb4
000000000012eafc	adrp	x21, 1356 ; 0x67a000
000000000012eb00	ldr	x21, [x21, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000012eb04	ldr	x9, [x23, #0xd8]
000000000012eb08	cbz	x9, 0x12ec60
000000000012eb0c	stp	xzr, xzr, [x25]
000000000012eb10	stur	x25, [x29, #-0xc0]
000000000012eb14	ldp	x22, x24, [x23]
000000000012eb18	sub	x8, x29, #0xc0
000000000012eb1c	stp	x8, x25, [sp]
000000000012eb20	cmp	x22, x24
000000000012eb24	b.eq	0x12eb3c
000000000012eb28	mov	x0, sp
000000000012eb2c	mov	x1, x22
000000000012eb30	bl	__ZNSt3__115insert_iteratorINS_3setIP8CDObject16CDInstanceIDLessIS2_ENS_9allocatorIS3_EEEEEaSB8ue170006ERKS3_
000000000012eb34	add	x22, x22, #0x8
000000000012eb38	b	0x12eb20
000000000012eb3c	stp	xzr, xzr, [x27]
000000000012eb40	str	x27, [sp, #0xb8]
000000000012eb44	ldp	x22, x24, [x23, #0x18]
000000000012eb48	stp	x26, x27, [sp]
000000000012eb4c	cmp	x22, x24
000000000012eb50	b.eq	0x12eb68
000000000012eb54	mov	x0, sp
000000000012eb58	mov	x1, x22
000000000012eb5c	bl	__ZNSt3__115insert_iteratorINS_3setIP8CDObject16CDInstanceIDLessIS2_ENS_9allocatorIS3_EEEEEaSB8ue170006ERKS3_
000000000012eb60	add	x22, x22, #0x8
000000000012eb64	b	0x12eb4c
000000000012eb68	ldr	x0, [x23, #0xd8]
000000000012eb6c	add	x8, sp, #0x90
000000000012eb70	bl	__ZNK7CDArrow20GetApparentTailPointEv
000000000012eb74	ldr	q0, [sp, #0x90]
000000000012eb78	str	q0, [sp]
000000000012eb7c	ldr	d0, [sp, #0xa0]
000000000012eb80	str	d0, [sp, #0x10]
000000000012eb84	sub	x1, x29, #0xc0
000000000012eb88	mov	x0, x20
000000000012eb8c	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000012eb90	sub	x0, x29, #0x78
000000000012eb94	mov	x1, sp
000000000012eb98	bl	__ZL12InsertEntityRNSt3__16vectorIN12_GLOBAL__N_19RxnEntityENS_9allocatorIS2_EEEERKS2_
000000000012eb9c	mov	x22, x0
000000000012eba0	ldr	x1, [sp, #0x20]
000000000012eba4	mov	x0, x20
000000000012eba8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000012ebac	str	w22, [sp, #0xb4]
000000000012ebb0	ldr	x0, [x23, #0xd8]
000000000012ebb4	add	x8, sp, #0x70
000000000012ebb8	bl	__ZNK7CDArrow21GetApparentStartPointEv
000000000012ebbc	ldr	q0, [sp, #0x70]
000000000012ebc0	str	q0, [sp]
000000000012ebc4	ldr	d0, [sp, #0x80]
000000000012ebc8	str	d0, [sp, #0x10]
000000000012ebcc	add	x1, sp, #0xb8
000000000012ebd0	mov	x0, x20
000000000012ebd4	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000012ebd8	sub	x0, x29, #0x78
000000000012ebdc	mov	x1, sp
000000000012ebe0	bl	__ZL12InsertEntityRNSt3__16vectorIN12_GLOBAL__N_19RxnEntityENS_9allocatorIS2_EEEERKS2_
000000000012ebe4	mov	x22, x0
000000000012ebe8	ldr	x1, [sp, #0x20]
000000000012ebec	mov	x0, x20
000000000012ebf0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000012ebf4	str	w22, [sp, #0x8c]
000000000012ebf8	sub	x0, x29, #0x90
000000000012ebfc	add	x1, sp, #0xb4
000000000012ec00	add	x2, sp, #0xb4
000000000012ec04	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
000000000012ec08	sub	x0, x29, #0x90
000000000012ec0c	add	x1, sp, #0x8c
000000000012ec10	add	x2, sp, #0x8c
000000000012ec14	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
000000000012ec18	str	x28, [sp]
000000000012ec1c	sub	x0, x29, #0xa8
000000000012ec20	add	x1, sp, #0xb4
000000000012ec24	mov	x3, sp
000000000012ec28	sub	x4, x29, #0x60
000000000012ec2c	mov	x2, x21
000000000012ec30	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEENS_19__map_value_compareIiS8_S4_Lb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000012ec34	add	x0, x0, #0x28
000000000012ec38	add	x1, sp, #0x8c
000000000012ec3c	add	x2, sp, #0x8c
000000000012ec40	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
000000000012ec44	ldr	x1, [sp, #0xc0]
000000000012ec48	add	x0, sp, #0xb8
000000000012ec4c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000012ec50	ldur	x1, [x29, #-0xb8]
000000000012ec54	sub	x0, x29, #0xc0
000000000012ec58	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000012ec5c	ldr	x8, [x19, #0x10]
000000000012ec60	add	x23, x23, #0xe0
000000000012ec64	cmp	x23, x8
000000000012ec68	b.ne	0x12eb04
000000000012ec6c	mov	x0, sp
000000000012ec70	sub	x1, x29, #0x90
000000000012ec74	sub	x2, x29, #0xa8
000000000012ec78	bl	__ZN8RxnGraphC1ERKNSt3__13setIiNS0_4lessIiEENS0_9allocatorIiEEEERKNS0_3mapIiS6_S3_NS4_INS0_4pairIKiS6_EEEEEE
000000000012ec7c	stp	xzr, xzr, [x29, #-0xc0]
000000000012ec80	stur	xzr, [x29, #-0xb0]
000000000012ec84	mov	x0, sp
000000000012ec88	sub	x1, x29, #0xc0
000000000012ec8c	bl	__ZN8RxnGraph13FindFragmentsERNSt3__16vectorINS1_IiNS0_9allocatorIiEEEENS2_IS4_EEEE
000000000012ec90	ldp	x1, x8, [x29, #-0xc0]
000000000012ec94	cmp	x1, x8
000000000012ec98	b.eq	0x12eca8
000000000012ec9c	mov	x0, sp
000000000012eca0	bl	__ZNK8RxnGraph12GetGraphTypeERKNSt3__16vectorIiNS0_9allocatorIiEEEE
000000000012eca4	str	w0, [x19]
000000000012eca8	sub	x8, x29, #0xc0
000000000012ecac	str	x8, [sp, #0xb8]
000000000012ecb0	add	x0, sp, #0xb8
000000000012ecb4	bl	__ZNSt3__16vectorINS0_IiNS_9allocatorIiEEEENS1_IS3_EEE16__destroy_vectorclB8ue170006Ev
000000000012ecb8	mov	x0, sp
000000000012ecbc	bl	__ZN8RxnGraphD2Ev
000000000012ecc0	ldur	x1, [x29, #-0xa0]
000000000012ecc4	sub	x0, x29, #0xa8
000000000012ecc8	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEENS_19__map_value_compareIiS8_S4_Lb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000012eccc	ldur	x1, [x29, #-0x88]
000000000012ecd0	sub	x0, x29, #0x90
000000000012ecd4	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
000000000012ecd8	sub	x0, x29, #0x78
000000000012ecdc	bl	__ZNSt3__16vectorIN12_GLOBAL__N_19RxnEntityENS_9allocatorIS2_EEED1B8ue170006Ev
000000000012ece0	ldr	w0, [x19]
000000000012ece4	ldp	x29, x30, [sp, #0x190]
000000000012ece8	ldp	x20, x19, [sp, #0x180]
000000000012ecec	ldp	x22, x21, [sp, #0x170]
000000000012ecf0	ldp	x24, x23, [sp, #0x160]
000000000012ecf4	ldp	x26, x25, [sp, #0x150]
000000000012ecf8	ldp	x28, x27, [sp, #0x140]
000000000012ecfc	add	sp, sp, #0x1a0
000000000012ed00	ret
000000000012ed04	b	0x12ed08
000000000012ed08	mov	x19, x0
000000000012ed0c	sub	x8, x29, #0xc0
000000000012ed10	str	x8, [sp, #0xb8]
000000000012ed14	add	x0, sp, #0xb8
000000000012ed18	bl	__ZNSt3__16vectorINS0_IiNS_9allocatorIiEEEENS1_IS3_EEE16__destroy_vectorclB8ue170006Ev
000000000012ed1c	mov	x0, sp
000000000012ed20	bl	__ZN8RxnGraphD2Ev
000000000012ed24	b	0x12ed78
000000000012ed28	mov	x19, x0
000000000012ed2c	b	0x12ed78
000000000012ed30	b	0x12ed34
000000000012ed34	mov	x19, x0
000000000012ed38	ldr	x1, [sp, #0x20]
000000000012ed3c	mov	x0, x20
000000000012ed40	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000012ed44	b	0x12ed58
000000000012ed48	b	0x12ed54
000000000012ed4c	b	0x12ed54
000000000012ed50	b	0x12ed54
000000000012ed54	mov	x19, x0
000000000012ed58	ldr	x1, [sp, #0xc0]
000000000012ed5c	add	x0, sp, #0xb8
000000000012ed60	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000012ed64	b	0x12ed6c
000000000012ed68	mov	x19, x0
000000000012ed6c	ldur	x1, [x29, #-0xb8]
000000000012ed70	sub	x0, x29, #0xc0
000000000012ed74	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000012ed78	ldur	x1, [x29, #-0xa0]
000000000012ed7c	sub	x0, x29, #0xa8
000000000012ed80	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEENS_19__map_value_compareIiS8_S4_Lb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000012ed84	ldur	x1, [x29, #-0x88]
000000000012ed88	sub	x0, x29, #0x90
000000000012ed8c	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
000000000012ed90	sub	x0, x29, #0x78
000000000012ed94	bl	__ZNSt3__16vectorIN12_GLOBAL__N_19RxnEntityENS_9allocatorIS2_EEED1B8ue170006Ev
000000000012ed98	mov	x0, x19
000000000012ed9c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `RxnScheme::GetObjectID() const`

- **符号原名**：`__ZNK9RxnScheme11GetObjectIDEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：62 行

```asm
000000000012f5d8	sub	sp, sp, #0x60
000000000012f5dc	stp	x22, x21, [sp, #0x30]
000000000012f5e0	stp	x20, x19, [sp, #0x40]
000000000012f5e4	stp	x29, x30, [sp, #0x50]
000000000012f5e8	add	x29, sp, #0x50
000000000012f5ec	ldp	x0, x8, [x0, #0x8]
000000000012f5f0	cmp	x8, x0
000000000012f5f4	b.eq	0x12f60c
000000000012f5f8	ldp	x29, x30, [sp, #0x50]
000000000012f5fc	ldp	x20, x19, [sp, #0x40]
000000000012f600	ldp	x22, x21, [sp, #0x30]
000000000012f604	add	sp, sp, #0x60
000000000012f608	b	__ZNK15RxnReactionStep11GetObjectIDEv
000000000012f60c	mov	w0, #0x20
000000000012f610	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000012f614	mov	x19, x0
000000000012f618	adrp	x1, 1258 ; 0x619000
000000000012f61c	add	x1, x1, #0x41c ; literal pool for: "GetSteps().size() > 0"
000000000012f620	add	x0, sp, #0x18
000000000012f624	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000012f628	adrp	x1, 1258 ; 0x619000
000000000012f62c	add	x1, x1, #0x3ab ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/RxnInterpreter.cpp"
000000000012f630	mov	x0, sp
000000000012f634	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000012f638	mov	w21, #0x1
000000000012f63c	add	x1, sp, #0x18
000000000012f640	mov	x2, sp
000000000012f644	mov	x0, x19
000000000012f648	mov	w3, #0x1300
000000000012f64c	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
000000000012f650	mov	w21, #0x0
000000000012f654	adrp	x1, 1355 ; 0x67a000
000000000012f658	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
000000000012f65c	adrp	x2, 1354 ; 0x679000
000000000012f660	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
000000000012f664	mov	x0, x19
000000000012f668	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000012f66c	brk	#0x1
000000000012f670	mov	x20, x0
000000000012f674	ldrsb	w8, [sp, #0x17]
000000000012f678	tbz	w8, #0x1f, 0x12f684
000000000012f67c	ldr	x0, [sp]
000000000012f680	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000012f684	ldrsb	w8, [sp, #0x2f]
000000000012f688	tbz	w8, #0x1f, 0x12f69c
000000000012f68c	ldr	x0, [sp, #0x18]
000000000012f690	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000012f694	tbnz	w21, #0x0, 0x12f6c0
000000000012f698	b	0x12f6c8
000000000012f69c	cbnz	w21, 0x12f6c0
000000000012f6a0	b	0x12f6c8
000000000012f6a4	mov	x20, x0
000000000012f6a8	ldrsb	w8, [sp, #0x2f]
000000000012f6ac	tbz	w8, #0x1f, 0x12f6c0
000000000012f6b0	ldr	x0, [sp, #0x18]
000000000012f6b4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000012f6b8	b	0x12f6c0
000000000012f6bc	mov	x20, x0
000000000012f6c0	mov	x0, x19
000000000012f6c4	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000012f6c8	mov	x0, x20
000000000012f6cc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `RxnScheme::GetHashString() const`

- **符号原名**：`__ZNK9RxnScheme13GetHashStringEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：61 行

```asm
000000000012e814	sub	sp, sp, #0x140
000000000012e818	stp	x22, x21, [sp, #0x110]
000000000012e81c	stp	x20, x19, [sp, #0x120]
000000000012e820	stp	x29, x30, [sp, #0x130]
000000000012e824	add	x29, sp, #0x130
000000000012e828	mov	x20, x0
000000000012e82c	mov	x19, x8
000000000012e830	add	x0, sp, #0x8
000000000012e834	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
000000000012e838	adrp	x1, 1259 ; 0x619000
000000000012e83c	add	x1, x1, #0x384 ; literal pool for: "rxnscheme\n"
000000000012e840	add	x0, sp, #0x8
000000000012e844	mov	w2, #0xa
000000000012e848	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000012e84c	mov	x0, x20
000000000012e850	bl	__ZNK9RxnScheme7GetTypeEv
000000000012e854	mov	x1, x0
000000000012e858	add	x0, sp, #0x8
000000000012e85c	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000012e860	adrp	x1, 1255 ; 0x615000
000000000012e864	add	x1, x1, #0x98b ; literal pool for: "\n"
000000000012e868	mov	w2, #0x1
000000000012e86c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000012e870	add	x21, sp, #0x8
000000000012e874	add	x20, x21, #0x8
000000000012e878	mov	x8, x19
000000000012e87c	mov	x0, x20
000000000012e880	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
000000000012e884	adrp	x19, 1356 ; 0x67a000
000000000012e888	ldr	x19, [x19, #0x9f0] ; literal pool symbol address: __ZTTNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000012e88c	ldr	x8, [x19]
000000000012e890	str	x8, [sp, #0x8]
000000000012e894	ldr	x9, [x19, #0x18]
000000000012e898	ldur	x8, [x8, #-0x18]
000000000012e89c	str	x9, [x21, x8]
000000000012e8a0	adrp	x8, 1356 ; 0x67a000
000000000012e8a4	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000012e8a8	add	x8, x8, #0x10
000000000012e8ac	str	x8, [sp, #0x10]
000000000012e8b0	ldrsb	w8, [sp, #0x67]
000000000012e8b4	tbz	w8, #0x1f, 0x12e8c0
000000000012e8b8	ldr	x0, [sp, #0x50]
000000000012e8bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000012e8c0	mov	x0, x20
000000000012e8c4	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
000000000012e8c8	add	x1, x19, #0x8
000000000012e8cc	add	x19, sp, #0x8
000000000012e8d0	add	x0, sp, #0x8
000000000012e8d4	bl	0x57568c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
000000000012e8d8	add	x0, x19, #0x70
000000000012e8dc	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000012e8e0	ldp	x29, x30, [sp, #0x130]
000000000012e8e4	ldp	x20, x19, [sp, #0x120]
000000000012e8e8	ldp	x22, x21, [sp, #0x110]
000000000012e8ec	add	sp, sp, #0x140
000000000012e8f0	ret
000000000012e8f4	mov	x19, x0
000000000012e8f8	add	x0, sp, #0x8
000000000012e8fc	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
000000000012e900	mov	x0, x19
000000000012e904	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `RxnScheme::GetAllObjects(CDObjectSet<CDObject>&) const`

- **符号原名**：`__ZNK9RxnScheme13GetAllObjectsER11CDObjectSetI8CDObjectE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
000000000012f588	stp	x22, x21, [sp, #-0x30]!
000000000012f58c	stp	x20, x19, [sp, #0x10]
000000000012f590	stp	x29, x30, [sp, #0x20]
000000000012f594	add	x29, sp, #0x20
000000000012f598	ldp	x21, x8, [x0, #0x8]
000000000012f59c	cmp	x21, x8
000000000012f5a0	b.eq	0x12f5c8
000000000012f5a4	mov	x19, x1
000000000012f5a8	mov	x20, x0
000000000012f5ac	mov	x0, x21
000000000012f5b0	mov	x1, x19
000000000012f5b4	bl	__ZNK15RxnReactionStep13GetAllObjectsER11CDObjectSetI8CDObjectE
000000000012f5b8	add	x21, x21, #0xe0
000000000012f5bc	ldr	x8, [x20, #0x10]
000000000012f5c0	cmp	x21, x8
000000000012f5c4	b.ne	0x12f5ac
000000000012f5c8	ldp	x29, x30, [sp, #0x20]
000000000012f5cc	ldp	x20, x19, [sp, #0x10]
000000000012f5d0	ldp	x22, x21, [sp], #0x30
000000000012f5d4	ret
```

