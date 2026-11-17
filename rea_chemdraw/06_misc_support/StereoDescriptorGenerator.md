# 类反汇编规范：`StereoDescriptorGenerator`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `StereoDescriptorGenerator::MakeService()` | 19 | Medium |
| `StereoDescriptorGenerator::GetAtomDescriptor(CDAtom const&) const` | 41 | Complex |
| `StereoDescriptorGenerator::GetBondDescriptor(CDBond const&) const` | 55 | Complex |
| `StereoDescriptorGenerator::AddBrackets(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 84 | Complex |
| `StereoDescriptorGenerator::~StereoDescriptorGenerator()` | 1 | Trivial/Inline |
| `StereoDescriptorGenerator::~StereoDescriptorGenerator()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `StereoDescriptorGenerator::AddBrackets(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK25StereoDescriptorGenerator11AddBracketsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：84 行

```asm
0000000000471474	sub	sp, sp, #0x60
0000000000471478	stp	x22, x21, [sp, #0x30]
000000000047147c	stp	x20, x19, [sp, #0x40]
0000000000471480	stp	x29, x30, [sp, #0x50]
0000000000471484	add	x29, sp, #0x50
0000000000471488	mov	x20, x1
000000000047148c	mov	x19, x8
0000000000471490	ldrb	w9, [x1, #0x17]
0000000000471494	sxtb	w8, w9
0000000000471498	ldr	x10, [x1, #0x8]
000000000047149c	cmp	w8, #0x0
00000000004714a0	csel	x9, x10, x9, lt
00000000004714a4	cbz	x9, 0x471558
00000000004714a8	bl	__ZN17LocatableServiceTI17PreferenceManagerE10GetServiceEv
00000000004714ac	mov	x21, x0
00000000004714b0	adrp	x1, 444 ; 0x62d000
00000000004714b4	add	x1, x1, #0xb17 ; literal pool for: "includeStereoParens"
00000000004714b8	add	x0, sp, #0x18
00000000004714bc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004714c0	stp	xzr, xzr, [sp]
00000000004714c4	str	xzr, [sp, #0x10]
00000000004714c8	add	x1, sp, #0x18
00000000004714cc	mov	x2, sp
00000000004714d0	mov	x0, x21
00000000004714d4	bl	__ZN17PreferenceManager11ReadBooleanERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000004714d8	mov	x21, x0
00000000004714dc	ldrsb	w8, [sp, #0x17]
00000000004714e0	tbz	w8, #0x1f, 0x4714ec
00000000004714e4	ldr	x0, [sp]
00000000004714e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004714ec	ldrsb	w8, [sp, #0x2f]
00000000004714f0	tbnz	w8, #0x1f, 0x471548
00000000004714f4	tbz	w21, #0x0, 0x471554
00000000004714f8	adrp	x0, 420 ; 0x615000
00000000004714fc	add	x0, x0, #0x82 ; literal pool for: "("
0000000000471500	add	x8, sp, #0x18
0000000000471504	mov	x1, x20
0000000000471508	bl	0x575914 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
000000000047150c	adrp	x1, 420 ; 0x615000
0000000000471510	add	x1, x1, #0x84 ; literal pool for: ")"
0000000000471514	add	x0, sp, #0x18
0000000000471518	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000047151c	ldr	q0, [x0]
0000000000471520	ldr	x8, [x0, #0x10]
0000000000471524	str	x8, [x19, #0x10]
0000000000471528	str	q0, [x19]
000000000047152c	stp	xzr, xzr, [x0, #0x8]
0000000000471530	str	xzr, [x0]
0000000000471534	ldrsb	w8, [sp, #0x2f]
0000000000471538	tbz	w8, #0x1f, 0x47157c
000000000047153c	ldr	x0, [sp, #0x18]
0000000000471540	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000471544	b	0x47157c
0000000000471548	ldr	x0, [sp, #0x18]
000000000047154c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000471550	tbnz	w21, #0x0, 0x4714f8
0000000000471554	ldrb	w8, [x20, #0x17]
0000000000471558	tbnz	w8, #0x7, 0x471570
000000000047155c	ldr	q0, [x20]
0000000000471560	str	q0, [x19]
0000000000471564	ldr	x8, [x20, #0x10]
0000000000471568	str	x8, [x19, #0x10]
000000000047156c	b	0x47157c
0000000000471570	ldp	x1, x2, [x20]
0000000000471574	mov	x0, x19
0000000000471578	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000047157c	ldp	x29, x30, [sp, #0x50]
0000000000471580	ldp	x20, x19, [sp, #0x40]
0000000000471584	ldp	x22, x21, [sp, #0x30]
0000000000471588	add	sp, sp, #0x60
000000000047158c	ret
0000000000471590	mov	x19, x0
0000000000471594	b	0x4715ac
0000000000471598	mov	x19, x0
000000000047159c	ldrsb	w8, [sp, #0x17]
00000000004715a0	tbz	w8, #0x1f, 0x4715ac
00000000004715a4	ldr	x0, [sp]
00000000004715a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004715ac	ldrsb	w8, [sp, #0x2f]
00000000004715b0	tbz	w8, #0x1f, 0x4715bc
00000000004715b4	ldr	x0, [sp, #0x18]
00000000004715b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004715bc	mov	x0, x19
00000000004715c0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `StereoDescriptorGenerator::GetBondDescriptor(CDBond const&) const`

- **符号原名**：`__ZNK25StereoDescriptorGenerator17GetBondDescriptorERK6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：55 行

```asm
0000000000471398	sub	sp, sp, #0x50
000000000047139c	stp	x22, x21, [sp, #0x20]
00000000004713a0	stp	x20, x19, [sp, #0x30]
00000000004713a4	stp	x29, x30, [sp, #0x40]
00000000004713a8	add	x29, sp, #0x40
00000000004713ac	mov	x21, x1
00000000004713b0	mov	x19, x0
00000000004713b4	mov	x20, x8
00000000004713b8	stp	xzr, xzr, [sp, #0x8]
00000000004713bc	str	xzr, [sp, #0x18]
00000000004713c0	ldr	w8, [x1, #0x120]
00000000004713c4	cmp	w8, #0x2
00000000004713c8	b.eq	0x4713e0
00000000004713cc	cmp	w8, #0x3
00000000004713d0	b.ne	0x4713f0
00000000004713d4	adrp	x1, 435 ; 0x624000
00000000004713d8	add	x1, x1, #0xf55 ; literal pool for: "Z"
00000000004713dc	b	0x4713e8
00000000004713e0	adrp	x1, 435 ; 0x624000
00000000004713e4	add	x1, x1, #0xf53 ; literal pool for: "E"
00000000004713e8	add	x0, sp, #0x8
00000000004713ec	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000004713f0	mov	x0, x21
00000000004713f4	bl	__ZNK6CDBond19IsCrossedDoubleBondEv
00000000004713f8	cbz	w0, 0x47141c
00000000004713fc	ldrsb	w8, [sp, #0x1f]
0000000000471400	tbnz	w8, #0x1f, 0x471410
0000000000471404	strb	wzr, [sp, #0x8]
0000000000471408	strb	wzr, [sp, #0x1f]
000000000047140c	b	0x47141c
0000000000471410	ldr	x8, [sp, #0x8]
0000000000471414	strb	wzr, [x8]
0000000000471418	str	xzr, [sp, #0x10]
000000000047141c	ldr	x8, [x19]
0000000000471420	ldr	x9, [x8, #0x20]
0000000000471424	add	x1, sp, #0x8
0000000000471428	mov	x8, x20
000000000047142c	mov	x0, x19
0000000000471430	blr	x9
0000000000471434	ldrsb	w8, [sp, #0x1f]
0000000000471438	tbz	w8, #0x1f, 0x471444
000000000047143c	ldr	x0, [sp, #0x8]
0000000000471440	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000471444	ldp	x29, x30, [sp, #0x40]
0000000000471448	ldp	x20, x19, [sp, #0x30]
000000000047144c	ldp	x22, x21, [sp, #0x20]
0000000000471450	add	sp, sp, #0x50
0000000000471454	ret
0000000000471458	mov	x19, x0
000000000047145c	ldrsb	w8, [sp, #0x1f]
0000000000471460	tbz	w8, #0x1f, 0x47146c
0000000000471464	ldr	x0, [sp, #0x8]
0000000000471468	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000047146c	mov	x0, x19
0000000000471470	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `StereoDescriptorGenerator::GetAtomDescriptor(CDAtom const&) const`

- **符号原名**：`__ZNK25StereoDescriptorGenerator17GetAtomDescriptorERK6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：41 行

```asm
00000000004712f4	sub	sp, sp, #0x40
00000000004712f8	stp	x20, x19, [sp, #0x20]
00000000004712fc	stp	x29, x30, [sp, #0x30]
0000000000471300	add	x29, sp, #0x30
0000000000471304	mov	x19, x0
0000000000471308	mov	x20, x8
000000000047130c	stp	xzr, xzr, [sp, #0x8]
0000000000471310	str	xzr, [sp, #0x18]
0000000000471314	ldr	w8, [x1, #0x118]
0000000000471318	sub	w8, w8, #0x2
000000000047131c	cmp	w8, #0xa
0000000000471320	b.hs	0x471344
0000000000471324	mov	w9, #0x36f
0000000000471328	lsr	w9, w9, w8
000000000047132c	tbz	w9, #0x0, 0x471344
0000000000471330	adrp	x9, 568 ; 0x6a9000
0000000000471334	add	x9, x9, #0x250
0000000000471338	ldr	x1, [x9, w8, sxtw #3]
000000000047133c	add	x0, sp, #0x8
0000000000471340	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000471344	ldr	x8, [x19]
0000000000471348	ldr	x9, [x8, #0x20]
000000000047134c	add	x1, sp, #0x8
0000000000471350	mov	x8, x20
0000000000471354	mov	x0, x19
0000000000471358	blr	x9
000000000047135c	ldrsb	w8, [sp, #0x1f]
0000000000471360	tbz	w8, #0x1f, 0x47136c
0000000000471364	ldr	x0, [sp, #0x8]
0000000000471368	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000047136c	ldp	x29, x30, [sp, #0x30]
0000000000471370	ldp	x20, x19, [sp, #0x20]
0000000000471374	add	sp, sp, #0x40
0000000000471378	ret
000000000047137c	mov	x19, x0
0000000000471380	ldrsb	w8, [sp, #0x1f]
0000000000471384	tbz	w8, #0x1f, 0x471390
0000000000471388	ldr	x0, [sp, #0x8]
000000000047138c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000471390	mov	x0, x19
0000000000471394	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `StereoDescriptorGenerator::MakeService()`

- **符号原名**：`__ZN25StereoDescriptorGenerator11MakeServiceEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
00000000004712a8	stp	x20, x19, [sp, #-0x20]!
00000000004712ac	stp	x29, x30, [sp, #0x10]
00000000004712b0	add	x29, sp, #0x10
00000000004712b4	mov	x19, x8
00000000004712b8	mov	w0, #0x20
00000000004712bc	bl	0x5759bc ; symbol stub for: __Znwm
00000000004712c0	str	xzr, [x0, #0x10]
00000000004712c4	adrp	x8, 568 ; 0x6a9000
00000000004712c8	add	x8, x8, #0x200
00000000004712cc	add	x8, x8, #0x10
00000000004712d0	adrp	x9, 568 ; 0x6a9000
00000000004712d4	add	x9, x9, #0x1c8
00000000004712d8	stp	x8, xzr, [x0]
00000000004712dc	str	x0, [x19, #0x8]
00000000004712e0	str	x9, [x0, #0x18]!
00000000004712e4	str	x0, [x19]
00000000004712e8	ldp	x29, x30, [sp, #0x10]
00000000004712ec	ldp	x20, x19, [sp], #0x20
00000000004712f0	ret
```

