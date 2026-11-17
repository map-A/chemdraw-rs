# 类反汇编规范：`ccPeriodicTable`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：12

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccPeriodicTable::ccPeriodicTable()` | 1 | Trivial/Inline |
| `ccPeriodicTable::~ccPeriodicTable()` | 1 | Trivial/Inline |
| `ccPeriodicTable::ccPeriodicTable()` | 378 | Complex |
| `ccPeriodicTable::DefineSymbol(int, int, char const*, char const*)` | 24 | Medium |
| `ccPeriodicTable::GetSymbol(int) const` | 18 | Medium |
| `ccPeriodicTable::GetMass(int) const` | 20 | Medium |
| `ccPeriodicTable::GetDescription(int) const` | 18 | Medium |
| `ccPeriodicTable::ElementExists(int) const` | 37 | Complex |
| `ccPeriodicTable::GetAtomicNo(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 29 | Medium |
| `ccPeriodicTable::GetIntendedValence(int, int) const` | 24 | Medium |
| `ccPeriodicTable::IsMetal(int)` | 22 | Medium |
| `ccPeriodicTable::~ccPeriodicTable()` | 21 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccPeriodicTable::ccPeriodicTable()`

- **符号原名**：`__ZN15ccPeriodicTableC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：378 行

```asm
0000000000337438	sub	sp, sp, #0x40
000000000033743c	stp	x22, x21, [sp, #0x10]
0000000000337440	stp	x20, x19, [sp, #0x20]
0000000000337444	stp	x29, x30, [sp, #0x30]
0000000000337448	add	x29, sp, #0x30
000000000033744c	mov	x19, x0
0000000000337450	add	x20, x0, #0x18
0000000000337454	movi.2d	v0, #0000000000000000
0000000000337458	mov	x21, x0
000000000033745c	str	q0, [x21, #0x30]!
0000000000337460	str	xzr, [x0, #0x40]
0000000000337464	stp	q0, q0, [x0, #0x10]
0000000000337468	str	q0, [x0]
000000000033746c	adrp	x0, 1715 ; 0x9ea000
0000000000337470	add	x0, x0, #0x470
0000000000337474	str	x0, [sp, #0x8]
0000000000337478	bl	0x889838 ; symbol stub for: _pthread_mutex_lock
000000000033747c	mov	w8, #-0x17
0000000000337480	str	w8, [sp, #0x4]
0000000000337484	add	x2, sp, #0x4
0000000000337488	mov	x0, x21
000000000033748c	mov	w1, #0x1a
0000000000337490	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEmRKi
0000000000337494	mov	x0, x19
0000000000337498	mov	w1, #0x1a
000000000033749c	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE6resizeEm
00000000003374a0	mov	x0, x20
00000000003374a4	mov	w1, #0x1a
00000000003374a8	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE6resizeEm
00000000003374ac	ldr	x8, [x19, #0x30]
00000000003374b0	mov	w9, #0x1
00000000003374b4	str	w9, [x8]
00000000003374b8	ldr	x0, [x19]
00000000003374bc	adrp	x1, 1508 ; 0x91b000
00000000003374c0	add	x1, x1, #0xc03 ; literal pool for: "A"
00000000003374c4	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000003374c8	ldr	x0, [x20]
00000000003374cc	adrp	x1, 1518 ; 0x925000
00000000003374d0	add	x1, x1, #0x48a ; literal pool for: "Any non-H"
00000000003374d4	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000003374d8	ldr	x8, [x19, #0x30]
00000000003374dc	mov	w9, #0x1
00000000003374e0	str	w9, [x8, #0x4]
00000000003374e4	ldr	x8, [x19]
00000000003374e8	add	x0, x8, #0x18
00000000003374ec	adrp	x1, 1507 ; 0x91a000
00000000003374f0	add	x1, x1, #0x6d9 ; literal pool for: "L"
00000000003374f4	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000003374f8	ldr	x8, [x20]
00000000003374fc	add	x0, x8, #0x18
0000000000337500	adrp	x1, 1507 ; 0x91a000
0000000000337504	add	x1, x1, #0x607 ; literal pool for: "List"
0000000000337508	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000033750c	ldr	x8, [x19, #0x30]
0000000000337510	mov	w9, #0x1
0000000000337514	str	w9, [x8, #0x8]
0000000000337518	ldr	x8, [x19]
000000000033751c	add	x0, x8, #0x30
0000000000337520	adrp	x1, 1506 ; 0x919000
0000000000337524	add	x1, x1, #0x911 ; literal pool for: "X"
0000000000337528	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000033752c	ldr	x8, [x20]
0000000000337530	add	x0, x8, #0x30
0000000000337534	adrp	x1, 1510 ; 0x91d000
0000000000337538	add	x1, x1, #0xcde ; literal pool for: "Halogen"
000000000033753c	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000337540	ldr	x8, [x19, #0x30]
0000000000337544	mov	w9, #0x1
0000000000337548	str	w9, [x8, #0xc]
000000000033754c	ldr	x8, [x19]
0000000000337550	add	x0, x8, #0x48
0000000000337554	adrp	x1, 1518 ; 0x925000
0000000000337558	add	x1, x1, #0x494 ; literal pool for: "Q"
000000000033755c	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000337560	ldr	x8, [x20]
0000000000337564	add	x0, x8, #0x48
0000000000337568	adrp	x1, 1518 ; 0x925000
000000000033756c	add	x1, x1, #0x496 ; literal pool for: "Heteroatom"
0000000000337570	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000337574	ldr	x8, [x19, #0x30]
0000000000337578	mov	w9, #0x1
000000000033757c	str	w9, [x8, #0x10]
0000000000337580	ldr	x8, [x19]
0000000000337584	add	x0, x8, #0x60
0000000000337588	adrp	x1, 1505 ; 0x918000
000000000033758c	add	x1, x1, #0xe75 ; literal pool for: "M"
0000000000337590	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000337594	ldr	x8, [x20]
0000000000337598	add	x0, x8, #0x60
000000000033759c	adrp	x1, 1518 ; 0x925000
00000000003375a0	add	x1, x1, #0x4a1 ; literal pool for: "Metal"
00000000003375a4	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000003375a8	ldr	x8, [x19, #0x30]
00000000003375ac	mov	w9, #0x1
00000000003375b0	str	w9, [x8, #0x14]
00000000003375b4	ldr	x8, [x19]
00000000003375b8	add	x0, x8, #0x78
00000000003375bc	adrp	x1, 1504 ; 0x917000
00000000003375c0	add	x1, x1, #0x76 ; literal pool for: "D"
00000000003375c4	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000003375c8	ldr	x8, [x20]
00000000003375cc	add	x0, x8, #0x78
00000000003375d0	adrp	x1, 1518 ; 0x925000
00000000003375d4	add	x1, x1, #0x4a7 ; literal pool for: "Deuterium"
00000000003375d8	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000003375dc	ldr	x8, [x19, #0x30]
00000000003375e0	mov	w9, #0x1
00000000003375e4	str	w9, [x8, #0x18]
00000000003375e8	ldr	x8, [x19]
00000000003375ec	add	x0, x8, #0x90
00000000003375f0	adrp	x1, 1504 ; 0x917000
00000000003375f4	add	x1, x1, #0x78 ; literal pool for: "T"
00000000003375f8	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000003375fc	ldr	x8, [x20]
0000000000337600	add	x0, x8, #0x90
0000000000337604	adrp	x1, 1518 ; 0x925000
0000000000337608	add	x1, x1, #0x4b1 ; literal pool for: "Tritium"
000000000033760c	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000337610	ldr	x8, [x19, #0x30]
0000000000337614	str	wzr, [x8, #0x1c]
0000000000337618	ldr	x8, [x19]
000000000033761c	add	x0, x8, #0xa8
0000000000337620	adrp	x1, 1518 ; 0x925000
0000000000337624	add	x1, x1, #0x4b9 ; literal pool for: "Neu"
0000000000337628	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000033762c	ldr	x8, [x20]
0000000000337630	add	x0, x8, #0xa8
0000000000337634	adrp	x1, 1518 ; 0x925000
0000000000337638	add	x1, x1, #0x4bd ; literal pool for: "Neutron"
000000000033763c	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000337640	ldr	x8, [x19, #0x30]
0000000000337644	str	wzr, [x8, #0x20]
0000000000337648	ldr	x8, [x19]
000000000033764c	add	x0, x8, #0xc0
0000000000337650	adrp	x1, 1518 ; 0x925000
0000000000337654	add	x1, x1, #0x4c5 ; literal pool for: "Su"
0000000000337658	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000033765c	ldr	x8, [x20]
0000000000337660	add	x0, x8, #0xc0
0000000000337664	adrp	x1, 1518 ; 0x925000
0000000000337668	add	x1, x1, #0x4c8 ; literal pool for: "Superatom"
000000000033766c	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000337670	ldr	x8, [x19, #0x30]
0000000000337674	str	wzr, [x8, #0x24]
0000000000337678	ldr	x8, [x19]
000000000033767c	add	x0, x8, #0xd8
0000000000337680	adrp	x1, 1502 ; 0x915000
0000000000337684	add	x1, x1, #0x3cf ; literal pool for: "R"
0000000000337688	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000033768c	ldr	x8, [x20]
0000000000337690	add	x0, x8, #0xd8
0000000000337694	adrp	x1, 1518 ; 0x925000
0000000000337698	add	x1, x1, #0x4d2 ; literal pool for: "Any atom or H"
000000000033769c	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000003376a0	ldr	x8, [x19, #0x30]
00000000003376a4	str	wzr, [x8, #0x28]
00000000003376a8	ldr	x8, [x19]
00000000003376ac	add	x0, x8, #0xf0
00000000003376b0	adrp	x1, 1518 ; 0x925000
00000000003376b4	add	x1, x1, #0x4e0 ; literal pool for: "Del"
00000000003376b8	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000003376bc	ldr	x8, [x20]
00000000003376c0	add	x0, x8, #0xf0
00000000003376c4	adrp	x1, 1518 ; 0x925000
00000000003376c8	add	x1, x1, #0x4e4 ; literal pool for: "Delrep"
00000000003376cc	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000003376d0	ldr	x8, [x19, #0x30]
00000000003376d4	str	wzr, [x8, #0x2c]
00000000003376d8	ldr	x8, [x19]
00000000003376dc	add	x0, x8, #0x108
00000000003376e0	adrp	x1, 1518 ; 0x925000
00000000003376e4	add	x1, x1, #0x4eb ; literal pool for: "SubX"
00000000003376e8	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000003376ec	ldr	x8, [x20]
00000000003376f0	add	x0, x8, #0x108
00000000003376f4	adrp	x1, 1518 ; 0x925000
00000000003376f8	add	x1, x1, #0x4f0 ; literal pool for: "Substit"
00000000003376fc	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000337700	ldr	x8, [x19, #0x30]
0000000000337704	str	wzr, [x8, #0x30]
0000000000337708	ldr	x8, [x19]
000000000033770c	add	x0, x8, #0x120
0000000000337710	adrp	x1, 1518 ; 0x925000
0000000000337714	add	x1, x1, #0x4f8 ; literal pool for: "Txt"
0000000000337718	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000033771c	ldr	x8, [x20]
0000000000337720	add	x0, x8, #0x120
0000000000337724	adrp	x1, 1518 ; 0x925000
0000000000337728	add	x1, x1, #0x4fc ; literal pool for: "Text annotation"
000000000033772c	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000337730	ldr	x8, [x19, #0x30]
0000000000337734	str	wzr, [x8, #0x34]
0000000000337738	ldr	x8, [x19]
000000000033773c	add	x0, x8, #0x138
0000000000337740	adrp	x1, 1518 ; 0x925000
0000000000337744	add	x1, x1, #0x50c ; literal pool for: "Var"
0000000000337748	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000033774c	ldr	x8, [x20]
0000000000337750	add	x0, x8, #0x138
0000000000337754	adrp	x1, 1518 ; 0x925000
0000000000337758	add	x1, x1, #0x510 ; literal pool for: "Var attach grp"
000000000033775c	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000337760	ldr	x8, [x19, #0x30]
0000000000337764	str	wzr, [x8, #0x38]
0000000000337768	ldr	x8, [x19]
000000000033776c	add	x0, x8, #0x150
0000000000337770	adrp	x1, 1518 ; 0x925000
0000000000337774	add	x1, x1, #0x51f ; literal pool for: "[*]"
0000000000337778	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000033777c	ldr	x8, [x20]
0000000000337780	add	x0, x8, #0x150
0000000000337784	adrp	x1, 1518 ; 0x925000
0000000000337788	add	x1, x1, #0x523 ; literal pool for: "Cutoff"
000000000033778c	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000337790	ldr	x8, [x19, #0x30]
0000000000337794	mov	w9, #0x1
0000000000337798	str	w9, [x8, #0x3c]
000000000033779c	ldr	x8, [x19]
00000000003377a0	add	x0, x8, #0x168
00000000003377a4	adrp	x1, 1518 ; 0x925000
00000000003377a8	add	x1, x1, #0x52a ; literal pool for: "Alk"
00000000003377ac	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000003377b0	ldr	x8, [x20]
00000000003377b4	add	x0, x8, #0x168
00000000003377b8	adrp	x1, 1518 ; 0x925000
00000000003377bc	add	x1, x1, #0x52e ; literal pool for: "Alkyl"
00000000003377c0	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000003377c4	ldr	x8, [x19, #0x30]
00000000003377c8	mov	w9, #0x1
00000000003377cc	str	w9, [x8, #0x40]
00000000003377d0	ldr	x8, [x19]
00000000003377d4	add	x0, x8, #0x180
00000000003377d8	adrp	x1, 1518 ; 0x925000
00000000003377dc	add	x1, x1, #0x534 ; literal pool for: "Aliph"
00000000003377e0	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000003377e4	ldr	x8, [x20]
00000000003377e8	add	x0, x8, #0x180
00000000003377ec	adrp	x1, 1518 ; 0x925000
00000000003377f0	add	x1, x1, #0x53a ; literal pool for: "Aliphatic"
00000000003377f4	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000003377f8	ldr	x8, [x19, #0x30]
00000000003377fc	mov	w9, #0x1
0000000000337800	str	w9, [x8, #0x44]
0000000000337804	ldr	x8, [x19]
0000000000337808	add	x0, x8, #0x198
000000000033780c	adrp	x1, 1518 ; 0x925000
0000000000337810	add	x1, x1, #0x544 ; literal pool for: "Aryl"
0000000000337814	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000337818	ldr	x8, [x20]
000000000033781c	add	x0, x8, #0x198
; ... (truncated 128 instructions)
```

### `ccPeriodicTable::ElementExists(int) const`

- **符号原名**：`__ZNK15ccPeriodicTable13ElementExistsEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：37 行

```asm
0000000000337bf4	stp	x20, x19, [sp, #-0x20]!
0000000000337bf8	stp	x29, x30, [sp, #0x10]
0000000000337bfc	add	x29, sp, #0x10
0000000000337c00	sub	w8, w1, #0xdc
0000000000337c04	cmp	w8, #0x1a
0000000000337c08	b.hs	0x337c14
0000000000337c0c	mov	w0, #0x1
0000000000337c10	b	0x337c7c
0000000000337c14	mov	x19, x1
0000000000337c18	bl	__Z11csGetPTablev
0000000000337c1c	cmp	w19, #0x1
0000000000337c20	b.lt	0x337c5c
0000000000337c24	ldp	x8, x9, [x0, #0x8]
0000000000337c28	sub	x9, x9, x8
0000000000337c2c	lsr	x9, x9, #3
0000000000337c30	mov	w10, #0xaf8b
0000000000337c34	movk	w10, #0x8af8, lsl #16
0000000000337c38	mul	w9, w9, w10
0000000000337c3c	cmp	w9, w19
0000000000337c40	b.le	0x337c5c
0000000000337c44	mov	w9, #0x118
0000000000337c48	umaddl	x9, w19, w9, x8
0000000000337c4c	ldrsb	w9, [x9, #0x4f]
0000000000337c50	tbnz	w9, #0x1f, 0x337c64
0000000000337c54	and	x8, x9, #0xff
0000000000337c58	b	0x337c74
0000000000337c5c	mov	w0, #0x0
0000000000337c60	b	0x337c7c
0000000000337c64	mov	w9, w19
0000000000337c68	mov	w10, #0x118
0000000000337c6c	madd	x8, x9, x10, x8
0000000000337c70	ldr	x8, [x8, #0x40]
0000000000337c74	cmp	x8, #0x0
0000000000337c78	cset	w0, ne
0000000000337c7c	ldp	x29, x30, [sp, #0x10]
0000000000337c80	ldp	x20, x19, [sp], #0x20
0000000000337c84	ret
```

### `ccPeriodicTable::GetAtomicNo(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK15ccPeriodicTable11GetAtomicNoERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
0000000000337c88	sub	sp, sp, #0x30
0000000000337c8c	stp	x20, x19, [sp, #0x10]
0000000000337c90	stp	x29, x30, [sp, #0x20]
0000000000337c94	add	x29, sp, #0x20
0000000000337c98	mov	x19, x1
0000000000337c9c	mov	x20, x0
0000000000337ca0	ldr	x0, [x0]
0000000000337ca4	ldr	x1, [x20, #0x8]
0000000000337ca8	add	x3, sp, #0x8
0000000000337cac	mov	x2, x19
0000000000337cb0	bl	__ZNSt3__111__find_implB8ue170006IPKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES8_S6_NS_10__identityEEET_SA_T0_RKT1_RT2_
0000000000337cb4	ldr	x8, [x20, #0x8]
0000000000337cb8	cmp	x0, x8
0000000000337cbc	b.eq	0x337ce0
0000000000337cc0	ldr	x8, [x20]
0000000000337cc4	sub	x8, x0, x8
0000000000337cc8	lsr	x8, x8, #3
0000000000337ccc	mov	w9, #0xaaab
0000000000337cd0	movk	w9, #0xaaaa, lsl #16
0000000000337cd4	mov	w10, #0xdc
0000000000337cd8	madd	w0, w8, w9, w10
0000000000337cdc	b	0x337cec
0000000000337ce0	bl	__Z11csGetPTablev
0000000000337ce4	mov	x1, x19
0000000000337ce8	bl	__ZNK2cs15csPeriodicTable11GetAtomicNoERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
0000000000337cec	ldp	x29, x30, [sp, #0x20]
0000000000337cf0	ldp	x20, x19, [sp, #0x10]
0000000000337cf4	add	sp, sp, #0x30
0000000000337cf8	ret
```

### `ccPeriodicTable::DefineSymbol(int, int, char const*, char const*)`

- **符号原名**：`__ZN15ccPeriodicTable12DefineSymbolEiiPKcS1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
0000000000337ab4	stp	x22, x21, [sp, #-0x30]!
0000000000337ab8	stp	x20, x19, [sp, #0x10]
0000000000337abc	stp	x29, x30, [sp, #0x20]
0000000000337ac0	add	x29, sp, #0x20
0000000000337ac4	mov	x19, x4
0000000000337ac8	mov	x20, x3
0000000000337acc	mov	x21, x0
0000000000337ad0	sub	w8, w2, #0xdc
0000000000337ad4	ldr	x9, [x0, #0x30]
0000000000337ad8	str	w1, [x9, w8, sxtw #2]
0000000000337adc	ldr	x9, [x0]
0000000000337ae0	sbfiz	x10, x8, #1, #32
0000000000337ae4	add	x22, x10, w8, sxtw
0000000000337ae8	add	x0, x9, x22, lsl #3
0000000000337aec	mov	x1, x3
0000000000337af0	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000337af4	cmp	x19, #0x0
0000000000337af8	csel	x1, x20, x19, eq
0000000000337afc	ldr	x8, [x21, #0x18]
0000000000337b00	add	x0, x8, x22, lsl #3
0000000000337b04	ldp	x29, x30, [sp, #0x20]
0000000000337b08	ldp	x20, x19, [sp, #0x10]
0000000000337b0c	ldp	x22, x21, [sp], #0x30
0000000000337b10	b	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
```

### `ccPeriodicTable::GetIntendedValence(int, int) const`

- **符号原名**：`__ZNK15ccPeriodicTable18GetIntendedValenceEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
0000000000337cfc	stp	x20, x19, [sp, #-0x20]!
0000000000337d00	stp	x29, x30, [sp, #0x10]
0000000000337d04	add	x29, sp, #0x10
0000000000337d08	sub	w8, w1, #0x80
0000000000337d0c	cmp	w8, #0x5b
0000000000337d10	b.hs	0x337d1c
0000000000337d14	mov	w0, #0x0
0000000000337d18	b	0x337d34
0000000000337d1c	mov	x20, x1
0000000000337d20	sub	w8, w1, #0xdc
0000000000337d24	cmp	w8, #0x19
0000000000337d28	b.hi	0x337d40
0000000000337d2c	ldr	x9, [x0, #0x30]
0000000000337d30	ldr	w0, [x9, w8, uxtw #2]
0000000000337d34	ldp	x29, x30, [sp, #0x10]
0000000000337d38	ldp	x20, x19, [sp], #0x20
0000000000337d3c	ret
0000000000337d40	mov	x19, x2
0000000000337d44	bl	__Z11csGetPTablev
0000000000337d48	mov	x1, x20
0000000000337d4c	mov	x2, x19
0000000000337d50	ldp	x29, x30, [sp, #0x10]
0000000000337d54	ldp	x20, x19, [sp], #0x20
0000000000337d58	b	__ZNK2cs15csPeriodicTable18GetIntendedValenceEii
```

### `ccPeriodicTable::IsMetal(int)`

- **符号原名**：`__ZN15ccPeriodicTable7IsMetalEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
0000000000337d5c	sub	w8, w0, #0x1
0000000000337d60	sub	w9, w0, #0x13
0000000000337d64	sub	w10, w0, #0x25
0000000000337d68	mov	w11, #0x1
0000000000337d6c	sub	w12, w0, #0x37
0000000000337d70	cmp	w0, #0x56
0000000000337d74	ccmp	w12, #0x1e, #0x0, ls
0000000000337d78	cset	w12, lo
0000000000337d7c	cmp	w9, #0xe
0000000000337d80	csel	w9, w11, w12, lo
0000000000337d84	cmp	w0, #0xe
0000000000337d88	csel	w9, w11, w9, lo
0000000000337d8c	cmp	w10, #0xf
0000000000337d90	csel	w9, w11, w9, lo
0000000000337d94	sub	w10, w0, #0x3
0000000000337d98	cmp	w10, #0x2
0000000000337d9c	cset	w10, lo
0000000000337da0	cmp	w0, #0xa
0000000000337da4	csel	w9, w9, w10, hi
0000000000337da8	cmp	w8, #0x75
0000000000337dac	csel	w0, wzr, w9, hi
0000000000337db0	ret
```

### `ccPeriodicTable::~ccPeriodicTable()`

- **符号原名**：`__ZN15ccPeriodicTableD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
0000000000337db4	sub	sp, sp, #0x30
0000000000337db8	stp	x20, x19, [sp, #0x10]
0000000000337dbc	stp	x29, x30, [sp, #0x20]
0000000000337dc0	add	x29, sp, #0x20
0000000000337dc4	mov	x19, x0
0000000000337dc8	ldr	x0, [x0, #0x30]
0000000000337dcc	cbz	x0, 0x337dd8
0000000000337dd0	str	x0, [x19, #0x38]
0000000000337dd4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000337dd8	add	x8, x19, #0x18
0000000000337ddc	str	x8, [sp, #0x8]
0000000000337de0	add	x0, sp, #0x8
0000000000337de4	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000337de8	str	x19, [sp, #0x8]
0000000000337dec	add	x0, sp, #0x8
0000000000337df0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000337df4	mov	x0, x19
0000000000337df8	ldp	x29, x30, [sp, #0x20]
0000000000337dfc	ldp	x20, x19, [sp, #0x10]
0000000000337e00	add	sp, sp, #0x30
0000000000337e04	ret
```

### `ccPeriodicTable::GetMass(int) const`

- **符号原名**：`__ZNK15ccPeriodicTable7GetMassEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
0000000000337b5c	sub	sp, sp, #0x30
0000000000337b60	stp	x20, x19, [sp, #0x10]
0000000000337b64	stp	x29, x30, [sp, #0x20]
0000000000337b68	add	x29, sp, #0x20
0000000000337b6c	sub	w8, w1, #0x1
0000000000337b70	cmp	w8, #0x75
0000000000337b74	b.hi	0x337b8c
0000000000337b78	mov	x19, x1
0000000000337b7c	bl	__Z11csGetPTablev
0000000000337b80	mov	x1, x19
0000000000337b84	bl	__ZNK2cs15csPeriodicTable7GetMassEi
0000000000337b88	b	0x337b9c
0000000000337b8c	mov	x0, sp
0000000000337b90	movi	d0, #0000000000000000
0000000000337b94	bl	__ZN9csRealNumC1Ed
0000000000337b98	ldp	d0, d1, [sp]
0000000000337b9c	ldp	x29, x30, [sp, #0x20]
0000000000337ba0	ldp	x20, x19, [sp, #0x10]
0000000000337ba4	add	sp, sp, #0x30
0000000000337ba8	ret
```

### `ccPeriodicTable::GetSymbol(int) const`

- **符号原名**：`__ZNK15ccPeriodicTable9GetSymbolEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
0000000000337b14	stp	x20, x19, [sp, #-0x20]!
0000000000337b18	stp	x29, x30, [sp, #0x10]
0000000000337b1c	add	x29, sp, #0x10
0000000000337b20	sub	w8, w1, #0xdc
0000000000337b24	cmp	w8, #0x1a
0000000000337b28	b.hs	0x337b44
0000000000337b2c	ldr	x9, [x0]
0000000000337b30	mov	w10, #0x18
0000000000337b34	umaddl	x0, w8, w10, x9
0000000000337b38	ldp	x29, x30, [sp, #0x10]
0000000000337b3c	ldp	x20, x19, [sp], #0x20
0000000000337b40	ret
0000000000337b44	mov	x19, x1
0000000000337b48	bl	__Z11csGetPTablev
0000000000337b4c	mov	x1, x19
0000000000337b50	ldp	x29, x30, [sp, #0x10]
0000000000337b54	ldp	x20, x19, [sp], #0x20
0000000000337b58	b	__ZNK2cs15csPeriodicTable9GetSymbolEi
```

### `ccPeriodicTable::GetDescription(int) const`

- **符号原名**：`__ZNK15ccPeriodicTable14GetDescriptionEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
0000000000337bac	stp	x20, x19, [sp, #-0x20]!
0000000000337bb0	stp	x29, x30, [sp, #0x10]
0000000000337bb4	add	x29, sp, #0x10
0000000000337bb8	sub	w8, w1, #0xdc
0000000000337bbc	cmp	w8, #0x1a
0000000000337bc0	b.hs	0x337bdc
0000000000337bc4	ldr	x9, [x0, #0x18]
0000000000337bc8	mov	w10, #0x18
0000000000337bcc	umaddl	x0, w8, w10, x9
0000000000337bd0	ldp	x29, x30, [sp, #0x10]
0000000000337bd4	ldp	x20, x19, [sp], #0x20
0000000000337bd8	ret
0000000000337bdc	mov	x19, x1
0000000000337be0	bl	__Z11csGetPTablev
0000000000337be4	mov	x1, x19
0000000000337be8	ldp	x29, x30, [sp, #0x10]
0000000000337bec	ldp	x20, x19, [sp], #0x20
0000000000337bf0	b	__ZNK2cs15csPeriodicTable9GetSymbolEi
```

