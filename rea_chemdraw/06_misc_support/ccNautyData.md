# 类反汇编规范：`ccNautyData`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：12

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccNautyData::Init()` | 14 | Medium |
| `ccNautyData::Resize()` | 47 | Complex |
| `ccNautyData::Clear()` | 28 | Medium |
| `ccNautyData::ResetPtn()` | 14 | Medium |
| `ccNautyData::CreateNautyInputs()` | 11 | Medium |
| `ccNautyData::NautyBaseVectorsProduction()` | 72 | Complex |
| `ccNautyData::NautyColorAndLabelProduction()` | 67 | Complex |
| `ccNautyData::PtnVecProduction()` | 24 | Medium |
| `ccNautyData::NautyColorProduction()` | 382 | Complex |
| `ccNautyData::Dump(std::__1::basic_ostream<char, std::__1::char_traits<char>>&)` | 157 | Complex |
| `ccNautyData::ccNautyData(ccMolecule const&, ccMolecule const&, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>> const&, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>> const&)` | 40 | Complex |
| `ccNautyData::~ccNautyData()` | 20 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccNautyData::NautyColorProduction()`

- **符号原名**：`__ZN11ccNautyData20NautyColorProductionEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：382 行

```asm
000000000004a998	sub	sp, sp, #0x170
000000000004a99c	stp	x28, x27, [sp, #0x110]
000000000004a9a0	stp	x26, x25, [sp, #0x120]
000000000004a9a4	stp	x24, x23, [sp, #0x130]
000000000004a9a8	stp	x22, x21, [sp, #0x140]
000000000004a9ac	stp	x20, x19, [sp, #0x150]
000000000004a9b0	stp	x29, x30, [sp, #0x160]
000000000004a9b4	add	x29, sp, #0x160
000000000004a9b8	mov	x19, x0
000000000004a9bc	ldr	x0, [x0, #0x8]
000000000004a9c0	bl	__ZNK10ccMolecule18GetAromaticityInfoEv
000000000004a9c4	str	x0, [sp, #0x28]
000000000004a9c8	ldr	x0, [x19, #0x8]
000000000004a9cc	ldr	x8, [x0]
000000000004a9d0	ldr	x8, [x8, #0x130]
000000000004a9d4	blr	x8
000000000004a9d8	mov	x25, x0
000000000004a9dc	ldr	x0, [x19, #0x8]
000000000004a9e0	ldr	x8, [x0]
000000000004a9e4	ldr	x8, [x8, #0x138]
000000000004a9e8	blr	x8
000000000004a9ec	str	w0, [sp, #0x38]
000000000004a9f0	add	x0, x19, #0x68
000000000004a9f4	ldrsw	x1, [x19, #0x44]
000000000004a9f8	str	x0, [sp, #0x30]
000000000004a9fc	bl	__ZNSt3__16vectorIjNS_9allocatorIjEEE6resizeEm
000000000004aa00	ldr	w8, [x19, #0x40]
000000000004aa04	cmp	w8, #0x1
000000000004aa08	b.lt	0x4aef4
000000000004aa0c	mov	x23, #0x0
000000000004aa10	add	x9, x19, #0x18
000000000004aa14	add	x8, x19, #0x30
000000000004aa18	str	x8, [sp, #0x20]
000000000004aa1c	sxtw	x8, w25
000000000004aa20	stp	x9, x8, [sp, #0x8]
000000000004aa24	ldr	x0, [x19]
000000000004aa28	ldr	x8, [x0]
000000000004aa2c	ldr	x8, [x8, #0x198]
000000000004aa30	mov	x1, x23
000000000004aa34	blr	x8
000000000004aa38	mov	x21, x0
000000000004aa3c	ldr	w8, [x0, #0x14]
000000000004aa40	lsl	x20, x8, #56
000000000004aa44	ldrh	w9, [x0, #0x38]
000000000004aa48	cbz	w9, 0x4aa84
000000000004aa4c	sub	w8, w8, #0x1
000000000004aa50	cmp	w8, #0x75
000000000004aa54	b.hi	0x4aa84
000000000004aa58	mov	x0, x21
000000000004aa5c	bl	__Z13ccGetMassDiffRK6ccAtom
000000000004aa60	cmn	w0, #0x10
000000000004aa64	mov	w8, #-0x10
000000000004aa68	csel	w8, w0, w8, gt
000000000004aa6c	cmp	w8, #0xf
000000000004aa70	mov	w9, #0xf
000000000004aa74	csel	w8, w8, w9, lt
000000000004aa78	mov	x9, #0x80000000000000
000000000004aa7c	add	x8, x9, x8, lsl #51
000000000004aa80	orr	x20, x8, x20
000000000004aa84	ldr	w8, [x21, #0x30]
000000000004aa88	cmn	w8, #0x20
000000000004aa8c	mov	w9, #-0x20
000000000004aa90	csel	w9, w8, w9, gt
000000000004aa94	cmp	w9, #0x1f
000000000004aa98	mov	w10, #0x1f
000000000004aa9c	csel	w9, w9, w10, lt
000000000004aaa0	add	w9, w9, #0x20
000000000004aaa4	orr	x9, x20, x9, lsl #44
000000000004aaa8	cmp	w8, #0x0
000000000004aaac	csel	x20, x20, x9, eq
000000000004aab0	ldr	x8, [sp, #0x10]
000000000004aab4	cmp	x23, x8
000000000004aab8	b.ge	0x4ab38
000000000004aabc	ldr	x0, [sp, #0x28]
000000000004aac0	mov	x1, x23
000000000004aac4	bl	__ZNK17ccAromaticityInfo14IsAtomAromaticEi
000000000004aac8	orr	x8, x20, #0x4000000000000
000000000004aacc	cmp	w0, #0x0
000000000004aad0	csel	x20, x8, x20, ne
000000000004aad4	ldr	x12, [sp, #0x8]
000000000004aad8	ldr	x9, [x12]
000000000004aadc	cbz	x9, 0x4ab38
000000000004aae0	mov	x8, x12
000000000004aae4	ldrsw	x10, [x9, #0x1c]
000000000004aae8	add	x11, x9, #0x8
000000000004aaec	cmp	x23, x10
000000000004aaf0	csel	x10, x11, x9, gt
000000000004aaf4	csel	x8, x8, x9, gt
000000000004aaf8	ldr	x9, [x10]
000000000004aafc	cbnz	x9, 0x4aae4
000000000004ab00	cmp	x8, x12
000000000004ab04	b.eq	0x4ab38
000000000004ab08	ldrsw	x9, [x8, #0x1c]
000000000004ab0c	cmp	x23, x9
000000000004ab10	b.lt	0x4ab38
000000000004ab14	ldr	w9, [x21, #0x40]
000000000004ab18	sub	w9, w9, #0x3
000000000004ab1c	cmp	w9, #0x2
000000000004ab20	b.lo	0x4ab38
000000000004ab24	ldr	w8, [x8, #0x20]
000000000004ab28	and	w9, w8, #0xf
000000000004ab2c	orr	x9, x20, x9, lsl #40
000000000004ab30	cmp	w8, #0x0
000000000004ab34	csel	x20, x20, x9, eq
000000000004ab38	ldr	x0, [x19]
000000000004ab3c	add	x8, sp, #0xb0
000000000004ab40	mov	x1, x23
000000000004ab44	bl	__ZNK10ccMolecule8Alpha_ABEi
000000000004ab48	ldr	x0, [x19]
000000000004ab4c	add	x8, sp, #0x40
000000000004ab50	mov	x1, x23
000000000004ab54	bl	__ZNK10ccMolecule8Alpha_ABEi
000000000004ab58	ldr	w0, [sp, #0x94]
000000000004ab5c	tbz	w0, #0x1f, 0x4ab6c
000000000004ab60	add	x0, sp, #0x40
000000000004ab64	bl	__ZNK5ccSet14CountTotalBitsEv
000000000004ab68	str	w0, [sp, #0x94]
000000000004ab6c	str	x21, [sp, #0x18]
000000000004ab70	sxtw	x1, w0
000000000004ab74	str	wzr, [sp, #0x3c]
000000000004ab78	add	x0, sp, #0x98
000000000004ab7c	add	x2, sp, #0x3c
000000000004ab80	bl	__ZNSt3__16vectorIjNS_9allocatorIjEEEC2EmRKj
000000000004ab84	add	x0, sp, #0x40
000000000004ab88	bl	__ZN5ccSetD1Ev
000000000004ab8c	add	x0, sp, #0xb0
000000000004ab90	mov	w1, #-0x1
000000000004ab94	bl	__ZNK5ccSet7NextMemEi
000000000004ab98	mov	x25, x0
000000000004ab9c	cmn	w0, #0x1
000000000004aba0	b.eq	0x4ad80
000000000004aba4	mov	x27, #0x0
000000000004aba8	ldr	w8, [sp, #0x38]
000000000004abac	cmp	w25, w8
000000000004abb0	b.ge	0x4abd0
000000000004abb4	ldr	x0, [sp, #0x28]
000000000004abb8	mov	x1, x25
000000000004abbc	bl	__ZNK17ccAromaticityInfo14IsBondAromaticEi
000000000004abc0	mov	x26, x0
000000000004abc4	tbz	w0, #0x0, 0x4abe8
000000000004abc8	mov	w28, #0x0
000000000004abcc	b	0x4ac08
000000000004abd0	mov	w21, #0x0
000000000004abd4	mov	w28, #0x0
000000000004abd8	mov	w26, #0x0
000000000004abdc	mov	w22, #0x0
000000000004abe0	mov	w24, #0x0
000000000004abe4	b	0x4ac68
000000000004abe8	ldr	x0, [x19, #0x8]
000000000004abec	ldr	x8, [x0]
000000000004abf0	ldr	x8, [x8, #0x1a8]
000000000004abf4	mov	x1, x25
000000000004abf8	blr	x8
000000000004abfc	ldr	w8, [x0, #0x1c]
000000000004ac00	cmp	w8, #0x2
000000000004ac04	cset	w28, eq
000000000004ac08	ldr	x0, [x19, #0x8]
000000000004ac0c	ldr	x8, [x0]
000000000004ac10	ldr	x8, [x8, #0x1a8]
000000000004ac14	mov	x1, x25
000000000004ac18	blr	x8
000000000004ac1c	ldr	w8, [x0, #0x1c]
000000000004ac20	cmp	w8, #0x3
000000000004ac24	cset	w22, eq
000000000004ac28	ldr	x0, [x19, #0x8]
000000000004ac2c	ldr	x8, [x0]
000000000004ac30	ldr	x8, [x8, #0x1a8]
000000000004ac34	mov	x1, x25
000000000004ac38	blr	x8
000000000004ac3c	ldr	w21, [x0, #0x1c]
000000000004ac40	ldr	x0, [x19, #0x8]
000000000004ac44	ldr	x8, [x0]
000000000004ac48	ldr	x8, [x8, #0x1a8]
000000000004ac4c	mov	x1, x25
000000000004ac50	blr	x8
000000000004ac54	cmp	w21, #0x5
000000000004ac58	cset	w21, eq
000000000004ac5c	ldr	w8, [x0, #0x1c]
000000000004ac60	cmp	w8, #0x8
000000000004ac64	cset	w24, eq
000000000004ac68	ldr	x0, [x19]
000000000004ac6c	ldr	x8, [x0]
000000000004ac70	ldr	x8, [x8, #0x1a8]
000000000004ac74	mov	x1, x25
000000000004ac78	blr	x8
000000000004ac7c	cbz	w28, 0x4acc0
000000000004ac80	ldr	x12, [sp, #0x20]
000000000004ac84	ldr	x9, [x12]
000000000004ac88	cbz	x9, 0x4acc0
000000000004ac8c	mov	x8, x12
000000000004ac90	ldr	w10, [x9, #0x1c]
000000000004ac94	add	x11, x9, #0x8
000000000004ac98	cmp	w10, w25
000000000004ac9c	csel	x10, x11, x9, lt
000000000004aca0	csel	x8, x8, x9, lt
000000000004aca4	ldr	x9, [x10]
000000000004aca8	cbnz	x9, 0x4ac90
000000000004acac	cmp	x8, x12
000000000004acb0	b.eq	0x4acc0
000000000004acb4	ldr	w9, [x8, #0x1c]
000000000004acb8	cmp	w25, w9
000000000004acbc	b.ge	0x4ad78
000000000004acc0	mov	w8, #0x0
000000000004acc4	ldr	x9, [sp, #0x98]
000000000004acc8	orr	w11, w28, w22
000000000004accc	orr	w10, w26, w11
000000000004acd0	tbnz	w10, #0x0, 0x4acf4
000000000004acd4	ldr	w12, [x0, #0x28]
000000000004acd8	tbnz	w12, #0x6, 0x4acf4
000000000004acdc	cbz	w8, 0x4ad28
000000000004ace0	ubfiz	w8, w8, #4, #3
000000000004ace4	ldr	w10, [x9, x27, lsl #2]
000000000004ace8	orr	w8, w10, w8
000000000004acec	str	w8, [x9, x27, lsl #2]
000000000004acf0	b	0x4ad2c
000000000004acf4	cmp	w28, #0x0
000000000004acf8	mov	w12, #0x1
000000000004acfc	cinc	w12, w12, eq
000000000004ad00	cmp	w11, #0x0
000000000004ad04	mov	w11, #0x4
000000000004ad08	csel	w11, w12, w11, ne
000000000004ad0c	cmp	w10, #0x0
000000000004ad10	mov	w10, #0x8
000000000004ad14	csel	w10, w11, w10, ne
000000000004ad18	ldr	w11, [x9, x27, lsl #2]
000000000004ad1c	orr	w10, w11, w10
000000000004ad20	str	w10, [x9, x27, lsl #2]
000000000004ad24	cbnz	w8, 0x4ace0
000000000004ad28	ldr	w8, [x9, x27, lsl #2]
000000000004ad2c	ldr	x9, [sp, #0x30]
000000000004ad30	ldr	x9, [x9]
000000000004ad34	orr	w10, w21, w24
000000000004ad38	cmp	w21, #0x0
000000000004ad3c	mov	w11, #0x20000
000000000004ad40	mov	w12, #0x10000
000000000004ad44	csel	w11, w12, w11, ne
000000000004ad48	cmp	w10, #0x0
000000000004ad4c	csel	w10, w11, wzr, ne
000000000004ad50	orr	w8, w8, w10
000000000004ad54	str	w8, [x9, w25, sxtw #2]
000000000004ad58	add	x0, sp, #0xb0
000000000004ad5c	mov	x1, x25
000000000004ad60	bl	__ZNK5ccSet7NextMemEi
000000000004ad64	mov	x25, x0
000000000004ad68	add	x27, x27, #0x1
000000000004ad6c	cmn	w0, #0x1
000000000004ad70	b.ne	0x4aba8
000000000004ad74	b	0x4ad80
000000000004ad78	ldr	w8, [x8, #0x20]
000000000004ad7c	b	0x4acc4
; ... (truncated 132 instructions)
```

### `ccNautyData::Dump(std::__1::basic_ostream<char, std::__1::char_traits<char>>&)`

- **符号原名**：`__ZN11ccNautyData4DumpERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：157 行

```asm
000000000004b034	sub	sp, sp, #0x60
000000000004b038	stp	x24, x23, [sp, #0x20]
000000000004b03c	stp	x22, x21, [sp, #0x30]
000000000004b040	stp	x20, x19, [sp, #0x40]
000000000004b044	stp	x29, x30, [sp, #0x50]
000000000004b048	add	x29, sp, #0x50
000000000004b04c	mov	x19, x1
000000000004b050	mov	x20, x0
000000000004b054	adrp	x1, 2251 ; 0x916000
000000000004b058	add	x1, x1, #0x16f ; literal pool for: "d:    "
000000000004b05c	mov	x0, sp
000000000004b060	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000004b064	ldr	w1, [x20, #0x40]
000000000004b068	ldr	x2, [x20, #0x98]
000000000004b06c	mov	x0, sp
000000000004b070	mov	x3, x19
000000000004b074	bl	__ZN12_GLOBAL__N_17DumpVecIiEEvRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEiPT_RNS1_13basic_ostreamIcS4_EE
000000000004b078	ldrsb	w8, [sp, #0x17]
000000000004b07c	tbz	w8, #0x1f, 0x4b088
000000000004b080	ldr	x0, [sp]
000000000004b084	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004b088	adrp	x1, 2251 ; 0x916000
000000000004b08c	add	x1, x1, #0x176 ; literal pool for: "v:    "
000000000004b090	mov	x23, sp
000000000004b094	mov	x0, sp
000000000004b098	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000004b09c	ldr	w21, [x20, #0x40]
000000000004b0a0	ldr	x22, [x20, #0x88]
000000000004b0a4	ldrb	w8, [sp, #0x17]
000000000004b0a8	sxtb	w9, w8
000000000004b0ac	ldp	x10, x11, [sp]
000000000004b0b0	cmp	w9, #0x0
000000000004b0b4	csel	x1, x10, x23, lt
000000000004b0b8	csel	x2, x11, x8, lt
000000000004b0bc	mov	x0, x19
000000000004b0c0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000004b0c4	adrp	x1, 2251 ; 0x916000
000000000004b0c8	add	x1, x1, #0x19d ; literal pool for: ": "
000000000004b0cc	mov	w2, #0x2
000000000004b0d0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000004b0d4	cmp	w21, #0x1
000000000004b0d8	b.lt	0x4b118
000000000004b0dc	mov	x23, #0x0
000000000004b0e0	lsl	x24, x21, #3
000000000004b0e4	adrp	x21, 2250 ; 0x915000
000000000004b0e8	add	x21, x21, #0x8d3 ; literal pool for: ", "
000000000004b0ec	cbz	x23, 0x4b100
000000000004b0f0	mov	x0, x19
000000000004b0f4	mov	x1, x21
000000000004b0f8	mov	w2, #0x2
000000000004b0fc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000004b100	ldr	x1, [x22, x23]
000000000004b104	mov	x0, x19
000000000004b108	bl	0x888fa4 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
000000000004b10c	add	x23, x23, #0x8
000000000004b110	cmp	x24, x23
000000000004b114	b.ne	0x4b0ec
000000000004b118	ldr	x8, [x19]
000000000004b11c	ldur	x8, [x8, #-0x18]
000000000004b120	add	x0, x19, x8
000000000004b124	add	x8, sp, #0x18
000000000004b128	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000004b12c	adrp	x1, 2393 ; 0x9a4000
000000000004b130	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000004b134	add	x0, sp, #0x18
000000000004b138	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000004b13c	ldr	x8, [x0]
000000000004b140	ldr	x8, [x8, #0x38]
000000000004b144	mov	w1, #0xa
000000000004b148	blr	x8
000000000004b14c	mov	x21, x0
000000000004b150	add	x0, sp, #0x18
000000000004b154	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000004b158	mov	x0, x19
000000000004b15c	mov	x1, x21
000000000004b160	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000004b164	mov	x0, x19
000000000004b168	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000004b16c	ldrsb	w8, [sp, #0x17]
000000000004b170	tbz	w8, #0x1f, 0x4b17c
000000000004b174	ldr	x0, [sp]
000000000004b178	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004b17c	adrp	x1, 2251 ; 0x916000
000000000004b180	add	x1, x1, #0x17d ; literal pool for: "e:    "
000000000004b184	mov	x0, sp
000000000004b188	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000004b18c	ldr	w1, [x20, #0x44]
000000000004b190	ldr	x2, [x20, #0xa0]
000000000004b194	mov	x0, sp
000000000004b198	mov	x3, x19
000000000004b19c	bl	__ZN12_GLOBAL__N_17DumpVecIiEEvRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEiPT_RNS1_13basic_ostreamIcS4_EE
000000000004b1a0	ldrsb	w8, [sp, #0x17]
000000000004b1a4	tbz	w8, #0x1f, 0x4b1b0
000000000004b1a8	ldr	x0, [sp]
000000000004b1ac	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004b1b0	adrp	x1, 2251 ; 0x916000
000000000004b1b4	add	x1, x1, #0x184 ; literal pool for: "labels: "
000000000004b1b8	mov	x0, sp
000000000004b1bc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000004b1c0	ldr	w1, [x20, #0x40]
000000000004b1c4	ldr	x2, [x20, #0x48]
000000000004b1c8	mov	x0, sp
000000000004b1cc	mov	x3, x19
000000000004b1d0	bl	__ZN12_GLOBAL__N_17DumpVecIiEEvRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEiPT_RNS1_13basic_ostreamIcS4_EE
000000000004b1d4	ldrsb	w8, [sp, #0x17]
000000000004b1d8	tbz	w8, #0x1f, 0x4b1e4
000000000004b1dc	ldr	x0, [sp]
000000000004b1e0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004b1e4	adrp	x1, 2251 ; 0x916000
000000000004b1e8	add	x1, x1, #0x18d ; literal pool for: "orbits: "
000000000004b1ec	mov	x0, sp
000000000004b1f0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000004b1f4	ldr	w1, [x20, #0x40]
000000000004b1f8	ldr	x2, [x20, #0x58]
000000000004b1fc	mov	x0, sp
000000000004b200	mov	x3, x19
000000000004b204	bl	__ZN12_GLOBAL__N_17DumpVecIiEEvRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEiPT_RNS1_13basic_ostreamIcS4_EE
000000000004b208	ldrsb	w8, [sp, #0x17]
000000000004b20c	tbz	w8, #0x1f, 0x4b218
000000000004b210	ldr	x0, [sp]
000000000004b214	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004b218	adrp	x1, 2251 ; 0x916000
000000000004b21c	add	x1, x1, #0x196 ; literal pool for: "ptn:  "
000000000004b220	mov	x0, sp
000000000004b224	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000004b228	ldr	w1, [x20, #0x40]
000000000004b22c	ldr	x2, [x20, #0x50]
000000000004b230	mov	x0, sp
000000000004b234	mov	x3, x19
000000000004b238	bl	__ZN12_GLOBAL__N_17DumpVecIiEEvRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEiPT_RNS1_13basic_ostreamIcS4_EE
000000000004b23c	ldrsb	w8, [sp, #0x17]
000000000004b240	tbz	w8, #0x1f, 0x4b24c
000000000004b244	ldr	x0, [sp]
000000000004b248	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004b24c	ldp	x29, x30, [sp, #0x50]
000000000004b250	ldp	x20, x19, [sp, #0x40]
000000000004b254	ldp	x22, x21, [sp, #0x30]
000000000004b258	ldp	x24, x23, [sp, #0x20]
000000000004b25c	add	sp, sp, #0x60
000000000004b260	ret
000000000004b264	b	0x4b28c
000000000004b268	b	0x4b28c
000000000004b26c	b	0x4b28c
000000000004b270	b	0x4b28c
000000000004b274	b	0x4b28c
000000000004b278	mov	x19, x0
000000000004b27c	add	x0, sp, #0x18
000000000004b280	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000004b284	b	0x4b290
000000000004b288	b	0x4b28c
000000000004b28c	mov	x19, x0
000000000004b290	ldrsb	w8, [sp, #0x17]
000000000004b294	tbz	w8, #0x1f, 0x4b2a0
000000000004b298	ldr	x0, [sp]
000000000004b29c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004b2a0	mov	x0, x19
000000000004b2a4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccNautyData::NautyBaseVectorsProduction()`

- **符号原名**：`__ZN11ccNautyData26NautyBaseVectorsProductionEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：72 行

```asm
000000000004a70c	sub	sp, sp, #0x90
000000000004a710	stp	x22, x21, [sp, #0x60]
000000000004a714	stp	x20, x19, [sp, #0x70]
000000000004a718	stp	x29, x30, [sp, #0x80]
000000000004a71c	add	x29, sp, #0x80
000000000004a720	ldr	w8, [x0, #0x40]
000000000004a724	cmp	w8, #0x1
000000000004a728	b.lt	0x4a7fc
000000000004a72c	mov	x19, x0
000000000004a730	mov	x20, #0x0
000000000004a734	mov	w21, #0x0
000000000004a738	ldr	x0, [x19]
000000000004a73c	add	x8, sp, #0x8
000000000004a740	mov	x1, x20
000000000004a744	bl	__ZNK10ccMolecule8Alpha_ABEi
000000000004a748	ldr	w0, [sp, #0x5c]
000000000004a74c	tbz	w0, #0x1f, 0x4a75c
000000000004a750	add	x0, sp, #0x8
000000000004a754	bl	__ZNK5ccSet14CountTotalBitsEv
000000000004a758	str	w0, [sp, #0x5c]
000000000004a75c	ldr	x8, [x19, #0x98]
000000000004a760	str	w0, [x8, x20, lsl #2]
000000000004a764	add	x0, sp, #0x8
000000000004a768	bl	__ZN5ccSetD1Ev
000000000004a76c	ldr	x8, [x19, #0x88]
000000000004a770	cbz	x20, 0x4a790
000000000004a774	sub	x9, x20, #0x1
000000000004a778	ldr	x10, [x8, x9, lsl #3]
000000000004a77c	ldr	x11, [x19, #0x98]
000000000004a780	ldrsw	x9, [x11, x9, lsl #2]
000000000004a784	add	x9, x10, x9
000000000004a788	str	x9, [x8, x20, lsl #3]
000000000004a78c	b	0x4a794
000000000004a790	str	xzr, [x8]
000000000004a794	ldr	x0, [x19]
000000000004a798	add	x8, sp, #0x8
000000000004a79c	mov	x1, x20
000000000004a7a0	bl	__ZNK10ccMolecule8Alpha_AAEi
000000000004a7a4	add	x0, sp, #0x8
000000000004a7a8	mov	w1, #-0x1
000000000004a7ac	bl	__ZNK5ccSet7NextMemEi
000000000004a7b0	mov	x1, x0
000000000004a7b4	cmn	w1, #0x1
000000000004a7b8	b.eq	0x4a7e4
000000000004a7bc	sbfiz	x22, x21, #2, #32
000000000004a7c0	ldr	x8, [x19, #0xa0]
000000000004a7c4	str	w1, [x8, x22]
000000000004a7c8	add	x0, sp, #0x8
000000000004a7cc	bl	__ZNK5ccSet7NextMemEi
000000000004a7d0	mov	x1, x0
000000000004a7d4	add	x22, x22, #0x4
000000000004a7d8	add	w21, w21, #0x1
000000000004a7dc	cmn	w1, #0x1
000000000004a7e0	b.ne	0x4a7c0
000000000004a7e4	add	x0, sp, #0x8
000000000004a7e8	bl	__ZN5ccSetD1Ev
000000000004a7ec	add	x20, x20, #0x1
000000000004a7f0	ldrsw	x8, [x19, #0x40]
000000000004a7f4	cmp	x20, x8
000000000004a7f8	b.lt	0x4a738
000000000004a7fc	ldp	x29, x30, [sp, #0x80]
000000000004a800	ldp	x20, x19, [sp, #0x70]
000000000004a804	ldp	x22, x21, [sp, #0x60]
000000000004a808	add	sp, sp, #0x90
000000000004a80c	ret
000000000004a810	b	0x4a818
000000000004a814	b	0x4a818
000000000004a818	mov	x19, x0
000000000004a81c	add	x0, sp, #0x8
000000000004a820	bl	__ZN5ccSetD1Ev
000000000004a824	mov	x0, x19
000000000004a828	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccNautyData::NautyColorAndLabelProduction()`

- **符号原名**：`__ZN11ccNautyData28NautyColorAndLabelProductionEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：67 行

```asm
000000000004a82c	stp	x22, x21, [sp, #-0x30]!
000000000004a830	stp	x20, x19, [sp, #0x10]
000000000004a834	stp	x29, x30, [sp, #0x20]
000000000004a838	add	x29, sp, #0x20
000000000004a83c	mov	x19, x0
000000000004a840	bl	__ZN11ccNautyData20NautyColorProductionEv
000000000004a844	ldrsw	x22, [x19, #0x40]
000000000004a848	cbz	w22, 0x4a898
000000000004a84c	tbnz	w22, #0x1f, 0x4a934
000000000004a850	lsl	x21, x22, #4
000000000004a854	mov	x0, x21
000000000004a858	bl	0x889298 ; symbol stub for: __Znwm
000000000004a85c	mov	x20, x0
000000000004a860	mov	x1, x21
000000000004a864	bl	0x889454 ; symbol stub for: _bzero
000000000004a868	mov	x8, #0x0
000000000004a86c	ldr	x9, [x19, #0x60]
000000000004a870	and	x10, x22, #0xffffffff
000000000004a874	add	x11, x20, #0x8
000000000004a878	add	x1, x20, x22, lsl #4
000000000004a87c	ldr	x12, [x9, x8, lsl #3]
000000000004a880	stur	x12, [x11, #-0x8]
000000000004a884	str	w8, [x11], #0x10
000000000004a888	add	x8, x8, #0x1
000000000004a88c	cmp	x10, x8
000000000004a890	b.ne	0x4a87c
000000000004a894	b	0x4a8a0
000000000004a898	mov	x20, #0x0
000000000004a89c	mov	x1, #0x0
000000000004a8a0	subs	x8, x1, x20
000000000004a8a4	asr	x8, x8, #4
000000000004a8a8	clz	x8, x8
000000000004a8ac	mov	w9, #0x7e
000000000004a8b0	sub	x8, x9, x8, lsl #1
000000000004a8b4	cmp	x1, x20
000000000004a8b8	csel	x2, xzr, x8, eq
000000000004a8bc	mov	x0, x20
000000000004a8c0	mov	w3, #0x1
000000000004a8c4	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERNS_6__lessIvvEEPN12_GLOBAL__N_110ColorLabelELb0EEEvT1_S8_T0_NS_15iterator_traitsIS8_E15difference_typeEb
000000000004a8c8	ldr	w8, [x19, #0x40]
000000000004a8cc	cmp	w8, #0x1
000000000004a8d0	b.lt	0x4a90c
000000000004a8d4	mov	x8, #0x0
000000000004a8d8	ldr	x9, [x19, #0x48]
000000000004a8dc	ldr	x10, [x19, #0x60]
000000000004a8e0	add	x11, x20, #0x8
000000000004a8e4	ldr	w12, [x11]
000000000004a8e8	str	w12, [x9, x8, lsl #2]
000000000004a8ec	ldur	x12, [x11, #-0x8]
000000000004a8f0	str	x12, [x10, x8, lsl #3]
000000000004a8f4	add	x8, x8, #0x1
000000000004a8f8	ldrsw	x12, [x19, #0x40]
000000000004a8fc	add	x11, x11, #0x10
000000000004a900	cmp	x8, x12
000000000004a904	b.lt	0x4a8e4
000000000004a908	b	0x4a910
000000000004a90c	cbz	x20, 0x4a924
000000000004a910	mov	x0, x20
000000000004a914	ldp	x29, x30, [sp, #0x20]
000000000004a918	ldp	x20, x19, [sp, #0x10]
000000000004a91c	ldp	x22, x21, [sp], #0x30
000000000004a920	b	0x889280 ; symbol stub for: __ZdlPv
000000000004a924	ldp	x29, x30, [sp, #0x20]
000000000004a928	ldp	x20, x19, [sp, #0x10]
000000000004a92c	ldp	x22, x21, [sp], #0x30
000000000004a930	ret
000000000004a934	bl	__ZNKSt3__16vectorIN12_GLOBAL__N_110ColorLabelENS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
```

### `ccNautyData::Resize()`

- **符号原名**：`__ZN11ccNautyData6ResizeEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：47 行

```asm
000000000004a4b4	stp	x22, x21, [sp, #-0x30]!
000000000004a4b8	stp	x20, x19, [sp, #0x10]
000000000004a4bc	stp	x29, x30, [sp, #0x20]
000000000004a4c0	add	x29, sp, #0x20
000000000004a4c4	mov	x19, x0
000000000004a4c8	bl	__ZN11ccNautyData5ClearEv
000000000004a4cc	ldr	x0, [x19]
000000000004a4d0	ldr	x8, [x0]
000000000004a4d4	ldr	x8, [x8, #0x130]
000000000004a4d8	blr	x8
000000000004a4dc	str	w0, [x19, #0x40]
000000000004a4e0	cmp	w0, #0x1
000000000004a4e4	b.lt	0x4a560
000000000004a4e8	ldr	x0, [x19]
000000000004a4ec	ldr	x8, [x0]
000000000004a4f0	ldr	x8, [x8, #0x138]
000000000004a4f4	blr	x8
000000000004a4f8	lsl	w1, w0, #1
000000000004a4fc	str	w1, [x19, #0x44]
000000000004a500	ldr	w0, [x19, #0x40]
000000000004a504	add	x2, x19, #0x80
000000000004a508	bl	__ZN12_GLOBAL__N_111ResizeGraphEjjR11sparsegraph
000000000004a50c	ldp	w0, w1, [x19, #0x40]
000000000004a510	add	x2, x19, #0xd0
000000000004a514	bl	__ZN12_GLOBAL__N_111ResizeGraphEjjR11sparsegraph
000000000004a518	ldrsw	x8, [x19, #0x40]
000000000004a51c	lsl	x9, x8, #2
000000000004a520	cmp	w8, #0x0
000000000004a524	csinv	x20, x9, xzr, ge
000000000004a528	lsl	x8, x8, #3
000000000004a52c	csinv	x21, x8, xzr, ge
000000000004a530	mov	x0, x20
000000000004a534	bl	0x88928c ; symbol stub for: __Znam
000000000004a538	str	x0, [x19, #0x48]
000000000004a53c	mov	x0, x20
000000000004a540	bl	0x88928c ; symbol stub for: __Znam
000000000004a544	str	x0, [x19, #0x50]
000000000004a548	mov	x0, x21
000000000004a54c	bl	0x88928c ; symbol stub for: __Znam
000000000004a550	str	x0, [x19, #0x60]
000000000004a554	mov	x0, x20
000000000004a558	bl	0x88928c ; symbol stub for: __Znam
000000000004a55c	str	x0, [x19, #0x58]
000000000004a560	ldp	x29, x30, [sp, #0x20]
000000000004a564	ldp	x20, x19, [sp, #0x10]
000000000004a568	ldp	x22, x21, [sp], #0x30
000000000004a56c	ret
```

### `ccNautyData::ccNautyData(ccMolecule const&, ccMolecule const&, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>> const&, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>> const&)`

- **符号原名**：`__ZN11ccNautyDataC2ERK10ccMoleculeS2_RKNSt3__13mapIiiNS3_4lessIiEENS3_9allocatorINS3_4pairIKiiEEEEEESE_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：40 行

```asm
00000000006c40a4	stp	x22, x21, [sp, #-0x30]!
00000000006c40a8	stp	x20, x19, [sp, #0x10]
00000000006c40ac	stp	x29, x30, [sp, #0x20]
00000000006c40b0	add	x29, sp, #0x20
00000000006c40b4	mov	x22, x4
00000000006c40b8	mov	x19, x0
00000000006c40bc	stp	x1, x2, [x0]
00000000006c40c0	add	x20, x0, #0x10
00000000006c40c4	mov	x0, x20
00000000006c40c8	mov	x1, x3
00000000006c40cc	bl	__ZNSt3__13mapIiiNS_4lessIiEENS_9allocatorINS_4pairIKiiEEEEEC2B8ue170006ERKS8_
00000000006c40d0	add	x21, x19, #0x28
00000000006c40d4	mov	x0, x21
00000000006c40d8	mov	x1, x22
00000000006c40dc	bl	__ZNSt3__13mapIiiNS_4lessIiEENS_9allocatorINS_4pairIKiiEEEEEC2B8ue170006ERKS8_
00000000006c40e0	movi.2d	v0, #0000000000000000
00000000006c40e4	stp	q0, q0, [x19, #0x60]
00000000006c40e8	stp	q0, q0, [x19, #0x40]
00000000006c40ec	mov	x0, x19
00000000006c40f0	bl	__ZN11ccNautyData4InitEv
00000000006c40f4	mov	x0, x19
00000000006c40f8	ldp	x29, x30, [sp, #0x20]
00000000006c40fc	ldp	x20, x19, [sp, #0x10]
00000000006c4100	ldp	x22, x21, [sp], #0x30
00000000006c4104	ret
00000000006c4108	mov	x22, x0
00000000006c410c	ldr	x0, [x19, #0x68]
00000000006c4110	cbz	x0, 0x6c411c
00000000006c4114	str	x0, [x19, #0x70]
00000000006c4118	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006c411c	ldr	x1, [x19, #0x30]
00000000006c4120	mov	x0, x21
00000000006c4124	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000006c4128	b	0x6c4130
00000000006c412c	mov	x22, x0
00000000006c4130	ldr	x1, [x19, #0x18]
00000000006c4134	mov	x0, x20
00000000006c4138	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000006c413c	mov	x0, x22
00000000006c4140	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccNautyData::Clear()`

- **符号原名**：`__ZN11ccNautyData5ClearEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
000000000004a570	stp	x20, x19, [sp, #-0x20]!
000000000004a574	stp	x29, x30, [sp, #0x10]
000000000004a578	add	x29, sp, #0x10
000000000004a57c	mov	x19, x0
000000000004a580	str	xzr, [x0, #0x40]
000000000004a584	add	x0, x0, #0x80
000000000004a588	bl	__ZN12_GLOBAL__N_110ClearGraphER11sparsegraph
000000000004a58c	add	x0, x19, #0xd0
000000000004a590	bl	__ZN12_GLOBAL__N_110ClearGraphER11sparsegraph
000000000004a594	ldr	x0, [x19, #0x48]
000000000004a598	cbz	x0, 0x4a5a4
000000000004a59c	bl	0x889274 ; symbol stub for: __ZdaPv
000000000004a5a0	str	xzr, [x19, #0x48]
000000000004a5a4	ldr	x0, [x19, #0x50]
000000000004a5a8	cbz	x0, 0x4a5b4
000000000004a5ac	bl	0x889274 ; symbol stub for: __ZdaPv
000000000004a5b0	str	xzr, [x19, #0x50]
000000000004a5b4	ldr	x0, [x19, #0x60]
000000000004a5b8	cbz	x0, 0x4a5c4
000000000004a5bc	bl	0x889274 ; symbol stub for: __ZdaPv
000000000004a5c0	str	xzr, [x19, #0x60]
000000000004a5c4	ldr	x0, [x19, #0x58]
000000000004a5c8	cbz	x0, 0x4a5d4
000000000004a5cc	bl	0x889274 ; symbol stub for: __ZdaPv
000000000004a5d0	str	xzr, [x19, #0x58]
000000000004a5d4	ldp	x29, x30, [sp, #0x10]
000000000004a5d8	ldp	x20, x19, [sp], #0x20
000000000004a5dc	ret
```

### `ccNautyData::PtnVecProduction()`

- **符号原名**：`__ZN11ccNautyData16PtnVecProductionEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
000000000004a938	ldr	w8, [x0, #0x40]
000000000004a93c	cmp	w8, #0x1
000000000004a940	b.lt	0x4a994
000000000004a944	mov	x10, #0x0
000000000004a948	sub	w9, w8, #0x1
000000000004a94c	ldp	x12, x11, [x0, #0x50]
000000000004a950	cmp	x10, x9
000000000004a954	b.ge	0x4a978
000000000004a958	ldr	x14, [x0, #0x60]
000000000004a95c	ldr	x15, [x14, x10, lsl #3]
000000000004a960	add	x13, x10, #0x1
000000000004a964	ldr	x14, [x14, x13, lsl #3]
000000000004a968	cmp	x15, x14
000000000004a96c	b.ne	0x4a97c
000000000004a970	mov	w14, #0x1
000000000004a974	b	0x4a980
000000000004a978	add	x13, x10, #0x1
000000000004a97c	mov	w14, #0x0
000000000004a980	str	w14, [x12, x10, lsl #2]
000000000004a984	str	wzr, [x11, x10, lsl #2]
000000000004a988	mov	x10, x13
000000000004a98c	cmp	x13, x8
000000000004a990	b.ne	0x4a950
000000000004a994	ret
```

### `ccNautyData::~ccNautyData()`

- **符号原名**：`__ZN11ccNautyDataD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
00000000006c62c8	stp	x20, x19, [sp, #-0x20]!
00000000006c62cc	stp	x29, x30, [sp, #0x10]
00000000006c62d0	add	x29, sp, #0x10
00000000006c62d4	mov	x19, x0
00000000006c62d8	bl	__ZN11ccNautyData5ClearEv
00000000006c62dc	ldr	x0, [x19, #0x68]
00000000006c62e0	cbz	x0, 0x6c62ec
00000000006c62e4	str	x0, [x19, #0x70]
00000000006c62e8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006c62ec	add	x0, x19, #0x28
00000000006c62f0	ldr	x1, [x19, #0x30]
00000000006c62f4	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000006c62f8	add	x0, x19, #0x10
00000000006c62fc	ldr	x1, [x19, #0x18]
00000000006c6300	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000006c6304	mov	x0, x19
00000000006c6308	ldp	x29, x30, [sp, #0x10]
00000000006c630c	ldp	x20, x19, [sp], #0x20
00000000006c6310	ret
00000000006c6314	bl	___clang_call_terminate
```

### `ccNautyData::Init()`

- **符号原名**：`__ZN11ccNautyData4InitEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
000000000004a47c	stp	xzr, xzr, [x0, #0x80]
000000000004a480	str	wzr, [x0, #0x90]
000000000004a484	movi.2d	v0, #0000000000000000
000000000004a488	stur	q0, [x0, #0xe8]
000000000004a48c	stur	q0, [x0, #0xf8]
000000000004a490	str	xzr, [x0, #0x118]
000000000004a494	add	x8, x0, #0x108
000000000004a498	str	q0, [x8]
000000000004a49c	stur	q0, [x0, #0x98]
000000000004a4a0	stur	q0, [x0, #0xa8]
000000000004a4a4	stur	q0, [x0, #0xb8]
000000000004a4a8	stur	q0, [x0, #0xc8]
000000000004a4ac	stur	q0, [x0, #0xd4]
000000000004a4b0	b	__ZN11ccNautyData6ResizeEv
```

### `ccNautyData::ResetPtn()`

- **符号原名**：`__ZN11ccNautyData8ResetPtnEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
000000000004a6a8	ldr	w8, [x0, #0x40]
000000000004a6ac	cbz	w8, 0x4a6dc
000000000004a6b0	mov	x9, #0x0
000000000004a6b4	ldr	x10, [x0, #0x50]
000000000004a6b8	mov	w11, #0x1
000000000004a6bc	ldr	w12, [x10, x9, lsl #2]
000000000004a6c0	cmp	w12, #0x2
000000000004a6c4	b.lt	0x4a6d0
000000000004a6c8	str	w11, [x10, x9, lsl #2]
000000000004a6cc	ldr	w8, [x0, #0x40]
000000000004a6d0	add	x9, x9, #0x1
000000000004a6d4	cmp	x9, x8
000000000004a6d8	b.lo	0x4a6bc
000000000004a6dc	ret
```

### `ccNautyData::CreateNautyInputs()`

- **符号原名**：`__ZN11ccNautyData17CreateNautyInputsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
000000000004a6e0	stp	x20, x19, [sp, #-0x20]!
000000000004a6e4	stp	x29, x30, [sp, #0x10]
000000000004a6e8	add	x29, sp, #0x10
000000000004a6ec	mov	x19, x0
000000000004a6f0	bl	__ZN11ccNautyData26NautyBaseVectorsProductionEv
000000000004a6f4	mov	x0, x19
000000000004a6f8	bl	__ZN11ccNautyData28NautyColorAndLabelProductionEv
000000000004a6fc	mov	x0, x19
000000000004a700	ldp	x29, x30, [sp, #0x10]
000000000004a704	ldp	x20, x19, [sp], #0x20
000000000004a708	b	__ZN11ccNautyData16PtnVecProductionEv
```

