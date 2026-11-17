# 类反汇编规范：`CDXGEPBand`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：13

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXGEPBand::CDXGEPBand(int)` | 9 | Medium |
| `CDXGEPBand::CDXGEPBand(int)` | 9 | Medium |
| `CDXGEPBand::CDXGEPBand(CDXGEPBand const&)` | 13 | Medium |
| `CDXGEPBand::CDXGEPBand(CDXGEPBand const&)` | 13 | Medium |
| `CDXGEPBand::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)` | 21 | Medium |
| `CDXGEPBand::XMLObjectName() const` | 4 | Trivial/Inline |
| `CDXGEPBand::Clone() const` | 23 | Medium |
| `CDXGEPBand::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 64 | Complex |
| `CDXGEPBand::WriteAttributesTo(CDXDataSink&) const` | 22 | Medium |
| `CDXGEPBand::XMLWriteAttributes(XMLDataSink&) const` | 20 | Medium |
| `CDXGEPBand::~CDXGEPBand()` | 1 | Trivial/Inline |
| `CDXGEPBand::~CDXGEPBand()` | 5 | Medium |
| `CDXGEPBand::GetTag() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXGEPBand::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN10CDXGEPBand17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：64 行

```asm
0000000000371924	stp	x20, x19, [sp, #-0x20]!
0000000000371928	stp	x29, x30, [sp, #0x10]
000000000037192c	add	x29, sp, #0x10
0000000000371930	mov	x19, x0
0000000000371934	cmp	w1, #0xab7
0000000000371938	b.eq	0x371960
000000000037193c	cmp	w1, #0xab8
0000000000371940	b.ne	0x371980
0000000000371944	ldrsb	w8, [x2, #0x17]
0000000000371948	ldr	x9, [x2]
000000000037194c	cmp	w8, #0x0
0000000000371950	csel	x0, x9, x2, lt
0000000000371954	bl	0x88943c ; symbol stub for: _atoi
0000000000371958	str	w0, [x19, #0x14c]
000000000037195c	b	0x371a10
0000000000371960	ldrsb	w8, [x2, #0x17]
0000000000371964	tbnz	w8, #0x1f, 0x371990
0000000000371968	and	w8, w8, #0xff
000000000037196c	cmp	w8, #0x3
0000000000371970	b.eq	0x3719e8
0000000000371974	cmp	w8, #0x4
0000000000371978	b.eq	0x3719cc
000000000037197c	b	0x3719e0
0000000000371980	mov	x0, x19
0000000000371984	ldp	x29, x30, [sp, #0x10]
0000000000371988	ldp	x20, x19, [sp], #0x20
000000000037198c	b	__ZN16CDXPlateItemBase17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000371990	ldr	x8, [x2, #0x8]
0000000000371994	cmp	x8, #0x3
0000000000371998	b.ne	0x3719c0
000000000037199c	ldr	x9, [x2]
00000000003719a0	ldrh	w10, [x9]
00000000003719a4	mov	w11, #0x6579
00000000003719a8	eor	w10, w10, w11
00000000003719ac	ldrb	w9, [x9, #0x2]
00000000003719b0	mov	w11, #0x73
00000000003719b4	eor	w9, w9, w11
00000000003719b8	orr	w9, w10, w9
00000000003719bc	cbz	w9, 0x371a1c
00000000003719c0	cmp	x8, #0x4
00000000003719c4	b.ne	0x3719e0
00000000003719c8	ldr	x2, [x2]
00000000003719cc	ldr	w8, [x2]
00000000003719d0	mov	w9, #0x7274
00000000003719d4	movk	w9, #0x6575, lsl #16
00000000003719d8	cmp	w8, w9
00000000003719dc	b	0x371a08
00000000003719e0	mov	w8, #0x0
00000000003719e4	b	0x371a0c
00000000003719e8	ldrh	w8, [x2]
00000000003719ec	mov	w9, #0x6579
00000000003719f0	eor	w8, w8, w9
00000000003719f4	ldrb	w9, [x2, #0x2]
00000000003719f8	mov	w10, #0x73
00000000003719fc	eor	w9, w9, w10
0000000000371a00	orr	w8, w8, w9
0000000000371a04	cmp	w8, #0x0
0000000000371a08	cset	w8, eq
0000000000371a0c	strb	w8, [x19, #0x14a]
0000000000371a10	ldp	x29, x30, [sp, #0x10]
0000000000371a14	ldp	x20, x19, [sp], #0x20
0000000000371a18	ret
0000000000371a1c	mov	w8, #0x1
0000000000371a20	b	0x371a0c
```

### `CDXGEPBand::Clone() const`

- **符号原名**：`__ZNK10CDXGEPBand5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
00000000003718c8	stp	x20, x19, [sp, #-0x20]!
00000000003718cc	stp	x29, x30, [sp, #0x10]
00000000003718d0	add	x29, sp, #0x10
00000000003718d4	mov	x19, x0
00000000003718d8	mov	w0, #0x150
00000000003718dc	bl	0x889298 ; symbol stub for: __Znwm
00000000003718e0	mov	x20, x0
00000000003718e4	mov	x1, x19
00000000003718e8	bl	__ZN16CDXPlateItemBaseC2ERKS_
00000000003718ec	adrp	x8, 1622 ; 0x9c7000
00000000003718f0	add	x8, x8, #0x100
00000000003718f4	str	x8, [x20]
00000000003718f8	ldr	w8, [x19, #0x14c]
00000000003718fc	str	w8, [x20, #0x14c]
0000000000371900	mov	x0, x20
0000000000371904	ldp	x29, x30, [sp, #0x10]
0000000000371908	ldp	x20, x19, [sp], #0x20
000000000037190c	ret
0000000000371910	mov	x19, x0
0000000000371914	mov	x0, x20
0000000000371918	bl	0x889280 ; symbol stub for: __ZdlPv
000000000037191c	mov	x0, x19
0000000000371920	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXGEPBand::WriteAttributesTo(CDXDataSink&) const`

- **符号原名**：`__ZNK10CDXGEPBand17WriteAttributesToER11CDXDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
0000000000371a24	stp	x20, x19, [sp, #-0x20]!
0000000000371a28	stp	x29, x30, [sp, #0x10]
0000000000371a2c	add	x29, sp, #0x10
0000000000371a30	mov	x19, x1
0000000000371a34	mov	x20, x0
0000000000371a38	ldr	w2, [x0, #0x14c]
0000000000371a3c	mov	x0, x1
0000000000371a40	mov	w1, #0xab8
0000000000371a44	bl	__ZN11CDXDataSink12PutAttributeEti
0000000000371a48	ldrb	w8, [x20, #0x14a]
0000000000371a4c	cbz	w8, 0x371a68
0000000000371a50	mov	x0, x19
0000000000371a54	mov	w1, #0xab7
0000000000371a58	bl	__ZN11CDXDataSink3PutEt
0000000000371a5c	mov	x0, x19
0000000000371a60	mov	w1, #0x0
0000000000371a64	bl	__ZN11CDXDataSink3PutEt
0000000000371a68	mov	x0, x20
0000000000371a6c	mov	x1, x19
0000000000371a70	ldp	x29, x30, [sp, #0x10]
0000000000371a74	ldp	x20, x19, [sp], #0x20
0000000000371a78	b	__ZNK16CDXPlateItemBase17WriteAttributesToER11CDXDataSink
```

### `CDXGEPBand::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)`

- **符号原名**：`__ZN10CDXGEPBand14StoreAttributeER13CDXDataSourcetm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
0000000000371864	stp	x20, x19, [sp, #-0x20]!
0000000000371868	stp	x29, x30, [sp, #0x10]
000000000037186c	add	x29, sp, #0x10
0000000000371870	mov	x19, x0
0000000000371874	cmp	w2, #0xab7
0000000000371878	b.eq	0x371894
000000000037187c	cmp	w2, #0xab8
0000000000371880	b.ne	0x3718a8
0000000000371884	mov	x0, x1
0000000000371888	bl	__ZN13CDXDataSource9GetUINT32Ev
000000000037188c	str	w0, [x19, #0x14c]
0000000000371890	b	0x37189c
0000000000371894	mov	w8, #0x1
0000000000371898	strb	w8, [x19, #0x14a]
000000000037189c	ldp	x29, x30, [sp, #0x10]
00000000003718a0	ldp	x20, x19, [sp], #0x20
00000000003718a4	ret
00000000003718a8	mov	x0, x19
00000000003718ac	ldp	x29, x30, [sp, #0x10]
00000000003718b0	ldp	x20, x19, [sp], #0x20
00000000003718b4	b	__ZN16CDXPlateItemBase14StoreAttributeER13CDXDataSourcetm
```

### `CDXGEPBand::XMLWriteAttributes(XMLDataSink&) const`

- **符号原名**：`__ZNK10CDXGEPBand18XMLWriteAttributesER11XMLDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
0000000000371a7c	stp	x20, x19, [sp, #-0x20]!
0000000000371a80	stp	x29, x30, [sp, #0x10]
0000000000371a84	add	x29, sp, #0x10
0000000000371a88	mov	x19, x1
0000000000371a8c	mov	x20, x0
0000000000371a90	add	x2, x0, #0x14c
0000000000371a94	mov	x0, x1
0000000000371a98	mov	w1, #0xab8
0000000000371a9c	bl	__Z17CDXMLPutAttributeIiEvR11XMLDataSinktRKT_
0000000000371aa0	ldrb	w8, [x20, #0x14a]
0000000000371aa4	cbz	w8, 0x371ab8
0000000000371aa8	mov	x0, x19
0000000000371aac	mov	w1, #0xab7
0000000000371ab0	mov	w2, #0x1
0000000000371ab4	bl	__Z17CDXMLPutAttributeR11XMLDataSinktb
0000000000371ab8	mov	x0, x20
0000000000371abc	mov	x1, x19
0000000000371ac0	ldp	x29, x30, [sp, #0x10]
0000000000371ac4	ldp	x20, x19, [sp], #0x20
0000000000371ac8	b	__ZNK16CDXPlateItemBase18XMLWriteAttributesER11XMLDataSink
```

### `CDXGEPBand::CDXGEPBand(CDXGEPBand const&)`

- **符号原名**：`__ZN10CDXGEPBandC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
00000000003717fc	stp	x20, x19, [sp, #-0x20]!
0000000000371800	stp	x29, x30, [sp, #0x10]
0000000000371804	add	x29, sp, #0x10
0000000000371808	mov	x19, x1
000000000037180c	bl	__ZN16CDXPlateItemBaseC2ERKS_
0000000000371810	adrp	x8, 1622 ; 0x9c7000
0000000000371814	add	x8, x8, #0x100
0000000000371818	str	x8, [x0]
000000000037181c	ldr	w8, [x19, #0x14c]
0000000000371820	str	w8, [x0, #0x14c]
0000000000371824	ldp	x29, x30, [sp, #0x10]
0000000000371828	ldp	x20, x19, [sp], #0x20
000000000037182c	ret
```

### `CDXGEPBand::CDXGEPBand(CDXGEPBand const&)`

- **符号原名**：`__ZN10CDXGEPBandC1ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
0000000000371830	stp	x20, x19, [sp, #-0x20]!
0000000000371834	stp	x29, x30, [sp, #0x10]
0000000000371838	add	x29, sp, #0x10
000000000037183c	mov	x19, x1
0000000000371840	bl	__ZN16CDXPlateItemBaseC2ERKS_
0000000000371844	adrp	x8, 1622 ; 0x9c7000
0000000000371848	add	x8, x8, #0x100
000000000037184c	str	x8, [x0]
0000000000371850	ldr	w8, [x19, #0x14c]
0000000000371854	str	w8, [x0, #0x14c]
0000000000371858	ldp	x29, x30, [sp, #0x10]
000000000037185c	ldp	x20, x19, [sp], #0x20
0000000000371860	ret
```

### `CDXGEPBand::CDXGEPBand(int)`

- **符号原名**：`__ZN10CDXGEPBandC2Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
00000000003717b4	stp	x29, x30, [sp, #-0x10]!
00000000003717b8	mov	x29, sp
00000000003717bc	bl	__ZN16CDXPlateItemBaseC2Ei
00000000003717c0	adrp	x8, 1622 ; 0x9c7000
00000000003717c4	add	x8, x8, #0x100
00000000003717c8	str	x8, [x0]
00000000003717cc	str	wzr, [x0, #0x14c]
00000000003717d0	ldp	x29, x30, [sp], #0x10
00000000003717d4	ret
```

### `CDXGEPBand::CDXGEPBand(int)`

- **符号原名**：`__ZN10CDXGEPBandC1Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
00000000003717d8	stp	x29, x30, [sp, #-0x10]!
00000000003717dc	mov	x29, sp
00000000003717e0	bl	__ZN16CDXPlateItemBaseC2Ei
00000000003717e4	adrp	x8, 1622 ; 0x9c7000
00000000003717e8	add	x8, x8, #0x100
00000000003717ec	str	x8, [x0]
00000000003717f0	str	wzr, [x0, #0x14c]
00000000003717f4	ldp	x29, x30, [sp], #0x10
00000000003717f8	ret
```

### `CDXGEPBand::~CDXGEPBand()`

- **符号原名**：`__ZN10CDXGEPBandD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000371ad0	stp	x29, x30, [sp, #-0x10]!
0000000000371ad4	mov	x29, sp
0000000000371ad8	bl	__ZN16CDXGraphicObjectD2Ev
0000000000371adc	ldp	x29, x30, [sp], #0x10
0000000000371ae0	b	0x889280 ; symbol stub for: __ZdlPv
```

