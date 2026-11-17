# 类反汇编规范：`MDLSDFileImporter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLSDFileImporter::GetMimeTypes() const` | 82 | Complex |
| `MDLSDFileImporter::GetFileExtensions() const` | 82 | Complex |
| `MDLSDFileImporter::Import(std::__1::basic_istream<char, std::__1::char_traits<char>>&, Page&, FileImporter::ImportOptions const&, std::__1::function<bool (FileImporter::ImportCallbackArgs const&)>)` | 370 | Complex |
| `MDLSDFileImporter::~MDLSDFileImporter()` | 1 | Trivial/Inline |
| `MDLSDFileImporter::~MDLSDFileImporter()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLSDFileImporter::Import(std::__1::basic_istream<char, std::__1::char_traits<char>>&, Page&, FileImporter::ImportOptions const&, std::__1::function<bool (FileImporter::ImportCallbackArgs const&)>)`

- **符号原名**：`__ZN17MDLSDFileImporter6ImportERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEER4PageRKN12FileImporter13ImportOptionsENS0_8functionIFbRKNS8_18ImportCallbackArgsEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：370 行

```asm
000000000019af90	stp	x28, x27, [sp, #-0x60]!
000000000019af94	stp	x26, x25, [sp, #0x10]
000000000019af98	stp	x24, x23, [sp, #0x20]
000000000019af9c	stp	x22, x21, [sp, #0x30]
000000000019afa0	stp	x20, x19, [sp, #0x40]
000000000019afa4	stp	x29, x30, [sp, #0x50]
000000000019afa8	add	x29, sp, #0x50
000000000019afac	sub	sp, sp, #0x260
000000000019afb0	str	x4, [sp, #0x8]
000000000019afb4	mov	x22, x3
000000000019afb8	mov	x20, x2
000000000019afbc	mov	x23, x1
000000000019afc0	mov	x19, x0
000000000019afc4	adrp	x8, 1248 ; 0x67a000
000000000019afc8	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000019afcc	ldr	x8, [x8]
000000000019afd0	stur	x8, [x29, #-0x60]
000000000019afd4	add	x0, x2, #0x518
000000000019afd8	ldr	x8, [x2, #0x518]
000000000019afdc	ldr	x8, [x8, #0xf8]
000000000019afe0	blr	x8
000000000019afe4	ldr	x1, [x20, #0x570]
000000000019afe8	add	x0, sp, #0xa0
000000000019afec	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000019aff0	bl	__ZN12FileImporter13ImportOptions36GetEnhancedStereoChemistryPreferenceEv
000000000019aff4	mov	x3, x0
000000000019aff8	add	x0, sp, #0xd8
000000000019affc	mov	x1, x23
000000000019b000	mov	w2, #0x1
000000000019b004	bl	0x573a90 ; symbol stub for: __ZN15MDLSDFileReaderC1ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEEb14MDLReadESCMode
000000000019b008	add	x0, sp, #0xd8
000000000019b00c	mov	x1, #0x0
000000000019b010	bl	0x574c78 ; symbol stub for: __ZNK15MDLSDFileReader21CountRecordDelimitersEPb
000000000019b014	str	x19, [sp]
000000000019b018	cmp	x0, #0x65
000000000019b01c	b.ge	0x19b42c
000000000019b020	add	x8, sp, #0x88
000000000019b024	stp	xzr, xzr, [sp, #0x90]
000000000019b028	add	x27, x8, #0x8
000000000019b02c	stp	xzr, x27, [sp, #0x80]
000000000019b030	stp	xzr, xzr, [sp, #0x70]
000000000019b034	add	x8, sp, #0x20
000000000019b038	add	x23, x8, #0x10
000000000019b03c	add	x28, x8, #0x18
000000000019b040	add	x8, sp, #0xd8
000000000019b044	add	x24, x8, #0x140
000000000019b048	stp	xzr, xzr, [sp, #0x60]
000000000019b04c	add	x25, x8, #0x158
000000000019b050	mov	x19, #-0x1
000000000019b054	mov	w21, #0x1
000000000019b058	add	x0, sp, #0xd8
000000000019b05c	bl	0x573a84 ; symbol stub for: __ZN15MDLSDFileReader8ReadNextEv
000000000019b060	cmp	w0, #0x1
000000000019b064	b.eq	0x19b0c0
000000000019b068	cmp	w0, #0x2
000000000019b06c	b.eq	0x19b07c
000000000019b070	cmp	w0, #0x4
000000000019b074	b.ne	0x19b058
000000000019b078	b	0x19b224
000000000019b07c	add	x0, sp, #0x20
000000000019b080	mov	x1, x24
000000000019b084	mov	x2, x25
000000000019b088	bl	__ZNSt3__14pairINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES6_EC2B8ue170006ILb1ELPv0EEERKS6_SB_
000000000019b08c	add	x0, sp, #0x88
000000000019b090	add	x1, sp, #0x20
000000000019b094	add	x2, sp, #0x20
000000000019b098	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JNS_4pairIS7_S7_EEEEENSG_INS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000019b09c	ldrsb	w8, [sp, #0x4f]
000000000019b0a0	tbz	w8, #0x1f, 0x19b0ac
000000000019b0a4	ldr	x0, [sp, #0x38]
000000000019b0a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019b0ac	ldrsb	w8, [sp, #0x37]
000000000019b0b0	tbz	w8, #0x1f, 0x19b058
000000000019b0b4	ldr	x0, [sp, #0x20]
000000000019b0b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019b0bc	b	0x19b058
000000000019b0c0	ldr	x8, [sp, #0x78]
000000000019b0c4	ldr	x9, [sp, #0x98]
000000000019b0c8	cmp	x8, #0x0
000000000019b0cc	ccmp	x9, #0x0, #0x0, eq
000000000019b0d0	b.eq	0x19b20c
000000000019b0d4	ldr	x9, [sp, #0x80]
000000000019b0d8	stp	x8, x9, [sp, #0x50]
000000000019b0dc	cbz	x9, 0x19b0e8
000000000019b0e0	add	x8, x9, #0x8
000000000019b0e4	ldadd	x21, x8, [x8]
000000000019b0e8	add	x0, sp, #0x20
000000000019b0ec	add	x1, sp, #0x50
000000000019b0f0	add	x2, sp, #0x88
000000000019b0f4	bl	__ZN16FileReaderWriter22FileReaderWriterRecordC2ENSt3__110shared_ptrI9CDXObjectEERKNS1_3mapINS1_12basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEESB_NS1_4lessISB_EENS9_INS1_4pairIKSB_SB_EEEEEE
000000000019b0f8	ldp	x8, x9, [sp, #0x68]
000000000019b0fc	cmp	x8, x9
000000000019b100	b.hs	0x19b148
000000000019b104	ldr	x9, [sp, #0x20]
000000000019b108	str	x9, [x8]
000000000019b10c	ldr	x9, [sp, #0x28]
000000000019b110	str	x9, [x8, #0x8]
000000000019b114	stp	xzr, xzr, [sp, #0x20]
000000000019b118	ldr	x9, [sp, #0x30]
000000000019b11c	str	x9, [x8, #0x10]
000000000019b120	ldr	x10, [sp, #0x38]
000000000019b124	mov	x9, x8
000000000019b128	str	x10, [x9, #0x18]!
000000000019b12c	ldr	x11, [sp, #0x40]
000000000019b130	str	x11, [x9, #0x8]
000000000019b134	cbz	x11, 0x19b158
000000000019b138	str	x9, [x10, #0x10]
000000000019b13c	str	x28, [sp, #0x30]
000000000019b140	stp	xzr, xzr, [x28]
000000000019b144	b	0x19b15c
000000000019b148	add	x0, sp, #0x60
000000000019b14c	add	x1, sp, #0x20
000000000019b150	bl	__ZNSt3__16vectorIN16FileReaderWriter22FileReaderWriterRecordENS_9allocatorIS2_EEE21__push_back_slow_pathIS2_EEvOT_
000000000019b154	b	0x19b164
000000000019b158	str	x9, [x8, #0x10]
000000000019b15c	add	x8, x8, #0x28
000000000019b160	str	x8, [sp, #0x68]
000000000019b164	ldr	x1, [sp, #0x38]
000000000019b168	mov	x0, x23
000000000019b16c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000019b170	ldr	x26, [sp, #0x28]
000000000019b174	cbz	x26, 0x19b19c
000000000019b178	add	x8, x26, #0x8
000000000019b17c	ldaddal	x19, x8, [x8]
000000000019b180	cbnz	x8, 0x19b19c
000000000019b184	ldr	x8, [x26]
000000000019b188	ldr	x8, [x8, #0x10]
000000000019b18c	mov	x0, x26
000000000019b190	blr	x8
000000000019b194	mov	x0, x26
000000000019b198	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
000000000019b19c	ldr	x26, [sp, #0x58]
000000000019b1a0	cbz	x26, 0x19b1c8
000000000019b1a4	add	x8, x26, #0x8
000000000019b1a8	ldaddal	x19, x8, [x8]
000000000019b1ac	cbnz	x8, 0x19b1c8
000000000019b1b0	ldr	x8, [x26]
000000000019b1b4	ldr	x8, [x8, #0x10]
000000000019b1b8	mov	x0, x26
000000000019b1bc	blr	x8
000000000019b1c0	mov	x0, x26
000000000019b1c4	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
000000000019b1c8	ldr	x26, [sp, #0x80]
000000000019b1cc	stp	xzr, xzr, [sp, #0x78]
000000000019b1d0	cbz	x26, 0x19b1f8
000000000019b1d4	add	x8, x26, #0x8
000000000019b1d8	ldaddal	x19, x8, [x8]
000000000019b1dc	cbnz	x8, 0x19b1f8
000000000019b1e0	ldr	x8, [x26]
000000000019b1e4	ldr	x8, [x8, #0x10]
000000000019b1e8	mov	x0, x26
000000000019b1ec	blr	x8
000000000019b1f0	mov	x0, x26
000000000019b1f4	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
000000000019b1f8	ldr	x1, [sp, #0x90]
000000000019b1fc	add	x0, sp, #0x88
000000000019b200	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000019b204	stp	xzr, xzr, [sp, #0x90]
000000000019b208	str	x27, [sp, #0x88]
000000000019b20c	ldr	x0, [sp, #0x208]
000000000019b210	bl	0x5749b4 ; symbol stub for: __ZNK10MDLConnTabcvP9CDXObjectEv
000000000019b214	mov	x1, x0
000000000019b218	add	x0, sp, #0x78
000000000019b21c	bl	__ZNSt3__110shared_ptrI9CDXObjectE5resetB8ue170006IS1_vEEvPT_
000000000019b220	b	0x19b058
000000000019b224	ldr	x8, [sp, #0x78]
000000000019b228	cbnz	x8, 0x19b234
000000000019b22c	ldr	x9, [sp, #0x98]
000000000019b230	cbz	x9, 0x19b340
000000000019b234	ldr	x9, [sp, #0x80]
000000000019b238	stp	x8, x9, [sp, #0x10]
000000000019b23c	cbz	x9, 0x19b24c
000000000019b240	add	x8, x9, #0x8
000000000019b244	mov	w9, #0x1
000000000019b248	ldadd	x9, x8, [x8]
000000000019b24c	add	x0, sp, #0x20
000000000019b250	add	x1, sp, #0x10
000000000019b254	add	x2, sp, #0x88
000000000019b258	bl	__ZN16FileReaderWriter22FileReaderWriterRecordC2ENSt3__110shared_ptrI9CDXObjectEERKNS1_3mapINS1_12basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEESB_NS1_4lessISB_EENS9_INS1_4pairIKSB_SB_EEEEEE
000000000019b25c	ldp	x8, x9, [sp, #0x68]
000000000019b260	cmp	x8, x9
000000000019b264	b.hs	0x19b2b4
000000000019b268	ldr	x9, [sp, #0x20]
000000000019b26c	str	x9, [x8]
000000000019b270	ldr	x9, [sp, #0x28]
000000000019b274	str	x9, [x8, #0x8]
000000000019b278	stp	xzr, xzr, [sp, #0x20]
000000000019b27c	ldr	x9, [sp, #0x30]
000000000019b280	str	x9, [x8, #0x10]
000000000019b284	ldr	x10, [sp, #0x38]
000000000019b288	mov	x9, x8
000000000019b28c	str	x10, [x9, #0x18]!
000000000019b290	ldr	x11, [sp, #0x40]
000000000019b294	str	x11, [x9, #0x8]
000000000019b298	cbz	x11, 0x19b2c4
000000000019b29c	add	x11, sp, #0x20
000000000019b2a0	str	x9, [x10, #0x10]
000000000019b2a4	add	x9, x11, #0x18
000000000019b2a8	str	x9, [sp, #0x30]
000000000019b2ac	stp	xzr, xzr, [x9]
000000000019b2b0	b	0x19b2c8
000000000019b2b4	add	x0, sp, #0x60
000000000019b2b8	add	x1, sp, #0x20
000000000019b2bc	bl	__ZNSt3__16vectorIN16FileReaderWriter22FileReaderWriterRecordENS_9allocatorIS2_EEE21__push_back_slow_pathIS2_EEvOT_
000000000019b2c0	b	0x19b2d0
000000000019b2c4	str	x9, [x8, #0x10]
000000000019b2c8	add	x8, x8, #0x28
000000000019b2cc	str	x8, [sp, #0x68]
000000000019b2d0	add	x8, sp, #0x20
000000000019b2d4	add	x0, x8, #0x10
000000000019b2d8	ldr	x1, [sp, #0x38]
000000000019b2dc	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000019b2e0	ldr	x23, [sp, #0x28]
000000000019b2e4	cbz	x23, 0x19b310
000000000019b2e8	add	x8, x23, #0x8
000000000019b2ec	mov	x9, #-0x1
000000000019b2f0	ldaddal	x9, x8, [x8]
000000000019b2f4	cbnz	x8, 0x19b310
000000000019b2f8	ldr	x8, [x23]
000000000019b2fc	ldr	x8, [x8, #0x10]
000000000019b300	mov	x0, x23
000000000019b304	blr	x8
000000000019b308	mov	x0, x23
000000000019b30c	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
000000000019b310	ldr	x23, [sp, #0x18]
000000000019b314	cbz	x23, 0x19b340
000000000019b318	add	x8, x23, #0x8
000000000019b31c	mov	x9, #-0x1
000000000019b320	ldaddal	x9, x8, [x8]
000000000019b324	cbnz	x8, 0x19b340
000000000019b328	ldr	x8, [x23]
000000000019b32c	ldr	x8, [x8, #0x10]
000000000019b330	mov	x0, x23
000000000019b334	blr	x8
000000000019b338	mov	x0, x23
000000000019b33c	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
000000000019b340	add	x0, sp, #0xb8
000000000019b344	ldr	x1, [sp, #0x8]
000000000019b348	bl	__ZNSt3__110__function12__value_funcIFbRKN12FileImporter18ImportCallbackArgsEEEC2B8ue170006ERKS7_
000000000019b34c	add	x21, sp, #0xb8
000000000019b350	add	x1, sp, #0x60
000000000019b354	add	x4, sp, #0xb8
000000000019b358	ldr	x0, [sp]
000000000019b35c	mov	x2, x20
000000000019b360	mov	x3, x22
000000000019b364	bl	__ZN12FileImporter13ImportRecordsERKNSt3__16vectorIN16FileReaderWriter22FileReaderWriterRecordENS0_9allocatorIS3_EEEER4PageRKNS_13ImportOptionsENS0_8functionIFbRKNS_18ImportCallbackArgsEEEE
000000000019b368	ldr	x0, [sp, #0xd0]
000000000019b36c	cmp	x0, x21
000000000019b370	b.eq	0x19b380
000000000019b374	cbz	x0, 0x19b394
; ... (truncated 120 instructions)
```

### `MDLSDFileImporter::GetMimeTypes() const`

- **符号原名**：`__ZNK17MDLSDFileImporter12GetMimeTypesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：82 行

```asm
000000000019ad00	sub	sp, sp, #0x80
000000000019ad04	stp	x22, x21, [sp, #0x50]
000000000019ad08	stp	x20, x19, [sp, #0x60]
000000000019ad0c	stp	x29, x30, [sp, #0x70]
000000000019ad10	add	x29, sp, #0x70
000000000019ad14	mov	x19, x8
000000000019ad18	adrp	x8, 1248 ; 0x67a000
000000000019ad1c	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000019ad20	ldr	x8, [x8]
000000000019ad24	stur	x8, [x29, #-0x28]
000000000019ad28	adrp	x1, 1149 ; 0x617000
000000000019ad2c	add	x1, x1, #0x85d ; literal pool for: "chemical/x-mdl-sdfile"
000000000019ad30	add	x20, sp, #0x18
000000000019ad34	add	x0, sp, #0x18
000000000019ad38	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019ad3c	add	x0, x20, #0x18
000000000019ad40	adrp	x1, 1149 ; 0x617000
000000000019ad44	add	x1, x1, #0x873 ; literal pool for: "chemical/x-mdl-sdfile-v3000"
000000000019ad48	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019ad4c	stp	xzr, xzr, [x19]
000000000019ad50	str	xzr, [x19, #0x10]
000000000019ad54	str	x19, [sp, #0x8]
000000000019ad58	strb	wzr, [sp, #0x10]
000000000019ad5c	mov	w0, #0x30
000000000019ad60	bl	0x5759bc ; symbol stub for: __Znwm
000000000019ad64	mov	x20, x0
000000000019ad68	stp	x0, x0, [x19]
000000000019ad6c	add	x8, x0, #0x30
000000000019ad70	mov	x0, x19
000000000019ad74	str	x8, [x0, #0x10]!
000000000019ad78	add	x21, sp, #0x18
000000000019ad7c	add	x2, x21, #0x30
000000000019ad80	add	x1, sp, #0x18
000000000019ad84	mov	x3, x20
000000000019ad88	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
000000000019ad8c	mov	x20, #0x0
000000000019ad90	str	x0, [x19, #0x8]
000000000019ad94	add	x8, x21, x20
000000000019ad98	ldrsb	w9, [x8, #0x2f]
000000000019ad9c	tbz	w9, #0x1f, 0x19ada8
000000000019ada0	ldr	x0, [x8, #0x18]
000000000019ada4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019ada8	sub	x20, x20, #0x18
000000000019adac	cmn	x20, #0x30
000000000019adb0	b.ne	0x19ad94
000000000019adb4	ldur	x8, [x29, #-0x28]
000000000019adb8	adrp	x9, 1248 ; 0x67a000
000000000019adbc	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000019adc0	ldr	x9, [x9]
000000000019adc4	cmp	x9, x8
000000000019adc8	b.ne	0x19ade0
000000000019adcc	ldp	x29, x30, [sp, #0x70]
000000000019add0	ldp	x20, x19, [sp, #0x60]
000000000019add4	ldp	x22, x21, [sp, #0x50]
000000000019add8	add	sp, sp, #0x80
000000000019addc	ret
000000000019ade0	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
000000000019ade4	mov	x8, x20
000000000019ade8	mov	x20, x0
000000000019adec	str	x8, [x19, #0x8]
000000000019adf0	b	0x19adf8
000000000019adf4	mov	x20, x0
000000000019adf8	add	x0, sp, #0x8
000000000019adfc	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000019ae00	mov	x19, #0x0
000000000019ae04	add	x21, sp, #0x18
000000000019ae08	add	x8, x21, x19
000000000019ae0c	ldrsb	w9, [x8, #0x2f]
000000000019ae10	tbz	w9, #0x1f, 0x19ae1c
000000000019ae14	ldr	x0, [x8, #0x18]
000000000019ae18	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019ae1c	sub	x19, x19, #0x18
000000000019ae20	cmn	x19, #0x30
000000000019ae24	b.ne	0x19ae08
000000000019ae28	b	0x19ae40
000000000019ae2c	mov	x20, x0
000000000019ae30	ldrsb	w8, [sp, #0x2f]
000000000019ae34	tbz	w8, #0x1f, 0x19ae40
000000000019ae38	ldr	x0, [sp, #0x18]
000000000019ae3c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019ae40	mov	x0, x20
000000000019ae44	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MDLSDFileImporter::GetFileExtensions() const`

- **符号原名**：`__ZNK17MDLSDFileImporter17GetFileExtensionsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：82 行

```asm
000000000019ae48	sub	sp, sp, #0x80
000000000019ae4c	stp	x22, x21, [sp, #0x50]
000000000019ae50	stp	x20, x19, [sp, #0x60]
000000000019ae54	stp	x29, x30, [sp, #0x70]
000000000019ae58	add	x29, sp, #0x70
000000000019ae5c	mov	x19, x8
000000000019ae60	adrp	x8, 1248 ; 0x67a000
000000000019ae64	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000019ae68	ldr	x8, [x8]
000000000019ae6c	stur	x8, [x29, #-0x28]
000000000019ae70	adrp	x1, 1154 ; 0x61c000
000000000019ae74	add	x1, x1, #0x315 ; literal pool for: ".sd"
000000000019ae78	add	x20, sp, #0x18
000000000019ae7c	add	x0, sp, #0x18
000000000019ae80	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019ae84	add	x0, x20, #0x18
000000000019ae88	adrp	x1, 1154 ; 0x61c000
000000000019ae8c	add	x1, x1, #0x319 ; literal pool for: ".sdf"
000000000019ae90	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000019ae94	stp	xzr, xzr, [x19]
000000000019ae98	str	xzr, [x19, #0x10]
000000000019ae9c	str	x19, [sp, #0x8]
000000000019aea0	strb	wzr, [sp, #0x10]
000000000019aea4	mov	w0, #0x30
000000000019aea8	bl	0x5759bc ; symbol stub for: __Znwm
000000000019aeac	mov	x20, x0
000000000019aeb0	stp	x0, x0, [x19]
000000000019aeb4	add	x8, x0, #0x30
000000000019aeb8	mov	x0, x19
000000000019aebc	str	x8, [x0, #0x10]!
000000000019aec0	add	x21, sp, #0x18
000000000019aec4	add	x2, x21, #0x30
000000000019aec8	add	x1, sp, #0x18
000000000019aecc	mov	x3, x20
000000000019aed0	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
000000000019aed4	mov	x20, #0x0
000000000019aed8	str	x0, [x19, #0x8]
000000000019aedc	add	x8, x21, x20
000000000019aee0	ldrsb	w9, [x8, #0x2f]
000000000019aee4	tbz	w9, #0x1f, 0x19aef0
000000000019aee8	ldr	x0, [x8, #0x18]
000000000019aeec	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019aef0	sub	x20, x20, #0x18
000000000019aef4	cmn	x20, #0x30
000000000019aef8	b.ne	0x19aedc
000000000019aefc	ldur	x8, [x29, #-0x28]
000000000019af00	adrp	x9, 1248 ; 0x67a000
000000000019af04	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000019af08	ldr	x9, [x9]
000000000019af0c	cmp	x9, x8
000000000019af10	b.ne	0x19af28
000000000019af14	ldp	x29, x30, [sp, #0x70]
000000000019af18	ldp	x20, x19, [sp, #0x60]
000000000019af1c	ldp	x22, x21, [sp, #0x50]
000000000019af20	add	sp, sp, #0x80
000000000019af24	ret
000000000019af28	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
000000000019af2c	mov	x8, x20
000000000019af30	mov	x20, x0
000000000019af34	str	x8, [x19, #0x8]
000000000019af38	b	0x19af40
000000000019af3c	mov	x20, x0
000000000019af40	add	x0, sp, #0x8
000000000019af44	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000019af48	mov	x19, #0x0
000000000019af4c	add	x21, sp, #0x18
000000000019af50	add	x8, x21, x19
000000000019af54	ldrsb	w9, [x8, #0x2f]
000000000019af58	tbz	w9, #0x1f, 0x19af64
000000000019af5c	ldr	x0, [x8, #0x18]
000000000019af60	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019af64	sub	x19, x19, #0x18
000000000019af68	cmn	x19, #0x30
000000000019af6c	b.ne	0x19af50
000000000019af70	b	0x19af88
000000000019af74	mov	x20, x0
000000000019af78	ldrsb	w8, [sp, #0x2f]
000000000019af7c	tbz	w8, #0x1f, 0x19af88
000000000019af80	ldr	x0, [sp, #0x18]
000000000019af84	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019af88	mov	x0, x20
000000000019af8c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MDLSDFileImporter::~MDLSDFileImporter()`

- **符号原名**：`__ZN17MDLSDFileImporterD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000019b5f0	stp	x29, x30, [sp, #-0x10]!
000000000019b5f4	mov	x29, sp
000000000019b5f8	bl	__ZN12FileImporterD2Ev
000000000019b5fc	ldp	x29, x30, [sp], #0x10
000000000019b600	b	0x5759a4 ; symbol stub for: __ZdlPv
```

