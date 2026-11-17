# 类反汇编规范：`FileReaderWriter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase/CoreChemistry`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `FileReaderWriter::FileReaderWriterRecord::~FileReaderWriterRecord()` | 11 | Medium |
| `FileReaderWriter::FileReaderWriterRecord::FileReaderWriterRecord(std::__1::shared_ptr<CDXObject>, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>> const&)` | 22 | Medium |
| `FileReaderWriter::FileReaderWriterRecord::~FileReaderWriterRecord()` | 11 | Medium |
| `FileReaderWriter::FileReaderWriterRecord::FileReaderWriterRecord(std::__1::shared_ptr<CDXObject>, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>> const&)` | 22 | Medium |
| `FileReaderWriter::~FileReaderWriter()` | 1 | Trivial/Inline |
| `FileReaderWriter::~FileReaderWriter()` | 1 | Trivial/Inline |
| `FileReaderWriter::~FileReaderWriter()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `FileReaderWriter::FileReaderWriterRecord::FileReaderWriterRecord(std::__1::shared_ptr<CDXObject>, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>> const&)`

- **符号原名**：`__ZN16FileReaderWriter22FileReaderWriterRecordC2ENSt3__110shared_ptrI9CDXObjectEERKNS1_3mapINS1_12basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEESB_NS1_4lessISB_EENS9_INS1_4pairIKSB_SB_EEEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
000000000019b604	stp	x20, x19, [sp, #-0x20]!
000000000019b608	stp	x29, x30, [sp, #0x10]
000000000019b60c	add	x29, sp, #0x10
000000000019b610	mov	x19, x0
000000000019b614	ldp	x9, x8, [x1]
000000000019b618	stp	x9, x8, [x0]
000000000019b61c	cbz	x8, 0x19b62c
000000000019b620	add	x8, x8, #0x8
000000000019b624	mov	w9, #0x1
000000000019b628	ldadd	x9, x8, [x8]
000000000019b62c	add	x0, x19, #0x10
000000000019b630	mov	x1, x2
000000000019b634	bl	__ZNSt3__13mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES6_NS_4lessIS6_EENS4_INS_4pairIKS6_S6_EEEEEC2B8ue170006ERKSD_
000000000019b638	mov	x0, x19
000000000019b63c	ldp	x29, x30, [sp, #0x10]
000000000019b640	ldp	x20, x19, [sp], #0x20
000000000019b644	ret
000000000019b648	mov	x20, x0
000000000019b64c	mov	x0, x19
000000000019b650	bl	__ZNSt3__110shared_ptrI9CDXObjectED2B8ue170006Ev
000000000019b654	mov	x0, x20
000000000019b658	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FileReaderWriter::FileReaderWriterRecord::FileReaderWriterRecord(std::__1::shared_ptr<CDXObject>, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>> const&)`

- **符号原名**：`__ZN16FileReaderWriter22FileReaderWriterRecordC2ENSt3__110shared_ptrI9CDXObjectEERKNS1_3mapINS1_12basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEESB_NS1_4lessISB_EENS9_INS1_4pairIKSB_SB_EEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
0000000000002aa0	stp	x20, x19, [sp, #-0x20]!
0000000000002aa4	stp	x29, x30, [sp, #0x10]
0000000000002aa8	add	x29, sp, #0x10
0000000000002aac	mov	x19, x0
0000000000002ab0	ldp	x9, x8, [x1]
0000000000002ab4	stp	x9, x8, [x0]
0000000000002ab8	cbz	x8, 0x2ac8
0000000000002abc	add	x8, x8, #0x8
0000000000002ac0	mov	w9, #0x1
0000000000002ac4	ldadd	x9, x8, [x8]
0000000000002ac8	add	x0, x19, #0x10
0000000000002acc	mov	x1, x2
0000000000002ad0	bl	__ZNSt3__13mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES6_NS_4lessIS6_EENS4_INS_4pairIKS6_S6_EEEEEC2B8ue170006ERKSD_
0000000000002ad4	mov	x0, x19
0000000000002ad8	ldp	x29, x30, [sp, #0x10]
0000000000002adc	ldp	x20, x19, [sp], #0x20
0000000000002ae0	ret
0000000000002ae4	mov	x20, x0
0000000000002ae8	mov	x0, x19
0000000000002aec	bl	__ZNSt3__110shared_ptrI9CDXObjectED2B8ue170006Ev
0000000000002af0	mov	x0, x20
0000000000002af4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `FileReaderWriter::FileReaderWriterRecord::~FileReaderWriterRecord()`

- **符号原名**：`__ZN16FileReaderWriter22FileReaderWriterRecordD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
000000000019b558	stp	x20, x19, [sp, #-0x20]!
000000000019b55c	stp	x29, x30, [sp, #0x10]
000000000019b560	add	x29, sp, #0x10
000000000019b564	mov	x19, x0
000000000019b568	add	x0, x0, #0x10
000000000019b56c	ldr	x1, [x19, #0x18]
000000000019b570	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000019b574	mov	x0, x19
000000000019b578	ldp	x29, x30, [sp, #0x10]
000000000019b57c	ldp	x20, x19, [sp], #0x20
000000000019b580	b	__ZNSt3__110shared_ptrI9CDXObjectED2B8ue170006Ev
```

### `FileReaderWriter::FileReaderWriterRecord::~FileReaderWriterRecord()`

- **符号原名**：`__ZN16FileReaderWriter22FileReaderWriterRecordD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
000000000000227c	stp	x20, x19, [sp, #-0x20]!
0000000000002280	stp	x29, x30, [sp, #0x10]
0000000000002284	add	x29, sp, #0x10
0000000000002288	mov	x19, x0
000000000000228c	add	x0, x0, #0x10
0000000000002290	ldr	x1, [x19, #0x18]
0000000000002294	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
0000000000002298	mov	x0, x19
000000000000229c	ldp	x29, x30, [sp, #0x10]
00000000000022a0	ldp	x20, x19, [sp], #0x20
00000000000022a4	b	__ZNSt3__110shared_ptrI9CDXObjectED2B8ue170006Ev
```

