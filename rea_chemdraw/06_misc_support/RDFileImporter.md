# 类反汇编规范：`RDFileImporter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `RDFileImporter::GetMimeTypes() const` | 21 | Medium |
| `RDFileImporter::GetFileExtensions() const` | 21 | Medium |
| `RDFileImporter::Import(std::__1::basic_istream<char, std::__1::char_traits<char>>&, Page&, FileImporter::ImportOptions const&, std::__1::function<bool (FileImporter::ImportCallbackArgs const&)>)` | 269 | Complex |
| `RDFileImporter::~RDFileImporter()` | 1 | Trivial/Inline |
| `RDFileImporter::~RDFileImporter()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `RDFileImporter::Import(std::__1::basic_istream<char, std::__1::char_traits<char>>&, Page&, FileImporter::ImportOptions const&, std::__1::function<bool (FileImporter::ImportCallbackArgs const&)>)`

- **符号原名**：`__ZN14RDFileImporter6ImportERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEER4PageRKN12FileImporter13ImportOptionsENS0_8functionIFbRKNS8_18ImportCallbackArgsEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：269 行

```asm
0000000000174e40	sub	sp, sp, #0x110
0000000000174e44	stp	x28, x27, [sp, #0xb0]
0000000000174e48	stp	x26, x25, [sp, #0xc0]
0000000000174e4c	stp	x24, x23, [sp, #0xd0]
0000000000174e50	stp	x22, x21, [sp, #0xe0]
0000000000174e54	stp	x20, x19, [sp, #0xf0]
0000000000174e58	stp	x29, x30, [sp, #0x100]
0000000000174e5c	add	x29, sp, #0x100
0000000000174e60	mov	x21, x4
0000000000174e64	mov	x19, x3
0000000000174e68	mov	x20, x2
0000000000174e6c	mov	x23, x1
0000000000174e70	str	x0, [sp, #0x18]
0000000000174e74	adrp	x8, 1286 ; 0x67a000
0000000000174e78	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000174e7c	ldr	x8, [x8]
0000000000174e80	stur	x8, [x29, #-0x60]
0000000000174e84	mov	w0, #0x50
0000000000174e88	bl	__Z18IsFeatureAvailable7Feature
0000000000174e8c	tbz	w0, #0x0, 0x175160
0000000000174e90	str	x21, [sp, #0x20]
0000000000174e94	stp	x20, x19, [sp, #0x8]
0000000000174e98	add	x0, sp, #0x30
0000000000174e9c	bl	0x573a3c ; symbol stub for: __ZN15MDLRDFileReaderC1Ev
0000000000174ea0	add	x0, sp, #0x30
0000000000174ea4	mov	w1, #0x1
0000000000174ea8	bl	0x573a18 ; symbol stub for: __ZN15MDLRDFileReader17SetLabelCumulenesEb
0000000000174eac	bl	__ZN12FileImporter13ImportOptions36GetEnhancedStereoChemistryPreferenceEv
0000000000174eb0	mov	x1, x0
0000000000174eb4	add	x0, sp, #0x30
0000000000174eb8	bl	0x573a24 ; symbol stub for: __ZN15MDLRDFileReader30SetEnhancedStereochemistryModeE14MDLReadESCMode
0000000000174ebc	str	wzr, [sp, #0x2c]
0000000000174ec0	stp	xzr, xzr, [sp, #0x40]
0000000000174ec4	add	x27, sp, #0x40
0000000000174ec8	mov	w28, #0x5
0000000000174ecc	mov	w19, #0x4
0000000000174ed0	str	xzr, [sp, #0x50]
0000000000174ed4	adrp	x20, 1190 ; 0x61a000
0000000000174ed8	add	x20, x20, #0xe08 ; literal pool for: "$MFMT"
0000000000174edc	adrp	x24, 1286 ; 0x67a000
0000000000174ee0	ldr	x24, [x24, #0x588] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
0000000000174ee4	adrp	x21, 1190 ; 0x61a000
0000000000174ee8	add	x21, x21, #0xe0d ; literal pool for: ""
0000000000174eec	adrp	x22, 1190 ; 0x61a000
0000000000174ef0	add	x22, x22, #0xe0e ; literal pool for: "$RFMT"
0000000000174ef4	adrp	x26, 1190 ; 0x61a000
0000000000174ef8	add	x26, x26, #0xe13 ; literal pool for: ""
0000000000174efc	ldr	x8, [x23]
0000000000174f00	ldur	x8, [x8, #-0x18]
0000000000174f04	add	x0, x23, x8
0000000000174f08	add	x8, sp, #0x58
0000000000174f0c	bl	0x575350 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
0000000000174f10	add	x0, sp, #0x58
0000000000174f14	mov	x1, x24
0000000000174f18	bl	0x575338 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
0000000000174f1c	ldr	x8, [x0]
0000000000174f20	ldr	x8, [x8, #0x38]
0000000000174f24	mov	w1, #0xa
0000000000174f28	blr	x8
0000000000174f2c	mov	x25, x0
0000000000174f30	add	x0, sp, #0x58
0000000000174f34	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000174f38	add	x1, sp, #0x40
0000000000174f3c	mov	x0, x23
0000000000174f40	mov	x2, x25
0000000000174f44	bl	__ZNSt3__17getlineB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEERNS_13basic_istreamIT_T0_EES9_RNS_12basic_stringIS6_S7_T1_EES6_
0000000000174f48	ldr	x8, [x0]
0000000000174f4c	ldur	x8, [x8, #-0x18]
0000000000174f50	add	x8, x0, x8
0000000000174f54	ldrb	w8, [x8, #0x20]
0000000000174f58	tst	w8, w28
0000000000174f5c	b.ne	0x175040
0000000000174f60	ldrsb	w9, [sp, #0x57]
0000000000174f64	cmp	w9, #0x0
0000000000174f68	ldp	x8, x10, [sp, #0x40]
0000000000174f6c	csel	x8, x8, x27, lt
0000000000174f70	and	x9, x9, #0xff
0000000000174f74	csel	x9, x10, x9, lt
0000000000174f78	cbz	x9, 0x174efc
0000000000174f7c	sub	x9, x9, #0x1
0000000000174f80	cmp	x9, #0x4
0000000000174f84	csel	x10, x9, x19, lo
0000000000174f88	add	x9, x10, #0x1
0000000000174f8c	add	x11, x9, x20
0000000000174f90	mov	x12, x9
0000000000174f94	mov	x13, x20
0000000000174f98	mov	x14, x8
0000000000174f9c	ldrb	w15, [x14]
0000000000174fa0	ldrb	w16, [x13]
0000000000174fa4	cmp	w15, w16
0000000000174fa8	b.ne	0x174fc4
0000000000174fac	add	x14, x14, #0x1
0000000000174fb0	add	x13, x13, #0x1
0000000000174fb4	subs	x12, x12, #0x1
0000000000174fb8	b.ne	0x174f9c
0000000000174fbc	cmp	x11, x21
0000000000174fc0	b.eq	0x174ff8
0000000000174fc4	add	x10, x22, x10
0000000000174fc8	add	x10, x10, #0x1
0000000000174fcc	mov	x11, x22
0000000000174fd0	ldrb	w12, [x8]
0000000000174fd4	ldrb	w13, [x11]
0000000000174fd8	cmp	w12, w13
0000000000174fdc	b.ne	0x174efc
0000000000174fe0	add	x8, x8, #0x1
0000000000174fe4	add	x11, x11, #0x1
0000000000174fe8	subs	x9, x9, #0x1
0000000000174fec	b.ne	0x174fd0
0000000000174ff0	cmp	x10, x26
0000000000174ff4	b.ne	0x174efc
0000000000174ff8	ldr	w9, [sp, #0x2c]
0000000000174ffc	add	w8, w9, #0x1
0000000000175000	cmp	w9, #0x64
0000000000175004	str	w8, [sp, #0x2c]
0000000000175008	b.lo	0x174efc
000000000017500c	mov	w0, #0x10
0000000000175010	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000175014	mov	x20, x0
0000000000175018	adrp	x1, 1189 ; 0x61a000
000000000017501c	add	x1, x1, #0xe14 ; literal pool for: "A maximum of 100 structures or reactions is supported in RDF files"
0000000000175020	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000175024	adrp	x1, 1285 ; 0x67a000
0000000000175028	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
000000000017502c	adrp	x2, 1285 ; 0x67a000
0000000000175030	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000175034	mov	x0, x20
0000000000175038	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000017503c	brk	#0x1
0000000000175040	ldr	x8, [x23]
0000000000175044	ldur	x8, [x8, #-0x18]
0000000000175048	add	x0, x23, x8
000000000017504c	mov	w1, #0x0
0000000000175050	bl	0x5758cc ; symbol stub for: __ZNSt3__18ios_base5clearEj
0000000000175054	mov	x0, x23
0000000000175058	mov	x1, #0x0
000000000017505c	mov	w2, #0x0
0000000000175060	bl	0x5755cc ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE5seekgExNS_8ios_base7seekdirE
0000000000175064	ldrsb	w8, [sp, #0x57]
0000000000175068	ldr	x19, [sp, #0x20]
000000000017506c	tbz	w8, #0x1f, 0x175078
0000000000175070	ldr	x0, [sp, #0x40]
0000000000175074	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000175078	str	xzr, [sp, #0x98]
000000000017507c	add	x20, sp, #0x80
0000000000175080	add	x8, sp, #0x40
0000000000175084	add	x0, sp, #0x30
0000000000175088	add	x2, sp, #0x80
000000000017508c	mov	x1, x23
0000000000175090	bl	0x573a30 ; symbol stub for: __ZN15MDLRDFileReader4ReadERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEENS0_8functionIFbiEEE
0000000000175094	ldr	x0, [sp, #0x98]
0000000000175098	cmp	x0, x20
000000000017509c	b.eq	0x1750ac
00000000001750a0	cbz	x0, 0x1750c0
00000000001750a4	mov	w8, #0x5
00000000001750a8	b	0x1750b4
00000000001750ac	mov	w8, #0x4
00000000001750b0	add	x0, sp, #0x80
00000000001750b4	ldr	x9, [x0]
00000000001750b8	ldr	x8, [x9, x8, lsl #3]
00000000001750bc	blr	x8
00000000001750c0	add	x0, sp, #0x60
00000000001750c4	mov	x1, x19
00000000001750c8	bl	__ZNSt3__110__function12__value_funcIFbRKN12FileImporter18ImportCallbackArgsEEEC2B8ue170006ERKS7_
00000000001750cc	add	x20, sp, #0x60
00000000001750d0	add	x1, sp, #0x40
00000000001750d4	add	x4, sp, #0x60
00000000001750d8	ldp	x3, x0, [sp, #0x10]
00000000001750dc	ldr	x2, [sp, #0x8]
00000000001750e0	bl	__ZN12FileImporter13ImportRecordsERKNSt3__16vectorIN16FileReaderWriter22FileReaderWriterRecordENS0_9allocatorIS3_EEEER4PageRKNS_13ImportOptionsENS0_8functionIFbRKNS_18ImportCallbackArgsEEEE
00000000001750e4	ldr	x0, [sp, #0x78]
00000000001750e8	cmp	x0, x20
00000000001750ec	b.eq	0x1750fc
00000000001750f0	cbz	x0, 0x175110
00000000001750f4	mov	w8, #0x5
00000000001750f8	b	0x175104
00000000001750fc	mov	w8, #0x4
0000000000175100	add	x0, sp, #0x60
0000000000175104	ldr	x9, [x0]
0000000000175108	ldr	x8, [x9, x8, lsl #3]
000000000017510c	blr	x8
0000000000175110	add	x8, sp, #0x40
0000000000175114	str	x8, [sp, #0x58]
0000000000175118	add	x0, sp, #0x58
000000000017511c	bl	__ZNSt3__16vectorIN16FileReaderWriter22FileReaderWriterRecordENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
0000000000175120	add	x0, sp, #0x30
0000000000175124	bl	0x573b50 ; symbol stub for: __ZN16FileReaderWriterD2Ev
0000000000175128	ldur	x8, [x29, #-0x60]
000000000017512c	adrp	x9, 1285 ; 0x67a000
0000000000175130	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000175134	ldr	x9, [x9]
0000000000175138	cmp	x9, x8
000000000017513c	b.ne	0x175190
0000000000175140	ldp	x29, x30, [sp, #0x100]
0000000000175144	ldp	x20, x19, [sp, #0xf0]
0000000000175148	ldp	x22, x21, [sp, #0xe0]
000000000017514c	ldp	x24, x23, [sp, #0xd0]
0000000000175150	ldp	x26, x25, [sp, #0xc0]
0000000000175154	ldp	x28, x27, [sp, #0xb0]
0000000000175158	add	sp, sp, #0x110
000000000017515c	ret
0000000000175160	mov	w0, #0x10
0000000000175164	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000175168	mov	x20, x0
000000000017516c	adrp	x1, 1189 ; 0x61a000
0000000000175170	add	x1, x1, #0xddb ; literal pool for: "MDL RDFile support is not available"
0000000000175174	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000175178	adrp	x1, 1285 ; 0x67a000
000000000017517c	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
0000000000175180	adrp	x2, 1285 ; 0x67a000
0000000000175184	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000175188	mov	x0, x20
000000000017518c	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000175190	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
0000000000175194	mov	x19, x0
0000000000175198	mov	x0, x20
000000000017519c	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000001751a0	b	0x175254
00000000001751a4	mov	x19, x0
00000000001751a8	mov	x0, x20
00000000001751ac	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000001751b0	b	0x17526c
00000000001751b4	mov	x19, x0
00000000001751b8	ldr	x0, [sp, #0x78]
00000000001751bc	cmp	x0, x20
00000000001751c0	b.ne	0x1751d0
00000000001751c4	mov	w8, #0x4
00000000001751c8	add	x0, sp, #0x60
00000000001751cc	b	0x1751d8
00000000001751d0	cbz	x0, 0x1751ec
00000000001751d4	mov	w8, #0x5
00000000001751d8	ldr	x9, [x0]
00000000001751dc	ldr	x8, [x9, x8, lsl #3]
00000000001751e0	blr	x8
00000000001751e4	b	0x1751ec
00000000001751e8	mov	x19, x0
00000000001751ec	add	x8, sp, #0x40
00000000001751f0	str	x8, [sp, #0x58]
00000000001751f4	add	x0, sp, #0x58
00000000001751f8	bl	__ZNSt3__16vectorIN16FileReaderWriter22FileReaderWriterRecordENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
00000000001751fc	b	0x175264
0000000000175200	mov	x19, x0
0000000000175204	ldr	x0, [sp, #0x98]
0000000000175208	cmp	x0, x20
000000000017520c	b.ne	0x17521c
0000000000175210	mov	w8, #0x4
0000000000175214	add	x0, sp, #0x80
0000000000175218	b	0x175224
000000000017521c	cbz	x0, 0x175264
0000000000175220	mov	w8, #0x5
0000000000175224	ldr	x9, [x0]
; ... (truncated 19 instructions)
```

### `RDFileImporter::GetMimeTypes() const`

- **符号原名**：`__ZNK14RDFileImporter12GetMimeTypesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
0000000000174b08	sub	sp, sp, #0x30
0000000000174b0c	stp	x20, x19, [sp, #0x10]
0000000000174b10	stp	x29, x30, [sp, #0x20]
0000000000174b14	add	x29, sp, #0x20
0000000000174b18	mov	x19, x8
0000000000174b1c	mov	x0, sp
0000000000174b20	bl	0x573a3c ; symbol stub for: __ZN15MDLRDFileReaderC1Ev
0000000000174b24	mov	x0, sp
0000000000174b28	mov	x8, x19
0000000000174b2c	bl	__ZNK15MDLRDFileReader12GetMimeTypesEv
0000000000174b30	mov	x0, sp
0000000000174b34	bl	0x573b50 ; symbol stub for: __ZN16FileReaderWriterD2Ev
0000000000174b38	ldp	x29, x30, [sp, #0x20]
0000000000174b3c	ldp	x20, x19, [sp, #0x10]
0000000000174b40	add	sp, sp, #0x30
0000000000174b44	ret
0000000000174b48	mov	x19, x0
0000000000174b4c	mov	x0, sp
0000000000174b50	bl	0x573b50 ; symbol stub for: __ZN16FileReaderWriterD2Ev
0000000000174b54	mov	x0, x19
0000000000174b58	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `RDFileImporter::GetFileExtensions() const`

- **符号原名**：`__ZNK14RDFileImporter17GetFileExtensionsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
0000000000174ca4	sub	sp, sp, #0x30
0000000000174ca8	stp	x20, x19, [sp, #0x10]
0000000000174cac	stp	x29, x30, [sp, #0x20]
0000000000174cb0	add	x29, sp, #0x20
0000000000174cb4	mov	x19, x8
0000000000174cb8	mov	x0, sp
0000000000174cbc	bl	0x573a3c ; symbol stub for: __ZN15MDLRDFileReaderC1Ev
0000000000174cc0	mov	x0, sp
0000000000174cc4	mov	x8, x19
0000000000174cc8	bl	__ZNK15MDLRDFileReader17GetFileExtensionsEv
0000000000174ccc	mov	x0, sp
0000000000174cd0	bl	0x573b50 ; symbol stub for: __ZN16FileReaderWriterD2Ev
0000000000174cd4	ldp	x29, x30, [sp, #0x20]
0000000000174cd8	ldp	x20, x19, [sp, #0x10]
0000000000174cdc	add	sp, sp, #0x30
0000000000174ce0	ret
0000000000174ce4	mov	x19, x0
0000000000174ce8	mov	x0, sp
0000000000174cec	bl	0x573b50 ; symbol stub for: __ZN16FileReaderWriterD2Ev
0000000000174cf0	mov	x0, x19
0000000000174cf4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `RDFileImporter::~RDFileImporter()`

- **符号原名**：`__ZN14RDFileImporterD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000175278	stp	x29, x30, [sp, #-0x10]!
000000000017527c	mov	x29, sp
0000000000175280	bl	__ZN12FileImporterD2Ev
0000000000175284	ldp	x29, x30, [sp], #0x10
0000000000175288	b	0x5759a4 ; symbol stub for: __ZdlPv
```

