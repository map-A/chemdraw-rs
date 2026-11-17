# 类反汇编规范：`CDXEmbeddedObject`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：20

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXEmbeddedObject::CDXEmbeddedObject(int)` | 14 | Medium |
| `CDXEmbeddedObject::CDXEmbeddedObject(int)` | 14 | Medium |
| `CDXEmbeddedObject::CDXEmbeddedObject(CDXEmbeddedObject const&)` | 23 | Medium |
| `CDXEmbeddedObject::CDXEmbeddedObject(CDXEmbeddedObject const&)` | 1 | Trivial/Inline |
| `CDXEmbeddedObject::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)` | 342 | Complex |
| `CDXEmbeddedObject::SetFormatData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 25 | Medium |
| `CDXEmbeddedObject::SetFormatUncompressedSize(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned int const&)` | 17 | Medium |
| `CDXEmbeddedObject::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 443 | Complex |
| `CDXEmbeddedObject::WriteAttributesTo(CDXDataSink&) const` | 537 | Complex |
| `CDXEmbeddedObject::HasFormatData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 8 | Medium |
| `CDXEmbeddedObject::PutTagData(CDXDataSink&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 51 | Complex |
| `CDXEmbeddedObject::GetFormatUncompressedSize(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 7 | Medium |
| `CDXEmbeddedObject::XMLWriteAttributes(XMLDataSink&) const` | 837 | Complex |
| `CDXEmbeddedObject::GetFormatData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 20 | Medium |
| `CDXEmbeddedObject::GetAvailableFormats() const` | 46 | Complex |
| `CDXEmbeddedObject::Clone() const` | 18 | Medium |
| `CDXEmbeddedObject::XMLObjectName() const` | 4 | Trivial/Inline |
| `CDXEmbeddedObject::~CDXEmbeddedObject()` | 14 | Medium |
| `CDXEmbeddedObject::~CDXEmbeddedObject()` | 15 | Medium |
| `CDXEmbeddedObject::GetTag() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXEmbeddedObject::XMLWriteAttributes(XMLDataSink&) const`

- **符号原名**：`__ZNK17CDXEmbeddedObject18XMLWriteAttributesER11XMLDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：837 行

```asm
000000000001479c	sub	sp, sp, #0x90
00000000000147a0	stp	x22, x21, [sp, #0x60]
00000000000147a4	stp	x20, x19, [sp, #0x70]
00000000000147a8	stp	x29, x30, [sp, #0x80]
00000000000147ac	add	x29, sp, #0x80
00000000000147b0	mov	x19, x1
00000000000147b4	mov	x20, x0
00000000000147b8	bl	__ZNK16CDXGraphicObject18XMLWriteAttributesER11XMLDataSink
00000000000147bc	adrp	x1, 2305 ; 0x915000
00000000000147c0	add	x1, x1, #0x5f0 ; literal pool for: "image/x-pict"
00000000000147c4	sub	x0, x29, #0x38
00000000000147c8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000147cc	add	x21, x20, #0x140
00000000000147d0	sub	x1, x29, #0x38
00000000000147d4	mov	x0, x21
00000000000147d8	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN17CDXEmbeddedObject10FormatInfoEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE14__count_uniqueIS7_EEmRKT_
00000000000147dc	mov	x22, x0
00000000000147e0	ldursb	w8, [x29, #-0x21]
00000000000147e4	tbnz	w8, #0x1f, 0x147f0
00000000000147e8	cbnz	x22, 0x147fc
00000000000147ec	b	0x14868
00000000000147f0	ldur	x0, [x29, #-0x38]
00000000000147f4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000147f8	cbz	x22, 0x14868
00000000000147fc	adrp	x1, 2305 ; 0x915000
0000000000014800	add	x1, x1, #0x5f0 ; literal pool for: "image/x-pict"
0000000000014804	add	x0, sp, #0x18
0000000000014808	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000001480c	add	x8, sp, #0x30
0000000000014810	add	x1, sp, #0x18
0000000000014814	mov	x0, x20
0000000000014818	bl	__ZNK17CDXEmbeddedObject13GetFormatDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000001481c	sub	x8, x29, #0x38
0000000000014820	add	x0, sp, #0x30
0000000000014824	bl	__Z11BinaryToHexRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
0000000000014828	sub	x2, x29, #0x38
000000000001482c	mov	x0, x19
0000000000014830	mov	w1, #0xa62
0000000000014834	bl	__Z17CDXMLPutAttributeINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEvR11XMLDataSinktRKT_
0000000000014838	ldursb	w8, [x29, #-0x21]
000000000001483c	tbz	w8, #0x1f, 0x14848
0000000000014840	ldur	x0, [x29, #-0x38]
0000000000014844	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000014848	ldrsb	w8, [sp, #0x47]
000000000001484c	tbz	w8, #0x1f, 0x14858
0000000000014850	ldr	x0, [sp, #0x30]
0000000000014854	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000014858	ldrsb	w8, [sp, #0x2f]
000000000001485c	tbz	w8, #0x1f, 0x14868
0000000000014860	ldr	x0, [sp, #0x18]
0000000000014864	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000014868	adrp	x1, 2305 ; 0x915000
000000000001486c	add	x1, x1, #0x5e0 ; literal pool for: "application/pdf"
0000000000014870	sub	x0, x29, #0x38
0000000000014874	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000014878	sub	x1, x29, #0x38
000000000001487c	mov	x0, x21
0000000000014880	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN17CDXEmbeddedObject10FormatInfoEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE14__count_uniqueIS7_EEmRKT_
0000000000014884	mov	x22, x0
0000000000014888	ldursb	w8, [x29, #-0x21]
000000000001488c	tbnz	w8, #0x1f, 0x14898
0000000000014890	cbnz	x22, 0x148a4
0000000000014894	b	0x14910
0000000000014898	ldur	x0, [x29, #-0x38]
000000000001489c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000148a0	cbz	x22, 0x14910
00000000000148a4	adrp	x1, 2305 ; 0x915000
00000000000148a8	add	x1, x1, #0x5e0 ; literal pool for: "application/pdf"
00000000000148ac	add	x0, sp, #0x18
00000000000148b0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000148b4	add	x8, sp, #0x30
00000000000148b8	add	x1, sp, #0x18
00000000000148bc	mov	x0, x20
00000000000148c0	bl	__ZNK17CDXEmbeddedObject13GetFormatDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000148c4	sub	x8, x29, #0x38
00000000000148c8	add	x0, sp, #0x30
00000000000148cc	bl	__Z11BinaryToHexRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000000148d0	sub	x2, x29, #0x38
00000000000148d4	mov	x0, x19
00000000000148d8	mov	w1, #0xa73
00000000000148dc	bl	__Z17CDXMLPutAttributeINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEvR11XMLDataSinktRKT_
00000000000148e0	ldursb	w8, [x29, #-0x21]
00000000000148e4	tbz	w8, #0x1f, 0x148f0
00000000000148e8	ldur	x0, [x29, #-0x38]
00000000000148ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000148f0	ldrsb	w8, [sp, #0x47]
00000000000148f4	tbz	w8, #0x1f, 0x14900
00000000000148f8	ldr	x0, [sp, #0x30]
00000000000148fc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000014900	ldrsb	w8, [sp, #0x2f]
0000000000014904	tbz	w8, #0x1f, 0x14910
0000000000014908	ldr	x0, [sp, #0x18]
000000000001490c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000014910	adrp	x1, 2305 ; 0x915000
0000000000014914	add	x1, x1, #0x5fd ; literal pool for: "image/wmf"
0000000000014918	sub	x0, x29, #0x38
000000000001491c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000014920	sub	x1, x29, #0x38
0000000000014924	mov	x0, x21
0000000000014928	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN17CDXEmbeddedObject10FormatInfoEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE14__count_uniqueIS7_EEmRKT_
000000000001492c	mov	x22, x0
0000000000014930	ldursb	w8, [x29, #-0x21]
0000000000014934	tbnz	w8, #0x1f, 0x14940
0000000000014938	cbnz	x22, 0x1494c
000000000001493c	b	0x149b8
0000000000014940	ldur	x0, [x29, #-0x38]
0000000000014944	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000014948	cbz	x22, 0x149b8
000000000001494c	adrp	x1, 2305 ; 0x915000
0000000000014950	add	x1, x1, #0x5fd ; literal pool for: "image/wmf"
0000000000014954	add	x0, sp, #0x18
0000000000014958	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000001495c	add	x8, sp, #0x30
0000000000014960	add	x1, sp, #0x18
0000000000014964	mov	x0, x20
0000000000014968	bl	__ZNK17CDXEmbeddedObject13GetFormatDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000001496c	sub	x8, x29, #0x38
0000000000014970	add	x0, sp, #0x30
0000000000014974	bl	__Z11BinaryToHexRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
0000000000014978	sub	x2, x29, #0x38
000000000001497c	mov	x0, x19
0000000000014980	mov	w1, #0xa63
0000000000014984	bl	__Z17CDXMLPutAttributeINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEvR11XMLDataSinktRKT_
0000000000014988	ldursb	w8, [x29, #-0x21]
000000000001498c	tbz	w8, #0x1f, 0x14998
0000000000014990	ldur	x0, [x29, #-0x38]
0000000000014994	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000014998	ldrsb	w8, [sp, #0x47]
000000000001499c	tbz	w8, #0x1f, 0x149a8
00000000000149a0	ldr	x0, [sp, #0x30]
00000000000149a4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000149a8	ldrsb	w8, [sp, #0x2f]
00000000000149ac	tbz	w8, #0x1f, 0x149b8
00000000000149b0	ldr	x0, [sp, #0x18]
00000000000149b4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000149b8	adrp	x1, 2305 ; 0x915000
00000000000149bc	add	x1, x1, #0x607 ; literal pool for: "image/emf"
00000000000149c0	sub	x0, x29, #0x38
00000000000149c4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000149c8	sub	x1, x29, #0x38
00000000000149cc	mov	x0, x21
00000000000149d0	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN17CDXEmbeddedObject10FormatInfoEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE14__count_uniqueIS7_EEmRKT_
00000000000149d4	mov	x22, x0
00000000000149d8	ldursb	w8, [x29, #-0x21]
00000000000149dc	tbnz	w8, #0x1f, 0x149e8
00000000000149e0	cbnz	x22, 0x149f4
00000000000149e4	b	0x14a60
00000000000149e8	ldur	x0, [x29, #-0x38]
00000000000149ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000149f0	cbz	x22, 0x14a60
00000000000149f4	adrp	x1, 2305 ; 0x915000
00000000000149f8	add	x1, x1, #0x607 ; literal pool for: "image/emf"
00000000000149fc	add	x0, sp, #0x18
0000000000014a00	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000014a04	add	x8, sp, #0x30
0000000000014a08	add	x1, sp, #0x18
0000000000014a0c	mov	x0, x20
0000000000014a10	bl	__ZNK17CDXEmbeddedObject13GetFormatDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000014a14	sub	x8, x29, #0x38
0000000000014a18	add	x0, sp, #0x30
0000000000014a1c	bl	__Z11BinaryToHexRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
0000000000014a20	sub	x2, x29, #0x38
0000000000014a24	mov	x0, x19
0000000000014a28	mov	w1, #0xa65
0000000000014a2c	bl	__Z17CDXMLPutAttributeINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEvR11XMLDataSinktRKT_
0000000000014a30	ldursb	w8, [x29, #-0x21]
0000000000014a34	tbz	w8, #0x1f, 0x14a40
0000000000014a38	ldur	x0, [x29, #-0x38]
0000000000014a3c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000014a40	ldrsb	w8, [sp, #0x47]
0000000000014a44	tbz	w8, #0x1f, 0x14a50
0000000000014a48	ldr	x0, [sp, #0x30]
0000000000014a4c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000014a50	ldrsb	w8, [sp, #0x2f]
0000000000014a54	tbz	w8, #0x1f, 0x14a60
0000000000014a58	ldr	x0, [sp, #0x18]
0000000000014a5c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000014a60	adrp	x1, 2305 ; 0x915000
0000000000014a64	add	x1, x1, #0x611 ; literal pool for: "application/ole"
0000000000014a68	sub	x0, x29, #0x38
0000000000014a6c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000014a70	sub	x1, x29, #0x38
0000000000014a74	mov	x0, x21
0000000000014a78	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN17CDXEmbeddedObject10FormatInfoEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE14__count_uniqueIS7_EEmRKT_
0000000000014a7c	mov	x22, x0
0000000000014a80	ldursb	w8, [x29, #-0x21]
0000000000014a84	tbnz	w8, #0x1f, 0x14a90
0000000000014a88	cbnz	x22, 0x14a9c
0000000000014a8c	b	0x14b08
0000000000014a90	ldur	x0, [x29, #-0x38]
0000000000014a94	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000014a98	cbz	x22, 0x14b08
0000000000014a9c	adrp	x1, 2305 ; 0x915000
0000000000014aa0	add	x1, x1, #0x611 ; literal pool for: "application/ole"
0000000000014aa4	add	x0, sp, #0x18
0000000000014aa8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000014aac	add	x8, sp, #0x30
0000000000014ab0	add	x1, sp, #0x18
0000000000014ab4	mov	x0, x20
0000000000014ab8	bl	__ZNK17CDXEmbeddedObject13GetFormatDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000014abc	sub	x8, x29, #0x38
0000000000014ac0	add	x0, sp, #0x30
0000000000014ac4	bl	__Z11BinaryToHexRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
0000000000014ac8	sub	x2, x29, #0x38
0000000000014acc	mov	x0, x19
0000000000014ad0	mov	w1, #0xa64
0000000000014ad4	bl	__Z17CDXMLPutAttributeINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEvR11XMLDataSinktRKT_
0000000000014ad8	ldursb	w8, [x29, #-0x21]
0000000000014adc	tbz	w8, #0x1f, 0x14ae8
0000000000014ae0	ldur	x0, [x29, #-0x38]
0000000000014ae4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000014ae8	ldrsb	w8, [sp, #0x47]
0000000000014aec	tbz	w8, #0x1f, 0x14af8
0000000000014af0	ldr	x0, [sp, #0x30]
0000000000014af4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000014af8	ldrsb	w8, [sp, #0x2f]
0000000000014afc	tbz	w8, #0x1f, 0x14b08
0000000000014b00	ldr	x0, [sp, #0x18]
0000000000014b04	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000014b08	adrp	x1, 2305 ; 0x915000
0000000000014b0c	add	x1, x1, #0x621 ; literal pool for: "image/x-pict-compressed"
0000000000014b10	sub	x0, x29, #0x38
0000000000014b14	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000014b18	sub	x1, x29, #0x38
0000000000014b1c	mov	x0, x21
0000000000014b20	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN17CDXEmbeddedObject10FormatInfoEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE14__count_uniqueIS7_EEmRKT_
0000000000014b24	mov	x22, x0
0000000000014b28	ldursb	w8, [x29, #-0x21]
0000000000014b2c	tbnz	w8, #0x1f, 0x14b38
0000000000014b30	cbnz	x22, 0x14b44
0000000000014b34	b	0x14c38
0000000000014b38	ldur	x0, [x29, #-0x38]
0000000000014b3c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000014b40	cbz	x22, 0x14c38
0000000000014b44	adrp	x1, 2305 ; 0x915000
0000000000014b48	add	x1, x1, #0x621 ; literal pool for: "image/x-pict-compressed"
0000000000014b4c	add	x0, sp, #0x18
0000000000014b50	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000014b54	add	x22, sp, #0x30
0000000000014b58	add	x8, sp, #0x30
0000000000014b5c	add	x1, sp, #0x18
0000000000014b60	mov	x0, x20
0000000000014b64	bl	__ZNK17CDXEmbeddedObject13GetFormatDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000014b68	str	xzr, [sp, #0x8]
0000000000014b6c	ldrb	w8, [sp, #0x47]
0000000000014b70	sxtb	w9, w8
0000000000014b74	ldp	x10, x11, [sp, #0x30]
0000000000014b78	cmp	w9, #0x0
0000000000014b7c	csel	x0, x10, x22, lt
0000000000014b80	csel	x1, x11, x8, lt
; ... (truncated 587 instructions)
```

### `CDXEmbeddedObject::WriteAttributesTo(CDXDataSink&) const`

- **符号原名**：`__ZNK17CDXEmbeddedObject17WriteAttributesToER11CDXDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：537 行

```asm
0000000000013dc0	sub	sp, sp, #0x50
0000000000013dc4	stp	x22, x21, [sp, #0x20]
0000000000013dc8	stp	x20, x19, [sp, #0x30]
0000000000013dcc	stp	x29, x30, [sp, #0x40]
0000000000013dd0	add	x29, sp, #0x40
0000000000013dd4	mov	x19, x1
0000000000013dd8	mov	x20, x0
0000000000013ddc	bl	__ZNK16CDXGraphicObject17WriteAttributesToER11CDXDataSink
0000000000013de0	adrp	x1, 2306 ; 0x915000
0000000000013de4	add	x1, x1, #0x5f0 ; literal pool for: "image/x-pict"
0000000000013de8	add	x0, sp, #0x8
0000000000013dec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000013df0	add	x21, x20, #0x140
0000000000013df4	add	x1, sp, #0x8
0000000000013df8	mov	x0, x21
0000000000013dfc	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN17CDXEmbeddedObject10FormatInfoEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE14__count_uniqueIS7_EEmRKT_
0000000000013e00	mov	x22, x0
0000000000013e04	ldrsb	w8, [sp, #0x1f]
0000000000013e08	tbnz	w8, #0x1f, 0x13e14
0000000000013e0c	cbnz	x22, 0x13e20
0000000000013e10	b	0x13e5c
0000000000013e14	ldr	x0, [sp, #0x8]
0000000000013e18	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000013e1c	cbz	x22, 0x13e5c
0000000000013e20	mov	x0, x19
0000000000013e24	mov	w1, #0xa62
0000000000013e28	bl	__ZN11CDXDataSink3PutEt
0000000000013e2c	adrp	x1, 2306 ; 0x915000
0000000000013e30	add	x1, x1, #0x5f0 ; literal pool for: "image/x-pict"
0000000000013e34	add	x0, sp, #0x8
0000000000013e38	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000013e3c	add	x2, sp, #0x8
0000000000013e40	mov	x0, x20
0000000000013e44	mov	x1, x19
0000000000013e48	bl	__ZNK17CDXEmbeddedObject10PutTagDataER11CDXDataSinkRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
0000000000013e4c	ldrsb	w8, [sp, #0x1f]
0000000000013e50	tbz	w8, #0x1f, 0x13e5c
0000000000013e54	ldr	x0, [sp, #0x8]
0000000000013e58	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000013e5c	adrp	x1, 2306 ; 0x915000
0000000000013e60	add	x1, x1, #0x5e0 ; literal pool for: "application/pdf"
0000000000013e64	add	x0, sp, #0x8
0000000000013e68	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000013e6c	add	x1, sp, #0x8
0000000000013e70	mov	x0, x21
0000000000013e74	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN17CDXEmbeddedObject10FormatInfoEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE14__count_uniqueIS7_EEmRKT_
0000000000013e78	mov	x22, x0
0000000000013e7c	ldrsb	w8, [sp, #0x1f]
0000000000013e80	tbnz	w8, #0x1f, 0x13e8c
0000000000013e84	cbnz	x22, 0x13e98
0000000000013e88	b	0x13ed4
0000000000013e8c	ldr	x0, [sp, #0x8]
0000000000013e90	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000013e94	cbz	x22, 0x13ed4
0000000000013e98	mov	x0, x19
0000000000013e9c	mov	w1, #0xa73
0000000000013ea0	bl	__ZN11CDXDataSink3PutEt
0000000000013ea4	adrp	x1, 2306 ; 0x915000
0000000000013ea8	add	x1, x1, #0x5e0 ; literal pool for: "application/pdf"
0000000000013eac	add	x0, sp, #0x8
0000000000013eb0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000013eb4	add	x2, sp, #0x8
0000000000013eb8	mov	x0, x20
0000000000013ebc	mov	x1, x19
0000000000013ec0	bl	__ZNK17CDXEmbeddedObject10PutTagDataER11CDXDataSinkRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
0000000000013ec4	ldrsb	w8, [sp, #0x1f]
0000000000013ec8	tbz	w8, #0x1f, 0x13ed4
0000000000013ecc	ldr	x0, [sp, #0x8]
0000000000013ed0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000013ed4	adrp	x1, 2306 ; 0x915000
0000000000013ed8	add	x1, x1, #0x5fd ; literal pool for: "image/wmf"
0000000000013edc	add	x0, sp, #0x8
0000000000013ee0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000013ee4	add	x1, sp, #0x8
0000000000013ee8	mov	x0, x21
0000000000013eec	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN17CDXEmbeddedObject10FormatInfoEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE14__count_uniqueIS7_EEmRKT_
0000000000013ef0	mov	x22, x0
0000000000013ef4	ldrsb	w8, [sp, #0x1f]
0000000000013ef8	tbnz	w8, #0x1f, 0x13f04
0000000000013efc	cbnz	x22, 0x13f10
0000000000013f00	b	0x13f4c
0000000000013f04	ldr	x0, [sp, #0x8]
0000000000013f08	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000013f0c	cbz	x22, 0x13f4c
0000000000013f10	mov	x0, x19
0000000000013f14	mov	w1, #0xa63
0000000000013f18	bl	__ZN11CDXDataSink3PutEt
0000000000013f1c	adrp	x1, 2306 ; 0x915000
0000000000013f20	add	x1, x1, #0x5fd ; literal pool for: "image/wmf"
0000000000013f24	add	x0, sp, #0x8
0000000000013f28	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000013f2c	add	x2, sp, #0x8
0000000000013f30	mov	x0, x20
0000000000013f34	mov	x1, x19
0000000000013f38	bl	__ZNK17CDXEmbeddedObject10PutTagDataER11CDXDataSinkRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
0000000000013f3c	ldrsb	w8, [sp, #0x1f]
0000000000013f40	tbz	w8, #0x1f, 0x13f4c
0000000000013f44	ldr	x0, [sp, #0x8]
0000000000013f48	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000013f4c	adrp	x1, 2306 ; 0x915000
0000000000013f50	add	x1, x1, #0x607 ; literal pool for: "image/emf"
0000000000013f54	add	x0, sp, #0x8
0000000000013f58	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000013f5c	add	x1, sp, #0x8
0000000000013f60	mov	x0, x21
0000000000013f64	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN17CDXEmbeddedObject10FormatInfoEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE14__count_uniqueIS7_EEmRKT_
0000000000013f68	mov	x22, x0
0000000000013f6c	ldrsb	w8, [sp, #0x1f]
0000000000013f70	tbnz	w8, #0x1f, 0x13f7c
0000000000013f74	cbnz	x22, 0x13f88
0000000000013f78	b	0x13fc4
0000000000013f7c	ldr	x0, [sp, #0x8]
0000000000013f80	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000013f84	cbz	x22, 0x13fc4
0000000000013f88	mov	x0, x19
0000000000013f8c	mov	w1, #0xa65
0000000000013f90	bl	__ZN11CDXDataSink3PutEt
0000000000013f94	adrp	x1, 2306 ; 0x915000
0000000000013f98	add	x1, x1, #0x607 ; literal pool for: "image/emf"
0000000000013f9c	add	x0, sp, #0x8
0000000000013fa0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000013fa4	add	x2, sp, #0x8
0000000000013fa8	mov	x0, x20
0000000000013fac	mov	x1, x19
0000000000013fb0	bl	__ZNK17CDXEmbeddedObject10PutTagDataER11CDXDataSinkRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
0000000000013fb4	ldrsb	w8, [sp, #0x1f]
0000000000013fb8	tbz	w8, #0x1f, 0x13fc4
0000000000013fbc	ldr	x0, [sp, #0x8]
0000000000013fc0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000013fc4	adrp	x1, 2306 ; 0x915000
0000000000013fc8	add	x1, x1, #0x611 ; literal pool for: "application/ole"
0000000000013fcc	add	x0, sp, #0x8
0000000000013fd0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000013fd4	add	x1, sp, #0x8
0000000000013fd8	mov	x0, x21
0000000000013fdc	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN17CDXEmbeddedObject10FormatInfoEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE14__count_uniqueIS7_EEmRKT_
0000000000013fe0	mov	x22, x0
0000000000013fe4	ldrsb	w8, [sp, #0x1f]
0000000000013fe8	tbnz	w8, #0x1f, 0x13ff4
0000000000013fec	cbnz	x22, 0x14000
0000000000013ff0	b	0x1403c
0000000000013ff4	ldr	x0, [sp, #0x8]
0000000000013ff8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000013ffc	cbz	x22, 0x1403c
0000000000014000	mov	x0, x19
0000000000014004	mov	w1, #0xa64
0000000000014008	bl	__ZN11CDXDataSink3PutEt
000000000001400c	adrp	x1, 2305 ; 0x915000
0000000000014010	add	x1, x1, #0x611 ; literal pool for: "application/ole"
0000000000014014	add	x0, sp, #0x8
0000000000014018	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000001401c	add	x2, sp, #0x8
0000000000014020	mov	x0, x20
0000000000014024	mov	x1, x19
0000000000014028	bl	__ZNK17CDXEmbeddedObject10PutTagDataER11CDXDataSinkRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
000000000001402c	ldrsb	w8, [sp, #0x1f]
0000000000014030	tbz	w8, #0x1f, 0x1403c
0000000000014034	ldr	x0, [sp, #0x8]
0000000000014038	bl	0x889280 ; symbol stub for: __ZdlPv
000000000001403c	adrp	x1, 2305 ; 0x915000
0000000000014040	add	x1, x1, #0x621 ; literal pool for: "image/x-pict-compressed"
0000000000014044	add	x0, sp, #0x8
0000000000014048	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000001404c	add	x1, sp, #0x8
0000000000014050	mov	x0, x21
0000000000014054	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN17CDXEmbeddedObject10FormatInfoEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE14__count_uniqueIS7_EEmRKT_
0000000000014058	mov	x22, x0
000000000001405c	ldrsb	w8, [sp, #0x1f]
0000000000014060	tbnz	w8, #0x1f, 0x1406c
0000000000014064	cbnz	x22, 0x14078
0000000000014068	b	0x140f0
000000000001406c	ldr	x0, [sp, #0x8]
0000000000014070	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000014074	cbz	x22, 0x140f0
0000000000014078	adrp	x1, 2305 ; 0x915000
000000000001407c	add	x1, x1, #0x621 ; literal pool for: "image/x-pict-compressed"
0000000000014080	add	x0, sp, #0x8
0000000000014084	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000014088	add	x1, sp, #0x8
000000000001408c	mov	x0, x21
0000000000014090	bl	__ZNKSt3__13mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN17CDXEmbeddedObject10FormatInfoENS_4lessIS6_EENS4_INS_4pairIKS6_S8_EEEEE2atERSC_
0000000000014094	ldr	w2, [x0, #0x18]
0000000000014098	mov	x0, x19
000000000001409c	mov	w1, #0xa6a
00000000000140a0	bl	__ZN11CDXDataSink12PutAttributeEti
00000000000140a4	ldrsb	w8, [sp, #0x1f]
00000000000140a8	tbz	w8, #0x1f, 0x140b4
00000000000140ac	ldr	x0, [sp, #0x8]
00000000000140b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000140b4	mov	x0, x19
00000000000140b8	mov	w1, #0xa66
00000000000140bc	bl	__ZN11CDXDataSink3PutEt
00000000000140c0	adrp	x1, 2305 ; 0x915000
00000000000140c4	add	x1, x1, #0x621 ; literal pool for: "image/x-pict-compressed"
00000000000140c8	add	x0, sp, #0x8
00000000000140cc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000140d0	add	x2, sp, #0x8
00000000000140d4	mov	x0, x20
00000000000140d8	mov	x1, x19
00000000000140dc	bl	__ZNK17CDXEmbeddedObject10PutTagDataER11CDXDataSinkRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
00000000000140e0	ldrsb	w8, [sp, #0x1f]
00000000000140e4	tbz	w8, #0x1f, 0x140f0
00000000000140e8	ldr	x0, [sp, #0x8]
00000000000140ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000140f0	adrp	x1, 2305 ; 0x915000
00000000000140f4	add	x1, x1, #0x639 ; literal pool for: "image/wmf-compressed"
00000000000140f8	add	x0, sp, #0x8
00000000000140fc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000014100	add	x1, sp, #0x8
0000000000014104	mov	x0, x21
0000000000014108	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN17CDXEmbeddedObject10FormatInfoEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE14__count_uniqueIS7_EEmRKT_
000000000001410c	mov	x22, x0
0000000000014110	ldrsb	w8, [sp, #0x1f]
0000000000014114	tbnz	w8, #0x1f, 0x14120
0000000000014118	cbnz	x22, 0x1412c
000000000001411c	b	0x141a4
0000000000014120	ldr	x0, [sp, #0x8]
0000000000014124	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000014128	cbz	x22, 0x141a4
000000000001412c	adrp	x1, 2305 ; 0x915000
0000000000014130	add	x1, x1, #0x639 ; literal pool for: "image/wmf-compressed"
0000000000014134	add	x0, sp, #0x8
0000000000014138	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000001413c	add	x1, sp, #0x8
0000000000014140	mov	x0, x21
0000000000014144	bl	__ZNKSt3__13mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN17CDXEmbeddedObject10FormatInfoENS_4lessIS6_EENS4_INS_4pairIKS6_S8_EEEEE2atERSC_
0000000000014148	ldr	w2, [x0, #0x18]
000000000001414c	mov	x0, x19
0000000000014150	mov	w1, #0xa6b
0000000000014154	bl	__ZN11CDXDataSink12PutAttributeEti
0000000000014158	ldrsb	w8, [sp, #0x1f]
000000000001415c	tbz	w8, #0x1f, 0x14168
0000000000014160	ldr	x0, [sp, #0x8]
0000000000014164	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000014168	mov	x0, x19
000000000001416c	mov	w1, #0xa67
0000000000014170	bl	__ZN11CDXDataSink3PutEt
0000000000014174	adrp	x1, 2305 ; 0x915000
0000000000014178	add	x1, x1, #0x639 ; literal pool for: "image/wmf-compressed"
000000000001417c	add	x0, sp, #0x8
0000000000014180	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000014184	add	x2, sp, #0x8
0000000000014188	mov	x0, x20
000000000001418c	mov	x1, x19
0000000000014190	bl	__ZNK17CDXEmbeddedObject10PutTagDataER11CDXDataSinkRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
0000000000014194	ldrsb	w8, [sp, #0x1f]
0000000000014198	tbz	w8, #0x1f, 0x141a4
000000000001419c	ldr	x0, [sp, #0x8]
00000000000141a0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000141a4	adrp	x1, 2305 ; 0x915000
; ... (truncated 287 instructions)
```

### `CDXEmbeddedObject::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN17CDXEmbeddedObject17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：443 行

```asm
00000000000136d4	sub	sp, sp, #0x70
00000000000136d8	stp	x20, x19, [sp, #0x50]
00000000000136dc	stp	x29, x30, [sp, #0x60]
00000000000136e0	add	x29, sp, #0x60
00000000000136e4	mov	x20, x2
00000000000136e8	mov	x19, x0
00000000000136ec	sub	w8, w1, #0xa62
00000000000136f0	cmp	w8, #0x11
00000000000136f4	b.hi	0x13740
00000000000136f8	adrp	x9, 2373 ; 0x958000
00000000000136fc	add	x9, x9, #0x382
0000000000013700	adr	x10, #16
0000000000013704	ldrh	w11, [x9, x8, lsl #1]
0000000000013708	add	x10, x10, x11, lsl #2
000000000001370c	br	x10
0000000000013710	adrp	x1, 2306 ; 0x915000
0000000000013714	add	x1, x1, #0x5f0 ; literal pool for: "image/x-pict"
0000000000013718	add	x0, sp, #0x30
000000000001371c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000013720	add	x8, sp, #0x18
0000000000013724	mov	x0, x20
0000000000013728	bl	__Z11HexToBinaryRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000001372c	add	x1, sp, #0x30
0000000000013730	add	x2, sp, #0x18
0000000000013734	mov	x0, x19
0000000000013738	bl	__ZN17CDXEmbeddedObject13SetFormatDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000001373c	b	0x13bfc
0000000000013740	cmp	w1, #0x205
0000000000013744	b.ne	0x13c10
0000000000013748	ldrsb	w8, [x20, #0x17]
000000000001374c	ldr	x9, [x20]
0000000000013750	cmp	w8, #0x0
0000000000013754	csel	x0, x9, x20, lt
0000000000013758	mov	x1, #0x0
000000000001375c	mov	w2, #0xa
0000000000013760	bl	0x889c28 ; symbol stub for: _strtoul
0000000000013764	str	w0, [x19, #0x138]
0000000000013768	b	0x13cc0
000000000001376c	adrp	x1, 2306 ; 0x915000
0000000000013770	add	x1, x1, #0x5fd ; literal pool for: "image/wmf"
0000000000013774	add	x0, sp, #0x30
0000000000013778	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000001377c	add	x8, sp, #0x18
0000000000013780	mov	x0, x20
0000000000013784	bl	__Z11HexToBinaryRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
0000000000013788	add	x1, sp, #0x30
000000000001378c	add	x2, sp, #0x18
0000000000013790	mov	x0, x19
0000000000013794	bl	__ZN17CDXEmbeddedObject13SetFormatDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
0000000000013798	b	0x13bfc
000000000001379c	adrp	x1, 2306 ; 0x915000
00000000000137a0	add	x1, x1, #0x611 ; literal pool for: "application/ole"
00000000000137a4	add	x0, sp, #0x30
00000000000137a8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000137ac	add	x8, sp, #0x18
00000000000137b0	mov	x0, x20
00000000000137b4	bl	__Z11HexToBinaryRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000000137b8	add	x1, sp, #0x30
00000000000137bc	add	x2, sp, #0x18
00000000000137c0	mov	x0, x19
00000000000137c4	bl	__ZN17CDXEmbeddedObject13SetFormatDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000000137c8	b	0x13bfc
00000000000137cc	adrp	x1, 2306 ; 0x915000
00000000000137d0	add	x1, x1, #0x607 ; literal pool for: "image/emf"
00000000000137d4	add	x0, sp, #0x30
00000000000137d8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000137dc	add	x8, sp, #0x18
00000000000137e0	mov	x0, x20
00000000000137e4	bl	__Z11HexToBinaryRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000000137e8	add	x1, sp, #0x30
00000000000137ec	add	x2, sp, #0x18
00000000000137f0	mov	x0, x19
00000000000137f4	bl	__ZN17CDXEmbeddedObject13SetFormatDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000000137f8	b	0x13bfc
00000000000137fc	adrp	x1, 2306 ; 0x915000
0000000000013800	add	x1, x1, #0x621 ; literal pool for: "image/x-pict-compressed"
0000000000013804	add	x0, sp, #0x30
0000000000013808	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000001380c	str	xzr, [sp, #0x8]
0000000000013810	ldrb	w8, [x20, #0x17]
0000000000013814	sxtb	w9, w8
0000000000013818	ldp	x10, x11, [x20]
000000000001381c	cmp	w9, #0x0
0000000000013820	csel	x0, x10, x20, lt
0000000000013824	csel	x1, x11, x8, lt
0000000000013828	add	x2, sp, #0x8
000000000001382c	mov	w3, #0x0
0000000000013830	bl	__Z14csBase64DecodePKclRPcb
0000000000013834	mov	x2, x0
0000000000013838	str	x0, [sp, #0x10]
000000000001383c	ldr	x1, [sp, #0x8]
0000000000013840	cbz	x1, 0x13c28
0000000000013844	add	x0, sp, #0x18
0000000000013848	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006EPKcm
000000000001384c	b	0x13c30
0000000000013850	adrp	x1, 2306 ; 0x915000
0000000000013854	add	x1, x1, #0x639 ; literal pool for: "image/wmf-compressed"
0000000000013858	add	x0, sp, #0x30
000000000001385c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000013860	str	xzr, [sp, #0x8]
0000000000013864	ldrb	w8, [x20, #0x17]
0000000000013868	sxtb	w9, w8
000000000001386c	ldp	x10, x11, [x20]
0000000000013870	cmp	w9, #0x0
0000000000013874	csel	x0, x10, x20, lt
0000000000013878	csel	x1, x11, x8, lt
000000000001387c	add	x2, sp, #0x8
0000000000013880	mov	w3, #0x0
0000000000013884	bl	__Z14csBase64DecodePKclRPcb
0000000000013888	mov	x2, x0
000000000001388c	str	x0, [sp, #0x10]
0000000000013890	ldr	x1, [sp, #0x8]
0000000000013894	cbz	x1, 0x13c44
0000000000013898	add	x0, sp, #0x18
000000000001389c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006EPKcm
00000000000138a0	b	0x13c4c
00000000000138a4	adrp	x1, 2306 ; 0x915000
00000000000138a8	add	x1, x1, #0x663 ; literal pool for: "application/ole-compressed"
00000000000138ac	add	x0, sp, #0x30
00000000000138b0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000138b4	str	xzr, [sp, #0x8]
00000000000138b8	ldrb	w8, [x20, #0x17]
00000000000138bc	sxtb	w9, w8
00000000000138c0	ldp	x10, x11, [x20]
00000000000138c4	cmp	w9, #0x0
00000000000138c8	csel	x0, x10, x20, lt
00000000000138cc	csel	x1, x11, x8, lt
00000000000138d0	add	x2, sp, #0x8
00000000000138d4	mov	w3, #0x0
00000000000138d8	bl	__Z14csBase64DecodePKclRPcb
00000000000138dc	mov	x2, x0
00000000000138e0	str	x0, [sp, #0x10]
00000000000138e4	ldr	x1, [sp, #0x8]
00000000000138e8	cbz	x1, 0x13c60
00000000000138ec	add	x0, sp, #0x18
00000000000138f0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006EPKcm
00000000000138f4	b	0x13c68
00000000000138f8	adrp	x1, 2306 ; 0x915000
00000000000138fc	add	x1, x1, #0x64e ; literal pool for: "image/emf-compressed"
0000000000013900	add	x0, sp, #0x30
0000000000013904	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000013908	str	xzr, [sp, #0x8]
000000000001390c	ldrb	w8, [x20, #0x17]
0000000000013910	sxtb	w9, w8
0000000000013914	ldp	x10, x11, [x20]
0000000000013918	cmp	w9, #0x0
000000000001391c	csel	x0, x10, x20, lt
0000000000013920	csel	x1, x11, x8, lt
0000000000013924	add	x2, sp, #0x8
0000000000013928	mov	w3, #0x0
000000000001392c	bl	__Z14csBase64DecodePKclRPcb
0000000000013930	mov	x2, x0
0000000000013934	str	x0, [sp, #0x10]
0000000000013938	ldr	x1, [sp, #0x8]
000000000001393c	cbz	x1, 0x13c7c
0000000000013940	add	x0, sp, #0x18
0000000000013944	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006EPKcm
0000000000013948	b	0x13c84
000000000001394c	adrp	x1, 2306 ; 0x915000
0000000000013950	add	x1, x1, #0x621 ; literal pool for: "image/x-pict-compressed"
0000000000013954	add	x0, sp, #0x30
0000000000013958	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000001395c	ldrsb	w8, [x20, #0x17]
0000000000013960	ldr	x9, [x20]
0000000000013964	cmp	w8, #0x0
0000000000013968	csel	x1, x9, x20, lt
000000000001396c	add	x0, sp, #0x18
0000000000013970	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000013974	add	x0, sp, #0x18
0000000000013978	mov	x1, #0x0
000000000001397c	mov	w2, #0xa
0000000000013980	bl	0x8890c4 ; symbol stub for: __ZNSt3__15stoulERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPmi
0000000000013984	mov	x20, x0
0000000000013988	add	x0, x19, #0x140
000000000001398c	add	x8, sp, #0x30
0000000000013990	str	x8, [sp, #0x8]
0000000000013994	adrp	x2, 2449 ; 0x9a4000
0000000000013998	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000001399c	add	x1, sp, #0x30
00000000000139a0	add	x3, sp, #0x8
00000000000139a4	sub	x4, x29, #0x18
00000000000139a8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN17CDXEmbeddedObject10FormatInfoEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSL_IJEEEEEENS_4pairINS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
00000000000139ac	b	0x13ad8
00000000000139b0	adrp	x1, 2306 ; 0x915000
00000000000139b4	add	x1, x1, #0x639 ; literal pool for: "image/wmf-compressed"
00000000000139b8	add	x0, sp, #0x30
00000000000139bc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000139c0	ldrsb	w8, [x20, #0x17]
00000000000139c4	ldr	x9, [x20]
00000000000139c8	cmp	w8, #0x0
00000000000139cc	csel	x1, x9, x20, lt
00000000000139d0	add	x0, sp, #0x18
00000000000139d4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000139d8	add	x0, sp, #0x18
00000000000139dc	mov	x1, #0x0
00000000000139e0	mov	w2, #0xa
00000000000139e4	bl	0x8890c4 ; symbol stub for: __ZNSt3__15stoulERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPmi
00000000000139e8	mov	x20, x0
00000000000139ec	add	x0, x19, #0x140
00000000000139f0	add	x8, sp, #0x30
00000000000139f4	str	x8, [sp, #0x8]
00000000000139f8	adrp	x2, 2449 ; 0x9a4000
00000000000139fc	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000013a00	add	x1, sp, #0x30
0000000000013a04	add	x3, sp, #0x8
0000000000013a08	sub	x4, x29, #0x18
0000000000013a0c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN17CDXEmbeddedObject10FormatInfoEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSL_IJEEEEEENS_4pairINS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
0000000000013a10	b	0x13ad8
0000000000013a14	adrp	x1, 2306 ; 0x915000
0000000000013a18	add	x1, x1, #0x663 ; literal pool for: "application/ole-compressed"
0000000000013a1c	add	x0, sp, #0x30
0000000000013a20	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000013a24	ldrsb	w8, [x20, #0x17]
0000000000013a28	ldr	x9, [x20]
0000000000013a2c	cmp	w8, #0x0
0000000000013a30	csel	x1, x9, x20, lt
0000000000013a34	add	x0, sp, #0x18
0000000000013a38	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000013a3c	add	x0, sp, #0x18
0000000000013a40	mov	x1, #0x0
0000000000013a44	mov	w2, #0xa
0000000000013a48	bl	0x8890c4 ; symbol stub for: __ZNSt3__15stoulERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPmi
0000000000013a4c	mov	x20, x0
0000000000013a50	add	x0, x19, #0x140
0000000000013a54	add	x8, sp, #0x30
0000000000013a58	str	x8, [sp, #0x8]
0000000000013a5c	adrp	x2, 2449 ; 0x9a4000
0000000000013a60	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000013a64	add	x1, sp, #0x30
0000000000013a68	add	x3, sp, #0x8
0000000000013a6c	sub	x4, x29, #0x18
0000000000013a70	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN17CDXEmbeddedObject10FormatInfoEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSL_IJEEEEEENS_4pairINS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
0000000000013a74	b	0x13ad8
0000000000013a78	adrp	x1, 2306 ; 0x915000
0000000000013a7c	add	x1, x1, #0x64e ; literal pool for: "image/emf-compressed"
0000000000013a80	add	x0, sp, #0x30
0000000000013a84	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000013a88	ldrsb	w8, [x20, #0x17]
0000000000013a8c	ldr	x9, [x20]
0000000000013a90	cmp	w8, #0x0
0000000000013a94	csel	x1, x9, x20, lt
0000000000013a98	add	x0, sp, #0x18
0000000000013a9c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000013aa0	add	x0, sp, #0x18
0000000000013aa4	mov	x1, #0x0
0000000000013aa8	mov	w2, #0xa
0000000000013aac	bl	0x8890c4 ; symbol stub for: __ZNSt3__15stoulERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPmi
0000000000013ab0	mov	x20, x0
0000000000013ab4	add	x0, x19, #0x140
0000000000013ab8	add	x8, sp, #0x30
; ... (truncated 193 instructions)
```

### `CDXEmbeddedObject::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)`

- **符号原名**：`__ZN17CDXEmbeddedObject14StoreAttributeER13CDXDataSourcetm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：342 行

```asm
00000000000130d4	sub	sp, sp, #0x70
00000000000130d8	stp	x22, x21, [sp, #0x40]
00000000000130dc	stp	x20, x19, [sp, #0x50]
00000000000130e0	stp	x29, x30, [sp, #0x60]
00000000000130e4	add	x29, sp, #0x60
00000000000130e8	mov	x20, x3
00000000000130ec	mov	x21, x1
00000000000130f0	mov	x19, x0
00000000000130f4	sub	w8, w2, #0xa62
00000000000130f8	cmp	w8, #0x11
00000000000130fc	b.hi	0x1314c
0000000000013100	adrp	x9, 2373 ; 0x958000
0000000000013104	add	x9, x9, #0x35e
0000000000013108	adr	x10, #16
000000000001310c	ldrh	w11, [x9, x8, lsl #1]
0000000000013110	add	x10, x10, x11, lsl #2
0000000000013114	br	x10
0000000000013118	adrp	x1, 2306 ; 0x915000
000000000001311c	add	x1, x1, #0x5f0 ; literal pool for: "image/x-pict"
0000000000013120	add	x0, sp, #0x20
0000000000013124	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000013128	add	x8, sp, #0x8
000000000001312c	mov	x0, x21
0000000000013130	mov	x1, x20
0000000000013134	bl	__ZN13CDXDataSource9GetStringEm
0000000000013138	add	x1, sp, #0x20
000000000001313c	add	x2, sp, #0x8
0000000000013140	mov	x0, x19
0000000000013144	bl	__ZN17CDXEmbeddedObject13SetFormatDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
0000000000013148	b	0x13498
000000000001314c	cmp	w2, #0x205
0000000000013150	b.ne	0x134ac
0000000000013154	mov	x0, x21
0000000000013158	mov	x1, x20
000000000001315c	bl	__ZN13CDXDataSource7GetUINTEm
0000000000013160	str	w0, [x19, #0x138]
0000000000013164	b	0x1356c
0000000000013168	adrp	x1, 2306 ; 0x915000
000000000001316c	add	x1, x1, #0x5fd ; literal pool for: "image/wmf"
0000000000013170	add	x0, sp, #0x20
0000000000013174	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000013178	add	x8, sp, #0x8
000000000001317c	mov	x0, x21
0000000000013180	mov	x1, x20
0000000000013184	bl	__ZN13CDXDataSource9GetStringEm
0000000000013188	add	x1, sp, #0x20
000000000001318c	add	x2, sp, #0x8
0000000000013190	mov	x0, x19
0000000000013194	bl	__ZN17CDXEmbeddedObject13SetFormatDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
0000000000013198	b	0x13498
000000000001319c	adrp	x1, 2306 ; 0x915000
00000000000131a0	add	x1, x1, #0x611 ; literal pool for: "application/ole"
00000000000131a4	add	x0, sp, #0x20
00000000000131a8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000131ac	add	x8, sp, #0x8
00000000000131b0	mov	x0, x21
00000000000131b4	mov	x1, x20
00000000000131b8	bl	__ZN13CDXDataSource9GetStringEm
00000000000131bc	add	x1, sp, #0x20
00000000000131c0	add	x2, sp, #0x8
00000000000131c4	mov	x0, x19
00000000000131c8	bl	__ZN17CDXEmbeddedObject13SetFormatDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000000131cc	b	0x13498
00000000000131d0	adrp	x1, 2306 ; 0x915000
00000000000131d4	add	x1, x1, #0x607 ; literal pool for: "image/emf"
00000000000131d8	add	x0, sp, #0x20
00000000000131dc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000131e0	add	x8, sp, #0x8
00000000000131e4	mov	x0, x21
00000000000131e8	mov	x1, x20
00000000000131ec	bl	__ZN13CDXDataSource9GetStringEm
00000000000131f0	add	x1, sp, #0x20
00000000000131f4	add	x2, sp, #0x8
00000000000131f8	mov	x0, x19
00000000000131fc	bl	__ZN17CDXEmbeddedObject13SetFormatDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
0000000000013200	b	0x13498
0000000000013204	adrp	x1, 2306 ; 0x915000
0000000000013208	add	x1, x1, #0x621 ; literal pool for: "image/x-pict-compressed"
000000000001320c	add	x0, sp, #0x20
0000000000013210	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000013214	add	x8, sp, #0x8
0000000000013218	mov	x0, x21
000000000001321c	mov	x1, x20
0000000000013220	bl	__ZN13CDXDataSource9GetStringEm
0000000000013224	add	x1, sp, #0x20
0000000000013228	add	x2, sp, #0x8
000000000001322c	mov	x0, x19
0000000000013230	bl	__ZN17CDXEmbeddedObject13SetFormatDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
0000000000013234	b	0x13498
0000000000013238	adrp	x1, 2306 ; 0x915000
000000000001323c	add	x1, x1, #0x639 ; literal pool for: "image/wmf-compressed"
0000000000013240	add	x0, sp, #0x20
0000000000013244	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000013248	add	x8, sp, #0x8
000000000001324c	mov	x0, x21
0000000000013250	mov	x1, x20
0000000000013254	bl	__ZN13CDXDataSource9GetStringEm
0000000000013258	add	x1, sp, #0x20
000000000001325c	add	x2, sp, #0x8
0000000000013260	mov	x0, x19
0000000000013264	bl	__ZN17CDXEmbeddedObject13SetFormatDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
0000000000013268	b	0x13498
000000000001326c	adrp	x1, 2306 ; 0x915000
0000000000013270	add	x1, x1, #0x663 ; literal pool for: "application/ole-compressed"
0000000000013274	add	x0, sp, #0x20
0000000000013278	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000001327c	add	x8, sp, #0x8
0000000000013280	mov	x0, x21
0000000000013284	mov	x1, x20
0000000000013288	bl	__ZN13CDXDataSource9GetStringEm
000000000001328c	add	x1, sp, #0x20
0000000000013290	add	x2, sp, #0x8
0000000000013294	mov	x0, x19
0000000000013298	bl	__ZN17CDXEmbeddedObject13SetFormatDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000001329c	b	0x13498
00000000000132a0	adrp	x1, 2306 ; 0x915000
00000000000132a4	add	x1, x1, #0x64e ; literal pool for: "image/emf-compressed"
00000000000132a8	add	x0, sp, #0x20
00000000000132ac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000132b0	add	x8, sp, #0x8
00000000000132b4	mov	x0, x21
00000000000132b8	mov	x1, x20
00000000000132bc	bl	__ZN13CDXDataSource9GetStringEm
00000000000132c0	add	x1, sp, #0x20
00000000000132c4	add	x2, sp, #0x8
00000000000132c8	mov	x0, x19
00000000000132cc	bl	__ZN17CDXEmbeddedObject13SetFormatDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000000132d0	b	0x13498
00000000000132d4	adrp	x1, 2306 ; 0x915000
00000000000132d8	add	x1, x1, #0x639 ; literal pool for: "image/wmf-compressed"
00000000000132dc	add	x22, sp, #0x20
00000000000132e0	add	x0, sp, #0x20
00000000000132e4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000132e8	mov	x0, x21
00000000000132ec	mov	x1, x20
00000000000132f0	bl	__ZN13CDXDataSource6GetINTEm
00000000000132f4	mov	x20, x0
00000000000132f8	add	x0, x19, #0x140
00000000000132fc	str	x22, [sp, #0x8]
0000000000013300	adrp	x2, 2449 ; 0x9a4000
0000000000013304	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000013308	add	x1, sp, #0x20
000000000001330c	add	x3, sp, #0x8
0000000000013310	sub	x4, x29, #0x28
0000000000013314	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN17CDXEmbeddedObject10FormatInfoEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSL_IJEEEEEENS_4pairINS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
0000000000013318	b	0x13558
000000000001331c	adrp	x1, 2306 ; 0x915000
0000000000013320	add	x1, x1, #0x64e ; literal pool for: "image/emf-compressed"
0000000000013324	add	x22, sp, #0x20
0000000000013328	add	x0, sp, #0x20
000000000001332c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000013330	mov	x0, x21
0000000000013334	mov	x1, x20
0000000000013338	bl	__ZN13CDXDataSource6GetINTEm
000000000001333c	mov	x20, x0
0000000000013340	add	x0, x19, #0x140
0000000000013344	str	x22, [sp, #0x8]
0000000000013348	adrp	x2, 2449 ; 0x9a4000
000000000001334c	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000013350	add	x1, sp, #0x20
0000000000013354	add	x3, sp, #0x8
0000000000013358	sub	x4, x29, #0x28
000000000001335c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN17CDXEmbeddedObject10FormatInfoEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSL_IJEEEEEENS_4pairINS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
0000000000013360	b	0x13558
0000000000013364	adrp	x1, 2306 ; 0x915000
0000000000013368	add	x1, x1, #0x67e ; literal pool for: "image/gif"
000000000001336c	add	x0, sp, #0x20
0000000000013370	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000013374	add	x8, sp, #0x8
0000000000013378	mov	x0, x21
000000000001337c	mov	x1, x20
0000000000013380	bl	__ZN13CDXDataSource9GetStringEm
0000000000013384	add	x1, sp, #0x20
0000000000013388	add	x2, sp, #0x8
000000000001338c	mov	x0, x19
0000000000013390	bl	__ZN17CDXEmbeddedObject13SetFormatDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
0000000000013394	b	0x13498
0000000000013398	adrp	x1, 2306 ; 0x915000
000000000001339c	add	x1, x1, #0x688 ; literal pool for: "image/tiff"
00000000000133a0	add	x0, sp, #0x20
00000000000133a4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000133a8	add	x8, sp, #0x8
00000000000133ac	mov	x0, x21
00000000000133b0	mov	x1, x20
00000000000133b4	bl	__ZN13CDXDataSource9GetStringEm
00000000000133b8	add	x1, sp, #0x20
00000000000133bc	add	x2, sp, #0x8
00000000000133c0	mov	x0, x19
00000000000133c4	bl	__ZN17CDXEmbeddedObject13SetFormatDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000000133c8	b	0x13498
00000000000133cc	adrp	x1, 2306 ; 0x915000
00000000000133d0	add	x1, x1, #0x693 ; literal pool for: "image/png"
00000000000133d4	add	x0, sp, #0x20
00000000000133d8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000133dc	add	x8, sp, #0x8
00000000000133e0	mov	x0, x21
00000000000133e4	mov	x1, x20
00000000000133e8	bl	__ZN13CDXDataSource9GetStringEm
00000000000133ec	add	x1, sp, #0x20
00000000000133f0	add	x2, sp, #0x8
00000000000133f4	mov	x0, x19
00000000000133f8	bl	__ZN17CDXEmbeddedObject13SetFormatDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000000133fc	b	0x13498
0000000000013400	adrp	x1, 2306 ; 0x915000
0000000000013404	add	x1, x1, #0x69d ; literal pool for: "image/jpeg"
0000000000013408	add	x0, sp, #0x20
000000000001340c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000013410	add	x8, sp, #0x8
0000000000013414	mov	x0, x21
0000000000013418	mov	x1, x20
000000000001341c	bl	__ZN13CDXDataSource9GetStringEm
0000000000013420	add	x1, sp, #0x20
0000000000013424	add	x2, sp, #0x8
0000000000013428	mov	x0, x19
000000000001342c	bl	__ZN17CDXEmbeddedObject13SetFormatDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
0000000000013430	b	0x13498
0000000000013434	adrp	x1, 2306 ; 0x915000
0000000000013438	add	x1, x1, #0x6a8 ; literal pool for: "image/bmp"
000000000001343c	add	x0, sp, #0x20
0000000000013440	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000013444	add	x8, sp, #0x8
0000000000013448	mov	x0, x21
000000000001344c	mov	x1, x20
0000000000013450	bl	__ZN13CDXDataSource9GetStringEm
0000000000013454	add	x1, sp, #0x20
0000000000013458	add	x2, sp, #0x8
000000000001345c	mov	x0, x19
0000000000013460	bl	__ZN17CDXEmbeddedObject13SetFormatDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
0000000000013464	b	0x13498
0000000000013468	adrp	x1, 2306 ; 0x915000
000000000001346c	add	x1, x1, #0x5e0 ; literal pool for: "application/pdf"
0000000000013470	add	x0, sp, #0x20
0000000000013474	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000013478	add	x8, sp, #0x8
000000000001347c	mov	x0, x21
0000000000013480	mov	x1, x20
0000000000013484	bl	__ZN13CDXDataSource9GetStringEm
0000000000013488	add	x1, sp, #0x20
000000000001348c	add	x2, sp, #0x8
0000000000013490	mov	x0, x19
0000000000013494	bl	__ZN17CDXEmbeddedObject13SetFormatDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
0000000000013498	ldrsb	w8, [sp, #0x1f]
000000000001349c	tbz	w8, #0x1f, 0x1355c
00000000000134a0	ldr	x0, [sp, #0x8]
00000000000134a4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000134a8	b	0x1355c
00000000000134ac	mov	x0, x19
00000000000134b0	mov	x1, x21
00000000000134b4	mov	x3, x20
00000000000134b8	ldp	x29, x30, [sp, #0x60]
; ... (truncated 92 instructions)
```

### `CDXEmbeddedObject::PutTagData(CDXDataSink&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK17CDXEmbeddedObject10PutTagDataER11CDXDataSinkRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：51 行

```asm
0000000000014644	sub	sp, sp, #0x40
0000000000014648	stp	x20, x19, [sp, #0x20]
000000000001464c	stp	x29, x30, [sp, #0x30]
0000000000014650	add	x29, sp, #0x30
0000000000014654	mov	x19, x1
0000000000014658	add	x8, sp, #0x8
000000000001465c	mov	x1, x2
0000000000014660	bl	__ZNK17CDXEmbeddedObject13GetFormatDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000014664	ldrsb	w8, [sp, #0x1f]
0000000000014668	tbnz	w8, #0x1f, 0x14674
000000000001466c	and	x20, x8, #0xff
0000000000014670	b	0x14684
0000000000014674	ldr	x20, [sp, #0x10]
0000000000014678	mov	w8, #0xfffe
000000000001467c	cmp	x20, x8
0000000000014680	b.hi	0x146d8
0000000000014684	and	w1, w20, #0xffff
0000000000014688	mov	x0, x19
000000000001468c	bl	__ZN11CDXDataSink3PutEt
0000000000014690	ldrsb	w8, [sp, #0x1f]
0000000000014694	ldr	x9, [sp, #0x8]
0000000000014698	cmp	w8, #0x0
000000000001469c	add	x8, sp, #0x8
00000000000146a0	csel	x1, x9, x8, lt
00000000000146a4	ldr	x8, [x19]
00000000000146a8	ldr	x8, [x8, #0x10]
00000000000146ac	mov	x0, x19
00000000000146b0	mov	x2, x20
00000000000146b4	blr	x8
00000000000146b8	ldrsb	w8, [sp, #0x1f]
00000000000146bc	tbz	w8, #0x1f, 0x146c8
00000000000146c0	ldr	x0, [sp, #0x8]
00000000000146c4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000146c8	ldp	x29, x30, [sp, #0x30]
00000000000146cc	ldp	x20, x19, [sp, #0x20]
00000000000146d0	add	sp, sp, #0x40
00000000000146d4	ret
00000000000146d8	mov	x0, x19
00000000000146dc	mov	w1, #0xffff
00000000000146e0	bl	__ZN11CDXDataSink3PutEt
00000000000146e4	mov	x0, x19
00000000000146e8	mov	x1, x20
00000000000146ec	bl	__ZN11CDXDataSink3PutEj
00000000000146f0	b	0x14690
00000000000146f4	mov	x19, x0
00000000000146f8	ldrsb	w8, [sp, #0x1f]
00000000000146fc	tbz	w8, #0x1f, 0x14708
0000000000014700	ldr	x0, [sp, #0x8]
0000000000014704	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000014708	mov	x0, x19
000000000001470c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXEmbeddedObject::GetAvailableFormats() const`

- **符号原名**：`__ZNK17CDXEmbeddedObject19GetAvailableFormatsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：46 行

```asm
000000000001583c	sub	sp, sp, #0x40
0000000000015840	stp	x22, x21, [sp, #0x10]
0000000000015844	stp	x20, x19, [sp, #0x20]
0000000000015848	stp	x29, x30, [sp, #0x30]
000000000001584c	add	x29, sp, #0x30
0000000000015850	stp	xzr, xzr, [x8]
0000000000015854	str	xzr, [x8, #0x10]
0000000000015858	ldr	x21, [x0, #0x140]
000000000001585c	add	x20, x0, #0x148
0000000000015860	cmp	x21, x20
0000000000015864	b.eq	0x158c8
0000000000015868	mov	x19, x8
000000000001586c	add	x1, x21, #0x20
0000000000015870	ldp	x8, x9, [x19, #0x8]
0000000000015874	cmp	x8, x9
0000000000015878	b.eq	0x15888
000000000001587c	mov	x0, x19
0000000000015880	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE22__construct_one_at_endB8ue170006IJRKS6_EEEvDpOT_
0000000000015884	b	0x15890
0000000000015888	mov	x0, x19
000000000001588c	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_
0000000000015890	ldr	x9, [x21, #0x8]
0000000000015894	cbz	x9, 0x158a8
0000000000015898	mov	x8, x9
000000000001589c	ldr	x9, [x9]
00000000000158a0	cbnz	x9, 0x15898
00000000000158a4	b	0x158bc
00000000000158a8	ldr	x8, [x21, #0x10]
00000000000158ac	ldr	x9, [x8]
00000000000158b0	cmp	x9, x21
00000000000158b4	mov	x21, x8
00000000000158b8	b.ne	0x158a8
00000000000158bc	mov	x21, x8
00000000000158c0	cmp	x8, x20
00000000000158c4	b.ne	0x1586c
00000000000158c8	ldp	x29, x30, [sp, #0x30]
00000000000158cc	ldp	x20, x19, [sp, #0x20]
00000000000158d0	ldp	x22, x21, [sp, #0x10]
00000000000158d4	add	sp, sp, #0x40
00000000000158d8	ret
00000000000158dc	mov	x20, x0
00000000000158e0	str	x19, [sp, #0x8]
00000000000158e4	add	x0, sp, #0x8
00000000000158e8	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000000158ec	mov	x0, x20
00000000000158f0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXEmbeddedObject::SetFormatData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN17CDXEmbeddedObject13SetFormatDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
000000000001362c	sub	sp, sp, #0x30
0000000000013630	stp	x20, x19, [sp, #0x10]
0000000000013634	stp	x29, x30, [sp, #0x20]
0000000000013638	add	x29, sp, #0x20
000000000001363c	ldrb	w8, [x2, #0x17]
0000000000013640	sxtb	w9, w8
0000000000013644	ldr	x10, [x2, #0x8]
0000000000013648	cmp	w9, #0x0
000000000001364c	csel	x8, x10, x8, lt
0000000000013650	cbz	x8, 0x13680
0000000000013654	mov	x19, x2
0000000000013658	add	x0, x0, #0x140
000000000001365c	str	x1, [sp, #0x8]
0000000000013660	adrp	x2, 2449 ; 0x9a4000
0000000000013664	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000013668	add	x3, sp, #0x8
000000000001366c	mov	x4, sp
0000000000013670	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN17CDXEmbeddedObject10FormatInfoEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSL_IJEEEEEENS_4pairINS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
0000000000013674	add	x0, x0, #0x38
0000000000013678	mov	x1, x19
000000000001367c	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000013680	ldp	x29, x30, [sp, #0x20]
0000000000013684	ldp	x20, x19, [sp, #0x10]
0000000000013688	add	sp, sp, #0x30
000000000001368c	ret
```

### `CDXEmbeddedObject::CDXEmbeddedObject(CDXEmbeddedObject const&)`

- **符号原名**：`__ZN17CDXEmbeddedObjectC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
0000000000013074	stp	x20, x19, [sp, #-0x20]!
0000000000013078	stp	x29, x30, [sp, #0x10]
000000000001307c	add	x29, sp, #0x10
0000000000013080	mov	x20, x1
0000000000013084	mov	x19, x0
0000000000013088	bl	__ZN16CDXGraphicObjectC2ERKS_
000000000001308c	adrp	x8, 2450 ; 0x9a5000
0000000000013090	add	x8, x8, #0x648
0000000000013094	str	x8, [x0]
0000000000013098	ldr	w8, [x20, #0x138]
000000000001309c	str	w8, [x0, #0x138]
00000000000130a0	add	x0, x0, #0x140
00000000000130a4	add	x1, x20, #0x140
00000000000130a8	bl	__ZNSt3__13mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN17CDXEmbeddedObject10FormatInfoENS_4lessIS6_EENS4_INS_4pairIKS6_S8_EEEEEC2B8ue170006ERKSF_
00000000000130ac	mov	x0, x19
00000000000130b0	ldp	x29, x30, [sp, #0x10]
00000000000130b4	ldp	x20, x19, [sp], #0x20
00000000000130b8	ret
00000000000130bc	mov	x20, x0
00000000000130c0	mov	x0, x19
00000000000130c4	bl	__ZN16CDXGraphicObjectD2Ev
00000000000130c8	mov	x0, x20
00000000000130cc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXEmbeddedObject::GetFormatData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK17CDXEmbeddedObject13GetFormatDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
00000000000155b0	stp	x20, x19, [sp, #-0x20]!
00000000000155b4	stp	x29, x30, [sp, #0x10]
00000000000155b8	add	x29, sp, #0x10
00000000000155bc	mov	x19, x8
00000000000155c0	add	x0, x0, #0x140
00000000000155c4	bl	__ZNKSt3__13mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN17CDXEmbeddedObject10FormatInfoENS_4lessIS6_EENS4_INS_4pairIKS6_S8_EEEEE2atERSC_
00000000000155c8	ldrsb	w8, [x0, #0x17]
00000000000155cc	tbnz	w8, #0x1f, 0x155ec
00000000000155d0	ldr	q0, [x0]
00000000000155d4	str	q0, [x19]
00000000000155d8	ldr	x8, [x0, #0x10]
00000000000155dc	str	x8, [x19, #0x10]
00000000000155e0	ldp	x29, x30, [sp, #0x10]
00000000000155e4	ldp	x20, x19, [sp], #0x20
00000000000155e8	ret
00000000000155ec	ldp	x1, x2, [x0]
00000000000155f0	mov	x0, x19
00000000000155f4	ldp	x29, x30, [sp, #0x10]
00000000000155f8	ldp	x20, x19, [sp], #0x20
00000000000155fc	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

### `CDXEmbeddedObject::Clone() const`

- **符号原名**：`__ZNK17CDXEmbeddedObject5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
00000000000158f4	stp	x20, x19, [sp, #-0x20]!
00000000000158f8	stp	x29, x30, [sp, #0x10]
00000000000158fc	add	x29, sp, #0x10
0000000000015900	mov	x20, x0
0000000000015904	mov	w0, #0x158
0000000000015908	bl	0x889298 ; symbol stub for: __Znwm
000000000001590c	mov	x19, x0
0000000000015910	mov	x1, x20
0000000000015914	bl	__ZN17CDXEmbeddedObjectC2ERKS_
0000000000015918	mov	x0, x19
000000000001591c	ldp	x29, x30, [sp, #0x10]
0000000000015920	ldp	x20, x19, [sp], #0x20
0000000000015924	ret
0000000000015928	mov	x20, x0
000000000001592c	mov	x0, x19
0000000000015930	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000015934	mov	x0, x20
0000000000015938	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXEmbeddedObject::SetFormatUncompressedSize(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned int const&)`

- **符号原名**：`__ZN17CDXEmbeddedObject25SetFormatUncompressedSizeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
0000000000013690	sub	sp, sp, #0x30
0000000000013694	stp	x20, x19, [sp, #0x10]
0000000000013698	stp	x29, x30, [sp, #0x20]
000000000001369c	add	x29, sp, #0x20
00000000000136a0	ldr	w19, [x2]
00000000000136a4	add	x0, x0, #0x140
00000000000136a8	str	x1, [sp, #0x8]
00000000000136ac	adrp	x2, 2449 ; 0x9a4000
00000000000136b0	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000000136b4	add	x3, sp, #0x8
00000000000136b8	mov	x4, sp
00000000000136bc	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN17CDXEmbeddedObject10FormatInfoEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSL_IJEEEEEENS_4pairINS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
00000000000136c0	str	w19, [x0, #0x50]
00000000000136c4	ldp	x29, x30, [sp, #0x20]
00000000000136c8	ldp	x20, x19, [sp, #0x10]
00000000000136cc	add	sp, sp, #0x30
00000000000136d0	ret
```

### `CDXEmbeddedObject::~CDXEmbeddedObject()`

- **符号原名**：`__ZN17CDXEmbeddedObjectD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
0000000000015988	stp	x20, x19, [sp, #-0x20]!
000000000001598c	stp	x29, x30, [sp, #0x10]
0000000000015990	add	x29, sp, #0x10
0000000000015994	mov	x19, x0
0000000000015998	adrp	x8, 2448 ; 0x9a5000
000000000001599c	add	x8, x8, #0x648
00000000000159a0	str	x8, [x0]
00000000000159a4	add	x0, x0, #0x140
00000000000159a8	ldr	x1, [x19, #0x148]
00000000000159ac	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN17CDXEmbeddedObject10FormatInfoEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
00000000000159b0	mov	x0, x19
00000000000159b4	bl	__ZN16CDXGraphicObjectD2Ev
00000000000159b8	ldp	x29, x30, [sp, #0x10]
00000000000159bc	ldp	x20, x19, [sp], #0x20
00000000000159c0	b	0x889280 ; symbol stub for: __ZdlPv
```

### `CDXEmbeddedObject::CDXEmbeddedObject(int)`

- **符号原名**：`__ZN17CDXEmbeddedObjectC2Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
0000000000013004	stp	x29, x30, [sp, #-0x10]!
0000000000013008	mov	x29, sp
000000000001300c	mov	x2, x1
0000000000013010	mov	w1, #0x8009
0000000000013014	bl	__ZN16CDXGraphicObjectC2Eti
0000000000013018	adrp	x8, 2450 ; 0x9a5000
000000000001301c	add	x8, x8, #0x648
0000000000013020	str	x8, [x0]
0000000000013024	str	wzr, [x0, #0x138]
0000000000013028	add	x8, x0, #0x148
000000000001302c	stp	xzr, xzr, [x0, #0x148]
0000000000013030	str	x8, [x0, #0x140]
0000000000013034	ldp	x29, x30, [sp], #0x10
0000000000013038	ret
```

### `CDXEmbeddedObject::CDXEmbeddedObject(int)`

- **符号原名**：`__ZN17CDXEmbeddedObjectC1Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
000000000001303c	stp	x29, x30, [sp, #-0x10]!
0000000000013040	mov	x29, sp
0000000000013044	mov	x2, x1
0000000000013048	mov	w1, #0x8009
000000000001304c	bl	__ZN16CDXGraphicObjectC2Eti
0000000000013050	adrp	x8, 2450 ; 0x9a5000
0000000000013054	add	x8, x8, #0x648
0000000000013058	str	x8, [x0]
000000000001305c	str	wzr, [x0, #0x138]
0000000000013060	add	x8, x0, #0x148
0000000000013064	stp	xzr, xzr, [x0, #0x148]
0000000000013068	str	x8, [x0, #0x140]
000000000001306c	ldp	x29, x30, [sp], #0x10
0000000000013070	ret
```

### `CDXEmbeddedObject::~CDXEmbeddedObject()`

- **符号原名**：`__ZN17CDXEmbeddedObjectD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
0000000000015950	stp	x20, x19, [sp, #-0x20]!
0000000000015954	stp	x29, x30, [sp, #0x10]
0000000000015958	add	x29, sp, #0x10
000000000001595c	mov	x19, x0
0000000000015960	adrp	x8, 2448 ; 0x9a5000
0000000000015964	add	x8, x8, #0x648
0000000000015968	str	x8, [x0]
000000000001596c	add	x0, x0, #0x140
0000000000015970	ldr	x1, [x19, #0x148]
0000000000015974	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN17CDXEmbeddedObject10FormatInfoEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
0000000000015978	mov	x0, x19
000000000001597c	ldp	x29, x30, [sp, #0x10]
0000000000015980	ldp	x20, x19, [sp], #0x20
0000000000015984	b	__ZN16CDXGraphicObjectD2Ev
```

### `CDXEmbeddedObject::HasFormatData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK17CDXEmbeddedObject13HasFormatDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
0000000000014624	stp	x29, x30, [sp, #-0x10]!
0000000000014628	mov	x29, sp
000000000001462c	add	x0, x0, #0x140
0000000000014630	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN17CDXEmbeddedObject10FormatInfoEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE14__count_uniqueIS7_EEmRKT_
0000000000014634	cmp	x0, #0x0
0000000000014638	cset	w0, ne
000000000001463c	ldp	x29, x30, [sp], #0x10
0000000000014640	ret
```

### `CDXEmbeddedObject::GetFormatUncompressedSize(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK17CDXEmbeddedObject25GetFormatUncompressedSizeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
0000000000014748	stp	x29, x30, [sp, #-0x10]!
000000000001474c	mov	x29, sp
0000000000014750	add	x0, x0, #0x140
0000000000014754	bl	__ZNKSt3__13mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN17CDXEmbeddedObject10FormatInfoENS_4lessIS6_EENS4_INS_4pairIKS6_S8_EEEEE2atERSC_
0000000000014758	ldr	w0, [x0, #0x18]
000000000001475c	ldp	x29, x30, [sp], #0x10
0000000000014760	ret
```

