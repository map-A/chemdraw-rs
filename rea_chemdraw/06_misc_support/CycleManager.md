# 类反汇编规范：`CycleManager`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：22

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CycleManager::MolCycle::MolCycle()` | 3 | Trivial/Inline |
| `CycleManager::MolCycle::MolCycle()` | 3 | Trivial/Inline |
| `CycleManager::MolCycle::MolCycle(int, std::__1::vector<int, std::__1::allocator<int>>&)` | 190 | Complex |
| `CycleManager::MolCycle::MolCycle(int, std::__1::vector<int, std::__1::allocator<int>>&)` | 1 | Trivial/Inline |
| `CycleManager::MolCycle::FindStart(int, std::__1::vector<int, std::__1::allocator<int>>&)` | 14 | Medium |
| `CycleManager::MolCycle::ToString(ExchangeType*) const` | 90 | Complex |
| `CycleManager::MolCycle::ToString() const` | 86 | Complex |
| `CycleManager::MolCycle::Find(int, std::__1::vector<int, std::__1::allocator<int>>&) const` | 25 | Medium |
| `CycleManager::MolCycle::Contains(int) const` | 25 | Medium |
| `CycleManager::MolCycle::Equals(CycleManager::MolCycle const&) const` | 32 | Medium |
| `CycleManager::MolCycle::CompareTo(CycleManager::MolCycle const&) const` | 22 | Medium |
| `CycleManager::~CycleManager()` | 33 | Complex |
| `CycleManager::~CycleManager()` | 1 | Trivial/Inline |
| `CycleManager::FindCycle(CycleManager::MolCycle const&)` | 23 | Medium |
| `CycleManager::StoreCycle(int, std::__1::vector<int, std::__1::allocator<int>>&)` | 104 | Complex |
| `CycleManager::SortCycles()` | 18 | Medium |
| `CycleManager::RemoveDuplicates()` | 133 | Complex |
| `CycleManager::FindSmallestCycle(int) const` | 31 | Medium |
| `CycleManager::PrintCycles() const` | 168 | Complex |
| `CycleManager::MolCycle** std::__1::__partition_with_equals_on_left[abi:ue170006]<std::__1::_ClassicAlgPolicy, CycleManager::MolCycle**, CompareTo<CycleManager::MolCycle*>&>(CycleManager::MolCycle**, CycleManager::MolCycle**, CompareTo<CycleManager::MolCycle*>&)` | 63 | Complex |
| `CycleManager::MolCycle** std::__1::__partial_sort_impl[abi:ue170006]<std::__1::_ClassicAlgPolicy, CompareTo<CycleManager::MolCycle*>&, CycleManager::MolCycle**, CycleManager::MolCycle**>(CycleManager::MolCycle**, CycleManager::MolCycle**, CycleManager::MolCycle**, CompareTo<CycleManager::MolCycle*>&)` | 86 | Complex |
| `CycleManager::MolCycle** std::__1::__floyd_sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, CompareTo<CycleManager::MolCycle*>&, CycleManager::MolCycle**>(CycleManager::MolCycle**, CompareTo<CycleManager::MolCycle*>&, std::__1::iterator_traits<CycleManager::MolCycle**>::difference_type)` | 48 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CycleManager::MolCycle::MolCycle(int, std::__1::vector<int, std::__1::allocator<int>>&)`

- **符号原名**：`__ZN12CycleManager8MolCycleC2EiRNSt3__16vectorIiNS1_9allocatorIiEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：190 行

```asm
0000000000379638	sub	sp, sp, #0x80
000000000037963c	stp	x28, x27, [sp, #0x20]
0000000000379640	stp	x26, x25, [sp, #0x30]
0000000000379644	stp	x24, x23, [sp, #0x40]
0000000000379648	stp	x22, x21, [sp, #0x50]
000000000037964c	stp	x20, x19, [sp, #0x60]
0000000000379650	stp	x29, x30, [sp, #0x70]
0000000000379654	add	x29, sp, #0x70
0000000000379658	mov	x19, x0
000000000037965c	movi.2d	v0, #0000000000000000
0000000000379660	stp	q0, q0, [x0]
0000000000379664	stp	xzr, xzr, [sp, #0x8]
0000000000379668	str	xzr, [sp, #0x18]
000000000037966c	mov	w24, w1
0000000000379670	ldp	x27, x8, [x2]
0000000000379674	sub	x8, x8, x27
0000000000379678	cmp	x24, x8, asr #2
000000000037967c	b.hs	0x37977c
0000000000379680	mov	x20, x2
0000000000379684	mov	x21, x1
0000000000379688	mov	x9, #0x0
000000000037968c	mov	w23, #0x0
0000000000379690	add	x8, sp, #0x8
0000000000379694	add	x22, x8, #0x10
0000000000379698	mov	x25, #0x7ffffffffffffffc
000000000037969c	mov	x26, #0x3fffffffffffffff
00000000003796a0	ldp	x10, x8, [sp, #0x10]
00000000003796a4	cmp	x10, x8
00000000003796a8	b.eq	0x3796bc
00000000003796ac	ldr	w8, [x27, x24, lsl #2]
00000000003796b0	str	w8, [x10], #0x4
00000000003796b4	str	x10, [sp, #0x10]
00000000003796b8	b	0x379740
00000000003796bc	sub	x8, x10, x9
00000000003796c0	asr	x28, x8, #2
00000000003796c4	add	x11, x28, #0x1
00000000003796c8	lsr	x12, x11, #62
00000000003796cc	cbnz	x12, 0x3798ec
00000000003796d0	asr	x12, x8, #1
00000000003796d4	cmp	x12, x11
00000000003796d8	csel	x11, x12, x11, hi
00000000003796dc	cmp	x8, x25
00000000003796e0	csel	x1, x11, x26, lo
00000000003796e4	cbz	x1, 0x3796f8
00000000003796e8	mov	x0, x22
00000000003796ec	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000003796f0	ldp	x8, x10, [sp, #0x8]
00000000003796f4	b	0x379700
00000000003796f8	mov	x0, #0x0
00000000003796fc	mov	x8, x9
0000000000379700	add	x9, x0, x28, lsl #2
0000000000379704	ldr	w12, [x27, x24, lsl #2]
0000000000379708	mov	x11, x9
000000000037970c	str	w12, [x11], #0x4
0000000000379710	cmp	x10, x8
0000000000379714	b.eq	0x379724
0000000000379718	ldr	w12, [x10, #-0x4]!
000000000037971c	str	w12, [x9, #-0x4]!
0000000000379720	b	0x379710
0000000000379724	add	x10, x0, x1, lsl #2
0000000000379728	stp	x9, x11, [sp, #0x8]
000000000037972c	str	x10, [sp, #0x18]
0000000000379730	cbz	x8, 0x379740
0000000000379734	mov	x0, x8
0000000000379738	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037973c	ldr	x9, [sp, #0x8]
0000000000379740	ldp	x27, x8, [x20]
0000000000379744	ldr	w10, [x27, x24, lsl #2]
0000000000379748	ldr	w11, [x9, w23, sxtw #2]
000000000037974c	sub	w12, w24, w21
0000000000379750	cmp	w10, w11
0000000000379754	csel	w23, w12, w23, lt
0000000000379758	add	w24, w24, #0x1
000000000037975c	sub	x8, x8, x27
0000000000379760	cmp	x24, x8, asr #2
0000000000379764	b.lo	0x3796a0
0000000000379768	ldp	x21, x8, [sp, #0x8]
000000000037976c	sub	x8, x8, x21
0000000000379770	cbz	w23, 0x379790
0000000000379774	mov	x9, x23
0000000000379778	b	0x379794
000000000037977c	mov	w9, #0x0
0000000000379780	mov	x8, #0x0
0000000000379784	mov	w23, #0x0
0000000000379788	mov	x21, #0x0
000000000037978c	b	0x379794
0000000000379790	lsr	x9, x8, #2
0000000000379794	sub	w9, w9, #0x1
0000000000379798	ldr	w22, [x21, w9, sxtw #2]
000000000037979c	asr	x8, x8, #2
00000000003797a0	sub	x8, x8, #0x1
00000000003797a4	add	w9, w23, #0x1
00000000003797a8	sxtw	x9, w9
00000000003797ac	cmp	x8, w23, sxtw
00000000003797b0	csel	x8, xzr, x9, eq
00000000003797b4	ldr	w24, [x21, x8, lsl #2]
00000000003797b8	add	x20, x19, #0x10
00000000003797bc	mov	x25, #0x7ffffffffffffffc
00000000003797c0	mov	x26, #0x3fffffffffffffff
00000000003797c4	mov	x8, x23
00000000003797c8	sxtw	x27, w8
00000000003797cc	ldp	x9, x8, [x19, #0x8]
00000000003797d0	cmp	x9, x8
00000000003797d4	b.eq	0x3797e8
00000000003797d8	ldr	w8, [x21, x27, lsl #2]
00000000003797dc	str	w8, [x9], #0x4
00000000003797e0	str	x9, [x19, #0x8]
00000000003797e4	b	0x379868
00000000003797e8	ldr	x0, [x19]
00000000003797ec	sub	x8, x9, x0
00000000003797f0	asr	x28, x8, #2
00000000003797f4	add	x10, x28, #0x1
00000000003797f8	lsr	x11, x10, #62
00000000003797fc	cbnz	x11, 0x3798e0
0000000000379800	asr	x11, x8, #1
0000000000379804	cmp	x11, x10
0000000000379808	csel	x10, x11, x10, hi
000000000037980c	cmp	x8, x25
0000000000379810	csel	x1, x10, x26, lo
0000000000379814	cbz	x1, 0x37982c
0000000000379818	mov	x0, x20
000000000037981c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000379820	mov	x8, x0
0000000000379824	ldp	x0, x9, [x19]
0000000000379828	b	0x379830
000000000037982c	mov	x8, #0x0
0000000000379830	add	x10, x8, x28, lsl #2
0000000000379834	ldr	w12, [x21, x27, lsl #2]
0000000000379838	mov	x11, x10
000000000037983c	str	w12, [x11], #0x4
0000000000379840	cmp	x9, x0
0000000000379844	b.eq	0x379854
0000000000379848	ldr	w12, [x9, #-0x4]!
000000000037984c	str	w12, [x10, #-0x4]!
0000000000379850	b	0x379840
0000000000379854	add	x8, x8, x1, lsl #2
0000000000379858	stp	x10, x11, [x19]
000000000037985c	str	x8, [x19, #0x10]
0000000000379860	cbz	x0, 0x379868
0000000000379864	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000379868	cmp	w22, w24
000000000037986c	b.ge	0x37988c
0000000000379870	ldp	x21, x8, [sp, #0x8]
0000000000379874	sub	x8, x8, x21
0000000000379878	lsr	x8, x8, #2
000000000037987c	cmp	w27, #0x0
0000000000379880	csel	w8, w8, w27, eq
0000000000379884	sub	w8, w8, #0x1
0000000000379888	b	0x3798a4
000000000037988c	ldp	x21, x8, [sp, #0x8]
0000000000379890	sub	x8, x8, x21
0000000000379894	asr	x8, x8, #2
0000000000379898	sub	x8, x8, #0x1
000000000037989c	cmp	x8, x27
00000000003798a0	csinc	w8, wzr, w27, eq
00000000003798a4	cmp	w8, w23
00000000003798a8	b.ne	0x3797c8
00000000003798ac	cbz	x21, 0x3798bc
00000000003798b0	str	x21, [sp, #0x10]
00000000003798b4	mov	x0, x21
00000000003798b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003798bc	mov	x0, x19
00000000003798c0	ldp	x29, x30, [sp, #0x70]
00000000003798c4	ldp	x20, x19, [sp, #0x60]
00000000003798c8	ldp	x22, x21, [sp, #0x50]
00000000003798cc	ldp	x24, x23, [sp, #0x40]
00000000003798d0	ldp	x26, x25, [sp, #0x30]
00000000003798d4	ldp	x28, x27, [sp, #0x20]
00000000003798d8	add	sp, sp, #0x80
00000000003798dc	ret
00000000003798e0	mov	x0, x19
00000000003798e4	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
00000000003798e8	b	0x3798f4
00000000003798ec	add	x0, sp, #0x8
00000000003798f0	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
00000000003798f4	brk	#0x1
00000000003798f8	b	0x379904
00000000003798fc	b	0x379904
0000000000379900	b	0x379904
0000000000379904	mov	x20, x0
0000000000379908	ldr	x0, [sp, #0x8]
000000000037990c	cbz	x0, 0x379918
0000000000379910	str	x0, [sp, #0x10]
0000000000379914	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000379918	ldr	x0, [x19]
000000000037991c	cbz	x0, 0x379928
0000000000379920	str	x0, [x19, #0x8]
0000000000379924	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000379928	mov	x0, x20
000000000037992c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CycleManager::PrintCycles() const`

- **符号原名**：`__ZNK12CycleManager11PrintCyclesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：168 行

```asm
000000000037a328	sub	sp, sp, #0x80
000000000037a32c	stp	x28, x27, [sp, #0x20]
000000000037a330	stp	x26, x25, [sp, #0x30]
000000000037a334	stp	x24, x23, [sp, #0x40]
000000000037a338	stp	x22, x21, [sp, #0x50]
000000000037a33c	stp	x20, x19, [sp, #0x60]
000000000037a340	stp	x29, x30, [sp, #0x70]
000000000037a344	add	x29, sp, #0x70
000000000037a348	mov	x19, x0
000000000037a34c	adrp	x0, 768 ; 0x67a000
000000000037a350	ldr	x0, [x0, #0x578] ; literal pool symbol address: __ZNSt3__14coutE
000000000037a354	adrp	x1, 692 ; 0x62e000
000000000037a358	add	x1, x1, #0x8b1 ; literal pool for: "Num Cyles: "
000000000037a35c	mov	w2, #0xb
000000000037a360	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000037a364	ldp	x9, x8, [x19, #0x8]
000000000037a368	sub	x8, x8, x9
000000000037a36c	asr	x1, x8, #3
000000000037a370	bl	0x5756e0 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
000000000037a374	mov	x20, x0
000000000037a378	ldr	x8, [x0]
000000000037a37c	ldur	x8, [x8, #-0x18]
000000000037a380	add	x0, x0, x8
000000000037a384	mov	x8, sp
000000000037a388	bl	0x575350 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000037a38c	adrp	x1, 768 ; 0x67a000
000000000037a390	ldr	x1, [x1, #0x588] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000037a394	mov	x0, sp
000000000037a398	bl	0x575338 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000037a39c	ldr	x8, [x0]
000000000037a3a0	ldr	x8, [x8, #0x38]
000000000037a3a4	mov	w1, #0xa
000000000037a3a8	blr	x8
000000000037a3ac	mov	x21, x0
000000000037a3b0	mov	x26, sp
000000000037a3b4	mov	x0, sp
000000000037a3b8	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000037a3bc	mov	x0, x20
000000000037a3c0	mov	x1, x21
000000000037a3c4	bl	0x575644 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000037a3c8	mov	x0, x20
000000000037a3cc	bl	0x575650 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000037a3d0	ldp	x9, x8, [x19, #0x8]
000000000037a3d4	cmp	x8, x9
000000000037a3d8	b.eq	0x37a564
000000000037a3dc	mov	x27, #0x0
000000000037a3e0	adrp	x20, 768 ; 0x67a000
000000000037a3e4	ldr	x20, [x20, #0x578] ; literal pool symbol address: __ZNSt3__14coutE
000000000037a3e8	adrp	x21, 692 ; 0x62e000
000000000037a3ec	add	x21, x21, #0x8bd ; literal pool for: "Indexes: "
000000000037a3f0	adrp	x22, 768 ; 0x67a000
000000000037a3f4	ldr	x22, [x22, #0x588] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000037a3f8	adrp	x23, 692 ; 0x62e000
000000000037a3fc	add	x23, x23, #0x8c7 ; literal pool for: "Ids:     "
000000000037a400	mov	x0, x20
000000000037a404	mov	x1, x21
000000000037a408	mov	w2, #0x9
000000000037a40c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000037a410	mov	x24, x0
000000000037a414	ldr	x8, [x19, #0x8]
000000000037a418	ldr	x0, [x8, x27, lsl #3]
000000000037a41c	mov	x8, sp
000000000037a420	bl	__ZNK12CycleManager8MolCycle8ToStringEv
000000000037a424	ldrb	w8, [sp, #0x17]
000000000037a428	sxtb	w9, w8
000000000037a42c	ldp	x10, x11, [sp]
000000000037a430	cmp	w9, #0x0
000000000037a434	csel	x1, x10, x26, lt
000000000037a438	csel	x2, x11, x8, lt
000000000037a43c	mov	x0, x24
000000000037a440	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000037a444	mov	x24, x0
000000000037a448	ldr	x8, [x0]
000000000037a44c	ldur	x8, [x8, #-0x18]
000000000037a450	add	x0, x0, x8
000000000037a454	add	x8, sp, #0x18
000000000037a458	bl	0x575350 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000037a45c	add	x0, sp, #0x18
000000000037a460	mov	x1, x22
000000000037a464	bl	0x575338 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000037a468	ldr	x8, [x0]
000000000037a46c	ldr	x8, [x8, #0x38]
000000000037a470	mov	w1, #0xa
000000000037a474	blr	x8
000000000037a478	mov	x25, x0
000000000037a47c	add	x0, sp, #0x18
000000000037a480	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000037a484	mov	x0, x24
000000000037a488	mov	x1, x25
000000000037a48c	bl	0x575644 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000037a490	mov	x0, x24
000000000037a494	bl	0x575650 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000037a498	ldrsb	w8, [sp, #0x17]
000000000037a49c	tbz	w8, #0x1f, 0x37a4a8
000000000037a4a0	ldr	x0, [sp]
000000000037a4a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037a4a8	mov	x0, x20
000000000037a4ac	mov	x1, x23
000000000037a4b0	mov	w2, #0x9
000000000037a4b4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000037a4b8	mov	x24, x0
000000000037a4bc	ldp	x1, x8, [x19]
000000000037a4c0	ldr	x0, [x8, x27, lsl #3]
000000000037a4c4	mov	x8, sp
000000000037a4c8	bl	__ZNK12CycleManager8MolCycle8ToStringEP12ExchangeType
000000000037a4cc	ldrb	w8, [sp, #0x17]
000000000037a4d0	sxtb	w9, w8
000000000037a4d4	ldp	x10, x11, [sp]
000000000037a4d8	cmp	w9, #0x0
000000000037a4dc	csel	x1, x10, x26, lt
000000000037a4e0	csel	x2, x11, x8, lt
000000000037a4e4	mov	x0, x24
000000000037a4e8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000037a4ec	mov	x24, x0
000000000037a4f0	ldr	x8, [x0]
000000000037a4f4	ldur	x8, [x8, #-0x18]
000000000037a4f8	add	x0, x0, x8
000000000037a4fc	add	x8, sp, #0x18
000000000037a500	bl	0x575350 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000037a504	add	x0, sp, #0x18
000000000037a508	mov	x1, x22
000000000037a50c	bl	0x575338 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000037a510	ldr	x8, [x0]
000000000037a514	ldr	x8, [x8, #0x38]
000000000037a518	mov	w1, #0xa
000000000037a51c	blr	x8
000000000037a520	mov	x25, x0
000000000037a524	add	x0, sp, #0x18
000000000037a528	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000037a52c	mov	x0, x24
000000000037a530	mov	x1, x25
000000000037a534	bl	0x575644 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000037a538	mov	x0, x24
000000000037a53c	bl	0x575650 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000037a540	ldrsb	w8, [sp, #0x17]
000000000037a544	tbz	w8, #0x1f, 0x37a550
000000000037a548	ldr	x0, [sp]
000000000037a54c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037a550	add	w27, w27, #0x1
000000000037a554	ldp	x9, x8, [x19, #0x8]
000000000037a558	sub	x8, x8, x9
000000000037a55c	cmp	x27, x8, asr #3
000000000037a560	b.lo	0x37a400
000000000037a564	ldp	x29, x30, [sp, #0x70]
000000000037a568	ldp	x20, x19, [sp, #0x60]
000000000037a56c	ldp	x22, x21, [sp, #0x50]
000000000037a570	ldp	x24, x23, [sp, #0x40]
000000000037a574	ldp	x26, x25, [sp, #0x30]
000000000037a578	ldp	x28, x27, [sp, #0x20]
000000000037a57c	add	sp, sp, #0x80
000000000037a580	ret
000000000037a584	mov	x19, x0
000000000037a588	mov	x0, sp
000000000037a58c	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000037a590	b	0x37a5c0
000000000037a594	b	0x37a598
000000000037a598	mov	x19, x0
000000000037a59c	add	x0, sp, #0x18
000000000037a5a0	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000037a5a4	b	0x37a5b0
000000000037a5a8	b	0x37a5ac
000000000037a5ac	mov	x19, x0
000000000037a5b0	ldrsb	w8, [sp, #0x17]
000000000037a5b4	tbz	w8, #0x1f, 0x37a5c0
000000000037a5b8	ldr	x0, [sp]
000000000037a5bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037a5c0	mov	x0, x19
000000000037a5c4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CycleManager::RemoveDuplicates()`

- **符号原名**：`__ZN12CycleManager16RemoveDuplicatesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：133 行

```asm
000000000037a098	sub	sp, sp, #0xa0
000000000037a09c	stp	x28, x27, [sp, #0x40]
000000000037a0a0	stp	x26, x25, [sp, #0x50]
000000000037a0a4	stp	x24, x23, [sp, #0x60]
000000000037a0a8	stp	x22, x21, [sp, #0x70]
000000000037a0ac	stp	x20, x19, [sp, #0x80]
000000000037a0b0	stp	x29, x30, [sp, #0x90]
000000000037a0b4	add	x29, sp, #0x90
000000000037a0b8	mov	x20, x0
000000000037a0bc	mov	x19, x0
000000000037a0c0	ldp	x0, x1, [x19, #0x8]!
000000000037a0c4	subs	x8, x1, x0
000000000037a0c8	asr	x8, x8, #3
000000000037a0cc	clz	x8, x8
000000000037a0d0	mov	w9, #0x7e
000000000037a0d4	sub	x8, x9, x8, lsl #1
000000000037a0d8	cmp	x1, x0
000000000037a0dc	csel	x3, xzr, x8, eq
000000000037a0e0	add	x2, sp, #0x20
000000000037a0e4	mov	w4, #0x1
000000000037a0e8	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyER9CompareToIPN12CycleManager8MolCycleEEPS5_Lb0EEEvT1_S9_T0_NS_15iterator_traitsIS9_E15difference_typeEb
000000000037a0ec	movi.2d	v0, #0000000000000000
000000000037a0f0	stp	q0, q0, [sp, #0x20]
000000000037a0f4	stp	xzr, xzr, [sp, #0x8]
000000000037a0f8	str	xzr, [sp, #0x18]
000000000037a0fc	ldp	x27, x8, [x19]
000000000037a100	cmp	x8, x27
000000000037a104	b.eq	0x37a214
000000000037a108	mov	x24, #0x0
000000000037a10c	add	x8, sp, #0x8
000000000037a110	add	x21, x8, #0x10
000000000037a114	add	x22, sp, #0x20
000000000037a118	mov	x25, #0x7ffffffffffffff8
000000000037a11c	mov	x26, #0x1fffffffffffffff
000000000037a120	ldr	x23, [x27, x24, lsl #3]
000000000037a124	mov	x0, x23
000000000037a128	mov	x1, x22
000000000037a12c	bl	__ZNK12CycleManager8MolCycle6EqualsERKS0_
000000000037a130	tbz	w0, #0x0, 0x37a158
000000000037a134	cbz	x23, 0x37a200
000000000037a138	ldr	x0, [x23]
000000000037a13c	cbz	x0, 0x37a148
000000000037a140	str	x0, [x23, #0x8]
000000000037a144	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037a148	mov	x0, x23
000000000037a14c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037a150	ldr	x27, [x19]
000000000037a154	b	0x37a200
000000000037a158	ldp	x8, x9, [sp, #0x10]
000000000037a15c	cmp	x8, x9
000000000037a160	b.eq	0x37a170
000000000037a164	str	x23, [x8], #0x8
000000000037a168	str	x8, [sp, #0x10]
000000000037a16c	b	0x37a1f8
000000000037a170	ldr	x9, [sp, #0x8]
000000000037a174	sub	x8, x8, x9
000000000037a178	asr	x22, x8, #3
000000000037a17c	add	x9, x22, #0x1
000000000037a180	lsr	x10, x9, #61
000000000037a184	cbnz	x10, 0x37a270
000000000037a188	asr	x10, x8, #2
000000000037a18c	cmp	x10, x9
000000000037a190	csel	x9, x10, x9, hi
000000000037a194	cmp	x8, x25
000000000037a198	csel	x1, x9, x26, lo
000000000037a19c	cbz	x1, 0x37a1b0
000000000037a1a0	mov	x0, x21
000000000037a1a4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPN12CycleManager8MolCycleEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
000000000037a1a8	ldr	x23, [x27, x24, lsl #3]
000000000037a1ac	b	0x37a1b4
000000000037a1b0	mov	x0, #0x0
000000000037a1b4	add	x9, x0, x22, lsl #3
000000000037a1b8	mov	x10, x9
000000000037a1bc	str	x23, [x10], #0x8
000000000037a1c0	ldp	x11, x8, [sp, #0x8]
000000000037a1c4	cmp	x8, x11
000000000037a1c8	b.eq	0x37a1e0
000000000037a1cc	ldr	x12, [x8, #-0x8]!
000000000037a1d0	str	x12, [x9, #-0x8]!
000000000037a1d4	cmp	x8, x11
000000000037a1d8	b.ne	0x37a1cc
000000000037a1dc	ldr	x8, [sp, #0x8]
000000000037a1e0	add	x11, x0, x1, lsl #3
000000000037a1e4	stp	x9, x10, [sp, #0x8]
000000000037a1e8	str	x11, [sp, #0x18]
000000000037a1ec	cbz	x8, 0x37a1f8
000000000037a1f0	mov	x0, x8
000000000037a1f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037a1f8	ldr	x27, [x19]
000000000037a1fc	ldr	x22, [x27, x24, lsl #3]
000000000037a200	add	w24, w24, #0x1
000000000037a204	ldr	x8, [x20, #0x10]
000000000037a208	sub	x8, x8, x27
000000000037a20c	cmp	x24, x8, asr #3
000000000037a210	b.lo	0x37a120
000000000037a214	add	x8, sp, #0x8
000000000037a218	cmp	x19, x8
000000000037a21c	b.eq	0x37a234
000000000037a220	ldp	x1, x2, [sp, #0x8]
000000000037a224	sub	x8, x2, x1
000000000037a228	asr	x3, x8, #3
000000000037a22c	mov	x0, x19
000000000037a230	bl	__ZNSt3__16vectorIPN12CycleManager8MolCycleENS_9allocatorIS3_EEE18__assign_with_sizeB8ue170006IPS3_S8_EEvT_T0_l
000000000037a234	ldr	x0, [sp, #0x8]
000000000037a238	cbz	x0, 0x37a244
000000000037a23c	str	x0, [sp, #0x10]
000000000037a240	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037a244	ldr	x0, [sp, #0x20]
000000000037a248	cbz	x0, 0x37a250
000000000037a24c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037a250	ldp	x29, x30, [sp, #0x90]
000000000037a254	ldp	x20, x19, [sp, #0x80]
000000000037a258	ldp	x22, x21, [sp, #0x70]
000000000037a25c	ldp	x24, x23, [sp, #0x60]
000000000037a260	ldp	x26, x25, [sp, #0x50]
000000000037a264	ldp	x28, x27, [sp, #0x40]
000000000037a268	add	sp, sp, #0xa0
000000000037a26c	ret
000000000037a270	add	x0, sp, #0x8
000000000037a274	bl	__ZNKSt3__16vectorIPN12CycleManager8MolCycleENS_9allocatorIS3_EEE20__throw_length_errorB8ue170006Ev
000000000037a278	brk	#0x1
000000000037a27c	b	0x37a284
000000000037a280	b	0x37a284
000000000037a284	mov	x19, x0
000000000037a288	ldr	x0, [sp, #0x8]
000000000037a28c	cbz	x0, 0x37a298
000000000037a290	str	x0, [sp, #0x10]
000000000037a294	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037a298	ldr	x0, [sp, #0x20]
000000000037a29c	cbz	x0, 0x37a2a4
000000000037a2a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037a2a4	mov	x0, x19
000000000037a2a8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CycleManager::StoreCycle(int, std::__1::vector<int, std::__1::allocator<int>>&)`

- **符号原名**：`__ZN12CycleManager10StoreCycleEiRNSt3__16vectorIiNS0_9allocatorIiEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：104 行

```asm
0000000000379eb0	stp	x24, x23, [sp, #-0x40]!
0000000000379eb4	stp	x22, x21, [sp, #0x10]
0000000000379eb8	stp	x20, x19, [sp, #0x20]
0000000000379ebc	stp	x29, x30, [sp, #0x30]
0000000000379ec0	add	x29, sp, #0x30
0000000000379ec4	mov	x22, x2
0000000000379ec8	mov	x19, x0
0000000000379ecc	ldp	x8, x9, [x2]
0000000000379ed0	subs	x9, x9, x8
0000000000379ed4	b.eq	0x379ef8
0000000000379ed8	mov	x23, #0x0
0000000000379edc	asr	x9, x9, #2
0000000000379ee0	ldr	w10, [x8, x23, lsl #2]
0000000000379ee4	cmp	w10, w1
0000000000379ee8	b.eq	0x379efc
0000000000379eec	add	w23, w23, #0x1
0000000000379ef0	cmp	x9, x23
0000000000379ef4	b.hi	0x379ee0
0000000000379ef8	mov	w23, #-0x1
0000000000379efc	mov	x20, x19
0000000000379f00	ldp	x8, x9, [x20, #0x8]!
0000000000379f04	sub	x8, x9, x8
0000000000379f08	cmp	x8, #0xfa1
0000000000379f0c	b.hs	0x37a014
0000000000379f10	mov	w0, #0x20
0000000000379f14	bl	0x5759bc ; symbol stub for: __Znwm
0000000000379f18	mov	x21, x0
0000000000379f1c	mov	x1, x23
0000000000379f20	mov	x2, x22
0000000000379f24	bl	__ZN12CycleManager8MolCycleC2EiRNSt3__16vectorIiNS1_9allocatorIiEEEE
0000000000379f28	mov	x0, x19
0000000000379f2c	mov	x1, x21
0000000000379f30	bl	__ZN12CycleManager9FindCycleERKNS_8MolCycleE
0000000000379f34	tbnz	w0, #0x1f, 0x379f60
0000000000379f38	ldr	x0, [x21]
0000000000379f3c	cbz	x0, 0x379f48
0000000000379f40	str	x0, [x21, #0x8]
0000000000379f44	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000379f48	mov	x0, x21
0000000000379f4c	ldp	x29, x30, [sp, #0x30]
0000000000379f50	ldp	x20, x19, [sp, #0x20]
0000000000379f54	ldp	x22, x21, [sp, #0x10]
0000000000379f58	ldp	x24, x23, [sp], #0x40
0000000000379f5c	b	0x5759a4 ; symbol stub for: __ZdlPv
0000000000379f60	mov	x0, x19
0000000000379f64	ldr	x9, [x0, #0x18]!
0000000000379f68	ldur	x8, [x0, #-0x8]
0000000000379f6c	cmp	x8, x9
0000000000379f70	b.eq	0x379f90
0000000000379f74	str	x21, [x8], #0x8
0000000000379f78	str	x8, [x19, #0x10]
0000000000379f7c	ldp	x29, x30, [sp, #0x30]
0000000000379f80	ldp	x20, x19, [sp, #0x20]
0000000000379f84	ldp	x22, x21, [sp, #0x10]
0000000000379f88	ldp	x24, x23, [sp], #0x40
0000000000379f8c	ret
0000000000379f90	ldr	x9, [x20]
0000000000379f94	sub	x8, x8, x9
0000000000379f98	asr	x22, x8, #3
0000000000379f9c	add	x9, x22, #0x1
0000000000379fa0	lsr	x10, x9, #61
0000000000379fa4	cbnz	x10, 0x37a034
0000000000379fa8	asr	x10, x8, #2
0000000000379fac	cmp	x10, x9
0000000000379fb0	csel	x9, x10, x9, hi
0000000000379fb4	mov	x10, #0x7ffffffffffffff8
0000000000379fb8	mov	x11, #0x1fffffffffffffff
0000000000379fbc	cmp	x8, x10
0000000000379fc0	csel	x1, x9, x11, lo
0000000000379fc4	cbz	x1, 0x379fd0
0000000000379fc8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPN12CycleManager8MolCycleEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
0000000000379fcc	b	0x379fd4
0000000000379fd0	mov	x0, #0x0
0000000000379fd4	add	x9, x0, x22, lsl #3
0000000000379fd8	add	x8, x0, x1, lsl #3
0000000000379fdc	mov	x10, x9
0000000000379fe0	str	x21, [x10], #0x8
0000000000379fe4	ldp	x11, x0, [x19, #0x8]
0000000000379fe8	cmp	x0, x11
0000000000379fec	b.eq	0x37a004
0000000000379ff0	ldr	x12, [x0, #-0x8]!
0000000000379ff4	str	x12, [x9, #-0x8]!
0000000000379ff8	cmp	x0, x11
0000000000379ffc	b.ne	0x379ff0
000000000037a000	ldr	x0, [x20]
000000000037a004	stp	x9, x10, [x19, #0x8]
000000000037a008	str	x8, [x19, #0x18]
000000000037a00c	cbnz	x0, 0x379f4c
000000000037a010	b	0x379f7c
000000000037a014	mov	w0, #0x4
000000000037a018	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000037a01c	mov	w8, #-0x29
000000000037a020	str	w8, [x0]
000000000037a024	adrp	x1, 768 ; 0x67a000
000000000037a028	ldr	x1, [x1, #0x998] ; literal pool symbol address: __ZTIi
000000000037a02c	mov	x2, #0x0
000000000037a030	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000037a034	mov	x0, x20
000000000037a038	bl	__ZNKSt3__16vectorIPN12CycleManager8MolCycleENS_9allocatorIS3_EEE20__throw_length_errorB8ue170006Ev
000000000037a03c	mov	x19, x0
000000000037a040	mov	x0, x21
000000000037a044	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037a048	mov	x0, x19
000000000037a04c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CycleManager::MolCycle::ToString(ExchangeType*) const`

- **符号原名**：`__ZNK12CycleManager8MolCycle8ToStringEP12ExchangeType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：90 行

```asm
000000000037996c	sub	sp, sp, #0x80
0000000000379970	stp	x24, x23, [sp, #0x40]
0000000000379974	stp	x22, x21, [sp, #0x50]
0000000000379978	stp	x20, x19, [sp, #0x60]
000000000037997c	stp	x29, x30, [sp, #0x70]
0000000000379980	add	x29, sp, #0x70
0000000000379984	mov	x20, x1
0000000000379988	mov	x21, x0
000000000037998c	mov	x19, x8
0000000000379990	ldp	x9, x8, [x0]
0000000000379994	sub	x8, x8, x9
0000000000379998	lsr	x0, x8, #2
000000000037999c	mov	x8, x19
00000000003799a0	mov	x1, #0x0
00000000003799a4	bl	0x5743e4 ; symbol stub for: __ZN2cs8NumToStrEjPKc
00000000003799a8	adrp	x1, 668 ; 0x615000
00000000003799ac	add	x1, x1, #0x8fd ; literal pool for: ":"
00000000003799b0	mov	x0, x19
00000000003799b4	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000003799b8	ldp	x8, x9, [x21]
00000000003799bc	cmp	x9, x8
00000000003799c0	b.eq	0x379a6c
00000000003799c4	mov	x23, #0x0
00000000003799c8	adrp	x22, 668 ; 0x615000
00000000003799cc	add	x22, x22, #0x774 ; literal pool for: " "
00000000003799d0	add	x24, sp, #0x20
00000000003799d4	ldrsw	x8, [x8, x23, lsl #2]
00000000003799d8	ldr	x9, [x20, #0x28]
00000000003799dc	ldr	x8, [x9, x8, lsl #3]
00000000003799e0	ldr	w0, [x8]
00000000003799e4	add	x8, sp, #0x8
00000000003799e8	mov	x1, #0x0
00000000003799ec	bl	0x5743d8 ; symbol stub for: __ZN2cs8NumToStrEiPKc
00000000003799f0	add	x0, sp, #0x8
00000000003799f4	mov	x1, #0x0
00000000003799f8	mov	x2, x22
00000000003799fc	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
0000000000379a00	ldr	q0, [x0]
0000000000379a04	ldr	x8, [x0, #0x10]
0000000000379a08	str	x8, [sp, #0x30]
0000000000379a0c	str	q0, [sp, #0x20]
0000000000379a10	stp	xzr, xzr, [x0, #0x8]
0000000000379a14	str	xzr, [x0]
0000000000379a18	ldrb	w8, [sp, #0x37]
0000000000379a1c	sxtb	w9, w8
0000000000379a20	ldp	x10, x11, [sp, #0x20]
0000000000379a24	cmp	w9, #0x0
0000000000379a28	csel	x1, x10, x24, lt
0000000000379a2c	csel	x2, x11, x8, lt
0000000000379a30	mov	x0, x19
0000000000379a34	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000379a38	ldrsb	w8, [sp, #0x37]
0000000000379a3c	tbz	w8, #0x1f, 0x379a48
0000000000379a40	ldr	x0, [sp, #0x20]
0000000000379a44	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000379a48	ldrsb	w8, [sp, #0x1f]
0000000000379a4c	tbz	w8, #0x1f, 0x379a58
0000000000379a50	ldr	x0, [sp, #0x8]
0000000000379a54	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000379a58	add	w23, w23, #0x1
0000000000379a5c	ldp	x8, x9, [x21]
0000000000379a60	sub	x9, x9, x8
0000000000379a64	cmp	x23, x9, asr #2
0000000000379a68	b.lo	0x3799d4
0000000000379a6c	ldp	x29, x30, [sp, #0x70]
0000000000379a70	ldp	x20, x19, [sp, #0x60]
0000000000379a74	ldp	x22, x21, [sp, #0x50]
0000000000379a78	ldp	x24, x23, [sp, #0x40]
0000000000379a7c	add	sp, sp, #0x80
0000000000379a80	ret
0000000000379a84	b	0x379ab8
0000000000379a88	mov	x20, x0
0000000000379a8c	ldrsb	w8, [sp, #0x37]
0000000000379a90	tbz	w8, #0x1f, 0x379aa4
0000000000379a94	ldr	x0, [sp, #0x20]
0000000000379a98	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000379a9c	b	0x379aa4
0000000000379aa0	mov	x20, x0
0000000000379aa4	ldrsb	w8, [sp, #0x1f]
0000000000379aa8	tbz	w8, #0x1f, 0x379abc
0000000000379aac	ldr	x0, [sp, #0x8]
0000000000379ab0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000379ab4	b	0x379abc
0000000000379ab8	mov	x20, x0
0000000000379abc	ldrsb	w8, [x19, #0x17]
0000000000379ac0	tbz	w8, #0x1f, 0x379acc
0000000000379ac4	ldr	x0, [x19]
0000000000379ac8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000379acc	mov	x0, x20
0000000000379ad0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CycleManager::MolCycle::ToString() const`

- **符号原名**：`__ZNK12CycleManager8MolCycle8ToStringEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：86 行

```asm
0000000000379ad4	sub	sp, sp, #0x80
0000000000379ad8	stp	x24, x23, [sp, #0x40]
0000000000379adc	stp	x22, x21, [sp, #0x50]
0000000000379ae0	stp	x20, x19, [sp, #0x60]
0000000000379ae4	stp	x29, x30, [sp, #0x70]
0000000000379ae8	add	x29, sp, #0x70
0000000000379aec	mov	x20, x0
0000000000379af0	mov	x19, x8
0000000000379af4	ldp	x9, x8, [x0]
0000000000379af8	sub	x8, x8, x9
0000000000379afc	lsr	x0, x8, #2
0000000000379b00	mov	x8, x19
0000000000379b04	mov	x1, #0x0
0000000000379b08	bl	0x5743e4 ; symbol stub for: __ZN2cs8NumToStrEjPKc
0000000000379b0c	adrp	x1, 668 ; 0x615000
0000000000379b10	add	x1, x1, #0x8fd ; literal pool for: ":"
0000000000379b14	mov	x0, x19
0000000000379b18	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000379b1c	ldp	x8, x9, [x20]
0000000000379b20	cmp	x9, x8
0000000000379b24	b.eq	0x379bc4
0000000000379b28	mov	x22, #0x0
0000000000379b2c	adrp	x21, 668 ; 0x615000
0000000000379b30	add	x21, x21, #0x774 ; literal pool for: " "
0000000000379b34	add	x23, sp, #0x20
0000000000379b38	ldr	w0, [x8, x22, lsl #2]
0000000000379b3c	add	x8, sp, #0x8
0000000000379b40	mov	x1, #0x0
0000000000379b44	bl	0x5743d8 ; symbol stub for: __ZN2cs8NumToStrEiPKc
0000000000379b48	add	x0, sp, #0x8
0000000000379b4c	mov	x1, #0x0
0000000000379b50	mov	x2, x21
0000000000379b54	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
0000000000379b58	ldr	q0, [x0]
0000000000379b5c	ldr	x8, [x0, #0x10]
0000000000379b60	str	x8, [sp, #0x30]
0000000000379b64	str	q0, [sp, #0x20]
0000000000379b68	stp	xzr, xzr, [x0, #0x8]
0000000000379b6c	str	xzr, [x0]
0000000000379b70	ldrb	w8, [sp, #0x37]
0000000000379b74	sxtb	w9, w8
0000000000379b78	ldp	x10, x11, [sp, #0x20]
0000000000379b7c	cmp	w9, #0x0
0000000000379b80	csel	x1, x10, x23, lt
0000000000379b84	csel	x2, x11, x8, lt
0000000000379b88	mov	x0, x19
0000000000379b8c	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000379b90	ldrsb	w8, [sp, #0x37]
0000000000379b94	tbz	w8, #0x1f, 0x379ba0
0000000000379b98	ldr	x0, [sp, #0x20]
0000000000379b9c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000379ba0	ldrsb	w8, [sp, #0x1f]
0000000000379ba4	tbz	w8, #0x1f, 0x379bb0
0000000000379ba8	ldr	x0, [sp, #0x8]
0000000000379bac	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000379bb0	add	w22, w22, #0x1
0000000000379bb4	ldp	x8, x9, [x20]
0000000000379bb8	sub	x9, x9, x8
0000000000379bbc	cmp	x22, x9, asr #2
0000000000379bc0	b.lo	0x379b38
0000000000379bc4	ldp	x29, x30, [sp, #0x70]
0000000000379bc8	ldp	x20, x19, [sp, #0x60]
0000000000379bcc	ldp	x22, x21, [sp, #0x50]
0000000000379bd0	ldp	x24, x23, [sp, #0x40]
0000000000379bd4	add	sp, sp, #0x80
0000000000379bd8	ret
0000000000379bdc	b	0x379c10
0000000000379be0	mov	x20, x0
0000000000379be4	ldrsb	w8, [sp, #0x37]
0000000000379be8	tbz	w8, #0x1f, 0x379bfc
0000000000379bec	ldr	x0, [sp, #0x20]
0000000000379bf0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000379bf4	b	0x379bfc
0000000000379bf8	mov	x20, x0
0000000000379bfc	ldrsb	w8, [sp, #0x1f]
0000000000379c00	tbz	w8, #0x1f, 0x379c14
0000000000379c04	ldr	x0, [sp, #0x8]
0000000000379c08	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000379c0c	b	0x379c14
0000000000379c10	mov	x20, x0
0000000000379c14	ldrsb	w8, [x19, #0x17]
0000000000379c18	tbz	w8, #0x1f, 0x379c24
0000000000379c1c	ldr	x0, [x19]
0000000000379c20	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000379c24	mov	x0, x20
0000000000379c28	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CycleManager::MolCycle** std::__1::__partial_sort_impl[abi:ue170006]<std::__1::_ClassicAlgPolicy, CompareTo<CycleManager::MolCycle*>&, CycleManager::MolCycle**, CycleManager::MolCycle**>(CycleManager::MolCycle**, CycleManager::MolCycle**, CycleManager::MolCycle**, CompareTo<CycleManager::MolCycle*>&)`

- **符号原名**：`__ZNSt3__119__partial_sort_implB8ue170006INS_17_ClassicAlgPolicyER9CompareToIPN12CycleManager8MolCycleEEPS5_S8_EET1_S9_S9_T2_OT0_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：86 行

```asm
000000000037cd5c	stp	x28, x27, [sp, #-0x60]!
000000000037cd60	stp	x26, x25, [sp, #0x10]
000000000037cd64	stp	x24, x23, [sp, #0x20]
000000000037cd68	stp	x22, x21, [sp, #0x30]
000000000037cd6c	stp	x20, x19, [sp, #0x40]
000000000037cd70	stp	x29, x30, [sp, #0x50]
000000000037cd74	add	x29, sp, #0x50
000000000037cd78	mov	x21, x2
000000000037cd7c	cmp	x0, x1
000000000037cd80	b.eq	0x37ce94
000000000037cd84	mov	x19, x3
000000000037cd88	mov	x22, x1
000000000037cd8c	mov	x20, x0
000000000037cd90	sub	x26, x1, x0
000000000037cd94	asr	x23, x26, #3
000000000037cd98	cmp	x26, #0x9
000000000037cd9c	b.lt	0x37cdd0
000000000037cda0	sub	x8, x23, #0x2
000000000037cda4	lsr	x8, x8, #1
000000000037cda8	add	x25, x8, #0x1
000000000037cdac	add	x24, x20, x8, lsl #3
000000000037cdb0	mov	x0, x20
000000000037cdb4	mov	x1, x19
000000000037cdb8	mov	x2, x23
000000000037cdbc	mov	x3, x24
000000000037cdc0	bl	__ZNSt3__111__sift_downB8ue170006INS_17_ClassicAlgPolicyER9CompareToIPN12CycleManager8MolCycleEEPS5_EEvT1_OT0_NS_15iterator_traitsIS9_E15difference_typeES9_
000000000037cdc4	sub	x24, x24, #0x8
000000000037cdc8	sub	x25, x25, #0x1
000000000037cdcc	cbnz	x25, 0x37cdb0
000000000037cdd0	mov	x24, x22
000000000037cdd4	cmp	x22, x21
000000000037cdd8	b.eq	0x37ce24
000000000037cddc	mov	x27, x22
000000000037cde0	ldr	x24, [x27]
000000000037cde4	ldr	x25, [x20]
000000000037cde8	mov	x0, x24
000000000037cdec	mov	x1, x25
000000000037cdf0	bl	__ZNK12CycleManager8MolCycle9CompareToERKS0_
000000000037cdf4	tbz	w0, #0x1f, 0x37ce14
000000000037cdf8	str	x25, [x27]
000000000037cdfc	str	x24, [x20]
000000000037ce00	mov	x0, x20
000000000037ce04	mov	x1, x19
000000000037ce08	mov	x2, x23
000000000037ce0c	mov	x3, x20
000000000037ce10	bl	__ZNSt3__111__sift_downB8ue170006INS_17_ClassicAlgPolicyER9CompareToIPN12CycleManager8MolCycleEEPS5_EEvT1_OT0_NS_15iterator_traitsIS9_E15difference_typeES9_
000000000037ce14	add	x27, x27, #0x8
000000000037ce18	cmp	x27, x21
000000000037ce1c	b.ne	0x37cde0
000000000037ce20	mov	x24, x21
000000000037ce24	cmp	x26, #0x9
000000000037ce28	b.lt	0x37ce90
000000000037ce2c	lsr	x21, x26, #3
000000000037ce30	sub	x22, x22, #0x8
000000000037ce34	ldr	x23, [x20]
000000000037ce38	mov	x0, x20
000000000037ce3c	mov	x1, x19
000000000037ce40	mov	x2, x21
000000000037ce44	bl	__ZNSt3__117__floyd_sift_downB8ue170006INS_17_ClassicAlgPolicyER9CompareToIPN12CycleManager8MolCycleEEPS5_EET1_S9_OT0_NS_15iterator_traitsIS9_E15difference_typeE
000000000037ce48	mov	x1, x0
000000000037ce4c	cmp	x22, x0
000000000037ce50	b.eq	0x37ce78
000000000037ce54	ldr	x8, [x22]
000000000037ce58	str	x8, [x1], #0x8
000000000037ce5c	str	x23, [x22]
000000000037ce60	sub	x8, x1, x20
000000000037ce64	asr	x3, x8, #3
000000000037ce68	mov	x0, x20
000000000037ce6c	mov	x2, x19
000000000037ce70	bl	__ZNSt3__19__sift_upB8ue170006INS_17_ClassicAlgPolicyER9CompareToIPN12CycleManager8MolCycleEEPS5_EEvT1_S9_OT0_NS_15iterator_traitsIS9_E15difference_typeE
000000000037ce74	b	0x37ce7c
000000000037ce78	str	x23, [x1]
000000000037ce7c	sub	x8, x21, #0x1
000000000037ce80	sub	x22, x22, #0x8
000000000037ce84	cmp	x21, #0x2
000000000037ce88	mov	x21, x8
000000000037ce8c	b.gt	0x37ce34
000000000037ce90	mov	x21, x24
000000000037ce94	mov	x0, x21
000000000037ce98	ldp	x29, x30, [sp, #0x50]
000000000037ce9c	ldp	x20, x19, [sp, #0x40]
000000000037cea0	ldp	x22, x21, [sp, #0x30]
000000000037cea4	ldp	x24, x23, [sp, #0x20]
000000000037cea8	ldp	x26, x25, [sp, #0x10]
000000000037ceac	ldp	x28, x27, [sp], #0x60
000000000037ceb0	ret
```

### `CycleManager::MolCycle** std::__1::__partition_with_equals_on_left[abi:ue170006]<std::__1::_ClassicAlgPolicy, CycleManager::MolCycle**, CompareTo<CycleManager::MolCycle*>&>(CycleManager::MolCycle**, CycleManager::MolCycle**, CompareTo<CycleManager::MolCycle*>&)`

- **符号原名**：`__ZNSt3__131__partition_with_equals_on_leftB8ue170006INS_17_ClassicAlgPolicyEPPN12CycleManager8MolCycleER9CompareToIS4_EEET0_S9_S9_T1_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：63 行

```asm
000000000037c858	stp	x24, x23, [sp, #-0x40]!
000000000037c85c	stp	x22, x21, [sp, #0x10]
000000000037c860	stp	x20, x19, [sp, #0x20]
000000000037c864	stp	x29, x30, [sp, #0x30]
000000000037c868	add	x29, sp, #0x30
000000000037c86c	mov	x21, x1
000000000037c870	mov	x20, x0
000000000037c874	ldr	x19, [x0]
000000000037c878	ldur	x1, [x1, #-0x8]
000000000037c87c	mov	x0, x19
000000000037c880	bl	__ZNK12CycleManager8MolCycle9CompareToERKS0_
000000000037c884	tbnz	w0, #0x1f, 0x37c8b0
000000000037c888	add	x23, x20, #0x8
000000000037c88c	mov	x22, x23
000000000037c890	cmp	x23, x21
000000000037c894	b.hs	0x37c8c4
000000000037c898	mov	x23, x22
000000000037c89c	ldr	x1, [x23], #0x8
000000000037c8a0	mov	x0, x19
000000000037c8a4	bl	__ZNK12CycleManager8MolCycle9CompareToERKS0_
000000000037c8a8	tbz	w0, #0x1f, 0x37c88c
000000000037c8ac	b	0x37c8c4
000000000037c8b0	mov	x22, x20
000000000037c8b4	ldr	x1, [x22, #0x8]!
000000000037c8b8	mov	x0, x19
000000000037c8bc	bl	__ZNK12CycleManager8MolCycle9CompareToERKS0_
000000000037c8c0	tbz	w0, #0x1f, 0x37c8b4
000000000037c8c4	cmp	x22, x21
000000000037c8c8	b.hs	0x37c8dc
000000000037c8cc	ldr	x1, [x21, #-0x8]!
000000000037c8d0	mov	x0, x19
000000000037c8d4	bl	__ZNK12CycleManager8MolCycle9CompareToERKS0_
000000000037c8d8	tbnz	w0, #0x1f, 0x37c8cc
000000000037c8dc	cmp	x22, x21
000000000037c8e0	b.hs	0x37c924
000000000037c8e4	ldr	x23, [x22]
000000000037c8e8	ldr	x24, [x21]
000000000037c8ec	str	x24, [x22]
000000000037c8f0	str	x23, [x21]
000000000037c8f4	ldr	x23, [x22, #0x8]!
000000000037c8f8	mov	x0, x19
000000000037c8fc	mov	x1, x23
000000000037c900	bl	__ZNK12CycleManager8MolCycle9CompareToERKS0_
000000000037c904	tbz	w0, #0x1f, 0x37c8f4
000000000037c908	ldr	x24, [x21, #-0x8]!
000000000037c90c	mov	x0, x19
000000000037c910	mov	x1, x24
000000000037c914	bl	__ZNK12CycleManager8MolCycle9CompareToERKS0_
000000000037c918	tbnz	w0, #0x1f, 0x37c908
000000000037c91c	cmp	x22, x21
000000000037c920	b.lo	0x37c8ec
000000000037c924	sub	x8, x22, #0x8
000000000037c928	cmp	x8, x20
000000000037c92c	b.eq	0x37c938
000000000037c930	ldr	x8, [x8]
000000000037c934	str	x8, [x20]
000000000037c938	stur	x19, [x22, #-0x8]
000000000037c93c	mov	x0, x22
000000000037c940	ldp	x29, x30, [sp, #0x30]
000000000037c944	ldp	x20, x19, [sp, #0x20]
000000000037c948	ldp	x22, x21, [sp, #0x10]
000000000037c94c	ldp	x24, x23, [sp], #0x40
000000000037c950	ret
```

### `CycleManager::MolCycle** std::__1::__floyd_sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, CompareTo<CycleManager::MolCycle*>&, CycleManager::MolCycle**>(CycleManager::MolCycle**, CompareTo<CycleManager::MolCycle*>&, std::__1::iterator_traits<CycleManager::MolCycle**>::difference_type)`

- **符号原名**：`__ZNSt3__117__floyd_sift_downB8ue170006INS_17_ClassicAlgPolicyER9CompareToIPN12CycleManager8MolCycleEEPS5_EET1_S9_OT0_NS_15iterator_traitsIS9_E15difference_typeE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：48 行

```asm
000000000037d008	stp	x28, x27, [sp, #-0x60]!
000000000037d00c	stp	x26, x25, [sp, #0x10]
000000000037d010	stp	x24, x23, [sp, #0x20]
000000000037d014	stp	x22, x21, [sp, #0x30]
000000000037d018	stp	x20, x19, [sp, #0x40]
000000000037d01c	stp	x29, x30, [sp, #0x50]
000000000037d020	add	x29, sp, #0x50
000000000037d024	mov	x19, x2
000000000037d028	mov	x20, x0
000000000037d02c	mov	x8, #0x0
000000000037d030	sub	x9, x2, #0x2
000000000037d034	sub	x10, x2, #0x1
000000000037d038	cmp	x9, #0x0
000000000037d03c	csel	x9, x10, x9, lt
000000000037d040	asr	x24, x9, #1
000000000037d044	add	x9, x20, x8, lsl #3
000000000037d048	add	x21, x9, #0x8
000000000037d04c	lsl	x9, x8, #1
000000000037d050	mov	w25, #0x1
000000000037d054	bfi	x25, x8, #1, #63
000000000037d058	add	x26, x9, #0x2
000000000037d05c	cmp	x26, x19
000000000037d060	b.ge	0x37d090
000000000037d064	ldr	x22, [x21]
000000000037d068	mov	x27, x21
000000000037d06c	ldr	x23, [x27, #0x8]!
000000000037d070	mov	x0, x22
000000000037d074	mov	x1, x23
000000000037d078	bl	__ZNK12CycleManager8MolCycle9CompareToERKS0_
000000000037d07c	cmp	w0, #0x0
000000000037d080	csel	x9, x23, x22, lt
000000000037d084	csel	x21, x27, x21, lt
000000000037d088	csel	x8, x26, x25, lt
000000000037d08c	b	0x37d098
000000000037d090	ldr	x9, [x21]
000000000037d094	mov	x8, x25
000000000037d098	str	x9, [x20]
000000000037d09c	mov	x20, x21
000000000037d0a0	cmp	x8, x24
000000000037d0a4	b.le	0x37d044
000000000037d0a8	mov	x0, x21
000000000037d0ac	ldp	x29, x30, [sp, #0x50]
000000000037d0b0	ldp	x20, x19, [sp, #0x40]
000000000037d0b4	ldp	x22, x21, [sp, #0x30]
000000000037d0b8	ldp	x24, x23, [sp, #0x20]
000000000037d0bc	ldp	x26, x25, [sp, #0x10]
000000000037d0c0	ldp	x28, x27, [sp], #0x60
000000000037d0c4	ret
```

### `CycleManager::~CycleManager()`

- **符号原名**：`__ZN12CycleManagerD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
0000000000379dcc	stp	x22, x21, [sp, #-0x30]!
0000000000379dd0	stp	x20, x19, [sp, #0x10]
0000000000379dd4	stp	x29, x30, [sp, #0x20]
0000000000379dd8	add	x29, sp, #0x20
0000000000379ddc	mov	x19, x0
0000000000379de0	ldp	x0, x8, [x0, #0x8]
0000000000379de4	cmp	x8, x0
0000000000379de8	b.eq	0x379e44
0000000000379dec	mov	x21, #0x0
0000000000379df0	ldr	x20, [x0, x21, lsl #3]
0000000000379df4	cbz	x20, 0x379e14
0000000000379df8	ldr	x0, [x20]
0000000000379dfc	cbz	x0, 0x379e08
0000000000379e00	str	x0, [x20, #0x8]
0000000000379e04	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000379e08	mov	x0, x20
0000000000379e0c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000379e10	ldp	x0, x8, [x19, #0x8]
0000000000379e14	add	w21, w21, #0x1
0000000000379e18	sub	x9, x8, x0
0000000000379e1c	cmp	x21, x9, asr #3
0000000000379e20	b.lo	0x379df0
0000000000379e24	cbz	x0, 0x379e30
0000000000379e28	str	x0, [x19, #0x10]
0000000000379e2c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000379e30	mov	x0, x19
0000000000379e34	ldp	x29, x30, [sp, #0x20]
0000000000379e38	ldp	x20, x19, [sp, #0x10]
0000000000379e3c	ldp	x22, x21, [sp], #0x30
0000000000379e40	ret
0000000000379e44	mov	x0, x8
0000000000379e48	cbnz	x0, 0x379e28
0000000000379e4c	b	0x379e30
```

### `CycleManager::MolCycle::Equals(CycleManager::MolCycle const&) const`

- **符号原名**：`__ZNK12CycleManager8MolCycle6EqualsERKS0_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
0000000000379cf4	ldp	x8, x9, [x0]
0000000000379cf8	sub	x10, x9, x8
0000000000379cfc	lsr	x11, x10, #2
0000000000379d00	ldp	x9, x12, [x1]
0000000000379d04	sub	x12, x12, x9
0000000000379d08	lsr	x12, x12, #2
0000000000379d0c	cmp	w11, w12
0000000000379d10	b.ne	0x379d64
0000000000379d14	cmp	w11, #0x1
0000000000379d18	b.lt	0x379d6c
0000000000379d1c	ldr	w11, [x8]
0000000000379d20	ldr	w12, [x9]
0000000000379d24	cmp	w11, w12
0000000000379d28	b.ne	0x379d64
0000000000379d2c	sbfx	x11, x10, #2, #32
0000000000379d30	ubfx	x10, x10, #2, #32
0000000000379d34	mov	w13, #0x1
0000000000379d38	mov	x12, x13
0000000000379d3c	cmp	x10, x13
0000000000379d40	b.eq	0x379d58
0000000000379d44	ldr	w14, [x8, x12, lsl #2]
0000000000379d48	ldr	w15, [x9, x12, lsl #2]
0000000000379d4c	add	x13, x12, #0x1
0000000000379d50	cmp	w14, w15
0000000000379d54	b.eq	0x379d38
0000000000379d58	cmp	x12, x11
0000000000379d5c	cset	w0, ge
0000000000379d60	ret
0000000000379d64	mov	w0, #0x0
0000000000379d68	ret
0000000000379d6c	mov	w0, #0x1
0000000000379d70	ret
```

### `CycleManager::FindSmallestCycle(int) const`

- **符号原名**：`__ZNK12CycleManager17FindSmallestCycleEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
000000000037a2ac	ldp	x8, x9, [x0, #0x8]
000000000037a2b0	subs	x9, x9, x8
000000000037a2b4	b.eq	0x37a320
000000000037a2b8	mov	x0, #0x0
000000000037a2bc	asr	x9, x9, #3
000000000037a2c0	ldr	x10, [x8, x0, lsl #3]
000000000037a2c4	ldp	x10, x11, [x10]
000000000037a2c8	sub	x12, x11, x10
000000000037a2cc	lsr	x11, x12, #2
000000000037a2d0	cmp	w11, #0x1
000000000037a2d4	b.lt	0x37a314
000000000037a2d8	ldr	w11, [x10]
000000000037a2dc	cmp	w11, w1
000000000037a2e0	b.eq	0x37a324
000000000037a2e4	sbfx	x11, x12, #2, #32
000000000037a2e8	ubfx	x12, x12, #2, #32
000000000037a2ec	mov	w14, #0x1
000000000037a2f0	mov	x13, x14
000000000037a2f4	cmp	x12, x14
000000000037a2f8	b.eq	0x37a30c
000000000037a2fc	ldr	w15, [x10, x13, lsl #2]
000000000037a300	add	x14, x13, #0x1
000000000037a304	cmp	w15, w1
000000000037a308	b.ne	0x37a2f0
000000000037a30c	cmp	x13, x11
000000000037a310	b.lt	0x37a324
000000000037a314	add	w0, w0, #0x1
000000000037a318	cmp	x9, x0
000000000037a31c	b.hi	0x37a2c0
000000000037a320	mov	w0, #-0x1
000000000037a324	ret
```

### `CycleManager::MolCycle::Find(int, std::__1::vector<int, std::__1::allocator<int>>&) const`

- **符号原名**：`__ZNK12CycleManager8MolCycle4FindEiRNSt3__16vectorIiNS1_9allocatorIiEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
0000000000379c2c	ldp	x8, x10, [x0]
0000000000379c30	sub	x9, x10, x8
0000000000379c34	lsr	x11, x9, #2
0000000000379c38	cmp	w11, w1
0000000000379c3c	b.ne	0x379c80
0000000000379c40	cmp	x10, x8
0000000000379c44	b.eq	0x379c88
0000000000379c48	mov	x11, #0x0
0000000000379c4c	asr	x9, x9, #2
0000000000379c50	ldr	x10, [x2]
0000000000379c54	mov	w12, #0x1
0000000000379c58	ldrsw	x11, [x8, x11, lsl #2]
0000000000379c5c	ldr	w13, [x10, x11, lsl #2]
0000000000379c60	cmp	w13, #0x0
0000000000379c64	cset	w0, ne
0000000000379c68	mov	w11, w12
0000000000379c6c	add	w12, w12, #0x1
0000000000379c70	cmp	w13, #0x0
0000000000379c74	ccmp	x9, x11, #0x0, ne
0000000000379c78	b.hi	0x379c58
0000000000379c7c	ret
0000000000379c80	mov	w0, #0x0
0000000000379c84	ret
0000000000379c88	mov	w0, #0x1
0000000000379c8c	ret
```

### `CycleManager::MolCycle::Contains(int) const`

- **符号原名**：`__ZNK12CycleManager8MolCycle8ContainsEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
0000000000379c90	ldp	x8, x9, [x0]
0000000000379c94	sub	x10, x9, x8
0000000000379c98	lsr	x9, x10, #2
0000000000379c9c	cmp	w9, #0x1
0000000000379ca0	b.lt	0x379cb8
0000000000379ca4	ldr	w9, [x8]
0000000000379ca8	cmp	w9, w1
0000000000379cac	b.ne	0x379cc0
0000000000379cb0	mov	w0, #0x1
0000000000379cb4	ret
0000000000379cb8	mov	w0, #0x0
0000000000379cbc	ret
0000000000379cc0	sbfx	x9, x10, #2, #32
0000000000379cc4	ubfx	x10, x10, #2, #32
0000000000379cc8	mov	w12, #0x1
0000000000379ccc	mov	x11, x12
0000000000379cd0	cmp	x10, x12
0000000000379cd4	b.eq	0x379ce8
0000000000379cd8	ldr	w13, [x8, x11, lsl #2]
0000000000379cdc	add	x12, x11, #0x1
0000000000379ce0	cmp	w13, w1
0000000000379ce4	b.ne	0x379ccc
0000000000379ce8	cmp	x11, x9
0000000000379cec	cset	w0, lt
0000000000379cf0	ret
```

### `CycleManager::FindCycle(CycleManager::MolCycle const&)`

- **符号原名**：`__ZN12CycleManager9FindCycleERKNS_8MolCycleE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
0000000000379e54	stp	x22, x21, [sp, #-0x30]!
0000000000379e58	stp	x20, x19, [sp, #0x10]
0000000000379e5c	stp	x29, x30, [sp, #0x20]
0000000000379e60	add	x29, sp, #0x20
0000000000379e64	ldp	x21, x8, [x0, #0x8]
0000000000379e68	subs	x8, x8, x21
0000000000379e6c	b.eq	0x379e98
0000000000379e70	mov	x20, x1
0000000000379e74	mov	x19, #0x0
0000000000379e78	asr	x22, x8, #3
0000000000379e7c	ldr	x0, [x21, x19, lsl #3]
0000000000379e80	mov	x1, x20
0000000000379e84	bl	__ZNK12CycleManager8MolCycle6EqualsERKS0_
0000000000379e88	tbnz	w0, #0x0, 0x379e9c
0000000000379e8c	add	w19, w19, #0x1
0000000000379e90	cmp	x22, x19
0000000000379e94	b.hi	0x379e7c
0000000000379e98	mov	w19, #-0x1
0000000000379e9c	mov	x0, x19
0000000000379ea0	ldp	x29, x30, [sp, #0x20]
0000000000379ea4	ldp	x20, x19, [sp, #0x10]
0000000000379ea8	ldp	x22, x21, [sp], #0x30
0000000000379eac	ret
```

### `CycleManager::MolCycle::CompareTo(CycleManager::MolCycle const&) const`

- **符号原名**：`__ZNK12CycleManager8MolCycle9CompareToERKS0_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
0000000000379d74	ldp	x8, x9, [x0]
0000000000379d78	sub	x10, x9, x8
0000000000379d7c	lsr	x11, x10, #2
0000000000379d80	ldp	x9, x12, [x1]
0000000000379d84	sub	x12, x12, x9
0000000000379d88	lsr	x12, x12, #2
0000000000379d8c	subs	w0, w11, w12
0000000000379d90	b.eq	0x379d98
0000000000379d94	ret
0000000000379d98	cmp	w11, #0x1
0000000000379d9c	b.lt	0x379dc4
0000000000379da0	ubfx	x10, x10, #2, #32
0000000000379da4	ldr	w11, [x8]
0000000000379da8	ldr	w12, [x9]
0000000000379dac	subs	w0, w11, w12
0000000000379db0	b.ne	0x379d94
0000000000379db4	add	x8, x8, #0x4
0000000000379db8	add	x9, x9, #0x4
0000000000379dbc	subs	x10, x10, #0x1
0000000000379dc0	b.ne	0x379da4
0000000000379dc4	mov	w0, #0x0
0000000000379dc8	ret
```

### `CycleManager::SortCycles()`

- **符号原名**：`__ZN12CycleManager10SortCyclesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
000000000037a050	sub	sp, sp, #0x20
000000000037a054	stp	x29, x30, [sp, #0x10]
000000000037a058	add	x29, sp, #0x10
000000000037a05c	ldp	x8, x1, [x0, #0x8]
000000000037a060	subs	x9, x1, x8
000000000037a064	asr	x9, x9, #3
000000000037a068	clz	x9, x9
000000000037a06c	mov	w10, #0x7e
000000000037a070	sub	x9, x10, x9, lsl #1
000000000037a074	cmp	x1, x8
000000000037a078	csel	x3, xzr, x9, eq
000000000037a07c	add	x2, sp, #0x8
000000000037a080	mov	x0, x8
000000000037a084	mov	w4, #0x1
000000000037a088	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyER9CompareToIPN12CycleManager8MolCycleEEPS5_Lb0EEEvT1_S9_T0_NS_15iterator_traitsIS9_E15difference_typeEb
000000000037a08c	ldp	x29, x30, [sp, #0x10]
000000000037a090	add	sp, sp, #0x20
000000000037a094	ret
```

### `CycleManager::MolCycle::FindStart(int, std::__1::vector<int, std::__1::allocator<int>>&)`

- **符号原名**：`__ZN12CycleManager8MolCycle9FindStartEiRNSt3__16vectorIiNS1_9allocatorIiEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
0000000000379934	ldp	x9, x10, [x1]
0000000000379938	subs	x10, x10, x9
000000000037993c	b.eq	0x379964
0000000000379940	mov	x8, x0
0000000000379944	mov	x0, #0x0
0000000000379948	asr	x10, x10, #2
000000000037994c	ldr	w11, [x9, x0, lsl #2]
0000000000379950	cmp	w11, w8
0000000000379954	b.eq	0x379968
0000000000379958	add	w0, w0, #0x1
000000000037995c	cmp	x10, x0
0000000000379960	b.hi	0x37994c
0000000000379964	mov	w0, #-0x1
0000000000379968	ret
```

