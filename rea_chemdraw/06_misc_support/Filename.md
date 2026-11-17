# 类反汇编规范：`Filename`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：12

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `Filename::~Filename()` | 1 | Trivial/Inline |
| `Filename::~Filename()` | 1 | Trivial/Inline |
| `Filename::Clear()` | 7 | Medium |
| `Filename::Dir() const` | 52 | Complex |
| `Filename::NameX() const` | 53 | Complex |
| `Filename::operator=(Filename const&)` | 34 | Complex |
| `Filename::operator=(char const*)` | 10 | Medium |
| `Filename::operator==(Filename const&) const` | 3 | Trivial/Inline |
| `Filename::LowestFolder() const` | 31 | Medium |
| `Filename::ParseIntoSubdirectories(std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>&) const` | 78 | Complex |
| `Filename::DefaultMissingPartsToAnother(Filename const&)` | 163 | Complex |
| `Filename::Exists() const` | 23 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `Filename::DefaultMissingPartsToAnother(Filename const&)`

- **符号原名**：`__ZN8Filename28DefaultMissingPartsToAnotherERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：163 行

```asm
000000000038f6dc	sub	sp, sp, #0x60
000000000038f6e0	stp	x22, x21, [sp, #0x30]
000000000038f6e4	stp	x20, x19, [sp, #0x40]
000000000038f6e8	stp	x29, x30, [sp, #0x50]
000000000038f6ec	add	x29, sp, #0x50
000000000038f6f0	mov	x20, x1
000000000038f6f4	mov	x19, x0
000000000038f6f8	add	x8, sp, #0x18
000000000038f6fc	bl	__ZNK8Filename3DirEv
000000000038f700	ldrb	w9, [sp, #0x2f]
000000000038f704	sxtb	w8, w9
000000000038f708	ldr	x10, [sp, #0x20]
000000000038f70c	cmp	w8, #0x0
000000000038f710	csel	x9, x10, x9, lt
000000000038f714	cbz	x9, 0x38f728
000000000038f718	mov	w21, #0x0
000000000038f71c	tbnz	w8, #0x7, 0x38f764
000000000038f720	cbnz	w21, 0x38f770
000000000038f724	b	0x38f7a8
000000000038f728	mov	x8, sp
000000000038f72c	mov	x0, x20
000000000038f730	bl	__ZNK8Filename3DirEv
000000000038f734	ldrsb	w8, [sp, #0x17]
000000000038f738	ldr	x9, [sp, #0x8]
000000000038f73c	and	x10, x8, #0xff
000000000038f740	cmp	w8, #0x0
000000000038f744	csel	x9, x9, x10, lt
000000000038f748	cmp	x9, #0x0
000000000038f74c	cset	w21, ne
000000000038f750	tbz	w8, #0x1f, 0x38f75c
000000000038f754	ldr	x0, [sp]
000000000038f758	bl	0x889280 ; symbol stub for: __ZdlPv
000000000038f75c	ldrb	w8, [sp, #0x2f]
000000000038f760	tbz	w8, #0x7, 0x38f720
000000000038f764	ldr	x0, [sp, #0x18]
000000000038f768	bl	0x889280 ; symbol stub for: __ZdlPv
000000000038f76c	cbz	w21, 0x38f7a8
000000000038f770	add	x21, sp, #0x18
000000000038f774	add	x8, sp, #0x18
000000000038f778	mov	x0, x20
000000000038f77c	bl	__ZNK8Filename3DirEv
000000000038f780	ldrsb	w8, [sp, #0x2f]
000000000038f784	ldr	x9, [sp, #0x18]
000000000038f788	cmp	w8, #0x0
000000000038f78c	csel	x1, x9, x21, lt
000000000038f790	add	x0, x19, #0x8
000000000038f794	bl	__ZN7DosPath3DirEPKc
000000000038f798	ldrsb	w8, [sp, #0x2f]
000000000038f79c	tbz	w8, #0x1f, 0x38f7a8
000000000038f7a0	ldr	x0, [sp, #0x18]
000000000038f7a4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000038f7a8	add	x1, x19, #0xc09
000000000038f7ac	add	x0, sp, #0x18
000000000038f7b0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000038f7b4	ldrb	w9, [sp, #0x2f]
000000000038f7b8	sxtb	w8, w9
000000000038f7bc	ldr	x10, [sp, #0x20]
000000000038f7c0	cmp	w8, #0x0
000000000038f7c4	csel	x9, x10, x9, lt
000000000038f7c8	cbz	x9, 0x38f7dc
000000000038f7cc	mov	w21, #0x0
000000000038f7d0	tbnz	w8, #0x7, 0x38f818
000000000038f7d4	cbnz	w21, 0x38f824
000000000038f7d8	b	0x38f860
000000000038f7dc	add	x1, x20, #0xc09
000000000038f7e0	mov	x0, sp
000000000038f7e4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000038f7e8	ldrsb	w8, [sp, #0x17]
000000000038f7ec	ldr	x9, [sp, #0x8]
000000000038f7f0	and	x10, x8, #0xff
000000000038f7f4	cmp	w8, #0x0
000000000038f7f8	csel	x9, x9, x10, lt
000000000038f7fc	cmp	x9, #0x0
000000000038f800	cset	w21, ne
000000000038f804	tbz	w8, #0x1f, 0x38f810
000000000038f808	ldr	x0, [sp]
000000000038f80c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000038f810	ldrb	w8, [sp, #0x2f]
000000000038f814	tbz	w8, #0x7, 0x38f7d4
000000000038f818	ldr	x0, [sp, #0x18]
000000000038f81c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000038f820	cbz	w21, 0x38f860
000000000038f824	add	x1, x20, #0xc09
000000000038f828	add	x21, sp, #0x18
000000000038f82c	add	x0, sp, #0x18
000000000038f830	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000038f834	ldrsb	w8, [sp, #0x2f]
000000000038f838	ldr	x9, [sp, #0x18]
000000000038f83c	cmp	w8, #0x0
000000000038f840	csel	x2, x9, x21, lt
000000000038f844	add	x0, x19, #0x8
000000000038f848	mov	w1, #0x3
000000000038f84c	bl	__ZN7DosPath3SetENS_4PartEPKc
000000000038f850	ldrsb	w8, [sp, #0x2f]
000000000038f854	tbz	w8, #0x1f, 0x38f860
000000000038f858	ldr	x0, [sp, #0x18]
000000000038f85c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000038f860	mov	w8, #0x1009
000000000038f864	add	x1, x19, x8
000000000038f868	add	x0, sp, #0x18
000000000038f86c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000038f870	ldrb	w9, [sp, #0x2f]
000000000038f874	sxtb	w8, w9
000000000038f878	ldr	x10, [sp, #0x20]
000000000038f87c	cmp	w8, #0x0
000000000038f880	csel	x9, x10, x9, lt
000000000038f884	cbz	x9, 0x38f898
000000000038f888	mov	w21, #0x0
000000000038f88c	tbnz	w8, #0x7, 0x38f8d8
000000000038f890	cbnz	w21, 0x38f8e4
000000000038f894	b	0x38f924
000000000038f898	mov	w8, #0x1009
000000000038f89c	add	x1, x20, x8
000000000038f8a0	mov	x0, sp
000000000038f8a4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000038f8a8	ldrsb	w8, [sp, #0x17]
000000000038f8ac	ldr	x9, [sp, #0x8]
000000000038f8b0	and	x10, x8, #0xff
000000000038f8b4	cmp	w8, #0x0
000000000038f8b8	csel	x9, x9, x10, lt
000000000038f8bc	cmp	x9, #0x0
000000000038f8c0	cset	w21, ne
000000000038f8c4	tbz	w8, #0x1f, 0x38f8d0
000000000038f8c8	ldr	x0, [sp]
000000000038f8cc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000038f8d0	ldrb	w8, [sp, #0x2f]
000000000038f8d4	tbz	w8, #0x7, 0x38f890
000000000038f8d8	ldr	x0, [sp, #0x18]
000000000038f8dc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000038f8e0	cbz	w21, 0x38f924
000000000038f8e4	mov	w8, #0x1009
000000000038f8e8	add	x1, x20, x8
000000000038f8ec	add	x20, sp, #0x18
000000000038f8f0	add	x0, sp, #0x18
000000000038f8f4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000038f8f8	ldrsb	w8, [sp, #0x2f]
000000000038f8fc	ldr	x9, [sp, #0x18]
000000000038f900	cmp	w8, #0x0
000000000038f904	csel	x2, x9, x20, lt
000000000038f908	add	x0, x19, #0x8
000000000038f90c	mov	w1, #0x4
000000000038f910	bl	__ZN7DosPath3SetENS_4PartEPKc
000000000038f914	ldrsb	w8, [sp, #0x2f]
000000000038f918	tbz	w8, #0x1f, 0x38f924
000000000038f91c	ldr	x0, [sp, #0x18]
000000000038f920	bl	0x889280 ; symbol stub for: __ZdlPv
000000000038f924	ldp	x29, x30, [sp, #0x50]
000000000038f928	ldp	x20, x19, [sp, #0x40]
000000000038f92c	ldp	x22, x21, [sp, #0x30]
000000000038f930	add	sp, sp, #0x60
000000000038f934	ret
000000000038f938	b	0x38f94c
000000000038f93c	b	0x38f94c
000000000038f940	b	0x38f94c
000000000038f944	b	0x38f94c
000000000038f948	b	0x38f94c
000000000038f94c	mov	x19, x0
000000000038f950	ldrsb	w8, [sp, #0x2f]
000000000038f954	tbz	w8, #0x1f, 0x38f960
000000000038f958	ldr	x0, [sp, #0x18]
000000000038f95c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000038f960	mov	x0, x19
000000000038f964	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Filename::ParseIntoSubdirectories(std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>&) const`

- **符号原名**：`__ZNK8Filename23ParseIntoSubdirectoriesERNSt3__16vectorINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS5_IS7_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：78 行

```asm
000000000038f5a4	sub	sp, sp, #0x140
000000000038f5a8	stp	x28, x27, [sp, #0x110]
000000000038f5ac	stp	x20, x19, [sp, #0x120]
000000000038f5b0	stp	x29, x30, [sp, #0x130]
000000000038f5b4	add	x29, sp, #0x130
000000000038f5b8	mov	x19, x1
000000000038f5bc	sub	x8, x29, #0x38
000000000038f5c0	bl	__ZNK8Filename3DirEv
000000000038f5c4	adrp	x2, 1432 ; 0x927000
000000000038f5c8	add	x2, x2, #0xad6 ; literal pool for: "/\\:"
000000000038f5cc	add	x0, sp, #0x20
000000000038f5d0	sub	x1, x29, #0x38
000000000038f5d4	mov	w3, #0x0
000000000038f5d8	bl	__ZN2cs11csTokenizerC1ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPKcj
000000000038f5dc	mov	x0, x19
000000000038f5e0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE7__clearB8ue170006Ev
000000000038f5e4	stp	xzr, xzr, [sp, #0x8]
000000000038f5e8	str	xzr, [sp, #0x18]
000000000038f5ec	add	x0, sp, #0x20
000000000038f5f0	add	x1, sp, #0x8
000000000038f5f4	mov	x2, #0x0
000000000038f5f8	mov	x3, #0x0
000000000038f5fc	bl	__ZN2cs11csTokenizer4NextERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPcS9_
000000000038f600	cbz	w0, 0x38f654
000000000038f604	ldp	x20, x8, [x19, #0x8]
000000000038f608	cmp	x20, x8
000000000038f60c	b.eq	0x38f62c
000000000038f610	ldrsb	w8, [sp, #0x1f]
000000000038f614	tbnz	w8, #0x1f, 0x38f63c
000000000038f618	ldur	q0, [sp, #0x8]
000000000038f61c	ldr	x8, [sp, #0x18]
000000000038f620	str	x8, [x20, #0x10]
000000000038f624	str	q0, [x20]
000000000038f628	b	0x38f648
000000000038f62c	add	x1, sp, #0x8
000000000038f630	mov	x0, x19
000000000038f634	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_
000000000038f638	b	0x38f5ec
000000000038f63c	ldp	x1, x2, [sp, #0x8]
000000000038f640	mov	x0, x20
000000000038f644	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000038f648	add	x8, x20, #0x18
000000000038f64c	str	x8, [x19, #0x8]
000000000038f650	b	0x38f5ec
000000000038f654	ldrsb	w8, [sp, #0x1f]
000000000038f658	tbz	w8, #0x1f, 0x38f664
000000000038f65c	ldr	x0, [sp, #0x8]
000000000038f660	bl	0x889280 ; symbol stub for: __ZdlPv
000000000038f664	add	x0, sp, #0x20
000000000038f668	bl	__ZN2cs11csTokenizerD2Ev
000000000038f66c	ldursb	w8, [x29, #-0x21]
000000000038f670	tbz	w8, #0x1f, 0x38f67c
000000000038f674	ldur	x0, [x29, #-0x38]
000000000038f678	bl	0x889280 ; symbol stub for: __ZdlPv
000000000038f67c	ldp	x29, x30, [sp, #0x130]
000000000038f680	ldp	x20, x19, [sp, #0x120]
000000000038f684	ldp	x28, x27, [sp, #0x110]
000000000038f688	add	sp, sp, #0x140
000000000038f68c	ret
000000000038f690	mov	x20, x0
000000000038f694	b	0x38f6c4
000000000038f698	mov	x8, x20
000000000038f69c	mov	x20, x0
000000000038f6a0	str	x8, [x19, #0x8]
000000000038f6a4	b	0x38f6ac
000000000038f6a8	mov	x20, x0
000000000038f6ac	ldrsb	w8, [sp, #0x1f]
000000000038f6b0	tbz	w8, #0x1f, 0x38f6bc
000000000038f6b4	ldr	x0, [sp, #0x8]
000000000038f6b8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000038f6bc	add	x0, sp, #0x20
000000000038f6c0	bl	__ZN2cs11csTokenizerD2Ev
000000000038f6c4	ldursb	w8, [x29, #-0x21]
000000000038f6c8	tbz	w8, #0x1f, 0x38f6d4
000000000038f6cc	ldur	x0, [x29, #-0x38]
000000000038f6d0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000038f6d4	mov	x0, x20
000000000038f6d8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Filename::NameX() const`

- **符号原名**：`__ZNK8Filename5NameXEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：53 行

```asm
00000000002f37e0	sub	sp, sp, #0x50
00000000002f37e4	stp	x20, x19, [sp, #0x30]
00000000002f37e8	stp	x29, x30, [sp, #0x40]
00000000002f37ec	add	x29, sp, #0x40
00000000002f37f0	mov	x20, x0
00000000002f37f4	mov	x19, x8
00000000002f37f8	add	x1, x0, #0xc09
00000000002f37fc	add	x0, sp, #0x18
00000000002f3800	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002f3804	mov	w8, #0x1009
00000000002f3808	add	x1, x20, x8
00000000002f380c	mov	x20, sp
00000000002f3810	mov	x0, sp
00000000002f3814	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002f3818	ldrb	w8, [sp, #0x17]
00000000002f381c	sxtb	w9, w8
00000000002f3820	ldp	x10, x11, [sp]
00000000002f3824	cmp	w9, #0x0
00000000002f3828	csel	x1, x10, x20, lt
00000000002f382c	csel	x2, x11, x8, lt
00000000002f3830	add	x0, sp, #0x18
00000000002f3834	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000002f3838	ldr	q0, [x0]
00000000002f383c	str	q0, [x19]
00000000002f3840	ldr	x8, [x0, #0x10]
00000000002f3844	str	x8, [x19, #0x10]
00000000002f3848	stp	xzr, xzr, [x0, #0x8]
00000000002f384c	str	xzr, [x0]
00000000002f3850	ldrsb	w8, [sp, #0x17]
00000000002f3854	tbz	w8, #0x1f, 0x2f3860
00000000002f3858	ldr	x0, [sp]
00000000002f385c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f3860	ldrsb	w8, [sp, #0x2f]
00000000002f3864	tbz	w8, #0x1f, 0x2f3870
00000000002f3868	ldr	x0, [sp, #0x18]
00000000002f386c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f3870	ldp	x29, x30, [sp, #0x40]
00000000002f3874	ldp	x20, x19, [sp, #0x30]
00000000002f3878	add	sp, sp, #0x50
00000000002f387c	ret
00000000002f3880	mov	x19, x0
00000000002f3884	ldrsb	w8, [sp, #0x17]
00000000002f3888	tbz	w8, #0x1f, 0x2f389c
00000000002f388c	ldr	x0, [sp]
00000000002f3890	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f3894	b	0x2f389c
00000000002f3898	mov	x19, x0
00000000002f389c	ldrsb	w8, [sp, #0x2f]
00000000002f38a0	tbz	w8, #0x1f, 0x2f38ac
00000000002f38a4	ldr	x0, [sp, #0x18]
00000000002f38a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f38ac	mov	x0, x19
00000000002f38b0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Filename::Dir() const`

- **符号原名**：`__ZNK8Filename3DirEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：52 行

```asm
00000000002f3710	sub	sp, sp, #0x50
00000000002f3714	stp	x20, x19, [sp, #0x30]
00000000002f3718	stp	x29, x30, [sp, #0x40]
00000000002f371c	add	x29, sp, #0x40
00000000002f3720	mov	x20, x0
00000000002f3724	mov	x19, x8
00000000002f3728	add	x1, x0, #0x409
00000000002f372c	add	x0, sp, #0x18
00000000002f3730	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002f3734	add	x1, x20, #0x809
00000000002f3738	mov	x20, sp
00000000002f373c	mov	x0, sp
00000000002f3740	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002f3744	ldrb	w8, [sp, #0x17]
00000000002f3748	sxtb	w9, w8
00000000002f374c	ldp	x10, x11, [sp]
00000000002f3750	cmp	w9, #0x0
00000000002f3754	csel	x1, x10, x20, lt
00000000002f3758	csel	x2, x11, x8, lt
00000000002f375c	add	x0, sp, #0x18
00000000002f3760	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000002f3764	ldr	q0, [x0]
00000000002f3768	str	q0, [x19]
00000000002f376c	ldr	x8, [x0, #0x10]
00000000002f3770	str	x8, [x19, #0x10]
00000000002f3774	stp	xzr, xzr, [x0, #0x8]
00000000002f3778	str	xzr, [x0]
00000000002f377c	ldrsb	w8, [sp, #0x17]
00000000002f3780	tbz	w8, #0x1f, 0x2f378c
00000000002f3784	ldr	x0, [sp]
00000000002f3788	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f378c	ldrsb	w8, [sp, #0x2f]
00000000002f3790	tbz	w8, #0x1f, 0x2f379c
00000000002f3794	ldr	x0, [sp, #0x18]
00000000002f3798	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f379c	ldp	x29, x30, [sp, #0x40]
00000000002f37a0	ldp	x20, x19, [sp, #0x30]
00000000002f37a4	add	sp, sp, #0x50
00000000002f37a8	ret
00000000002f37ac	mov	x19, x0
00000000002f37b0	ldrsb	w8, [sp, #0x17]
00000000002f37b4	tbz	w8, #0x1f, 0x2f37c8
00000000002f37b8	ldr	x0, [sp]
00000000002f37bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f37c0	b	0x2f37c8
00000000002f37c4	mov	x19, x0
00000000002f37c8	ldrsb	w8, [sp, #0x2f]
00000000002f37cc	tbz	w8, #0x1f, 0x2f37d8
00000000002f37d0	ldr	x0, [sp, #0x18]
00000000002f37d4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f37d8	mov	x0, x19
00000000002f37dc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Filename::operator=(Filename const&)`

- **符号原名**：`__ZN8FilenameaSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：34 行

```asm
000000000038f46c	sub	sp, sp, #0x50
000000000038f470	stp	x22, x21, [sp, #0x20]
000000000038f474	stp	x20, x19, [sp, #0x30]
000000000038f478	stp	x29, x30, [sp, #0x40]
000000000038f47c	add	x29, sp, #0x40
000000000038f480	mov	x19, x0
000000000038f484	add	x20, x0, #0x8
000000000038f488	add	x1, x1, #0x9
000000000038f48c	add	x21, sp, #0x8
000000000038f490	add	x0, sp, #0x8
000000000038f494	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000038f498	ldrsb	w8, [sp, #0x1f]
000000000038f49c	ldr	x9, [sp, #0x8]
000000000038f4a0	cmp	w8, #0x0
000000000038f4a4	csel	x1, x9, x21, lt
000000000038f4a8	mov	x0, x20
000000000038f4ac	bl	__ZN7DosPath4PathEPKc
000000000038f4b0	ldrsb	w8, [sp, #0x1f]
000000000038f4b4	tbz	w8, #0x1f, 0x38f4c0
000000000038f4b8	ldr	x0, [sp, #0x8]
000000000038f4bc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000038f4c0	mov	x0, x19
000000000038f4c4	ldp	x29, x30, [sp, #0x40]
000000000038f4c8	ldp	x20, x19, [sp, #0x30]
000000000038f4cc	ldp	x22, x21, [sp, #0x20]
000000000038f4d0	add	sp, sp, #0x50
000000000038f4d4	ret
000000000038f4d8	mov	x19, x0
000000000038f4dc	ldrsb	w8, [sp, #0x1f]
000000000038f4e0	tbz	w8, #0x1f, 0x38f4ec
000000000038f4e4	ldr	x0, [sp, #0x8]
000000000038f4e8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000038f4ec	mov	x0, x19
000000000038f4f0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Filename::LowestFolder() const`

- **符号原名**：`__ZNK8Filename12LowestFolderEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
000000000038f528	stp	x20, x19, [sp, #-0x20]!
000000000038f52c	stp	x29, x30, [sp, #0x10]
000000000038f530	add	x29, sp, #0x10
000000000038f534	mov	x19, x8
000000000038f538	ldrb	w8, [x0, #0x809]
000000000038f53c	cbz	w8, 0x38f58c
000000000038f540	mov	x20, x0
000000000038f544	add	x0, x0, #0x809
000000000038f548	bl	0x889ba4 ; symbol stub for: _strlen
000000000038f54c	mov	x8, #0x0
000000000038f550	sxtw	x9, w0
000000000038f554	add	x10, x20, w0, sxtw
000000000038f558	add	x11, x10, x8
000000000038f55c	ldrb	w11, [x11, #0x807]
000000000038f560	sub	x8, x8, #0x1
000000000038f564	cmp	w11, #0x5c
000000000038f568	b.ne	0x38f558
000000000038f56c	mvn	x2, x8
000000000038f570	add	x9, x20, x9
000000000038f574	add	x8, x9, x8
000000000038f578	add	x1, x8, #0x809
000000000038f57c	mov	x0, x19
000000000038f580	ldp	x29, x30, [sp, #0x10]
000000000038f584	ldp	x20, x19, [sp], #0x20
000000000038f588	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006EPKcm
000000000038f58c	adrp	x1, 1414 ; 0x915000
000000000038f590	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000038f594	mov	x0, x19
000000000038f598	ldp	x29, x30, [sp, #0x10]
000000000038f59c	ldp	x20, x19, [sp], #0x20
000000000038f5a0	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
```

### `Filename::Exists() const`

- **符号原名**：`__ZNK8Filename6ExistsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
0000000000390830	sub	sp, sp, #0x40
0000000000390834	stp	x20, x19, [sp, #0x20]
0000000000390838	stp	x29, x30, [sp, #0x30]
000000000039083c	add	x29, sp, #0x30
0000000000390840	add	x1, x0, #0x9
0000000000390844	add	x19, sp, #0x8
0000000000390848	add	x0, sp, #0x8
000000000039084c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000390850	ldrsb	w8, [sp, #0x1f]
0000000000390854	ldr	x9, [sp, #0x8]
0000000000390858	cmp	w8, #0x0
000000000039085c	csel	x0, x9, x19, lt
0000000000390860	bl	__Z10FileExistsPKc
0000000000390864	mov	x19, x0
0000000000390868	ldrsb	w8, [sp, #0x1f]
000000000039086c	tbz	w8, #0x1f, 0x390878
0000000000390870	ldr	x0, [sp, #0x8]
0000000000390874	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000390878	mov	x0, x19
000000000039087c	ldp	x29, x30, [sp, #0x30]
0000000000390880	ldp	x20, x19, [sp, #0x20]
0000000000390884	add	sp, sp, #0x40
0000000000390888	ret
```

### `Filename::operator=(char const*)`

- **符号原名**：`__ZN8FilenameaSEPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
000000000038f4f4	stp	x20, x19, [sp, #-0x20]!
000000000038f4f8	stp	x29, x30, [sp, #0x10]
000000000038f4fc	add	x29, sp, #0x10
000000000038f500	mov	x19, x0
000000000038f504	add	x0, x0, #0x8
000000000038f508	bl	__ZN7DosPath4PathEPKc
000000000038f50c	mov	x0, x19
000000000038f510	ldp	x29, x30, [sp, #0x10]
000000000038f514	ldp	x20, x19, [sp], #0x20
000000000038f518	ret
```

### `Filename::Clear()`

- **符号原名**：`__ZN8Filename5ClearEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
000000000002d2f0	mov	w8, #0x1009
000000000002d2f4	strb	wzr, [x0, x8]
000000000002d2f8	strb	wzr, [x0, #0xc09]
000000000002d2fc	strb	wzr, [x0, #0x809]
000000000002d300	strb	wzr, [x0, #0x409]
000000000002d304	strb	wzr, [x0, #0x9]
000000000002d308	ret
```

