# 类反汇编规范：`CMLFile`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：15

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CMLFile::CMLToCDXCoord(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 21 | Medium |
| `CMLFile::BuildOneCDXNode(int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::map<int, CDXNode*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, CDXNode*>>>&, int&) const` | 297 | Complex |
| `CMLFile::BuildCDXNode(CXmlNode const*, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, int, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, int>>>&, std::__1::map<int, CDXNode*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, CDXNode*>>>&, int&) const` | 548 | Complex |
| `CMLFile::BuildCDXFragment(CXmlNode const*, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, int, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, int>>>&, std::__1::map<int, CDXNode*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, CDXNode*>>>&, int&) const` | 2803 | Complex |
| `CMLFile::GenerateCDXTree(CDXPage*, int&) const` | 213 | Complex |
| `CMLFile::operator CDXObject*() const` | 129 | Complex |
| `CMLFile::CMLFile(std::__1::basic_istream<char, std::__1::char_traits<char>>&)` | 33 | Complex |
| `CMLFile::CMLFile(std::__1::basic_istream<char, std::__1::char_traits<char>>&)` | 1 | Trivial/Inline |
| `CMLFile::~CMLFile()` | 14 | Medium |
| `CMLFile::~CMLFile()` | 14 | Medium |
| `CMLFile::CDXToCMLCoord(int) const` | 19 | Medium |
| `CMLFile::ReadFragment(CXmlNode*, CDXObject const*, std::__1::map<CDXNode const*, std::__1::vector<CDXNode*, std::__1::allocator<CDXNode*>>, std::__1::less<CDXNode const*>, std::__1::allocator<std::__1::pair<CDXNode const* const, std::__1::vector<CDXNode*, std::__1::allocator<CDXNode*>>>>>&, CDXObject const*)` | 1708 | Complex |
| `CMLFile::CMLFile(CDXObject const*)` | 433 | Complex |
| `CMLFile::CMLFile(CDXObject const*)` | 1 | Trivial/Inline |
| `CMLFile::str() const` | 60 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CMLFile::BuildCDXFragment(CXmlNode const*, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, int, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, int>>>&, std::__1::map<int, CDXNode*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, CDXNode*>>>&, int&) const`

- **符号原名**：`__ZNK7CMLFile16BuildCDXFragmentEPK8CXmlNodeRNSt3__13mapINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEiNS3_4lessISA_EENS8_INS3_4pairIKSA_iEEEEEERNS4_IiP7CDXNodeNSB_IiEENS8_INSD_IKiSK_EEEEEERi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：2803 行

```asm
000000000062fd64	stp	x28, x27, [sp, #-0x60]!
000000000062fd68	stp	x26, x25, [sp, #0x10]
000000000062fd6c	stp	x24, x23, [sp, #0x20]
000000000062fd70	stp	x22, x21, [sp, #0x30]
000000000062fd74	stp	x20, x19, [sp, #0x40]
000000000062fd78	stp	x29, x30, [sp, #0x50]
000000000062fd7c	add	x29, sp, #0x50
000000000062fd80	sub	sp, sp, #0xdb0
000000000062fd84	str	x4, [sp, #0x68]
000000000062fd88	mov	x22, x3
000000000062fd8c	str	x2, [sp, #0x80]
000000000062fd90	mov	x19, x1
000000000062fd94	mov	x24, x0
000000000062fd98	adrp	x1, 742 ; 0x915000
000000000062fd9c	add	x1, x1, #0x6d2 ; literal pool for: "id"
000000000062fda0	add	x0, sp, #0xc90
000000000062fda4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000062fda8	add	x1, sp, #0xc90
000000000062fdac	str	x19, [sp, #0x58]
000000000062fdb0	mov	x0, x19
000000000062fdb4	bl	__ZNK8CXmlNode12GetAttributeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000062fdb8	ldrb	w8, [x0, #0x17]
000000000062fdbc	sxtb	w9, w8
000000000062fdc0	ldr	x10, [x0, #0x8]
000000000062fdc4	cmp	w9, #0x0
000000000062fdc8	csel	x19, x10, x8, lt
000000000062fdcc	ldrsb	w8, [sp, #0xca7]
000000000062fdd0	tbnz	w8, #0x1f, 0x62fe2c
000000000062fdd4	cbz	x19, 0x62fe38
000000000062fdd8	adrp	x1, 742 ; 0x915000
000000000062fddc	add	x1, x1, #0x6d2 ; literal pool for: "id"
000000000062fde0	add	x0, sp, #0xc90
000000000062fde4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000062fde8	add	x1, sp, #0xc90
000000000062fdec	ldr	x0, [sp, #0x58]
000000000062fdf0	bl	__ZNK8CXmlNode12GetAttributeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000062fdf4	mov	x1, x0
000000000062fdf8	str	x1, [sp, #0xb40]
000000000062fdfc	adrp	x2, 885 ; 0x9a4000
000000000062fe00	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000062fe04	add	x3, sp, #0xb40
000000000062fe08	add	x4, sp, #0xa30
000000000062fe0c	ldr	x0, [sp, #0x80]
000000000062fe10	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000062fe14	ldr	w19, [x0, #0x38]
000000000062fe18	ldrsb	w8, [sp, #0xca7]
000000000062fe1c	tbz	w8, #0x1f, 0x62fe48
000000000062fe20	ldr	x0, [sp, #0xc90]
000000000062fe24	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062fe28	b	0x62fe48
000000000062fe2c	ldr	x0, [sp, #0xc90]
000000000062fe30	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062fe34	cbnz	x19, 0x62fdd8
000000000062fe38	ldr	x9, [sp, #0x68]
000000000062fe3c	ldr	w8, [x9]
000000000062fe40	add	w19, w8, #0x1
000000000062fe44	str	w19, [x9]
000000000062fe48	mov	w0, #0x158
000000000062fe4c	bl	0x889298 ; symbol stub for: __Znwm
000000000062fe50	str	x0, [sp, #0x78]
000000000062fe54	mov	x1, x19
000000000062fe58	bl	__ZN11CDXFragmentC1Ei
000000000062fe5c	adrp	x1, 778 ; 0x939000
000000000062fe60	add	x1, x1, #0x7f5 ; literal pool for: "atomArray"
000000000062fe64	add	x0, sp, #0xc90
000000000062fe68	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000062fe6c	add	x1, sp, #0xc90
000000000062fe70	ldr	x0, [sp, #0x58]
000000000062fe74	mov	x2, #0x0
000000000062fe78	mov	x3, #0x0
000000000062fe7c	bl	__ZNK8CXmlNode13GetFirstChildERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPKcSA_
000000000062fe80	mov	x25, x0
000000000062fe84	ldrsb	w8, [sp, #0xca7]
000000000062fe88	tbz	w8, #0x1f, 0x62fe94
000000000062fe8c	ldr	x0, [sp, #0xc90]
000000000062fe90	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062fe94	str	x22, [sp, #0x60]
000000000062fe98	cbz	x25, 0x630b3c
000000000062fe9c	str	xzr, [sp, #0xc70]
000000000062fea0	str	xzr, [sp, #0xc68]
000000000062fea4	str	xzr, [sp, #0xc78]
000000000062fea8	adrp	x1, 745 ; 0x918000
000000000062feac	add	x1, x1, #0x372 ; literal pool for: "atom"
000000000062feb0	add	x0, sp, #0xc90
000000000062feb4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000062feb8	add	x1, sp, #0xc90
000000000062febc	add	x2, sp, #0xc68
000000000062fec0	mov	x0, x25
000000000062fec4	bl	__ZNK8CXmlNode16SelectChildNodesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERNS0_6vectorIPKS_NS4_ISB_EEEE
000000000062fec8	ldrsb	w8, [sp, #0xca7]
000000000062fecc	tbz	w8, #0x1f, 0x62fed8
000000000062fed0	ldr	x0, [sp, #0xc90]
000000000062fed4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062fed8	ldr	x19, [sp, #0xc68]
000000000062fedc	ldr	x8, [sp, #0xc70]
000000000062fee0	cmp	x19, x8
000000000062fee4	b.eq	0x62ff20
000000000062fee8	ldr	x1, [x19]
000000000062feec	mov	x0, x24
000000000062fef0	ldr	x2, [sp, #0x80]
000000000062fef4	mov	x3, x22
000000000062fef8	ldr	x4, [sp, #0x68]
000000000062fefc	bl	__ZNK7CMLFile12BuildCDXNodeEPK8CXmlNodeRNSt3__13mapINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEiNS3_4lessISA_EENS8_INS3_4pairIKSA_iEEEEEERNS4_IiP7CDXNodeNSB_IiEENS8_INSD_IKiSK_EEEEEERi
000000000062ff00	mov	x1, x0
000000000062ff04	ldr	x0, [sp, #0x78]
000000000062ff08	bl	__ZN9CDXObject8AddChildEPS_
000000000062ff0c	add	x19, x19, #0x8
000000000062ff10	ldr	x8, [sp, #0xc70]
000000000062ff14	cmp	x19, x8
000000000062ff18	b.ne	0x62fee8
000000000062ff1c	b	0x630b2c
000000000062ff20	adrp	x1, 742 ; 0x915000
000000000062ff24	add	x1, x1, #0x6d2 ; literal pool for: "id"
000000000062ff28	add	x0, sp, #0xc90
000000000062ff2c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000062ff30	add	x8, sp, #0xc50
000000000062ff34	add	x1, sp, #0xc90
000000000062ff38	mov	x0, x25
000000000062ff3c	mov	w2, #0x0
000000000062ff40	mov	x3, #0x0
000000000062ff44	bl	__ZL21GetAttributeOrBuiltinPK8CXmlNodeRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEiPS8_
000000000062ff48	ldrsb	w8, [sp, #0xca7]
000000000062ff4c	tbz	w8, #0x1f, 0x62ff58
000000000062ff50	ldr	x0, [sp, #0xc90]
000000000062ff54	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062ff58	ldrb	w8, [sp, #0xc67]
000000000062ff5c	sxtb	w10, w8
000000000062ff60	ldr	x9, [sp, #0xc58]
000000000062ff64	cmp	w10, #0x0
000000000062ff68	csel	x11, x9, x8, lt
000000000062ff6c	cbnz	x11, 0x62ffe0
000000000062ff70	adrp	x1, 778 ; 0x939000
000000000062ff74	add	x1, x1, #0x7ff ; literal pool for: "Id"
000000000062ff78	add	x0, sp, #0xb40
000000000062ff7c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000062ff80	add	x8, sp, #0xc90
000000000062ff84	add	x1, sp, #0xb40
000000000062ff88	mov	x0, x25
000000000062ff8c	mov	w2, #0x0
000000000062ff90	mov	x3, #0x0
000000000062ff94	bl	__ZL21GetAttributeOrBuiltinPK8CXmlNodeRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEiPS8_
000000000062ff98	ldrsb	w8, [sp, #0xc67]
000000000062ff9c	tbz	w8, #0x1f, 0x62ffa8
000000000062ffa0	ldr	x0, [sp, #0xc50]
000000000062ffa4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062ffa8	add	x8, sp, #0x3b0
000000000062ffac	ldr	q0, [x8, #0x8e0]
000000000062ffb0	str	q0, [x8, #0x8a0]
000000000062ffb4	ldr	x8, [sp, #0xca0]
000000000062ffb8	str	x8, [sp, #0xc60]
000000000062ffbc	strb	wzr, [sp, #0xca7]
000000000062ffc0	strb	wzr, [sp, #0xc90]
000000000062ffc4	ldrsb	w8, [sp, #0xb57]
000000000062ffc8	tbz	w8, #0x1f, 0x62ffd4
000000000062ffcc	ldr	x0, [sp, #0xb40]
000000000062ffd0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062ffd4	ldrb	w8, [sp, #0xc67]
000000000062ffd8	ldr	x9, [sp, #0xc58]
000000000062ffdc	mov	x10, x8
000000000062ffe0	sxtb	w11, w10
000000000062ffe4	cmp	w11, #0x0
000000000062ffe8	csel	x11, x9, x8, lt
000000000062ffec	cbnz	x11, 0x630060
000000000062fff0	adrp	x1, 778 ; 0x939000
000000000062fff4	add	x1, x1, #0x802 ; literal pool for: "ID"
000000000062fff8	add	x0, sp, #0xb40
000000000062fffc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000630000	add	x8, sp, #0xc90
0000000000630004	add	x1, sp, #0xb40
0000000000630008	mov	x0, x25
000000000063000c	mov	w2, #0x0
0000000000630010	mov	x3, #0x0
0000000000630014	bl	__ZL21GetAttributeOrBuiltinPK8CXmlNodeRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEiPS8_
0000000000630018	ldrsb	w8, [sp, #0xc67]
000000000063001c	tbz	w8, #0x1f, 0x630028
0000000000630020	ldr	x0, [sp, #0xc50]
0000000000630024	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000630028	add	x8, sp, #0x3b0
000000000063002c	ldr	q0, [x8, #0x8e0]
0000000000630030	str	q0, [x8, #0x8a0]
0000000000630034	ldr	x8, [sp, #0xca0]
0000000000630038	str	x8, [sp, #0xc60]
000000000063003c	strb	wzr, [sp, #0xca7]
0000000000630040	strb	wzr, [sp, #0xc90]
0000000000630044	ldrsb	w8, [sp, #0xb57]
0000000000630048	tbz	w8, #0x1f, 0x630054
000000000063004c	ldr	x0, [sp, #0xb40]
0000000000630050	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000630054	ldrb	w8, [sp, #0xc67]
0000000000630058	ldr	x9, [sp, #0xc58]
000000000063005c	mov	x10, x8
0000000000630060	sxtb	w11, w10
0000000000630064	cmp	w11, #0x0
0000000000630068	csel	x11, x9, x8, lt
000000000063006c	cbnz	x11, 0x6300e0
0000000000630070	adrp	x1, 777 ; 0x939000
0000000000630074	add	x1, x1, #0x805 ; literal pool for: "atomId"
0000000000630078	add	x0, sp, #0xb40
000000000063007c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000630080	add	x8, sp, #0xc90
0000000000630084	add	x1, sp, #0xb40
0000000000630088	mov	x0, x25
000000000063008c	mov	w2, #0x0
0000000000630090	mov	x3, #0x0
0000000000630094	bl	__ZL21GetAttributeOrBuiltinPK8CXmlNodeRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEiPS8_
0000000000630098	ldrsb	w8, [sp, #0xc67]
000000000063009c	tbz	w8, #0x1f, 0x6300a8
00000000006300a0	ldr	x0, [sp, #0xc50]
00000000006300a4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006300a8	add	x8, sp, #0x3b0
00000000006300ac	ldr	q0, [x8, #0x8e0]
00000000006300b0	str	q0, [x8, #0x8a0]
00000000006300b4	ldr	x8, [sp, #0xca0]
00000000006300b8	str	x8, [sp, #0xc60]
00000000006300bc	strb	wzr, [sp, #0xca7]
00000000006300c0	strb	wzr, [sp, #0xc90]
00000000006300c4	ldrsb	w8, [sp, #0xb57]
00000000006300c8	tbz	w8, #0x1f, 0x6300d4
00000000006300cc	ldr	x0, [sp, #0xb40]
00000000006300d0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006300d4	ldrb	w8, [sp, #0xc67]
00000000006300d8	ldr	x9, [sp, #0xc58]
00000000006300dc	mov	x10, x8
00000000006300e0	sxtb	w10, w10
00000000006300e4	cmp	w10, #0x0
00000000006300e8	csel	x8, x9, x8, lt
00000000006300ec	cbnz	x8, 0x630154
00000000006300f0	adrp	x1, 777 ; 0x939000
00000000006300f4	add	x1, x1, #0x80c ; literal pool for: "atomID"
00000000006300f8	add	x0, sp, #0xb40
00000000006300fc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000630100	add	x8, sp, #0xc90
0000000000630104	add	x1, sp, #0xb40
0000000000630108	mov	x0, x25
000000000063010c	mov	w2, #0x0
0000000000630110	mov	x3, #0x0
0000000000630114	bl	__ZL21GetAttributeOrBuiltinPK8CXmlNodeRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEiPS8_
0000000000630118	ldrsb	w8, [sp, #0xc67]
000000000063011c	tbz	w8, #0x1f, 0x630128
0000000000630120	ldr	x0, [sp, #0xc50]
0000000000630124	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000630128	add	x8, sp, #0x3b0
000000000063012c	ldr	q0, [x8, #0x8e0]
0000000000630130	str	q0, [x8, #0x8a0]
0000000000630134	ldr	x8, [sp, #0xca0]
0000000000630138	str	x8, [sp, #0xc60]
000000000063013c	strb	wzr, [sp, #0xca7]
0000000000630140	strb	wzr, [sp, #0xc90]
0000000000630144	ldrsb	w8, [sp, #0xb57]
0000000000630148	tbz	w8, #0x1f, 0x630154
; ... (truncated 2553 instructions)
```

### `CMLFile::ReadFragment(CXmlNode*, CDXObject const*, std::__1::map<CDXNode const*, std::__1::vector<CDXNode*, std::__1::allocator<CDXNode*>>, std::__1::less<CDXNode const*>, std::__1::allocator<std::__1::pair<CDXNode const* const, std::__1::vector<CDXNode*, std::__1::allocator<CDXNode*>>>>>&, CDXObject const*)`

- **符号原名**：`__ZN7CMLFile12ReadFragmentEP8CXmlNodePK9CDXObjectRNSt3__13mapIPK7CDXNodeNS5_6vectorIPS7_NS5_9allocatorISB_EEEENS5_4lessIS9_EENSC_INS5_4pairIKS9_SE_EEEEEES4_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1708 行

```asm
00000000006e9094	sub	sp, sp, #0x180
00000000006e9098	stp	d11, d10, [sp, #0x100]
00000000006e909c	stp	d9, d8, [sp, #0x110]
00000000006e90a0	stp	x28, x27, [sp, #0x120]
00000000006e90a4	stp	x26, x25, [sp, #0x130]
00000000006e90a8	stp	x24, x23, [sp, #0x140]
00000000006e90ac	stp	x22, x21, [sp, #0x150]
00000000006e90b0	stp	x20, x19, [sp, #0x160]
00000000006e90b4	stp	x29, x30, [sp, #0x170]
00000000006e90b8	add	x29, sp, #0x170
00000000006e90bc	str	x4, [sp, #0x28]
00000000006e90c0	stp	x3, x1, [sp, #0x10]
00000000006e90c4	mov	x19, x2
00000000006e90c8	mov	x24, x0
00000000006e90cc	mov	x0, x2
00000000006e90d0	mov	w1, #0x8004
00000000006e90d4	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000006e90d8	cmp	x0, x1
00000000006e90dc	b.eq	0x6ea864
00000000006e90e0	mov	x26, x0
00000000006e90e4	mov	x25, x1
00000000006e90e8	adrp	x1, 592 ; 0x939000
00000000006e90ec	add	x1, x1, #0x7f5 ; literal pool for: "atomArray"
00000000006e90f0	sub	x0, x29, #0x90
00000000006e90f4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006e90f8	sub	x1, x29, #0x90
00000000006e90fc	ldr	x0, [sp, #0x18]
00000000006e9100	bl	__ZN8CXmlNode11CreateChildERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006e9104	mov	x27, x0
00000000006e9108	ldursb	w8, [x29, #-0x79]
00000000006e910c	tbnz	w8, #0x1f, 0x6e9118
00000000006e9110	cbnz	x27, 0x6e9124
00000000006e9114	b	0x6ea864
00000000006e9118	ldur	x0, [x29, #-0x90]
00000000006e911c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006e9120	cbz	x27, 0x6ea864
00000000006e9124	str	x19, [sp, #0x8]
00000000006e9128	str	xzr, [sp, #0x20]
00000000006e912c	adrp	x28, 748 ; 0x9d5000
00000000006e9130	add	x28, x28, #0x3e0
00000000006e9134	adrp	x19, 725 ; 0x9be000
00000000006e9138	add	x19, x19, #0xc00
00000000006e913c	adrp	x8, 626 ; 0x95b000
00000000006e9140	ldr	d9, [x8, #0xbe8]
00000000006e9144	mov	w23, #0x118
00000000006e9148	ldr	x0, [x26, #0x28]
00000000006e914c	cbz	x0, 0x6e9a7c
00000000006e9150	mov	x1, x28
00000000006e9154	mov	x2, x19
00000000006e9158	mov	x3, #0x0
00000000006e915c	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000006e9160	cbz	x0, 0x6e9a7c
00000000006e9164	mov	x20, x0
00000000006e9168	ldr	w8, [x0, #0x13c]
00000000006e916c	cmp	w8, #0xe
00000000006e9170	b.hi	0x6e9a7c
00000000006e9174	adrp	x11, 641 ; 0x96a000
00000000006e9178	add	x11, x11, #0x408
00000000006e917c	adr	x9, #16
00000000006e9180	ldrh	w10, [x11, x8, lsl #1]
00000000006e9184	add	x9, x9, x10, lsl #2
00000000006e9188	br	x9
00000000006e918c	sub	x0, x29, #0x90
00000000006e9190	adrp	x1, 559 ; 0x918000
00000000006e9194	add	x1, x1, #0x372 ; literal pool for: "atom"
00000000006e9198	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006e919c	sub	x1, x29, #0x90
00000000006e91a0	mov	x0, x27
00000000006e91a4	bl	__ZN8CXmlNode11CreateChildERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006e91a8	mov	x22, x0
00000000006e91ac	ldursb	w8, [x29, #-0x79]
00000000006e91b0	tbnz	w8, #0x1f, 0x6e91bc
00000000006e91b4	cbnz	x22, 0x6e91c8
00000000006e91b8	b	0x6e9a7c
00000000006e91bc	ldur	x0, [x29, #-0x90]
00000000006e91c0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006e91c4	cbz	x22, 0x6e9a7c
00000000006e91c8	sub	x0, x29, #0x90
00000000006e91cc	adrp	x1, 556 ; 0x915000
00000000006e91d0	add	x1, x1, #0x6d2 ; literal pool for: "id"
00000000006e91d4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006e91d8	ldr	w0, [x20, #0x8]
00000000006e91dc	add	x8, sp, #0xa0
00000000006e91e0	mov	x1, #0x0
00000000006e91e4	bl	__ZN2cs8NumToStrEiPKc
00000000006e91e8	add	x0, sp, #0xa0
00000000006e91ec	mov	x1, #0x0
00000000006e91f0	adrp	x2, 556 ; 0x915000
00000000006e91f4	add	x2, x2, #0x4ad ; literal pool for: "a"
00000000006e91f8	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000006e91fc	ldr	q0, [x0]
00000000006e9200	ldr	x8, [x0, #0x10]
00000000006e9204	stur	x8, [x29, #-0xa0]
00000000006e9208	stur	q0, [x29, #-0xb0]
00000000006e920c	stp	xzr, xzr, [x0, #0x8]
00000000006e9210	str	xzr, [x0]
00000000006e9214	sub	x1, x29, #0x90
00000000006e9218	sub	x2, x29, #0xb0
00000000006e921c	mov	x0, x22
00000000006e9220	bl	__ZN8CXmlNode12AddAttributeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000006e9224	ldursb	w8, [x29, #-0x99]
00000000006e9228	tbz	w8, #0x1f, 0x6e9234
00000000006e922c	ldur	x0, [x29, #-0xb0]
00000000006e9230	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006e9234	ldrsb	w8, [sp, #0xb7]
00000000006e9238	tbz	w8, #0x1f, 0x6e9244
00000000006e923c	ldr	x0, [sp, #0xa0]
00000000006e9240	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006e9244	ldursb	w8, [x29, #-0x79]
00000000006e9248	tbz	w8, #0x1f, 0x6e9254
00000000006e924c	ldur	x0, [x29, #-0x90]
00000000006e9250	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006e9254	sub	x0, x29, #0x90
00000000006e9258	adrp	x1, 592 ; 0x939000
00000000006e925c	add	x1, x1, #0x7c0 ; literal pool for: "elementType"
00000000006e9260	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006e9264	sub	x0, x29, #0xb0
00000000006e9268	adrp	x1, 556 ; 0x915000
00000000006e926c	add	x1, x1, #0x3cf ; literal pool for: "R"
00000000006e9270	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006e9274	sub	x1, x29, #0x90
00000000006e9278	sub	x2, x29, #0xb0
00000000006e927c	mov	x0, x22
00000000006e9280	bl	__ZN8CXmlNode12AddAttributeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000006e9284	ldursb	w8, [x29, #-0x99]
00000000006e9288	tbz	w8, #0x1f, 0x6e9294
00000000006e928c	ldur	x0, [x29, #-0xb0]
00000000006e9290	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006e9294	ldursb	w8, [x29, #-0x79]
00000000006e9298	tbz	w8, #0x1f, 0x6e92a4
00000000006e929c	ldur	x0, [x29, #-0x90]
00000000006e92a0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006e92a4	ldr	w8, [x20, #0x138]
00000000006e92a8	cbz	w8, 0x6e92fc
00000000006e92ac	sub	x0, x29, #0x90
00000000006e92b0	adrp	x1, 592 ; 0x939000
00000000006e92b4	add	x1, x1, #0x7cc ; literal pool for: "formalCharge"
00000000006e92b8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006e92bc	ldrsb	w0, [x20, #0x13b]
00000000006e92c0	sub	x8, x29, #0xb0
00000000006e92c4	mov	x1, #0x0
00000000006e92c8	bl	__ZN2cs8NumToStrEiPKc
00000000006e92cc	sub	x1, x29, #0x90
00000000006e92d0	sub	x2, x29, #0xb0
00000000006e92d4	mov	x0, x22
00000000006e92d8	bl	__ZN8CXmlNode12AddAttributeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000006e92dc	ldursb	w8, [x29, #-0x99]
00000000006e92e0	tbz	w8, #0x1f, 0x6e92ec
00000000006e92e4	ldur	x0, [x29, #-0xb0]
00000000006e92e8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006e92ec	ldursb	w8, [x29, #-0x79]
00000000006e92f0	tbz	w8, #0x1f, 0x6e92fc
00000000006e92f4	ldur	x0, [x29, #-0x90]
00000000006e92f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006e92fc	ldrh	w8, [x20, #0x144]
00000000006e9300	cbz	w8, 0x6e9354
00000000006e9304	sub	x0, x29, #0x90
00000000006e9308	adrp	x1, 568 ; 0x921000
00000000006e930c	add	x1, x1, #0x403 ; literal pool for: "isotope"
00000000006e9310	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006e9314	ldrsh	w0, [x20, #0x144]
00000000006e9318	sub	x8, x29, #0xb0
00000000006e931c	mov	x1, #0x0
00000000006e9320	bl	__ZN2cs8NumToStrEiPKc
00000000006e9324	sub	x1, x29, #0x90
00000000006e9328	sub	x2, x29, #0xb0
00000000006e932c	mov	x0, x22
00000000006e9330	bl	__ZN8CXmlNode12AddAttributeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000006e9334	ldursb	w8, [x29, #-0x99]
00000000006e9338	tbz	w8, #0x1f, 0x6e9344
00000000006e933c	ldur	x0, [x29, #-0xb0]
00000000006e9340	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006e9344	ldursb	w8, [x29, #-0x79]
00000000006e9348	tbz	w8, #0x1f, 0x6e9354
00000000006e934c	ldur	x0, [x29, #-0x90]
00000000006e9350	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006e9354	ldrh	w21, [x20, #0x142]
00000000006e9358	mov	w8, #0xffff
00000000006e935c	cmp	w21, w8
00000000006e9360	b.eq	0x6e9414
00000000006e9364	ldp	x8, x9, [x20, #0x1e8]
00000000006e9368	cmp	x8, x9
00000000006e936c	b.eq	0x6e9384
00000000006e9370	ldr	x10, [x8], #0x8
00000000006e9374	ldrh	w10, [x10, #0x140]
00000000006e9378	cmp	w10, #0x1
00000000006e937c	cinc	w21, w21, eq
00000000006e9380	b	0x6e9368
00000000006e9384	mov	x0, x20
00000000006e9388	mov	x1, #0x0
00000000006e938c	bl	__Z12GetNodesTextPK7CDXNodePPK7CDXText
00000000006e9390	ldrb	w8, [x0, #0x17]
00000000006e9394	sxtb	w9, w8
00000000006e9398	ldr	x10, [x0, #0x8]
00000000006e939c	cmp	w9, #0x0
00000000006e93a0	csel	x8, x10, x8, lt
00000000006e93a4	cmp	x8, #0x0
00000000006e93a8	ccmp	w21, #0x0, #0x4, eq
00000000006e93ac	b.eq	0x6e93c4
00000000006e93b0	ldrh	w8, [x20, #0x180]
00000000006e93b4	and	w8, w8, #0xfffe
00000000006e93b8	cmp	w8, #0x42e
00000000006e93bc	cset	w8, eq
00000000006e93c0	sub	w21, w21, w8
00000000006e93c4	sub	x0, x29, #0x90
00000000006e93c8	adrp	x1, 592 ; 0x939000
00000000006e93cc	add	x1, x1, #0x7d9 ; literal pool for: "hydrogenCount"
00000000006e93d0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006e93d4	sub	x8, x29, #0xb0
00000000006e93d8	mov	x0, x21
00000000006e93dc	mov	x1, #0x0
00000000006e93e0	bl	__ZN2cs8NumToStrEiPKc
00000000006e93e4	sub	x1, x29, #0x90
00000000006e93e8	sub	x2, x29, #0xb0
00000000006e93ec	mov	x0, x22
00000000006e93f0	bl	__ZN8CXmlNode12AddAttributeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000006e93f4	ldursb	w8, [x29, #-0x99]
00000000006e93f8	tbz	w8, #0x1f, 0x6e9404
00000000006e93fc	ldur	x0, [x29, #-0xb0]
00000000006e9400	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006e9404	ldursb	w8, [x29, #-0x79]
00000000006e9408	tbz	w8, #0x1f, 0x6e9414
00000000006e940c	ldur	x0, [x29, #-0x90]
00000000006e9410	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006e9414	mov	x19, x28
00000000006e9418	ldr	w8, [x20, #0xf0]
00000000006e941c	tbnz	w8, #0x1, 0x6e952c
00000000006e9420	mov	w23, #0x0
00000000006e9424	mov	w28, #0x0
00000000006e9428	tbnz	w8, #0x0, 0x6e969c
00000000006e942c	ldr	x0, [sp, #0x28]
00000000006e9430	cbz	x0, 0x6e978c
00000000006e9434	mov	x1, x19
00000000006e9438	adrp	x2, 725 ; 0x9be000
00000000006e943c	add	x2, x2, #0xc00
00000000006e9440	mov	x3, #0x0
00000000006e9444	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000006e9448	cbz	x0, 0x6e978c
00000000006e944c	mov	x21, x0
00000000006e9450	ldrb	w8, [x0, #0xf0]
00000000006e9454	tbz	w8, #0x0, 0x6e978c
00000000006e9458	ldp	w28, w23, [x21, #0x34]
00000000006e945c	sub	x0, x29, #0x90
00000000006e9460	adrp	x1, 592 ; 0x939000
00000000006e9464	add	x1, x1, #0x7a8 ; literal pool for: "x2"
00000000006e9468	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006e946c	ldr	w8, [x21, #0x34]
00000000006e9470	scvtf	d0, w8
00000000006e9474	ldr	d1, [x24, #0x8]
00000000006e9478	fdiv	d0, d0, d1
; ... (truncated 1458 instructions)
```

### `CMLFile::BuildCDXNode(CXmlNode const*, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, int, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, int>>>&, std::__1::map<int, CDXNode*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, CDXNode*>>>&, int&) const`

- **符号原名**：`__ZNK7CMLFile12BuildCDXNodeEPK8CXmlNodeRNSt3__13mapINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEiNS3_4lessISA_EENS8_INS3_4pairIKSA_iEEEEEERNS4_IiP7CDXNodeNSB_IiEENS8_INSD_IKiSK_EEEEEERi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：548 行

```asm
000000000062f0f8	stp	x28, x27, [sp, #-0x60]!
000000000062f0fc	stp	x26, x25, [sp, #0x10]
000000000062f100	stp	x24, x23, [sp, #0x20]
000000000062f104	stp	x22, x21, [sp, #0x30]
000000000062f108	stp	x20, x19, [sp, #0x40]
000000000062f10c	stp	x29, x30, [sp, #0x50]
000000000062f110	add	x29, sp, #0x50
000000000062f114	sub	sp, sp, #0x230
000000000062f118	mov	x21, x4
000000000062f11c	mov	x20, x3
000000000062f120	mov	x23, x2
000000000062f124	mov	x22, x1
000000000062f128	mov	x19, x0
000000000062f12c	adrp	x1, 742 ; 0x915000
000000000062f130	add	x1, x1, #0x6d2 ; literal pool for: "id"
000000000062f134	add	x0, sp, #0xf0
000000000062f138	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000062f13c	add	x1, sp, #0xf0
000000000062f140	mov	x0, x22
000000000062f144	bl	__ZNK8CXmlNode12GetAttributeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000062f148	ldrb	w8, [x0, #0x17]
000000000062f14c	sxtb	w9, w8
000000000062f150	ldr	x10, [x0, #0x8]
000000000062f154	cmp	w9, #0x0
000000000062f158	csel	x24, x10, x8, lt
000000000062f15c	ldrsb	w8, [sp, #0x107]
000000000062f160	tbnz	w8, #0x1f, 0x62f1bc
000000000062f164	cbz	x24, 0x62f1c8
000000000062f168	adrp	x1, 742 ; 0x915000
000000000062f16c	add	x1, x1, #0x6d2 ; literal pool for: "id"
000000000062f170	add	x0, sp, #0xf0
000000000062f174	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000062f178	add	x1, sp, #0xf0
000000000062f17c	mov	x0, x22
000000000062f180	bl	__ZNK8CXmlNode12GetAttributeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000062f184	mov	x1, x0
000000000062f188	stur	x1, [x29, #-0x68]
000000000062f18c	adrp	x2, 885 ; 0x9a4000
000000000062f190	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000062f194	sub	x3, x29, #0x68
000000000062f198	sub	x4, x29, #0x80
000000000062f19c	mov	x0, x23
000000000062f1a0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000062f1a4	ldr	w23, [x0, #0x38]
000000000062f1a8	ldrsb	w8, [sp, #0x107]
000000000062f1ac	tbz	w8, #0x1f, 0x62f1d4
000000000062f1b0	ldr	x0, [sp, #0xf0]
000000000062f1b4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062f1b8	b	0x62f1d4
000000000062f1bc	ldr	x0, [sp, #0xf0]
000000000062f1c0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062f1c4	cbnz	x24, 0x62f168
000000000062f1c8	ldr	w8, [x21]
000000000062f1cc	add	w23, w8, #0x1
000000000062f1d0	str	w23, [x21]
000000000062f1d4	adrp	x1, 778 ; 0x939000
000000000062f1d8	add	x1, x1, #0x7a8 ; literal pool for: "x2"
000000000062f1dc	add	x0, sp, #0xf0
000000000062f1e0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000062f1e4	sub	x8, x29, #0x68
000000000062f1e8	add	x1, sp, #0xf0
000000000062f1ec	mov	x0, x22
000000000062f1f0	mov	w2, #0x0
000000000062f1f4	mov	x3, #0x0
000000000062f1f8	bl	__ZL21GetAttributeOrBuiltinPK8CXmlNodeRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEiPS8_
000000000062f1fc	ldrsb	w8, [sp, #0x107]
000000000062f200	tbz	w8, #0x1f, 0x62f20c
000000000062f204	ldr	x0, [sp, #0xf0]
000000000062f208	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062f20c	adrp	x1, 778 ; 0x939000
000000000062f210	add	x1, x1, #0x7ab ; literal pool for: "y2"
000000000062f214	add	x0, sp, #0xf0
000000000062f218	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000062f21c	sub	x8, x29, #0x80
000000000062f220	add	x1, sp, #0xf0
000000000062f224	mov	x0, x22
000000000062f228	mov	w2, #0x0
000000000062f22c	mov	x3, #0x0
000000000062f230	bl	__ZL21GetAttributeOrBuiltinPK8CXmlNodeRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEiPS8_
000000000062f234	ldrsb	w8, [sp, #0x107]
000000000062f238	tbz	w8, #0x1f, 0x62f244
000000000062f23c	ldr	x0, [sp, #0xf0]
000000000062f240	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062f244	ldurb	w8, [x29, #-0x51]
000000000062f248	sxtb	w9, w8
000000000062f24c	ldur	x10, [x29, #-0x60]
000000000062f250	cmp	w9, #0x0
000000000062f254	csel	x8, x10, x8, lt
000000000062f258	adrp	x25, 885 ; 0x9a4000
000000000062f25c	ldr	x25, [x25, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000062f260	adrp	x26, 937 ; 0x9d8000
000000000062f264	add	x26, x26, #0x750
000000000062f268	cbz	x8, 0x62f284
000000000062f26c	ldurb	w8, [x29, #-0x69]
000000000062f270	sxtb	w9, w8
000000000062f274	ldur	x10, [x29, #-0x78]
000000000062f278	cmp	w9, #0x0
000000000062f27c	csel	x8, x10, x8, lt
000000000062f280	cbnz	x8, 0x62f348
000000000062f284	adrp	x1, 778 ; 0x939000
000000000062f288	add	x1, x1, #0x7ae ; literal pool for: "xy2"
000000000062f28c	add	x0, sp, #0xc0
000000000062f290	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000062f294	add	x8, sp, #0xd8
000000000062f298	add	x1, sp, #0xc0
000000000062f29c	mov	x0, x22
000000000062f2a0	mov	w2, #0x0
000000000062f2a4	mov	x3, #0x0
000000000062f2a8	bl	__ZL21GetAttributeOrBuiltinPK8CXmlNodeRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEiPS8_
000000000062f2ac	add	x0, sp, #0xf0
000000000062f2b0	add	x1, sp, #0xd8
000000000062f2b4	mov	w2, #0x8
000000000062f2b8	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
000000000062f2bc	ldrsb	w8, [sp, #0xef]
000000000062f2c0	tbz	w8, #0x1f, 0x62f2cc
000000000062f2c4	ldr	x0, [sp, #0xd8]
000000000062f2c8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062f2cc	ldrsb	w8, [sp, #0xd7]
000000000062f2d0	tbz	w8, #0x1f, 0x62f2dc
000000000062f2d4	ldr	x0, [sp, #0xc0]
000000000062f2d8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062f2dc	add	x0, sp, #0xf0
000000000062f2e0	sub	x1, x29, #0x68
000000000062f2e4	bl	__ZNSt3__1rsB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEERNS_13basic_istreamIT_T0_EES9_RNS_12basic_stringIS6_S7_T1_EE
000000000062f2e8	add	x24, sp, #0xf0
000000000062f2ec	add	x0, sp, #0xf0
000000000062f2f0	sub	x1, x29, #0x80
000000000062f2f4	bl	__ZNSt3__1rsB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEERNS_13basic_istreamIT_T0_EES9_RNS_12basic_stringIS6_S7_T1_EE
000000000062f2f8	ldr	x8, [x25]
000000000062f2fc	str	x8, [sp, #0xf0]
000000000062f300	ldr	x9, [x25, #0x18]
000000000062f304	ldur	x8, [x8, #-0x18]
000000000062f308	str	x9, [x24, x8]
000000000062f30c	add	x24, x24, #0x10
000000000062f310	add	x8, x26, #0x10
000000000062f314	str	x8, [sp, #0x100]
000000000062f318	ldrsb	w8, [sp, #0x157]
000000000062f31c	tbz	w8, #0x1f, 0x62f328
000000000062f320	ldr	x0, [sp, #0x140]
000000000062f324	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062f328	mov	x0, x24
000000000062f32c	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
000000000062f330	add	x1, x25, #0x8
000000000062f334	add	x24, sp, #0xf0
000000000062f338	add	x0, sp, #0xf0
000000000062f33c	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
000000000062f340	add	x0, x24, #0x78
000000000062f344	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000062f348	adrp	x1, 778 ; 0x939000
000000000062f34c	add	x1, x1, #0x7b2 ; literal pool for: "x3"
000000000062f350	add	x0, sp, #0xf0
000000000062f354	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000062f358	add	x8, sp, #0xd8
000000000062f35c	add	x1, sp, #0xf0
000000000062f360	mov	x0, x22
000000000062f364	mov	w2, #0x0
000000000062f368	mov	x3, #0x0
000000000062f36c	bl	__ZL21GetAttributeOrBuiltinPK8CXmlNodeRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEiPS8_
000000000062f370	ldrsb	w8, [sp, #0x107]
000000000062f374	tbz	w8, #0x1f, 0x62f380
000000000062f378	ldr	x0, [sp, #0xf0]
000000000062f37c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062f380	adrp	x1, 778 ; 0x939000
000000000062f384	add	x1, x1, #0x7b5 ; literal pool for: "y3"
000000000062f388	add	x0, sp, #0xf0
000000000062f38c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000062f390	add	x8, sp, #0xc0
000000000062f394	add	x1, sp, #0xf0
000000000062f398	mov	x0, x22
000000000062f39c	mov	w2, #0x0
000000000062f3a0	mov	x3, #0x0
000000000062f3a4	bl	__ZL21GetAttributeOrBuiltinPK8CXmlNodeRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEiPS8_
000000000062f3a8	ldrsb	w8, [sp, #0x107]
000000000062f3ac	tbz	w8, #0x1f, 0x62f3b8
000000000062f3b0	ldr	x0, [sp, #0xf0]
000000000062f3b4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062f3b8	adrp	x1, 778 ; 0x939000
000000000062f3bc	add	x1, x1, #0x7b8 ; literal pool for: "z3"
000000000062f3c0	add	x0, sp, #0xf0
000000000062f3c4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000062f3c8	add	x8, sp, #0xa8
000000000062f3cc	add	x1, sp, #0xf0
000000000062f3d0	mov	x0, x22
000000000062f3d4	mov	w2, #0x0
000000000062f3d8	mov	x3, #0x0
000000000062f3dc	bl	__ZL21GetAttributeOrBuiltinPK8CXmlNodeRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEiPS8_
000000000062f3e0	ldrsb	w8, [sp, #0x107]
000000000062f3e4	tbz	w8, #0x1f, 0x62f3f0
000000000062f3e8	ldr	x0, [sp, #0xf0]
000000000062f3ec	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062f3f0	ldrb	w8, [sp, #0xef]
000000000062f3f4	sxtb	w9, w8
000000000062f3f8	ldr	x10, [sp, #0xe0]
000000000062f3fc	cmp	w9, #0x0
000000000062f400	csel	x8, x10, x8, lt
000000000062f404	cbz	x8, 0x62f438
000000000062f408	ldrb	w8, [sp, #0xd7]
000000000062f40c	sxtb	w9, w8
000000000062f410	ldr	x10, [sp, #0xc8]
000000000062f414	cmp	w9, #0x0
000000000062f418	csel	x8, x10, x8, lt
000000000062f41c	cbz	x8, 0x62f438
000000000062f420	ldrb	w8, [sp, #0xbf]
000000000062f424	sxtb	w9, w8
000000000062f428	ldr	x10, [sp, #0xb0]
000000000062f42c	cmp	w9, #0x0
000000000062f430	csel	x8, x10, x8, lt
000000000062f434	cbnz	x8, 0x62f508
000000000062f438	adrp	x1, 778 ; 0x939000
000000000062f43c	add	x1, x1, #0x7bb ; literal pool for: "xyz3"
000000000062f440	add	x0, sp, #0x78
000000000062f444	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000062f448	add	x8, sp, #0x90
000000000062f44c	add	x1, sp, #0x78
000000000062f450	mov	x0, x22
000000000062f454	mov	w2, #0x0
000000000062f458	mov	x3, #0x0
000000000062f45c	bl	__ZL21GetAttributeOrBuiltinPK8CXmlNodeRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEiPS8_
000000000062f460	add	x0, sp, #0xf0
000000000062f464	add	x1, sp, #0x90
000000000062f468	mov	w2, #0x8
000000000062f46c	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
000000000062f470	ldrsb	w8, [sp, #0xa7]
000000000062f474	tbz	w8, #0x1f, 0x62f480
000000000062f478	ldr	x0, [sp, #0x90]
000000000062f47c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062f480	ldrsb	w8, [sp, #0x8f]
000000000062f484	tbz	w8, #0x1f, 0x62f490
000000000062f488	ldr	x0, [sp, #0x78]
000000000062f48c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062f490	add	x0, sp, #0xf0
000000000062f494	add	x1, sp, #0xd8
000000000062f498	bl	__ZNSt3__1rsB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEERNS_13basic_istreamIT_T0_EES9_RNS_12basic_stringIS6_S7_T1_EE
000000000062f49c	add	x0, sp, #0xf0
000000000062f4a0	add	x1, sp, #0xc0
000000000062f4a4	bl	__ZNSt3__1rsB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEERNS_13basic_istreamIT_T0_EES9_RNS_12basic_stringIS6_S7_T1_EE
000000000062f4a8	add	x24, sp, #0xf0
000000000062f4ac	add	x0, sp, #0xf0
000000000062f4b0	add	x1, sp, #0xa8
000000000062f4b4	bl	__ZNSt3__1rsB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEERNS_13basic_istreamIT_T0_EES9_RNS_12basic_stringIS6_S7_T1_EE
000000000062f4b8	ldr	x8, [x25]
000000000062f4bc	str	x8, [sp, #0xf0]
000000000062f4c0	ldr	x9, [x25, #0x18]
000000000062f4c4	ldur	x8, [x8, #-0x18]
000000000062f4c8	str	x9, [x24, x8]
000000000062f4cc	add	x24, x24, #0x10
000000000062f4d0	add	x8, x26, #0x10
000000000062f4d4	str	x8, [sp, #0x100]
000000000062f4d8	ldrsb	w8, [sp, #0x157]
000000000062f4dc	tbz	w8, #0x1f, 0x62f4e8
; ... (truncated 298 instructions)
```

### `CMLFile::CMLFile(CDXObject const*)`

- **符号原名**：`__ZN7CMLFileC2EPK9CDXObject`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：433 行

```asm
00000000006eab44	sub	sp, sp, #0x140
00000000006eab48	stp	x28, x27, [sp, #0xe0]
00000000006eab4c	stp	x26, x25, [sp, #0xf0]
00000000006eab50	stp	x24, x23, [sp, #0x100]
00000000006eab54	stp	x22, x21, [sp, #0x110]
00000000006eab58	stp	x20, x19, [sp, #0x120]
00000000006eab5c	stp	x29, x30, [sp, #0x130]
00000000006eab60	add	x29, sp, #0x130
00000000006eab64	mov	x20, x1
00000000006eab68	mov	x19, x0
00000000006eab6c	str	xzr, [x0]
00000000006eab70	adrp	x8, 765 ; 0x9e7000
00000000006eab74	add	x8, x8, #0x338
00000000006eab78	ldr	d0, [x8]
00000000006eab7c	str	d0, [x0, #0x8]
00000000006eab80	mov	x0, x1
00000000006eab84	mov	w1, #0x8001
00000000006eab88	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000006eab8c	cmp	x0, x1
00000000006eab90	b.eq	0x6eb0b4
00000000006eab94	ldr	x0, [x0, #0x28]
00000000006eab98	cbz	x0, 0x6eabc0
00000000006eab9c	adrp	x1, 747 ; 0x9d5000
00000000006eaba0	add	x1, x1, #0x3e0
00000000006eaba4	adrp	x2, 728 ; 0x9c2000
00000000006eaba8	add	x2, x2, #0x218
00000000006eabac	mov	x3, #0x0
00000000006eabb0	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000006eabb4	mov	x21, x0
00000000006eabb8	cbnz	x20, 0x6eabc8
00000000006eabbc	b	0x6eac08
00000000006eabc0	mov	x21, #0x0
00000000006eabc4	cbz	x20, 0x6eac08
00000000006eabc8	adrp	x1, 747 ; 0x9d5000
00000000006eabcc	add	x1, x1, #0x3e0
00000000006eabd0	adrp	x2, 740 ; 0x9ce000
00000000006eabd4	add	x2, x2, #0x9f0
00000000006eabd8	mov	x0, x20
00000000006eabdc	mov	x3, #0x0
00000000006eabe0	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000006eabe4	cbz	x0, 0x6eac08
00000000006eabe8	ldrb	w8, [x0, #0x229]
00000000006eabec	tbz	w8, #0x5, 0x6eac08
00000000006eabf0	ldr	w8, [x0, #0x128]
00000000006eabf4	scvtf	d0, w8
00000000006eabf8	mov	x8, #0x3ef0000000000000
00000000006eabfc	fmov	d1, x8
00000000006eac00	fmul	d0, d0, d1
00000000006eac04	str	d0, [x19, #0x8]
00000000006eac08	mov	w0, #0x70
00000000006eac0c	bl	0x889298 ; symbol stub for: __Znwm
00000000006eac10	mov	x20, x0
00000000006eac14	adrp	x8, 740 ; 0x9ce000
00000000006eac18	add	x8, x8, #0x878
00000000006eac1c	add	x8, x8, #0x10
00000000006eac20	stp	x8, xzr, [x0]
00000000006eac24	str	xzr, [x0, #0x20]
00000000006eac28	mov	x8, x0
00000000006eac2c	str	xzr, [x8, #0x18]!
00000000006eac30	str	x8, [x0, #0x10]
00000000006eac34	movi.2d	v0, #0000000000000000
00000000006eac38	stur	q0, [x0, #0x28]
00000000006eac3c	stur	q0, [x0, #0x38]
00000000006eac40	stur	q0, [x0, #0x48]
00000000006eac44	stur	q0, [x0, #0x58]
00000000006eac48	str	xzr, [x0, #0x68]
00000000006eac4c	str	x0, [x19]
00000000006eac50	adrp	x1, 613 ; 0x94f000
00000000006eac54	add	x1, x1, #0x5af ; literal pool for: "xml"
00000000006eac58	add	x0, sp, #0x98
00000000006eac5c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006eac60	adrp	x1, 613 ; 0x94f000
00000000006eac64	add	x1, x1, #0x5b3 ; literal pool for: "version=\"1.0\""
00000000006eac68	add	x0, sp, #0x68
00000000006eac6c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006eac70	add	x1, sp, #0x98
00000000006eac74	add	x2, sp, #0x68
00000000006eac78	mov	x0, x20
00000000006eac7c	bl	__ZN7CXmlDoc14AddInstructionERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000006eac80	ldrsb	w8, [sp, #0x7f]
00000000006eac84	tbz	w8, #0x1f, 0x6eac90
00000000006eac88	ldr	x0, [sp, #0x68]
00000000006eac8c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006eac90	ldrsb	w8, [sp, #0xaf]
00000000006eac94	tbz	w8, #0x1f, 0x6eaca0
00000000006eac98	ldr	x0, [sp, #0x98]
00000000006eac9c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006eaca0	stp	xzr, xzr, [x29, #-0x68]
00000000006eaca4	stur	xzr, [x29, #-0x58]
00000000006eaca8	add	x0, sp, #0x98
00000000006eacac	mov	x1, x21
00000000006eacb0	mov	w2, #0x8003
00000000006eacb4	bl	__ZN28CdxGetChildrenIgnoringGroupsC1EPK9CDXObjectt
00000000006eacb8	sub	x8, x29, #0x68
00000000006eacbc	add	x20, x8, #0x10
00000000006eacc0	adrp	x22, 747 ; 0x9d5000
00000000006eacc4	add	x22, x22, #0x3e0
00000000006eacc8	adrp	x23, 747 ; 0x9d5000
00000000006eaccc	add	x23, x23, #0x1e0
00000000006eacd0	mov	x25, #0x7ffffffffffffff8
00000000006eacd4	mov	x26, #0x1fffffffffffffff
00000000006eacd8	add	x0, sp, #0x98
00000000006eacdc	bl	__ZN28CdxGetChildrenIgnoringGroups9NextChildEv
00000000006eace0	cbz	x0, 0x6ead9c
00000000006eace4	mov	x1, x22
00000000006eace8	mov	x2, x23
00000000006eacec	mov	x3, #0x0
00000000006eacf0	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000006eacf4	mov	x24, x0
00000000006eacf8	ldp	x9, x8, [x29, #-0x60]
00000000006eacfc	cmp	x9, x8
00000000006ead00	b.hs	0x6ead10
00000000006ead04	str	x24, [x9], #0x8
00000000006ead08	stur	x9, [x29, #-0x60]
00000000006ead0c	b	0x6eacd8
00000000006ead10	ldur	x10, [x29, #-0x68]
00000000006ead14	sub	x9, x9, x10
00000000006ead18	asr	x27, x9, #3
00000000006ead1c	add	x9, x27, #0x1
00000000006ead20	lsr	x11, x9, #61
00000000006ead24	cbnz	x11, 0x6eb0e4
00000000006ead28	sub	x8, x8, x10
00000000006ead2c	asr	x10, x8, #2
00000000006ead30	cmp	x10, x9
00000000006ead34	csel	x9, x10, x9, hi
00000000006ead38	cmp	x8, x25
00000000006ead3c	csel	x1, x9, x26, lo
00000000006ead40	cbz	x1, 0x6ead50
00000000006ead44	mov	x0, x20
00000000006ead48	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPK11CDXFragmentEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
00000000006ead4c	b	0x6ead54
00000000006ead50	mov	x0, #0x0
00000000006ead54	add	x9, x0, x27, lsl #3
00000000006ead58	mov	x10, x9
00000000006ead5c	str	x24, [x10], #0x8
00000000006ead60	ldp	x11, x8, [x29, #-0x68]
00000000006ead64	cmp	x8, x11
00000000006ead68	b.eq	0x6ead80
00000000006ead6c	ldr	x12, [x8, #-0x8]!
00000000006ead70	str	x12, [x9, #-0x8]!
00000000006ead74	cmp	x8, x11
00000000006ead78	b.ne	0x6ead6c
00000000006ead7c	ldur	x8, [x29, #-0x68]
00000000006ead80	add	x11, x0, x1, lsl #3
00000000006ead84	stp	x9, x10, [x29, #-0x68]
00000000006ead88	stur	x11, [x29, #-0x58]
00000000006ead8c	cbz	x8, 0x6eacd8
00000000006ead90	mov	x0, x8
00000000006ead94	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006ead98	b	0x6eacd8
00000000006ead9c	add	x0, sp, #0x68
00000000006eada0	mov	x1, x21
00000000006eada4	mov	w2, #0x800a
00000000006eada8	bl	__ZN28CdxGetChildrenIgnoringGroupsC1EPK9CDXObjectt
00000000006eadac	adrp	x21, 747 ; 0x9d5000
00000000006eadb0	add	x21, x21, #0x3e0
00000000006eadb4	adrp	x22, 747 ; 0x9d5000
00000000006eadb8	add	x22, x22, #0x1e0
00000000006eadbc	mov	x24, #0x7ffffffffffffff8
00000000006eadc0	mov	x25, #0x1fffffffffffffff
00000000006eadc4	add	x0, sp, #0x68
00000000006eadc8	bl	__ZN28CdxGetChildrenIgnoringGroups9NextChildEv
00000000006eadcc	mov	x1, x0
00000000006eadd0	cbz	x1, 0x6eaeb8
00000000006eadd4	add	x0, sp, #0x38
00000000006eadd8	mov	w2, #0x8003
00000000006eaddc	bl	__ZN28CdxGetChildrenIgnoringGroupsC1EPK9CDXObjectt
00000000006eade0	add	x0, sp, #0x38
00000000006eade4	bl	__ZN28CdxGetChildrenIgnoringGroups9NextChildEv
00000000006eade8	cbz	x0, 0x6eaea4
00000000006eadec	mov	x1, x21
00000000006eadf0	mov	x2, x22
00000000006eadf4	mov	x3, #0x0
00000000006eadf8	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000006eadfc	mov	x23, x0
00000000006eae00	ldp	x9, x8, [x29, #-0x60]
00000000006eae04	cmp	x9, x8
00000000006eae08	b.hs	0x6eae18
00000000006eae0c	str	x23, [x9], #0x8
00000000006eae10	stur	x9, [x29, #-0x60]
00000000006eae14	b	0x6eade0
00000000006eae18	ldur	x10, [x29, #-0x68]
00000000006eae1c	sub	x9, x9, x10
00000000006eae20	asr	x26, x9, #3
00000000006eae24	add	x9, x26, #0x1
00000000006eae28	lsr	x11, x9, #61
00000000006eae2c	cbnz	x11, 0x6eb0d8
00000000006eae30	sub	x8, x8, x10
00000000006eae34	asr	x10, x8, #2
00000000006eae38	cmp	x10, x9
00000000006eae3c	csel	x9, x10, x9, hi
00000000006eae40	cmp	x8, x24
00000000006eae44	csel	x1, x9, x25, lo
00000000006eae48	cbz	x1, 0x6eae58
00000000006eae4c	mov	x0, x20
00000000006eae50	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPK11CDXFragmentEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
00000000006eae54	b	0x6eae5c
00000000006eae58	mov	x0, #0x0
00000000006eae5c	add	x9, x0, x26, lsl #3
00000000006eae60	mov	x10, x9
00000000006eae64	str	x23, [x10], #0x8
00000000006eae68	ldp	x11, x8, [x29, #-0x68]
00000000006eae6c	cmp	x8, x11
00000000006eae70	b.eq	0x6eae88
00000000006eae74	ldr	x12, [x8, #-0x8]!
00000000006eae78	str	x12, [x9, #-0x8]!
00000000006eae7c	cmp	x8, x11
00000000006eae80	b.ne	0x6eae74
00000000006eae84	ldur	x8, [x29, #-0x68]
00000000006eae88	add	x11, x0, x1, lsl #3
00000000006eae8c	stp	x9, x10, [x29, #-0x68]
00000000006eae90	stur	x11, [x29, #-0x58]
00000000006eae94	cbz	x8, 0x6eade0
00000000006eae98	mov	x0, x8
00000000006eae9c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006eaea0	b	0x6eade0
00000000006eaea4	ldr	x0, [sp, #0x48]
00000000006eaea8	cbz	x0, 0x6eadc4
00000000006eaeac	str	x0, [sp, #0x50]
00000000006eaeb0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006eaeb4	b	0x6eadc4
00000000006eaeb8	add	x8, sp, #0x38
00000000006eaebc	add	x8, x8, #0x8
00000000006eaec0	stp	xzr, xzr, [sp, #0x40]
00000000006eaec4	str	x8, [sp, #0x38]
00000000006eaec8	ldp	x8, x9, [x29, #-0x68]
00000000006eaecc	cmp	x8, x9
00000000006eaed0	b.eq	0x6eb078
00000000006eaed4	sub	x8, x9, x8
00000000006eaed8	ldr	x20, [x19]
00000000006eaedc	cmp	x8, #0x8
00000000006eaee0	b.ne	0x6eaf84
00000000006eaee4	adrp	x1, 591 ; 0x939000
00000000006eaee8	add	x1, x1, #0x878 ; literal pool for: "molecule"
00000000006eaeec	add	x0, sp, #0x20
00000000006eaef0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006eaef4	add	x1, sp, #0x20
00000000006eaef8	mov	x0, x20
00000000006eaefc	bl	__ZN7CXmlDoc14CreateRootNodeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006eaf00	mov	x20, x0
00000000006eaf04	ldrsb	w8, [sp, #0x37]
00000000006eaf08	tbz	w8, #0x1f, 0x6eaf14
00000000006eaf0c	ldr	x0, [sp, #0x20]
00000000006eaf10	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006eaf14	adrp	x1, 613 ; 0x94f000
00000000006eaf18	add	x1, x1, #0x5c1 ; literal pool for: "xmlns"
00000000006eaf1c	add	x0, sp, #0x20
00000000006eaf20	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006eaf24	adrp	x1, 613 ; 0x94f000
00000000006eaf28	add	x1, x1, #0x5c7 ; literal pool for: "http://www.xml-cml.org/schema"
; ... (truncated 183 instructions)
```

### `CMLFile::BuildOneCDXNode(int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::map<int, CDXNode*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, CDXNode*>>>&, int&) const`

- **符号原名**：`__ZNK7CMLFile15BuildOneCDXNodeEiRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_S8_S8_S8_S8_S8_S8_S8_RNS0_3mapIiP7CDXNodeNS0_4lessIiEENS4_INS0_4pairIKiSB_EEEEEERi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：297 行

```asm
000000000062ec54	sub	sp, sp, #0xc0
000000000062ec58	stp	d11, d10, [sp, #0x40]
000000000062ec5c	stp	d9, d8, [sp, #0x50]
000000000062ec60	stp	x28, x27, [sp, #0x60]
000000000062ec64	stp	x26, x25, [sp, #0x70]
000000000062ec68	stp	x24, x23, [sp, #0x80]
000000000062ec6c	stp	x22, x21, [sp, #0x90]
000000000062ec70	stp	x20, x19, [sp, #0xa0]
000000000062ec74	stp	x29, x30, [sp, #0xb0]
000000000062ec78	add	x29, sp, #0xb0
000000000062ec7c	mov	x20, x7
000000000062ec80	mov	x22, x6
000000000062ec84	mov	x23, x5
000000000062ec88	mov	x24, x4
000000000062ec8c	mov	x25, x3
000000000062ec90	mov	x26, x2
000000000062ec94	mov	x27, x1
000000000062ec98	mov	x21, x0
000000000062ec9c	str	w1, [sp, #0x3c]
000000000062eca0	mov	w0, #0x268
000000000062eca4	bl	0x889298 ; symbol stub for: __Znwm
000000000062eca8	mov	x19, x0
000000000062ecac	mov	x1, x27
000000000062ecb0	bl	__ZN7CDXNodeC1Ei
000000000062ecb4	ldrb	w9, [x26, #0x17]
000000000062ecb8	sxtb	w8, w9
000000000062ecbc	ldr	x10, [x26, #0x8]
000000000062ecc0	cmp	w8, #0x0
000000000062ecc4	csel	x9, x10, x9, lt
000000000062ecc8	cbz	x9, 0x62ed5c
000000000062eccc	ldrb	w9, [x25, #0x17]
000000000062ecd0	sxtb	w10, w9
000000000062ecd4	ldr	x11, [x25, #0x8]
000000000062ecd8	cmp	w10, #0x0
000000000062ecdc	csel	x9, x11, x9, lt
000000000062ece0	cbz	x9, 0x62ed5c
000000000062ece4	ldr	x9, [x26]
000000000062ece8	cmp	w8, #0x0
000000000062ecec	csel	x0, x9, x26, lt
000000000062ecf0	bl	__ZN2cs8StrToDubEPKc
000000000062ecf4	fmov	d8, d0
000000000062ecf8	ldr	d9, [x21, #0x8]
000000000062ecfc	ldrsb	w8, [x25, #0x17]
000000000062ed00	ldr	x9, [x25]
000000000062ed04	cmp	w8, #0x0
000000000062ed08	csel	x0, x9, x25, lt
000000000062ed0c	bl	__ZN2cs8StrToDubEPKc
000000000062ed10	fmul	d1, d8, d9
000000000062ed14	mov	x8, #0x40f0000000000000
000000000062ed18	fmov	d2, x8
000000000062ed1c	fmul	d1, d1, d2
000000000062ed20	adrp	x8, 813 ; 0x95b000
000000000062ed24	ldr	d3, [x8, #0xbe8]
000000000062ed28	fdiv	d1, d1, d3
000000000062ed2c	fcvtzs	w8, d1
000000000062ed30	ldr	d1, [x21, #0x8]
000000000062ed34	fmul	d0, d0, d1
000000000062ed38	fmul	d0, d0, d2
000000000062ed3c	fdiv	d0, d0, d3
000000000062ed40	fcvtzs	w9, d0
000000000062ed44	neg	w9, w9
000000000062ed48	bfi	x8, x9, #32, #32
000000000062ed4c	ldr	w9, [x19, #0xf0]
000000000062ed50	orr	w9, w9, #0x1
000000000062ed54	str	w9, [x19, #0xf0]
000000000062ed58	stur	x8, [x19, #0x34]
000000000062ed5c	ldrb	w9, [x24, #0x17]
000000000062ed60	sxtb	w8, w9
000000000062ed64	ldr	x10, [x24, #0x8]
000000000062ed68	cmp	w8, #0x0
000000000062ed6c	csel	x9, x10, x9, lt
000000000062ed70	cbz	x9, 0x62ee58
000000000062ed74	ldrb	w9, [x23, #0x17]
000000000062ed78	sxtb	w10, w9
000000000062ed7c	ldr	x11, [x23, #0x8]
000000000062ed80	cmp	w10, #0x0
000000000062ed84	csel	x9, x11, x9, lt
000000000062ed88	cbz	x9, 0x62ee58
000000000062ed8c	ldrb	w9, [x22, #0x17]
000000000062ed90	sxtb	w10, w9
000000000062ed94	ldr	x11, [x22, #0x8]
000000000062ed98	cmp	w10, #0x0
000000000062ed9c	csel	x9, x11, x9, lt
000000000062eda0	cbz	x9, 0x62ee58
000000000062eda4	ldr	x9, [x24]
000000000062eda8	cmp	w8, #0x0
000000000062edac	csel	x0, x9, x24, lt
000000000062edb0	bl	__ZN2cs8StrToDubEPKc
000000000062edb4	fmov	d8, d0
000000000062edb8	ldr	d10, [x21, #0x8]
000000000062edbc	ldrsb	w8, [x23, #0x17]
000000000062edc0	ldr	x9, [x23]
000000000062edc4	cmp	w8, #0x0
000000000062edc8	csel	x0, x9, x23, lt
000000000062edcc	bl	__ZN2cs8StrToDubEPKc
000000000062edd0	fmov	d9, d0
000000000062edd4	ldr	d11, [x21, #0x8]
000000000062edd8	ldrsb	w8, [x22, #0x17]
000000000062eddc	ldr	x9, [x22]
000000000062ede0	cmp	w8, #0x0
000000000062ede4	csel	x0, x9, x22, lt
000000000062ede8	bl	__ZN2cs8StrToDubEPKc
000000000062edec	fmul	d1, d8, d10
000000000062edf0	mov	x8, #0x40f0000000000000
000000000062edf4	fmov	d2, x8
000000000062edf8	fmul	d1, d1, d2
000000000062edfc	adrp	x8, 813 ; 0x95b000
000000000062ee00	ldr	d2, [x8, #0xbe8]
000000000062ee04	fdiv	d1, d1, d2
000000000062ee08	fcvtzs	w8, d1
000000000062ee0c	fmul	d1, d9, d11
000000000062ee10	mov	x9, #0x40f0000000000000
000000000062ee14	fmov	d3, x9
000000000062ee18	fmul	d1, d1, d3
000000000062ee1c	fdiv	d1, d1, d2
000000000062ee20	fcvtzs	w9, d1
000000000062ee24	ldr	d1, [x21, #0x8]
000000000062ee28	fmul	d0, d0, d1
000000000062ee2c	fmul	d0, d0, d3
000000000062ee30	fdiv	d0, d0, d2
000000000062ee34	fcvtzs	w10, d0
000000000062ee38	ldr	w11, [x19, #0xf0]
000000000062ee3c	orr	w11, w11, #0x2
000000000062ee40	str	w11, [x19, #0xf0]
000000000062ee44	neg	w9, w9
000000000062ee48	neg	w10, w10
000000000062ee4c	bfi	x8, x9, #32, #32
000000000062ee50	stur	x8, [x19, #0x3c]
000000000062ee54	str	w10, [x19, #0x44]
000000000062ee58	ldr	x23, [x29, #0x20]
000000000062ee5c	ldrsb	w9, [x20, #0x17]
000000000062ee60	tbnz	w9, #0x1f, 0x62ee74
000000000062ee64	mov	x8, x20
000000000062ee68	cmp	w9, #0x1
000000000062ee6c	b.eq	0x62ee84
000000000062ee70	b	0x62eeac
000000000062ee74	ldr	x8, [x20, #0x8]
000000000062ee78	cmp	x8, #0x1
000000000062ee7c	b.ne	0x62eeac
000000000062ee80	ldr	x8, [x20]
000000000062ee84	ldrb	w8, [x8]
000000000062ee88	cmp	w8, #0x52
000000000062ee8c	b.ne	0x62eeac
000000000062ee90	mov	w8, #0x7
000000000062ee94	str	w8, [x19, #0x13c]
000000000062ee98	add	x0, x19, #0x188
000000000062ee9c	adrp	x1, 743 ; 0x915000
000000000062eea0	add	x1, x1, #0x3cf ; literal pool for: "R"
000000000062eea4	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000062eea8	b	0x62efa4
000000000062eeac	str	wzr, [sp, #0x38]
000000000062eeb0	bl	__Z11csGetPTablev
000000000062eeb4	ldrb	w8, [x23, #0x17]
000000000062eeb8	sxtb	w9, w8
000000000062eebc	ldr	x10, [x23, #0x8]
000000000062eec0	cmp	w9, #0x0
000000000062eec4	csel	x8, x10, x8, lt
000000000062eec8	cmp	x8, #0x0
000000000062eecc	cset	w3, eq
000000000062eed0	add	x4, x19, #0x144
000000000062eed4	add	x2, sp, #0x38
000000000062eed8	mov	x1, x20
000000000062eedc	bl	__ZNK2cs15csPeriodicTable11FindElementERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPibPs
000000000062eee0	ldrsw	x8, [sp, #0x38]
000000000062eee4	ldrb	w9, [x20, #0x17]
000000000062eee8	sxtb	w10, w9
000000000062eeec	ldr	x11, [x20, #0x8]
000000000062eef0	cmp	w10, #0x0
000000000062eef4	csel	x9, x11, x9, lt
000000000062eef8	cmp	x9, x8
000000000062eefc	b.ne	0x62ef14
000000000062ef00	cbz	w0, 0x62ef14
000000000062ef04	mov	w8, #0x1
000000000062ef08	str	w8, [x19, #0x13c]
000000000062ef0c	strh	w0, [x19, #0x140]
000000000062ef10	b	0x62efa4
000000000062ef14	mov	w0, #0x1b8
000000000062ef18	bl	0x889298 ; symbol stub for: __Znwm
000000000062ef1c	mov	x21, x0
000000000062ef20	ldr	x8, [x29, #0x30]
000000000062ef24	ldr	w9, [x8]
000000000062ef28	add	w22, w9, #0x1
000000000062ef2c	str	w22, [x8]
000000000062ef30	adrp	x1, 743 ; 0x915000
000000000062ef34	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000062ef38	add	x0, sp, #0x8
000000000062ef3c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000062ef40	add	x2, sp, #0x8
000000000062ef44	mov	x0, x21
000000000062ef48	mov	x1, x22
000000000062ef4c	bl	__ZN7CDXTextC1EiRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000062ef50	ldrsb	w8, [sp, #0x1f]
000000000062ef54	tbz	w8, #0x1f, 0x62ef60
000000000062ef58	ldr	x0, [sp, #0x8]
000000000062ef5c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062ef60	mov	x0, x19
000000000062ef64	mov	x1, x21
000000000062ef68	bl	__ZN9CDXObject8AddChildEPS_
000000000062ef6c	add	x0, sp, #0x8
000000000062ef70	mov	x1, x20
000000000062ef74	bl	__ZN9CDXStringC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000062ef78	add	x1, sp, #0x8
000000000062ef7c	mov	x0, x21
000000000062ef80	bl	__ZN7CDXText7SetTextERK9CDXString
000000000062ef84	ldr	x0, [sp, #0x20]
000000000062ef88	cbz	x0, 0x62ef94
000000000062ef8c	str	x0, [sp, #0x28]
000000000062ef90	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062ef94	ldrsb	w8, [sp, #0x1f]
000000000062ef98	tbz	w8, #0x1f, 0x62efa4
000000000062ef9c	ldr	x0, [sp, #0x8]
000000000062efa0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000062efa4	ldr	x8, [x29, #0x10]
000000000062efa8	ldrb	w9, [x8, #0x17]
000000000062efac	sxtb	w10, w9
000000000062efb0	ldr	x11, [x8, #0x8]
000000000062efb4	cmp	w10, #0x0
000000000062efb8	csel	x9, x11, x9, lt
000000000062efbc	cbz	x9, 0x62efd4
000000000062efc0	ldr	x9, [x8]
000000000062efc4	csel	x0, x9, x8, lt
000000000062efc8	bl	__ZN2cs10csStrToIntEPKc
000000000062efcc	lsl	w8, w0, #24
000000000062efd0	str	w8, [x19, #0x138]
000000000062efd4	ldr	x8, [x29, #0x18]
000000000062efd8	ldrb	w9, [x8, #0x17]
000000000062efdc	sxtb	w10, w9
000000000062efe0	ldr	x11, [x8, #0x8]
000000000062efe4	cmp	w10, #0x0
000000000062efe8	csel	x9, x11, x9, lt
000000000062efec	cbz	x9, 0x62f000
000000000062eff0	ldr	x9, [x8]
000000000062eff4	csel	x0, x9, x8, lt
000000000062eff8	bl	__ZN2cs10csStrToIntEPKc
000000000062effc	strh	w0, [x19, #0x142]
000000000062f000	ldrb	w8, [x23, #0x17]
000000000062f004	sxtb	w9, w8
000000000062f008	ldr	x10, [x23, #0x8]
000000000062f00c	cmp	w9, #0x0
000000000062f010	csel	x8, x10, x8, lt
000000000062f014	cbz	x8, 0x62f034
000000000062f018	ldr	x8, [x23]
000000000062f01c	csel	x0, x8, x23, lt
000000000062f020	bl	__ZN2cs8StrToDubEPKc
000000000062f024	fmov	d1, #0.50000000
000000000062f028	fadd	d0, d0, d1
000000000062f02c	fcvtzs	w8, d0
000000000062f030	strh	w8, [x19, #0x144]
000000000062f034	ldr	x0, [x29, #0x28]
000000000062f038	add	x8, sp, #0x3c
; ... (truncated 47 instructions)
```

### `CMLFile::GenerateCDXTree(CDXPage*, int&) const`

- **符号原名**：`__ZNK7CMLFile15GenerateCDXTreeEP7CDXPageRi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：213 行

```asm
0000000000632df4	sub	sp, sp, #0xb0
0000000000632df8	stp	x26, x25, [sp, #0x60]
0000000000632dfc	stp	x24, x23, [sp, #0x70]
0000000000632e00	stp	x22, x21, [sp, #0x80]
0000000000632e04	stp	x20, x19, [sp, #0x90]
0000000000632e08	stp	x29, x30, [sp, #0xa0]
0000000000632e0c	add	x29, sp, #0xa0
0000000000632e10	ldr	x8, [x0]
0000000000632e14	cbz	x8, 0x6330ac
0000000000632e18	mov	x20, x2
0000000000632e1c	mov	x19, x1
0000000000632e20	mov	x21, x0
0000000000632e24	ldr	x22, [x8, #0x8]
0000000000632e28	add	x8, x22, #0x20
0000000000632e2c	ldrsb	w9, [x22, #0x37]
0000000000632e30	tbnz	w9, #0x1f, 0x632e68
0000000000632e34	and	w9, w9, #0xff
0000000000632e38	cmp	w9, #0x3
0000000000632e3c	b.eq	0x632ea8
0000000000632e40	cmp	w9, #0x8
0000000000632e44	b.ne	0x632ec8
0000000000632e48	ldr	x8, [x8]
0000000000632e4c	mov	x9, #0x6f6d
0000000000632e50	movk	x9, #0x656c, lsl #16
0000000000632e54	movk	x9, #0x7563, lsl #32
0000000000632e58	movk	x9, #0x656c, lsl #48
0000000000632e5c	cmp	x8, x9
0000000000632e60	b.ne	0x632ec8
0000000000632e64	b	0x633040
0000000000632e68	ldr	x9, [x22, #0x28]
0000000000632e6c	cmp	x9, #0x3
0000000000632e70	b.eq	0x632ea4
0000000000632e74	cmp	x9, #0x8
0000000000632e78	b.ne	0x632ec8
0000000000632e7c	ldr	x10, [x8]
0000000000632e80	ldr	x10, [x10]
0000000000632e84	mov	x11, #0x6f6d
0000000000632e88	movk	x11, #0x656c, lsl #16
0000000000632e8c	movk	x11, #0x7563, lsl #32
0000000000632e90	movk	x11, #0x656c, lsl #48
0000000000632e94	cmp	x10, x11
0000000000632e98	b.eq	0x633040
0000000000632e9c	cmp	x9, #0x3
0000000000632ea0	b.ne	0x632ec8
0000000000632ea4	ldr	x8, [x8]
0000000000632ea8	ldrh	w9, [x8]
0000000000632eac	mov	w10, #0x6d63
0000000000632eb0	eor	w9, w9, w10
0000000000632eb4	ldrb	w8, [x8, #0x2]
0000000000632eb8	mov	w10, #0x6c
0000000000632ebc	eor	w8, w8, w10
0000000000632ec0	orr	w8, w9, w8
0000000000632ec4	cbz	w8, 0x632f80
0000000000632ec8	adrp	x1, 775 ; 0x939000
0000000000632ecc	add	x1, x1, #0x881 ; literal pool for: "cml"
0000000000632ed0	add	x0, sp, #0x48
0000000000632ed4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000632ed8	add	x1, sp, #0x48
0000000000632edc	mov	x0, x22
0000000000632ee0	mov	x2, #0x0
0000000000632ee4	mov	x3, #0x0
0000000000632ee8	bl	__ZNK8CXmlNode13GetFirstChildERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPKcSA_
0000000000632eec	mov	x23, x0
0000000000632ef0	ldrsb	w8, [sp, #0x5f]
0000000000632ef4	tbnz	w8, #0x1f, 0x632f00
0000000000632ef8	cbnz	x23, 0x632f84
0000000000632efc	b	0x632f0c
0000000000632f00	ldr	x0, [sp, #0x48]
0000000000632f04	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000632f08	cbnz	x23, 0x632f84
0000000000632f0c	mov	x25, #0x0
0000000000632f10	adrp	x24, 775 ; 0x939000
0000000000632f14	add	x24, x24, #0x881 ; literal pool for: "cml"
0000000000632f18	ldp	x8, x9, [x22, #0x68]
0000000000632f1c	sub	x9, x9, x8
0000000000632f20	cmp	x25, x9, asr #3
0000000000632f24	b.hs	0x6330ac
0000000000632f28	lsr	x9, x9, #3
0000000000632f2c	cmp	x25, w9, sxtw
0000000000632f30	b.ge	0x632f3c
0000000000632f34	ldr	x23, [x8, x25, lsl #3]
0000000000632f38	b	0x632f40
0000000000632f3c	mov	x23, #0x0
0000000000632f40	add	x0, sp, #0x48
0000000000632f44	mov	x1, x24
0000000000632f48	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000632f4c	add	x1, sp, #0x48
0000000000632f50	mov	x0, x23
0000000000632f54	mov	x2, #0x0
0000000000632f58	mov	x3, #0x0
0000000000632f5c	bl	__ZNK8CXmlNode13GetFirstChildERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPKcSA_
0000000000632f60	mov	x23, x0
0000000000632f64	ldrsb	w8, [sp, #0x5f]
0000000000632f68	tbz	w8, #0x1f, 0x632f74
0000000000632f6c	ldr	x0, [sp, #0x48]
0000000000632f70	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000632f74	add	x25, x25, #0x1
0000000000632f78	cbz	x23, 0x632f18
0000000000632f7c	b	0x632f84
0000000000632f80	mov	x23, x22
0000000000632f84	add	x8, sp, #0x48
0000000000632f88	stp	xzr, xzr, [sp, #0x50]
0000000000632f8c	add	x8, x8, #0x8
0000000000632f90	str	x8, [sp, #0x48]
0000000000632f94	add	x1, sp, #0x48
0000000000632f98	mov	x0, x23
0000000000632f9c	mov	x2, x20
0000000000632fa0	bl	__ZL9MakeIDMapPK8CXmlNodeRNSt3__13mapINS2_12basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEiNS2_4lessIS9_EENS7_INS2_4pairIKS9_iEEEEEERi
0000000000632fa4	add	x8, sp, #0x30
0000000000632fa8	stp	xzr, xzr, [sp, #0x38]
0000000000632fac	add	x8, x8, #0x8
0000000000632fb0	stp	xzr, x8, [sp, #0x28]
0000000000632fb4	stp	xzr, xzr, [sp, #0x18]
0000000000632fb8	adrp	x1, 775 ; 0x939000
0000000000632fbc	add	x1, x1, #0x878 ; literal pool for: "molecule"
0000000000632fc0	mov	x0, sp
0000000000632fc4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000632fc8	mov	x1, sp
0000000000632fcc	add	x2, sp, #0x18
0000000000632fd0	mov	x0, x23
0000000000632fd4	bl	__ZNK8CXmlNode16SelectChildNodesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERNS0_6vectorIPKS_NS4_ISB_EEEE
0000000000632fd8	ldrsb	w8, [sp, #0x17]
0000000000632fdc	tbz	w8, #0x1f, 0x632fe8
0000000000632fe0	ldr	x0, [sp]
0000000000632fe4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000632fe8	ldp	x22, x8, [sp, #0x18]
0000000000632fec	cmp	x22, x8
0000000000632ff0	b.eq	0x63302c
0000000000632ff4	ldr	x1, [x22]
0000000000632ff8	add	x2, sp, #0x48
0000000000632ffc	add	x3, sp, #0x30
0000000000633000	mov	x0, x21
0000000000633004	mov	x4, x20
0000000000633008	bl	__ZNK7CMLFile16BuildCDXFragmentEPK8CXmlNodeRNSt3__13mapINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEiNS3_4lessISA_EENS8_INS3_4pairIKSA_iEEEEEERNS4_IiP7CDXNodeNSB_IiEENS8_INSD_IKiSK_EEEEEERi
000000000063300c	mov	x1, x0
0000000000633010	mov	x0, x19
0000000000633014	bl	__ZN9CDXObject8AddChildEPS_
0000000000633018	add	x22, x22, #0x8
000000000063301c	ldr	x8, [sp, #0x20]
0000000000633020	cmp	x22, x8
0000000000633024	b.ne	0x632ff4
0000000000633028	ldr	x22, [sp, #0x18]
000000000063302c	cbz	x22, 0x633094
0000000000633030	str	x22, [sp, #0x20]
0000000000633034	mov	x0, x22
0000000000633038	bl	0x889280 ; symbol stub for: __ZdlPv
000000000063303c	b	0x633094
0000000000633040	add	x8, sp, #0x48
0000000000633044	stp	xzr, xzr, [sp, #0x50]
0000000000633048	add	x8, x8, #0x8
000000000063304c	str	x8, [sp, #0x48]
0000000000633050	add	x1, sp, #0x48
0000000000633054	mov	x0, x22
0000000000633058	mov	x2, x20
000000000063305c	bl	__ZL9MakeIDMapPK8CXmlNodeRNSt3__13mapINS2_12basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEiNS2_4lessIS9_EENS7_INS2_4pairIKS9_iEEEEEERi
0000000000633060	add	x8, sp, #0x30
0000000000633064	stp	xzr, xzr, [sp, #0x38]
0000000000633068	add	x8, x8, #0x8
000000000063306c	str	x8, [sp, #0x30]
0000000000633070	add	x2, sp, #0x48
0000000000633074	add	x3, sp, #0x30
0000000000633078	mov	x0, x21
000000000063307c	mov	x1, x22
0000000000633080	mov	x4, x20
0000000000633084	bl	__ZNK7CMLFile16BuildCDXFragmentEPK8CXmlNodeRNSt3__13mapINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEiNS3_4lessISA_EENS8_INS3_4pairIKSA_iEEEEEERNS4_IiP7CDXNodeNSB_IiEENS8_INSD_IKiSK_EEEEEERi
0000000000633088	mov	x1, x0
000000000063308c	mov	x0, x19
0000000000633090	bl	__ZN9CDXObject8AddChildEPS_
0000000000633094	ldr	x1, [sp, #0x38]
0000000000633098	add	x0, sp, #0x30
000000000063309c	bl	__ZNSt3__16__treeINS_12__value_typeIiP7CDXNodeEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000006330a0	ldr	x1, [sp, #0x50]
00000000006330a4	add	x0, sp, #0x48
00000000006330a8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000006330ac	ldp	x29, x30, [sp, #0xa0]
00000000006330b0	ldp	x20, x19, [sp, #0x90]
00000000006330b4	ldp	x22, x21, [sp, #0x80]
00000000006330b8	ldp	x24, x23, [sp, #0x70]
00000000006330bc	ldp	x26, x25, [sp, #0x60]
00000000006330c0	add	sp, sp, #0xb0
00000000006330c4	ret
00000000006330c8	b	0x6330f0
00000000006330cc	mov	x19, x0
00000000006330d0	b	0x633128
00000000006330d4	mov	x19, x0
00000000006330d8	ldrsb	w8, [sp, #0x17]
00000000006330dc	tbz	w8, #0x1f, 0x633118
00000000006330e0	ldr	x0, [sp]
00000000006330e4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006330e8	b	0x633118
00000000006330ec	b	0x633114
00000000006330f0	mov	x19, x0
00000000006330f4	b	0x633134
00000000006330f8	b	0x6330fc
00000000006330fc	mov	x19, x0
0000000000633100	ldrsb	w8, [sp, #0x5f]
0000000000633104	tbz	w8, #0x1f, 0x633140
0000000000633108	ldr	x0, [sp, #0x48]
000000000063310c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000633110	b	0x633140
0000000000633114	mov	x19, x0
0000000000633118	ldr	x0, [sp, #0x18]
000000000063311c	cbz	x0, 0x633128
0000000000633120	str	x0, [sp, #0x20]
0000000000633124	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000633128	ldr	x1, [sp, #0x38]
000000000063312c	add	x0, sp, #0x30
0000000000633130	bl	__ZNSt3__16__treeINS_12__value_typeIiP7CDXNodeEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000633134	ldr	x1, [sp, #0x50]
0000000000633138	add	x0, sp, #0x48
000000000063313c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
0000000000633140	mov	x0, x19
0000000000633144	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CMLFile::operator CDXObject*() const`

- **符号原名**：`__ZNK7CMLFilecvP9CDXObjectEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：129 行

```asm
0000000000633dec	sub	sp, sp, #0x70
0000000000633df0	stp	x22, x21, [sp, #0x40]
0000000000633df4	stp	x20, x19, [sp, #0x50]
0000000000633df8	stp	x29, x30, [sp, #0x60]
0000000000633dfc	add	x29, sp, #0x60
0000000000633e00	ldr	x8, [x0]
0000000000633e04	cbz	x8, 0x633e28
0000000000633e08	mov	x19, x0
0000000000633e0c	ldrsb	w9, [x8, #0x6f]
0000000000633e10	tbnz	w9, #0x1f, 0x633e30
0000000000633e14	ldr	q0, [x8, #0x58]!
0000000000633e18	str	q0, [sp, #0x20]
0000000000633e1c	ldr	x8, [x8, #0x10]
0000000000633e20	str	x8, [sp, #0x30]
0000000000633e24	b	0x633e3c
0000000000633e28	mov	x20, #0x0
0000000000633e2c	b	0x633ea8
0000000000633e30	ldp	x1, x2, [x8, #0x58]
0000000000633e34	add	x0, sp, #0x20
0000000000633e38	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000633e3c	ldrsb	w8, [sp, #0x37]
0000000000633e40	tbnz	w8, #0x1f, 0x633ec0
0000000000633e44	cbnz	w8, 0x633ecc
0000000000633e48	mov	w0, #0x2b8
0000000000633e4c	bl	0x889298 ; symbol stub for: __Znwm
0000000000633e50	mov	x20, x0
0000000000633e54	mov	w1, #0x0
0000000000633e58	bl	__ZN11CDXDocumentC1Ei
0000000000633e5c	ldr	w8, [x20, #0x228]
0000000000633e60	orr	w8, w8, #0x2000
0000000000633e64	str	w8, [x20, #0x228]
0000000000633e68	ldr	d0, [x19, #0x8]
0000000000633e6c	fcvtzs	w8, d0, #0x10
0000000000633e70	str	w8, [x20, #0x128]
0000000000633e74	mov	w0, #0xf8
0000000000633e78	bl	0x889298 ; symbol stub for: __Znwm
0000000000633e7c	mov	x21, x0
0000000000633e80	mov	w1, #0x0
0000000000633e84	bl	__ZN7CDXPageC1Ei
0000000000633e88	mov	x0, x20
0000000000633e8c	mov	x1, x21
0000000000633e90	bl	__ZN9CDXObject8AddChildEPS_
0000000000633e94	str	wzr, [sp, #0x20]
0000000000633e98	add	x2, sp, #0x20
0000000000633e9c	mov	x0, x19
0000000000633ea0	mov	x1, x21
0000000000633ea4	bl	__ZNK7CMLFile15GenerateCDXTreeEP7CDXPageRi
0000000000633ea8	mov	x0, x20
0000000000633eac	ldp	x29, x30, [sp, #0x60]
0000000000633eb0	ldp	x20, x19, [sp, #0x50]
0000000000633eb4	ldp	x22, x21, [sp, #0x40]
0000000000633eb8	add	sp, sp, #0x70
0000000000633ebc	ret
0000000000633ec0	ldp	x0, x20, [sp, #0x20]
0000000000633ec4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000633ec8	cbz	x20, 0x633e48
0000000000633ecc	mov	w0, #0x30
0000000000633ed0	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000633ed4	mov	x8, x19
0000000000633ed8	mov	x19, x0
0000000000633edc	ldr	x8, [x8]
0000000000633ee0	ldrsb	w9, [x8, #0x6f]
0000000000633ee4	tbz	w9, #0x1f, 0x633ef8
0000000000633ee8	ldp	x1, x2, [x8, #0x58]
0000000000633eec	add	x0, sp, #0x20
0000000000633ef0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000633ef4	b	0x633f08
0000000000633ef8	ldr	q0, [x8, #0x58]!
0000000000633efc	str	q0, [sp, #0x20]
0000000000633f00	ldr	x8, [x8, #0x10]
0000000000633f04	str	x8, [sp, #0x30]
0000000000633f08	adrp	x1, 738 ; 0x915000
0000000000633f0c	add	x1, x1, #0x2f9 ; literal pool for: ""
0000000000633f10	add	x0, sp, #0x8
0000000000633f14	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000633f18	mov	w20, #0x1
0000000000633f1c	add	x1, sp, #0x20
0000000000633f20	add	x3, sp, #0x8
0000000000633f24	mov	x0, x19
0000000000633f28	mov	w2, #-0x1
0000000000633f2c	bl	__ZN11ffTextErrorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiS8_
0000000000633f30	mov	w20, #0x0
0000000000633f34	adrp	x1, 909 ; 0x9c0000
0000000000633f38	add	x1, x1, #0x148
0000000000633f3c	adrp	x2, -1306 ; 0x119000
0000000000633f40	add	x2, x2, #0xd48
0000000000633f44	mov	x0, x19
0000000000633f48	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000633f4c	brk	#0x1
0000000000633f50	mov	x21, x0
0000000000633f54	b	0x633fa0
0000000000633f58	mov	x21, x0
0000000000633f5c	ldrsb	w8, [sp, #0x1f]
0000000000633f60	tbz	w8, #0x1f, 0x633f6c
0000000000633f64	ldr	x0, [sp, #0x8]
0000000000633f68	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000633f6c	ldrsb	w8, [sp, #0x37]
0000000000633f70	tbz	w8, #0x1f, 0x633f84
0000000000633f74	ldr	x0, [sp, #0x20]
0000000000633f78	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000633f7c	tbnz	w20, #0x0, 0x633fa0
0000000000633f80	b	0x633fe8
0000000000633f84	cbnz	w20, 0x633fa0
0000000000633f88	b	0x633fe8
0000000000633f8c	mov	x21, x0
0000000000633f90	ldrsb	w8, [sp, #0x37]
0000000000633f94	tbz	w8, #0x1f, 0x633fa0
0000000000633f98	ldr	x0, [sp, #0x20]
0000000000633f9c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000633fa0	mov	x0, x19
0000000000633fa4	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
0000000000633fa8	b	0x633fe8
0000000000633fac	b	0x633fd4
0000000000633fb0	mov	x1, x21
0000000000633fb4	mov	x21, x0
0000000000633fb8	mov	x0, x1
0000000000633fbc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000633fc0	b	0x633fd8
0000000000633fc4	mov	x21, x0
0000000000633fc8	mov	x0, x20
0000000000633fcc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000633fd0	b	0x633fe8
0000000000633fd4	mov	x21, x0
0000000000633fd8	ldr	x8, [x20]
0000000000633fdc	ldr	x8, [x8, #0x48]
0000000000633fe0	mov	x0, x20
0000000000633fe4	blr	x8
0000000000633fe8	mov	x0, x21
0000000000633fec	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CMLFile::str() const`

- **符号原名**：`__ZNK7CMLFile3strEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：60 行

```asm
00000000006eb20c	sub	sp, sp, #0x140
00000000006eb210	stp	x22, x21, [sp, #0x110]
00000000006eb214	stp	x20, x19, [sp, #0x120]
00000000006eb218	stp	x29, x30, [sp, #0x130]
00000000006eb21c	add	x29, sp, #0x130
00000000006eb220	mov	x20, x8
00000000006eb224	ldr	x8, [x0]
00000000006eb228	cbz	x8, 0x6eb2c8
00000000006eb22c	mov	x19, x0
00000000006eb230	add	x21, sp, #0x8
00000000006eb234	add	x0, sp, #0x8
00000000006eb238	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000006eb23c	ldr	x0, [x19]
00000000006eb240	add	x1, sp, #0x8
00000000006eb244	bl	__ZNK7CXmlDoc5StoreERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEE
00000000006eb248	add	x19, x21, #0x8
00000000006eb24c	mov	x8, x20
00000000006eb250	mov	x0, x19
00000000006eb254	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000006eb258	adrp	x20, 749 ; 0x9d8000
00000000006eb25c	add	x20, x20, #0x6c8
00000000006eb260	ldr	x8, [x20]
00000000006eb264	str	x8, [sp, #0x8]
00000000006eb268	ldr	x9, [x20, #0x18]
00000000006eb26c	ldur	x8, [x8, #-0x18]
00000000006eb270	add	x21, sp, #0x8
00000000006eb274	str	x9, [x21, x8]
00000000006eb278	adrp	x8, 749 ; 0x9d8000
00000000006eb27c	add	x8, x8, #0x750
00000000006eb280	add	x8, x8, #0x10
00000000006eb284	str	x8, [sp, #0x10]
00000000006eb288	ldrsb	w8, [sp, #0x67]
00000000006eb28c	tbz	w8, #0x1f, 0x6eb298
00000000006eb290	ldr	x0, [sp, #0x50]
00000000006eb294	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006eb298	mov	x0, x19
00000000006eb29c	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000006eb2a0	add	x1, x20, #0x8
00000000006eb2a4	add	x0, sp, #0x8
00000000006eb2a8	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000006eb2ac	add	x0, x21, #0x70
00000000006eb2b0	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000006eb2b4	ldp	x29, x30, [sp, #0x130]
00000000006eb2b8	ldp	x20, x19, [sp, #0x120]
00000000006eb2bc	ldp	x22, x21, [sp, #0x110]
00000000006eb2c0	add	sp, sp, #0x140
00000000006eb2c4	ret
00000000006eb2c8	adrp	x1, 554 ; 0x915000
00000000006eb2cc	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000006eb2d0	mov	x0, x20
00000000006eb2d4	ldp	x29, x30, [sp, #0x130]
00000000006eb2d8	ldp	x20, x19, [sp, #0x120]
00000000006eb2dc	ldp	x22, x21, [sp, #0x110]
00000000006eb2e0	add	sp, sp, #0x140
00000000006eb2e4	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006eb2e8	mov	x19, x0
00000000006eb2ec	add	x0, sp, #0x8
00000000006eb2f0	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000006eb2f4	mov	x0, x19
00000000006eb2f8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CMLFile::CMLFile(std::__1::basic_istream<char, std::__1::char_traits<char>>&)`

- **符号原名**：`__ZN7CMLFileC2ERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
0000000000633ff0	stp	x20, x19, [sp, #-0x20]!
0000000000633ff4	stp	x29, x30, [sp, #0x10]
0000000000633ff8	add	x29, sp, #0x10
0000000000633ffc	mov	x19, x1
0000000000634000	mov	x20, x0
0000000000634004	str	xzr, [x0]
0000000000634008	adrp	x8, 947 ; 0x9e7000
000000000063400c	add	x8, x8, #0x338
0000000000634010	ldr	d0, [x8]
0000000000634014	str	d0, [x0, #0x8]
0000000000634018	mov	w0, #0x70
000000000063401c	bl	0x889298 ; symbol stub for: __Znwm
0000000000634020	adrp	x8, 922 ; 0x9ce000
0000000000634024	add	x8, x8, #0x878
0000000000634028	add	x8, x8, #0x10
000000000063402c	stp	x8, xzr, [x0]
0000000000634030	str	xzr, [x0, #0x20]
0000000000634034	mov	x8, x0
0000000000634038	str	xzr, [x8, #0x18]!
000000000063403c	str	x8, [x0, #0x10]
0000000000634040	movi.2d	v0, #0000000000000000
0000000000634044	stur	q0, [x0, #0x28]
0000000000634048	stur	q0, [x0, #0x38]
000000000063404c	stur	q0, [x0, #0x48]
0000000000634050	stur	q0, [x0, #0x58]
0000000000634054	str	xzr, [x0, #0x68]
0000000000634058	str	x0, [x20]
000000000063405c	mov	x1, x19
0000000000634060	bl	__ZN7CXmlDoc4OpenERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
0000000000634064	mov	x0, x20
0000000000634068	ldp	x29, x30, [sp, #0x10]
000000000063406c	ldp	x20, x19, [sp], #0x20
0000000000634070	ret
```

### `CMLFile::CMLToCDXCoord(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK7CMLFile13CMLToCDXCoordERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
000000000062ec00	stp	x20, x19, [sp, #-0x20]!
000000000062ec04	stp	x29, x30, [sp, #0x10]
000000000062ec08	add	x29, sp, #0x10
000000000062ec0c	mov	x19, x0
000000000062ec10	ldrsb	w8, [x1, #0x17]
000000000062ec14	ldr	x9, [x1]
000000000062ec18	cmp	w8, #0x0
000000000062ec1c	csel	x0, x9, x1, lt
000000000062ec20	bl	__ZN2cs8StrToDubEPKc
000000000062ec24	ldr	d1, [x19, #0x8]
000000000062ec28	fmul	d0, d0, d1
000000000062ec2c	mov	x8, #0x40f0000000000000
000000000062ec30	fmov	d1, x8
000000000062ec34	fmul	d0, d0, d1
000000000062ec38	adrp	x8, 813 ; 0x95b000
000000000062ec3c	ldr	d1, [x8, #0xbe8]
000000000062ec40	fdiv	d0, d0, d1
000000000062ec44	fcvtzs	w0, d0
000000000062ec48	ldp	x29, x30, [sp, #0x10]
000000000062ec4c	ldp	x20, x19, [sp], #0x20
000000000062ec50	ret
```

### `CMLFile::CDXToCMLCoord(int) const`

- **符号原名**：`__ZNK7CMLFile13CDXToCMLCoordEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
00000000006e9048	sub	sp, sp, #0x20
00000000006e904c	stp	x29, x30, [sp, #0x10]
00000000006e9050	add	x29, sp, #0x10
00000000006e9054	scvtf	d0, w1
00000000006e9058	ldr	d1, [x0, #0x8]
00000000006e905c	fdiv	d0, d0, d1
00000000006e9060	mov	x9, #0x3ef0000000000000
00000000006e9064	fmov	d1, x9
00000000006e9068	fmul	d0, d0, d1
00000000006e906c	adrp	x9, 626 ; 0x95b000
00000000006e9070	ldr	d1, [x9, #0xbe8]
00000000006e9074	fmul	d0, d0, d1
00000000006e9078	str	d0, [sp, #0x8]
00000000006e907c	add	x0, sp, #0x8
00000000006e9080	mov	x1, #0x0
00000000006e9084	bl	__ZN2cs8NumToStrERKdPKc
00000000006e9088	ldp	x29, x30, [sp, #0x10]
00000000006e908c	add	sp, sp, #0x20
00000000006e9090	ret
```

### `CMLFile::~CMLFile()`

- **符号原名**：`__ZN7CMLFileD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
0000000000634078	stp	x20, x19, [sp, #-0x20]!
000000000063407c	stp	x29, x30, [sp, #0x10]
0000000000634080	add	x29, sp, #0x10
0000000000634084	mov	x19, x0
0000000000634088	ldr	x0, [x0]
000000000063408c	cbz	x0, 0x63409c
0000000000634090	ldr	x8, [x0]
0000000000634094	ldr	x8, [x8, #0x8]
0000000000634098	blr	x8
000000000063409c	str	xzr, [x19]
00000000006340a0	mov	x0, x19
00000000006340a4	ldp	x29, x30, [sp, #0x10]
00000000006340a8	ldp	x20, x19, [sp], #0x20
00000000006340ac	ret
```

### `CMLFile::~CMLFile()`

- **符号原名**：`__ZN7CMLFileD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
00000000006340b0	stp	x20, x19, [sp, #-0x20]!
00000000006340b4	stp	x29, x30, [sp, #0x10]
00000000006340b8	add	x29, sp, #0x10
00000000006340bc	mov	x19, x0
00000000006340c0	ldr	x0, [x0]
00000000006340c4	cbz	x0, 0x6340d4
00000000006340c8	ldr	x8, [x0]
00000000006340cc	ldr	x8, [x8, #0x8]
00000000006340d0	blr	x8
00000000006340d4	str	xzr, [x19]
00000000006340d8	mov	x0, x19
00000000006340dc	ldp	x29, x30, [sp, #0x10]
00000000006340e0	ldp	x20, x19, [sp], #0x20
00000000006340e4	ret
```

