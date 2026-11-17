# 类反汇编规范：`NameToStruct`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase/CoreChemistry`
- **方法总数**：11

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `NameToStruct::GetUserFailureMessageForName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 35 | Complex |
| `NameToStruct::LoadLexiconFromAsciiFile(char const*)` | 2 | Trivial/Inline |
| `NameToStruct::NameToStruct()` | 66 | Complex |
| `NameToStruct::NameToStruct()` | 1 | Trivial/Inline |
| `NameToStruct::~NameToStruct()` | 23 | Medium |
| `NameToStruct::~NameToStruct()` | 1 | Trivial/Inline |
| `NameToStruct::~NameToStruct()` | 5 | Medium |
| `NameToStruct::DumpLexiconToBinaryFile(char const*)` | 2 | Trivial/Inline |
| `NameToStruct::LoadLexiconFromBinaryFile(char const*)` | 2 | Trivial/Inline |
| `NameToStruct::NameToMolecule(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, csFeatureThrottle&, bool, bool, bool, bool*)` | 16 | Medium |
| `NameToStruct::NameToMoleculeCorrectingTypos(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, csFeatureThrottle&, bool, bool, int, std::__1::basic_ostream<char, std::__1::char_traits<char>>*, bool*)` | 16 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `NameToStruct::NameToStruct()`

- **符号原名**：`__ZN12NameToStructC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：66 行

```asm
00000000004b873c	sub	sp, sp, #0x50
00000000004b8740	stp	x22, x21, [sp, #0x20]
00000000004b8744	stp	x20, x19, [sp, #0x30]
00000000004b8748	stp	x29, x30, [sp, #0x40]
00000000004b874c	add	x29, sp, #0x40
00000000004b8750	mov	x20, x0
00000000004b8754	adrp	x1, 1138 ; 0x92a000
00000000004b8758	add	x1, x1, #0xc88 ; literal pool for: "NameToStruct"
00000000004b875c	add	x0, sp, #0x8
00000000004b8760	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004b8764	adrp	x22, 1291 ; 0x9c3000
00000000004b8768	add	x22, x22, #0xbc0
00000000004b876c	add	x8, x22, #0x10
00000000004b8770	mov	x19, x20
00000000004b8774	str	x8, [x19], #0x8
00000000004b8778	ldrsb	w8, [sp, #0x1f]
00000000004b877c	tbnz	w8, #0x1f, 0x4b879c
00000000004b8780	ldur	q0, [sp, #0x8]
00000000004b8784	str	q0, [x19]
00000000004b8788	ldr	x8, [sp, #0x18]
00000000004b878c	str	x8, [x19, #0x10]
00000000004b8790	mov	x8, #0x403a000000000000
00000000004b8794	str	x8, [x20, #0x20]
00000000004b8798	b	0x4b87c0
00000000004b879c	ldp	x1, x2, [sp, #0x8]
00000000004b87a0	mov	x0, x19
00000000004b87a4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000004b87a8	ldrsb	w8, [sp, #0x1f]
00000000004b87ac	mov	x9, #0x403a000000000000
00000000004b87b0	str	x9, [x20, #0x20]
00000000004b87b4	tbz	w8, #0x1f, 0x4b87c0
00000000004b87b8	ldr	x0, [sp, #0x8]
00000000004b87bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004b87c0	adrp	x8, 1298 ; 0x9ca000
00000000004b87c4	add	x8, x8, #0x170
00000000004b87c8	str	x8, [x20]
00000000004b87cc	mov	w0, #0x288
00000000004b87d0	bl	0x889298 ; symbol stub for: __Znwm
00000000004b87d4	mov	x21, x0
00000000004b87d8	bl	__ZN10nomManagerC2Ev
00000000004b87dc	str	x21, [x20, #0x28]
00000000004b87e0	mov	x0, x20
00000000004b87e4	ldp	x29, x30, [sp, #0x40]
00000000004b87e8	ldp	x20, x19, [sp, #0x30]
00000000004b87ec	ldp	x22, x21, [sp, #0x20]
00000000004b87f0	add	sp, sp, #0x50
00000000004b87f4	ret
00000000004b87f8	mov	x21, x0
00000000004b87fc	ldrsb	w8, [sp, #0x1f]
00000000004b8800	tbz	w8, #0x1f, 0x4b883c
00000000004b8804	add	x19, sp, #0x8
00000000004b8808	b	0x4b8834
00000000004b880c	mov	x8, x21
00000000004b8810	mov	x21, x0
00000000004b8814	mov	x0, x8
00000000004b8818	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004b881c	b	0x4b8824
00000000004b8820	mov	x21, x0
00000000004b8824	add	x8, x22, #0x10
00000000004b8828	str	x8, [x20]
00000000004b882c	ldrsb	w8, [x20, #0x1f]
00000000004b8830	tbz	w8, #0x1f, 0x4b883c
00000000004b8834	ldr	x0, [x19]
00000000004b8838	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004b883c	mov	x0, x21
00000000004b8840	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `NameToStruct::GetUserFailureMessageForName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN12NameToStruct28GetUserFailureMessageForNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：35 行

```asm
000000000008ec74	sub	sp, sp, #0x40
000000000008ec78	stp	x20, x19, [sp, #0x20]
000000000008ec7c	stp	x29, x30, [sp, #0x30]
000000000008ec80	add	x29, sp, #0x30
000000000008ec84	mov	x1, x0
000000000008ec88	mov	x19, x8
000000000008ec8c	adrp	x0, 1416 ; 0x616000
000000000008ec90	add	x0, x0, #0x9a2 ; literal pool for: "A structure cannot be generated from the name:"
000000000008ec94	add	x8, sp, #0x8
000000000008ec98	bl	0x575914 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
000000000008ec9c	adrp	x1, 1416 ; 0x616000
000000000008eca0	add	x1, x1, #0x9d1 ; literal pool for: "."
000000000008eca4	add	x0, sp, #0x8
000000000008eca8	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000008ecac	ldr	q0, [x0]
000000000008ecb0	str	q0, [x19]
000000000008ecb4	ldr	x8, [x0, #0x10]
000000000008ecb8	str	x8, [x19, #0x10]
000000000008ecbc	stp	xzr, xzr, [x0, #0x8]
000000000008ecc0	str	xzr, [x0]
000000000008ecc4	ldrsb	w8, [sp, #0x1f]
000000000008ecc8	tbz	w8, #0x1f, 0x8ecd4
000000000008eccc	ldr	x0, [sp, #0x8]
000000000008ecd0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008ecd4	ldp	x29, x30, [sp, #0x30]
000000000008ecd8	ldp	x20, x19, [sp, #0x20]
000000000008ecdc	add	sp, sp, #0x40
000000000008ece0	ret
000000000008ece4	mov	x19, x0
000000000008ece8	ldrsb	w8, [sp, #0x1f]
000000000008ecec	tbz	w8, #0x1f, 0x8ecf8
000000000008ecf0	ldr	x0, [sp, #0x8]
000000000008ecf4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008ecf8	mov	x0, x19
000000000008ecfc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `NameToStruct::~NameToStruct()`

- **符号原名**：`__ZN12NameToStructD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
00000000004b8848	stp	x20, x19, [sp, #-0x20]!
00000000004b884c	stp	x29, x30, [sp, #0x10]
00000000004b8850	add	x29, sp, #0x10
00000000004b8854	mov	x19, x0
00000000004b8858	adrp	x8, 1298 ; 0x9ca000
00000000004b885c	add	x8, x8, #0x170
00000000004b8860	str	x8, [x0]
00000000004b8864	ldr	x0, [x0, #0x28]
00000000004b8868	cbz	x0, 0x4b8874
00000000004b886c	bl	__ZN10nomManagerD2Ev
00000000004b8870	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004b8874	adrp	x8, 1291 ; 0x9c3000
00000000004b8878	add	x8, x8, #0xbc0
00000000004b887c	add	x8, x8, #0x10
00000000004b8880	str	x8, [x19]
00000000004b8884	ldrsb	w8, [x19, #0x1f]
00000000004b8888	tbz	w8, #0x1f, 0x4b8894
00000000004b888c	ldr	x0, [x19, #0x8]
00000000004b8890	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004b8894	mov	x0, x19
00000000004b8898	ldp	x29, x30, [sp, #0x10]
00000000004b889c	ldp	x20, x19, [sp], #0x20
00000000004b88a0	ret
```

### `NameToStruct::NameToMolecule(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, csFeatureThrottle&, bool, bool, bool, bool*)`

- **符号原名**：`__ZN12NameToStruct14NameToMoleculeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERS6_S9_R17csFeatureThrottlebbbPb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000004b88cc	stp	x29, x30, [sp, #-0x10]!
00000000004b88d0	mov	x29, sp
00000000004b88d4	ldr	x0, [x0, #0x28]
00000000004b88d8	ldr	x8, [x0, #0x250]
00000000004b88dc	cbz	x8, 0x4b88f0
00000000004b88e0	ldr	x8, [x29, #0x10]
00000000004b88e4	str	x8, [x29, #0x10]
00000000004b88e8	ldp	x29, x30, [sp], #0x10
00000000004b88ec	b	__ZN10nomManager14NameToMoleculeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERS6_S9_R17csFeatureThrottlebbbPb
00000000004b88f0	adrp	x1, 1138 ; 0x92a000
00000000004b88f4	add	x1, x1, #0xc95 ; literal pool for: "Lexicon must be loaded"
00000000004b88f8	mov	x0, x3
00000000004b88fc	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000004b8900	mov	x0, #0x0
00000000004b8904	ldp	x29, x30, [sp], #0x10
00000000004b8908	ret
```

### `NameToStruct::NameToMoleculeCorrectingTypos(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, csFeatureThrottle&, bool, bool, int, std::__1::basic_ostream<char, std::__1::char_traits<char>>*, bool*)`

- **符号原名**：`__ZN12NameToStruct29NameToMoleculeCorrectingTyposERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERNS0_6vectorIS6_NS4_IS6_EEEERS6_R17csFeatureThrottlebbiPNS0_13basic_ostreamIcS3_EEPb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000004b890c	stp	x29, x30, [sp, #-0x10]!
00000000004b8910	mov	x29, sp
00000000004b8914	ldr	x0, [x0, #0x28]
00000000004b8918	ldr	x8, [x0, #0x250]
00000000004b891c	cbz	x8, 0x4b8930
00000000004b8920	ldp	x9, x8, [x29, #0x10]
00000000004b8924	stp	x9, x8, [x29, #0x10]
00000000004b8928	ldp	x29, x30, [sp], #0x10
00000000004b892c	b	__ZN10nomManager29NameToMoleculeCorrectingTyposERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERNS0_6vectorIS6_NS4_IS6_EEEERS6_R17csFeatureThrottlebbiPNS0_13basic_ostreamIcS3_EEPb
00000000004b8930	adrp	x1, 1138 ; 0x92a000
00000000004b8934	add	x1, x1, #0xc95 ; literal pool for: "Lexicon must be loaded"
00000000004b8938	mov	x0, x3
00000000004b893c	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000004b8940	mov	x0, #0x0
00000000004b8944	ldp	x29, x30, [sp], #0x10
00000000004b8948	ret
```

### `NameToStruct::~NameToStruct()`

- **符号原名**：`__ZN12NameToStructD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000004b88a8	stp	x29, x30, [sp, #-0x10]!
00000000004b88ac	mov	x29, sp
00000000004b88b0	bl	__ZN12NameToStructD2Ev
00000000004b88b4	ldp	x29, x30, [sp], #0x10
00000000004b88b8	b	0x889280 ; symbol stub for: __ZdlPv
```

