# 类反汇编规范：`mstRadicalThesaurus`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：10

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `mstRadicalThesaurus::mstRadicalThesaurus()` | 17 | Medium |
| `mstRadicalThesaurus::mstRadicalThesaurus()` | 17 | Medium |
| `mstRadicalThesaurus::~mstRadicalThesaurus()` | 16 | Medium |
| `mstRadicalThesaurus::~mstRadicalThesaurus()` | 1 | Trivial/Inline |
| `mstRadicalThesaurus::~mstRadicalThesaurus()` | 5 | Medium |
| `mstRadicalThesaurus::OpenDatabases(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 2 | Trivial/Inline |
| `mstRadicalThesaurus::CloseDatabases()` | 2 | Trivial/Inline |
| `mstRadicalThesaurus::LookUpName(ccMolecule const&, bool)` | 2 | Trivial/Inline |
| `mstRadicalThesaurus::Store(ccMolecule const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 2 | Trivial/Inline |
| `mstRadicalThesaurus::NumOpenDatabases() const` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `mstRadicalThesaurus::mstRadicalThesaurus()`

- **符号原名**：`__ZN19mstRadicalThesaurusC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
00000000000485d8	stp	x20, x19, [sp, #-0x20]!
00000000000485dc	stp	x29, x30, [sp, #0x10]
00000000000485e0	add	x29, sp, #0x10
00000000000485e4	mov	x19, x0
00000000000485e8	adrp	x8, 2397 ; 0x9a5000
00000000000485ec	add	x8, x8, #0xed0
00000000000485f0	str	x8, [x0]
00000000000485f4	mov	w0, #0x30
00000000000485f8	bl	0x889298 ; symbol stub for: __Znwm
00000000000485fc	movi.2d	v0, #0000000000000000
0000000000048600	stp	q0, q0, [x0]
0000000000048604	str	q0, [x0, #0x20]
0000000000048608	str	x0, [x19, #0x8]
000000000004860c	mov	x0, x19
0000000000048610	ldp	x29, x30, [sp, #0x10]
0000000000048614	ldp	x20, x19, [sp], #0x20
0000000000048618	ret
```

### `mstRadicalThesaurus::mstRadicalThesaurus()`

- **符号原名**：`__ZN19mstRadicalThesaurusC1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
000000000004862c	stp	x20, x19, [sp, #-0x20]!
0000000000048630	stp	x29, x30, [sp, #0x10]
0000000000048634	add	x29, sp, #0x10
0000000000048638	mov	x19, x0
000000000004863c	adrp	x8, 2397 ; 0x9a5000
0000000000048640	add	x8, x8, #0xed0
0000000000048644	str	x8, [x0]
0000000000048648	mov	w0, #0x30
000000000004864c	bl	0x889298 ; symbol stub for: __Znwm
0000000000048650	movi.2d	v0, #0000000000000000
0000000000048654	stp	q0, q0, [x0]
0000000000048658	str	q0, [x0, #0x20]
000000000004865c	str	x0, [x19, #0x8]
0000000000048660	mov	x0, x19
0000000000048664	ldp	x29, x30, [sp, #0x10]
0000000000048668	ldp	x20, x19, [sp], #0x20
000000000004866c	ret
```

### `mstRadicalThesaurus::~mstRadicalThesaurus()`

- **符号原名**：`__ZN19mstRadicalThesaurusD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
0000000000048670	stp	x20, x19, [sp, #-0x20]!
0000000000048674	stp	x29, x30, [sp, #0x10]
0000000000048678	add	x29, sp, #0x10
000000000004867c	mov	x19, x0
0000000000048680	adrp	x8, 2397 ; 0x9a5000
0000000000048684	add	x8, x8, #0xed0
0000000000048688	str	x8, [x0]
000000000004868c	ldr	x0, [x0, #0x8]
0000000000048690	cbz	x0, 0x4869c
0000000000048694	bl	__ZN16RadicalThesaurusD2Ev
0000000000048698	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004869c	str	xzr, [x19, #0x8]
00000000000486a0	mov	x0, x19
00000000000486a4	ldp	x29, x30, [sp, #0x10]
00000000000486a8	ldp	x20, x19, [sp], #0x20
00000000000486ac	ret
```

### `mstRadicalThesaurus::~mstRadicalThesaurus()`

- **符号原名**：`__ZN19mstRadicalThesaurusD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000000486b8	stp	x29, x30, [sp, #-0x10]!
00000000000486bc	mov	x29, sp
00000000000486c0	bl	__ZN19mstRadicalThesaurusD2Ev
00000000000486c4	ldp	x29, x30, [sp], #0x10
00000000000486c8	b	0x889280 ; symbol stub for: __ZdlPv
```

### `mstRadicalThesaurus::NumOpenDatabases() const`

- **符号原名**：`__ZNK19mstRadicalThesaurus16NumOpenDatabasesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000049178	ldr	x8, [x0, #0x8]
000000000004917c	ldp	x8, x9, [x8, #0x18]
0000000000049180	sub	x8, x9, x8
0000000000049184	lsr	x0, x8, #3
0000000000049188	ret
```

