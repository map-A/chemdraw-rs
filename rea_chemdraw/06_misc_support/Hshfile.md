# 类反汇编规范：`Hshfile`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：22

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `Hshfile::CalcOptimumSize(long)` | 10 | Medium |
| `Hshfile::Hshfile()` | 27 | Medium |
| `Hshfile::Hshfile()` | 1 | Trivial/Inline |
| `Hshfile::~Hshfile()` | 12 | Medium |
| `Hshfile::~Hshfile()` | 12 | Medium |
| `Hshfile::~Hshfile()` | 13 | Medium |
| `Hshfile::OpenHash(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ScreenParameters const&, bool, bool)` | 70 | Complex |
| `Hshfile::CreateKeyfile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned short)` | 16 | Medium |
| `Hshfile::SetInitialSize(int)` | 62 | Complex |
| `Hshfile::FindAllCands(ccMoleculeOrReaction const&, HitList&) const` | 22 | Medium |
| `Hshfile::CalcHash(ccMoleculeOrReaction const&, ccScreen const*) const` | 82 | Complex |
| `Hshfile::Begin(unsigned int) const` | 3 | Trivial/Inline |
| `Hshfile::GetNext() const` | 28 | Medium |
| `Hshfile::Fold(unsigned char const*, int, int)` | 38 | Complex |
| `Hshfile::Put(unsigned int, ccMoleculeOrReaction const&, ccScreen const*)` | 53 | Complex |
| `Hshfile::NeedsExpansion(int) const` | 2 | Trivial/Inline |
| `Hshfile::GatherStats()` | 35 | Complex |
| `Hshfile::DumpStatistics() const` | 66 | Complex |
| `Hshfile::GetFileType_mdbf() const` | 2 | Trivial/Inline |
| `Hshfile::InsertOrExciseRecords(int, int, bool, ccErr**)` | 2 | Trivial/Inline |
| `Hshfile::GetExt_mdbf() const` | 3 | Trivial/Inline |
| `Hshfile::IsDirectAccessFile() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `Hshfile::CalcHash(ccMoleculeOrReaction const&, ccScreen const*) const`

- **符号原名**：`__ZNK7Hshfile8CalcHashERK20ccMoleculeOrReactionPK8ccScreen`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：82 行

```asm
00000000006d98a0	sub	sp, sp, #0xe0
00000000006d98a4	stp	x24, x23, [sp, #0xa0]
00000000006d98a8	stp	x22, x21, [sp, #0xb0]
00000000006d98ac	stp	x20, x19, [sp, #0xc0]
00000000006d98b0	stp	x29, x30, [sp, #0xd0]
00000000006d98b4	add	x29, sp, #0xd0
00000000006d98b8	mov	x23, x2
00000000006d98bc	mov	x21, x1
00000000006d98c0	mov	x19, x0
00000000006d98c4	add	x0, sp, #0x48
00000000006d98c8	mov	w1, #-0x1
00000000006d98cc	bl	__ZN5ccSetC1Ei
00000000006d98d0	add	x22, x19, #0xa8
00000000006d98d4	mov	x0, x22
00000000006d98d8	bl	__ZNK16ScreenParameters20GetTotalWidthInBytesEv
00000000006d98dc	mov	x20, x0
00000000006d98e0	cbz	x23, 0x6d98f4
00000000006d98e4	mov	x0, x23
00000000006d98e8	bl	__ZNK8ccScreen9GetBitsetEv
00000000006d98ec	ldr	x21, [x0, #0x38]
00000000006d98f0	b	0x6d9978
00000000006d98f4	ldr	x8, [x21]
00000000006d98f8	ldr	x8, [x8, #0x60]
00000000006d98fc	mov	x0, x21
00000000006d9900	mov	w1, #0x2
00000000006d9904	mov	w2, #0x10
00000000006d9908	blr	x8
00000000006d990c	cbz	w0, 0x6d99b0
00000000006d9910	add	x0, sp, #0x28
00000000006d9914	mov	w1, #0x0
00000000006d9918	bl	__ZN15ccSearchOptionsC2Eb
00000000006d991c	add	x0, sp, #0x28
00000000006d9920	mov	w1, #0x1
00000000006d9924	bl	__ZN15ccSearchOptions12IdentityModeEb
00000000006d9928	ldr	w8, [sp, #0x28]
00000000006d992c	orr	w8, w8, #0x4
00000000006d9930	str	w8, [sp, #0x28]
00000000006d9934	add	x0, sp, #0x8
00000000006d9938	add	x4, sp, #0x28
00000000006d993c	mov	x1, x21
00000000006d9940	mov	w2, #0x0
00000000006d9944	mov	x3, x22
00000000006d9948	mov	w5, #0x0
00000000006d994c	mov	x6, #0x0
00000000006d9950	mov	x7, #0x0
00000000006d9954	bl	__ZN8ccScreenC1ERK20ccMoleculeOrReactionNS_9QueryFlagERK16ScreenParametersRK15ccSearchOptionsNS_11ScreenFlagsEP10ScreenStatP9csTimeout
00000000006d9958	add	x0, sp, #0x8
00000000006d995c	bl	__ZNK8ccScreen9GetBitsetEv
00000000006d9960	mov	x1, x0
00000000006d9964	add	x0, sp, #0x48
00000000006d9968	bl	__ZN5ccSetaSERKS_
00000000006d996c	ldr	x21, [sp, #0x80]
00000000006d9970	add	x0, sp, #0x8
00000000006d9974	bl	__ZN8ccScreenD1Ev
00000000006d9978	lsl	w1, w20, #3
00000000006d997c	ldr	w2, [x19, #0x88]
00000000006d9980	mov	x0, x21
00000000006d9984	bl	__ZN7Hshfile4FoldEPKhii
00000000006d9988	mov	x19, x0
00000000006d998c	add	x0, sp, #0x48
00000000006d9990	bl	__ZN5ccSetD1Ev
00000000006d9994	mov	x0, x19
00000000006d9998	ldp	x29, x30, [sp, #0xd0]
00000000006d999c	ldp	x20, x19, [sp, #0xc0]
00000000006d99a0	ldp	x22, x21, [sp, #0xb0]
00000000006d99a4	ldp	x24, x23, [sp, #0xa0]
00000000006d99a8	add	sp, sp, #0xe0
00000000006d99ac	ret
00000000006d99b0	mov	w19, #0x0
00000000006d99b4	b	0x6d998c
00000000006d99b8	b	0x6d99d4
00000000006d99bc	mov	x19, x0
00000000006d99c0	add	x0, sp, #0x8
00000000006d99c4	bl	__ZN8ccScreenD1Ev
00000000006d99c8	b	0x6d99d8
00000000006d99cc	b	0x6d99d4
00000000006d99d0	b	0x6d99d4
00000000006d99d4	mov	x19, x0
00000000006d99d8	add	x0, sp, #0x48
00000000006d99dc	bl	__ZN5ccSetD1Ev
00000000006d99e0	mov	x0, x19
00000000006d99e4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Hshfile::OpenHash(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ScreenParameters const&, bool, bool)`

- **符号原名**：`__ZN7Hshfile8OpenHashERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK16ScreenParametersbb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：70 行

```asm
00000000006d95f8	sub	sp, sp, #0x60
00000000006d95fc	stp	x20, x19, [sp, #0x40]
00000000006d9600	stp	x29, x30, [sp, #0x50]
00000000006d9604	add	x29, sp, #0x50
00000000006d9608	mov	x19, x2
00000000006d960c	mov	x20, x0
00000000006d9610	ldrh	w2, [x2, #0x4]
00000000006d9614	bl	__ZN9MolDBFile9Open_mdbfERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEtbb
00000000006d9618	str	wzr, [x20, #0x88]
00000000006d961c	sub	x1, x29, #0x12
00000000006d9620	mov	x0, x20
00000000006d9624	mov	w2, #0x2
00000000006d9628	mov	w3, #0x20
00000000006d962c	mov	x4, #0x0
00000000006d9630	bl	__ZNK9MolDBFile7mstReadEPvxPP5ccErrPx
00000000006d9634	ldursh	w8, [x29, #-0x12]
00000000006d9638	str	w8, [x20, #0x88]
00000000006d963c	sub	w8, w8, #0x5
00000000006d9640	cmp	w8, #0x17
00000000006d9644	b.lo	0x6d96c0
00000000006d9648	ldrsb	w8, [x20, #0x47]
00000000006d964c	tbnz	w8, #0x1f, 0x6d9668
00000000006d9650	add	x8, x20, #0x30
00000000006d9654	ldr	q0, [x8]
00000000006d9658	str	q0, [sp]
00000000006d965c	ldr	x8, [x8, #0x10]
00000000006d9660	str	x8, [sp, #0x10]
00000000006d9664	b	0x6d9674
00000000006d9668	ldp	x1, x2, [x20, #0x30]
00000000006d966c	mov	x0, sp
00000000006d9670	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000006d9674	ldrsb	w8, [sp, #0x17]
00000000006d9678	ldr	x9, [sp]
00000000006d967c	cmp	w8, #0x0
00000000006d9680	mov	x8, sp
00000000006d9684	csel	x1, x9, x8, lt
00000000006d9688	add	x0, sp, #0x20
00000000006d968c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006d9690	add	x1, sp, #0x20
00000000006d9694	mov	w0, #0xb86
00000000006d9698	mov	w2, #0x0
00000000006d969c	bl	__Z15MstLibExceptioniRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEi
00000000006d96a0	ldrsb	w8, [sp, #0x37]
00000000006d96a4	tbz	w8, #0x1f, 0x6d96b0
00000000006d96a8	ldr	x0, [sp, #0x20]
00000000006d96ac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d96b0	ldrsb	w8, [sp, #0x17]
00000000006d96b4	tbz	w8, #0x1f, 0x6d96c0
00000000006d96b8	ldr	x0, [sp]
00000000006d96bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d96c0	add	x0, x20, #0xa8
00000000006d96c4	mov	x1, x19
00000000006d96c8	bl	__ZN16ScreenParametersaSERKS_
00000000006d96cc	ldp	x29, x30, [sp, #0x50]
00000000006d96d0	ldp	x20, x19, [sp, #0x40]
00000000006d96d4	add	sp, sp, #0x60
00000000006d96d8	ret
00000000006d96dc	mov	x19, x0
00000000006d96e0	ldrsb	w8, [sp, #0x37]
00000000006d96e4	tbz	w8, #0x1f, 0x6d96f8
00000000006d96e8	ldr	x0, [sp, #0x20]
00000000006d96ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d96f0	b	0x6d96f8
00000000006d96f4	mov	x19, x0
00000000006d96f8	ldrsb	w8, [sp, #0x17]
00000000006d96fc	tbz	w8, #0x1f, 0x6d9708
00000000006d9700	ldr	x0, [sp]
00000000006d9704	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d9708	mov	x0, x19
00000000006d970c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Hshfile::DumpStatistics() const`

- **符号原名**：`__ZNK7Hshfile14DumpStatisticsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：66 行

```asm
00000000006d9ce0	sub	sp, sp, #0x30
00000000006d9ce4	stp	x20, x19, [sp, #0x10]
00000000006d9ce8	stp	x29, x30, [sp, #0x20]
00000000006d9cec	add	x29, sp, #0x20
00000000006d9cf0	mov	x19, x0
00000000006d9cf4	adrp	x0, 796 ; 0x9f5000
00000000006d9cf8	add	x0, x0, #0x968
00000000006d9cfc	adrp	x1, 612 ; 0x93d000
00000000006d9d00	add	x1, x1, #0x1ef ; literal pool for: "Hash file statistics: "
00000000006d9d04	bl	__ZN8ccOutputlsEPKc
00000000006d9d08	adrp	x1, 612 ; 0x93d000
00000000006d9d0c	add	x1, x1, #0x206 ; literal pool for: "NBits = "
00000000006d9d10	bl	__ZN8ccOutputlsEPKc
00000000006d9d14	ldr	w1, [x19, #0x88]
00000000006d9d18	bl	__ZN8ccOutputlsEi
00000000006d9d1c	adrp	x1, 612 ; 0x93d000
00000000006d9d20	add	x1, x1, #0x20f ; literal pool for: ", NSlots = "
00000000006d9d24	bl	__ZN8ccOutputlsEPKc
00000000006d9d28	ldr	w8, [x19, #0x88]
00000000006d9d2c	mov	w9, #0x1
00000000006d9d30	lsl	w8, w9, w8
00000000006d9d34	sxtw	x1, w8
00000000006d9d38	bl	__ZN8ccOutputlsEl
00000000006d9d3c	adrp	x1, 612 ; 0x93d000
00000000006d9d40	add	x1, x1, #0x21b ; literal pool for: ", NEmpties = "
00000000006d9d44	bl	__ZN8ccOutputlsEPKc
00000000006d9d48	ldr	x1, [x19, #0x98]
00000000006d9d4c	bl	__ZN8ccOutputlsEl
00000000006d9d50	adrp	x1, 612 ; 0x93d000
00000000006d9d54	add	x1, x1, #0x229 ; literal pool for: ", NSingles = "
00000000006d9d58	bl	__ZN8ccOutputlsEPKc
00000000006d9d5c	ldr	x1, [x19, #0xa0]
00000000006d9d60	bl	__ZN8ccOutputlsEl
00000000006d9d64	ldr	w8, [x0, #0x74]
00000000006d9d68	cbnz	w8, 0x6d9dc4
00000000006d9d6c	mov	x19, x0
00000000006d9d70	ldr	x8, [x19, #0x78]!
00000000006d9d74	ldur	x8, [x8, #-0x18]
00000000006d9d78	add	x0, x19, x8
00000000006d9d7c	add	x8, sp, #0x8
00000000006d9d80	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000006d9d84	adrp	x1, 715 ; 0x9a4000
00000000006d9d88	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000006d9d8c	add	x0, sp, #0x8
00000000006d9d90	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000006d9d94	ldr	x8, [x0]
00000000006d9d98	ldr	x8, [x8, #0x38]
00000000006d9d9c	mov	w1, #0xa
00000000006d9da0	blr	x8
00000000006d9da4	mov	x20, x0
00000000006d9da8	add	x0, sp, #0x8
00000000006d9dac	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000006d9db0	mov	x0, x19
00000000006d9db4	mov	x1, x20
00000000006d9db8	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000006d9dbc	mov	x0, x19
00000000006d9dc0	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000006d9dc4	ldp	x29, x30, [sp, #0x20]
00000000006d9dc8	ldp	x20, x19, [sp, #0x10]
00000000006d9dcc	add	sp, sp, #0x30
00000000006d9dd0	ret
00000000006d9dd4	mov	x19, x0
00000000006d9dd8	add	x0, sp, #0x8
00000000006d9ddc	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000006d9de0	mov	x0, x19
00000000006d9de4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Hshfile::SetInitialSize(int)`

- **符号原名**：`__ZN7Hshfile14SetInitialSizeEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：62 行

```asm
00000000006d9750	sub	sp, sp, #0x50
00000000006d9754	stp	x22, x21, [sp, #0x20]
00000000006d9758	stp	x20, x19, [sp, #0x30]
00000000006d975c	stp	x29, x30, [sp, #0x40]
00000000006d9760	add	x29, sp, #0x40
00000000006d9764	adrp	x8, 715 ; 0x9a4000
00000000006d9768	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000006d976c	ldr	x8, [x8]
00000000006d9770	str	x8, [sp, #0x18]
00000000006d9774	ldr	w8, [x0, #0x88]
00000000006d9778	cmp	w8, w1
00000000006d977c	b.eq	0x6d9818
00000000006d9780	mov	x20, x1
00000000006d9784	mov	x19, x0
00000000006d9788	str	w1, [x0, #0x88]
00000000006d978c	mov	w8, #0x1
00000000006d9790	lsl	w8, w8, w1
00000000006d9794	sxtw	x21, w8
00000000006d9798	str	xzr, [sp, #0x10]
00000000006d979c	mov	x1, #0x0
00000000006d97a0	bl	__ZNK9MolDBFile4SeekEx
00000000006d97a4	cmp	w20, #0x1f
00000000006d97a8	b.eq	0x6d97d0
00000000006d97ac	cmp	x21, #0x1
00000000006d97b0	csinc	x20, x21, xzr, gt
00000000006d97b4	add	x1, sp, #0x10
00000000006d97b8	mov	x0, x19
00000000006d97bc	mov	w2, #0x8
00000000006d97c0	mov	w3, #0x1
00000000006d97c4	bl	__ZN9MolDBFile8mstWriteEPKvxb
00000000006d97c8	subs	x20, x20, #0x1
00000000006d97cc	b.ne	0x6d97b4
00000000006d97d0	add	x20, x19, #0x8
00000000006d97d4	mov	x0, x20
00000000006d97d8	bl	__ZNK6ccFile11GetPositionEv
00000000006d97dc	mov	x1, x0
00000000006d97e0	mov	x0, x20
00000000006d97e4	mov	w2, #0x10
00000000006d97e8	bl	__ZN6ccFile8TruncateExPP5ccErr
00000000006d97ec	mov	x0, x19
00000000006d97f0	mov	x1, #0x0
00000000006d97f4	bl	__ZNK9MolDBFile4SeekEx
00000000006d97f8	ldr	w8, [x19, #0x88]
00000000006d97fc	strh	w8, [sp, #0xe]
00000000006d9800	add	x1, sp, #0xe
00000000006d9804	mov	x0, x19
00000000006d9808	mov	w2, #0x2
00000000006d980c	mov	w3, #0x1
00000000006d9810	bl	__ZN9MolDBFile8mstWriteEPKvxb
00000000006d9814	stp	x21, xzr, [x19, #0x98]
00000000006d9818	ldr	x8, [sp, #0x18]
00000000006d981c	adrp	x9, 715 ; 0x9a4000
00000000006d9820	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000006d9824	ldr	x9, [x9]
00000000006d9828	cmp	x9, x8
00000000006d982c	b.ne	0x6d9844
00000000006d9830	ldp	x29, x30, [sp, #0x40]
00000000006d9834	ldp	x20, x19, [sp, #0x30]
00000000006d9838	ldp	x22, x21, [sp, #0x20]
00000000006d983c	add	sp, sp, #0x50
00000000006d9840	ret
00000000006d9844	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
```

### `Hshfile::Put(unsigned int, ccMoleculeOrReaction const&, ccScreen const*)`

- **符号原名**：`__ZN7Hshfile3PutEjRK20ccMoleculeOrReactionPK8ccScreen`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：53 行

```asm
00000000006d9afc	sub	sp, sp, #0x40
00000000006d9b00	stp	x20, x19, [sp, #0x20]
00000000006d9b04	stp	x29, x30, [sp, #0x30]
00000000006d9b08	add	x29, sp, #0x30
00000000006d9b0c	mov	x19, x0
00000000006d9b10	stur	w1, [x29, #-0x14]
00000000006d9b14	mov	x1, x2
00000000006d9b18	mov	x2, x3
00000000006d9b1c	bl	__ZNK7Hshfile8CalcHashERK20ccMoleculeOrReactionPK8ccScreen
00000000006d9b20	mov	x20, x0
00000000006d9b24	cbz	w0, 0x6d9bbc
00000000006d9b28	str	wzr, [sp, #0xc]
00000000006d9b2c	lsl	w8, w20, #3
00000000006d9b30	str	x8, [x19, #0x90]
00000000006d9b34	mov	x0, x19
00000000006d9b38	bl	__ZNK7Hshfile7GetNextEv
00000000006d9b3c	cbz	w0, 0x6d9b88
00000000006d9b40	mov	x0, x19
00000000006d9b44	bl	__ZNK9MolDBFile7mstSizeEv
00000000006d9b48	str	x0, [sp, #0x10]
00000000006d9b4c	mov	x0, x19
00000000006d9b50	bl	__ZNK7Hshfile7GetNextEv
00000000006d9b54	cbnz	w0, 0x6d9b4c
00000000006d9b58	mov	x0, x19
00000000006d9b5c	mov	x1, #-0x4
00000000006d9b60	bl	__ZNK9MolDBFile7SeekRelEx
00000000006d9b64	add	x1, sp, #0x10
00000000006d9b68	mov	x0, x19
00000000006d9b6c	mov	w2, #0x4
00000000006d9b70	mov	w3, #0x1
00000000006d9b74	bl	__ZN9MolDBFile8mstWriteEPKvxb
00000000006d9b78	ldr	x1, [sp, #0x10]
00000000006d9b7c	mov	x0, x19
00000000006d9b80	bl	__ZNK9MolDBFile4SeekEx
00000000006d9b84	b	0x6d9b94
00000000006d9b88	mov	x0, x19
00000000006d9b8c	mov	x1, #-0x8
00000000006d9b90	bl	__ZNK9MolDBFile7SeekRelEx
00000000006d9b94	sub	x1, x29, #0x14
00000000006d9b98	mov	x0, x19
00000000006d9b9c	mov	w2, #0x4
00000000006d9ba0	mov	w3, #0x1
00000000006d9ba4	bl	__ZN9MolDBFile8mstWriteEPKvxb
00000000006d9ba8	add	x1, sp, #0xc
00000000006d9bac	mov	x0, x19
00000000006d9bb0	mov	w2, #0x4
00000000006d9bb4	mov	w3, #0x1
00000000006d9bb8	bl	__ZN9MolDBFile8mstWriteEPKvxb
00000000006d9bbc	mov	x0, x20
00000000006d9bc0	ldp	x29, x30, [sp, #0x30]
00000000006d9bc4	ldp	x20, x19, [sp, #0x20]
00000000006d9bc8	add	sp, sp, #0x40
00000000006d9bcc	ret
```

### `Hshfile::Fold(unsigned char const*, int, int)`

- **符号原名**：`__ZN7Hshfile4FoldEPKhii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：38 行

```asm
00000000006d9a64	stp	x24, x23, [sp, #-0x40]!
00000000006d9a68	stp	x22, x21, [sp, #0x10]
00000000006d9a6c	stp	x20, x19, [sp, #0x20]
00000000006d9a70	stp	x29, x30, [sp, #0x30]
00000000006d9a74	add	x29, sp, #0x30
00000000006d9a78	mov	x20, x1
00000000006d9a7c	mov	x19, x0
00000000006d9a80	cmp	w2, w1
00000000006d9a84	b.le	0x6d9a94
00000000006d9a88	mov	w21, #0x0
00000000006d9a8c	mov	w23, #0x0
00000000006d9a90	b	0x6d9ac4
00000000006d9a94	mov	x22, x2
00000000006d9a98	mov	w21, #0x0
00000000006d9a9c	mov	w23, #0x0
00000000006d9aa0	mov	x0, x19
00000000006d9aa4	mov	x1, x21
00000000006d9aa8	mov	x2, x22
00000000006d9aac	bl	__ZL7GetBitsPKhii
00000000006d9ab0	eor	w23, w0, w23
00000000006d9ab4	add	w21, w21, w22
00000000006d9ab8	add	w8, w22, w21
00000000006d9abc	cmp	w8, w20
00000000006d9ac0	b.le	0x6d9aa0
00000000006d9ac4	sub	w2, w20, w21
00000000006d9ac8	cmp	w2, #0x1
00000000006d9acc	b.lt	0x6d9ae0
00000000006d9ad0	mov	x0, x19
00000000006d9ad4	mov	x1, x21
00000000006d9ad8	bl	__ZL7GetBitsPKhii
00000000006d9adc	eor	w23, w0, w23
00000000006d9ae0	cmp	w23, #0x0
00000000006d9ae4	csinc	w0, w23, wzr, ne
00000000006d9ae8	ldp	x29, x30, [sp, #0x30]
00000000006d9aec	ldp	x20, x19, [sp, #0x20]
00000000006d9af0	ldp	x22, x21, [sp, #0x10]
00000000006d9af4	ldp	x24, x23, [sp], #0x40
00000000006d9af8	ret
```

### `Hshfile::GatherStats()`

- **符号原名**：`__ZN7Hshfile11GatherStatsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
00000000006d9c54	stp	x24, x23, [sp, #-0x40]!
00000000006d9c58	stp	x22, x21, [sp, #0x10]
00000000006d9c5c	stp	x20, x19, [sp, #0x20]
00000000006d9c60	stp	x29, x30, [sp, #0x30]
00000000006d9c64	add	x29, sp, #0x30
00000000006d9c68	mov	x20, x0
00000000006d9c6c	str	xzr, [x20, #0xa0]!
00000000006d9c70	mov	x21, x20
00000000006d9c74	str	xzr, [x21, #-0x8]!
00000000006d9c78	ldur	w22, [x20, #-0x18]
00000000006d9c7c	cbz	w22, 0x6d9ccc
00000000006d9c80	mov	x19, x0
00000000006d9c84	mov	w23, #0x2
00000000006d9c88	mov	w24, #0x8
00000000006d9c8c	and	x8, x24, #0xfffffff8
00000000006d9c90	str	x8, [x19, #0x90]
00000000006d9c94	mov	x0, x19
00000000006d9c98	bl	__ZNK7Hshfile7GetNextEv
00000000006d9c9c	mov	x8, x21
00000000006d9ca0	cbz	w0, 0x6d9cb0
00000000006d9ca4	ldr	x9, [x19, #0x90]
00000000006d9ca8	mov	x8, x20
00000000006d9cac	cbnz	x9, 0x6d9cbc
00000000006d9cb0	ldr	x9, [x8]
00000000006d9cb4	add	x9, x9, #0x1
00000000006d9cb8	str	x9, [x8]
00000000006d9cbc	lsr	w8, w23, w22
00000000006d9cc0	add	x24, x24, #0x8
00000000006d9cc4	add	w23, w23, #0x1
00000000006d9cc8	cbz	w8, 0x6d9c8c
00000000006d9ccc	ldp	x29, x30, [sp, #0x30]
00000000006d9cd0	ldp	x20, x19, [sp, #0x20]
00000000006d9cd4	ldp	x22, x21, [sp, #0x10]
00000000006d9cd8	ldp	x24, x23, [sp], #0x40
00000000006d9cdc	ret
```

### `Hshfile::GetNext() const`

- **符号原名**：`__ZNK7Hshfile7GetNextEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000006d99f4	sub	sp, sp, #0x30
00000000006d99f8	stp	x20, x19, [sp, #0x10]
00000000006d99fc	stp	x29, x30, [sp, #0x20]
00000000006d9a00	add	x29, sp, #0x20
00000000006d9a04	mov	x20, x0
00000000006d9a08	ldr	x1, [x20, #0x90]!
00000000006d9a0c	cbz	x1, 0x6d9a50
00000000006d9a10	mov	x19, x0
00000000006d9a14	bl	__ZNK9MolDBFile4SeekEx
00000000006d9a18	add	x1, sp, #0xc
00000000006d9a1c	mov	x0, x19
00000000006d9a20	mov	w2, #0x4
00000000006d9a24	mov	w3, #0x20
00000000006d9a28	mov	x4, #0x0
00000000006d9a2c	bl	__ZNK9MolDBFile7mstReadEPvxPP5ccErrPx
00000000006d9a30	mov	x0, x19
00000000006d9a34	mov	x1, x20
00000000006d9a38	mov	w2, #0x4
00000000006d9a3c	mov	w3, #0x20
00000000006d9a40	mov	x4, #0x0
00000000006d9a44	bl	__ZNK9MolDBFile7mstReadEPvxPP5ccErrPx
00000000006d9a48	ldr	w0, [sp, #0xc]
00000000006d9a4c	b	0x6d9a54
00000000006d9a50	mov	w0, #0x0
00000000006d9a54	ldp	x29, x30, [sp, #0x20]
00000000006d9a58	ldp	x20, x19, [sp, #0x10]
00000000006d9a5c	add	sp, sp, #0x30
00000000006d9a60	ret
```

### `Hshfile::Hshfile()`

- **符号原名**：`__ZN7HshfileC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
00000000006d94f4	stp	x20, x19, [sp, #-0x20]!
00000000006d94f8	stp	x29, x30, [sp, #0x10]
00000000006d94fc	add	x29, sp, #0x10
00000000006d9500	mov	x19, x0
00000000006d9504	bl	__ZN9MolDBFileC2Ev
00000000006d9508	adrp	x8, 765 ; 0x9d6000
00000000006d950c	add	x8, x8, #0x500
00000000006d9510	str	x8, [x0], #0xa8
00000000006d9514	mov	w20, #-0x1
00000000006d9518	mov	w1, #0x2
00000000006d951c	mov	w2, #0x0
00000000006d9520	mov	w3, #0x0
00000000006d9524	mov	w4, #-0x1
00000000006d9528	mov	w5, #0x0
00000000006d952c	bl	__ZN16ScreenParametersC1E11mstFileTypetiij
00000000006d9530	str	w20, [x19, #0x88]
00000000006d9534	stp	xzr, xzr, [x19, #0x98]
00000000006d9538	str	xzr, [x19, #0x90]
00000000006d953c	mov	x0, x19
00000000006d9540	ldp	x29, x30, [sp, #0x10]
00000000006d9544	ldp	x20, x19, [sp], #0x20
00000000006d9548	ret
00000000006d954c	mov	x20, x0
00000000006d9550	mov	x0, x19
00000000006d9554	bl	__ZN9MolDBFileD2Ev
00000000006d9558	mov	x0, x20
00000000006d955c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Hshfile::FindAllCands(ccMoleculeOrReaction const&, HitList&) const`

- **符号原名**：`__ZNK7Hshfile12FindAllCandsERK20ccMoleculeOrReactionR7HitList`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
00000000006d9848	stp	x20, x19, [sp, #-0x20]!
00000000006d984c	stp	x29, x30, [sp, #0x10]
00000000006d9850	add	x29, sp, #0x10
00000000006d9854	mov	x19, x2
00000000006d9858	mov	x20, x0
00000000006d985c	mov	x2, #0x0
00000000006d9860	bl	__ZNK7Hshfile8CalcHashERK20ccMoleculeOrReactionPK8ccScreen
00000000006d9864	lsl	w8, w0, #3
00000000006d9868	str	x8, [x20, #0x90]
00000000006d986c	mov	x0, x20
00000000006d9870	bl	__ZNK7Hshfile7GetNextEv
00000000006d9874	cbz	w0, 0x6d9894
00000000006d9878	mov	x1, x0
00000000006d987c	mov	x0, x19
00000000006d9880	bl	__ZN11csSetVector6AddHitEi
00000000006d9884	mov	x0, x20
00000000006d9888	bl	__ZNK7Hshfile7GetNextEv
00000000006d988c	mov	x1, x0
00000000006d9890	cbnz	w0, 0x6d987c
00000000006d9894	ldp	x29, x30, [sp, #0x10]
00000000006d9898	ldp	x20, x19, [sp], #0x20
00000000006d989c	ret
```

### `Hshfile::CreateKeyfile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned short)`

- **符号原名**：`__ZN7Hshfile13CreateKeyfileERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEt`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000006d9710	stp	x20, x19, [sp, #-0x20]!
00000000006d9714	stp	x29, x30, [sp, #0x10]
00000000006d9718	add	x29, sp, #0x10
00000000006d971c	mov	x19, x0
00000000006d9720	adrp	x8, 782 ; 0x9e7000
00000000006d9724	add	x8, x8, #0xe86
00000000006d9728	ldrh	w8, [x8]
00000000006d972c	cmp	w2, #0x0
00000000006d9730	csel	w8, w8, w2, eq
00000000006d9734	and	w2, w8, #0xffff
00000000006d9738	bl	__ZN9MolDBFile11Create_mdbfERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEt
00000000006d973c	mov	x0, x19
00000000006d9740	mov	w1, #0xf
00000000006d9744	ldp	x29, x30, [sp, #0x10]
00000000006d9748	ldp	x20, x19, [sp], #0x20
00000000006d974c	b	__ZN7Hshfile14SetInitialSizeEi
```

### `Hshfile::~Hshfile()`

- **符号原名**：`__ZN7HshfileD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
00000000006d95c4	stp	x20, x19, [sp, #-0x20]!
00000000006d95c8	stp	x29, x30, [sp, #0x10]
00000000006d95cc	add	x29, sp, #0x10
00000000006d95d0	mov	x19, x0
00000000006d95d4	adrp	x8, 765 ; 0x9d6000
00000000006d95d8	add	x8, x8, #0x500
00000000006d95dc	str	x8, [x0], #0xa8
00000000006d95e0	bl	__ZN16ScreenParametersD1Ev
00000000006d95e4	mov	x0, x19
00000000006d95e8	bl	__ZN9MolDBFileD2Ev
00000000006d95ec	ldp	x29, x30, [sp, #0x10]
00000000006d95f0	ldp	x20, x19, [sp], #0x20
00000000006d95f4	b	0x889280 ; symbol stub for: __ZdlPv
```

### `Hshfile::~Hshfile()`

- **符号原名**：`__ZN7HshfileD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
00000000006d9564	stp	x20, x19, [sp, #-0x20]!
00000000006d9568	stp	x29, x30, [sp, #0x10]
00000000006d956c	add	x29, sp, #0x10
00000000006d9570	mov	x19, x0
00000000006d9574	adrp	x8, 765 ; 0x9d6000
00000000006d9578	add	x8, x8, #0x500
00000000006d957c	str	x8, [x0], #0xa8
00000000006d9580	bl	__ZN16ScreenParametersD1Ev
00000000006d9584	mov	x0, x19
00000000006d9588	ldp	x29, x30, [sp, #0x10]
00000000006d958c	ldp	x20, x19, [sp], #0x20
00000000006d9590	b	__ZN9MolDBFileD2Ev
```

### `Hshfile::~Hshfile()`

- **符号原名**：`__ZN7HshfileD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
00000000006d9594	stp	x20, x19, [sp, #-0x20]!
00000000006d9598	stp	x29, x30, [sp, #0x10]
00000000006d959c	add	x29, sp, #0x10
00000000006d95a0	mov	x19, x0
00000000006d95a4	adrp	x8, 765 ; 0x9d6000
00000000006d95a8	add	x8, x8, #0x500
00000000006d95ac	str	x8, [x0], #0xa8
00000000006d95b0	bl	__ZN16ScreenParametersD1Ev
00000000006d95b4	mov	x0, x19
00000000006d95b8	ldp	x29, x30, [sp, #0x10]
00000000006d95bc	ldp	x20, x19, [sp], #0x20
00000000006d95c0	b	__ZN9MolDBFileD2Ev
```

### `Hshfile::CalcOptimumSize(long)`

- **符号原名**：`__ZN7Hshfile15CalcOptimumSizeEl`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
00000000006d94cc	mov	x8, x0
00000000006d94d0	mov	w0, #0x7
00000000006d94d4	mov	w9, #0x1
00000000006d94d8	add	w0, w0, #0x1
00000000006d94dc	cmp	w0, #0x15
00000000006d94e0	b.hi	0x6d94f0
00000000006d94e4	lsl	w10, w9, w0
00000000006d94e8	cmp	x10, x8
00000000006d94ec	b.le	0x6d94d8
00000000006d94f0	ret
```

