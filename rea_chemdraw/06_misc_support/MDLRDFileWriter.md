# 类反汇编规范：`MDLRDFileWriter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase/CoreChemistry`
- **方法总数**：17

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLRDFileWriter::GetFileExtensions() const` | 82 | Complex |
| `MDLRDFileWriter::~MDLRDFileWriter()` | 16 | Medium |
| `MDLRDFileWriter::MDLRDFileWriter()` | 8 | Medium |
| `MDLRDFileWriter::MDLRDFileWriter()` | 8 | Medium |
| `MDLRDFileWriter::GetDocumentName() const` | 2 | Trivial/Inline |
| `MDLRDFileWriter::SetDocumentName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |
| `MDLRDFileWriter::GetConnectionTableVersion() const` | 2 | Trivial/Inline |
| `MDLRDFileWriter::SetConnectionTableVersion(MDLConnTabVersion)` | 2 | Trivial/Inline |
| `MDLRDFileWriter::GetEnhancedStereochemistryMode() const` | 2 | Trivial/Inline |
| `MDLRDFileWriter::SetEnhancedStereochemistryMode(MDLWriteESCMode)` | 2 | Trivial/Inline |
| `MDLRDFileWriter::WriteMoleculeToStream(std::__1::shared_ptr<CDXObject>, std::__1::basic_ostream<char, std::__1::char_traits<char>>&)` | 84 | Complex |
| `MDLRDFileWriter::WriteReactionToStream(std::__1::shared_ptr<CDXObject>, std::__1::basic_ostream<char, std::__1::char_traits<char>>&)` | 85 | Complex |
| `MDLRDFileWriter::Write(std::__1::vector<FileReaderWriter::FileReaderWriterRecord, std::__1::allocator<FileReaderWriter::FileReaderWriterRecord>> const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, std::__1::function<bool (int)>)` | 400 | Complex |
| `MDLRDFileWriter::~MDLRDFileWriter()` | 15 | Medium |
| `MDLRDFileWriter::~MDLRDFileWriter()` | 16 | Medium |
| `MDLRDFileWriter::GetMimeTypes() const` | 59 | Complex |
| `MDLRDFileWriter::GetFileExtensions() const` | 82 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLRDFileWriter::Write(std::__1::vector<FileReaderWriter::FileReaderWriterRecord, std::__1::allocator<FileReaderWriter::FileReaderWriterRecord>> const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, std::__1::function<bool (int)>)`

- **符号原名**：`__ZN15MDLRDFileWriter5WriteERKNSt3__16vectorIN16FileReaderWriter22FileReaderWriterRecordENS0_9allocatorIS3_EEEERNS0_13basic_ostreamIcNS0_11char_traitsIcEEEENS0_8functionIFbiEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：400 行

```asm
0000000000460e54	sub	sp, sp, #0x1f0
0000000000460e58	stp	x28, x27, [sp, #0x190]
0000000000460e5c	stp	x26, x25, [sp, #0x1a0]
0000000000460e60	stp	x24, x23, [sp, #0x1b0]
0000000000460e64	stp	x22, x21, [sp, #0x1c0]
0000000000460e68	stp	x20, x19, [sp, #0x1d0]
0000000000460e6c	stp	x29, x30, [sp, #0x1e0]
0000000000460e70	add	x29, sp, #0x1e0
0000000000460e74	stp	x1, x3, [sp]
0000000000460e78	str	x0, [sp, #0x10]
0000000000460e7c	ldr	x8, [x2]
0000000000460e80	ldur	x8, [x8, #-0x18]
0000000000460e84	add	x8, x2, x8
0000000000460e88	ldr	w8, [x8, #0x20]
0000000000460e8c	cbnz	w8, 0x4613bc
0000000000460e90	mov	x20, x2
0000000000460e94	add	x0, sp, #0x80
0000000000460e98	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
0000000000460e9c	adrp	x1, 1226 ; 0x92a000
0000000000460ea0	add	x1, x1, #0x24c ; literal pool for: "$RDFILE 1"
0000000000460ea4	add	x0, sp, #0x80
0000000000460ea8	mov	w2, #0x9
0000000000460eac	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000460eb0	mov	x23, x0
0000000000460eb4	add	x19, sp, #0x68
0000000000460eb8	add	x8, sp, #0x68
0000000000460ebc	bl	__Z10GetTextEOLv
0000000000460ec0	ldrb	w8, [sp, #0x7f]
0000000000460ec4	sxtb	w9, w8
0000000000460ec8	ldp	x10, x11, [sp, #0x68]
0000000000460ecc	cmp	w9, #0x0
0000000000460ed0	csel	x1, x10, x19, lt
0000000000460ed4	csel	x2, x11, x8, lt
0000000000460ed8	mov	x0, x23
0000000000460edc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000460ee0	ldrsb	w8, [sp, #0x7f]
0000000000460ee4	tbz	w8, #0x1f, 0x460ef0
0000000000460ee8	ldr	x0, [sp, #0x68]
0000000000460eec	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000460ef0	mov	x0, #0x0
0000000000460ef4	bl	0x889c4c ; symbol stub for: _time
0000000000460ef8	str	x0, [sp, #0x60]
0000000000460efc	add	x0, sp, #0x60
0000000000460f00	bl	0x88961c ; symbol stub for: _localtime
0000000000460f04	mov	x23, x0
0000000000460f08	adrp	x1, 1226 ; 0x92a000
0000000000460f0c	add	x1, x1, #0x256 ; literal pool for: "$DATM    "
0000000000460f10	add	x0, sp, #0x80
0000000000460f14	mov	w2, #0x9
0000000000460f18	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000460f1c	ldr	w8, [x23, #0x10]
0000000000460f20	add	w1, w8, #0x1
0000000000460f24	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
0000000000460f28	adrp	x1, 1208 ; 0x918000
0000000000460f2c	add	x1, x1, #0x65e ; literal pool for: "/"
0000000000460f30	mov	w2, #0x1
0000000000460f34	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000460f38	ldr	w1, [x23, #0xc]
0000000000460f3c	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
0000000000460f40	adrp	x1, 1208 ; 0x918000
0000000000460f44	add	x1, x1, #0x65e ; literal pool for: "/"
0000000000460f48	mov	w2, #0x1
0000000000460f4c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000460f50	ldr	w8, [x23, #0x14]
0000000000460f54	add	w1, w8, #0x76c
0000000000460f58	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
0000000000460f5c	adrp	x1, 1205 ; 0x915000
0000000000460f60	add	x1, x1, #0x6c1 ; literal pool for: " "
0000000000460f64	mov	w2, #0x1
0000000000460f68	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000460f6c	ldr	w1, [x23, #0x8]
0000000000460f70	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
0000000000460f74	adrp	x1, 1208 ; 0x918000
0000000000460f78	add	x1, x1, #0x660 ; literal pool for: ":"
0000000000460f7c	mov	w2, #0x1
0000000000460f80	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000460f84	ldr	w1, [x23, #0x4]
0000000000460f88	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
0000000000460f8c	adrp	x1, 1208 ; 0x918000
0000000000460f90	add	x1, x1, #0x660 ; literal pool for: ":"
0000000000460f94	mov	w2, #0x1
0000000000460f98	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000460f9c	ldr	w1, [x23]
0000000000460fa0	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
0000000000460fa4	add	x19, sp, #0x68
0000000000460fa8	add	x8, sp, #0x68
0000000000460fac	bl	__Z10GetTextEOLv
0000000000460fb0	ldrb	w8, [sp, #0x7f]
0000000000460fb4	sxtb	w9, w8
0000000000460fb8	ldp	x10, x11, [sp, #0x68]
0000000000460fbc	cmp	w9, #0x0
0000000000460fc0	csel	x1, x10, x19, lt
0000000000460fc4	csel	x2, x11, x8, lt
0000000000460fc8	add	x0, sp, #0x80
0000000000460fcc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000460fd0	ldrsb	w8, [sp, #0x7f]
0000000000460fd4	tbz	w8, #0x1f, 0x460fe0
0000000000460fd8	ldr	x0, [sp, #0x68]
0000000000460fdc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000460fe0	add	x21, sp, #0x80
0000000000460fe4	add	x23, x21, #0x8
0000000000460fe8	add	x8, sp, #0x48
0000000000460fec	mov	x0, x23
0000000000460ff0	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
0000000000460ff4	adrp	x19, 1400 ; 0x9d8000
0000000000460ff8	add	x19, x19, #0x6c8
0000000000460ffc	ldr	x8, [x19]
0000000000461000	str	x8, [sp, #0x80]
0000000000461004	ldr	x9, [x19, #0x18]
0000000000461008	ldur	x8, [x8, #-0x18]
000000000046100c	str	x9, [x21, x8]
0000000000461010	adrp	x8, 1399 ; 0x9d8000
0000000000461014	add	x8, x8, #0x750
0000000000461018	add	x8, x8, #0x10
000000000046101c	str	x8, [sp, #0x88]
0000000000461020	ldrsb	w8, [sp, #0xdf]
0000000000461024	tbz	w8, #0x1f, 0x461030
0000000000461028	ldr	x0, [sp, #0xc8]
000000000046102c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000461030	mov	x0, x23
0000000000461034	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
0000000000461038	add	x1, x19, #0x8
000000000046103c	add	x19, sp, #0x80
0000000000461040	add	x0, sp, #0x80
0000000000461044	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
0000000000461048	add	x0, x19, #0x70
000000000046104c	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
0000000000461050	ldrb	w8, [sp, #0x5f]
0000000000461054	sxtb	w9, w8
0000000000461058	ldp	x10, x11, [sp, #0x48]
000000000046105c	cmp	w9, #0x0
0000000000461060	add	x9, sp, #0x48
0000000000461064	csel	x1, x10, x9, lt
0000000000461068	csel	x2, x11, x8, lt
000000000046106c	mov	x0, x20
0000000000461070	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000461074	ldrsb	w8, [sp, #0x5f]
0000000000461078	tbz	w8, #0x1f, 0x461084
000000000046107c	ldr	x0, [sp, #0x48]
0000000000461080	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000461084	ldr	x8, [sp]
0000000000461088	ldp	x28, x24, [x8]
000000000046108c	cmp	x28, x24
0000000000461090	b.eq	0x46139c
0000000000461094	mov	x25, #0x0
0000000000461098	add	x19, sp, #0x80
000000000046109c	adrp	x23, 1225 ; 0x92a000
00000000004610a0	add	x23, x23, #0x260 ; literal pool for: "$DTYPE "
00000000004610a4	adrp	x26, 1225 ; 0x92a000
00000000004610a8	add	x26, x26, #0x268 ; literal pool for: "$DATUM "
00000000004610ac	ldp	x0, x8, [x28]
00000000004610b0	stp	x0, x8, [sp, #0x38]
00000000004610b4	cbz	x8, 0x4610c4
00000000004610b8	add	x8, x8, #0x8
00000000004610bc	mov	w9, #0x1
00000000004610c0	ldadd	x9, x8, [x8]
00000000004610c4	cbz	x0, 0x461128
00000000004610c8	mov	w1, #0x8001
00000000004610cc	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000004610d0	stp	x0, x1, [sp, #0x80]
00000000004610d4	add	x0, sp, #0x80
00000000004610d8	bl	__ZNK15CDXObjectsRange4sizeEv
00000000004610dc	cmp	w0, #0x1
00000000004610e0	b.lt	0x461128
00000000004610e4	ldr	x8, [sp, #0x80]
00000000004610e8	ldr	x0, [x8, #0x28]
00000000004610ec	cbz	x0, 0x461108
00000000004610f0	adrp	x1, 1396 ; 0x9d5000
00000000004610f4	add	x1, x1, #0x3e0
00000000004610f8	adrp	x2, 1377 ; 0x9c2000
00000000004610fc	add	x2, x2, #0x218
0000000000461100	mov	x3, #0x0
0000000000461104	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000461108	mov	w1, #0x800d
000000000046110c	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
0000000000461110	stp	x0, x1, [sp, #0x68]
0000000000461114	add	x0, sp, #0x68
0000000000461118	bl	__ZNK15CDXObjectsRange4sizeEv
000000000046111c	cmp	w0, #0x0
0000000000461120	cset	w21, gt
0000000000461124	b	0x46112c
0000000000461128	mov	w21, #0x0
000000000046112c	ldr	x27, [sp, #0x40]
0000000000461130	cbz	x27, 0x461144
0000000000461134	add	x8, x27, #0x8
0000000000461138	mov	x9, #-0x1
000000000046113c	ldaddal	x9, x8, [x8]
0000000000461140	cbz	x8, 0x46117c
0000000000461144	cbz	w21, 0x461198
0000000000461148	ldp	x9, x8, [x28]
000000000046114c	stp	x9, x8, [sp, #0x28]
0000000000461150	cbz	x8, 0x461160
0000000000461154	add	x8, x8, #0x8
0000000000461158	mov	w9, #0x1
000000000046115c	ldadd	x9, x8, [x8]
0000000000461160	add	x1, sp, #0x28
0000000000461164	ldr	x0, [sp, #0x10]
0000000000461168	mov	x2, x20
000000000046116c	bl	__ZN15MDLRDFileWriter21WriteReactionToStreamENSt3__110shared_ptrI9CDXObjectEERNS0_13basic_ostreamIcNS0_11char_traitsIcEEEE
0000000000461170	ldr	x27, [sp, #0x30]
0000000000461174	cbnz	x27, 0x4611c8
0000000000461178	b	0x4611f0
000000000046117c	ldr	x8, [x27]
0000000000461180	ldr	x8, [x8, #0x10]
0000000000461184	mov	x0, x27
0000000000461188	blr	x8
000000000046118c	mov	x0, x27
0000000000461190	bl	0x889070 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
0000000000461194	cbnz	w21, 0x461148
0000000000461198	ldp	x9, x8, [x28]
000000000046119c	stp	x9, x8, [sp, #0x18]
00000000004611a0	cbz	x8, 0x4611b0
00000000004611a4	add	x8, x8, #0x8
00000000004611a8	mov	w9, #0x1
00000000004611ac	ldadd	x9, x8, [x8]
00000000004611b0	add	x1, sp, #0x18
00000000004611b4	ldr	x0, [sp, #0x10]
00000000004611b8	mov	x2, x20
00000000004611bc	bl	__ZN15MDLRDFileWriter21WriteMoleculeToStreamENSt3__110shared_ptrI9CDXObjectEERNS0_13basic_ostreamIcNS0_11char_traitsIcEEEE
00000000004611c0	ldr	x27, [sp, #0x20]
00000000004611c4	cbz	x27, 0x4611f0
00000000004611c8	add	x8, x27, #0x8
00000000004611cc	mov	x9, #-0x1
00000000004611d0	ldaddal	x9, x8, [x8]
00000000004611d4	cbnz	x8, 0x4611f0
00000000004611d8	ldr	x8, [x27]
00000000004611dc	ldr	x8, [x8, #0x10]
00000000004611e0	mov	x0, x27
00000000004611e4	blr	x8
00000000004611e8	mov	x0, x27
00000000004611ec	bl	0x889070 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
00000000004611f0	ldr	x21, [x28, #0x10]
00000000004611f4	add	x22, x28, #0x18
00000000004611f8	cmp	x21, x22
00000000004611fc	b.eq	0x461330
0000000000461200	ldrsb	w8, [x21, #0x37]
0000000000461204	tbnz	w8, #0x1f, 0x461214
0000000000461208	and	x8, x8, #0xff
000000000046120c	cbnz	x8, 0x46121c
0000000000461210	b	0x4612f8
0000000000461214	ldr	x8, [x21, #0x28]
0000000000461218	cbz	x8, 0x4612f8
000000000046121c	add	x27, x21, #0x20
0000000000461220	mov	x0, x20
0000000000461224	mov	x1, x23
0000000000461228	mov	w2, #0x7
000000000046122c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000461230	ldrb	w8, [x21, #0x37]
0000000000461234	sxtb	w9, w8
0000000000461238	ldp	x10, x11, [x21, #0x20]
; ... (truncated 150 instructions)
```

### `MDLRDFileWriter::WriteReactionToStream(std::__1::shared_ptr<CDXObject>, std::__1::basic_ostream<char, std::__1::char_traits<char>>&)`

- **符号原名**：`__ZN15MDLRDFileWriter21WriteReactionToStreamENSt3__110shared_ptrI9CDXObjectEERNS0_13basic_ostreamIcNS0_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：85 行

```asm
0000000000460d00	sub	sp, sp, #0x1a0
0000000000460d04	stp	x28, x27, [sp, #0x170]
0000000000460d08	stp	x20, x19, [sp, #0x180]
0000000000460d0c	stp	x29, x30, [sp, #0x190]
0000000000460d10	add	x29, sp, #0x190
0000000000460d14	mov	x19, x2
0000000000460d18	mov	x20, x0
0000000000460d1c	ldr	x1, [x1]
0000000000460d20	ldr	w2, [x0, #0x24]
0000000000460d24	add	x0, sp, #0x38
0000000000460d28	mov	w3, #0x0
0000000000460d2c	bl	__ZN10MDLRxnFileC1EPK9CDXObject15MDLWriteESCModeNS_19ArrowFragmentPolicyE
0000000000460d30	ldr	w1, [x20, #0x20]
0000000000460d34	add	x0, sp, #0x38
0000000000460d38	bl	__ZN10MDLRxnFile10SetVersionE17MDLConnTabVersion
0000000000460d3c	add	x1, x20, #0x8
0000000000460d40	add	x0, sp, #0x38
0000000000460d44	bl	__ZN10MDLRxnFile7SetNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000460d48	add	x8, sp, #0x20
0000000000460d4c	add	x0, sp, #0x38
0000000000460d50	mov	w1, #0x1
0000000000460d54	bl	__ZNK10MDLRxnFile3strEb
0000000000460d58	adrp	x1, 1205 ; 0x915000
0000000000460d5c	add	x1, x1, #0x2ec ; literal pool for: "$RFMT"
0000000000460d60	mov	x0, x19
0000000000460d64	mov	w2, #0x5
0000000000460d68	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000460d6c	mov	x19, x0
0000000000460d70	add	x20, sp, #0x8
0000000000460d74	add	x8, sp, #0x8
0000000000460d78	bl	__Z10GetTextEOLv
0000000000460d7c	ldrb	w8, [sp, #0x1f]
0000000000460d80	sxtb	w9, w8
0000000000460d84	ldp	x10, x11, [sp, #0x8]
0000000000460d88	cmp	w9, #0x0
0000000000460d8c	csel	x1, x10, x20, lt
0000000000460d90	csel	x2, x11, x8, lt
0000000000460d94	mov	x0, x19
0000000000460d98	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000460d9c	ldrb	w8, [sp, #0x37]
0000000000460da0	sxtb	w9, w8
0000000000460da4	ldp	x10, x11, [sp, #0x20]
0000000000460da8	cmp	w9, #0x0
0000000000460dac	add	x9, sp, #0x20
0000000000460db0	csel	x1, x10, x9, lt
0000000000460db4	csel	x2, x11, x8, lt
0000000000460db8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000460dbc	ldrsb	w8, [sp, #0x1f]
0000000000460dc0	tbz	w8, #0x1f, 0x460dcc
0000000000460dc4	ldr	x0, [sp, #0x8]
0000000000460dc8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000460dcc	ldrsb	w8, [sp, #0x37]
0000000000460dd0	tbz	w8, #0x1f, 0x460ddc
0000000000460dd4	ldr	x0, [sp, #0x20]
0000000000460dd8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000460ddc	add	x0, sp, #0x38
0000000000460de0	bl	__ZN10MDLRxnFileD2Ev
0000000000460de4	ldp	x29, x30, [sp, #0x190]
0000000000460de8	ldp	x20, x19, [sp, #0x180]
0000000000460dec	ldp	x28, x27, [sp, #0x170]
0000000000460df0	add	sp, sp, #0x1a0
0000000000460df4	ret
0000000000460df8	b	0x460dfc
0000000000460dfc	mov	x19, x0
0000000000460e00	b	0x460e24
0000000000460e04	b	0x460e38
0000000000460e08	mov	x19, x0
0000000000460e0c	b	0x460e44
0000000000460e10	mov	x19, x0
0000000000460e14	ldrsb	w8, [sp, #0x1f]
0000000000460e18	tbz	w8, #0x1f, 0x460e24
0000000000460e1c	ldr	x0, [sp, #0x8]
0000000000460e20	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000460e24	ldrsb	w8, [sp, #0x37]
0000000000460e28	tbz	w8, #0x1f, 0x460e3c
0000000000460e2c	ldr	x0, [sp, #0x20]
0000000000460e30	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000460e34	b	0x460e3c
0000000000460e38	mov	x19, x0
0000000000460e3c	add	x0, sp, #0x38
0000000000460e40	bl	__ZN10MDLRxnFileD2Ev
0000000000460e44	mov	x0, x19
0000000000460e48	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
0000000000460e4c	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
0000000000460e50	b	0x460de4
```

### `MDLRDFileWriter::WriteMoleculeToStream(std::__1::shared_ptr<CDXObject>, std::__1::basic_ostream<char, std::__1::char_traits<char>>&)`

- **符号原名**：`__ZN15MDLRDFileWriter21WriteMoleculeToStreamENSt3__110shared_ptrI9CDXObjectEERNS0_13basic_ostreamIcNS0_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：84 行

```asm
0000000000460bb0	stp	x28, x27, [sp, #-0x30]!
0000000000460bb4	stp	x20, x19, [sp, #0x10]
0000000000460bb8	stp	x29, x30, [sp, #0x20]
0000000000460bbc	add	x29, sp, #0x20
0000000000460bc0	sub	sp, sp, #0x2f0
0000000000460bc4	mov	x19, x2
0000000000460bc8	mov	x20, x0
0000000000460bcc	ldr	x1, [x1]
0000000000460bd0	ldr	w2, [x0, #0x24]
0000000000460bd4	add	x0, sp, #0x30
0000000000460bd8	bl	__ZN10MDLMolFileC1EPK9CDXObject15MDLWriteESCMode
0000000000460bdc	ldr	w1, [x20, #0x20]
0000000000460be0	add	x0, sp, #0x30
0000000000460be4	bl	__ZN10MDLMolFile10SetVersionE17MDLConnTabVersion
0000000000460be8	add	x1, x20, #0x8
0000000000460bec	add	x0, sp, #0x30
0000000000460bf0	bl	__ZN10MDLMolFile7SetNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000460bf4	add	x8, sp, #0x18
0000000000460bf8	add	x0, sp, #0x30
0000000000460bfc	mov	w1, #0x7f
0000000000460c00	bl	__ZNK10MDLMolFile3strEi
0000000000460c04	adrp	x1, 1205 ; 0x915000
0000000000460c08	add	x1, x1, #0x2e6 ; literal pool for: "$MFMT"
0000000000460c0c	mov	x0, x19
0000000000460c10	mov	w2, #0x5
0000000000460c14	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000460c18	mov	x19, x0
0000000000460c1c	mov	x20, sp
0000000000460c20	mov	x8, sp
0000000000460c24	bl	__Z10GetTextEOLv
0000000000460c28	ldrb	w8, [sp, #0x17]
0000000000460c2c	sxtb	w9, w8
0000000000460c30	ldp	x10, x11, [sp]
0000000000460c34	cmp	w9, #0x0
0000000000460c38	csel	x1, x10, x20, lt
0000000000460c3c	csel	x2, x11, x8, lt
0000000000460c40	mov	x0, x19
0000000000460c44	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000460c48	ldrb	w8, [sp, #0x2f]
0000000000460c4c	sxtb	w9, w8
0000000000460c50	ldp	x10, x11, [sp, #0x18]
0000000000460c54	cmp	w9, #0x0
0000000000460c58	add	x9, sp, #0x18
0000000000460c5c	csel	x1, x10, x9, lt
0000000000460c60	csel	x2, x11, x8, lt
0000000000460c64	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000460c68	ldrsb	w8, [sp, #0x17]
0000000000460c6c	tbz	w8, #0x1f, 0x460c78
0000000000460c70	ldr	x0, [sp]
0000000000460c74	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000460c78	ldrsb	w8, [sp, #0x2f]
0000000000460c7c	tbz	w8, #0x1f, 0x460c88
0000000000460c80	ldr	x0, [sp, #0x18]
0000000000460c84	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000460c88	add	x0, sp, #0x30
0000000000460c8c	bl	__ZN10MDLMolFileD1Ev
0000000000460c90	add	sp, sp, #0x2f0
0000000000460c94	ldp	x29, x30, [sp, #0x20]
0000000000460c98	ldp	x20, x19, [sp, #0x10]
0000000000460c9c	ldp	x28, x27, [sp], #0x30
0000000000460ca0	ret
0000000000460ca4	b	0x460ca8
0000000000460ca8	mov	x19, x0
0000000000460cac	b	0x460cd0
0000000000460cb0	b	0x460ce4
0000000000460cb4	mov	x19, x0
0000000000460cb8	b	0x460cf0
0000000000460cbc	mov	x19, x0
0000000000460cc0	ldrsb	w8, [sp, #0x17]
0000000000460cc4	tbz	w8, #0x1f, 0x460cd0
0000000000460cc8	ldr	x0, [sp]
0000000000460ccc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000460cd0	ldrsb	w8, [sp, #0x2f]
0000000000460cd4	tbz	w8, #0x1f, 0x460ce8
0000000000460cd8	ldr	x0, [sp, #0x18]
0000000000460cdc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000460ce0	b	0x460ce8
0000000000460ce4	mov	x19, x0
0000000000460ce8	add	x0, sp, #0x30
0000000000460cec	bl	__ZN10MDLMolFileD1Ev
0000000000460cf0	mov	x0, x19
0000000000460cf4	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
0000000000460cf8	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
0000000000460cfc	b	0x460c90
```

### `MDLRDFileWriter::GetFileExtensions() const`

- **符号原名**：`__ZNK15MDLRDFileWriter17GetFileExtensionsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：82 行

```asm
00000000004a1334	sub	sp, sp, #0x80
00000000004a1338	stp	x22, x21, [sp, #0x50]
00000000004a133c	stp	x20, x19, [sp, #0x60]
00000000004a1340	stp	x29, x30, [sp, #0x70]
00000000004a1344	add	x29, sp, #0x70
00000000004a1348	mov	x19, x8
00000000004a134c	adrp	x8, 473 ; 0x67a000
00000000004a1350	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000004a1354	ldr	x8, [x8]
00000000004a1358	stur	x8, [x29, #-0x28]
00000000004a135c	adrp	x1, 377 ; 0x61a000
00000000004a1360	add	x1, x1, #0xdff ; literal pool for: ".rd"
00000000004a1364	add	x20, sp, #0x18
00000000004a1368	add	x0, sp, #0x18
00000000004a136c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004a1370	add	x0, x20, #0x18
00000000004a1374	adrp	x1, 377 ; 0x61a000
00000000004a1378	add	x1, x1, #0xe03 ; literal pool for: ".rdf"
00000000004a137c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004a1380	stp	xzr, xzr, [x19]
00000000004a1384	str	xzr, [x19, #0x10]
00000000004a1388	str	x19, [sp, #0x8]
00000000004a138c	strb	wzr, [sp, #0x10]
00000000004a1390	mov	w0, #0x30
00000000004a1394	bl	0x5759bc ; symbol stub for: __Znwm
00000000004a1398	mov	x20, x0
00000000004a139c	stp	x0, x0, [x19]
00000000004a13a0	add	x8, x0, #0x30
00000000004a13a4	mov	x0, x19
00000000004a13a8	str	x8, [x0, #0x10]!
00000000004a13ac	add	x21, sp, #0x18
00000000004a13b0	add	x2, x21, #0x30
00000000004a13b4	add	x1, sp, #0x18
00000000004a13b8	mov	x3, x20
00000000004a13bc	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
00000000004a13c0	mov	x20, #0x0
00000000004a13c4	str	x0, [x19, #0x8]
00000000004a13c8	add	x8, x21, x20
00000000004a13cc	ldrsb	w9, [x8, #0x2f]
00000000004a13d0	tbz	w9, #0x1f, 0x4a13dc
00000000004a13d4	ldr	x0, [x8, #0x18]
00000000004a13d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004a13dc	sub	x20, x20, #0x18
00000000004a13e0	cmn	x20, #0x30
00000000004a13e4	b.ne	0x4a13c8
00000000004a13e8	ldur	x8, [x29, #-0x28]
00000000004a13ec	adrp	x9, 473 ; 0x67a000
00000000004a13f0	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000004a13f4	ldr	x9, [x9]
00000000004a13f8	cmp	x9, x8
00000000004a13fc	b.ne	0x4a1414
00000000004a1400	ldp	x29, x30, [sp, #0x70]
00000000004a1404	ldp	x20, x19, [sp, #0x60]
00000000004a1408	ldp	x22, x21, [sp, #0x50]
00000000004a140c	add	sp, sp, #0x80
00000000004a1410	ret
00000000004a1414	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000004a1418	mov	x8, x20
00000000004a141c	mov	x20, x0
00000000004a1420	str	x8, [x19, #0x8]
00000000004a1424	b	0x4a142c
00000000004a1428	mov	x20, x0
00000000004a142c	add	x0, sp, #0x8
00000000004a1430	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000004a1434	mov	x19, #0x0
00000000004a1438	add	x21, sp, #0x18
00000000004a143c	add	x8, x21, x19
00000000004a1440	ldrsb	w9, [x8, #0x2f]
00000000004a1444	tbz	w9, #0x1f, 0x4a1450
00000000004a1448	ldr	x0, [x8, #0x18]
00000000004a144c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004a1450	sub	x19, x19, #0x18
00000000004a1454	cmn	x19, #0x30
00000000004a1458	b.ne	0x4a143c
00000000004a145c	b	0x4a1474
00000000004a1460	mov	x20, x0
00000000004a1464	ldrsb	w8, [sp, #0x2f]
00000000004a1468	tbz	w8, #0x1f, 0x4a1474
00000000004a146c	ldr	x0, [sp, #0x18]
00000000004a1470	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004a1474	mov	x0, x20
00000000004a1478	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MDLRDFileWriter::GetFileExtensions() const`

- **符号原名**：`__ZNK15MDLRDFileWriter17GetFileExtensionsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：82 行

```asm
00000000004615fc	sub	sp, sp, #0x80
0000000000461600	stp	x22, x21, [sp, #0x50]
0000000000461604	stp	x20, x19, [sp, #0x60]
0000000000461608	stp	x29, x30, [sp, #0x70]
000000000046160c	add	x29, sp, #0x70
0000000000461610	mov	x19, x8
0000000000461614	adrp	x8, 1347 ; 0x9a4000
0000000000461618	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000046161c	ldr	x8, [x8]
0000000000461620	stur	x8, [x29, #-0x28]
0000000000461624	adrp	x1, 1204 ; 0x915000
0000000000461628	add	x1, x1, #0x341 ; literal pool for: ".rd"
000000000046162c	add	x20, sp, #0x18
0000000000461630	add	x0, sp, #0x18
0000000000461634	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000461638	add	x0, x20, #0x18
000000000046163c	adrp	x1, 1204 ; 0x915000
0000000000461640	add	x1, x1, #0x345 ; literal pool for: ".rdf"
0000000000461644	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000461648	stp	xzr, xzr, [x19]
000000000046164c	str	xzr, [x19, #0x10]
0000000000461650	str	x19, [sp, #0x8]
0000000000461654	strb	wzr, [sp, #0x10]
0000000000461658	mov	w0, #0x30
000000000046165c	bl	0x889298 ; symbol stub for: __Znwm
0000000000461660	mov	x20, x0
0000000000461664	stp	x0, x0, [x19]
0000000000461668	add	x8, x0, #0x30
000000000046166c	mov	x0, x19
0000000000461670	str	x8, [x0, #0x10]!
0000000000461674	add	x21, sp, #0x18
0000000000461678	add	x2, x21, #0x30
000000000046167c	add	x1, sp, #0x18
0000000000461680	mov	x3, x20
0000000000461684	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
0000000000461688	mov	x20, #0x0
000000000046168c	str	x0, [x19, #0x8]
0000000000461690	add	x8, x21, x20
0000000000461694	ldrsb	w9, [x8, #0x2f]
0000000000461698	tbz	w9, #0x1f, 0x4616a4
000000000046169c	ldr	x0, [x8, #0x18]
00000000004616a0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004616a4	sub	x20, x20, #0x18
00000000004616a8	cmn	x20, #0x30
00000000004616ac	b.ne	0x461690
00000000004616b0	ldur	x8, [x29, #-0x28]
00000000004616b4	adrp	x9, 1347 ; 0x9a4000
00000000004616b8	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000004616bc	ldr	x9, [x9]
00000000004616c0	cmp	x9, x8
00000000004616c4	b.ne	0x4616dc
00000000004616c8	ldp	x29, x30, [sp, #0x70]
00000000004616cc	ldp	x20, x19, [sp, #0x60]
00000000004616d0	ldp	x22, x21, [sp, #0x50]
00000000004616d4	add	sp, sp, #0x80
00000000004616d8	ret
00000000004616dc	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000004616e0	mov	x8, x20
00000000004616e4	mov	x20, x0
00000000004616e8	str	x8, [x19, #0x8]
00000000004616ec	b	0x4616f4
00000000004616f0	mov	x20, x0
00000000004616f4	add	x0, sp, #0x8
00000000004616f8	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000004616fc	mov	x19, #0x0
0000000000461700	add	x21, sp, #0x18
0000000000461704	add	x8, x21, x19
0000000000461708	ldrsb	w9, [x8, #0x2f]
000000000046170c	tbz	w9, #0x1f, 0x461718
0000000000461710	ldr	x0, [x8, #0x18]
0000000000461714	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000461718	sub	x19, x19, #0x18
000000000046171c	cmn	x19, #0x30
0000000000461720	b.ne	0x461704
0000000000461724	b	0x46173c
0000000000461728	mov	x20, x0
000000000046172c	ldrsb	w8, [sp, #0x2f]
0000000000461730	tbz	w8, #0x1f, 0x46173c
0000000000461734	ldr	x0, [sp, #0x18]
0000000000461738	bl	0x889280 ; symbol stub for: __ZdlPv
000000000046173c	mov	x0, x20
0000000000461740	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLRDFileWriter::GetMimeTypes() const`

- **符号原名**：`__ZNK15MDLRDFileWriter12GetMimeTypesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：59 行

```asm
0000000000461510	sub	sp, sp, #0x60
0000000000461514	stp	x22, x21, [sp, #0x30]
0000000000461518	stp	x20, x19, [sp, #0x40]
000000000046151c	stp	x29, x30, [sp, #0x50]
0000000000461520	add	x29, sp, #0x50
0000000000461524	mov	x19, x8
0000000000461528	adrp	x8, 1347 ; 0x9a4000
000000000046152c	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000461530	ldr	x8, [x8]
0000000000461534	str	x8, [sp, #0x28]
0000000000461538	adrp	x1, 1204 ; 0x915000
000000000046153c	add	x1, x1, #0x30e ; literal pool for: "chemical/x-mdl-rdf"
0000000000461540	add	x21, sp, #0x10
0000000000461544	add	x0, sp, #0x10
0000000000461548	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000046154c	stp	xzr, xzr, [x19]
0000000000461550	str	xzr, [x19, #0x10]
0000000000461554	str	x19, [sp]
0000000000461558	strb	wzr, [sp, #0x8]
000000000046155c	mov	w0, #0x18
0000000000461560	bl	0x889298 ; symbol stub for: __Znwm
0000000000461564	mov	x20, x0
0000000000461568	stp	x0, x0, [x19]
000000000046156c	add	x8, x0, #0x18
0000000000461570	mov	x0, x19
0000000000461574	str	x8, [x0, #0x10]!
0000000000461578	add	x2, x21, #0x18
000000000046157c	add	x1, sp, #0x10
0000000000461580	mov	x3, x20
0000000000461584	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
0000000000461588	str	x0, [x19, #0x8]
000000000046158c	ldrsb	w8, [sp, #0x27]
0000000000461590	tbz	w8, #0x1f, 0x46159c
0000000000461594	ldr	x0, [sp, #0x10]
0000000000461598	bl	0x889280 ; symbol stub for: __ZdlPv
000000000046159c	ldr	x8, [sp, #0x28]
00000000004615a0	adrp	x9, 1347 ; 0x9a4000
00000000004615a4	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000004615a8	ldr	x9, [x9]
00000000004615ac	cmp	x9, x8
00000000004615b0	b.ne	0x4615c8
00000000004615b4	ldp	x29, x30, [sp, #0x50]
00000000004615b8	ldp	x20, x19, [sp, #0x40]
00000000004615bc	ldp	x22, x21, [sp, #0x30]
00000000004615c0	add	sp, sp, #0x60
00000000004615c4	ret
00000000004615c8	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000004615cc	mov	x21, x0
00000000004615d0	str	x20, [x19, #0x8]
00000000004615d4	b	0x4615dc
00000000004615d8	mov	x21, x0
00000000004615dc	mov	x0, sp
00000000004615e0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000004615e4	ldrsb	w8, [sp, #0x27]
00000000004615e8	tbz	w8, #0x1f, 0x4615f4
00000000004615ec	ldr	x0, [sp, #0x10]
00000000004615f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004615f4	mov	x0, x21
00000000004615f8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLRDFileWriter::~MDLRDFileWriter()`

- **符号原名**：`__ZN15MDLRDFileWriterD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000004a147c	stp	x20, x19, [sp, #-0x20]!
00000000004a1480	stp	x29, x30, [sp, #0x10]
00000000004a1484	add	x29, sp, #0x10
00000000004a1488	mov	x19, x0
00000000004a148c	adrp	x8, 473 ; 0x67a000
00000000004a1490	ldr	x8, [x8, #0xa28] ; literal pool symbol address: __ZTV15MDLRDFileWriter
00000000004a1494	add	x8, x8, #0x10
00000000004a1498	str	x8, [x0]
00000000004a149c	ldrsb	w8, [x0, #0x1f]
00000000004a14a0	tbz	w8, #0x1f, 0x4a14ac
00000000004a14a4	ldr	x0, [x19, #0x8]
00000000004a14a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004a14ac	mov	x0, x19
00000000004a14b0	ldp	x29, x30, [sp, #0x10]
00000000004a14b4	ldp	x20, x19, [sp], #0x20
00000000004a14b8	b	0x573b50 ; symbol stub for: __ZN16FileReaderWriterD2Ev
```

### `MDLRDFileWriter::~MDLRDFileWriter()`

- **符号原名**：`__ZN15MDLRDFileWriterD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000004614d0	stp	x20, x19, [sp, #-0x20]!
00000000004614d4	stp	x29, x30, [sp, #0x10]
00000000004614d8	add	x29, sp, #0x10
00000000004614dc	mov	x19, x0
00000000004614e0	adrp	x8, 1383 ; 0x9c8000
00000000004614e4	add	x8, x8, #0xf50
00000000004614e8	str	x8, [x0]
00000000004614ec	ldrsb	w8, [x0, #0x1f]
00000000004614f0	tbz	w8, #0x1f, 0x4614fc
00000000004614f4	ldr	x0, [x19, #0x8]
00000000004614f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004614fc	mov	x0, x19
0000000000461500	bl	__ZN16FileReaderWriterD2Ev
0000000000461504	ldp	x29, x30, [sp, #0x10]
0000000000461508	ldp	x20, x19, [sp], #0x20
000000000046150c	b	0x889280 ; symbol stub for: __ZdlPv
```

### `MDLRDFileWriter::~MDLRDFileWriter()`

- **符号原名**：`__ZN15MDLRDFileWriterD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
0000000000461494	stp	x20, x19, [sp, #-0x20]!
0000000000461498	stp	x29, x30, [sp, #0x10]
000000000046149c	add	x29, sp, #0x10
00000000004614a0	mov	x19, x0
00000000004614a4	adrp	x8, 1383 ; 0x9c8000
00000000004614a8	add	x8, x8, #0xf50
00000000004614ac	str	x8, [x0]
00000000004614b0	ldrsb	w8, [x0, #0x1f]
00000000004614b4	tbz	w8, #0x1f, 0x4614c0
00000000004614b8	ldr	x0, [x19, #0x8]
00000000004614bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004614c0	mov	x0, x19
00000000004614c4	ldp	x29, x30, [sp, #0x10]
00000000004614c8	ldp	x20, x19, [sp], #0x20
00000000004614cc	b	__ZN16FileReaderWriterD2Ev
```

### `MDLRDFileWriter::MDLRDFileWriter()`

- **符号原名**：`__ZN15MDLRDFileWriterC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
0000000000460b40	adrp	x8, 1384 ; 0x9c8000
0000000000460b44	add	x8, x8, #0xf50
0000000000460b48	stp	x8, xzr, [x0]
0000000000460b4c	stp	xzr, xzr, [x0, #0x10]
0000000000460b50	adrp	x8, 1285 ; 0x965000
0000000000460b54	ldr	d0, [x8, #0xfd8]
0000000000460b58	str	d0, [x0, #0x20]
0000000000460b5c	ret
```

### `MDLRDFileWriter::MDLRDFileWriter()`

- **符号原名**：`__ZN15MDLRDFileWriterC1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
0000000000460b60	adrp	x8, 1384 ; 0x9c8000
0000000000460b64	add	x8, x8, #0xf50
0000000000460b68	stp	x8, xzr, [x0]
0000000000460b6c	stp	xzr, xzr, [x0, #0x10]
0000000000460b70	adrp	x8, 1285 ; 0x965000
0000000000460b74	ldr	d0, [x8, #0xfd8]
0000000000460b78	str	d0, [x0, #0x20]
0000000000460b7c	ret
```

