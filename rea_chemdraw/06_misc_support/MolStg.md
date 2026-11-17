# 类反汇编规范：`MolStg`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：26

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MolStg::PackStructure_Cc_Pre66(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, int, bool, bool, bool) const` | 1951 | Complex |
| `MolStg::MolStg(ccMoleculeOrReaction const*, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>&, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>&, unsigned short, unsigned short, int, unsigned int)` | 1 | Trivial/Inline |
| `MolStg::PackStructure(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, int, bool, bool, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>*, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>*) const` | 501 | Complex |
| `MolStg::~MolStg()` | 1 | Trivial/Inline |
| `MolStg::PackAtomNumbers(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, std::__1::vector<unsigned short, std::__1::allocator<unsigned short>> const&) const` | 93 | Complex |
| `MolStg::PackCoordinates(std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const` | 118 | Complex |
| `MolStg::PackRxnInfo_Cc(std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const` | 52 | Complex |
| `MolStg::UnpackAtomNumbers(std::__1::vector<unsigned short, std::__1::allocator<unsigned short>>&)` | 73 | Complex |
| `MolStg::UnpackRxnInfo_Cc(unsigned short)` | 125 | Complex |
| `MolStg::MolStg()` | 25 | Medium |
| `MolStg::Init()` | 3 | Trivial/Inline |
| `MolStg::MolStg()` | 25 | Medium |
| `MolStg::MolStg(ccMoleculeOrReaction const*, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>&, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>&, unsigned short, unsigned short, int, unsigned int)` | 55 | Complex |
| `MolStg::UseMol(ccMoleculeOrReaction const*, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>&, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>&, unsigned short, unsigned short, int, unsigned int)` | 22 | Medium |
| `MolStg::~MolStg()` | 22 | Medium |
| `MolStg::ZeroArrays_Mst()` | 2 | Trivial/Inline |
| `MolStg::UnpackStructure(char const*, int, int, int, ccErr**)` | 81 | Complex |
| `MolStg::UnpackStructure_Priv(char const*, int, int, int)` | 2139 | Complex |
| `MolStg::Serialize(void const*, int, unsigned short*)` | 8 | Medium |
| `MolStg::Serialize(std::__1::basic_istream<char, std::__1::char_traits<char>>&, unsigned short*)` | 70 | Complex |
| `MolStg::Serialize(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, bool, bool) const` | 95 | Complex |
| `MolStg::DateWritten(csCompactTime&) const` | 18 | Medium |
| `MolStg::DateWritten(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*) const` | 38 | Complex |
| `MolStg::Dump(std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const` | 28 | Medium |
| `MolStg::Dump() const` | 67 | Complex |
| `MolStg::SetHive(csHive*)` | 11 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MolStg::UnpackStructure_Priv(char const*, int, int, int)`

- **符号原名**：`__ZN6MolStg20UnpackStructure_PrivEPKciii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：2139 行

```asm
00000000000aeaa8	stp	x28, x27, [sp, #-0x60]!
00000000000aeaac	stp	x26, x25, [sp, #0x10]
00000000000aeab0	stp	x24, x23, [sp, #0x20]
00000000000aeab4	stp	x22, x21, [sp, #0x30]
00000000000aeab8	stp	x20, x19, [sp, #0x40]
00000000000aeabc	stp	x29, x30, [sp, #0x50]
00000000000aeac0	add	x29, sp, #0x50
00000000000aeac4	mov	w9, #0x16f0
00000000000aeac8	adrp	x16, 2294 ; 0x9a4000
00000000000aeacc	ldr	x16, [x16, #0xb50] ; literal pool symbol address: ___chkstk_darwin
00000000000aead0	blr	x16
00000000000aead4	sub	sp, sp, #0x1, lsl #12
00000000000aead8	sub	sp, sp, #0x6f0
00000000000aeadc	mov	x22, x4
00000000000aeae0	mov	x21, x3
00000000000aeae4	mov	x23, x2
00000000000aeae8	mov	x20, x1
00000000000aeaec	mov	x19, x0
00000000000aeaf0	adrp	x8, 2294 ; 0x9a4000
00000000000aeaf4	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000000aeaf8	ldr	x8, [x8]
00000000000aeafc	stur	x8, [x29, #-0x60]
00000000000aeb00	adrp	x8, 2375 ; 0x9f5000
00000000000aeb04	str	wzr, [x8, #0x26c]
00000000000aeb08	adrp	x8, 2375 ; 0x9f5000
00000000000aeb0c	str	wzr, [x8, #0x268]
00000000000aeb10	and	w0, w3, #0xffff
00000000000aeb14	bl	__ZN16ccAbasTargetInfo24ThrowIfUnreadableVersionEt
00000000000aeb18	str	wzr, [x19, #0x814]
00000000000aeb1c	ldrh	w8, [x19, #0x730]
00000000000aeb20	adrp	x25, 2319 ; 0x9bd000
00000000000aeb24	add	x25, x25, #0x880
00000000000aeb28	cmp	w8, #0x42
00000000000aeb2c	b.lo	0xaec6c
00000000000aeb30	mov	w8, #0x1
00000000000aeb34	str	w8, [sp, #0x310]
00000000000aeb38	strb	wzr, [sp, #0x314]
00000000000aeb3c	str	xzr, [sp, #0x320]
00000000000aeb40	str	x20, [sp, #0x318]
00000000000aeb44	add	x8, x20, w23, uxtw
00000000000aeb48	str	x20, [sp, #0x328]
00000000000aeb4c	str	x8, [sp, #0x338]
00000000000aeb50	add	x8, x25, #0x10
00000000000aeb54	str	xzr, [sp, #0x308]
00000000000aeb58	str	x8, [sp, #0x300]
00000000000aeb5c	ldr	w8, [x20], #0x4
00000000000aeb60	str	x20, [sp, #0x330]
00000000000aeb64	str	w8, [x19, #0x810]
00000000000aeb68	cmp	w22, #0x1
00000000000aeb6c	b.lt	0xaeb84
00000000000aeb70	cmp	w8, w22
00000000000aeb74	b.eq	0xaeb84
00000000000aeb78	adrp	x0, 2154 ; 0x918000
00000000000aeb7c	add	x0, x0, #0x871 ; literal pool for: "ID on file does not match expected"
00000000000aeb80	bl	__ZN5ccErr5ThrowEPKcz
00000000000aeb84	add	x0, sp, #0x300
00000000000aeb88	mov	x1, #0x0
00000000000aeb8c	bl	__ZN14csBinaryStream10ReadLengthEPi
00000000000aeb90	mov	x20, x0
00000000000aeb94	ldr	x8, [sp, #0x330]
00000000000aeb98	ldr	x9, [sp, #0x328]
00000000000aeb9c	sub	x22, x8, x9
00000000000aeba0	add	x1, x9, w22, sxtw
00000000000aeba4	and	w5, w21, #0xffff
00000000000aeba8	mov	x0, x19
00000000000aebac	mov	x2, x20
00000000000aebb0	mov	w3, #0x1
00000000000aebb4	mov	w4, #0x1
00000000000aebb8	mov	w6, #0x20
00000000000aebbc	bl	__ZN16ccAbasTargetInfo12Serialize_inEPKvibbtPP5ccErr
00000000000aebc0	add	w8, w20, w22
00000000000aebc4	ldr	x9, [sp, #0x328]
00000000000aebc8	add	x8, x9, w8, sxtw
00000000000aebcc	str	x8, [sp, #0x330]
00000000000aebd0	adrp	x1, 2154 ; 0x918000
00000000000aebd4	add	x1, x1, #0x844 ; literal pool for: "SCt"
00000000000aebd8	add	x0, sp, #0x340
00000000000aebdc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000aebe0	add	x0, sp, #0x300
00000000000aebe4	add	x1, sp, #0x340
00000000000aebe8	bl	__ZN14csBinaryStream4MarkERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000aebec	ldrsb	w8, [sp, #0x357]
00000000000aebf0	tbz	w8, #0x1f, 0xaebfc
00000000000aebf4	ldr	x0, [sp, #0x340]
00000000000aebf8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000aebfc	add	x0, sp, #0x340
00000000000aec00	mov	w1, #-0x1
00000000000aec04	bl	__ZN5ccSetC1Ei
00000000000aec08	add	x0, sp, #0x138
00000000000aec0c	mov	w1, #-0x1
00000000000aec10	bl	__ZN5ccSetC1Ei
00000000000aec14	add	x0, sp, #0x340
00000000000aec18	add	x1, sp, #0x300
00000000000aec1c	mov	w2, #0x1
00000000000aec20	bl	__ZN5ccSet9SerializeER14csBinaryStreamb
00000000000aec24	add	x0, sp, #0x138
00000000000aec28	add	x1, sp, #0x300
00000000000aec2c	mov	w2, #0x1
00000000000aec30	bl	__ZN5ccSet9SerializeER14csBinaryStreamb
00000000000aec34	add	x0, sp, #0x340
00000000000aec38	mov	w1, #-0x1
00000000000aec3c	bl	__ZNK5ccSet7NextMemEi
00000000000aec40	mov	x1, x0
00000000000aec44	cmn	w1, #0x1
00000000000aec48	b.eq	0xaed18
00000000000aec4c	ldr	x8, [x19, #0x460]
00000000000aec50	ldr	w9, [x8, w1, sxtw #2]
00000000000aec54	orr	w9, w9, #0x2
00000000000aec58	str	w9, [x8, w1, sxtw #2]
00000000000aec5c	add	x0, sp, #0x340
00000000000aec60	bl	__ZNK5ccSet7NextMemEi
00000000000aec64	mov	x1, x0
00000000000aec68	b	0xaec44
00000000000aec6c	str	x20, [x19, #0x7b8]
00000000000aec70	str	x20, [x19, #0x800]
00000000000aec74	strh	w21, [x19, #0x7b0]
00000000000aec78	strb	wzr, [x19, #0x7b2]
00000000000aec7c	mov	x10, x20
00000000000aec80	ldr	w9, [x10], #0x4
00000000000aec84	str	x10, [x19, #0x7b8]
00000000000aec88	str	w9, [x19, #0x810]
00000000000aec8c	cmp	w22, #0x1
00000000000aec90	b.lt	0xaecac
00000000000aec94	cmp	w9, w22
00000000000aec98	b.eq	0xaecac
00000000000aec9c	adrp	x0, 2154 ; 0x918000
00000000000aeca0	add	x0, x0, #0x871 ; literal pool for: "ID on file does not match expected"
00000000000aeca4	bl	__ZN5ccErr5ThrowEPKcz
00000000000aeca8	ldrh	w8, [x19, #0x730]
00000000000aecac	add	x24, x19, #0x7b8
00000000000aecb0	cmp	w8, #0x31
00000000000aecb4	b.hi	0xaecc4
00000000000aecb8	ldr	x8, [x24]
00000000000aecbc	add	x8, x8, #0x2
00000000000aecc0	str	x8, [x24]
00000000000aecc4	add	x0, x19, #0x818
00000000000aecc8	str	x0, [sp, #0xf8]
00000000000aeccc	bl	__Z13DeleteAndNullI6csHiveEvRPT_
00000000000aecd0	strb	wzr, [x19, #0x458]
00000000000aecd4	ldr	x8, [x19, #0x440]
00000000000aecd8	str	x8, [x19, #0x448]
00000000000aecdc	add	x0, x19, #0x3b0
00000000000aece0	str	x0, [sp, #0xb0]
00000000000aece4	bl	__Z13DeleteAndNullI13ccRGroupTableEvRPT_
00000000000aece8	strh	w21, [x19, #0x7b0]
00000000000aecec	strb	wzr, [x19, #0x7b2]
00000000000aecf0	ldrh	w22, [x19, #0x730]
00000000000aecf4	cmp	w22, #0x8
00000000000aecf8	b.lo	0xaee64
00000000000aecfc	ldr	x8, [x24]
00000000000aed00	ldrb	w9, [x8], #0x1
00000000000aed04	str	x8, [x24]
00000000000aed08	mov	w10, #0x63
00000000000aed0c	cmp	w9, #0x63
00000000000aed10	csel	w9, w9, w10, lo
00000000000aed14	b	0xaee84
00000000000aed18	add	x0, sp, #0x138
00000000000aed1c	mov	w1, #-0x1
00000000000aed20	bl	__ZNK5ccSet7NextMemEi
00000000000aed24	mov	x1, x0
00000000000aed28	cmn	w1, #0x1
00000000000aed2c	b.eq	0xaed50
00000000000aed30	ldr	x8, [x19, #0x478]
00000000000aed34	ldr	w9, [x8, w1, sxtw #2]
00000000000aed38	orr	w9, w9, #0x2
00000000000aed3c	str	w9, [x8, w1, sxtw #2]
00000000000aed40	add	x0, sp, #0x138
00000000000aed44	bl	__ZNK5ccSet7NextMemEi
00000000000aed48	mov	x1, x0
00000000000aed4c	b	0xaed28
00000000000aed50	ldr	x8, [sp, #0x300]
00000000000aed54	ldr	x8, [x8, #0x30]
00000000000aed58	add	x0, sp, #0x300
00000000000aed5c	add	x1, sp, #0x2e8
00000000000aed60	mov	w2, #0x1
00000000000aed64	blr	x8
00000000000aed68	ldrb	w8, [sp, #0x2e8]
00000000000aed6c	cbz	w8, 0xaed7c
00000000000aed70	ldr	x0, [x19, #0x818]
00000000000aed74	add	x1, sp, #0x300
00000000000aed78	bl	__ZN6csHive9SerializeER14csBinaryStream
00000000000aed7c	ldr	x8, [sp, #0x300]
00000000000aed80	ldr	x8, [x8, #0x30]
00000000000aed84	add	x0, sp, #0x300
00000000000aed88	add	x1, sp, #0x2e8
00000000000aed8c	mov	w2, #0x4
00000000000aed90	blr	x8
00000000000aed94	ldr	w8, [sp, #0x2e8]
00000000000aed98	str	w8, [x19, #0x814]
00000000000aed9c	ldr	x8, [sp, #0x300]
00000000000aeda0	ldr	x8, [x8, #0x30]
00000000000aeda4	add	x0, sp, #0x300
00000000000aeda8	add	x1, sp, #0x2e8
00000000000aedac	mov	w2, #0x1
00000000000aedb0	blr	x8
00000000000aedb4	ldrb	w8, [sp, #0x2e8]
00000000000aedb8	cmp	w8, #0x3e
00000000000aedbc	b.eq	0xaee04
00000000000aedc0	ldrh	w20, [x19, #0x730]
00000000000aedc4	ldrsw	x21, [x19, #0x810]
00000000000aedc8	adrp	x1, 2154 ; 0x918000
00000000000aedcc	add	x1, x1, #0x894 ; literal pool for: "(TS)"
00000000000aedd0	add	x0, sp, #0x2e8
00000000000aedd4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000aedd8	ldr	w8, [sp, #0x330]
00000000000aeddc	ldr	w9, [sp, #0x328]
00000000000aede0	sub	w3, w8, w9
00000000000aede4	add	x2, sp, #0x2e8
00000000000aede8	mov	x0, x20
00000000000aedec	mov	x1, x21
00000000000aedf0	bl	__ZL23Unpack_ThrowCorrupt_MsttlRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEi
00000000000aedf4	ldrsb	w8, [sp, #0x2ff]
00000000000aedf8	tbz	w8, #0x1f, 0xaee04
00000000000aedfc	ldr	x0, [sp, #0x2e8]
00000000000aee00	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000aee04	add	x8, sp, #0x300
00000000000aee08	add	x20, x8, #0x8
00000000000aee0c	add	x21, x8, #0x20
00000000000aee10	ldr	w8, [sp, #0x330]
00000000000aee14	ldr	w9, [sp, #0x328]
00000000000aee18	sub	w8, w8, w9
00000000000aee1c	str	w8, [x19, #0x820]
00000000000aee20	add	x0, sp, #0x138
00000000000aee24	bl	__ZN5ccSetD1Ev
00000000000aee28	add	x0, sp, #0x340
00000000000aee2c	bl	__ZN5ccSetD1Ev
00000000000aee30	adrp	x8, 2319 ; 0x9bd000
00000000000aee34	add	x8, x8, #0x948
00000000000aee38	add	x8, x8, #0x10
00000000000aee3c	str	x8, [sp, #0x300]
00000000000aee40	mov	x0, x21
00000000000aee44	bl	__Z13DeleteAndNullINSt3__16vectorIcNS0_9allocatorIcEEEEEvRPT_
00000000000aee48	adrp	x8, 2319 ; 0x9bd000
00000000000aee4c	add	x8, x8, #0x9b8
00000000000aee50	add	x8, x8, #0x10
00000000000aee54	str	x8, [sp, #0x300]
00000000000aee58	mov	x0, x20
00000000000aee5c	bl	__Z13DeleteAndNullINSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiNS0_4lessIS7_EENS5_INS0_4pairIKS7_iEEEEEEEvRPT_
00000000000aee60	b	0xb076c
00000000000aee64	bl	__Z27GetKCCMstVersionLatestMajorv
00000000000aee68	adrp	x8, 2375 ; 0x9f5000
00000000000aee6c	add	x8, x8, #0xe30
00000000000aee70	ldrb	w8, [x8]
00000000000aee74	mov	w9, #0x63
00000000000aee78	cmp	w0, w22
00000000000aee7c	csel	w9, w8, w9, eq
00000000000aee80	ldr	x8, [x24]
00000000000aee84	strh	w21, [x19, #0x730]
00000000000aee88	strb	w9, [x19, #0x732]
00000000000aee8c	strh	w21, [x19, #0x7b0]
; ... (truncated 1889 instructions)
```

### `MolStg::PackStructure_Cc_Pre66(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, int, bool, bool, bool) const`

- **符号原名**：`__ZNK6MolStg22PackStructure_Cc_Pre66ERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEibbb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1951 行

```asm
00000000000ab8b8	stp	x28, x27, [sp, #-0x60]!
00000000000ab8bc	stp	x26, x25, [sp, #0x10]
00000000000ab8c0	stp	x24, x23, [sp, #0x20]
00000000000ab8c4	stp	x22, x21, [sp, #0x30]
00000000000ab8c8	stp	x20, x19, [sp, #0x40]
00000000000ab8cc	stp	x29, x30, [sp, #0x50]
00000000000ab8d0	add	x29, sp, #0x50
00000000000ab8d4	sub	sp, sp, #0xb00
00000000000ab8d8	mov	x22, x5
00000000000ab8dc	str	w3, [sp]
00000000000ab8e0	mov	x19, x1
00000000000ab8e4	mov	x20, x0
00000000000ab8e8	adrp	x8, 2297 ; 0x9a4000
00000000000ab8ec	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000000ab8f0	ldr	x8, [x8]
00000000000ab8f4	stur	x8, [x29, #-0x60]
00000000000ab8f8	ldrh	w8, [x0, #0x730]
00000000000ab8fc	ldrb	w9, [x0, #0x732]
00000000000ab900	add	x27, x0, #0x730
00000000000ab904	strh	w8, [x0, #0x7b0]
00000000000ab908	strb	w9, [x0, #0x7b2]
00000000000ab90c	cmp	w8, #0x2f
00000000000ab910	b.ne	0xab920
00000000000ab914	mov	w0, #0x2f
00000000000ab918	bl	__ZN16ccAbasTargetInfo24ThrowIfUnreadableVersionEt
00000000000ab91c	ldrh	w8, [x27]
00000000000ab920	cmp	w8, #0x8
00000000000ab924	b.lo	0xab940
00000000000ab928	ldrb	w8, [x20, #0x732]
00000000000ab92c	strb	w8, [sp, #0x2c8]
00000000000ab930	add	x1, sp, #0x2c8
00000000000ab934	mov	x0, x19
00000000000ab938	mov	w2, #0x1
00000000000ab93c	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000000ab940	add	x1, x20, #0x45c
00000000000ab944	add	x0, sp, #0x2c0
00000000000ab948	bl	__ZN10ccMolFlagsC1ERKS_
00000000000ab94c	ldrh	w1, [x20, #0x2]
00000000000ab950	add	x0, sp, #0x268
00000000000ab954	bl	__ZN5ccSetC1Ei
00000000000ab958	ldrh	w1, [x20, #0x2]
00000000000ab95c	add	x0, sp, #0x210
00000000000ab960	bl	__ZN5ccSetC1Ei
00000000000ab964	ldrh	w1, [x20]
00000000000ab968	add	x0, sp, #0x1b8
00000000000ab96c	bl	__ZN5ccSetC1Ei
00000000000ab970	ldrh	w8, [x20, #0x2]
00000000000ab974	cbz	w8, 0xab9b4
00000000000ab978	mov	w21, #0x0
00000000000ab97c	mov	x0, x20
00000000000ab980	mov	x1, x21
00000000000ab984	bl	__ZNK16ccAbasTargetInfo17GetBondsStereo_STEi
00000000000ab988	sub	w8, w0, #0x1
00000000000ab98c	cmp	w8, #0x1
00000000000ab990	b.hi	0xab9a4
00000000000ab994	add	x0, sp, #0x268
00000000000ab998	mov	x1, x21
00000000000ab99c	mov	w2, #0x1
00000000000ab9a0	bl	__ZN5ccSet6SetMemEib
00000000000ab9a4	add	w21, w21, #0x1
00000000000ab9a8	ldrh	w8, [x20, #0x2]
00000000000ab9ac	cmp	w21, w8
00000000000ab9b0	b.lo	0xab97c
00000000000ab9b4	ldrh	w8, [x20]
00000000000ab9b8	strh	w8, [sp, #0x2c8]
00000000000ab9bc	add	x1, sp, #0x2c8
00000000000ab9c0	mov	x0, x19
00000000000ab9c4	mov	w2, #0x2
00000000000ab9c8	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000000ab9cc	ldrh	w8, [x20, #0x2]
00000000000ab9d0	strh	w8, [sp, #0x2c8]
00000000000ab9d4	add	x1, sp, #0x2c8
00000000000ab9d8	mov	x0, x19
00000000000ab9dc	mov	w2, #0x2
00000000000ab9e0	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000000ab9e4	ldrb	w9, [x20, #0xf8]
00000000000ab9e8	ldr	w8, [sp, #0x2c0]
00000000000ab9ec	cbz	w9, 0xab9f8
00000000000ab9f0	orr	w8, w8, #0x40
00000000000ab9f4	str	w8, [sp, #0x2c0]
00000000000ab9f8	strh	w8, [sp, #0x2c8]
00000000000ab9fc	add	x1, sp, #0x2c8
00000000000aba00	mov	x0, x19
00000000000aba04	mov	w2, #0x2
00000000000aba08	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000000aba0c	ldrb	w8, [x20, #0xf8]
00000000000aba10	cbz	w8, 0xaba38
00000000000aba14	ldrh	w8, [x27]
00000000000aba18	cmp	w8, #0x6
00000000000aba1c	b.lo	0xaba38
00000000000aba20	ldrh	w8, [x20, #0xfa]
00000000000aba24	strh	w8, [sp, #0x2c8]
00000000000aba28	add	x1, sp, #0x2c8
00000000000aba2c	mov	x0, x19
00000000000aba30	mov	w2, #0x2
00000000000aba34	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000000aba38	ldrsb	w8, [x20, #0x72f]
00000000000aba3c	tbnz	w8, #0x1f, 0xaba4c
00000000000aba40	and	x8, x8, #0xff
00000000000aba44	cbnz	x8, 0xaba54
00000000000aba48	b	0xaba84
00000000000aba4c	ldr	x8, [x20, #0x720]
00000000000aba50	cbz	x8, 0xaba84
00000000000aba54	ldrh	w8, [x27]
00000000000aba58	cmp	w8, #0x25
00000000000aba5c	b.lo	0xaba84
00000000000aba60	mov	w8, #0x22
00000000000aba64	strh	w8, [sp, #0x2c8]
00000000000aba68	add	x1, sp, #0x2c8
00000000000aba6c	mov	x0, x19
00000000000aba70	mov	w2, #0x2
00000000000aba74	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000000aba78	add	x2, x20, #0x718
00000000000aba7c	mov	x1, x19
00000000000aba80	bl	__ZNK17ccAdHocSerializer11Pack_stringERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEERKNS0_12basic_stringIcS3_NS0_9allocatorIcEEEE
00000000000aba84	str	w22, [sp, #0x4]
00000000000aba88	add	x8, x20, #0x7b0
00000000000aba8c	str	x8, [sp, #0x60]
00000000000aba90	ldrh	w8, [x20]
00000000000aba94	cbz	w8, 0xac728
00000000000aba98	mov	x24, #0x0
00000000000aba9c	add	x22, x20, #0x370
00000000000abaa0	add	x8, sp, #0x1a0
00000000000abaa4	add	x9, x8, #0x8
00000000000abaa8	add	x8, sp, #0x188
00000000000abaac	add	x8, x8, #0x8
00000000000abab0	stp	x8, x9, [sp, #0x48]
00000000000abab4	add	x8, sp, #0x80
00000000000abab8	add	x23, x8, #0x8
00000000000ababc	adrp	x9, 2349 ; 0x9d8000
00000000000abac0	add	x9, x9, #0x6c8
00000000000abac4	ldr	x10, [x9]
00000000000abac8	ldr	x9, [x9, #0x18]
00000000000abacc	stp	x9, x10, [sp, #0x28]
00000000000abad0	add	x8, x8, #0x70
00000000000abad4	str	x8, [sp, #0x20]
00000000000abad8	add	x26, x20, #0x358
00000000000abadc	add	x28, x20, #0x328
00000000000abae0	add	x21, x20, #0x2c8
00000000000abae4	add	x25, x20, #0x6d8
00000000000abae8	adrp	x8, 2349 ; 0x9d8000
00000000000abaec	add	x8, x8, #0x750
00000000000abaf0	add	x8, x8, #0x10
00000000000abaf4	stp	x8, x28, [sp, #0x8]
00000000000abaf8	stp	x27, x21, [sp, #0x38]
00000000000abafc	str	x26, [sp, #0x18]
00000000000abb00	str	x25, [sp, #0x58]
00000000000abb04	ldr	x8, [x20, #0x8]
00000000000abb08	ldrb	w8, [x8, x24]
00000000000abb0c	sub	w8, w8, #0x2
00000000000abb10	cmp	w8, #0xa
00000000000abb14	b.hi	0xac2cc
00000000000abb18	adrp	x11, 2222 ; 0x959000
00000000000abb1c	add	x11, x11, #0x5e6
00000000000abb20	adr	x9, #16
00000000000abb24	ldrh	w10, [x11, x8, lsl #1]
00000000000abb28	add	x9, x9, x10, lsl #2
00000000000abb2c	br	x9
00000000000abb30	ldrh	w8, [x27]
00000000000abb34	cmp	w8, #0x5
00000000000abb38	b.hi	0xabb48
00000000000abb3c	adrp	x0, 2157 ; 0x918000
00000000000abb40	add	x0, x0, #0x6b4 ; literal pool for: "This database must be upgraded before it can store query atoms."
00000000000abb44	bl	__ZN5ccErr5ThrowEPKcz
00000000000abb48	mov	w8, #0x18
00000000000abb4c	strh	w8, [sp, #0x2c8]
00000000000abb50	add	x1, sp, #0x2c8
00000000000abb54	mov	x0, x19
00000000000abb58	mov	w2, #0x2
00000000000abb5c	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000000abb60	strh	w24, [sp, #0x2c8]
00000000000abb64	add	x1, sp, #0x2c8
00000000000abb68	mov	x0, x19
00000000000abb6c	mov	w2, #0x2
00000000000abb70	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000000abb74	mov	w8, #0x2
00000000000abb78	strh	w8, [sp, #0x2c8]
00000000000abb7c	add	x1, sp, #0x2c8
00000000000abb80	mov	x0, x19
00000000000abb84	mov	w2, #0x2
00000000000abb88	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000000abb8c	ldr	x8, [x20, #0x248]
00000000000abb90	lsl	x21, x24, #2
00000000000abb94	ldrh	w8, [x8, x21]
00000000000abb98	strh	w8, [sp, #0x2c8]
00000000000abb9c	add	x1, sp, #0x2c8
00000000000abba0	mov	x0, x19
00000000000abba4	mov	w2, #0x2
00000000000abba8	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000000abbac	ldr	x8, [x20, #0x248]
00000000000abbb0	add	x8, x8, x24, lsl #2
00000000000abbb4	ldrh	w8, [x8, #0x2]
00000000000abbb8	strh	w8, [sp, #0x2c8]
00000000000abbbc	add	x1, sp, #0x2c8
00000000000abbc0	mov	x0, x19
00000000000abbc4	mov	w2, #0x2
00000000000abbc8	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000000abbcc	ldr	x8, [x20, #0x260]
00000000000abbd0	ldrh	w8, [x8, x21]
00000000000abbd4	strh	w8, [sp, #0x2c8]
00000000000abbd8	add	x1, sp, #0x2c8
00000000000abbdc	mov	x0, x19
00000000000abbe0	mov	w2, #0x2
00000000000abbe4	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000000abbe8	ldr	x8, [x20, #0x260]
00000000000abbec	add	x8, x8, x24, lsl #2
00000000000abbf0	ldrh	w8, [x8, #0x2]
00000000000abbf4	strh	w8, [sp, #0x2c8]
00000000000abbf8	add	x1, sp, #0x2c8
00000000000abbfc	mov	x0, x19
00000000000abc00	mov	w2, #0x2
00000000000abc04	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000000abc08	ldr	x8, [x20, #0x290]
00000000000abc0c	mov	w9, #0x58
00000000000abc10	madd	x2, x24, x9, x8
00000000000abc14	ldr	x0, [sp, #0x60]
00000000000abc18	mov	x1, x19
00000000000abc1c	bl	__ZNK17ccAdHocSerializer8Pack_setERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEERK5ccSet
00000000000abc20	ldr	x8, [x20, #0x2a8]
00000000000abc24	mov	w9, #0x58
00000000000abc28	madd	x2, x24, x9, x8
00000000000abc2c	ldr	x0, [sp, #0x60]
00000000000abc30	mov	x1, x19
00000000000abc34	bl	__ZNK17ccAdHocSerializer8Pack_setERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEERK5ccSet
00000000000abc38	ldr	x8, [x20, #0x278]
00000000000abc3c	ldrb	w8, [x8, x24]
00000000000abc40	ldrh	w9, [x20, #0x730]
00000000000abc44	ldrb	w10, [x20, #0x732]
00000000000abc48	mov	w11, #0x64
00000000000abc4c	madd	w9, w9, w11, w10
00000000000abc50	cmp	w8, #0x3
00000000000abc54	cset	w10, eq
00000000000abc58	lsl	w10, w10, #1
00000000000abc5c	cmp	w8, #0x1
00000000000abc60	csinc	w10, w10, wzr, ne
00000000000abc64	cmp	w9, #0x9c5
00000000000abc68	csel	w8, w10, w8, lo
00000000000abc6c	strb	w8, [sp, #0x2c8]
00000000000abc70	add	x1, sp, #0x2c8
00000000000abc74	mov	x0, x19
00000000000abc78	mov	w2, #0x1
00000000000abc7c	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000000abc80	ldr	x21, [sp, #0x40]
00000000000abc84	ldrh	w8, [x20, #0x730]
00000000000abc88	ldrb	w9, [x20, #0x732]
00000000000abc8c	mov	w10, #0x64
00000000000abc90	madd	w9, w8, w10, w9
00000000000abc94	cmp	w9, #0x4b2
00000000000abc98	b.lo	0xabcbc
00000000000abc9c	ldr	x8, [x20, #0x700]
; ... (truncated 1701 instructions)
```

### `MolStg::PackStructure(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, int, bool, bool, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>*, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>*) const`

- **符号原名**：`__ZNK6MolStg13PackStructureERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEibbPNS0_3mapIPK10ccMoleculeNS0_6vectorIiNS0_9allocatorIiEEEENS0_4lessIS9_EENSB_INS0_4pairIKS9_SD_EEEEEESL_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：501 行

```asm
00000000000ad738	stp	x28, x27, [sp, #-0x60]!
00000000000ad73c	stp	x26, x25, [sp, #0x10]
00000000000ad740	stp	x24, x23, [sp, #0x20]
00000000000ad744	stp	x22, x21, [sp, #0x30]
00000000000ad748	stp	x20, x19, [sp, #0x40]
00000000000ad74c	stp	x29, x30, [sp, #0x50]
00000000000ad750	add	x29, sp, #0x50
00000000000ad754	sub	sp, sp, #0x1b0
00000000000ad758	mov	x23, x2
00000000000ad75c	mov	x20, x1
00000000000ad760	mov	x19, x0
00000000000ad764	adrp	x8, 2295 ; 0x9a4000
00000000000ad768	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000000ad76c	ldr	x8, [x8]
00000000000ad770	stur	x8, [x29, #-0x68]
00000000000ad774	ldrh	w8, [x0, #0x730]
00000000000ad778	cmp	w8, #0x42
00000000000ad77c	b.lo	0xad7dc
00000000000ad780	mov	x24, x6
00000000000ad784	mov	x25, x5
00000000000ad788	add	x26, sp, #0x38
00000000000ad78c	mov	w8, #0x2
00000000000ad790	str	w8, [sp, #0x48]
00000000000ad794	strb	wzr, [sp, #0x4c]
00000000000ad798	movi.2d	v0, #0000000000000000
00000000000ad79c	stp	q0, q0, [sp, #0x50]
00000000000ad7a0	adrp	x8, 2320 ; 0x9bd000
00000000000ad7a4	add	x8, x8, #0x880
00000000000ad7a8	str	xzr, [sp, #0x70]
00000000000ad7ac	add	x8, x8, #0x10
00000000000ad7b0	stp	x8, xzr, [sp, #0x38]
00000000000ad7b4	str	w23, [x19, #0x810]
00000000000ad7b8	stur	w23, [x29, #-0xf0]
00000000000ad7bc	add	x0, sp, #0x38
00000000000ad7c0	sub	x1, x29, #0xf0
00000000000ad7c4	mov	w2, #0x4
00000000000ad7c8	bl	__ZN34csBinaryStream_OnBuffer_WithEndianILb0EE5WriteEPKvi
00000000000ad7cc	ldr	x22, [x19, #0x790]
00000000000ad7d0	cbz	x22, 0xadaa0
00000000000ad7d4	mov	x21, #0x0
00000000000ad7d8	b	0xadab8
00000000000ad7dc	mov	x22, x4
00000000000ad7e0	mov	x21, x3
00000000000ad7e4	add	x24, sp, #0x80
00000000000ad7e8	add	x0, x19, #0x7b0
00000000000ad7ec	mov	x1, x20
00000000000ad7f0	bl	__ZNK17ccAdHocSerializer14GetPackPointerERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEE
00000000000ad7f4	str	w0, [x19, #0x808]
00000000000ad7f8	ldr	x8, [x20]
00000000000ad7fc	ldur	x8, [x8, #-0x18]
00000000000ad800	add	x8, x20, x8
00000000000ad804	ldrb	w9, [x8, #0x20]
00000000000ad808	mov	w25, #0x5
00000000000ad80c	tst	w9, w25
00000000000ad810	b.eq	0xad820
00000000000ad814	mov	x8, #-0x1
00000000000ad818	stur	x8, [x29, #-0x70]
00000000000ad81c	b	0xad864
00000000000ad820	ldr	x0, [x8, #0x28]
00000000000ad824	ldr	x8, [x0]
00000000000ad828	ldr	x9, [x8, #0x20]
00000000000ad82c	sub	x8, x29, #0xf0
00000000000ad830	mov	x1, #0x0
00000000000ad834	mov	w2, #0x1
00000000000ad838	mov	w3, #0x10
00000000000ad83c	blr	x9
00000000000ad840	ldr	x8, [x20]
00000000000ad844	ldur	x9, [x29, #-0x70]
00000000000ad848	ldur	x8, [x8, #-0x18]
00000000000ad84c	add	x8, x20, x8
00000000000ad850	ldrb	w8, [x8, #0x20]
00000000000ad854	and	w8, w8, w25
00000000000ad858	cmp	w8, #0x0
00000000000ad85c	ccmn	x9, #0x1, #0x4, eq
00000000000ad860	b.ne	0xad87c
00000000000ad864	movi.2d	v0, #0000000000000000
00000000000ad868	stp	q0, q0, [x24, #0xf0]
00000000000ad86c	stp	q0, q0, [x24, #0xd0]
00000000000ad870	stp	q0, q0, [x24, #0xb0]
00000000000ad874	stp	q0, q0, [x24, #0x90]
00000000000ad878	stur	xzr, [x29, #-0x70]
00000000000ad87c	str	w23, [sp, #0x80]
00000000000ad880	add	x1, sp, #0x80
00000000000ad884	mov	x0, x20
00000000000ad888	mov	w2, #0x4
00000000000ad88c	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000000ad890	str	w23, [x19, #0x810]
00000000000ad894	ldrh	w8, [x19, #0x730]
00000000000ad898	cmp	w8, #0x31
00000000000ad89c	b.hi	0xad8b4
00000000000ad8a0	strh	wzr, [sp, #0x80]
00000000000ad8a4	add	x1, sp, #0x80
00000000000ad8a8	mov	x0, x20
00000000000ad8ac	mov	w2, #0x2
00000000000ad8b0	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000000ad8b4	ldrb	w23, [x19, #0x458]
00000000000ad8b8	mov	x0, x19
00000000000ad8bc	mov	x1, x20
00000000000ad8c0	mov	x3, x23
00000000000ad8c4	mov	w4, #0x0
00000000000ad8c8	mov	x5, x22
00000000000ad8cc	bl	__ZNK6MolStg22PackStructure_Cc_Pre66ERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEibbb
00000000000ad8d0	mov	w8, #0x16
00000000000ad8d4	strh	w8, [sp, #0x80]
00000000000ad8d8	add	x1, sp, #0x80
00000000000ad8dc	mov	x0, x20
00000000000ad8e0	mov	w2, #0x2
00000000000ad8e4	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000000ad8e8	tbnz	w21, #0x0, 0xad9c0
00000000000ad8ec	cbnz	w23, 0xad8fc
00000000000ad8f0	mov	x0, x19
00000000000ad8f4	mov	x1, x20
00000000000ad8f8	bl	__ZNK6MolStg15PackCoordinatesERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEE
00000000000ad8fc	ldr	x8, [x19, #0x818]
00000000000ad900	cbz	x8, 0xad9c0
00000000000ad904	ldrh	w8, [x19, #0x730]
00000000000ad908	cmp	w8, #0x16
00000000000ad90c	b.lo	0xad9c0
00000000000ad910	mov	w8, #0x64
00000000000ad914	strh	w8, [sp, #0x80]
00000000000ad918	mov	w21, #0x2
00000000000ad91c	add	x22, sp, #0x80
00000000000ad920	add	x1, sp, #0x80
00000000000ad924	mov	x0, x20
00000000000ad928	mov	w2, #0x2
00000000000ad92c	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000000ad930	str	w21, [sp, #0x90]
00000000000ad934	strb	wzr, [sp, #0x94]
00000000000ad938	movi.2d	v0, #0000000000000000
00000000000ad93c	stur	q0, [x24, #0x18]
00000000000ad940	stur	q0, [x24, #0x28]
00000000000ad944	str	xzr, [sp, #0xb8]
00000000000ad948	adrp	x8, 2320 ; 0x9bd000
00000000000ad94c	add	x8, x8, #0x880
00000000000ad950	add	x8, x8, #0x10
00000000000ad954	stp	x8, xzr, [sp, #0x80]
00000000000ad958	ldr	x0, [x19, #0x818]
00000000000ad95c	add	x1, sp, #0x80
00000000000ad960	bl	__ZN6csHive9SerializeER14csBinaryStream
00000000000ad964	ldp	x9, x8, [sp, #0xa8]
00000000000ad968	sub	x21, x8, x9
00000000000ad96c	mov	x1, x20
00000000000ad970	mov	x2, x21
00000000000ad974	bl	__ZNK17ccAdHocSerializer16WriteItemsLengthERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEi
00000000000ad978	cbz	w21, 0xad98c
00000000000ad97c	ldr	x1, [sp, #0xa8]
00000000000ad980	sxtw	x2, w21
00000000000ad984	mov	x0, x20
00000000000ad988	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000000ad98c	add	x21, x22, #0x8
00000000000ad990	add	x0, x22, #0x20
00000000000ad994	adrp	x8, 2320 ; 0x9bd000
00000000000ad998	add	x8, x8, #0x948
00000000000ad99c	add	x8, x8, #0x10
00000000000ad9a0	str	x8, [sp, #0x80]
00000000000ad9a4	bl	__Z13DeleteAndNullINSt3__16vectorIcNS0_9allocatorIcEEEEEvRPT_
00000000000ad9a8	adrp	x8, 2320 ; 0x9bd000
00000000000ad9ac	add	x8, x8, #0x9b8
00000000000ad9b0	add	x8, x8, #0x10
00000000000ad9b4	str	x8, [sp, #0x80]
00000000000ad9b8	mov	x0, x21
00000000000ad9bc	bl	__Z13DeleteAndNullINSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiNS0_4lessIS7_EENS5_INS0_4pairIKS7_iEEEEEEEvRPT_
00000000000ad9c0	mov	w8, #0x17
00000000000ad9c4	strh	w8, [sp, #0x80]
00000000000ad9c8	add	x1, sp, #0x80
00000000000ad9cc	mov	x0, x20
00000000000ad9d0	mov	w2, #0x2
00000000000ad9d4	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000000ad9d8	ldrh	w8, [x19, #0x730]
00000000000ad9dc	mov	w9, #0x64
00000000000ad9e0	ldrb	w10, [x19, #0x732]
00000000000ad9e4	madd	w9, w8, w9, w10
00000000000ad9e8	cmp	w9, #0xdad
00000000000ad9ec	b.lo	0xada0c
00000000000ad9f0	ldr	w8, [x19, #0x814]
00000000000ad9f4	str	w8, [sp, #0x80]
00000000000ad9f8	add	x1, sp, #0x80
00000000000ad9fc	mov	x0, x20
00000000000ada00	mov	w2, #0x4
00000000000ada04	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000000ada08	ldrh	w8, [x19, #0x730]
00000000000ada0c	cmp	w8, #0x2c
00000000000ada10	b.lo	0xada2c
00000000000ada14	mov	w8, #0x3e
00000000000ada18	strb	w8, [sp, #0x80]
00000000000ada1c	add	x1, sp, #0x80
00000000000ada20	mov	x0, x20
00000000000ada24	mov	w2, #0x1
00000000000ada28	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000000ada2c	ldr	x8, [x20]
00000000000ada30	ldur	x8, [x8, #-0x18]
00000000000ada34	add	x8, x20, x8
00000000000ada38	ldrb	w9, [x8, #0x20]
00000000000ada3c	mov	w10, #0x5
00000000000ada40	tst	w9, w10
00000000000ada44	b.eq	0xada6c
00000000000ada48	movi.2d	v0, #0000000000000000
00000000000ada4c	stp	q0, q0, [x24, #0x60]
00000000000ada50	stp	q0, q0, [x24, #0x40]
00000000000ada54	stp	q0, q0, [x24, #0x20]
00000000000ada58	str	q0, [x24, #0x10]
00000000000ada5c	str	q0, [sp, #0x80]
00000000000ada60	mov	x8, #-0x1
00000000000ada64	str	x8, [sp, #0x100]
00000000000ada68	b	0xada90
00000000000ada6c	ldr	x0, [x8, #0x28]
00000000000ada70	ldr	x8, [x0]
00000000000ada74	ldr	x9, [x8, #0x20]
00000000000ada78	add	x8, sp, #0x80
00000000000ada7c	mov	x1, #0x0
00000000000ada80	mov	w2, #0x1
00000000000ada84	mov	w3, #0x10
00000000000ada88	blr	x9
00000000000ada8c	ldr	x8, [sp, #0x100]
00000000000ada90	ldur	w9, [x29, #-0x70]
00000000000ada94	sub	w8, w8, w9
00000000000ada98	str	w8, [x19, #0x820]
00000000000ada9c	b	0xade10
00000000000adaa0	mov	x0, x19
00000000000adaa4	bl	__ZNK16ccAbasTargetInfo8BuildMolEv
00000000000adaa8	mov	x21, x0
00000000000adaac	ldr	x8, [x19, #0x790]
00000000000adab0	cmp	x8, #0x0
00000000000adab4	csel	x22, x0, x8, eq
00000000000adab8	stp	xzr, xzr, [sp, #0x20]
00000000000adabc	str	xzr, [sp, #0x30]
00000000000adac0	add	x8, sp, #0x8
00000000000adac4	add	x9, x8, #0x8
00000000000adac8	stp	xzr, xzr, [sp, #0x10]
00000000000adacc	str	x9, [sp, #0x8]
00000000000adad0	cmp	x25, #0x0
00000000000adad4	csel	x5, x8, x25, eq
00000000000adad8	cmp	x24, #0x0
00000000000adadc	csel	x6, x8, x24, eq
00000000000adae0	add	x2, sp, #0x20
00000000000adae4	mov	x0, x19
00000000000adae8	mov	x1, x22
00000000000adaec	mov	w3, #0x1
00000000000adaf0	mov	w4, #0x1
00000000000adaf4	bl	__ZNK16ccAbasTargetInfo13Serialize_outEPK20ccMoleculeOrReactionRNSt3__16vectorIhNS3_9allocatorIhEEEEbbRNS3_3mapIPK10ccMoleculeNS4_IiNS5_IiEEEENS3_4lessISC_EENS5_INS3_4pairIKSC_SE_EEEEEESM_
00000000000adaf8	ldr	w8, [sp, #0x28]
00000000000adafc	ldr	w9, [sp, #0x20]
00000000000adb00	sub	w1, w8, w9
00000000000adb04	add	x0, sp, #0x38
00000000000adb08	bl	__ZN14csBinaryStream11WriteLengthEj
00000000000adb0c	ldp	x8, x9, [sp, #0x20]
00000000000adb10	cmp	x8, x9
00000000000adb14	csel	x1, xzr, x8, eq
00000000000adb18	sub	w2, w9, w8
00000000000adb1c	add	x0, sp, #0x38
; ... (truncated 251 instructions)
```

### `MolStg::UnpackRxnInfo_Cc(unsigned short)`

- **符号原名**：`__ZN6MolStg16UnpackRxnInfo_CcEt`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：125 行

```asm
00000000000ae450	sub	sp, sp, #0x90
00000000000ae454	stp	x20, x19, [sp, #0x70]
00000000000ae458	stp	x29, x30, [sp, #0x80]
00000000000ae45c	add	x29, sp, #0x80
00000000000ae460	mov	x19, x0
00000000000ae464	cmp	w1, #0x1d
00000000000ae468	b.eq	0xae540
00000000000ae46c	cmp	w1, #0x1b
00000000000ae470	b.eq	0xae5e0
00000000000ae474	cmp	w1, #0x1a
00000000000ae478	b.ne	0xae600
00000000000ae47c	ldp	x8, x9, [x19, #0x138]
00000000000ae480	cmp	x8, x9
00000000000ae484	csel	x0, xzr, x8, eq
00000000000ae488	ldrh	w20, [x19, #0xfa]
00000000000ae48c	ldr	x1, [x19, #0x7b8]
00000000000ae490	mov	x2, x20
00000000000ae494	bl	0x889688 ; symbol stub for: _memcpy
00000000000ae498	ldr	x8, [x19, #0x7b8]
00000000000ae49c	add	x8, x8, x20
00000000000ae4a0	str	x8, [x19, #0x7b8]
00000000000ae4a4	ldrh	w8, [x19, #0x730]
00000000000ae4a8	cmp	w8, #0x2a
00000000000ae4ac	b.hi	0xae508
00000000000ae4b0	ldrh	w8, [x19, #0xfa]
00000000000ae4b4	cmp	w8, #0x2
00000000000ae4b8	b.lo	0xae508
00000000000ae4bc	mov	x9, #0x0
00000000000ae4c0	mov	w10, #0x3
00000000000ae4c4	ldr	x13, [x19, #0x138]
00000000000ae4c8	add	x11, x13, x9
00000000000ae4cc	ldrb	w12, [x11, #0x1]
00000000000ae4d0	tbnz	w12, #0x2, 0xae4f8
00000000000ae4d4	bics	wzr, w10, w12
00000000000ae4d8	b.eq	0xae4f8
00000000000ae4dc	tbnz	w12, #0x0, 0xae4ec
00000000000ae4e0	tbz	w12, #0x1, 0xae4f8
00000000000ae4e4	ldrb	w13, [x13, x9]
00000000000ae4e8	tbnz	w13, #0x0, 0xae4f8
00000000000ae4ec	orr	w8, w12, #0x4
00000000000ae4f0	strb	w8, [x11, #0x1]
00000000000ae4f4	ldrh	w8, [x19, #0xfa]
00000000000ae4f8	add	x11, x9, #0x2
00000000000ae4fc	add	x9, x9, #0x1
00000000000ae500	cmp	x11, w8, uxtw
00000000000ae504	b.lo	0xae4c4
00000000000ae508	ldp	x8, x9, [x19, #0x138]
00000000000ae50c	cmp	x8, x9
00000000000ae510	b.eq	0xae600
00000000000ae514	mov	w10, #0x1b
00000000000ae518	ldrb	w11, [x8]
00000000000ae51c	tst	w11, w10
00000000000ae520	b.eq	0xae530
00000000000ae524	and	w9, w11, #0x1f
00000000000ae528	strb	w9, [x8]
00000000000ae52c	ldr	x9, [x19, #0x140]
00000000000ae530	add	x8, x8, #0x1
00000000000ae534	cmp	x8, x9
00000000000ae538	b.ne	0xae518
00000000000ae53c	b	0xae600
00000000000ae540	ldrh	w1, [x19]
00000000000ae544	add	x0, sp, #0x18
00000000000ae548	bl	__ZN5ccSetC1Ei
00000000000ae54c	add	x20, x19, #0x7b0
00000000000ae550	add	x1, sp, #0x18
00000000000ae554	mov	x0, x20
00000000000ae558	bl	__ZN17ccAdHocSerializer10Unpack_setER5ccSet
00000000000ae55c	add	x1, sp, #0x18
00000000000ae560	mov	x0, x20
00000000000ae564	bl	__ZN17ccAdHocSerializer10Unpack_setER5ccSet
00000000000ae568	ldr	x9, [x19, #0x7b8]
00000000000ae56c	mov	x10, x9
00000000000ae570	ldrsh	x8, [x10], #0x2
00000000000ae574	str	x10, [x19, #0x7b8]
00000000000ae578	cbz	x8, 0xae5d4
00000000000ae57c	ldrh	w10, [x19, #0x730]
00000000000ae580	cmp	w10, #0x9
00000000000ae584	b.lo	0xae590
00000000000ae588	add	x9, x9, #0x3
00000000000ae58c	str	x9, [x19, #0x7b8]
00000000000ae590	lsl	x20, x8, #3
00000000000ae594	mov	x0, sp
00000000000ae598	mov	x1, x20
00000000000ae59c	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEEC2Em
00000000000ae5a0	ldp	x8, x9, [sp]
00000000000ae5a4	cmp	x8, x9
00000000000ae5a8	csel	x0, xzr, x8, eq
00000000000ae5ac	ldr	x1, [x19, #0x7b8]
00000000000ae5b0	mov	x2, x20
00000000000ae5b4	bl	0x889688 ; symbol stub for: _memcpy
00000000000ae5b8	ldr	x8, [x19, #0x7b8]
00000000000ae5bc	add	x8, x8, x20
00000000000ae5c0	str	x8, [x19, #0x7b8]
00000000000ae5c4	ldr	x0, [sp]
00000000000ae5c8	cbz	x0, 0xae5d4
00000000000ae5cc	str	x0, [sp, #0x8]
00000000000ae5d0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000ae5d4	add	x0, sp, #0x18
00000000000ae5d8	bl	__ZN5ccSetD1Ev
00000000000ae5dc	b	0xae600
00000000000ae5e0	add	x0, x19, #0x7b0
00000000000ae5e4	add	x20, x19, #0x100
00000000000ae5e8	mov	x1, x20
00000000000ae5ec	bl	__ZN17ccAdHocSerializer15Unpack_setArrayER10ccSetArray
00000000000ae5f0	ldr	w8, [x19, #0x134]
00000000000ae5f4	ldrh	w2, [x19]
00000000000ae5f8	cmp	w8, w2
00000000000ae5fc	b.ne	0xae610
00000000000ae600	ldp	x29, x30, [sp, #0x80]
00000000000ae604	ldp	x20, x19, [sp, #0x70]
00000000000ae608	add	sp, sp, #0x90
00000000000ae60c	ret
00000000000ae610	ldr	w1, [x19, #0x130]
00000000000ae614	mov	x0, x20
00000000000ae618	mov	w3, #0x1
00000000000ae61c	ldp	x29, x30, [sp, #0x80]
00000000000ae620	ldp	x20, x19, [sp, #0x70]
00000000000ae624	add	sp, sp, #0x90
00000000000ae628	b	__ZN10ccSetArray6ResizeEiib
00000000000ae62c	b	0xae630
00000000000ae630	mov	x19, x0
00000000000ae634	add	x0, sp, #0x18
00000000000ae638	bl	__ZN5ccSetD1Ev
00000000000ae63c	mov	x0, x19
00000000000ae640	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolStg::PackCoordinates(std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const`

- **符号原名**：`__ZNK6MolStg15PackCoordinatesERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：118 行

```asm
00000000000ae084	sub	sp, sp, #0x40
00000000000ae088	stp	x20, x19, [sp, #0x20]
00000000000ae08c	stp	x29, x30, [sp, #0x30]
00000000000ae090	add	x29, sp, #0x30
00000000000ae094	mov	x19, x1
00000000000ae098	mov	x20, x0
00000000000ae09c	ldrh	w1, [x0]
00000000000ae0a0	mov	x0, sp
00000000000ae0a4	bl	__ZNSt3__16vectorIjNS_9allocatorIjEEEC2Em
00000000000ae0a8	ldrh	w8, [x20]
00000000000ae0ac	cbz	x8, 0xae0e8
00000000000ae0b0	ldr	x9, [x20, #0x440]
00000000000ae0b4	ldr	d0, [x20, #0x438]
00000000000ae0b8	fmov	d1, #-0.50000000
00000000000ae0bc	fmov	d2, #0.50000000
00000000000ae0c0	ldr	x10, [sp]
00000000000ae0c4	ldr	d3, [x9], #0x18
00000000000ae0c8	fmul	d3, d3, d0
00000000000ae0cc	fcmp	d3, #0.0
00000000000ae0d0	fcsel	d4, d2, d1, gt
00000000000ae0d4	fadd	d3, d3, d4
00000000000ae0d8	fcvtzs	w11, d3
00000000000ae0dc	str	w11, [x10], #0x4
00000000000ae0e0	subs	x8, x8, #0x1
00000000000ae0e4	b.ne	0xae0c4
00000000000ae0e8	mov	w8, #0xf
00000000000ae0ec	sturh	w8, [x29, #-0x12]
00000000000ae0f0	sub	x1, x29, #0x12
00000000000ae0f4	mov	x0, x19
00000000000ae0f8	mov	w2, #0x2
00000000000ae0fc	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000000ae100	ldrh	w8, [x20]
00000000000ae104	cbz	x8, 0xae164
00000000000ae108	lsl	x2, x8, #2
00000000000ae10c	ldp	x8, x9, [sp]
00000000000ae110	cmp	x8, x9
00000000000ae114	csel	x1, xzr, x8, eq
00000000000ae118	mov	x0, x19
00000000000ae11c	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000000ae120	ldrh	w8, [x20]
00000000000ae124	cbz	x8, 0xae164
00000000000ae128	ldr	x10, [x20, #0x440]
00000000000ae12c	ldr	d0, [x20, #0x438]
00000000000ae130	ldr	x9, [sp]
00000000000ae134	add	x10, x10, #0x8
00000000000ae138	fmov	d1, #-0.50000000
00000000000ae13c	fmov	d2, #0.50000000
00000000000ae140	ldr	d3, [x10], #0x18
00000000000ae144	fmul	d3, d3, d0
00000000000ae148	fcmp	d3, #0.0
00000000000ae14c	fcsel	d4, d2, d1, gt
00000000000ae150	fadd	d3, d3, d4
00000000000ae154	fcvtzs	w11, d3
00000000000ae158	str	w11, [x9], #0x4
00000000000ae15c	subs	x8, x8, #0x1
00000000000ae160	b.ne	0xae140
00000000000ae164	mov	w8, #0x10
00000000000ae168	sturh	w8, [x29, #-0x12]
00000000000ae16c	sub	x1, x29, #0x12
00000000000ae170	mov	x0, x19
00000000000ae174	mov	w2, #0x2
00000000000ae178	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000000ae17c	ldrh	w8, [x20]
00000000000ae180	cbz	x8, 0xae19c
00000000000ae184	lsl	x2, x8, #2
00000000000ae188	ldp	x8, x9, [sp]
00000000000ae18c	cmp	x8, x9
00000000000ae190	csel	x1, xzr, x8, eq
00000000000ae194	mov	x0, x19
00000000000ae198	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000000ae19c	ldrb	w8, [x20, #0x458]
00000000000ae1a0	cbz	w8, 0xae220
00000000000ae1a4	ldrh	w8, [x20]
00000000000ae1a8	cbz	x8, 0xae1e8
00000000000ae1ac	ldr	x10, [x20, #0x440]
00000000000ae1b0	ldr	d0, [x20, #0x438]
00000000000ae1b4	ldr	x9, [sp]
00000000000ae1b8	add	x10, x10, #0x10
00000000000ae1bc	fmov	d1, #-0.50000000
00000000000ae1c0	fmov	d2, #0.50000000
00000000000ae1c4	ldr	d3, [x10], #0x18
00000000000ae1c8	fmul	d3, d3, d0
00000000000ae1cc	fcmp	d3, #0.0
00000000000ae1d0	fcsel	d4, d2, d1, gt
00000000000ae1d4	fadd	d3, d3, d4
00000000000ae1d8	fcvtzs	w11, d3
00000000000ae1dc	str	w11, [x9], #0x4
00000000000ae1e0	subs	x8, x8, #0x1
00000000000ae1e4	b.ne	0xae1c4
00000000000ae1e8	mov	w8, #0x11
00000000000ae1ec	sturh	w8, [x29, #-0x12]
00000000000ae1f0	sub	x1, x29, #0x12
00000000000ae1f4	mov	x0, x19
00000000000ae1f8	mov	w2, #0x2
00000000000ae1fc	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000000ae200	ldrh	w8, [x20]
00000000000ae204	cbz	x8, 0xae220
00000000000ae208	lsl	x2, x8, #2
00000000000ae20c	ldp	x8, x9, [sp]
00000000000ae210	cmp	x8, x9
00000000000ae214	csel	x1, xzr, x8, eq
00000000000ae218	mov	x0, x19
00000000000ae21c	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000000ae220	ldr	x0, [sp]
00000000000ae224	cbz	x0, 0xae230
00000000000ae228	str	x0, [sp, #0x8]
00000000000ae22c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000ae230	ldp	x29, x30, [sp, #0x30]
00000000000ae234	ldp	x20, x19, [sp, #0x20]
00000000000ae238	add	sp, sp, #0x40
00000000000ae23c	ret
00000000000ae240	mov	x19, x0
00000000000ae244	ldr	x0, [sp]
00000000000ae248	cbz	x0, 0xae254
00000000000ae24c	str	x0, [sp, #0x8]
00000000000ae250	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000ae254	mov	x0, x19
00000000000ae258	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolStg::Serialize(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, bool, bool) const`

- **符号原名**：`__ZNK6MolStg9SerializeERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEbb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：95 行

```asm
00000000000b1128	sub	sp, sp, #0x170
00000000000b112c	stp	x24, x23, [sp, #0x130]
00000000000b1130	stp	x22, x21, [sp, #0x140]
00000000000b1134	stp	x20, x19, [sp, #0x150]
00000000000b1138	stp	x29, x30, [sp, #0x160]
00000000000b113c	add	x29, sp, #0x160
00000000000b1140	mov	x19, x3
00000000000b1144	mov	x22, x2
00000000000b1148	mov	x20, x1
00000000000b114c	mov	x21, x0
00000000000b1150	add	x23, sp, #0x28
00000000000b1154	add	x0, sp, #0x28
00000000000b1158	mov	w1, #0x10
00000000000b115c	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ej
00000000000b1160	add	x1, sp, #0x28
00000000000b1164	mov	x0, x21
00000000000b1168	mov	w2, #0x0
00000000000b116c	mov	x3, x22
00000000000b1170	mov	x4, x19
00000000000b1174	mov	x5, #0x0
00000000000b1178	mov	x6, #0x0
00000000000b117c	bl	__ZNK6MolStg13PackStructureERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEibbPNS0_3mapIPK10ccMoleculeNS0_6vectorIiNS0_9allocatorIiEEEENS0_4lessIS9_EENSB_INS0_4pairIKS9_SD_EEEEEESL_
00000000000b1180	add	x19, x23, #0x8
00000000000b1184	add	x8, sp, #0x10
00000000000b1188	mov	x0, x19
00000000000b118c	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000000b1190	ldrb	w8, [sp, #0x27]
00000000000b1194	sxtb	w9, w8
00000000000b1198	ldr	x10, [sp, #0x18]
00000000000b119c	cmp	w9, #0x0
00000000000b11a0	csel	x22, x10, x8, lt
00000000000b11a4	ldrh	w8, [x21, #0x730]
00000000000b11a8	strh	w8, [sp, #0xe]
00000000000b11ac	str	w22, [sp, #0x8]
00000000000b11b0	add	x1, sp, #0xe
00000000000b11b4	mov	x0, x20
00000000000b11b8	mov	w2, #0x2
00000000000b11bc	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000000b11c0	add	x1, sp, #0x8
00000000000b11c4	mov	x0, x20
00000000000b11c8	mov	w2, #0x4
00000000000b11cc	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000000b11d0	ldrsb	w8, [sp, #0x27]
00000000000b11d4	ldr	x9, [sp, #0x10]
00000000000b11d8	cmp	w8, #0x0
00000000000b11dc	add	x8, sp, #0x10
00000000000b11e0	csel	x1, x9, x8, lt
00000000000b11e4	sxtw	x2, w22
00000000000b11e8	mov	x0, x20
00000000000b11ec	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000000b11f0	ldrsb	w8, [sp, #0x27]
00000000000b11f4	tbz	w8, #0x1f, 0xb1200
00000000000b11f8	ldr	x0, [sp, #0x10]
00000000000b11fc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000b1200	adrp	x20, 2343 ; 0x9d8000
00000000000b1204	add	x20, x20, #0x6c8
00000000000b1208	ldr	x8, [x20]
00000000000b120c	str	x8, [sp, #0x28]
00000000000b1210	ldr	x9, [x20, #0x18]
00000000000b1214	ldur	x8, [x8, #-0x18]
00000000000b1218	add	x21, sp, #0x28
00000000000b121c	str	x9, [x21, x8]
00000000000b1220	adrp	x8, 2343 ; 0x9d8000
00000000000b1224	add	x8, x8, #0x750
00000000000b1228	add	x8, x8, #0x10
00000000000b122c	str	x8, [sp, #0x30]
00000000000b1230	ldrsb	w8, [sp, #0x87]
00000000000b1234	tbz	w8, #0x1f, 0xb1240
00000000000b1238	ldr	x0, [sp, #0x70]
00000000000b123c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000b1240	mov	x0, x19
00000000000b1244	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000000b1248	add	x1, x20, #0x8
00000000000b124c	add	x0, sp, #0x28
00000000000b1250	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000000b1254	add	x0, x21, #0x70
00000000000b1258	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000000b125c	ldp	x29, x30, [sp, #0x160]
00000000000b1260	ldp	x20, x19, [sp, #0x150]
00000000000b1264	ldp	x22, x21, [sp, #0x140]
00000000000b1268	ldp	x24, x23, [sp, #0x130]
00000000000b126c	add	sp, sp, #0x170
00000000000b1270	ret
00000000000b1274	b	0xb1278
00000000000b1278	mov	x19, x0
00000000000b127c	b	0xb1294
00000000000b1280	mov	x19, x0
00000000000b1284	ldrsb	w8, [sp, #0x27]
00000000000b1288	tbz	w8, #0x1f, 0xb1294
00000000000b128c	ldr	x0, [sp, #0x10]
00000000000b1290	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000b1294	add	x0, sp, #0x28
00000000000b1298	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000000b129c	mov	x0, x19
00000000000b12a0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolStg::PackAtomNumbers(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, std::__1::vector<unsigned short, std::__1::allocator<unsigned short>> const&) const`

- **符号原名**：`__ZNK6MolStg15PackAtomNumbersERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEERKNS0_6vectorItNS0_9allocatorItEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：93 行

```asm
00000000000adf10	stp	x28, x27, [sp, #-0x40]!
00000000000adf14	stp	x22, x21, [sp, #0x10]
00000000000adf18	stp	x20, x19, [sp, #0x20]
00000000000adf1c	stp	x29, x30, [sp, #0x30]
00000000000adf20	add	x29, sp, #0x30
00000000000adf24	sub	sp, sp, #0x400
00000000000adf28	mov	x19, x1
00000000000adf2c	adrp	x8, 2295 ; 0x9a4000
00000000000adf30	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000000adf34	ldr	x8, [x8]
00000000000adf38	stur	x8, [x29, #-0x38]
00000000000adf3c	ldp	x8, x9, [x2]
00000000000adf40	cmp	x8, x9
00000000000adf44	csel	x20, xzr, x8, eq
00000000000adf48	ldrh	w8, [x0, #0x730]
00000000000adf4c	cmp	w8, #0x3e
00000000000adf50	b.lo	0xadf60
00000000000adf54	ldrh	w8, [x0]
00000000000adf58	cmp	w8, #0x101
00000000000adf5c	b.lo	0xadfa4
00000000000adf60	ldrh	w8, [x0, #0x2]
00000000000adf64	cbz	x8, 0xae02c
00000000000adf68	ldur	x9, [x29, #-0x38]
00000000000adf6c	adrp	x10, 2295 ; 0x9a4000
00000000000adf70	ldr	x10, [x10, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000000adf74	ldr	x10, [x10]
00000000000adf78	cmp	x10, x9
00000000000adf7c	b.ne	0xae05c
00000000000adf80	lsl	x2, x8, #1
00000000000adf84	mov	x0, x19
00000000000adf88	mov	x1, x20
00000000000adf8c	add	sp, sp, #0x400
00000000000adf90	ldp	x29, x30, [sp, #0x30]
00000000000adf94	ldp	x20, x19, [sp, #0x20]
00000000000adf98	ldp	x22, x21, [sp, #0x10]
00000000000adf9c	ldp	x28, x27, [sp], #0x40
00000000000adfa0	b	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000000adfa4	ldrh	w21, [x0, #0x2]
00000000000adfa8	mov	x22, sp
00000000000adfac	mov	x0, sp
00000000000adfb0	mov	w1, #0x3e8
00000000000adfb4	bl	0x889454 ; symbol stub for: _bzero
00000000000adfb8	cmp	w21, #0x3e9
00000000000adfbc	b.hs	0xadfd0
00000000000adfc0	str	x22, [sp, #0x3e8]
00000000000adfc4	str	w21, [sp, #0x3f0]
00000000000adfc8	cbnz	w21, 0xadfe4
00000000000adfcc	b	0xae014
00000000000adfd0	mov	x0, x21
00000000000adfd4	bl	0x88928c ; symbol stub for: __Znam
00000000000adfd8	mov	x22, x0
00000000000adfdc	str	x0, [sp, #0x3e8]
00000000000adfe0	str	w21, [sp, #0x3f0]
00000000000adfe4	mov	x8, #0x0
00000000000adfe8	add	x9, x22, x21
00000000000adfec	ldrh	w10, [x20, x8, lsl #1]
00000000000adff0	strb	w10, [x22, x8]
00000000000adff4	add	x8, x8, #0x1
00000000000adff8	add	x10, x22, x8
00000000000adffc	cmp	x10, x9
00000000000ae000	b.lo	0xadfec
00000000000ae004	mov	x0, x19
00000000000ae008	mov	x1, x22
00000000000ae00c	mov	x2, x21
00000000000ae010	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000000ae014	ldr	x0, [sp, #0x3e8]
00000000000ae018	mov	x8, sp
00000000000ae01c	cmp	x0, x8
00000000000ae020	ccmp	x0, #0x0, #0x4, ne
00000000000ae024	b.eq	0xae02c
00000000000ae028	bl	0x889274 ; symbol stub for: __ZdaPv
00000000000ae02c	ldur	x8, [x29, #-0x38]
00000000000ae030	adrp	x9, 2294 ; 0x9a4000
00000000000ae034	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000000ae038	ldr	x9, [x9]
00000000000ae03c	cmp	x9, x8
00000000000ae040	b.ne	0xae05c
00000000000ae044	add	sp, sp, #0x400
00000000000ae048	ldp	x29, x30, [sp, #0x30]
00000000000ae04c	ldp	x20, x19, [sp, #0x20]
00000000000ae050	ldp	x22, x21, [sp, #0x10]
00000000000ae054	ldp	x28, x27, [sp], #0x40
00000000000ae058	ret
00000000000ae05c	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000000ae060	mov	x19, x0
00000000000ae064	ldr	x0, [sp, #0x3e8]
00000000000ae068	mov	x8, sp
00000000000ae06c	cmp	x0, x8
00000000000ae070	ccmp	x0, #0x0, #0x4, ne
00000000000ae074	b.eq	0xae07c
00000000000ae078	bl	0x889274 ; symbol stub for: __ZdaPv
00000000000ae07c	mov	x0, x19
00000000000ae080	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolStg::UnpackStructure(char const*, int, int, int, ccErr**)`

- **符号原名**：`__ZN6MolStg15UnpackStructureEPKciiiPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：81 行

```asm
00000000000ae964	sub	sp, sp, #0x50
00000000000ae968	stp	x24, x23, [sp, #0x10]
00000000000ae96c	stp	x22, x21, [sp, #0x20]
00000000000ae970	stp	x20, x19, [sp, #0x30]
00000000000ae974	stp	x29, x30, [sp, #0x40]
00000000000ae978	add	x29, sp, #0x40
00000000000ae97c	mov	x19, x5
00000000000ae980	mov	x20, x4
00000000000ae984	mov	x21, x0
00000000000ae988	strh	w3, [x0, #0x730]
00000000000ae98c	strb	wzr, [x0, #0x732]
00000000000ae990	bl	__ZN6MolStg20UnpackStructure_PrivEPKciii
00000000000ae994	mov	w0, #0x1
00000000000ae998	ldp	x29, x30, [sp, #0x40]
00000000000ae99c	ldp	x20, x19, [sp, #0x30]
00000000000ae9a0	ldp	x22, x21, [sp, #0x20]
00000000000ae9a4	ldp	x24, x23, [sp, #0x10]
00000000000ae9a8	add	sp, sp, #0x50
00000000000ae9ac	ret
00000000000ae9b0	mov	x22, x1
00000000000ae9b4	cmp	w22, #0x3
00000000000ae9b8	b.ne	0xae9cc
00000000000ae9bc	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
00000000000ae9c0	ldr	x22, [x0, #0x10]
00000000000ae9c4	str	xzr, [x0, #0x10]
00000000000ae9c8	b	0xaea28
00000000000ae9cc	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
00000000000ae9d0	cmp	w22, #0x2
00000000000ae9d4	b.ne	0xaea10
00000000000ae9d8	mov	x23, x0
00000000000ae9dc	mov	w0, #0x60
00000000000ae9e0	bl	0x889298 ; symbol stub for: __Znwm
00000000000ae9e4	mov	x22, x0
00000000000ae9e8	ldr	x8, [x23]
00000000000ae9ec	ldr	x8, [x8, #0x10]
00000000000ae9f0	mov	x0, x23
00000000000ae9f4	blr	x8
00000000000ae9f8	str	x0, [sp]
00000000000ae9fc	adrp	x1, 2151 ; 0x915000
00000000000aea00	add	x1, x1, #0xdd5 ; literal pool for: "%s"
00000000000aea04	mov	x0, x22
00000000000aea08	bl	__ZN5ccErrC1EPKcz
00000000000aea0c	b	0xaea28
00000000000aea10	mov	w0, #0x60
00000000000aea14	bl	0x889298 ; symbol stub for: __Znwm
00000000000aea18	mov	x22, x0
00000000000aea1c	adrp	x1, 2151 ; 0x915000
00000000000aea20	add	x1, x1, #0xa3d ; literal pool for: "Unknown error"
00000000000aea24	bl	__ZN5ccErrC1EPKcz
00000000000aea28	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
00000000000aea2c	cbnz	w20, 0xaea34
00000000000aea30	ldr	w20, [x21, #0x810]
00000000000aea34	str	x20, [sp]
00000000000aea38	adrp	x1, 2154 ; 0x918000
00000000000aea3c	add	x1, x1, #0x848 ; literal pool for: "Structure at mol_id %d could not be read"
00000000000aea40	mov	x0, x22
00000000000aea44	bl	__ZN5ccErr5ChainEPKcz
00000000000aea48	mov	x1, x0
00000000000aea4c	mov	x0, x19
00000000000aea50	ldp	x29, x30, [sp, #0x40]
00000000000aea54	ldp	x20, x19, [sp, #0x30]
00000000000aea58	ldp	x22, x21, [sp, #0x20]
00000000000aea5c	ldp	x24, x23, [sp, #0x10]
00000000000aea60	add	sp, sp, #0x50
00000000000aea64	b	__Z6SetFREPP5ccErrS0_
00000000000aea68	mov	x19, x0
00000000000aea6c	mov	x0, x22
00000000000aea70	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000aea74	b	0xaea8c
00000000000aea78	mov	x19, x0
00000000000aea7c	mov	x0, x22
00000000000aea80	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000aea84	b	0xaea98
00000000000aea88	mov	x19, x0
00000000000aea8c	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
00000000000aea90	b	0xaea9c
00000000000aea94	mov	x19, x0
00000000000aea98	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
00000000000aea9c	mov	x0, x19
00000000000aeaa0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
00000000000aeaa4	bl	___clang_call_terminate
```

### `MolStg::UnpackAtomNumbers(std::__1::vector<unsigned short, std::__1::allocator<unsigned short>>&)`

- **符号原名**：`__ZN6MolStg17UnpackAtomNumbersERNSt3__16vectorItNS0_9allocatorItEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：73 行

```asm
00000000000ae32c	stp	x24, x23, [sp, #-0x40]!
00000000000ae330	stp	x22, x21, [sp, #0x10]
00000000000ae334	stp	x20, x19, [sp, #0x20]
00000000000ae338	stp	x29, x30, [sp, #0x30]
00000000000ae33c	add	x29, sp, #0x30
00000000000ae340	sub	sp, sp, #0x400
00000000000ae344	mov	x20, x0
00000000000ae348	adrp	x8, 2294 ; 0x9a4000
00000000000ae34c	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000000ae350	ldr	x8, [x8]
00000000000ae354	stur	x8, [x29, #-0x38]
00000000000ae358	ldp	x8, x9, [x1]
00000000000ae35c	cmp	x8, x9
00000000000ae360	csel	x19, xzr, x8, eq
00000000000ae364	ldrh	w8, [x0, #0x730]
00000000000ae368	cmp	w8, #0x3e
00000000000ae36c	b.lo	0xae37c
00000000000ae370	ldrh	w8, [x20]
00000000000ae374	cmp	w8, #0x101
00000000000ae378	b.lo	0xae3cc
00000000000ae37c	ldrh	w21, [x20, #0x2]
00000000000ae380	lsl	x2, x21, #1
00000000000ae384	ldr	x1, [x20, #0x7b8]
00000000000ae388	mov	x0, x19
00000000000ae38c	bl	0x889688 ; symbol stub for: _memcpy
00000000000ae390	ldr	x8, [x20, #0x7b8]
00000000000ae394	add	x8, x8, x21, lsl #1
00000000000ae398	str	x8, [x20, #0x7b8]
00000000000ae39c	ldur	x8, [x29, #-0x38]
00000000000ae3a0	adrp	x9, 2294 ; 0x9a4000
00000000000ae3a4	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000000ae3a8	ldr	x9, [x9]
00000000000ae3ac	cmp	x9, x8
00000000000ae3b0	b.ne	0xae44c
00000000000ae3b4	add	sp, sp, #0x400
00000000000ae3b8	ldp	x29, x30, [sp, #0x30]
00000000000ae3bc	ldp	x20, x19, [sp, #0x20]
00000000000ae3c0	ldp	x22, x21, [sp, #0x10]
00000000000ae3c4	ldp	x24, x23, [sp], #0x40
00000000000ae3c8	ret
00000000000ae3cc	ldrh	w22, [x20, #0x2]
00000000000ae3d0	mov	x21, sp
00000000000ae3d4	mov	x0, sp
00000000000ae3d8	mov	w1, #0x3e8
00000000000ae3dc	bl	0x889454 ; symbol stub for: _bzero
00000000000ae3e0	cmp	w22, #0x3e9
00000000000ae3e4	b.lo	0xae3f4
00000000000ae3e8	mov	x0, x22
00000000000ae3ec	bl	0x88928c ; symbol stub for: __Znam
00000000000ae3f0	mov	x21, x0
00000000000ae3f4	str	x21, [sp, #0x3e8]
00000000000ae3f8	str	w22, [sp, #0x3f0]
00000000000ae3fc	ldr	x23, [x20, #0x7b8]
00000000000ae400	mov	x0, x21
00000000000ae404	mov	x1, x23
00000000000ae408	mov	x2, x22
00000000000ae40c	bl	0x889688 ; symbol stub for: _memcpy
00000000000ae410	add	x8, x23, x22
00000000000ae414	str	x8, [x20, #0x7b8]
00000000000ae418	cbz	w22, 0xae430
00000000000ae41c	add	x8, x21, x22
00000000000ae420	ldrb	w9, [x21], #0x1
00000000000ae424	strh	w9, [x19], #0x2
00000000000ae428	cmp	x21, x8
00000000000ae42c	b.lo	0xae420
00000000000ae430	ldr	x0, [sp, #0x3e8]
00000000000ae434	mov	x8, sp
00000000000ae438	cmp	x0, x8
00000000000ae43c	ccmp	x0, #0x0, #0x4, ne
00000000000ae440	b.eq	0xae39c
00000000000ae444	bl	0x889274 ; symbol stub for: __ZdaPv
00000000000ae448	b	0xae39c
00000000000ae44c	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
```

### `MolStg::Serialize(std::__1::basic_istream<char, std::__1::char_traits<char>>&, unsigned short*)`

- **符号原名**：`__ZN6MolStg9SerializeERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEEPt`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：70 行

```asm
00000000000b1010	sub	sp, sp, #0x50
00000000000b1014	stp	x22, x21, [sp, #0x20]
00000000000b1018	stp	x20, x19, [sp, #0x30]
00000000000b101c	stp	x29, x30, [sp, #0x40]
00000000000b1020	add	x29, sp, #0x40
00000000000b1024	mov	x20, x2
00000000000b1028	mov	x21, x1
00000000000b102c	mov	x19, x0
00000000000b1030	mov	x0, x1
00000000000b1034	mov	x1, x2
00000000000b1038	mov	w2, #0x2
00000000000b103c	bl	0x888e18 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE4readEPcl
00000000000b1040	add	x1, sp, #0x1c
00000000000b1044	mov	x0, x21
00000000000b1048	mov	w2, #0x4
00000000000b104c	bl	0x888e18 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE4readEPcl
00000000000b1050	ldr	x8, [x21]
00000000000b1054	ldur	x8, [x8, #-0x18]
00000000000b1058	add	x8, x21, x8
00000000000b105c	ldrb	w8, [x8, #0x20]
00000000000b1060	mov	w9, #0x5
00000000000b1064	tst	w8, w9
00000000000b1068	b.eq	0xb1078
00000000000b106c	adrp	x0, 2151 ; 0x918000
00000000000b1070	add	x0, x0, #0x8ee ; literal pool for: "File is corrupted"
00000000000b1074	bl	__ZN5ccErr5ThrowEPKcz
00000000000b1078	ldr	w1, [sp, #0x1c]
00000000000b107c	mov	x0, sp
00000000000b1080	bl	__ZNSt3__16vectorIcNS_9allocatorIcEEEC2Em
00000000000b1084	ldp	x8, x9, [sp]
00000000000b1088	cmp	x8, x9
00000000000b108c	csel	x1, xzr, x8, eq
00000000000b1090	ldr	w2, [sp, #0x1c]
00000000000b1094	mov	x0, x21
00000000000b1098	bl	0x888e18 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE4readEPcl
00000000000b109c	ldr	x8, [x21]
00000000000b10a0	ldur	x8, [x8, #-0x18]
00000000000b10a4	add	x8, x21, x8
00000000000b10a8	ldrb	w8, [x8, #0x20]
00000000000b10ac	mov	w9, #0x5
00000000000b10b0	tst	w8, w9
00000000000b10b4	b.eq	0xb10c4
00000000000b10b8	adrp	x0, 2151 ; 0x918000
00000000000b10bc	add	x0, x0, #0x8ee ; literal pool for: "File is corrupted"
00000000000b10c0	bl	__ZN5ccErr5ThrowEPKcz
00000000000b10c4	ldp	x8, x9, [sp]
00000000000b10c8	cmp	x8, x9
00000000000b10cc	csel	x1, xzr, x8, eq
00000000000b10d0	ldr	w2, [sp, #0x1c]
00000000000b10d4	ldrh	w3, [x20]
00000000000b10d8	mov	x0, x19
00000000000b10dc	mov	w4, #0x0
00000000000b10e0	mov	w5, #0x20
00000000000b10e4	bl	__ZN6MolStg15UnpackStructureEPKciiiPP5ccErr
00000000000b10e8	ldr	x0, [sp]
00000000000b10ec	cbz	x0, 0xb10f8
00000000000b10f0	str	x0, [sp, #0x8]
00000000000b10f4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000b10f8	ldp	x29, x30, [sp, #0x40]
00000000000b10fc	ldp	x20, x19, [sp, #0x30]
00000000000b1100	ldp	x22, x21, [sp, #0x20]
00000000000b1104	add	sp, sp, #0x50
00000000000b1108	ret
00000000000b110c	mov	x19, x0
00000000000b1110	ldr	x0, [sp]
00000000000b1114	cbz	x0, 0xb1120
00000000000b1118	str	x0, [sp, #0x8]
00000000000b111c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000b1120	mov	x0, x19
00000000000b1124	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolStg::Dump() const`

- **符号原名**：`__ZNK6MolStg4DumpEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：67 行

```asm
00000000000b13f4	sub	sp, sp, #0x40
00000000000b13f8	stp	x20, x19, [sp, #0x20]
00000000000b13fc	stp	x29, x30, [sp, #0x30]
00000000000b1400	add	x29, sp, #0x30
00000000000b1404	mov	x19, x0
00000000000b1408	bl	__ZNK16ccAbasTargetInfo4DumpEv
00000000000b140c	ldr	w8, [x19, #0x814]
00000000000b1410	cbz	w8, 0xb14c4
00000000000b1414	stp	xzr, xzr, [sp]
00000000000b1418	str	xzr, [sp, #0x10]
00000000000b141c	mov	x1, sp
00000000000b1420	mov	x0, x19
00000000000b1424	bl	__ZNK6MolStg11DateWrittenEPNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000b1428	adrp	x0, 2372 ; 0x9f5000
00000000000b142c	add	x0, x0, #0x968
00000000000b1430	adrp	x1, 2151 ; 0x918000
00000000000b1434	add	x1, x1, #0x900 ; literal pool for: "  Written "
00000000000b1438	bl	__ZN8ccOutputlsEPKc
00000000000b143c	ldrsb	w8, [sp, #0x17]
00000000000b1440	ldr	x9, [sp]
00000000000b1444	cmp	w8, #0x0
00000000000b1448	mov	x8, sp
00000000000b144c	csel	x1, x9, x8, lt
00000000000b1450	bl	__ZN8ccOutputlsEPKc
00000000000b1454	mov	x19, x0
00000000000b1458	ldr	w8, [x0, #0x74]
00000000000b145c	cbnz	w8, 0xb14b4
00000000000b1460	ldr	x8, [x19, #0x78]!
00000000000b1464	ldur	x8, [x8, #-0x18]
00000000000b1468	add	x0, x19, x8
00000000000b146c	add	x8, sp, #0x18
00000000000b1470	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000000b1474	adrp	x1, 2291 ; 0x9a4000
00000000000b1478	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000000b147c	add	x0, sp, #0x18
00000000000b1480	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000000b1484	ldr	x8, [x0]
00000000000b1488	ldr	x8, [x8, #0x38]
00000000000b148c	mov	w1, #0xa
00000000000b1490	blr	x8
00000000000b1494	mov	x20, x0
00000000000b1498	add	x0, sp, #0x18
00000000000b149c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000000b14a0	mov	x0, x19
00000000000b14a4	mov	x1, x20
00000000000b14a8	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000000b14ac	mov	x0, x19
00000000000b14b0	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000000b14b4	ldrsb	w8, [sp, #0x17]
00000000000b14b8	tbz	w8, #0x1f, 0xb14c4
00000000000b14bc	ldr	x0, [sp]
00000000000b14c0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000b14c4	ldp	x29, x30, [sp, #0x30]
00000000000b14c8	ldp	x20, x19, [sp, #0x20]
00000000000b14cc	add	sp, sp, #0x40
00000000000b14d0	ret
00000000000b14d4	mov	x19, x0
00000000000b14d8	add	x0, sp, #0x18
00000000000b14dc	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000000b14e0	b	0xb14e8
00000000000b14e4	mov	x19, x0
00000000000b14e8	ldrsb	w8, [sp, #0x17]
00000000000b14ec	tbz	w8, #0x1f, 0xb14f8
00000000000b14f0	ldr	x0, [sp]
00000000000b14f4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000b14f8	mov	x0, x19
00000000000b14fc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolStg::MolStg(ccMoleculeOrReaction const*, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>&, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>&, unsigned short, unsigned short, int, unsigned int)`

- **符号原名**：`__ZN6MolStgC2EPK20ccMoleculeOrReactionRNSt3__13mapIPK10ccMoleculeNS3_6vectorIiNS3_9allocatorIiEEEENS3_4lessIS7_EENS9_INS3_4pairIKS7_SB_EEEEEESJ_ttij`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：55 行

```asm
00000000000ae768	stp	x26, x25, [sp, #-0x50]!
00000000000ae76c	stp	x24, x23, [sp, #0x10]
00000000000ae770	stp	x22, x21, [sp, #0x20]
00000000000ae774	stp	x20, x19, [sp, #0x30]
00000000000ae778	stp	x29, x30, [sp, #0x40]
00000000000ae77c	add	x29, sp, #0x40
00000000000ae780	mov	x21, x7
00000000000ae784	mov	x22, x5
00000000000ae788	mov	x23, x4
00000000000ae78c	mov	x24, x3
00000000000ae790	mov	x25, x2
00000000000ae794	mov	x26, x1
00000000000ae798	mov	x19, x0
00000000000ae79c	bl	__ZN16ccAbasTargetInfoC2Ev
00000000000ae7a0	add	x20, x0, #0x7b0
00000000000ae7a4	strh	wzr, [x0, #0x7b0]
00000000000ae7a8	strb	wzr, [x0, #0x7b2]
00000000000ae7ac	str	xzr, [x0, #0x7b8]
00000000000ae7b0	str	xzr, [x0, #0x7c8]
00000000000ae7b4	strb	wzr, [x0, #0x7d4]
00000000000ae7b8	movi.2d	v0, #0000000000000000
00000000000ae7bc	stur	q0, [x20, #0x28]
00000000000ae7c0	stur	q0, [x20, #0x38]
00000000000ae7c4	str	xzr, [x0, #0x800]
00000000000ae7c8	str	xzr, [x0, #0x7f8]
00000000000ae7cc	adrp	x8, 2319 ; 0x9bd000
00000000000ae7d0	add	x8, x8, #0x880
00000000000ae7d4	add	x8, x8, #0x10
00000000000ae7d8	str	x8, [x0, #0x7c0]
00000000000ae7dc	str	wzr, [x0, #0x808]
00000000000ae7e0	mov	w8, #0x1
00000000000ae7e4	str	w8, [x0, #0x7d0]
00000000000ae7e8	str	xzr, [x0, #0x818]
00000000000ae7ec	str	wzr, [x0, #0x820]
00000000000ae7f0	mov	x1, x26
00000000000ae7f4	mov	x2, x25
00000000000ae7f8	mov	x3, x24
00000000000ae7fc	mov	x4, x23
00000000000ae800	mov	x5, x22
00000000000ae804	mov	x7, x21
00000000000ae808	bl	__ZN6MolStg6UseMolEPK20ccMoleculeOrReactionRNSt3__13mapIPK10ccMoleculeNS3_6vectorIiNS3_9allocatorIiEEEENS3_4lessIS7_EENS9_INS3_4pairIKS7_SB_EEEEEESJ_ttij
00000000000ae80c	mov	x0, x19
00000000000ae810	ldp	x29, x30, [sp, #0x40]
00000000000ae814	ldp	x20, x19, [sp, #0x30]
00000000000ae818	ldp	x22, x21, [sp, #0x20]
00000000000ae81c	ldp	x24, x23, [sp, #0x10]
00000000000ae820	ldp	x26, x25, [sp], #0x50
00000000000ae824	ret
00000000000ae828	mov	x21, x0
00000000000ae82c	mov	x0, x20
00000000000ae830	bl	__ZN17ccAdHocSerializerD1Ev
00000000000ae834	mov	x0, x19
00000000000ae838	bl	__ZN16ccAbasTargetInfoD2Ev
00000000000ae83c	mov	x0, x21
00000000000ae840	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolStg::PackRxnInfo_Cc(std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const`

- **符号原名**：`__ZNK6MolStg14PackRxnInfo_CcERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：52 行

```asm
00000000000ae25c	sub	sp, sp, #0x40
00000000000ae260	stp	x22, x21, [sp, #0x10]
00000000000ae264	stp	x20, x19, [sp, #0x20]
00000000000ae268	stp	x29, x30, [sp, #0x30]
00000000000ae26c	add	x29, sp, #0x30
00000000000ae270	mov	x19, x1
00000000000ae274	mov	x20, x0
00000000000ae278	ldrh	w8, [x0, #0x730]
00000000000ae27c	cmp	w8, #0x6
00000000000ae280	b.lo	0xae308
00000000000ae284	add	x21, x20, #0x7b0
00000000000ae288	mov	w8, #0x1a
00000000000ae28c	strh	w8, [sp, #0xa]
00000000000ae290	add	x1, sp, #0xa
00000000000ae294	mov	x0, x19
00000000000ae298	mov	w2, #0x2
00000000000ae29c	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000000ae2a0	ldrh	w2, [x20, #0xfa]
00000000000ae2a4	cbz	x2, 0xae2bc
00000000000ae2a8	ldp	x8, x9, [x20, #0x138]
00000000000ae2ac	cmp	x8, x9
00000000000ae2b0	csel	x1, xzr, x8, eq
00000000000ae2b4	mov	x0, x19
00000000000ae2b8	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000000ae2bc	mov	w8, #0x1b
00000000000ae2c0	strh	w8, [sp, #0xc]
00000000000ae2c4	add	x1, sp, #0xc
00000000000ae2c8	mov	x0, x19
00000000000ae2cc	mov	w2, #0x2
00000000000ae2d0	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000000ae2d4	add	x2, x20, #0x100
00000000000ae2d8	mov	x0, x21
00000000000ae2dc	mov	x1, x19
00000000000ae2e0	bl	__ZNK17ccAdHocSerializer13Pack_setArrayERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEERK10ccSetArray
00000000000ae2e4	ldrh	w8, [x20, #0x730]
00000000000ae2e8	cmp	w8, #0xa
00000000000ae2ec	b.lo	0xae308
00000000000ae2f0	mov	w8, #0x20
00000000000ae2f4	strh	w8, [sp, #0xe]
00000000000ae2f8	add	x1, sp, #0xe
00000000000ae2fc	mov	x0, x19
00000000000ae300	mov	w2, #0x2
00000000000ae304	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
00000000000ae308	add	x0, x20, #0x7b0
00000000000ae30c	add	x2, x20, #0x3e8
00000000000ae310	mov	x1, x19
00000000000ae314	bl	__ZNK17ccAdHocSerializer13Pack_setArrayERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEERK10ccSetArray
00000000000ae318	ldp	x29, x30, [sp, #0x30]
00000000000ae31c	ldp	x20, x19, [sp, #0x20]
00000000000ae320	ldp	x22, x21, [sp, #0x10]
00000000000ae324	add	sp, sp, #0x40
00000000000ae328	ret
```

### `MolStg::DateWritten(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*) const`

- **符号原名**：`__ZNK6MolStg11DateWrittenEPNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：38 行

```asm
00000000000b12ec	sub	sp, sp, #0x50
00000000000b12f0	stp	x20, x19, [sp, #0x30]
00000000000b12f4	stp	x29, x30, [sp, #0x40]
00000000000b12f8	add	x29, sp, #0x40
00000000000b12fc	mov	x19, x0
00000000000b1300	cbz	x1, 0xb1370
00000000000b1304	mov	x20, x1
00000000000b1308	ldrsb	w8, [x1, #0x17]
00000000000b130c	tbnz	w8, #0x1f, 0xb131c
00000000000b1310	strb	wzr, [x20]
00000000000b1314	strb	wzr, [x20, #0x17]
00000000000b1318	b	0xb1328
00000000000b131c	ldr	x8, [x20]
00000000000b1320	strb	wzr, [x8]
00000000000b1324	str	xzr, [x20, #0x8]
00000000000b1328	ldr	w1, [x19, #0x814]
00000000000b132c	cbz	w1, 0xb1370
00000000000b1330	mov	x0, sp
00000000000b1334	bl	__ZN13csCompactTime4LoadEj
00000000000b1338	ldr	x8, [sp, #0x8]
00000000000b133c	stur	x8, [x29, #-0x18]
00000000000b1340	add	x8, sp, #0x10
00000000000b1344	sub	x0, x29, #0x18
00000000000b1348	mov	x1, #0x0
00000000000b134c	bl	__Z12csDateStringRKlPKc
00000000000b1350	ldrsb	w8, [x20, #0x17]
00000000000b1354	tbz	w8, #0x1f, 0xb1360
00000000000b1358	ldr	x0, [x20]
00000000000b135c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000b1360	ldr	q0, [sp, #0x10]
00000000000b1364	str	q0, [x20]
00000000000b1368	ldr	x8, [sp, #0x20]
00000000000b136c	str	x8, [x20, #0x10]
00000000000b1370	ldr	w0, [x19, #0x814]
00000000000b1374	ldp	x29, x30, [sp, #0x40]
00000000000b1378	ldp	x20, x19, [sp, #0x30]
00000000000b137c	add	sp, sp, #0x50
00000000000b1380	ret
```

### `MolStg::Dump(std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const`

- **符号原名**：`__ZNK6MolStg4DumpERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000000b1384	sub	sp, sp, #0xa0
00000000000b1388	stp	x20, x19, [sp, #0x80]
00000000000b138c	stp	x29, x30, [sp, #0x90]
00000000000b1390	add	x29, sp, #0x90
00000000000b1394	mov	x19, x1
00000000000b1398	mov	x20, x0
00000000000b139c	ldr	x8, [x1]
00000000000b13a0	ldur	x8, [x8, #-0x18]
00000000000b13a4	add	x8, x1, x8
00000000000b13a8	ldr	x2, [x8, #0x28]
00000000000b13ac	adrp	x1, 2372 ; 0x9f5000
00000000000b13b0	add	x1, x1, #0x968
00000000000b13b4	mov	x0, sp
00000000000b13b8	bl	__ZN14ccDivertOutputC1ER8ccOutputPNSt3__115basic_streambufIcNS2_11char_traitsIcEEEE
00000000000b13bc	mov	x0, x20
00000000000b13c0	bl	__ZNK6MolStg4DumpEv
00000000000b13c4	mov	x0, sp
00000000000b13c8	bl	__ZN14ccDivertOutputD1Ev
00000000000b13cc	mov	x0, x19
00000000000b13d0	ldp	x29, x30, [sp, #0x90]
00000000000b13d4	ldp	x20, x19, [sp, #0x80]
00000000000b13d8	add	sp, sp, #0xa0
00000000000b13dc	ret
00000000000b13e0	mov	x19, x0
00000000000b13e4	mov	x0, sp
00000000000b13e8	bl	__ZN14ccDivertOutputD1Ev
00000000000b13ec	mov	x0, x19
00000000000b13f0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolStg::MolStg()`

- **符号原名**：`__ZN6MolStgC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
00000000000ae644	stp	x29, x30, [sp, #-0x10]!
00000000000ae648	mov	x29, sp
00000000000ae64c	bl	__ZN16ccAbasTargetInfoC2Ev
00000000000ae650	add	x8, x0, #0x7b0
00000000000ae654	strh	wzr, [x0, #0x7b0]
00000000000ae658	strb	wzr, [x0, #0x7b2]
00000000000ae65c	str	xzr, [x0, #0x7b8]
00000000000ae660	str	xzr, [x0, #0x7c8]
00000000000ae664	strb	wzr, [x0, #0x7d4]
00000000000ae668	movi.2d	v0, #0000000000000000
00000000000ae66c	stur	q0, [x8, #0x28]
00000000000ae670	stur	q0, [x8, #0x38]
00000000000ae674	str	xzr, [x0, #0x800]
00000000000ae678	str	xzr, [x0, #0x7f8]
00000000000ae67c	adrp	x8, 2319 ; 0x9bd000
00000000000ae680	add	x8, x8, #0x880
00000000000ae684	add	x8, x8, #0x10
00000000000ae688	str	x8, [x0, #0x7c0]
00000000000ae68c	str	wzr, [x0, #0x808]
00000000000ae690	mov	w8, #0x1
00000000000ae694	str	w8, [x0, #0x7d0]
00000000000ae698	str	xzr, [x0, #0x818]
00000000000ae69c	str	wzr, [x0, #0x820]
00000000000ae6a0	ldp	x29, x30, [sp], #0x10
00000000000ae6a4	ret
```

### `MolStg::MolStg()`

- **符号原名**：`__ZN6MolStgC1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
00000000000ae704	stp	x29, x30, [sp, #-0x10]!
00000000000ae708	mov	x29, sp
00000000000ae70c	bl	__ZN16ccAbasTargetInfoC2Ev
00000000000ae710	add	x8, x0, #0x7b0
00000000000ae714	strh	wzr, [x0, #0x7b0]
00000000000ae718	strb	wzr, [x0, #0x7b2]
00000000000ae71c	str	xzr, [x0, #0x7b8]
00000000000ae720	str	xzr, [x0, #0x7c8]
00000000000ae724	strb	wzr, [x0, #0x7d4]
00000000000ae728	movi.2d	v0, #0000000000000000
00000000000ae72c	stur	q0, [x8, #0x28]
00000000000ae730	stur	q0, [x8, #0x38]
00000000000ae734	str	xzr, [x0, #0x800]
00000000000ae738	str	xzr, [x0, #0x7f8]
00000000000ae73c	adrp	x8, 2319 ; 0x9bd000
00000000000ae740	add	x8, x8, #0x880
00000000000ae744	add	x8, x8, #0x10
00000000000ae748	str	x8, [x0, #0x7c0]
00000000000ae74c	str	wzr, [x0, #0x808]
00000000000ae750	mov	w8, #0x1
00000000000ae754	str	w8, [x0, #0x7d0]
00000000000ae758	str	xzr, [x0, #0x818]
00000000000ae75c	str	wzr, [x0, #0x820]
00000000000ae760	ldp	x29, x30, [sp], #0x10
00000000000ae764	ret
```

### `MolStg::UseMol(ccMoleculeOrReaction const*, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>&, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>&, unsigned short, unsigned short, int, unsigned int)`

- **符号原名**：`__ZN6MolStg6UseMolEPK20ccMoleculeOrReactionRNSt3__13mapIPK10ccMoleculeNS3_6vectorIiNS3_9allocatorIiEEEENS3_4lessIS7_EENS9_INS3_4pairIKS7_SB_EEEEEESJ_ttij`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
00000000000ae844	sub	sp, sp, #0x40
00000000000ae848	stp	x20, x19, [sp, #0x20]
00000000000ae84c	stp	x29, x30, [sp, #0x30]
00000000000ae850	add	x29, sp, #0x30
00000000000ae854	mov	x20, x7
00000000000ae858	mov	x19, x0
00000000000ae85c	bl	__ZN16ccAbasTargetInfo6UseMolEPK20ccMoleculeOrReactionRNSt3__13mapIPK10ccMoleculeNS3_6vectorIiNS3_9allocatorIiEEEENS3_4lessIS7_EENS9_INS3_4pairIKS7_SB_EEEEEESJ_tt
00000000000ae860	add	x0, x19, #0x818
00000000000ae864	bl	__Z13DeleteAndNullI6csHiveEvRPT_
00000000000ae868	cbnz	w20, 0xae888
00000000000ae86c	mov	x0, #0x0
00000000000ae870	bl	0x889c4c ; symbol stub for: _time
00000000000ae874	str	x0, [sp, #0x18]
00000000000ae878	add	x0, sp, #0x8
00000000000ae87c	add	x1, sp, #0x18
00000000000ae880	bl	__ZN13csCompactTime4LoadERKl
00000000000ae884	ldr	w20, [sp, #0x8]
00000000000ae888	str	w20, [x19, #0x814]
00000000000ae88c	ldp	x29, x30, [sp, #0x30]
00000000000ae890	ldp	x20, x19, [sp, #0x20]
00000000000ae894	add	sp, sp, #0x40
00000000000ae898	ret
```

### `MolStg::~MolStg()`

- **符号原名**：`__ZN6MolStgD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
00000000000ae89c	stp	x20, x19, [sp, #-0x20]!
00000000000ae8a0	stp	x29, x30, [sp, #0x10]
00000000000ae8a4	add	x29, sp, #0x10
00000000000ae8a8	mov	x19, x0
00000000000ae8ac	add	x0, x0, #0x818
00000000000ae8b0	bl	__Z13DeleteAndNullI6csHiveEvRPT_
00000000000ae8b4	adrp	x8, 2319 ; 0x9bd000
00000000000ae8b8	add	x8, x8, #0x948
00000000000ae8bc	add	x8, x8, #0x10
00000000000ae8c0	str	x8, [x19, #0x7c0]
00000000000ae8c4	add	x0, x19, #0x7e0
00000000000ae8c8	bl	__Z13DeleteAndNullINSt3__16vectorIcNS0_9allocatorIcEEEEEvRPT_
00000000000ae8cc	adrp	x8, 2319 ; 0x9bd000
00000000000ae8d0	add	x8, x8, #0x9b8
00000000000ae8d4	add	x8, x8, #0x10
00000000000ae8d8	str	x8, [x19, #0x7c0]
00000000000ae8dc	add	x0, x19, #0x7c8
00000000000ae8e0	bl	__Z13DeleteAndNullINSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiNS0_4lessIS7_EENS5_INS0_4pairIKS7_iEEEEEEEvRPT_
00000000000ae8e4	mov	x0, x19
00000000000ae8e8	ldp	x29, x30, [sp, #0x10]
00000000000ae8ec	ldp	x20, x19, [sp], #0x20
00000000000ae8f0	b	__ZN16ccAbasTargetInfoD2Ev
```

### `MolStg::DateWritten(csCompactTime&) const`

- **符号原名**：`__ZNK6MolStg11DateWrittenER13csCompactTime`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
00000000000b12a4	sub	sp, sp, #0x30
00000000000b12a8	stp	x20, x19, [sp, #0x10]
00000000000b12ac	stp	x29, x30, [sp, #0x20]
00000000000b12b0	add	x29, sp, #0x20
00000000000b12b4	mov	x19, x1
00000000000b12b8	mov	x20, x0
00000000000b12bc	ldr	w1, [x0, #0x814]
00000000000b12c0	mov	x0, sp
00000000000b12c4	bl	__ZN13csCompactTime4LoadEj
00000000000b12c8	ldr	q0, [sp]
00000000000b12cc	str	q0, [x19]
00000000000b12d0	ldr	w8, [x20, #0x814]
00000000000b12d4	cmp	w8, #0x0
00000000000b12d8	cset	w0, ne
00000000000b12dc	ldp	x29, x30, [sp, #0x20]
00000000000b12e0	ldp	x20, x19, [sp, #0x10]
00000000000b12e4	add	sp, sp, #0x30
00000000000b12e8	ret
```

### `MolStg::SetHive(csHive*)`

- **符号原名**：`__ZN6MolStg7SetHiveEP6csHive`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
00000000000b1500	stp	x20, x19, [sp, #-0x20]!
00000000000b1504	stp	x29, x30, [sp, #0x10]
00000000000b1508	add	x29, sp, #0x10
00000000000b150c	mov	x19, x1
00000000000b1510	mov	x20, x0
00000000000b1514	add	x0, x0, #0x818
00000000000b1518	bl	__Z13DeleteAndNullI6csHiveEvRPT_
00000000000b151c	str	x19, [x20, #0x818]
00000000000b1520	ldp	x29, x30, [sp, #0x10]
00000000000b1524	ldp	x20, x19, [sp], #0x20
00000000000b1528	ret
```

### `MolStg::Serialize(void const*, int, unsigned short*)`

- **符号原名**：`__ZN6MolStg9SerializeEPKviPt`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
00000000000b0ff0	ldrh	w8, [x1]
00000000000b0ff4	ldur	w2, [x1, #0x2]
00000000000b0ff8	add	x1, x1, #0x6
00000000000b0ffc	strh	w8, [x3]
00000000000b1000	mov	x3, x8
00000000000b1004	mov	w4, #0x0
00000000000b1008	mov	x5, #0x0
00000000000b100c	b	__ZN6MolStg15UnpackStructureEPKciiiPP5ccErr
```

