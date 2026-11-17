# 类反汇编规范：`MonomerHydrogenBondJoiner`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MonomerHydrogenBondJoiner::Join(CDAtom&, CDAtom&)` | 384 | Complex |
| `MonomerHydrogenBondJoiner::MapPotentialHydrogenBonds(CDAtom const&, CDAtom const&)` | 173 | Complex |
| `MonomerHydrogenBondJoiner::CountPotentialHydrogenBonds(CDAtom const&, CDAtom const&)` | 17 | Medium |
| `MonomerHydrogenBondJoiner::IsThisPairAlreadyConnected(CDAtom const&, CDAtom const&)` | 44 | Complex |
| `MonomerHydrogenBondJoiner::AnalyzeBase(CDAtom const&)` | 374 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MonomerHydrogenBondJoiner::Join(CDAtom&, CDAtom&)`

- **符号原名**：`__ZN25MonomerHydrogenBondJoiner4JoinER6CDAtomS1_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：384 行

```asm
00000000000d4d70	sub	sp, sp, #0xf0
00000000000d4d74	stp	x28, x27, [sp, #0x90]
00000000000d4d78	stp	x26, x25, [sp, #0xa0]
00000000000d4d7c	stp	x24, x23, [sp, #0xb0]
00000000000d4d80	stp	x22, x21, [sp, #0xc0]
00000000000d4d84	stp	x20, x19, [sp, #0xd0]
00000000000d4d88	stp	x29, x30, [sp, #0xe0]
00000000000d4d8c	add	x29, sp, #0xe0
00000000000d4d90	mov	x19, x2
00000000000d4d94	mov	x20, x1
00000000000d4d98	mov	x21, x0
00000000000d4d9c	mov	x0, x1
00000000000d4da0	bl	__ZN12_GLOBAL__N_112ValidateAtomERK6CDAtom
00000000000d4da4	mov	x0, x19
00000000000d4da8	bl	__ZN12_GLOBAL__N_112ValidateAtomERK6CDAtom
00000000000d4dac	add	x8, sp, #0x8
00000000000d4db0	mov	x0, x21
00000000000d4db4	mov	x1, x20
00000000000d4db8	mov	x2, x19
00000000000d4dbc	bl	__ZN25MonomerHydrogenBondJoiner25MapPotentialHydrogenBondsERK6CDAtomS2_
00000000000d4dc0	ldp	x8, x9, [sp, #0x8]
00000000000d4dc4	cmp	x8, x9
00000000000d4dc8	b.eq	0xd4fac
00000000000d4dcc	mov	x0, x20
00000000000d4dd0	bl	__ZNK6CDAtom16IsRNABaseMonomerEv
00000000000d4dd4	tbz	w0, #0x0, 0xd4fe0
00000000000d4dd8	mov	x0, x19
00000000000d4ddc	bl	__ZNK6CDAtom16IsRNABaseMonomerEv
00000000000d4de0	tbz	w0, #0x0, 0xd5044
00000000000d4de4	ldr	x8, [x20, #0xf8]
00000000000d4de8	cbz	x8, 0xd50a8
00000000000d4dec	ldr	x22, [x19, #0xf8]
00000000000d4df0	cbz	x22, 0xd510c
00000000000d4df4	ldr	x0, [x8, #0x1b0]
00000000000d4df8	bl	__ZN11LabelParser19GetContractedParserEv
00000000000d4dfc	mov	x21, x0
00000000000d4e00	ldr	x0, [x22, #0x1b0]
00000000000d4e04	bl	__ZN11LabelParser19GetContractedParserEv
00000000000d4e08	cbz	x21, 0xd5170
00000000000d4e0c	mov	x22, x0
00000000000d4e10	cbz	x0, 0xd51d4
00000000000d4e14	sub	x8, x29, #0x68
00000000000d4e18	add	x8, x8, #0x8
00000000000d4e1c	stp	xzr, xzr, [x29, #-0x60]
00000000000d4e20	stur	x8, [x29, #-0x68]
00000000000d4e24	add	x8, sp, #0x60
00000000000d4e28	add	x8, x8, #0x8
00000000000d4e2c	stp	xzr, xzr, [sp, #0x68]
00000000000d4e30	str	x8, [sp, #0x60]
00000000000d4e34	ldp	x8, x9, [sp, #0x8]
00000000000d4e38	cmp	x9, x8
00000000000d4e3c	b.eq	0xd4ee8
00000000000d4e40	mov	x25, #0x0
00000000000d4e44	mov	x26, #0x0
00000000000d4e48	add	x27, sp, #0x58
00000000000d4e4c	adrp	x23, 1446 ; 0x67a000
00000000000d4e50	ldr	x23, [x23, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000000d4e54	add	x28, sp, #0x50
00000000000d4e58	add	x8, x8, x25
00000000000d4e5c	ldr	x9, [x8]
00000000000d4e60	str	x9, [sp, #0x58]
00000000000d4e64	ldr	x8, [x8, #0x10]
00000000000d4e68	str	x8, [sp, #0x50]
00000000000d4e6c	mov	x0, x20
00000000000d4e70	mov	x1, x19
00000000000d4e74	mov	w2, #-0x1
00000000000d4e78	mov	w3, #-0x1
00000000000d4e7c	mov	w4, #0x1
00000000000d4e80	mov	w5, #0x13
00000000000d4e84	bl	__Z20DropBondBetweenAtomsP6CDAtomS0_aaia
00000000000d4e88	mov	x24, x0
00000000000d4e8c	cbz	x0, 0xd4f48
00000000000d4e90	str	x27, [sp, #0x38]
00000000000d4e94	sub	x0, x29, #0x68
00000000000d4e98	add	x1, sp, #0x58
00000000000d4e9c	add	x3, sp, #0x38
00000000000d4ea0	add	x4, sp, #0x20
00000000000d4ea4	mov	x2, x23
00000000000d4ea8	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtomP6CDBondEENS_19__map_value_compareIS3_S6_6CDlessLb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000000d4eac	str	x24, [x0, #0x28]
00000000000d4eb0	str	x28, [sp, #0x38]
00000000000d4eb4	add	x0, sp, #0x60
00000000000d4eb8	add	x1, sp, #0x50
00000000000d4ebc	add	x3, sp, #0x38
00000000000d4ec0	add	x4, sp, #0x20
00000000000d4ec4	mov	x2, x23
00000000000d4ec8	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtomP6CDBondEENS_19__map_value_compareIS3_S6_6CDlessLb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000000d4ecc	str	x24, [x0, #0x28]
00000000000d4ed0	add	x26, x26, #0x1
00000000000d4ed4	ldp	x8, x9, [sp, #0x8]
00000000000d4ed8	sub	x9, x9, x8
00000000000d4edc	add	x25, x25, #0x20
00000000000d4ee0	cmp	x26, x9, asr #5
00000000000d4ee4	b.lo	0xd4e58
00000000000d4ee8	sub	x1, x29, #0x68
00000000000d4eec	mov	x0, x21
00000000000d4ef0	bl	__ZN21LabelParserContracted28SetHydrogenBondConnectionMapERKNSt3__13mapIP6CDAtomP6CDBond6CDlessNS0_9allocatorINS0_4pairIKS3_S5_EEEEEE
00000000000d4ef4	add	x1, sp, #0x60
00000000000d4ef8	mov	x0, x22
00000000000d4efc	bl	__ZN21LabelParserContracted28SetHydrogenBondConnectionMapERKNSt3__13mapIP6CDAtomP6CDBond6CDlessNS0_9allocatorINS0_4pairIKS3_S5_EEEEEE
00000000000d4f00	ldr	x1, [sp, #0x68]
00000000000d4f04	add	x0, sp, #0x60
00000000000d4f08	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtomP6CDBondEENS_19__map_value_compareIS3_S6_6CDlessLb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000000d4f0c	ldur	x1, [x29, #-0x60]
00000000000d4f10	sub	x0, x29, #0x68
00000000000d4f14	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtomP6CDBondEENS_19__map_value_compareIS3_S6_6CDlessLb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000000d4f18	ldr	x0, [sp, #0x8]
00000000000d4f1c	cbz	x0, 0xd4f28
00000000000d4f20	str	x0, [sp, #0x10]
00000000000d4f24	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d4f28	ldp	x29, x30, [sp, #0xe0]
00000000000d4f2c	ldp	x20, x19, [sp, #0xd0]
00000000000d4f30	ldp	x22, x21, [sp, #0xc0]
00000000000d4f34	ldp	x24, x23, [sp, #0xb0]
00000000000d4f38	ldp	x26, x25, [sp, #0xa0]
00000000000d4f3c	ldp	x28, x27, [sp, #0x90]
00000000000d4f40	add	sp, sp, #0xf0
00000000000d4f44	ret
00000000000d4f48	mov	w0, #0x20
00000000000d4f4c	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000000d4f50	mov	x20, x0
00000000000d4f54	adrp	x1, 1347 ; 0x617000
00000000000d4f58	add	x1, x1, #0xf26 ; literal pool for: "monomerToMonomerHydrogenBond"
00000000000d4f5c	add	x0, sp, #0x38
00000000000d4f60	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000d4f64	adrp	x1, 1347 ; 0x617000
00000000000d4f68	add	x1, x1, #0xcdd ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/MonomerHydrogenBondJoiner.cpp"
00000000000d4f6c	add	x0, sp, #0x20
00000000000d4f70	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000d4f74	mov	w21, #0x1
00000000000d4f78	add	x1, sp, #0x38
00000000000d4f7c	add	x2, sp, #0x20
00000000000d4f80	mov	x0, x20
00000000000d4f84	mov	w3, #0xba
00000000000d4f88	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000000d4f8c	mov	w21, #0x0
00000000000d4f90	adrp	x1, 1446 ; 0x67a000
00000000000d4f94	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000000d4f98	adrp	x2, 1445 ; 0x679000
00000000000d4f9c	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000000d4fa0	mov	x0, x20
00000000000d4fa4	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000000d4fa8	b	0xd5234
00000000000d4fac	mov	w0, #0x10
00000000000d4fb0	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000000d4fb4	mov	x20, x0
00000000000d4fb8	adrp	x1, 1347 ; 0x617000
00000000000d4fbc	add	x1, x1, #0xc7b ; literal pool for: "This pair of monomers cannot be hydrogen bonded"
00000000000d4fc0	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000000d4fc4	adrp	x1, 1446 ; 0x67a000
00000000000d4fc8	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
00000000000d4fcc	adrp	x2, 1446 ; 0x67a000
00000000000d4fd0	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000000d4fd4	mov	x0, x20
00000000000d4fd8	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000000d4fdc	b	0xd5234
00000000000d4fe0	mov	w0, #0x20
00000000000d4fe4	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000000d4fe8	mov	x20, x0
00000000000d4fec	adrp	x1, 1347 ; 0x617000
00000000000d4ff0	add	x1, x1, #0xe9a ; literal pool for: "rnaBaseMonomer1.IsRNABaseMonomer()"
00000000000d4ff4	sub	x0, x29, #0x68
00000000000d4ff8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000d4ffc	adrp	x1, 1347 ; 0x617000
00000000000d5000	add	x1, x1, #0xcdd ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/MonomerHydrogenBondJoiner.cpp"
00000000000d5004	add	x0, sp, #0x60
00000000000d5008	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000d500c	mov	w21, #0x1
00000000000d5010	sub	x1, x29, #0x68
00000000000d5014	add	x2, sp, #0x60
00000000000d5018	mov	x0, x20
00000000000d501c	mov	w3, #0x9c
00000000000d5020	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000000d5024	mov	w21, #0x0
00000000000d5028	adrp	x1, 1445 ; 0x67a000
00000000000d502c	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000000d5030	adrp	x2, 1444 ; 0x679000
00000000000d5034	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000000d5038	mov	x0, x20
00000000000d503c	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000000d5040	b	0xd5234
00000000000d5044	mov	w0, #0x20
00000000000d5048	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000000d504c	mov	x20, x0
00000000000d5050	adrp	x1, 1346 ; 0x617000
00000000000d5054	add	x1, x1, #0xebd ; literal pool for: "rnaBaseMonomer2.IsRNABaseMonomer()"
00000000000d5058	sub	x0, x29, #0x68
00000000000d505c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000d5060	adrp	x1, 1346 ; 0x617000
00000000000d5064	add	x1, x1, #0xcdd ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/MonomerHydrogenBondJoiner.cpp"
00000000000d5068	add	x0, sp, #0x60
00000000000d506c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000d5070	mov	w21, #0x1
00000000000d5074	sub	x1, x29, #0x68
00000000000d5078	add	x2, sp, #0x60
00000000000d507c	mov	x0, x20
00000000000d5080	mov	w3, #0x9d
00000000000d5084	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000000d5088	mov	w21, #0x0
00000000000d508c	adrp	x1, 1445 ; 0x67a000
00000000000d5090	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000000d5094	adrp	x2, 1444 ; 0x679000
00000000000d5098	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000000d509c	mov	x0, x20
00000000000d50a0	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000000d50a4	b	0xd5234
00000000000d50a8	mov	w0, #0x20
00000000000d50ac	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000000d50b0	mov	x20, x0
00000000000d50b4	adrp	x1, 1346 ; 0x617000
00000000000d50b8	add	x1, x1, #0xee0 ; literal pool for: "senseMonomerLabel"
00000000000d50bc	sub	x0, x29, #0x68
00000000000d50c0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000d50c4	adrp	x1, 1346 ; 0x617000
00000000000d50c8	add	x1, x1, #0xcdd ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/MonomerHydrogenBondJoiner.cpp"
00000000000d50cc	add	x0, sp, #0x60
00000000000d50d0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000d50d4	mov	w21, #0x1
00000000000d50d8	sub	x1, x29, #0x68
00000000000d50dc	add	x2, sp, #0x60
00000000000d50e0	mov	x0, x20
00000000000d50e4	mov	w3, #0xa1
00000000000d50e8	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000000d50ec	mov	w21, #0x0
00000000000d50f0	adrp	x1, 1445 ; 0x67a000
00000000000d50f4	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000000d50f8	adrp	x2, 1444 ; 0x679000
00000000000d50fc	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000000d5100	mov	x0, x20
00000000000d5104	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000000d5108	b	0xd5234
00000000000d510c	mov	w0, #0x20
00000000000d5110	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000000d5114	mov	x20, x0
00000000000d5118	adrp	x1, 1346 ; 0x617000
00000000000d511c	add	x1, x1, #0xef2 ; literal pool for: "complementMonomerLabel"
00000000000d5120	sub	x0, x29, #0x68
00000000000d5124	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000d5128	adrp	x1, 1346 ; 0x617000
00000000000d512c	add	x1, x1, #0xcdd ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/MonomerHydrogenBondJoiner.cpp"
00000000000d5130	add	x0, sp, #0x60
00000000000d5134	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000d5138	mov	w21, #0x1
00000000000d513c	sub	x1, x29, #0x68
00000000000d5140	add	x2, sp, #0x60
00000000000d5144	mov	x0, x20
00000000000d5148	mov	w3, #0xa2
00000000000d514c	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000000d5150	mov	w21, #0x0
00000000000d5154	adrp	x1, 1445 ; 0x67a000
; ... (truncated 134 instructions)
```

### `MonomerHydrogenBondJoiner::AnalyzeBase(CDAtom const&)`

- **符号原名**：`__ZN25MonomerHydrogenBondJoiner11AnalyzeBaseERK6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：374 行

```asm
00000000000d5c60	sub	sp, sp, #0xe0
00000000000d5c64	stp	x28, x27, [sp, #0x80]
00000000000d5c68	stp	x26, x25, [sp, #0x90]
00000000000d5c6c	stp	x24, x23, [sp, #0xa0]
00000000000d5c70	stp	x22, x21, [sp, #0xb0]
00000000000d5c74	stp	x20, x19, [sp, #0xc0]
00000000000d5c78	stp	x29, x30, [sp, #0xd0]
00000000000d5c7c	add	x29, sp, #0xd0
00000000000d5c80	mov	x19, x1
00000000000d5c84	mov	x0, x8
00000000000d5c88	str	x8, [sp, #0x30]
00000000000d5c8c	adrp	x2, 1205 ; 0x58a000
00000000000d5c90	add	x2, x2, #0xf98
00000000000d5c94	mov	w1, #0x3
00000000000d5c98	bl	__ZNSt3__16vectorINS_4pairIP6CDAtomN35NucleicAcidBaseHydrogenBondAnalyzer6HBRoleEEENS_9allocatorIS6_EEEC2EmRKS6_
00000000000d5c9c	mov	x0, x19
00000000000d5ca0	bl	__ZN12_GLOBAL__N_111GetAnalysisERK6CDAtom
00000000000d5ca4	mov	x20, x0
00000000000d5ca8	bl	0x5750e0 ; symbol stub for: __ZNK35NucleicAcidBaseHydrogenBondAnalyzer21GetMajorGrooveMappingEv
00000000000d5cac	mov	x24, x0
00000000000d5cb0	mov	x0, x20
00000000000d5cb4	bl	0x5750e0 ; symbol stub for: __ZNK35NucleicAcidBaseHydrogenBondAnalyzer21GetMajorGrooveMappingEv
00000000000d5cb8	mov	x22, x0
00000000000d5cbc	mov	x0, x20
00000000000d5cc0	bl	0x575104 ; symbol stub for: __ZNK35NucleicAcidBaseHydrogenBondAnalyzer26GetInteriorPositionMappingEv
00000000000d5cc4	mov	x23, x0
00000000000d5cc8	mov	x0, x20
00000000000d5ccc	bl	0x575104 ; symbol stub for: __ZNK35NucleicAcidBaseHydrogenBondAnalyzer26GetInteriorPositionMappingEv
00000000000d5cd0	str	x0, [sp, #0x18]
00000000000d5cd4	mov	x0, x20
00000000000d5cd8	bl	0x5750ec ; symbol stub for: __ZNK35NucleicAcidBaseHydrogenBondAnalyzer21GetMinorGrooveMappingEv
00000000000d5cdc	mov	x25, x0
00000000000d5ce0	str	x24, [sp, #0x28]
00000000000d5ce4	str	x22, [sp, #0x10]
00000000000d5ce8	mov	x0, x20
00000000000d5cec	bl	0x5750ec ; symbol stub for: __ZNK35NucleicAcidBaseHydrogenBondAnalyzer21GetMinorGrooveMappingEv
00000000000d5cf0	str	x0, [sp, #0x8]
00000000000d5cf4	str	x23, [sp, #0x20]
00000000000d5cf8	stp	xzr, xzr, [sp, #0x38]
00000000000d5cfc	str	xzr, [sp, #0x48]
00000000000d5d00	stp	xzr, xzr, [sp, #0x68]
00000000000d5d04	str	xzr, [sp, #0x78]
00000000000d5d08	add	x20, sp, #0x50
00000000000d5d0c	add	x8, sp, #0x50
00000000000d5d10	mov	x0, x19
00000000000d5d14	bl	__ZNK6CDAtom17GetResidueObjectsEv
00000000000d5d18	ldr	x23, [sp, #0x50]
00000000000d5d1c	add	x21, x20, #0x8
00000000000d5d20	cmp	x23, x21
00000000000d5d24	b.eq	0xd5ef0
00000000000d5d28	add	x8, sp, #0x38
00000000000d5d2c	add	x8, x8, #0x10
00000000000d5d30	str	x8, [sp]
00000000000d5d34	add	x8, sp, #0x68
00000000000d5d38	add	x27, x8, #0x10
00000000000d5d3c	adrp	x28, 1470 ; 0x693000
00000000000d5d40	add	x28, x28, #0x818
00000000000d5d44	adrp	x20, 1472 ; 0x695000
00000000000d5d48	add	x20, x20, #0xa68
00000000000d5d4c	mov	x26, #0x7ffffffffffffff8
00000000000d5d50	mov	x22, #0x1fffffffffffffff
00000000000d5d54	ldr	x0, [x23, #0x20]
00000000000d5d58	cbz	x0, 0xd5e70
00000000000d5d5c	mov	x1, x28
00000000000d5d60	mov	x2, x20
00000000000d5d64	mov	x3, #0x0
00000000000d5d68	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000000d5d6c	cbz	x0, 0xd5e70
00000000000d5d70	mov	x19, x0
00000000000d5d74	ldr	w8, [x0, #0x13c]
00000000000d5d78	cmp	w8, #0x1
00000000000d5d7c	b.lt	0xd5d98
00000000000d5d80	ldp	x8, x9, [sp, #0x70]
00000000000d5d84	cmp	x8, x9
00000000000d5d88	b.eq	0xd5db0
00000000000d5d8c	str	x19, [x8], #0x8
00000000000d5d90	str	x8, [sp, #0x70]
00000000000d5d94	b	0xd5e70
00000000000d5d98	ldp	x8, x9, [sp, #0x40]
00000000000d5d9c	cmp	x8, x9
00000000000d5da0	b.eq	0xd5dec
00000000000d5da4	str	x19, [x8], #0x8
00000000000d5da8	str	x8, [sp, #0x40]
00000000000d5dac	b	0xd5e70
00000000000d5db0	ldr	x9, [sp, #0x68]
00000000000d5db4	sub	x8, x8, x9
00000000000d5db8	asr	x24, x8, #3
00000000000d5dbc	add	x9, x24, #0x1
00000000000d5dc0	lsr	x10, x9, #61
00000000000d5dc4	cbnz	x10, 0xd600c
00000000000d5dc8	asr	x10, x8, #2
00000000000d5dcc	cmp	x10, x9
00000000000d5dd0	csel	x9, x10, x9, hi
00000000000d5dd4	cmp	x8, x26
00000000000d5dd8	csel	x1, x9, x22, lo
00000000000d5ddc	cbz	x1, 0xd5e28
00000000000d5de0	mov	x0, x27
00000000000d5de4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP6CDAtomEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000000d5de8	b	0xd5e2c
00000000000d5dec	ldr	x9, [sp, #0x38]
00000000000d5df0	sub	x8, x8, x9
00000000000d5df4	asr	x24, x8, #3
00000000000d5df8	add	x9, x24, #0x1
00000000000d5dfc	lsr	x10, x9, #61
00000000000d5e00	cbnz	x10, 0xd6014
00000000000d5e04	asr	x10, x8, #2
00000000000d5e08	cmp	x10, x9
00000000000d5e0c	csel	x9, x10, x9, hi
00000000000d5e10	cmp	x8, x26
00000000000d5e14	csel	x1, x9, x22, lo
00000000000d5e18	cbz	x1, 0xd5eac
00000000000d5e1c	ldr	x0, [sp]
00000000000d5e20	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP6CDAtomEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000000d5e24	b	0xd5eb0
00000000000d5e28	mov	x0, #0x0
00000000000d5e2c	add	x9, x0, x24, lsl #3
00000000000d5e30	mov	x10, x9
00000000000d5e34	str	x19, [x10], #0x8
00000000000d5e38	ldp	x11, x8, [sp, #0x68]
00000000000d5e3c	cmp	x8, x11
00000000000d5e40	b.eq	0xd5e58
00000000000d5e44	ldr	x12, [x8, #-0x8]!
00000000000d5e48	str	x12, [x9, #-0x8]!
00000000000d5e4c	cmp	x8, x11
00000000000d5e50	b.ne	0xd5e44
00000000000d5e54	ldr	x8, [sp, #0x68]
00000000000d5e58	add	x11, x0, x1, lsl #3
00000000000d5e5c	stp	x9, x10, [sp, #0x68]
00000000000d5e60	str	x11, [sp, #0x78]
00000000000d5e64	cbz	x8, 0xd5e70
00000000000d5e68	mov	x0, x8
00000000000d5e6c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d5e70	ldr	x9, [x23, #0x8]
00000000000d5e74	cbz	x9, 0xd5e88
00000000000d5e78	mov	x8, x9
00000000000d5e7c	ldr	x9, [x9]
00000000000d5e80	cbnz	x9, 0xd5e78
00000000000d5e84	b	0xd5e9c
00000000000d5e88	ldr	x8, [x23, #0x10]
00000000000d5e8c	ldr	x9, [x8]
00000000000d5e90	cmp	x9, x23
00000000000d5e94	mov	x23, x8
00000000000d5e98	b.ne	0xd5e88
00000000000d5e9c	mov	x23, x8
00000000000d5ea0	cmp	x8, x21
00000000000d5ea4	b.ne	0xd5d54
00000000000d5ea8	b	0xd5ef0
00000000000d5eac	mov	x0, #0x0
00000000000d5eb0	add	x9, x0, x24, lsl #3
00000000000d5eb4	mov	x10, x9
00000000000d5eb8	str	x19, [x10], #0x8
00000000000d5ebc	ldp	x11, x8, [sp, #0x38]
00000000000d5ec0	cmp	x8, x11
00000000000d5ec4	b.eq	0xd5edc
00000000000d5ec8	ldr	x12, [x8, #-0x8]!
00000000000d5ecc	str	x12, [x9, #-0x8]!
00000000000d5ed0	cmp	x8, x11
00000000000d5ed4	b.ne	0xd5ec8
00000000000d5ed8	ldr	x8, [sp, #0x38]
00000000000d5edc	add	x11, x0, x1, lsl #3
00000000000d5ee0	stp	x9, x10, [sp, #0x38]
00000000000d5ee4	str	x11, [sp, #0x48]
00000000000d5ee8	cbnz	x8, 0xd5e68
00000000000d5eec	b	0xd5e70
00000000000d5ef0	ldr	x1, [sp, #0x58]
00000000000d5ef4	add	x0, sp, #0x50
00000000000d5ef8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000d5efc	ldr	x1, [sp, #0x40]
00000000000d5f00	ldp	x2, x3, [sp, #0x68]
00000000000d5f04	sub	x8, x3, x2
00000000000d5f08	asr	x4, x8, #3
00000000000d5f0c	add	x0, sp, #0x38
00000000000d5f10	bl	__ZNSt3__16vectorIP6CDAtomNS_9allocatorIS2_EEE18__insert_with_sizeB8ue170006INS_11__wrap_iterIPS2_EES9_EES9_NS7_IPKS2_EET_T0_l
00000000000d5f14	ldr	x0, [sp, #0x68]
00000000000d5f18	ldr	x19, [sp, #0x30]
00000000000d5f1c	ldr	x20, [sp, #0x20]
00000000000d5f20	cbz	x0, 0xd5f2c
00000000000d5f24	str	x0, [sp, #0x70]
00000000000d5f28	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d5f2c	ldr	x8, [sp, #0x28]
00000000000d5f30	ldrsw	x8, [x8]
00000000000d5f34	cmn	w8, #0x1
00000000000d5f38	b.eq	0xd5f68
00000000000d5f3c	ldp	x9, x10, [sp, #0x38]
00000000000d5f40	sub	x10, x10, x9
00000000000d5f44	lsr	x10, x10, #3
00000000000d5f48	cmp	w8, w10
00000000000d5f4c	b.ge	0xd6020
00000000000d5f50	ldr	x10, [sp, #0x10]
00000000000d5f54	ldr	w10, [x10, #0x4]
00000000000d5f58	ldr	x8, [x9, x8, lsl #3]
00000000000d5f5c	ldr	x9, [x19]
00000000000d5f60	str	x8, [x9]
00000000000d5f64	str	w10, [x9, #0x8]
00000000000d5f68	ldrsw	x8, [x20]
00000000000d5f6c	cmn	w8, #0x1
00000000000d5f70	b.eq	0xd5fa0
00000000000d5f74	ldp	x9, x10, [sp, #0x38]
00000000000d5f78	sub	x10, x10, x9
00000000000d5f7c	lsr	x10, x10, #3
00000000000d5f80	cmp	w8, w10
00000000000d5f84	b.ge	0xd6084
00000000000d5f88	ldr	x10, [sp, #0x18]
00000000000d5f8c	ldr	w10, [x10, #0x4]
00000000000d5f90	ldr	x8, [x9, x8, lsl #3]
00000000000d5f94	ldr	x9, [x19]
00000000000d5f98	str	x8, [x9, #0x10]
00000000000d5f9c	str	w10, [x9, #0x18]
00000000000d5fa0	ldrsw	x8, [x25]
00000000000d5fa4	cmn	w8, #0x1
00000000000d5fa8	b.eq	0xd5fdc
00000000000d5fac	ldp	x0, x9, [sp, #0x38]
00000000000d5fb0	sub	x9, x9, x0
00000000000d5fb4	lsr	x9, x9, #3
00000000000d5fb8	cmp	w8, w9
00000000000d5fbc	b.ge	0xd60e8
00000000000d5fc0	ldr	x9, [sp, #0x8]
00000000000d5fc4	ldr	w9, [x9, #0x4]
00000000000d5fc8	ldr	x8, [x0, x8, lsl #3]
00000000000d5fcc	ldr	x10, [x19]
00000000000d5fd0	str	x8, [x10, #0x20]
00000000000d5fd4	str	w9, [x10, #0x28]
00000000000d5fd8	b	0xd5fe4
00000000000d5fdc	ldr	x0, [sp, #0x38]
00000000000d5fe0	cbz	x0, 0xd5fec
00000000000d5fe4	str	x0, [sp, #0x40]
00000000000d5fe8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d5fec	ldp	x29, x30, [sp, #0xd0]
00000000000d5ff0	ldp	x20, x19, [sp, #0xc0]
00000000000d5ff4	ldp	x22, x21, [sp, #0xb0]
00000000000d5ff8	ldp	x24, x23, [sp, #0xa0]
00000000000d5ffc	ldp	x26, x25, [sp, #0x90]
00000000000d6000	ldp	x28, x27, [sp, #0x80]
00000000000d6004	add	sp, sp, #0xe0
00000000000d6008	ret
00000000000d600c	add	x0, sp, #0x68
00000000000d6010	b	0xd6018
00000000000d6014	add	x0, sp, #0x38
00000000000d6018	bl	__ZNKSt3__16vectorIP6CDAtomNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
00000000000d601c	b	0xd6148
00000000000d6020	mov	w0, #0x20
00000000000d6024	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000000d6028	mov	x20, x0
00000000000d602c	adrp	x1, 1345 ; 0x617000
00000000000d6030	add	x1, x1, #0xcab ; literal pool for: "majorGrooveIndex < (ATOMNO)internalAtomMap.size()"
00000000000d6034	add	x0, sp, #0x68
00000000000d6038	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000d603c	adrp	x1, 1345 ; 0x617000
00000000000d6040	add	x1, x1, #0xcdd ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/MonomerHydrogenBondJoiner.cpp"
00000000000d6044	add	x0, sp, #0x50
; ... (truncated 124 instructions)
```

### `MonomerHydrogenBondJoiner::MapPotentialHydrogenBonds(CDAtom const&, CDAtom const&)`

- **符号原名**：`__ZN25MonomerHydrogenBondJoiner25MapPotentialHydrogenBondsERK6CDAtomS2_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：173 行

```asm
00000000000d5508	sub	sp, sp, #0xa0
00000000000d550c	stp	x26, x25, [sp, #0x50]
00000000000d5510	stp	x24, x23, [sp, #0x60]
00000000000d5514	stp	x22, x21, [sp, #0x70]
00000000000d5518	stp	x20, x19, [sp, #0x80]
00000000000d551c	stp	x29, x30, [sp, #0x90]
00000000000d5520	add	x29, sp, #0x90
00000000000d5524	mov	x20, x2
00000000000d5528	mov	x21, x1
00000000000d552c	mov	x19, x8
00000000000d5530	stp	xzr, xzr, [x8]
00000000000d5534	str	xzr, [x8, #0x10]
00000000000d5538	mov	x0, x1
00000000000d553c	bl	__ZN12_GLOBAL__N_111GetAnalysisERK6CDAtom
00000000000d5540	mov	x22, x0
00000000000d5544	mov	x0, x20
00000000000d5548	bl	__ZN12_GLOBAL__N_111GetAnalysisERK6CDAtom
00000000000d554c	mov	x23, x0
00000000000d5550	mov	x0, x22
00000000000d5554	bl	0x5750d4 ; symbol stub for: __ZNK35NucleicAcidBaseHydrogenBondAnalyzer18GetStructuralClassEv
00000000000d5558	mov	x24, x0
00000000000d555c	mov	x0, x23
00000000000d5560	bl	0x5750d4 ; symbol stub for: __ZNK35NucleicAcidBaseHydrogenBondAnalyzer18GetStructuralClassEv
00000000000d5564	cbz	w24, 0xd5734
00000000000d5568	cbz	w0, 0xd5734
00000000000d556c	cmp	w24, w0
00000000000d5570	b.eq	0xd5734
00000000000d5574	mov	x0, x22
00000000000d5578	bl	0x5750f8 ; symbol stub for: __ZNK35NucleicAcidBaseHydrogenBondAnalyzer23GetDerivedNaturalAnalogEv
00000000000d557c	mov	x22, x0
00000000000d5580	mov	x0, x23
00000000000d5584	bl	0x5750f8 ; symbol stub for: __ZNK35NucleicAcidBaseHydrogenBondAnalyzer23GetDerivedNaturalAnalogEv
00000000000d5588	ldr	w8, [x22]
00000000000d558c	ldr	w9, [x0]
00000000000d5590	cmp	w9, #0x1
00000000000d5594	ccmp	w8, #0x2, #0x0, eq
00000000000d5598	cset	w10, eq
00000000000d559c	cmp	w9, #0x2
00000000000d55a0	ccmp	w8, #0x1, #0x0, eq
00000000000d55a4	b.eq	0xd55c8
00000000000d55a8	tbnz	w10, #0x0, 0xd55c8
00000000000d55ac	cmp	w9, #0x3
00000000000d55b0	ccmp	w8, #0x4, #0x0, eq
00000000000d55b4	cset	w10, eq
00000000000d55b8	cmp	w9, #0x4
00000000000d55bc	ccmp	w8, #0x3, #0x0, eq
00000000000d55c0	b.eq	0xd55c8
00000000000d55c4	cbz	w10, 0xd5734
00000000000d55c8	add	x8, sp, #0x38
00000000000d55cc	mov	x1, x21
00000000000d55d0	bl	__ZN25MonomerHydrogenBondJoiner11AnalyzeBaseERK6CDAtom
00000000000d55d4	add	x8, sp, #0x20
00000000000d55d8	mov	x1, x20
00000000000d55dc	bl	__ZN25MonomerHydrogenBondJoiner11AnalyzeBaseERK6CDAtom
00000000000d55e0	mov	x21, #0x0
00000000000d55e4	mov	x8, sp
00000000000d55e8	add	x22, x8, #0x10
00000000000d55ec	add	x20, x19, #0x10
00000000000d55f0	mov	x23, #0x7fffffffffffffe0
00000000000d55f4	mov	x24, #0x7ffffffffffffff
00000000000d55f8	ldr	x8, [sp, #0x38]
00000000000d55fc	add	x8, x8, x21, lsl #4
00000000000d5600	ldr	x9, [x8]
00000000000d5604	ldr	w10, [x8, #0x8]
00000000000d5608	cmp	x9, #0x0
00000000000d560c	ccmp	w10, #0x0, #0x0, eq
00000000000d5610	b.eq	0xd5708
00000000000d5614	ldr	x9, [sp, #0x20]
00000000000d5618	add	x9, x9, x21, lsl #4
00000000000d561c	ldr	x11, [x9]
00000000000d5620	ldr	w12, [x9, #0x8]
00000000000d5624	cmp	w12, #0x0
00000000000d5628	ccmp	x11, #0x0, #0x0, eq
00000000000d562c	ccmp	w10, w12, #0x4, ne
00000000000d5630	b.eq	0xd5708
00000000000d5634	ldr	q0, [x8]
00000000000d5638	str	q0, [sp]
00000000000d563c	ldr	q0, [x9]
00000000000d5640	str	q0, [x22]
00000000000d5644	ldp	x9, x8, [x19, #0x8]
00000000000d5648	cmp	x9, x8
00000000000d564c	b.hs	0xd5664
00000000000d5650	ldp	q0, q1, [sp]
00000000000d5654	stp	q0, q1, [x9]
00000000000d5658	add	x8, x9, #0x20
00000000000d565c	str	x8, [x19, #0x8]
00000000000d5660	b	0xd5708
00000000000d5664	ldr	x0, [x19]
00000000000d5668	sub	x10, x9, x0
00000000000d566c	asr	x25, x10, #5
00000000000d5670	add	x10, x25, #0x1
00000000000d5674	lsr	x11, x10, #59
00000000000d5678	cbnz	x11, 0xd5750
00000000000d567c	sub	x8, x8, x0
00000000000d5680	asr	x11, x8, #4
00000000000d5684	cmp	x11, x10
00000000000d5688	csel	x10, x11, x10, hi
00000000000d568c	cmp	x8, x23
00000000000d5690	csel	x1, x10, x24, lo
00000000000d5694	cbz	x1, 0xd56ac
00000000000d5698	mov	x0, x20
00000000000d569c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_4pairINS2_IP6CDAtomN35NucleicAcidBaseHydrogenBondAnalyzer6HBRoleEEES7_EEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSC_m
00000000000d56a0	mov	x8, x0
00000000000d56a4	ldp	x0, x9, [x19]
00000000000d56a8	b	0xd56b0
00000000000d56ac	mov	x8, #0x0
00000000000d56b0	ldp	q0, q1, [sp]
00000000000d56b4	add	x10, x8, x25, lsl #5
00000000000d56b8	stp	q0, q1, [x10]
00000000000d56bc	cmp	x9, x0
00000000000d56c0	b.eq	0xd56ec
00000000000d56c4	mov	x12, x10
00000000000d56c8	sub	x11, x12, #0x20
00000000000d56cc	ldp	q0, q1, [x9, #-0x20]
00000000000d56d0	sub	x13, x9, #0x20
00000000000d56d4	stp	q0, q1, [x12, #-0x20]
00000000000d56d8	mov	x9, x13
00000000000d56dc	mov	x12, x11
00000000000d56e0	cmp	x13, x0
00000000000d56e4	b.ne	0xd56c8
00000000000d56e8	b	0xd56f0
00000000000d56ec	mov	x11, x10
00000000000d56f0	add	x8, x8, x1, lsl #5
00000000000d56f4	add	x9, x10, #0x20
00000000000d56f8	stp	x11, x9, [x19]
00000000000d56fc	str	x8, [x19, #0x10]
00000000000d5700	cbz	x0, 0xd5708
00000000000d5704	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d5708	add	x21, x21, #0x1
00000000000d570c	cmp	x21, #0x3
00000000000d5710	b.ne	0xd55f8
00000000000d5714	ldr	x0, [sp, #0x20]
00000000000d5718	cbz	x0, 0xd5724
00000000000d571c	str	x0, [sp, #0x28]
00000000000d5720	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d5724	ldr	x0, [sp, #0x38]
00000000000d5728	cbz	x0, 0xd5734
00000000000d572c	str	x0, [sp, #0x40]
00000000000d5730	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d5734	ldp	x29, x30, [sp, #0x90]
00000000000d5738	ldp	x20, x19, [sp, #0x80]
00000000000d573c	ldp	x22, x21, [sp, #0x70]
00000000000d5740	ldp	x24, x23, [sp, #0x60]
00000000000d5744	ldp	x26, x25, [sp, #0x50]
00000000000d5748	add	sp, sp, #0xa0
00000000000d574c	ret
00000000000d5750	mov	x0, x19
00000000000d5754	bl	__ZNKSt3__16vectorINS_4pairINS1_IP6CDAtomN35NucleicAcidBaseHydrogenBondAnalyzer6HBRoleEEES6_EENS_9allocatorIS7_EEE20__throw_length_errorB8ue170006Ev
00000000000d5758	brk	#0x1
00000000000d575c	mov	x20, x0
00000000000d5760	b	0xd578c
00000000000d5764	b	0xd57a0
00000000000d5768	b	0xd5778
00000000000d576c	b	0xd57a0
00000000000d5770	b	0xd57a0
00000000000d5774	b	0xd57a0
00000000000d5778	mov	x20, x0
00000000000d577c	ldr	x0, [sp, #0x20]
00000000000d5780	cbz	x0, 0xd578c
00000000000d5784	str	x0, [sp, #0x28]
00000000000d5788	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d578c	ldr	x0, [sp, #0x38]
00000000000d5790	cbz	x0, 0xd57a4
00000000000d5794	str	x0, [sp, #0x40]
00000000000d5798	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d579c	b	0xd57a4
00000000000d57a0	mov	x20, x0
00000000000d57a4	ldr	x0, [x19]
00000000000d57a8	cbz	x0, 0xd57b4
00000000000d57ac	str	x0, [x19, #0x8]
00000000000d57b0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d57b4	mov	x0, x20
00000000000d57b8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerHydrogenBondJoiner::IsThisPairAlreadyConnected(CDAtom const&, CDAtom const&)`

- **符号原名**：`__ZN25MonomerHydrogenBondJoiner26IsThisPairAlreadyConnectedERK6CDAtomS2_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：44 行

```asm
00000000000d5800	stp	x22, x21, [sp, #-0x30]!
00000000000d5804	stp	x20, x19, [sp, #0x10]
00000000000d5808	stp	x29, x30, [sp, #0x20]
00000000000d580c	add	x29, sp, #0x20
00000000000d5810	mov	x19, x2
00000000000d5814	mov	x20, x1
00000000000d5818	mov	x0, x1
00000000000d581c	bl	__ZNK6CDAtom16GetHydrogenBondsEv
00000000000d5820	ldp	x8, x9, [x0]
00000000000d5824	cmp	x8, x9
00000000000d5828	b.eq	0xd585c
00000000000d582c	mov	x21, #0x0
00000000000d5830	ldr	x10, [x8], #0x8
00000000000d5834	ldp	x11, x10, [x10, #0xf0]
00000000000d5838	cmp	x10, x20
00000000000d583c	csel	x12, x11, xzr, eq
00000000000d5840	cmp	x11, x20
00000000000d5844	csel	x10, x10, x12, eq
00000000000d5848	cmp	x10, x19
00000000000d584c	cinc	x21, x21, eq
00000000000d5850	cmp	x8, x9
00000000000d5854	b.ne	0xd5830
00000000000d5858	b	0xd5860
00000000000d585c	mov	x21, #0x0
00000000000d5860	mov	x0, x19
00000000000d5864	bl	__ZNK6CDAtom16GetHydrogenBondsEv
00000000000d5868	ldp	x8, x9, [x0]
00000000000d586c	cmp	x8, x9
00000000000d5870	b.eq	0xd5898
00000000000d5874	ldr	x10, [x8], #0x8
00000000000d5878	ldp	x11, x10, [x10, #0xf0]
00000000000d587c	cmp	x10, x19
00000000000d5880	csel	x12, x11, xzr, eq
00000000000d5884	cmp	x11, x19
00000000000d5888	csel	x10, x10, x12, eq
00000000000d588c	cmp	x10, x20
00000000000d5890	cinc	x21, x21, eq
00000000000d5894	b	0xd586c
00000000000d5898	cmp	x21, #0x0
00000000000d589c	cset	w0, ne
00000000000d58a0	ldp	x29, x30, [sp, #0x20]
00000000000d58a4	ldp	x20, x19, [sp, #0x10]
00000000000d58a8	ldp	x22, x21, [sp], #0x30
00000000000d58ac	ret
```

### `MonomerHydrogenBondJoiner::CountPotentialHydrogenBonds(CDAtom const&, CDAtom const&)`

- **符号原名**：`__ZN25MonomerHydrogenBondJoiner27CountPotentialHydrogenBondsERK6CDAtomS2_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000000d57bc	sub	sp, sp, #0x40
00000000000d57c0	stp	x20, x19, [sp, #0x20]
00000000000d57c4	stp	x29, x30, [sp, #0x30]
00000000000d57c8	add	x29, sp, #0x30
00000000000d57cc	add	x8, sp, #0x8
00000000000d57d0	bl	__ZN25MonomerHydrogenBondJoiner25MapPotentialHydrogenBondsERK6CDAtomS2_
00000000000d57d4	ldp	x19, x20, [sp, #0x8]
00000000000d57d8	cbz	x19, 0xd57e8
00000000000d57dc	str	x19, [sp, #0x10]
00000000000d57e0	mov	x0, x19
00000000000d57e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d57e8	sub	x8, x20, x19
00000000000d57ec	asr	x0, x8, #5
00000000000d57f0	ldp	x29, x30, [sp, #0x30]
00000000000d57f4	ldp	x20, x19, [sp, #0x20]
00000000000d57f8	add	sp, sp, #0x40
00000000000d57fc	ret
```

