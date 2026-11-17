# 类反汇编规范：`ClipboardMolecule`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：32

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ClipboardMolecule::SerializeSearchableMolecule_out(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, bool) const` | 86 | Complex |
| `ClipboardMolecule::GetVersion() const` | 33 | Complex |
| `ClipboardMolecule::GetMolStg(unsigned short, ClipboardMolecule::CreateIfMissing) const` | 103 | Complex |
| `ClipboardMolecule::MakeKeyFromMol(mstFileType, unsigned short) const` | 63 | Complex |
| `ClipboardMolecule::SerializeSearchableMolecule_in(std::__1::basic_istream<char, std::__1::char_traits<char>>&)` | 101 | Complex |
| `ClipboardMolecule::StoreScreeningKey(MolKey const&)` | 58 | Complex |
| `ClipboardMolecule::ClipboardMolecule(ccMoleculeOrReaction const*, bool)` | 62 | Complex |
| `ClipboardMolecule::InitializeFromMolecule(ccMoleculeOrReaction*, unsigned short)` | 7 | Medium |
| `ClipboardMolecule::ClipboardMolecule(ccMoleculeOrReaction const*, bool)` | 1 | Trivial/Inline |
| `ClipboardMolecule::ClipboardMolecule(ClipboardMolecule const&)` | 69 | Complex |
| `ClipboardMolecule::ClipboardMolecule(ClipboardMolecule const&)` | 1 | Trivial/Inline |
| `ClipboardMolecule::ClipboardMolecule(MolStg const*, ccMoleculeOrReaction const*, TransferOwnership)` | 81 | Complex |
| `ClipboardMolecule::ClipboardMolecule(MolStg const*, ccMoleculeOrReaction const*, TransferOwnership)` | 1 | Trivial/Inline |
| `ClipboardMolecule::~ClipboardMolecule()` | 49 | Complex |
| `ClipboardMolecule::RemoveAllData()` | 12 | Medium |
| `ClipboardMolecule::~ClipboardMolecule()` | 1 | Trivial/Inline |
| `ClipboardMolecule::GetMol(ClipboardMolecule::CreateIfMissing) const` | 59 | Complex |
| `ClipboardMolecule::GetLatestMolStg() const` | 17 | Medium |
| `ClipboardMolecule::FindMolStgVersionsPresent() const` | 40 | Complex |
| `ClipboardMolecule::FindKeyVersionsPresent(mstFileType) const` | 59 | Complex |
| `ClipboardMolecule::HasKey(mstFileType, unsigned short) const` | 43 | Complex |
| `ClipboardMolecule::TakeOwnership(ccMoleculeOrReaction*&, MolStg*&)` | 32 | Medium |
| `ClipboardMolecule::Serialize(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, unsigned short, bool) const` | 117 | Complex |
| `ClipboardMolecule::Serialize(std::__1::basic_istream<char, std::__1::char_traits<char>>&)` | 256 | Complex |
| `ClipboardMolecule::AddData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 28 | Medium |
| `ClipboardMolecule::GetMolFormula() const` | 68 | Complex |
| `ClipboardMolecule::GetMolWeight() const` | 7 | Medium |
| `ClipboardMolecule::GetKey(mstFileType, unsigned short) const` | 40 | Complex |
| `ClipboardMolecule::SimilarityTo_X(ClipboardMolecule const&, ClipboardMolecule const&, bool)` | 98 | Complex |
| `ClipboardMolecule::SimilarityTo(ClipboardMolecule const&, bool) const` | 100 | Complex |
| `ClipboardMolecule::FindData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 30 | Medium |
| `ClipboardMolecule::RemoveData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ClipboardMolecule::Serialize(std::__1::basic_istream<char, std::__1::char_traits<char>>&)`

- **符号原名**：`__ZN17ClipboardMolecule9SerializeERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：256 行

```asm
00000000003e7d20	sub	sp, sp, #0x170
00000000003e7d24	stp	x24, x23, [sp, #0x130]
00000000003e7d28	stp	x22, x21, [sp, #0x140]
00000000003e7d2c	stp	x20, x19, [sp, #0x150]
00000000003e7d30	stp	x29, x30, [sp, #0x160]
00000000003e7d34	add	x29, sp, #0x160
00000000003e7d38	mov	x20, x1
00000000003e7d3c	mov	x19, x0
00000000003e7d40	sub	x1, x29, #0x34
00000000003e7d44	mov	x0, x20
00000000003e7d48	bl	__ZNSt3__1rsB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_istreamIT_T0_EES7_RS4_
00000000003e7d4c	mov	x0, x20
00000000003e7d50	bl	0x888e48 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE5ungetEv
00000000003e7d54	sturh	wzr, [x29, #-0x36]
00000000003e7d58	ldurb	w8, [x29, #-0x34]
00000000003e7d5c	cmp	w8, #0x24
00000000003e7d60	b.ne	0x3e7dd8
00000000003e7d64	sub	x1, x29, #0x34
00000000003e7d68	mov	x0, x20
00000000003e7d6c	mov	w2, #0x4
00000000003e7d70	bl	0x888e18 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE4readEPcl
00000000003e7d74	ldur	w8, [x29, #-0x34]
00000000003e7d78	mov	w9, #0x4324
00000000003e7d7c	movk	w9, #0x5746, lsl #16
00000000003e7d80	cmp	w8, w9
00000000003e7d84	b.ne	0x3e7f8c
00000000003e7d88	sub	x1, x29, #0x3c
00000000003e7d8c	mov	x0, x20
00000000003e7d90	bl	__ZNSt3__1rsB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_istreamIT_T0_EES7_RS4_
00000000003e7d94	mov	x0, x20
00000000003e7d98	bl	0x888e48 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE5ungetEv
00000000003e7d9c	ldurb	w8, [x29, #-0x3c]
00000000003e7da0	cmp	w8, #0x5f
00000000003e7da4	b.ne	0x3e7db8
00000000003e7da8	sub	x1, x29, #0x3c
00000000003e7dac	mov	x0, x20
00000000003e7db0	mov	w2, #0x6
00000000003e7db4	bl	0x888e18 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE4readEPcl
00000000003e7db8	sub	x1, x29, #0x36
00000000003e7dbc	mov	x0, x20
00000000003e7dc0	mov	w2, #0x2
00000000003e7dc4	bl	0x888e18 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE4readEPcl
00000000003e7dc8	ldurh	w8, [x29, #-0x36]
00000000003e7dcc	sub	w8, w8, #0x1
00000000003e7dd0	cmp	w8, #0x3
00000000003e7dd4	b.hs	0x3e7fa8
00000000003e7dd8	ldr	x0, [x19, #0x30]
00000000003e7ddc	cbz	x0, 0x3e7dec
00000000003e7de0	ldr	x8, [x0]
00000000003e7de4	ldr	x8, [x8, #0x8]
00000000003e7de8	blr	x8
00000000003e7dec	str	xzr, [x19, #0x30]
00000000003e7df0	ldr	x0, [x19, #0x38]
00000000003e7df4	cbz	x0, 0x3e7e04
00000000003e7df8	ldr	x8, [x0]
00000000003e7dfc	ldr	x8, [x8, #0x8]
00000000003e7e00	blr	x8
00000000003e7e04	str	xzr, [x19, #0x38]
00000000003e7e08	mov	x0, x19
00000000003e7e0c	bl	__Z20csEraseMapOfPointersINSt3__13mapItP6MolStgNS0_4lessItEENS0_9allocatorINS0_4pairIKtS3_EEEEEEEvRT_
00000000003e7e10	mov	x0, x19
00000000003e7e14	mov	x1, x20
00000000003e7e18	bl	__ZN17ClipboardMolecule30SerializeSearchableMolecule_inERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000003e7e1c	ldr	x8, [x20]
00000000003e7e20	ldur	x8, [x8, #-0x18]
00000000003e7e24	add	x1, x20, x8
00000000003e7e28	mov	x0, sp
00000000003e7e2c	mov	w2, #0x1
00000000003e7e30	bl	__ZN23csBinaryStream_OnStreamC2ERNSt3__19basic_iosIcNS0_11char_traitsIcEEEEj
00000000003e7e34	add	x1, x19, #0x40
00000000003e7e38	mov	x0, sp
00000000003e7e3c	bl	__ZN14csBinaryStreamrsERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003e7e40	add	x1, x19, #0x58
00000000003e7e44	bl	__ZN14csBinaryStreamrsERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003e7e48	ldurh	w8, [x29, #-0x36]
00000000003e7e4c	cmp	w8, #0x3
00000000003e7e50	b.lo	0x3e7f24
00000000003e7e54	ldr	x8, [sp]
00000000003e7e58	ldr	x8, [x8, #0x30]
00000000003e7e5c	mov	x0, sp
00000000003e7e60	sub	x1, x29, #0x60
00000000003e7e64	mov	w2, #0x2
00000000003e7e68	blr	x8
00000000003e7e6c	ldurh	w21, [x29, #-0x60]
00000000003e7e70	cmp	w21, #0x1f4
00000000003e7e74	b.hi	0x3e8034
00000000003e7e78	cbz	w21, 0x3e7f24
00000000003e7e7c	mov	x8, sp
00000000003e7e80	add	x20, x8, #0x18
00000000003e7e84	mov	w22, #-0x10001
00000000003e7e88	sub	x23, x29, #0x78
00000000003e7e8c	stp	xzr, xzr, [x29, #-0x60]
00000000003e7e90	stur	xzr, [x29, #-0x50]
00000000003e7e94	mov	x0, sp
00000000003e7e98	sub	x1, x29, #0x60
00000000003e7e9c	bl	__ZN14csBinaryStreamrsERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003e7ea0	ldr	x8, [x0]
00000000003e7ea4	ldr	x8, [x8, #0x30]
00000000003e7ea8	sub	x1, x29, #0x90
00000000003e7eac	mov	w2, #0x4
00000000003e7eb0	blr	x8
00000000003e7eb4	ldur	w1, [x29, #-0x90]
00000000003e7eb8	add	w8, w1, w22
00000000003e7ebc	cmp	w8, w22
00000000003e7ec0	b.ls	0x3e7f70
00000000003e7ec4	sub	x0, x29, #0x78
00000000003e7ec8	mov	w2, #0x0
00000000003e7ecc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006Emc
00000000003e7ed0	ldursb	w8, [x29, #-0x61]
00000000003e7ed4	ldur	x9, [x29, #-0x78]
00000000003e7ed8	cmp	w8, #0x0
00000000003e7edc	csel	x1, x9, x23, lt
00000000003e7ee0	ldursw	x2, [x29, #-0x90]
00000000003e7ee4	mov	x0, x20
00000000003e7ee8	bl	0x888e18 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE4readEPcl
00000000003e7eec	sub	x1, x29, #0x60
00000000003e7ef0	sub	x2, x29, #0x78
00000000003e7ef4	mov	x0, x19
00000000003e7ef8	bl	__ZN17ClipboardMolecule7AddDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000003e7efc	ldursb	w8, [x29, #-0x61]
00000000003e7f00	tbz	w8, #0x1f, 0x3e7f0c
00000000003e7f04	ldur	x0, [x29, #-0x78]
00000000003e7f08	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e7f0c	ldursb	w8, [x29, #-0x49]
00000000003e7f10	tbz	w8, #0x1f, 0x3e7f1c
00000000003e7f14	ldur	x0, [x29, #-0x60]
00000000003e7f18	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e7f1c	subs	w21, w21, #0x1
00000000003e7f20	b.ne	0x3e7e8c
00000000003e7f24	adrp	x8, 1495 ; 0x9be000
00000000003e7f28	add	x8, x8, #0x770
00000000003e7f2c	add	x8, x8, #0x10
00000000003e7f30	str	x8, [sp]
00000000003e7f34	mov	x19, sp
00000000003e7f38	add	x0, x19, #0x18
00000000003e7f3c	bl	0x889010 ; symbol stub for: __ZNSt3__114basic_iostreamIcNS_11char_traitsIcEEED1Ev
00000000003e7f40	adrp	x8, 1494 ; 0x9bd000
00000000003e7f44	add	x8, x8, #0x9b8
00000000003e7f48	add	x8, x8, #0x10
00000000003e7f4c	str	x8, [sp]
00000000003e7f50	add	x0, x19, #0x8
00000000003e7f54	bl	__Z13DeleteAndNullINSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiNS0_4lessIS7_EENS5_INS0_4pairIKS7_iEEEEEEEvRPT_
00000000003e7f58	ldp	x29, x30, [sp, #0x160]
00000000003e7f5c	ldp	x20, x19, [sp, #0x150]
00000000003e7f60	ldp	x22, x21, [sp, #0x140]
00000000003e7f64	ldp	x24, x23, [sp, #0x130]
00000000003e7f68	add	sp, sp, #0x170
00000000003e7f6c	ret
00000000003e7f70	adrp	x1, 1345 ; 0x928000
00000000003e7f74	add	x1, x1, #0x917 ; literal pool for: "nLen"
00000000003e7f78	sub	x0, x29, #0x78
00000000003e7f7c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003e7f80	sub	x0, x29, #0x78
00000000003e7f84	bl	__ZL12BadMolFormatRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000003e7f88	b	0x3e804c
00000000003e7f8c	adrp	x1, 1345 ; 0x928000
00000000003e7f90	add	x1, x1, #0x8fd ; literal pool for: "no header"
00000000003e7f94	mov	x0, sp
00000000003e7f98	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003e7f9c	mov	x0, sp
00000000003e7fa0	bl	__ZL12BadMolFormatRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000003e7fa4	b	0x3e804c
00000000003e7fa8	adrp	x1, 1345 ; 0x928000
00000000003e7fac	add	x1, x1, #0x907 ; literal pool for: "version ["
00000000003e7fb0	sub	x0, x29, #0x78
00000000003e7fb4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003e7fb8	ldurh	w0, [x29, #-0x36]
00000000003e7fbc	sub	x19, x29, #0x90
00000000003e7fc0	sub	x8, x29, #0x90
00000000003e7fc4	mov	x1, #0x0
00000000003e7fc8	bl	__ZN2cs8NumToStrEiPKc
00000000003e7fcc	ldurb	w8, [x29, #-0x79]
00000000003e7fd0	sxtb	w9, w8
00000000003e7fd4	ldp	x10, x11, [x29, #-0x90]
00000000003e7fd8	cmp	w9, #0x0
00000000003e7fdc	csel	x1, x10, x19, lt
00000000003e7fe0	csel	x2, x11, x8, lt
00000000003e7fe4	sub	x0, x29, #0x78
00000000003e7fe8	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000003e7fec	ldr	q0, [x0]
00000000003e7ff0	ldr	x8, [x0, #0x10]
00000000003e7ff4	stur	x8, [x29, #-0x50]
00000000003e7ff8	stur	q0, [x29, #-0x60]
00000000003e7ffc	stp	xzr, xzr, [x0, #0x8]
00000000003e8000	str	xzr, [x0]
00000000003e8004	sub	x0, x29, #0x60
00000000003e8008	mov	w1, #0x5d
00000000003e800c	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000003e8010	ldur	q0, [x29, #-0x60]
00000000003e8014	str	q0, [sp]
00000000003e8018	ldur	x8, [x29, #-0x50]
00000000003e801c	str	x8, [sp, #0x10]
00000000003e8020	stp	xzr, xzr, [x29, #-0x58]
00000000003e8024	stur	xzr, [x29, #-0x60]
00000000003e8028	mov	x0, sp
00000000003e802c	bl	__ZL12BadMolFormatRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000003e8030	b	0x3e804c
00000000003e8034	adrp	x1, 1344 ; 0x928000
00000000003e8038	add	x1, x1, #0x911 ; literal pool for: "nTags"
00000000003e803c	sub	x0, x29, #0x60
00000000003e8040	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003e8044	sub	x0, x29, #0x60
00000000003e8048	bl	__ZL12BadMolFormatRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000003e804c	brk	#0x1
00000000003e8050	mov	x19, x0
00000000003e8054	ldrsb	w8, [sp, #0x17]
00000000003e8058	tbz	w8, #0x1f, 0x3e806c
00000000003e805c	ldr	x0, [sp]
00000000003e8060	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e8064	b	0x3e806c
00000000003e8068	mov	x19, x0
00000000003e806c	ldursb	w8, [x29, #-0x49]
00000000003e8070	tbz	w8, #0x1f, 0x3e8084
00000000003e8074	ldur	x0, [x29, #-0x60]
00000000003e8078	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e807c	b	0x3e8084
00000000003e8080	mov	x19, x0
00000000003e8084	ldursb	w8, [x29, #-0x79]
00000000003e8088	tbz	w8, #0x1f, 0x3e80a4
00000000003e808c	ldur	x0, [x29, #-0x90]
00000000003e8090	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e8094	b	0x3e80a4
00000000003e8098	b	0x3e80e4
00000000003e809c	b	0x3e80d0
00000000003e80a0	mov	x19, x0
00000000003e80a4	ldursb	w8, [x29, #-0x61]
00000000003e80a8	tbz	w8, #0x1f, 0x3e8118
00000000003e80ac	ldur	x0, [x29, #-0x78]
00000000003e80b0	b	0x3e80c8
00000000003e80b4	b	0x3e80d0
00000000003e80b8	mov	x19, x0
00000000003e80bc	ldrsb	w8, [sp, #0x17]
00000000003e80c0	tbz	w8, #0x1f, 0x3e8118
00000000003e80c4	ldr	x0, [sp]
00000000003e80c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e80cc	b	0x3e8118
00000000003e80d0	mov	x19, x0
00000000003e80d4	b	0x3e8110
00000000003e80d8	b	0x3e80ec
00000000003e80dc	b	0x3e80e4
00000000003e80e0	b	0x3e80e4
00000000003e80e4	mov	x19, x0
00000000003e80e8	b	0x3e8100
00000000003e80ec	mov	x19, x0
00000000003e80f0	ldursb	w8, [x29, #-0x61]
00000000003e80f4	tbz	w8, #0x1f, 0x3e8100
00000000003e80f8	ldur	x0, [x29, #-0x78]
00000000003e80fc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e8100	ldursb	w8, [x29, #-0x49]
00000000003e8104	tbz	w8, #0x1f, 0x3e8110
; ... (truncated 6 instructions)
```

### `ClipboardMolecule::Serialize(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, unsigned short, bool) const`

- **符号原名**：`__ZNK17ClipboardMolecule9SerializeERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEtb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：117 行

```asm
00000000003e7b4c	sub	sp, sp, #0x110
00000000003e7b50	stp	x28, x27, [sp, #0xd0]
00000000003e7b54	stp	x22, x21, [sp, #0xe0]
00000000003e7b58	stp	x20, x19, [sp, #0xf0]
00000000003e7b5c	stp	x29, x30, [sp, #0x100]
00000000003e7b60	add	x29, sp, #0x100
00000000003e7b64	mov	x20, x3
00000000003e7b68	mov	x21, x1
00000000003e7b6c	mov	x19, x0
00000000003e7b70	mov	w8, #0x3
00000000003e7b74	cmp	w2, #0x0
00000000003e7b78	csel	w8, w8, w2, eq
00000000003e7b7c	sturh	w8, [x29, #-0x36]
00000000003e7b80	adrp	x1, 1406 ; 0x965000
00000000003e7b84	add	x1, x1, #0xd08
00000000003e7b88	mov	x0, x21
00000000003e7b8c	mov	w2, #0x4
00000000003e7b90	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000003e7b94	sub	x1, x29, #0x36
00000000003e7b98	mov	x0, x21
00000000003e7b9c	mov	w2, #0x2
00000000003e7ba0	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000003e7ba4	mov	x0, x19
00000000003e7ba8	mov	x1, x21
00000000003e7bac	mov	x2, x20
00000000003e7bb0	bl	__ZNK17ClipboardMolecule31SerializeSearchableMolecule_outERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEb
00000000003e7bb4	ldr	x8, [x21]
00000000003e7bb8	ldur	x8, [x8, #-0x18]
00000000003e7bbc	add	x1, x21, x8
00000000003e7bc0	mov	x0, sp
00000000003e7bc4	mov	w2, #0x2
00000000003e7bc8	bl	__ZN23csBinaryStream_OnStreamC2ERNSt3__19basic_iosIcNS0_11char_traitsIcEEEEj
00000000003e7bcc	add	x1, x19, #0x40
00000000003e7bd0	mov	x0, sp
00000000003e7bd4	bl	__ZN14csBinaryStreamlsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003e7bd8	add	x1, x19, #0x58
00000000003e7bdc	bl	__ZN14csBinaryStreamlsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003e7be0	ldurh	w8, [x29, #-0x36]
00000000003e7be4	cmp	w8, #0x3
00000000003e7be8	b.lo	0x3e7cb8
00000000003e7bec	ldr	x8, [x19, #0x80]
00000000003e7bf0	stur	w8, [x29, #-0x34]
00000000003e7bf4	ldr	x8, [sp]
00000000003e7bf8	ldr	x8, [x8, #0x20]
00000000003e7bfc	mov	x0, sp
00000000003e7c00	sub	x1, x29, #0x34
00000000003e7c04	mov	w2, #0x4
00000000003e7c08	blr	x8
00000000003e7c0c	ldr	x22, [x19, #0x70]
00000000003e7c10	add	x21, x19, #0x78
00000000003e7c14	cmp	x22, x21
00000000003e7c18	b.eq	0x3e7cb8
00000000003e7c1c	mov	x8, sp
00000000003e7c20	add	x19, x8, #0x28
00000000003e7c24	ldrsb	w8, [x22, #0x4f]
00000000003e7c28	tbnz	w8, #0x1f, 0x3e7c34
00000000003e7c2c	and	x20, x8, #0xff
00000000003e7c30	b	0x3e7c38
00000000003e7c34	ldr	w20, [x22, #0x40]
00000000003e7c38	add	x1, x22, #0x20
00000000003e7c3c	mov	x0, sp
00000000003e7c40	bl	__ZN14csBinaryStreamlsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003e7c44	stur	w20, [x29, #-0x34]
00000000003e7c48	ldr	x8, [x0]
00000000003e7c4c	ldr	x8, [x8, #0x20]
00000000003e7c50	sub	x1, x29, #0x34
00000000003e7c54	mov	w2, #0x4
00000000003e7c58	blr	x8
00000000003e7c5c	cmp	w20, #0x1
00000000003e7c60	b.lt	0x3e7c80
00000000003e7c64	add	x1, x22, #0x38
00000000003e7c68	ldrsb	w8, [x22, #0x4f]
00000000003e7c6c	tbz	w8, #0x1f, 0x3e7c74
00000000003e7c70	ldr	x1, [x1]
00000000003e7c74	mov	x0, x19
00000000003e7c78	mov	x2, x20
00000000003e7c7c	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000003e7c80	ldr	x9, [x22, #0x8]
00000000003e7c84	cbz	x9, 0x3e7c98
00000000003e7c88	mov	x8, x9
00000000003e7c8c	ldr	x9, [x9]
00000000003e7c90	cbnz	x9, 0x3e7c88
00000000003e7c94	b	0x3e7cac
00000000003e7c98	ldr	x8, [x22, #0x10]
00000000003e7c9c	ldr	x9, [x8]
00000000003e7ca0	cmp	x9, x22
00000000003e7ca4	mov	x22, x8
00000000003e7ca8	b.ne	0x3e7c98
00000000003e7cac	mov	x22, x8
00000000003e7cb0	cmp	x8, x21
00000000003e7cb4	b.ne	0x3e7c24
00000000003e7cb8	adrp	x8, 1495 ; 0x9be000
00000000003e7cbc	add	x8, x8, #0x770
00000000003e7cc0	add	x8, x8, #0x10
00000000003e7cc4	str	x8, [sp]
00000000003e7cc8	mov	x19, sp
00000000003e7ccc	add	x0, x19, #0x18
00000000003e7cd0	bl	0x889010 ; symbol stub for: __ZNSt3__114basic_iostreamIcNS_11char_traitsIcEEED1Ev
00000000003e7cd4	adrp	x8, 1494 ; 0x9bd000
00000000003e7cd8	add	x8, x8, #0x9b8
00000000003e7cdc	add	x8, x8, #0x10
00000000003e7ce0	str	x8, [sp]
00000000003e7ce4	add	x0, x19, #0x8
00000000003e7ce8	bl	__Z13DeleteAndNullINSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiNS0_4lessIS7_EENS5_INS0_4pairIKS7_iEEEEEEEvRPT_
00000000003e7cec	ldp	x29, x30, [sp, #0x100]
00000000003e7cf0	ldp	x20, x19, [sp, #0xf0]
00000000003e7cf4	ldp	x22, x21, [sp, #0xe0]
00000000003e7cf8	ldp	x28, x27, [sp, #0xd0]
00000000003e7cfc	add	sp, sp, #0x110
00000000003e7d00	ret
00000000003e7d04	b	0x3e7d0c
00000000003e7d08	b	0x3e7d0c
00000000003e7d0c	mov	x19, x0
00000000003e7d10	mov	x0, sp
00000000003e7d14	bl	__ZN23csBinaryStream_OnStreamD1Ev
00000000003e7d18	mov	x0, x19
00000000003e7d1c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ClipboardMolecule::GetMolStg(unsigned short, ClipboardMolecule::CreateIfMissing) const`

- **符号原名**：`__ZNK17ClipboardMolecule9GetMolStgEtNS_15CreateIfMissingE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：103 行

```asm
00000000003e6970	sub	sp, sp, #0x70
00000000003e6974	stp	x22, x21, [sp, #0x40]
00000000003e6978	stp	x20, x19, [sp, #0x50]
00000000003e697c	stp	x29, x30, [sp, #0x60]
00000000003e6980	add	x29, sp, #0x60
00000000003e6984	mov	x20, x2
00000000003e6988	mov	x19, x0
00000000003e698c	sturh	w1, [x29, #-0x22]
00000000003e6990	mov	w8, #0x63
00000000003e6994	strh	w8, [sp, #0x20]
00000000003e6998	sub	x0, x29, #0x22
00000000003e699c	add	x1, sp, #0x20
00000000003e69a0	mov	w2, #0x20
00000000003e69a4	bl	__Z25ccMstDefaultTheMstVersionRtS_PP5ccErr
00000000003e69a8	mov	x9, x19
00000000003e69ac	ldr	x11, [x9, #0x8]!
00000000003e69b0	cbz	x11, 0x3e69ec
00000000003e69b4	ldurh	w10, [x29, #-0x22]
00000000003e69b8	mov	x8, x9
00000000003e69bc	ldrh	w12, [x11, #0x20]
00000000003e69c0	add	x13, x11, #0x8
00000000003e69c4	cmp	w12, w10
00000000003e69c8	csel	x12, x13, x11, lo
00000000003e69cc	csel	x8, x8, x11, lo
00000000003e69d0	ldr	x11, [x12]
00000000003e69d4	cbnz	x11, 0x3e69bc
00000000003e69d8	cmp	x8, x9
00000000003e69dc	b.eq	0x3e69ec
00000000003e69e0	ldrh	w9, [x8, #0x20]
00000000003e69e4	cmp	w10, w9
00000000003e69e8	b.hs	0x3e6a5c
00000000003e69ec	cbz	w20, 0x3e6aa8
00000000003e69f0	ldr	x21, [x19, #0x30]
00000000003e69f4	cbz	x21, 0x3e6a64
00000000003e69f8	add	x8, sp, #0x20
00000000003e69fc	add	x8, x8, #0x8
00000000003e6a00	stp	xzr, xzr, [sp, #0x28]
00000000003e6a04	stp	xzr, x8, [sp, #0x18]
00000000003e6a08	add	x8, sp, #0x8
00000000003e6a0c	add	x8, x8, #0x8
00000000003e6a10	stp	x8, xzr, [sp, #0x8]
00000000003e6a14	mov	w0, #0x828
00000000003e6a18	bl	0x889298 ; symbol stub for: __Znwm
00000000003e6a1c	mov	x20, x0
00000000003e6a20	ldurh	w4, [x29, #-0x22]
00000000003e6a24	add	x2, sp, #0x20
00000000003e6a28	add	x3, sp, #0x8
00000000003e6a2c	mov	x1, x21
00000000003e6a30	mov	w5, #0x63
00000000003e6a34	mov	w6, #0x4
00000000003e6a38	mov	w7, #0x0
00000000003e6a3c	bl	__ZN6MolStgC1EPK20ccMoleculeOrReactionRNSt3__13mapIPK10ccMoleculeNS3_6vectorIiNS3_9allocatorIiEEEENS3_4lessIS7_EENS9_INS3_4pairIKS7_SB_EEEEEESJ_ttij
00000000003e6a40	ldr	x1, [sp, #0x10]
00000000003e6a44	add	x0, sp, #0x8
00000000003e6a48	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
00000000003e6a4c	ldr	x1, [sp, #0x28]
00000000003e6a50	add	x0, sp, #0x20
00000000003e6a54	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
00000000003e6a58	b	0x3e6a7c
00000000003e6a5c	ldr	x20, [x8, #0x28]
00000000003e6a60	b	0x3e6aac
00000000003e6a64	cmp	w20, #0x2
00000000003e6a68	b.ne	0x3e6aa8
00000000003e6a6c	mov	w0, #0x828
00000000003e6a70	bl	0x889298 ; symbol stub for: __Znwm
00000000003e6a74	mov	x20, x0
00000000003e6a78	bl	__ZN6MolStgC1Ev
00000000003e6a7c	sub	x8, x29, #0x22
00000000003e6a80	str	x8, [sp, #0x20]
00000000003e6a84	adrp	x2, 1470 ; 0x9a4000
00000000003e6a88	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003e6a8c	sub	x1, x29, #0x22
00000000003e6a90	add	x3, sp, #0x20
00000000003e6a94	add	x4, sp, #0x8
00000000003e6a98	mov	x0, x19
00000000003e6a9c	bl	__ZNSt3__16__treeINS_12__value_typeItP6MolStgEENS_19__map_value_compareItS4_NS_4lessItEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsItJRKNS_21piecewise_construct_tENS_5tupleIJRKtEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000003e6aa0	str	x20, [x0, #0x28]
00000000003e6aa4	b	0x3e6aac
00000000003e6aa8	mov	x20, #0x0
00000000003e6aac	mov	x0, x20
00000000003e6ab0	ldp	x29, x30, [sp, #0x60]
00000000003e6ab4	ldp	x20, x19, [sp, #0x50]
00000000003e6ab8	ldp	x22, x21, [sp, #0x40]
00000000003e6abc	add	sp, sp, #0x70
00000000003e6ac0	ret
00000000003e6ac4	mov	x19, x0
00000000003e6ac8	mov	x0, x20
00000000003e6acc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e6ad0	b	0x3e6b04
00000000003e6ad4	mov	x19, x0
00000000003e6ad8	mov	x0, x20
00000000003e6adc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e6ae0	ldr	x1, [sp, #0x10]
00000000003e6ae4	b	0x3e6af0
00000000003e6ae8	mov	x19, x0
00000000003e6aec	mov	x1, #0x0
00000000003e6af0	add	x0, sp, #0x8
00000000003e6af4	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
00000000003e6af8	ldr	x1, [sp, #0x28]
00000000003e6afc	add	x0, sp, #0x20
00000000003e6b00	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
00000000003e6b04	mov	x0, x19
00000000003e6b08	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ClipboardMolecule::SerializeSearchableMolecule_in(std::__1::basic_istream<char, std::__1::char_traits<char>>&)`

- **符号原名**：`__ZN17ClipboardMolecule30SerializeSearchableMolecule_inERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：101 行

```asm
00000000003e6c08	sub	sp, sp, #0xf0
00000000003e6c0c	stp	x22, x21, [sp, #0xc0]
00000000003e6c10	stp	x20, x19, [sp, #0xd0]
00000000003e6c14	stp	x29, x30, [sp, #0xe0]
00000000003e6c18	add	x29, sp, #0xe0
00000000003e6c1c	mov	x20, x1
00000000003e6c20	mov	x19, x0
00000000003e6c24	adrp	x8, 1470 ; 0x9a4000
00000000003e6c28	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003e6c2c	ldr	x8, [x8]
00000000003e6c30	stur	x8, [x29, #-0x28]
00000000003e6c34	add	x21, sp, #0x6
00000000003e6c38	add	x1, sp, #0x6
00000000003e6c3c	mov	x0, x20
00000000003e6c40	bl	__ZNSt3__1rsB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_istreamIT_T0_EES7_RS4_
00000000003e6c44	add	x1, x21, #0x1
00000000003e6c48	bl	__ZNSt3__1rsB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_istreamIT_T0_EES7_RS4_
00000000003e6c4c	ldr	x8, [x20]
00000000003e6c50	ldur	x8, [x8, #-0x18]
00000000003e6c54	add	x8, x20, x8
00000000003e6c58	ldrb	w8, [x8, #0x20]
00000000003e6c5c	mov	w9, #0x5
00000000003e6c60	tst	w8, w9
00000000003e6c64	b.ne	0x3e6d44
00000000003e6c68	ldrh	w8, [sp, #0x6]
00000000003e6c6c	mov	w9, #0x5156
00000000003e6c70	cmp	w8, w9
00000000003e6c74	b.ne	0x3e6d44
00000000003e6c78	mov	w0, #0x828
00000000003e6c7c	bl	0x889298 ; symbol stub for: __Znwm
00000000003e6c80	mov	x21, x0
00000000003e6c84	bl	__ZN6MolStgC1Ev
00000000003e6c88	add	x22, sp, #0x4
00000000003e6c8c	add	x2, sp, #0x4
00000000003e6c90	mov	x0, x21
00000000003e6c94	mov	x1, x20
00000000003e6c98	bl	__ZN6MolStg9SerializeERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEEPt
00000000003e6c9c	str	x22, [sp, #0x10]
00000000003e6ca0	adrp	x2, 1470 ; 0x9a4000
00000000003e6ca4	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003e6ca8	add	x1, sp, #0x4
00000000003e6cac	add	x3, sp, #0x10
00000000003e6cb0	add	x4, sp, #0x8
00000000003e6cb4	mov	x0, x19
00000000003e6cb8	bl	__ZNSt3__16__treeINS_12__value_typeItP6MolStgEENS_19__map_value_compareItS4_NS_4lessItEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsItJRKNS_21piecewise_construct_tENS_5tupleIJRKtEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000003e6cbc	str	x21, [x0, #0x28]
00000000003e6cc0	ldrh	w8, [sp, #0x4]
00000000003e6cc4	cmp	w8, #0x42
00000000003e6cc8	b.lo	0x3e6ce4
00000000003e6ccc	add	x1, sp, #0x10
00000000003e6cd0	mov	x0, x20
00000000003e6cd4	bl	__ZNSt3__1rsB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_istreamIT_T0_EES7_RS4_
00000000003e6cd8	ldrb	w8, [sp, #0x10]
00000000003e6cdc	cmp	w8, #0x4b
00000000003e6ce0	b.ne	0x3e6d14
00000000003e6ce4	add	x0, sp, #0x10
00000000003e6ce8	mov	w1, #0x0
00000000003e6cec	bl	__ZN6MolKeyC1Et
00000000003e6cf0	ldrh	w2, [sp, #0x4]
00000000003e6cf4	add	x0, sp, #0x10
00000000003e6cf8	mov	x1, x20
00000000003e6cfc	bl	__ZN6MolKey9SerializeERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEEt
00000000003e6d00	add	x1, sp, #0x10
00000000003e6d04	mov	x0, x19
00000000003e6d08	bl	__ZN17ClipboardMolecule17StoreScreeningKeyERK6MolKey
00000000003e6d0c	add	x0, sp, #0x10
00000000003e6d10	bl	__ZN6MolKeyD1Ev
00000000003e6d14	ldrh	w0, [sp, #0x4]
00000000003e6d18	ldur	x8, [x29, #-0x28]
00000000003e6d1c	adrp	x9, 1470 ; 0x9a4000
00000000003e6d20	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003e6d24	ldr	x9, [x9]
00000000003e6d28	cmp	x9, x8
00000000003e6d2c	b.ne	0x3e6d60
00000000003e6d30	ldp	x29, x30, [sp, #0xe0]
00000000003e6d34	ldp	x20, x19, [sp, #0xd0]
00000000003e6d38	ldp	x22, x21, [sp, #0xc0]
00000000003e6d3c	add	sp, sp, #0xf0
00000000003e6d40	ret
00000000003e6d44	adrp	x1, 1346 ; 0x928000
00000000003e6d48	add	x1, x1, #0x8f6 ; literal pool for: "header"
00000000003e6d4c	add	x0, sp, #0x10
00000000003e6d50	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003e6d54	add	x0, sp, #0x10
00000000003e6d58	bl	__ZL12BadMolFormatRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000003e6d5c	brk	#0x1
00000000003e6d60	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000003e6d64	mov	x19, x0
00000000003e6d68	mov	x0, x21
00000000003e6d6c	b	0x3e6d90
00000000003e6d70	mov	x19, x0
00000000003e6d74	add	x0, sp, #0x10
00000000003e6d78	bl	__ZN6MolKeyD1Ev
00000000003e6d7c	b	0x3e6d94
00000000003e6d80	mov	x19, x0
00000000003e6d84	ldrsb	w8, [sp, #0x27]
00000000003e6d88	tbz	w8, #0x1f, 0x3e6d94
00000000003e6d8c	ldr	x0, [sp, #0x10]
00000000003e6d90	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e6d94	mov	x0, x19
00000000003e6d98	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ClipboardMolecule::SimilarityTo(ClipboardMolecule const&, bool) const`

- **符号原名**：`__ZNK17ClipboardMolecule12SimilarityToERKS_b`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：100 行

```asm
00000000003e84e4	stp	x24, x23, [sp, #-0x40]!
00000000003e84e8	stp	x22, x21, [sp, #0x10]
00000000003e84ec	stp	x20, x19, [sp, #0x20]
00000000003e84f0	stp	x29, x30, [sp, #0x30]
00000000003e84f4	add	x29, sp, #0x30
00000000003e84f8	mov	x20, x2
00000000003e84fc	mov	x21, x1
00000000003e8500	mov	x22, x0
00000000003e8504	bl	__ZNK17ClipboardMolecule10GetVersionEv
00000000003e8508	mov	x19, x0
00000000003e850c	mov	x0, x21
00000000003e8510	bl	__ZNK17ClipboardMolecule10GetVersionEv
00000000003e8514	cmp	w19, w0
00000000003e8518	b.ne	0x3e853c
00000000003e851c	mov	x0, x22
00000000003e8520	mov	x1, x21
00000000003e8524	mov	x2, x20
00000000003e8528	ldp	x29, x30, [sp, #0x30]
00000000003e852c	ldp	x20, x19, [sp, #0x20]
00000000003e8530	ldp	x22, x21, [sp, #0x10]
00000000003e8534	ldp	x24, x23, [sp], #0x40
00000000003e8538	b	__ZN17ClipboardMolecule14SimilarityTo_XERKS_S1_b
00000000003e853c	mov	x19, #0x0
00000000003e8540	mov	x0, x22
00000000003e8544	bl	__ZNK17ClipboardMolecule10GetVersionEv
00000000003e8548	adrp	x23, 1535 ; 0x9e7000
00000000003e854c	add	x23, x23, #0xe86
00000000003e8550	ldrh	w8, [x23]
00000000003e8554	cmp	w0, w8
00000000003e8558	b.ne	0x3e8564
00000000003e855c	mov	x19, #0x0
00000000003e8560	b	0x3e8590
00000000003e8564	mov	w0, #0x88
00000000003e8568	bl	0x889298 ; symbol stub for: __Znwm
00000000003e856c	mov	x19, x0
00000000003e8570	mov	x0, x22
00000000003e8574	mov	w1, #0x2
00000000003e8578	bl	__ZNK17ClipboardMolecule6GetMolENS_15CreateIfMissingE
00000000003e857c	mov	x1, x0
00000000003e8580	mov	x0, x19
00000000003e8584	mov	w2, #0x0
00000000003e8588	bl	__ZN17ClipboardMoleculeC2EPK20ccMoleculeOrReactionb
00000000003e858c	mov	x22, x19
00000000003e8590	mov	x0, x21
00000000003e8594	bl	__ZNK17ClipboardMolecule10GetVersionEv
00000000003e8598	ldrh	w8, [x23]
00000000003e859c	cmp	w0, w8
00000000003e85a0	b.ne	0x3e85ac
00000000003e85a4	mov	x23, #0x0
00000000003e85a8	b	0x3e85d8
00000000003e85ac	mov	w0, #0x88
00000000003e85b0	bl	0x889298 ; symbol stub for: __Znwm
00000000003e85b4	mov	x23, x0
00000000003e85b8	mov	x0, x21
00000000003e85bc	mov	w1, #0x2
00000000003e85c0	bl	__ZNK17ClipboardMolecule6GetMolENS_15CreateIfMissingE
00000000003e85c4	mov	x1, x0
00000000003e85c8	mov	x0, x23
00000000003e85cc	mov	w2, #0x0
00000000003e85d0	bl	__ZN17ClipboardMoleculeC2EPK20ccMoleculeOrReactionb
00000000003e85d4	mov	x21, x23
00000000003e85d8	mov	x0, x22
00000000003e85dc	mov	x1, x21
00000000003e85e0	mov	x2, x20
00000000003e85e4	bl	__ZN17ClipboardMolecule14SimilarityTo_XERKS_S1_b
00000000003e85e8	mov	x20, x0
00000000003e85ec	cbz	x23, 0x3e85fc
00000000003e85f0	mov	x0, x23
00000000003e85f4	bl	__ZN17ClipboardMoleculeD2Ev
00000000003e85f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e85fc	cbz	x19, 0x3e860c
00000000003e8600	mov	x0, x19
00000000003e8604	bl	__ZN17ClipboardMoleculeD2Ev
00000000003e8608	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e860c	mov	x0, x20
00000000003e8610	ldp	x29, x30, [sp, #0x30]
00000000003e8614	ldp	x20, x19, [sp, #0x20]
00000000003e8618	ldp	x22, x21, [sp, #0x10]
00000000003e861c	ldp	x24, x23, [sp], #0x40
00000000003e8620	ret
00000000003e8624	b	0x3e8654
00000000003e8628	mov	x20, x0
00000000003e862c	mov	x0, x23
00000000003e8630	b	0x3e8644
00000000003e8634	mov	x20, x0
00000000003e8638	cbz	x23, 0x3e8658
00000000003e863c	mov	x0, x23
00000000003e8640	bl	__ZN17ClipboardMoleculeD2Ev
00000000003e8644	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e8648	b	0x3e8658
00000000003e864c	mov	x20, x0
00000000003e8650	b	0x3e8664
00000000003e8654	mov	x20, x0
00000000003e8658	cbz	x19, 0x3e866c
00000000003e865c	mov	x0, x19
00000000003e8660	bl	__ZN17ClipboardMoleculeD2Ev
00000000003e8664	mov	x0, x19
00000000003e8668	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e866c	mov	x0, x20
00000000003e8670	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ClipboardMolecule::SimilarityTo_X(ClipboardMolecule const&, ClipboardMolecule const&, bool)`

- **符号原名**：`__ZN17ClipboardMolecule14SimilarityTo_XERKS_S1_b`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：98 行

```asm
00000000003e835c	sub	sp, sp, #0x120
00000000003e8360	stp	x28, x27, [sp, #0xd0]
00000000003e8364	stp	x24, x23, [sp, #0xe0]
00000000003e8368	stp	x22, x21, [sp, #0xf0]
00000000003e836c	stp	x20, x19, [sp, #0x100]
00000000003e8370	stp	x29, x30, [sp, #0x110]
00000000003e8374	add	x29, sp, #0x110
00000000003e8378	mov	x19, x2
00000000003e837c	mov	x20, x1
00000000003e8380	mov	x21, x0
00000000003e8384	bl	__ZNK17ClipboardMolecule10GetVersionEv
00000000003e8388	mov	x22, x0
00000000003e838c	sturh	w0, [x29, #-0x52]
00000000003e8390	mov	w23, #0x2
00000000003e8394	mov	x0, x21
00000000003e8398	mov	w1, #0x2
00000000003e839c	mov	x2, x22
00000000003e83a0	bl	__ZNK17ClipboardMolecule14MakeKeyFromMolE11mstFileTypet
00000000003e83a4	mov	x0, x20
00000000003e83a8	mov	w1, #0x2
00000000003e83ac	mov	x2, x22
00000000003e83b0	bl	__ZNK17ClipboardMolecule14MakeKeyFromMolE11mstFileTypet
00000000003e83b4	add	x0, x21, #0x18
00000000003e83b8	stur	w23, [x29, #-0x48]
00000000003e83bc	sub	x8, x29, #0x48
00000000003e83c0	str	x8, [sp, #0x8]
00000000003e83c4	adrp	x21, 1468 ; 0x9a4000
00000000003e83c8	ldr	x21, [x21, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003e83cc	sub	x1, x29, #0x48
00000000003e83d0	add	x3, sp, #0x8
00000000003e83d4	mov	x4, sp
00000000003e83d8	mov	x2, x21
00000000003e83dc	bl	__ZNSt3__16__treeINS_12__value_typeI11mstFileTypeNS_3mapIt6MolKeyNS_4lessItEENS_9allocatorINS_4pairIKtS4_EEEEEEEENS_19__map_value_compareIS2_SD_NS5_IS2_EELb1EEENS7_ISD_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJOS2_EEENSN_IJEEEEEENS8_INS_15__tree_iteratorISD_PNS_11__tree_nodeISD_PvEElEEbEERKT_DpOT0_
00000000003e83e0	add	x0, x0, #0x28
00000000003e83e4	sub	x22, x29, #0x52
00000000003e83e8	str	x22, [sp, #0x8]
00000000003e83ec	mov	x24, sp
00000000003e83f0	sub	x1, x29, #0x52
00000000003e83f4	add	x3, sp, #0x8
00000000003e83f8	mov	x4, sp
00000000003e83fc	mov	x2, x21
00000000003e8400	bl	__ZNSt3__16__treeINS_12__value_typeIt6MolKeyEENS_19__map_value_compareItS3_NS_4lessItEELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsItJRKNS_21piecewise_construct_tENS_5tupleIJRKtEEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000003e8404	add	x0, x0, #0x28
00000000003e8408	add	x8, sp, #0x60
00000000003e840c	bl	__ZNK6MolKey9GetScreenEv
00000000003e8410	add	x0, x20, #0x18
00000000003e8414	str	w23, [sp]
00000000003e8418	stur	x24, [x29, #-0x48]
00000000003e841c	mov	x1, sp
00000000003e8420	sub	x3, x29, #0x48
00000000003e8424	sub	x4, x29, #0x50
00000000003e8428	mov	x2, x21
00000000003e842c	bl	__ZNSt3__16__treeINS_12__value_typeI11mstFileTypeNS_3mapIt6MolKeyNS_4lessItEENS_9allocatorINS_4pairIKtS4_EEEEEEEENS_19__map_value_compareIS2_SD_NS5_IS2_EELb1EEENS7_ISD_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJOS2_EEENSN_IJEEEEEENS8_INS_15__tree_iteratorISD_PNS_11__tree_nodeISD_PvEElEEbEERKT_DpOT0_
00000000003e8430	add	x0, x0, #0x28
00000000003e8434	stur	x22, [x29, #-0x48]
00000000003e8438	adrp	x2, 1468 ; 0x9a4000
00000000003e843c	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003e8440	sub	x1, x29, #0x52
00000000003e8444	sub	x3, x29, #0x48
00000000003e8448	sub	x4, x29, #0x50
00000000003e844c	bl	__ZNSt3__16__treeINS_12__value_typeIt6MolKeyEENS_19__map_value_compareItS3_NS_4lessItEELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsItJRKNS_21piecewise_construct_tENS_5tupleIJRKtEEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000003e8450	add	x0, x0, #0x28
00000000003e8454	add	x8, sp, #0x8
00000000003e8458	bl	__ZNK6MolKey9GetScreenEv
00000000003e845c	add	x0, sp, #0x60
00000000003e8460	add	x1, sp, #0x8
00000000003e8464	mov	x2, x19
00000000003e8468	bl	__ZN8ccScreen8TanimotoERK5ccSetS2_b
00000000003e846c	mov	x8, #0x4059000000000000
00000000003e8470	fmov	d1, x8
00000000003e8474	fmul	d0, d0, d1
00000000003e8478	fcmp	d0, #0.0
00000000003e847c	fmov	d1, #-0.50000000
00000000003e8480	fmov	d2, #0.50000000
00000000003e8484	fcsel	d1, d2, d1, gt
00000000003e8488	fadd	d0, d0, d1
00000000003e848c	fcvtzs	w19, d0
00000000003e8490	add	x0, sp, #0x8
00000000003e8494	bl	__ZN5ccSetD1Ev
00000000003e8498	add	x0, sp, #0x60
00000000003e849c	bl	__ZN5ccSetD1Ev
00000000003e84a0	mov	x0, x19
00000000003e84a4	ldp	x29, x30, [sp, #0x110]
00000000003e84a8	ldp	x20, x19, [sp, #0x100]
00000000003e84ac	ldp	x22, x21, [sp, #0xf0]
00000000003e84b0	ldp	x24, x23, [sp, #0xe0]
00000000003e84b4	ldp	x28, x27, [sp, #0xd0]
00000000003e84b8	add	sp, sp, #0x120
00000000003e84bc	ret
00000000003e84c0	mov	x19, x0
00000000003e84c4	add	x0, sp, #0x8
00000000003e84c8	bl	__ZN5ccSetD1Ev
00000000003e84cc	b	0x3e84d4
00000000003e84d0	mov	x19, x0
00000000003e84d4	add	x0, sp, #0x60
00000000003e84d8	bl	__ZN5ccSetD1Ev
00000000003e84dc	mov	x0, x19
00000000003e84e0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ClipboardMolecule::SerializeSearchableMolecule_out(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, bool) const`

- **符号原名**：`__ZNK17ClipboardMolecule31SerializeSearchableMolecule_outERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：86 行

```asm
00000000003e6794	sub	sp, sp, #0x60
00000000003e6798	stp	x24, x23, [sp, #0x20]
00000000003e679c	stp	x22, x21, [sp, #0x30]
00000000003e67a0	stp	x20, x19, [sp, #0x40]
00000000003e67a4	stp	x29, x30, [sp, #0x50]
00000000003e67a8	add	x29, sp, #0x50
00000000003e67ac	mov	x22, x2
00000000003e67b0	mov	x19, x1
00000000003e67b4	mov	x20, x0
00000000003e67b8	bl	__ZNK17ClipboardMolecule10GetVersionEv
00000000003e67bc	mov	x21, x0
00000000003e67c0	strh	w0, [sp, #0xe]
00000000003e67c4	mov	w24, #0x2
00000000003e67c8	mov	x0, x20
00000000003e67cc	mov	x1, x21
00000000003e67d0	mov	w2, #0x2
00000000003e67d4	bl	__ZNK17ClipboardMolecule9GetMolStgEtNS_15CreateIfMissingE
00000000003e67d8	mov	x23, x0
00000000003e67dc	mov	w8, #0x56
00000000003e67e0	strb	w8, [sp, #0x18]
00000000003e67e4	add	x1, sp, #0x18
00000000003e67e8	mov	x0, x19
00000000003e67ec	mov	w2, #0x1
00000000003e67f0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000003e67f4	mov	w8, #0x51
00000000003e67f8	strb	w8, [sp, #0x18]
00000000003e67fc	add	x1, sp, #0x18
00000000003e6800	mov	w2, #0x1
00000000003e6804	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000003e6808	mov	x0, x23
00000000003e680c	mov	x1, x19
00000000003e6810	mov	w2, #0x0
00000000003e6814	mov	w3, #0x0
00000000003e6818	bl	__ZNK6MolStg9SerializeERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEbb
00000000003e681c	cmp	w21, #0x42
00000000003e6820	b.lo	0x3e6844
00000000003e6824	cbnz	w22, 0x3e6844
00000000003e6828	mov	w8, #0x7e
00000000003e682c	strb	w8, [sp, #0x18]
00000000003e6830	add	x1, sp, #0x18
00000000003e6834	mov	x0, x19
00000000003e6838	mov	w2, #0x1
00000000003e683c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000003e6840	b	0x3e68d4
00000000003e6844	mov	x0, x20
00000000003e6848	mov	w1, #0x2
00000000003e684c	mov	x2, x21
00000000003e6850	bl	__ZNK17ClipboardMolecule14MakeKeyFromMolE11mstFileTypet
00000000003e6854	add	x0, x20, #0x18
00000000003e6858	str	w24, [sp, #0x8]
00000000003e685c	add	x8, sp, #0x8
00000000003e6860	str	x8, [sp, #0x18]
00000000003e6864	adrp	x20, 1470 ; 0x9a4000
00000000003e6868	ldr	x20, [x20, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003e686c	add	x1, sp, #0x8
00000000003e6870	add	x3, sp, #0x18
00000000003e6874	add	x4, sp, #0x10
00000000003e6878	mov	x2, x20
00000000003e687c	bl	__ZNSt3__16__treeINS_12__value_typeI11mstFileTypeNS_3mapIt6MolKeyNS_4lessItEENS_9allocatorINS_4pairIKtS4_EEEEEEEENS_19__map_value_compareIS2_SD_NS5_IS2_EELb1EEENS7_ISD_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJOS2_EEENSN_IJEEEEEENS8_INS_15__tree_iteratorISD_PNS_11__tree_nodeISD_PvEElEEbEERKT_DpOT0_
00000000003e6880	add	x0, x0, #0x28
00000000003e6884	add	x8, sp, #0xe
00000000003e6888	str	x8, [sp, #0x18]
00000000003e688c	add	x1, sp, #0xe
00000000003e6890	add	x3, sp, #0x18
00000000003e6894	add	x4, sp, #0x10
00000000003e6898	mov	x2, x20
00000000003e689c	bl	__ZNSt3__16__treeINS_12__value_typeIt6MolKeyEENS_19__map_value_compareItS3_NS_4lessItEELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsItJRKNS_21piecewise_construct_tENS_5tupleIJRKtEEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000003e68a0	add	x20, x0, #0x28
00000000003e68a4	ldrh	w8, [sp, #0xe]
00000000003e68a8	cmp	w8, #0x42
00000000003e68ac	b.lo	0x3e68c8
00000000003e68b0	mov	w8, #0x4b
00000000003e68b4	strb	w8, [sp, #0x18]
00000000003e68b8	add	x1, sp, #0x18
00000000003e68bc	mov	x0, x19
00000000003e68c0	mov	w2, #0x1
00000000003e68c4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000003e68c8	mov	x0, x20
00000000003e68cc	mov	x1, x19
00000000003e68d0	bl	__ZNK6MolKey9SerializeERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEE
00000000003e68d4	ldp	x29, x30, [sp, #0x50]
00000000003e68d8	ldp	x20, x19, [sp, #0x40]
00000000003e68dc	ldp	x22, x21, [sp, #0x30]
00000000003e68e0	ldp	x24, x23, [sp, #0x20]
00000000003e68e4	add	sp, sp, #0x60
00000000003e68e8	ret
```

### `ClipboardMolecule::ClipboardMolecule(MolStg const*, ccMoleculeOrReaction const*, TransferOwnership)`

- **符号原名**：`__ZN17ClipboardMoleculeC2EPK6MolStgPK20ccMoleculeOrReaction17TransferOwnership`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：81 行

```asm
00000000003e7254	sub	sp, sp, #0x60
00000000003e7258	stp	x24, x23, [sp, #0x20]
00000000003e725c	stp	x22, x21, [sp, #0x30]
00000000003e7260	stp	x20, x19, [sp, #0x40]
00000000003e7264	stp	x29, x30, [sp, #0x50]
00000000003e7268	add	x29, sp, #0x50
00000000003e726c	mov	x22, x1
00000000003e7270	mov	x19, x0
00000000003e7274	mov	x8, x0
00000000003e7278	str	xzr, [x8, #0x8]!
00000000003e727c	str	xzr, [x0, #0x10]
00000000003e7280	str	x8, [x0]
00000000003e7284	mov	x8, x0
00000000003e7288	str	xzr, [x8, #0x20]!
00000000003e728c	mov	x20, x0
00000000003e7290	str	x8, [x20, #0x18]!
00000000003e7294	movi.2d	v0, #0000000000000000
00000000003e7298	mov	x23, x0
00000000003e729c	str	q0, [x23, #0x30]!
00000000003e72a0	mov	x8, x0
00000000003e72a4	str	xzr, [x8, #0x78]!
00000000003e72a8	mov	x21, x0
00000000003e72ac	str	x8, [x21, #0x70]!
00000000003e72b0	str	xzr, [x0, #0x28]
00000000003e72b4	str	xzr, [x0, #0x80]
00000000003e72b8	stp	q0, q0, [x0, #0x40]
00000000003e72bc	str	q0, [x0, #0x60]
00000000003e72c0	cmp	w3, #0x1
00000000003e72c4	b.ne	0x3e7304
00000000003e72c8	str	x2, [x23]
00000000003e72cc	cbz	x22, 0x3e7328
00000000003e72d0	ldrh	w8, [x22, #0x730]
00000000003e72d4	strh	w8, [sp, #0xe]
00000000003e72d8	add	x8, sp, #0xe
00000000003e72dc	str	x8, [sp, #0x18]
00000000003e72e0	adrp	x2, 1469 ; 0x9a4000
00000000003e72e4	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003e72e8	add	x1, sp, #0xe
00000000003e72ec	add	x3, sp, #0x18
00000000003e72f0	add	x4, sp, #0x10
00000000003e72f4	mov	x0, x19
00000000003e72f8	bl	__ZNSt3__16__treeINS_12__value_typeItP6MolStgEENS_19__map_value_compareItS4_NS_4lessItEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsItJRKNS_21piecewise_construct_tENS_5tupleIJOtEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000003e72fc	str	x22, [x0, #0x28]
00000000003e7300	b	0x3e7328
00000000003e7304	cbz	x2, 0x3e7318
00000000003e7308	mov	x0, x2
00000000003e730c	mov	w1, #0x0
00000000003e7310	bl	__ZNK20ccMoleculeOrReaction5CloneEj
00000000003e7314	b	0x3e7324
00000000003e7318	cbz	x22, 0x3e7328
00000000003e731c	mov	x0, x22
00000000003e7320	bl	__ZNK16ccAbasTargetInfo8BuildMolEv
00000000003e7324	str	x0, [x23]
00000000003e7328	mov	x0, x19
00000000003e732c	ldp	x29, x30, [sp, #0x50]
00000000003e7330	ldp	x20, x19, [sp, #0x40]
00000000003e7334	ldp	x22, x21, [sp, #0x30]
00000000003e7338	ldp	x24, x23, [sp, #0x20]
00000000003e733c	add	sp, sp, #0x60
00000000003e7340	ret
00000000003e7344	b	0x3e7348
00000000003e7348	mov	x22, x0
00000000003e734c	ldr	x1, [x19, #0x78]
00000000003e7350	mov	x0, x21
00000000003e7354	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000003e7358	ldrsb	w8, [x19, #0x6f]
00000000003e735c	tbz	w8, #0x1f, 0x3e7368
00000000003e7360	ldr	x0, [x19, #0x58]
00000000003e7364	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e7368	ldrsb	w8, [x19, #0x57]
00000000003e736c	tbz	w8, #0x1f, 0x3e7378
00000000003e7370	ldr	x0, [x19, #0x40]
00000000003e7374	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e7378	ldr	x1, [x19, #0x20]
00000000003e737c	mov	x0, x20
00000000003e7380	bl	__ZNSt3__16__treeINS_12__value_typeI11mstFileTypeNS_3mapIt6MolKeyNS_4lessItEENS_9allocatorINS_4pairIKtS4_EEEEEEEENS_19__map_value_compareIS2_SD_NS5_IS2_EELb1EEENS7_ISD_EEE7destroyEPNS_11__tree_nodeISD_PvEE
00000000003e7384	ldr	x1, [x19, #0x8]
00000000003e7388	mov	x0, x19
00000000003e738c	bl	__ZNSt3__16__treeINS_12__value_typeItP6MolStgEENS_19__map_value_compareItS4_NS_4lessItEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000003e7390	mov	x0, x22
00000000003e7394	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ClipboardMolecule::ClipboardMolecule(ClipboardMolecule const&)`

- **符号原名**：`__ZN17ClipboardMoleculeC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：69 行

```asm
00000000003e713c	stp	x24, x23, [sp, #-0x40]!
00000000003e7140	stp	x22, x21, [sp, #0x10]
00000000003e7144	stp	x20, x19, [sp, #0x20]
00000000003e7148	stp	x29, x30, [sp, #0x30]
00000000003e714c	add	x29, sp, #0x30
00000000003e7150	mov	x22, x1
00000000003e7154	mov	x19, x0
00000000003e7158	mov	x8, x0
00000000003e715c	str	xzr, [x8, #0x8]!
00000000003e7160	str	xzr, [x0, #0x10]
00000000003e7164	str	x8, [x0]
00000000003e7168	mov	x8, x0
00000000003e716c	str	xzr, [x8, #0x20]!
00000000003e7170	mov	x20, x0
00000000003e7174	str	x8, [x20, #0x18]!
00000000003e7178	movi.2d	v0, #0000000000000000
00000000003e717c	mov	x23, x0
00000000003e7180	str	q0, [x23, #0x30]!
00000000003e7184	mov	x8, x0
00000000003e7188	str	xzr, [x8, #0x78]!
00000000003e718c	mov	x21, x0
00000000003e7190	str	x8, [x21, #0x70]!
00000000003e7194	str	xzr, [x0, #0x28]
00000000003e7198	str	xzr, [x0, #0x80]
00000000003e719c	stp	q0, q0, [x0, #0x40]
00000000003e71a0	str	q0, [x0, #0x60]
00000000003e71a4	cmp	x0, x1
00000000003e71a8	b.eq	0x3e71bc
00000000003e71ac	ldr	x1, [x22, #0x18]
00000000003e71b0	add	x2, x22, #0x20
00000000003e71b4	mov	x0, x20
00000000003e71b8	bl	__ZNSt3__16__treeINS_12__value_typeI11mstFileTypeNS_3mapIt6MolKeyNS_4lessItEENS_9allocatorINS_4pairIKtS4_EEEEEEEENS_19__map_value_compareIS2_SD_NS5_IS2_EELb1EEENS7_ISD_EEE14__assign_multiINS_21__tree_const_iteratorISD_PNS_11__tree_nodeISD_PvEElEEEEvT_SQ_
00000000003e71bc	mov	x0, x22
00000000003e71c0	mov	w1, #0x2
00000000003e71c4	bl	__ZNK17ClipboardMolecule6GetMolENS_15CreateIfMissingE
00000000003e71c8	mov	w1, #0x0
00000000003e71cc	bl	__ZNK20ccMoleculeOrReaction5CloneEj
00000000003e71d0	str	x0, [x23]
00000000003e71d4	ldr	x8, [x0]
00000000003e71d8	ldr	x8, [x8, #0x60]
00000000003e71dc	mov	w1, #0x2
00000000003e71e0	mov	w2, #0x20
00000000003e71e4	blr	x8
00000000003e71e8	mov	x0, x19
00000000003e71ec	ldp	x29, x30, [sp, #0x30]
00000000003e71f0	ldp	x20, x19, [sp, #0x20]
00000000003e71f4	ldp	x22, x21, [sp, #0x10]
00000000003e71f8	ldp	x24, x23, [sp], #0x40
00000000003e71fc	ret
00000000003e7200	mov	x22, x0
00000000003e7204	ldr	x1, [x19, #0x78]
00000000003e7208	mov	x0, x21
00000000003e720c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000003e7210	ldrsb	w8, [x19, #0x6f]
00000000003e7214	tbz	w8, #0x1f, 0x3e7220
00000000003e7218	ldr	x0, [x19, #0x58]
00000000003e721c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e7220	ldrsb	w8, [x19, #0x57]
00000000003e7224	tbz	w8, #0x1f, 0x3e7230
00000000003e7228	ldr	x0, [x19, #0x40]
00000000003e722c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e7230	ldr	x1, [x19, #0x20]
00000000003e7234	mov	x0, x20
00000000003e7238	bl	__ZNSt3__16__treeINS_12__value_typeI11mstFileTypeNS_3mapIt6MolKeyNS_4lessItEENS_9allocatorINS_4pairIKtS4_EEEEEEEENS_19__map_value_compareIS2_SD_NS5_IS2_EELb1EEENS7_ISD_EEE7destroyEPNS_11__tree_nodeISD_PvEE
00000000003e723c	ldr	x1, [x19, #0x8]
00000000003e7240	mov	x0, x19
00000000003e7244	bl	__ZNSt3__16__treeINS_12__value_typeItP6MolStgEENS_19__map_value_compareItS4_NS_4lessItEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000003e7248	mov	x0, x22
00000000003e724c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ClipboardMolecule::GetMolFormula() const`

- **符号原名**：`__ZNK17ClipboardMolecule13GetMolFormulaEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：68 行

```asm
00000000003e8190	stp	x22, x21, [sp, #-0x30]!
00000000003e8194	stp	x20, x19, [sp, #0x10]
00000000003e8198	stp	x29, x30, [sp, #0x20]
00000000003e819c	add	x29, sp, #0x20
00000000003e81a0	ldr	x20, [x0, #0x38]
00000000003e81a4	cbnz	x20, 0x3e8240
00000000003e81a8	mov	x19, x0
00000000003e81ac	ldr	x8, [x0, #0x10]
00000000003e81b0	cbz	x8, 0x3e8204
00000000003e81b4	mov	x9, x19
00000000003e81b8	ldr	x10, [x9, #0x8]!
00000000003e81bc	cbz	x10, 0x3e81d0
00000000003e81c0	mov	x8, x10
00000000003e81c4	ldr	x10, [x10, #0x8]
00000000003e81c8	cbnz	x10, 0x3e81c0
00000000003e81cc	b	0x3e81e4
00000000003e81d0	ldr	x8, [x9, #0x10]
00000000003e81d4	ldr	x10, [x8]
00000000003e81d8	cmp	x10, x9
00000000003e81dc	mov	x9, x8
00000000003e81e0	b.eq	0x3e81d0
00000000003e81e4	ldr	x9, [x19, #0x30]
00000000003e81e8	cbnz	x9, 0x3e820c
00000000003e81ec	ldr	x21, [x8, #0x28]
00000000003e81f0	cbz	x21, 0x3e8258
00000000003e81f4	ldrb	w8, [x21, #0xf8]
00000000003e81f8	cbnz	w8, 0x3e820c
00000000003e81fc	mov	w22, #0x0
00000000003e8200	b	0x3e825c
00000000003e8204	ldr	x8, [x19, #0x30]
00000000003e8208	cbz	x8, 0x3e8254
00000000003e820c	mov	w0, #0xf0
00000000003e8210	bl	0x889298 ; symbol stub for: __Znwm
00000000003e8214	mov	x20, x0
00000000003e8218	mov	x0, x19
00000000003e821c	mov	w1, #0x2
00000000003e8220	bl	__ZNK17ClipboardMolecule6GetMolENS_15CreateIfMissingE
00000000003e8224	mov	w1, #0x1
00000000003e8228	mov	w2, #0x1
00000000003e822c	bl	__ZNK20ccMoleculeOrReaction10GetFormulaEbb
00000000003e8230	mov	x1, x0
00000000003e8234	mov	x0, x20
00000000003e8238	bl	__ZN9ccFormulaC1ERKS_
00000000003e823c	str	x20, [x19, #0x38]
00000000003e8240	mov	x0, x20
00000000003e8244	ldp	x29, x30, [sp, #0x20]
00000000003e8248	ldp	x20, x19, [sp, #0x10]
00000000003e824c	ldp	x22, x21, [sp], #0x30
00000000003e8250	ret
00000000003e8254	mov	x21, #0x0
00000000003e8258	mov	w22, #0x1
00000000003e825c	mov	w0, #0xf0
00000000003e8260	bl	0x889298 ; symbol stub for: __Znwm
00000000003e8264	mov	x20, x0
00000000003e8268	bl	__ZN9ccFormulaC1Ev
00000000003e826c	str	x20, [x19, #0x38]
00000000003e8270	tbnz	w22, #0x0, 0x3e8240
00000000003e8274	mov	x0, x21
00000000003e8278	mov	x1, x20
00000000003e827c	bl	__ZNK16ccAbasTargetInfo11MakeFormulaER9ccFormula
00000000003e8280	ldr	x20, [x19, #0x38]
00000000003e8284	b	0x3e8240
00000000003e8288	b	0x3e828c
00000000003e828c	mov	x19, x0
00000000003e8290	mov	x0, x20
00000000003e8294	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e8298	mov	x0, x19
00000000003e829c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ClipboardMolecule::MakeKeyFromMol(mstFileType, unsigned short) const`

- **符号原名**：`__ZNK17ClipboardMolecule14MakeKeyFromMolE11mstFileTypet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：63 行

```asm
00000000003e6b0c	sub	sp, sp, #0xe0
00000000003e6b10	stp	x22, x21, [sp, #0xb0]
00000000003e6b14	stp	x20, x19, [sp, #0xc0]
00000000003e6b18	stp	x29, x30, [sp, #0xd0]
00000000003e6b1c	add	x29, sp, #0xd0
00000000003e6b20	mov	x20, x2
00000000003e6b24	mov	x21, x1
00000000003e6b28	mov	x19, x0
00000000003e6b2c	adrp	x8, 1470 ; 0x9a4000
00000000003e6b30	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003e6b34	ldr	x8, [x8]
00000000003e6b38	stur	x8, [x29, #-0x28]
00000000003e6b3c	bl	__ZNK17ClipboardMolecule6HasKeyE11mstFileTypet
00000000003e6b40	tbnz	w0, #0x0, 0x3e6bb4
00000000003e6b44	mov	x0, x19
00000000003e6b48	mov	w1, #0x2
00000000003e6b4c	bl	__ZNK17ClipboardMolecule6GetMolENS_15CreateIfMissingE
00000000003e6b50	mov	w0, #0xf0
00000000003e6b54	bl	0x889298 ; symbol stub for: __Znwm
00000000003e6b58	mov	x22, x0
00000000003e6b5c	ldr	x0, [x19, #0x30]
00000000003e6b60	mov	w1, #0x1
00000000003e6b64	mov	w2, #0x1
00000000003e6b68	bl	__ZNK20ccMoleculeOrReaction10GetFormulaEbb
00000000003e6b6c	mov	x1, x0
00000000003e6b70	mov	x0, x22
00000000003e6b74	bl	__ZN9ccFormulaC1ERKS_
00000000003e6b78	str	x22, [x19, #0x38]
00000000003e6b7c	ldr	x8, [x19, #0x30]
00000000003e6b80	add	x1, x8, #0x18
00000000003e6b84	add	x0, x19, #0x40
00000000003e6b88	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000003e6b8c	ldp	x0, x3, [x19, #0x30]
00000000003e6b90	mov	x8, sp
00000000003e6b94	mov	x1, x21
00000000003e6b98	mov	x2, x20
00000000003e6b9c	bl	__Z12ccMakeMolKeyRK20ccMoleculeOrReaction11mstFileTypetPK9ccFormula
00000000003e6ba0	mov	x1, sp
00000000003e6ba4	mov	x0, x19
00000000003e6ba8	bl	__ZN17ClipboardMolecule17StoreScreeningKeyERK6MolKey
00000000003e6bac	mov	x0, sp
00000000003e6bb0	bl	__ZN6MolKeyD1Ev
00000000003e6bb4	ldur	x8, [x29, #-0x28]
00000000003e6bb8	adrp	x9, 1470 ; 0x9a4000
00000000003e6bbc	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003e6bc0	ldr	x9, [x9]
00000000003e6bc4	cmp	x9, x8
00000000003e6bc8	b.ne	0x3e6be0
00000000003e6bcc	ldp	x29, x30, [sp, #0xd0]
00000000003e6bd0	ldp	x20, x19, [sp, #0xc0]
00000000003e6bd4	ldp	x22, x21, [sp, #0xb0]
00000000003e6bd8	add	sp, sp, #0xe0
00000000003e6bdc	ret
00000000003e6be0	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000003e6be4	mov	x19, x0
00000000003e6be8	mov	x0, sp
00000000003e6bec	bl	__ZN6MolKeyD1Ev
00000000003e6bf0	b	0x3e6c00
00000000003e6bf4	mov	x19, x0
00000000003e6bf8	mov	x0, x22
00000000003e6bfc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e6c00	mov	x0, x19
00000000003e6c04	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ClipboardMolecule::ClipboardMolecule(ccMoleculeOrReaction const*, bool)`

- **符号原名**：`__ZN17ClipboardMoleculeC2EPK20ccMoleculeOrReactionb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：62 行

```asm
00000000003e7024	stp	x22, x21, [sp, #-0x30]!
00000000003e7028	stp	x20, x19, [sp, #0x10]
00000000003e702c	stp	x29, x30, [sp, #0x20]
00000000003e7030	add	x29, sp, #0x20
00000000003e7034	mov	x19, x0
00000000003e7038	str	xzr, [x0, #0x10]
00000000003e703c	mov	x8, x0
00000000003e7040	str	xzr, [x8, #0x8]!
00000000003e7044	str	x8, [x0]
00000000003e7048	mov	x8, x0
00000000003e704c	str	xzr, [x8, #0x20]!
00000000003e7050	mov	x20, x0
00000000003e7054	str	x8, [x20, #0x18]!
00000000003e7058	str	xzr, [x0, #0x28]
00000000003e705c	movi.2d	v0, #0000000000000000
00000000003e7060	mov	x22, x0
00000000003e7064	str	q0, [x22, #0x30]!
00000000003e7068	mov	x8, x0
00000000003e706c	str	xzr, [x8, #0x78]!
00000000003e7070	mov	x21, x0
00000000003e7074	str	x8, [x21, #0x70]!
00000000003e7078	str	xzr, [x0, #0x80]
00000000003e707c	stp	q0, q0, [x0, #0x40]
00000000003e7080	str	q0, [x0, #0x60]
00000000003e7084	cbz	x1, 0x3e70b8
00000000003e7088	tbnz	w2, #0x0, 0x3e709c
00000000003e708c	mov	x0, x1
00000000003e7090	mov	w1, #0x0
00000000003e7094	bl	__ZNK20ccMoleculeOrReaction5CloneEj
00000000003e7098	mov	x1, x0
00000000003e709c	str	x1, [x22]
00000000003e70a0	ldr	x8, [x1]
00000000003e70a4	ldr	x8, [x8, #0x60]
00000000003e70a8	mov	x0, x1
00000000003e70ac	mov	w1, #0x2
00000000003e70b0	mov	w2, #0x20
00000000003e70b4	blr	x8
00000000003e70b8	mov	x0, x19
00000000003e70bc	ldp	x29, x30, [sp, #0x20]
00000000003e70c0	ldp	x20, x19, [sp, #0x10]
00000000003e70c4	ldp	x22, x21, [sp], #0x30
00000000003e70c8	ret
00000000003e70cc	mov	x22, x0
00000000003e70d0	ldr	x1, [x19, #0x78]
00000000003e70d4	mov	x0, x21
00000000003e70d8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000003e70dc	ldrsb	w8, [x19, #0x6f]
00000000003e70e0	tbz	w8, #0x1f, 0x3e70ec
00000000003e70e4	ldr	x0, [x19, #0x58]
00000000003e70e8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e70ec	ldrsb	w8, [x19, #0x57]
00000000003e70f0	tbz	w8, #0x1f, 0x3e70fc
00000000003e70f4	ldr	x0, [x19, #0x40]
00000000003e70f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e70fc	ldr	x1, [x19, #0x20]
00000000003e7100	mov	x0, x20
00000000003e7104	bl	__ZNSt3__16__treeINS_12__value_typeI11mstFileTypeNS_3mapIt6MolKeyNS_4lessItEENS_9allocatorINS_4pairIKtS4_EEEEEEEENS_19__map_value_compareIS2_SD_NS5_IS2_EELb1EEENS7_ISD_EEE7destroyEPNS_11__tree_nodeISD_PvEE
00000000003e7108	ldr	x1, [x19, #0x8]
00000000003e710c	mov	x0, x19
00000000003e7110	bl	__ZNSt3__16__treeINS_12__value_typeItP6MolStgEENS_19__map_value_compareItS4_NS_4lessItEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000003e7114	mov	x0, x22
00000000003e7118	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ClipboardMolecule::GetMol(ClipboardMolecule::CreateIfMissing) const`

- **符号原名**：`__ZNK17ClipboardMolecule6GetMolENS_15CreateIfMissingE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：59 行

```asm
00000000003e7524	stp	x22, x21, [sp, #-0x30]!
00000000003e7528	stp	x20, x19, [sp, #0x10]
00000000003e752c	stp	x29, x30, [sp, #0x20]
00000000003e7530	add	x29, sp, #0x20
00000000003e7534	ldr	x20, [x0, #0x30]
00000000003e7538	cbz	w1, 0x3e75e8
00000000003e753c	cbnz	x20, 0x3e75e8
00000000003e7540	mov	x21, x1
00000000003e7544	mov	x19, x0
00000000003e7548	ldr	x8, [x0, #0x10]
00000000003e754c	cbz	x8, 0x3e75a8
00000000003e7550	mov	x9, x19
00000000003e7554	ldr	x10, [x9, #0x8]!
00000000003e7558	cbz	x10, 0x3e756c
00000000003e755c	mov	x8, x10
00000000003e7560	ldr	x10, [x10, #0x8]
00000000003e7564	cbnz	x10, 0x3e755c
00000000003e7568	b	0x3e7580
00000000003e756c	ldr	x8, [x9, #0x10]
00000000003e7570	ldr	x10, [x8]
00000000003e7574	cmp	x10, x9
00000000003e7578	mov	x9, x8
00000000003e757c	b.eq	0x3e756c
00000000003e7580	ldr	x0, [x8, #0x28]
00000000003e7584	bl	__ZNK16ccAbasTargetInfo8BuildMolEv
00000000003e7588	str	x0, [x19, #0x30]
00000000003e758c	cbz	x0, 0x3e75a8
00000000003e7590	mov	x20, x0
00000000003e7594	ldrsb	w8, [x19, #0x57]
00000000003e7598	tbnz	w8, #0x1f, 0x3e75d0
00000000003e759c	and	x8, x8, #0xff
00000000003e75a0	cbnz	x8, 0x3e75d8
00000000003e75a4	b	0x3e75e8
00000000003e75a8	cmp	w21, #0x2
00000000003e75ac	b.ne	0x3e75c8
00000000003e75b0	mov	w0, #0x118
00000000003e75b4	bl	0x889298 ; symbol stub for: __Znwm
00000000003e75b8	mov	x20, x0
00000000003e75bc	bl	__ZN10ccMoleculeC1Ev
00000000003e75c0	str	x20, [x19, #0x30]
00000000003e75c4	b	0x3e75e8
00000000003e75c8	mov	x20, #0x0
00000000003e75cc	b	0x3e75e8
00000000003e75d0	ldr	x8, [x19, #0x48]
00000000003e75d4	cbz	x8, 0x3e75e8
00000000003e75d8	add	x1, x19, #0x40
00000000003e75dc	add	x0, x20, #0x18
00000000003e75e0	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000003e75e4	ldr	x20, [x19, #0x30]
00000000003e75e8	mov	x0, x20
00000000003e75ec	ldp	x29, x30, [sp, #0x20]
00000000003e75f0	ldp	x20, x19, [sp, #0x10]
00000000003e75f4	ldp	x22, x21, [sp], #0x30
00000000003e75f8	ret
00000000003e75fc	mov	x19, x0
00000000003e7600	mov	x0, x20
00000000003e7604	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e7608	mov	x0, x19
00000000003e760c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ClipboardMolecule::FindKeyVersionsPresent(mstFileType) const`

- **符号原名**：`__ZNK17ClipboardMolecule22FindKeyVersionsPresentE11mstFileType`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：59 行

```asm
00000000003e76f4	sub	sp, sp, #0x40
00000000003e76f8	stp	x22, x21, [sp, #0x10]
00000000003e76fc	stp	x20, x19, [sp, #0x20]
00000000003e7700	stp	x29, x30, [sp, #0x30]
00000000003e7704	add	x29, sp, #0x30
00000000003e7708	mov	x19, x8
00000000003e770c	str	xzr, [x8, #0x10]
00000000003e7710	str	xzr, [x8, #0x8]!
00000000003e7714	str	x8, [x19]
00000000003e7718	ldr	x9, [x0, #0x20]!
00000000003e771c	cbz	x9, 0x3e77b4
00000000003e7720	mov	x8, x0
00000000003e7724	ldr	w10, [x9, #0x20]
00000000003e7728	add	x11, x9, #0x8
00000000003e772c	cmp	w10, w1
00000000003e7730	csel	x10, x11, x9, lt
00000000003e7734	csel	x8, x8, x9, lt
00000000003e7738	ldr	x9, [x10]
00000000003e773c	cbnz	x9, 0x3e7724
00000000003e7740	cmp	x8, x0
00000000003e7744	b.eq	0x3e77b4
00000000003e7748	ldr	w9, [x8, #0x20]
00000000003e774c	cmp	w9, w1
00000000003e7750	b.gt	0x3e77b4
00000000003e7754	ldr	x21, [x8, #0x28]
00000000003e7758	add	x20, x8, #0x30
00000000003e775c	cmp	x21, x20
00000000003e7760	b.eq	0x3e77b4
00000000003e7764	ldrh	w8, [x21, #0x20]
00000000003e7768	strh	w8, [sp, #0xe]
00000000003e776c	add	x1, sp, #0xe
00000000003e7770	add	x2, sp, #0xe
00000000003e7774	mov	x0, x19
00000000003e7778	bl	__ZNSt3__16__treeItNS_4lessItEENS_9allocatorItEEE25__emplace_unique_key_argsItJRKtEEENS_4pairINS_15__tree_iteratorItPNS_11__tree_nodeItPvEElEEbEERKT_DpOT0_
00000000003e777c	ldr	x9, [x21, #0x8]
00000000003e7780	cbz	x9, 0x3e7794
00000000003e7784	mov	x8, x9
00000000003e7788	ldr	x9, [x9]
00000000003e778c	cbnz	x9, 0x3e7784
00000000003e7790	b	0x3e77a8
00000000003e7794	ldr	x8, [x21, #0x10]
00000000003e7798	ldr	x9, [x8]
00000000003e779c	cmp	x9, x21
00000000003e77a0	mov	x21, x8
00000000003e77a4	b.ne	0x3e7794
00000000003e77a8	mov	x21, x8
00000000003e77ac	cmp	x8, x20
00000000003e77b0	b.ne	0x3e7764
00000000003e77b4	ldp	x29, x30, [sp, #0x30]
00000000003e77b8	ldp	x20, x19, [sp, #0x20]
00000000003e77bc	ldp	x22, x21, [sp, #0x10]
00000000003e77c0	add	sp, sp, #0x40
00000000003e77c4	ret
00000000003e77c8	mov	x20, x0
00000000003e77cc	ldr	x1, [x19, #0x8]
00000000003e77d0	mov	x0, x19
00000000003e77d4	bl	__ZNSt3__16__treeItNS_4lessItEENS_9allocatorItEEE7destroyEPNS_11__tree_nodeItPvEE
00000000003e77d8	mov	x0, x20
00000000003e77dc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ClipboardMolecule::StoreScreeningKey(MolKey const&)`

- **符号原名**：`__ZN17ClipboardMolecule17StoreScreeningKeyERK6MolKey`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：58 行

```asm
00000000003e6f3c	sub	sp, sp, #0x110
00000000003e6f40	stp	x28, x27, [sp, #0xd0]
00000000003e6f44	stp	x22, x21, [sp, #0xe0]
00000000003e6f48	stp	x20, x19, [sp, #0xf0]
00000000003e6f4c	stp	x29, x30, [sp, #0x100]
00000000003e6f50	add	x29, sp, #0x100
00000000003e6f54	mov	x20, x1
00000000003e6f58	mov	x19, x0
00000000003e6f5c	adrp	x8, 1470 ; 0x9a4000
00000000003e6f60	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003e6f64	ldr	x8, [x8]
00000000003e6f68	stur	x8, [x29, #-0x38]
00000000003e6f6c	ldr	x8, [x1, #0x98]
00000000003e6f70	ldr	w8, [x8]
00000000003e6f74	str	w8, [sp, #0xc]
00000000003e6f78	mov	x0, x1
00000000003e6f7c	bl	__ZNK6MolKey10GetVersionEv
00000000003e6f80	mov	x21, x0
00000000003e6f84	add	x0, x19, #0x18
00000000003e6f88	add	x8, sp, #0xc
00000000003e6f8c	str	x8, [sp, #0x18]
00000000003e6f90	adrp	x2, 1470 ; 0x9a4000
00000000003e6f94	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003e6f98	add	x19, sp, #0x18
00000000003e6f9c	add	x1, sp, #0xc
00000000003e6fa0	add	x3, sp, #0x18
00000000003e6fa4	add	x4, sp, #0x10
00000000003e6fa8	bl	__ZNSt3__16__treeINS_12__value_typeI11mstFileTypeNS_3mapIt6MolKeyNS_4lessItEENS_9allocatorINS_4pairIKtS4_EEEEEEEENS_19__map_value_compareIS2_SD_NS5_IS2_EELb1EEENS7_ISD_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSN_IJEEEEEENS8_INS_15__tree_iteratorISD_PNS_11__tree_nodeISD_PvEElEEbEERKT_DpOT0_
00000000003e6fac	add	x22, x0, #0x28
00000000003e6fb0	strh	w21, [sp, #0x18]
00000000003e6fb4	add	x19, x19, #0x8
00000000003e6fb8	mov	x0, x19
00000000003e6fbc	mov	x1, x20
00000000003e6fc0	bl	__ZN6MolKeyC1ERKS_
00000000003e6fc4	add	x1, sp, #0x18
00000000003e6fc8	add	x2, sp, #0x18
00000000003e6fcc	mov	x0, x22
00000000003e6fd0	bl	__ZNSt3__16__treeINS_12__value_typeIt6MolKeyEENS_19__map_value_compareItS3_NS_4lessItEELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsItJNS_4pairItS2_EEEEENSC_INS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000003e6fd4	mov	x0, x19
00000000003e6fd8	bl	__ZN6MolKeyD1Ev
00000000003e6fdc	ldur	x8, [x29, #-0x38]
00000000003e6fe0	adrp	x9, 1470 ; 0x9a4000
00000000003e6fe4	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003e6fe8	ldr	x9, [x9]
00000000003e6fec	cmp	x9, x8
00000000003e6ff0	b.ne	0x3e700c
00000000003e6ff4	ldp	x29, x30, [sp, #0x100]
00000000003e6ff8	ldp	x20, x19, [sp, #0xf0]
00000000003e6ffc	ldp	x22, x21, [sp, #0xe0]
00000000003e7000	ldp	x28, x27, [sp, #0xd0]
00000000003e7004	add	sp, sp, #0x110
00000000003e7008	ret
00000000003e700c	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000003e7010	mov	x20, x0
00000000003e7014	mov	x0, x19
00000000003e7018	bl	__ZN6MolKeyD1Ev
00000000003e701c	mov	x0, x20
00000000003e7020	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ClipboardMolecule::~ClipboardMolecule()`

- **符号原名**：`__ZN17ClipboardMoleculeD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：49 行

```asm
00000000003e739c	stp	x22, x21, [sp, #-0x30]!
00000000003e73a0	stp	x20, x19, [sp, #0x10]
00000000003e73a4	stp	x29, x30, [sp, #0x20]
00000000003e73a8	add	x29, sp, #0x20
00000000003e73ac	mov	x19, x0
00000000003e73b0	ldr	x0, [x0, #0x30]
00000000003e73b4	cbz	x0, 0x3e73c4
00000000003e73b8	ldr	x8, [x0]
00000000003e73bc	ldr	x8, [x8, #0x8]
00000000003e73c0	blr	x8
00000000003e73c4	str	xzr, [x19, #0x30]
00000000003e73c8	ldr	x0, [x19, #0x38]
00000000003e73cc	cbz	x0, 0x3e73dc
00000000003e73d0	ldr	x8, [x0]
00000000003e73d4	ldr	x8, [x8, #0x8]
00000000003e73d8	blr	x8
00000000003e73dc	str	xzr, [x19, #0x38]
00000000003e73e0	mov	x0, x19
00000000003e73e4	bl	__Z20csEraseMapOfPointersINSt3__13mapItP6MolStgNS0_4lessItEENS0_9allocatorINS0_4pairIKtS3_EEEEEEEvRT_
00000000003e73e8	mov	x21, x19
00000000003e73ec	ldr	x1, [x21, #0x78]!
00000000003e73f0	sub	x20, x21, #0x8
00000000003e73f4	mov	x0, x20
00000000003e73f8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000003e73fc	stp	x21, xzr, [x21, #-0x8]
00000000003e7400	str	xzr, [x21, #0x8]
00000000003e7404	mov	x0, x20
00000000003e7408	mov	x1, #0x0
00000000003e740c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000003e7410	ldursb	w8, [x21, #-0x9]
00000000003e7414	tbz	w8, #0x1f, 0x3e7420
00000000003e7418	ldr	x0, [x19, #0x58]
00000000003e741c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e7420	ldrsb	w8, [x19, #0x57]
00000000003e7424	tbz	w8, #0x1f, 0x3e7430
00000000003e7428	ldr	x0, [x19, #0x40]
00000000003e742c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e7430	add	x0, x19, #0x18
00000000003e7434	ldr	x1, [x19, #0x20]
00000000003e7438	bl	__ZNSt3__16__treeINS_12__value_typeI11mstFileTypeNS_3mapIt6MolKeyNS_4lessItEENS_9allocatorINS_4pairIKtS4_EEEEEEEENS_19__map_value_compareIS2_SD_NS5_IS2_EELb1EEENS7_ISD_EEE7destroyEPNS_11__tree_nodeISD_PvEE
00000000003e743c	ldr	x1, [x19, #0x8]
00000000003e7440	mov	x0, x19
00000000003e7444	bl	__ZNSt3__16__treeINS_12__value_typeItP6MolStgEENS_19__map_value_compareItS4_NS_4lessItEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000003e7448	mov	x0, x19
00000000003e744c	ldp	x29, x30, [sp, #0x20]
00000000003e7450	ldp	x20, x19, [sp, #0x10]
00000000003e7454	ldp	x22, x21, [sp], #0x30
00000000003e7458	ret
00000000003e745c	bl	___clang_call_terminate
```

### `ClipboardMolecule::HasKey(mstFileType, unsigned short) const`

- **符号原名**：`__ZNK17ClipboardMolecule6HasKeyE11mstFileTypet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：43 行

```asm
00000000003e7a20	add	w8, w2, #0x1
00000000003e7a24	adrp	x9, 1536 ; 0x9e7000
00000000003e7a28	add	x9, x9, #0xe86
00000000003e7a2c	and	w8, w8, #0xffff
00000000003e7a30	ldrh	w9, [x9]
00000000003e7a34	cmp	w8, #0x2
00000000003e7a38	csel	w9, w9, w2, lo
00000000003e7a3c	ldr	x10, [x0, #0x20]!
00000000003e7a40	cbz	x10, 0x3e7a78
00000000003e7a44	mov	x8, x0
00000000003e7a48	ldr	w11, [x10, #0x20]
00000000003e7a4c	add	x12, x10, #0x8
00000000003e7a50	cmp	w11, w1
00000000003e7a54	csel	x11, x12, x10, lt
00000000003e7a58	csel	x8, x8, x10, lt
00000000003e7a5c	ldr	x10, [x11]
00000000003e7a60	cbnz	x10, 0x3e7a48
00000000003e7a64	cmp	x8, x0
00000000003e7a68	b.eq	0x3e7a78
00000000003e7a6c	ldr	w10, [x8, #0x20]
00000000003e7a70	cmp	w10, w1
00000000003e7a74	b.le	0x3e7a80
00000000003e7a78	mov	w0, #0x0
00000000003e7a7c	ret
00000000003e7a80	ldr	x11, [x8, #0x30]!
00000000003e7a84	cbz	x11, 0x3e7abc
00000000003e7a88	mov	x10, x8
00000000003e7a8c	ldrh	w12, [x11, #0x20]
00000000003e7a90	add	x13, x11, #0x8
00000000003e7a94	cmp	w12, w9, uxth
00000000003e7a98	csel	x12, x13, x11, lo
00000000003e7a9c	csel	x10, x10, x11, lo
00000000003e7aa0	ldr	x11, [x12]
00000000003e7aa4	cbnz	x11, 0x3e7a8c
00000000003e7aa8	cmp	x10, x8
00000000003e7aac	b.eq	0x3e7abc
00000000003e7ab0	ldrh	w11, [x10, #0x20]
00000000003e7ab4	cmp	w11, w9, uxth
00000000003e7ab8	b.ls	0x3e7ac0
00000000003e7abc	mov	x10, x8
00000000003e7ac0	cmp	x10, x8
00000000003e7ac4	cset	w0, ne
00000000003e7ac8	ret
```

### `ClipboardMolecule::FindMolStgVersionsPresent() const`

- **符号原名**：`__ZNK17ClipboardMolecule25FindMolStgVersionsPresentEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：40 行

```asm
00000000003e7654	stp	x22, x21, [sp, #-0x30]!
00000000003e7658	stp	x20, x19, [sp, #0x10]
00000000003e765c	stp	x29, x30, [sp, #0x20]
00000000003e7660	add	x29, sp, #0x20
00000000003e7664	mov	x20, x0
00000000003e7668	mov	x19, x8
00000000003e766c	str	xzr, [x8, #0x10]
00000000003e7670	str	xzr, [x8, #0x8]!
00000000003e7674	str	x8, [x19]
00000000003e7678	ldr	x21, [x20], #0x8
00000000003e767c	cmp	x21, x20
00000000003e7680	b.eq	0x3e76cc
00000000003e7684	add	x1, x21, #0x20
00000000003e7688	mov	x0, x19
00000000003e768c	mov	x2, x1
00000000003e7690	bl	__ZNSt3__16__treeItNS_4lessItEENS_9allocatorItEEE25__emplace_unique_key_argsItJRKtEEENS_4pairINS_15__tree_iteratorItPNS_11__tree_nodeItPvEElEEbEERKT_DpOT0_
00000000003e7694	ldr	x9, [x21, #0x8]
00000000003e7698	cbz	x9, 0x3e76ac
00000000003e769c	mov	x8, x9
00000000003e76a0	ldr	x9, [x9]
00000000003e76a4	cbnz	x9, 0x3e769c
00000000003e76a8	b	0x3e76c0
00000000003e76ac	ldr	x8, [x21, #0x10]
00000000003e76b0	ldr	x9, [x8]
00000000003e76b4	cmp	x9, x21
00000000003e76b8	mov	x21, x8
00000000003e76bc	b.ne	0x3e76ac
00000000003e76c0	mov	x21, x8
00000000003e76c4	cmp	x8, x20
00000000003e76c8	b.ne	0x3e7684
00000000003e76cc	ldp	x29, x30, [sp, #0x20]
00000000003e76d0	ldp	x20, x19, [sp, #0x10]
00000000003e76d4	ldp	x22, x21, [sp], #0x30
00000000003e76d8	ret
00000000003e76dc	mov	x20, x0
00000000003e76e0	ldr	x1, [x19, #0x8]
00000000003e76e4	mov	x0, x19
00000000003e76e8	bl	__ZNSt3__16__treeItNS_4lessItEENS_9allocatorItEEE7destroyEPNS_11__tree_nodeItPvEE
00000000003e76ec	mov	x0, x20
00000000003e76f0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ClipboardMolecule::GetKey(mstFileType, unsigned short) const`

- **符号原名**：`__ZNK17ClipboardMolecule6GetKeyE11mstFileTypet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：40 行

```asm
00000000003e82bc	sub	sp, sp, #0x40
00000000003e82c0	stp	x20, x19, [sp, #0x20]
00000000003e82c4	stp	x29, x30, [sp, #0x30]
00000000003e82c8	add	x29, sp, #0x30
00000000003e82cc	mov	x19, x0
00000000003e82d0	str	w1, [sp, #0xc]
00000000003e82d4	strh	w2, [sp, #0xa]
00000000003e82d8	add	w8, w2, #0x1
00000000003e82dc	and	w8, w8, #0xffff
00000000003e82e0	cmp	w8, #0x1
00000000003e82e4	b.hi	0x3e82f8
00000000003e82e8	adrp	x8, 1535 ; 0x9e7000
00000000003e82ec	add	x8, x8, #0xe86
00000000003e82f0	ldrh	w2, [x8]
00000000003e82f4	strh	w2, [sp, #0xa]
00000000003e82f8	mov	x0, x19
00000000003e82fc	bl	__ZNK17ClipboardMolecule14MakeKeyFromMolE11mstFileTypet
00000000003e8300	add	x0, x19, #0x18
00000000003e8304	add	x8, sp, #0xc
00000000003e8308	str	x8, [sp, #0x18]
00000000003e830c	adrp	x19, 1468 ; 0x9a4000
00000000003e8310	ldr	x19, [x19, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003e8314	add	x1, sp, #0xc
00000000003e8318	add	x3, sp, #0x18
00000000003e831c	add	x4, sp, #0x10
00000000003e8320	mov	x2, x19
00000000003e8324	bl	__ZNSt3__16__treeINS_12__value_typeI11mstFileTypeNS_3mapIt6MolKeyNS_4lessItEENS_9allocatorINS_4pairIKtS4_EEEEEEEENS_19__map_value_compareIS2_SD_NS5_IS2_EELb1EEENS7_ISD_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSN_IJEEEEEENS8_INS_15__tree_iteratorISD_PNS_11__tree_nodeISD_PvEElEEbEERKT_DpOT0_
00000000003e8328	add	x0, x0, #0x28
00000000003e832c	add	x8, sp, #0xa
00000000003e8330	str	x8, [sp, #0x18]
00000000003e8334	add	x1, sp, #0xa
00000000003e8338	add	x3, sp, #0x18
00000000003e833c	add	x4, sp, #0x10
00000000003e8340	mov	x2, x19
00000000003e8344	bl	__ZNSt3__16__treeINS_12__value_typeIt6MolKeyEENS_19__map_value_compareItS3_NS_4lessItEELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsItJRKNS_21piecewise_construct_tENS_5tupleIJRKtEEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000003e8348	add	x0, x0, #0x28
00000000003e834c	ldp	x29, x30, [sp, #0x30]
00000000003e8350	ldp	x20, x19, [sp, #0x20]
00000000003e8354	add	sp, sp, #0x40
00000000003e8358	ret
```

### `ClipboardMolecule::GetVersion() const`

- **符号原名**：`__ZNK17ClipboardMolecule10GetVersionEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
00000000003e68ec	sub	sp, sp, #0x40
00000000003e68f0	stp	x20, x19, [sp, #0x20]
00000000003e68f4	stp	x29, x30, [sp, #0x30]
00000000003e68f8	add	x29, sp, #0x30
00000000003e68fc	add	x19, sp, #0x8
00000000003e6900	add	x8, sp, #0x8
00000000003e6904	bl	__ZNK17ClipboardMolecule25FindMolStgVersionsPresentEv
00000000003e6908	ldp	x1, x8, [sp, #0x10]
00000000003e690c	cbz	x8, 0x3e6928
00000000003e6910	cbz	x1, 0x3e6934
00000000003e6914	mov	x9, x1
00000000003e6918	mov	x8, x9
00000000003e691c	ldr	x9, [x9, #0x8]
00000000003e6920	cbnz	x9, 0x3e6918
00000000003e6924	b	0x3e694c
00000000003e6928	adrp	x8, 1537 ; 0x9e7000
00000000003e692c	add	x8, x8, #0xe86
00000000003e6930	b	0x3e6950
00000000003e6934	add	x9, x19, #0x8
00000000003e6938	ldr	x8, [x9, #0x10]
00000000003e693c	ldr	x10, [x8]
00000000003e6940	cmp	x10, x9
00000000003e6944	mov	x9, x8
00000000003e6948	b.eq	0x3e6938
00000000003e694c	add	x8, x8, #0x1a
00000000003e6950	ldrh	w19, [x8]
00000000003e6954	add	x0, sp, #0x8
00000000003e6958	bl	__ZNSt3__16__treeItNS_4lessItEENS_9allocatorItEEE7destroyEPNS_11__tree_nodeItPvEE
00000000003e695c	mov	x0, x19
00000000003e6960	ldp	x29, x30, [sp, #0x30]
00000000003e6964	ldp	x20, x19, [sp, #0x20]
00000000003e6968	add	sp, sp, #0x40
00000000003e696c	ret
```

### `ClipboardMolecule::TakeOwnership(ccMoleculeOrReaction*&, MolStg*&)`

- **符号原名**：`__ZN17ClipboardMolecule13TakeOwnershipERP20ccMoleculeOrReactionRP6MolStg`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
00000000003e7acc	stp	x20, x19, [sp, #-0x20]!
00000000003e7ad0	stp	x29, x30, [sp, #0x10]
00000000003e7ad4	add	x29, sp, #0x10
00000000003e7ad8	ldr	x8, [x0, #0x30]
00000000003e7adc	str	x8, [x1]
00000000003e7ae0	str	xzr, [x0, #0x30]
00000000003e7ae4	str	xzr, [x2]
00000000003e7ae8	ldr	x8, [x0, #0x10]
00000000003e7aec	cbz	x8, 0x3e7b40
00000000003e7af0	mov	x8, x0
00000000003e7af4	ldr	x9, [x8, #0x8]!
00000000003e7af8	cbz	x9, 0x3e7b0c
00000000003e7afc	mov	x19, x9
00000000003e7b00	ldr	x9, [x9, #0x8]
00000000003e7b04	cbnz	x9, 0x3e7afc
00000000003e7b08	b	0x3e7b20
00000000003e7b0c	ldr	x19, [x8, #0x10]
00000000003e7b10	ldr	x9, [x19]
00000000003e7b14	cmp	x9, x8
00000000003e7b18	mov	x8, x19
00000000003e7b1c	b.eq	0x3e7b0c
00000000003e7b20	ldr	x8, [x19, #0x28]
00000000003e7b24	str	x8, [x2]
00000000003e7b28	mov	x1, x19
00000000003e7b2c	bl	__ZNSt3__16__treeINS_12__value_typeItP6MolStgEENS_19__map_value_compareItS4_NS_4lessItEELb1EEENS_9allocatorIS4_EEE21__remove_node_pointerEPNS_11__tree_nodeIS4_PvEE
00000000003e7b30	mov	x0, x19
00000000003e7b34	ldp	x29, x30, [sp, #0x10]
00000000003e7b38	ldp	x20, x19, [sp], #0x20
00000000003e7b3c	b	0x889280 ; symbol stub for: __ZdlPv
00000000003e7b40	ldp	x29, x30, [sp, #0x10]
00000000003e7b44	ldp	x20, x19, [sp], #0x20
00000000003e7b48	ret
```

### `ClipboardMolecule::FindData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)`

- **符号原名**：`__ZN17ClipboardMolecule8FindDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERS6_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
00000000003e8674	stp	x22, x21, [sp, #-0x30]!
00000000003e8678	stp	x20, x19, [sp, #0x10]
00000000003e867c	stp	x29, x30, [sp, #0x20]
00000000003e8680	add	x29, sp, #0x20
00000000003e8684	mov	x19, x2
00000000003e8688	mov	x21, x0
00000000003e868c	add	x0, x0, #0x70
00000000003e8690	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
00000000003e8694	mov	x20, x0
00000000003e8698	add	x21, x21, #0x78
00000000003e869c	cmp	x21, x0
00000000003e86a0	b.eq	0x3e86b4
00000000003e86a4	add	x1, x20, #0x38
00000000003e86a8	mov	x0, x19
00000000003e86ac	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000003e86b0	b	0x3e86d4
00000000003e86b4	ldrsb	w8, [x19, #0x17]
00000000003e86b8	tbnz	w8, #0x1f, 0x3e86c8
00000000003e86bc	strb	wzr, [x19]
00000000003e86c0	strb	wzr, [x19, #0x17]
00000000003e86c4	b	0x3e86d4
00000000003e86c8	ldr	x8, [x19]
00000000003e86cc	strb	wzr, [x8]
00000000003e86d0	str	xzr, [x19, #0x8]
00000000003e86d4	cmp	x21, x20
00000000003e86d8	cset	w0, ne
00000000003e86dc	ldp	x29, x30, [sp, #0x20]
00000000003e86e0	ldp	x20, x19, [sp, #0x10]
00000000003e86e4	ldp	x22, x21, [sp], #0x30
00000000003e86e8	ret
```

### `ClipboardMolecule::AddData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN17ClipboardMolecule7AddDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000003e8120	sub	sp, sp, #0x50
00000000003e8124	stp	x20, x19, [sp, #0x30]
00000000003e8128	stp	x29, x30, [sp, #0x40]
00000000003e812c	add	x29, sp, #0x40
00000000003e8130	add	x19, x0, #0x70
00000000003e8134	mov	x0, sp
00000000003e8138	bl	__ZNSt3__14pairINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES6_EC2B8ue170006ILb1ELPv0EEERKS6_SB_
00000000003e813c	mov	x1, sp
00000000003e8140	mov	x2, sp
00000000003e8144	mov	x0, x19
00000000003e8148	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JNS_4pairIS7_S7_EEEEENSG_INS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000003e814c	ldrsb	w8, [sp, #0x2f]
00000000003e8150	tbz	w8, #0x1f, 0x3e815c
00000000003e8154	ldr	x0, [sp, #0x18]
00000000003e8158	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e815c	ldrsb	w8, [sp, #0x17]
00000000003e8160	tbz	w8, #0x1f, 0x3e816c
00000000003e8164	ldr	x0, [sp]
00000000003e8168	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e816c	ldp	x29, x30, [sp, #0x40]
00000000003e8170	ldp	x20, x19, [sp, #0x30]
00000000003e8174	add	sp, sp, #0x50
00000000003e8178	ret
00000000003e817c	mov	x19, x0
00000000003e8180	mov	x0, sp
00000000003e8184	bl	__ZNSt3__14pairINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES6_ED1Ev
00000000003e8188	mov	x0, x19
00000000003e818c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ClipboardMolecule::GetLatestMolStg() const`

- **符号原名**：`__ZNK17ClipboardMolecule15GetLatestMolStgEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
00000000003e7610	ldr	x8, [x0, #0x10]
00000000003e7614	cbz	x8, 0x3e764c
00000000003e7618	ldr	x9, [x0, #0x8]!
00000000003e761c	cbz	x9, 0x3e7630
00000000003e7620	mov	x8, x9
00000000003e7624	ldr	x9, [x9, #0x8]
00000000003e7628	cbnz	x9, 0x3e7620
00000000003e762c	b	0x3e7644
00000000003e7630	ldr	x8, [x0, #0x10]
00000000003e7634	ldr	x9, [x8]
00000000003e7638	cmp	x9, x0
00000000003e763c	mov	x0, x8
00000000003e7640	b.eq	0x3e7630
00000000003e7644	ldr	x0, [x8, #0x28]
00000000003e7648	ret
00000000003e764c	mov	x0, #0x0
00000000003e7650	ret
```

### `ClipboardMolecule::RemoveAllData()`

- **符号原名**：`__ZN17ClipboardMolecule13RemoveAllDataEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
00000000003e74f0	stp	x20, x19, [sp, #-0x20]!
00000000003e74f4	stp	x29, x30, [sp, #0x10]
00000000003e74f8	add	x29, sp, #0x10
00000000003e74fc	mov	x19, x0
00000000003e7500	ldr	x1, [x19, #0x78]!
00000000003e7504	sub	x0, x19, #0x8
00000000003e7508	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000003e750c	stp	x19, xzr, [x19, #-0x8]
00000000003e7510	str	xzr, [x19, #0x8]
00000000003e7514	ldp	x29, x30, [sp, #0x10]
00000000003e7518	ldp	x20, x19, [sp], #0x20
00000000003e751c	ret
```

### `ClipboardMolecule::InitializeFromMolecule(ccMoleculeOrReaction*, unsigned short)`

- **符号原名**：`__ZN17ClipboardMolecule22InitializeFromMoleculeEP20ccMoleculeOrReactiont`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
00000000003e711c	str	x1, [x0, #0x30]
00000000003e7120	ldr	x8, [x1]
00000000003e7124	ldr	x3, [x8, #0x60]
00000000003e7128	mov	x0, x1
00000000003e712c	mov	w1, #0x2
00000000003e7130	mov	w2, #0x20
00000000003e7134	br	x3
```

### `ClipboardMolecule::GetMolWeight() const`

- **符号原名**：`__ZNK17ClipboardMolecule12GetMolWeightEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
00000000003e82a0	stp	x29, x30, [sp, #-0x10]!
00000000003e82a4	mov	x29, sp
00000000003e82a8	bl	__ZNK17ClipboardMolecule13GetMolFormulaEv
00000000003e82ac	bl	__ZNK2cs19csFormulaProperties12GetMolWeightEv
00000000003e82b0	ldp	d0, d1, [x0]
00000000003e82b4	ldp	x29, x30, [sp], #0x10
00000000003e82b8	ret
```

