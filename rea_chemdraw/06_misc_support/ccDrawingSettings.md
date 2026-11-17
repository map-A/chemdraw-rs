# 类反汇编规范：`ccDrawingSettings`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：11

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccDrawingSettings::ccDrawingSettings()` | 1 | Trivial/Inline |
| `ccDrawingSettings::~ccDrawingSettings()` | 11 | Medium |
| `ccDrawingSettings::ccDrawingSettings()` | 40 | Complex |
| `ccDrawingSettings::SetDefaultElementColors()` | 166 | Complex |
| `ccDrawingSettings::ccDrawingSettings(ccDrawingSettings const&)` | 43 | Complex |
| `ccDrawingSettings::ccDrawingSettings(ccDrawingSettings const&)` | 1 | Trivial/Inline |
| `ccDrawingSettings::operator=(ccDrawingSettings const&)` | 45 | Complex |
| `ccDrawingSettings::Serialize(std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const` | 50 | Complex |
| `ccDrawingSettings::Serialize(std::__1::basic_istream<char, std::__1::char_traits<char>>&)` | 55 | Complex |
| `ccDrawingSettings::GetElementColor(int) const` | 19 | Medium |
| `ccDrawingSettings::SetElementColor(int, unsigned int)` | 20 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccDrawingSettings::SetDefaultElementColors()`

- **符号原名**：`__ZN17ccDrawingSettings23SetDefaultElementColorsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：166 行

```asm
00000000006736d8	sub	sp, sp, #0x50
00000000006736dc	stp	x22, x21, [sp, #0x20]
00000000006736e0	stp	x20, x19, [sp, #0x30]
00000000006736e4	stp	x29, x30, [sp, #0x40]
00000000006736e8	add	x29, sp, #0x40
00000000006736ec	mov	x20, x0
00000000006736f0	ldr	x1, [x20, #0x58]!
00000000006736f4	sub	x19, x20, #0x8
00000000006736f8	mov	x0, x19
00000000006736fc	bl	__ZNSt3__16__treeINS_12__value_typeIijEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000673700	stp	x20, xzr, [x20, #-0x8]
0000000000673704	str	xzr, [x20, #0x8]
0000000000673708	mov	w8, #0x3
000000000067370c	str	w8, [sp, #0xc]
0000000000673710	add	x21, sp, #0xc
0000000000673714	str	x21, [sp, #0x18]
0000000000673718	adrp	x20, 817 ; 0x9a4000
000000000067371c	ldr	x20, [x20, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000673720	add	x1, sp, #0xc
0000000000673724	add	x3, sp, #0x18
0000000000673728	add	x4, sp, #0x10
000000000067372c	mov	x0, x19
0000000000673730	mov	x2, x20
0000000000673734	bl	__ZNSt3__16__treeINS_12__value_typeIijEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000673738	mov	w22, #0x8000
000000000067373c	movk	w22, #0x80, lsl #16
0000000000673740	str	w22, [x0, #0x20]
0000000000673744	mov	w8, #0xb
0000000000673748	str	w8, [sp, #0xc]
000000000067374c	str	x21, [sp, #0x18]
0000000000673750	add	x1, sp, #0xc
0000000000673754	add	x3, sp, #0x18
0000000000673758	add	x4, sp, #0x10
000000000067375c	mov	x0, x19
0000000000673760	mov	x2, x20
0000000000673764	bl	__ZNSt3__16__treeINS_12__value_typeIijEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000673768	str	w22, [x0, #0x20]
000000000067376c	mov	w8, #0x13
0000000000673770	str	w8, [sp, #0xc]
0000000000673774	str	x21, [sp, #0x18]
0000000000673778	add	x1, sp, #0xc
000000000067377c	add	x3, sp, #0x18
0000000000673780	add	x4, sp, #0x10
0000000000673784	mov	x0, x19
0000000000673788	mov	x2, x20
000000000067378c	bl	__ZNSt3__16__treeINS_12__value_typeIijEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000673790	str	w22, [x0, #0x20]
0000000000673794	mov	w8, #0x25
0000000000673798	str	w8, [sp, #0xc]
000000000067379c	str	x21, [sp, #0x18]
00000000006737a0	add	x1, sp, #0xc
00000000006737a4	add	x3, sp, #0x18
00000000006737a8	add	x4, sp, #0x10
00000000006737ac	mov	x0, x19
00000000006737b0	mov	x2, x20
00000000006737b4	bl	__ZNSt3__16__treeINS_12__value_typeIijEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000006737b8	str	w22, [x0, #0x20]
00000000006737bc	mov	w8, #0x37
00000000006737c0	str	w8, [sp, #0xc]
00000000006737c4	str	x21, [sp, #0x18]
00000000006737c8	add	x1, sp, #0xc
00000000006737cc	add	x3, sp, #0x18
00000000006737d0	add	x4, sp, #0x10
00000000006737d4	mov	x0, x19
00000000006737d8	mov	x2, x20
00000000006737dc	bl	__ZNSt3__16__treeINS_12__value_typeIijEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000006737e0	str	w22, [x0, #0x20]
00000000006737e4	mov	w8, #0x57
00000000006737e8	str	w8, [sp, #0xc]
00000000006737ec	str	x21, [sp, #0x18]
00000000006737f0	add	x1, sp, #0xc
00000000006737f4	add	x3, sp, #0x18
00000000006737f8	add	x4, sp, #0x10
00000000006737fc	mov	x0, x19
0000000000673800	mov	x2, x20
0000000000673804	bl	__ZNSt3__16__treeINS_12__value_typeIijEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000673808	str	w22, [x0, #0x20]
000000000067380c	mov	w8, #0x9
0000000000673810	str	w8, [sp, #0xc]
0000000000673814	str	x21, [sp, #0x18]
0000000000673818	add	x1, sp, #0xc
000000000067381c	add	x3, sp, #0x18
0000000000673820	add	x4, sp, #0x10
0000000000673824	mov	x0, x19
0000000000673828	mov	x2, x20
000000000067382c	bl	__ZNSt3__16__treeINS_12__value_typeIijEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000673830	mov	w22, #0x8000
0000000000673834	str	w22, [x0, #0x20]
0000000000673838	mov	w8, #0x11
000000000067383c	str	w8, [sp, #0xc]
0000000000673840	str	x21, [sp, #0x18]
0000000000673844	add	x1, sp, #0xc
0000000000673848	add	x3, sp, #0x18
000000000067384c	add	x4, sp, #0x10
0000000000673850	mov	x0, x19
0000000000673854	mov	x2, x20
0000000000673858	bl	__ZNSt3__16__treeINS_12__value_typeIijEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000067385c	str	w22, [x0, #0x20]
0000000000673860	mov	w8, #0x23
0000000000673864	str	w8, [sp, #0xc]
0000000000673868	str	x21, [sp, #0x18]
000000000067386c	add	x1, sp, #0xc
0000000000673870	add	x3, sp, #0x18
0000000000673874	add	x4, sp, #0x10
0000000000673878	mov	x0, x19
000000000067387c	mov	x2, x20
0000000000673880	bl	__ZNSt3__16__treeINS_12__value_typeIijEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000673884	str	w22, [x0, #0x20]
0000000000673888	mov	w8, #0x35
000000000067388c	str	w8, [sp, #0xc]
0000000000673890	str	x21, [sp, #0x18]
0000000000673894	add	x1, sp, #0xc
0000000000673898	add	x3, sp, #0x18
000000000067389c	add	x4, sp, #0x10
00000000006738a0	mov	x0, x19
00000000006738a4	mov	x2, x20
00000000006738a8	bl	__ZNSt3__16__treeINS_12__value_typeIijEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000006738ac	str	w22, [x0, #0x20]
00000000006738b0	mov	w8, #0x55
00000000006738b4	str	w8, [sp, #0xc]
00000000006738b8	str	x21, [sp, #0x18]
00000000006738bc	add	x1, sp, #0xc
00000000006738c0	add	x3, sp, #0x18
00000000006738c4	add	x4, sp, #0x10
00000000006738c8	mov	x0, x19
00000000006738cc	mov	x2, x20
00000000006738d0	bl	__ZNSt3__16__treeINS_12__value_typeIijEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000006738d4	str	w22, [x0, #0x20]
00000000006738d8	mov	w8, #0x7
00000000006738dc	str	w8, [sp, #0xc]
00000000006738e0	str	x21, [sp, #0x18]
00000000006738e4	add	x1, sp, #0xc
00000000006738e8	add	x3, sp, #0x18
00000000006738ec	add	x4, sp, #0x10
00000000006738f0	mov	x0, x19
00000000006738f4	mov	x2, x20
00000000006738f8	bl	__ZNSt3__16__treeINS_12__value_typeIijEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000006738fc	mov	w8, #0xff0000
0000000000673900	str	w8, [x0, #0x20]
0000000000673904	mov	w8, #0x8
0000000000673908	str	w8, [sp, #0xc]
000000000067390c	str	x21, [sp, #0x18]
0000000000673910	add	x1, sp, #0xc
0000000000673914	add	x3, sp, #0x18
0000000000673918	add	x4, sp, #0x10
000000000067391c	mov	x0, x19
0000000000673920	mov	x2, x20
0000000000673924	bl	__ZNSt3__16__treeINS_12__value_typeIijEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000673928	mov	w8, #0xc8
000000000067392c	str	w8, [x0, #0x20]
0000000000673930	mov	w8, #0xf
0000000000673934	str	w8, [sp, #0xc]
0000000000673938	str	x21, [sp, #0x18]
000000000067393c	add	x1, sp, #0xc
0000000000673940	add	x3, sp, #0x18
0000000000673944	add	x4, sp, #0x10
0000000000673948	mov	x0, x19
000000000067394c	mov	x2, x20
0000000000673950	bl	__ZNSt3__16__treeINS_12__value_typeIijEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000673954	mov	w8, #0xff00ff
0000000000673958	str	w8, [x0, #0x20]
000000000067395c	ldp	x29, x30, [sp, #0x40]
0000000000673960	ldp	x20, x19, [sp, #0x30]
0000000000673964	ldp	x22, x21, [sp, #0x20]
0000000000673968	add	sp, sp, #0x50
000000000067396c	ret
```

### `ccDrawingSettings::Serialize(std::__1::basic_istream<char, std::__1::char_traits<char>>&)`

- **符号原名**：`__ZN17ccDrawingSettings9SerializeERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：55 行

```asm
0000000000673b9c	sub	sp, sp, #0x60
0000000000673ba0	stp	x24, x23, [sp, #0x20]
0000000000673ba4	stp	x22, x21, [sp, #0x30]
0000000000673ba8	stp	x20, x19, [sp, #0x40]
0000000000673bac	stp	x29, x30, [sp, #0x50]
0000000000673bb0	add	x29, sp, #0x50
0000000000673bb4	mov	x19, x1
0000000000673bb8	mov	x20, x0
0000000000673bbc	mov	x0, x1
0000000000673bc0	mov	x1, x20
0000000000673bc4	mov	w2, #0x68
0000000000673bc8	bl	0x888e18 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE4readEPcl
0000000000673bcc	mov	x8, x20
0000000000673bd0	str	xzr, [x8, #0x58]!
0000000000673bd4	str	x8, [x20, #0x50]!
0000000000673bd8	str	xzr, [x20, #0x10]
0000000000673bdc	add	x1, sp, #0xf
0000000000673be0	mov	x0, x19
0000000000673be4	mov	w2, #0x1
0000000000673be8	bl	0x888e18 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE4readEPcl
0000000000673bec	ldrb	w8, [sp, #0xf]
0000000000673bf0	cbz	w8, 0x673c60
0000000000673bf4	mov	w22, #0x0
0000000000673bf8	add	x23, sp, #0x4
0000000000673bfc	adrp	x21, 817 ; 0x9a4000
0000000000673c00	ldr	x21, [x21, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000673c04	add	x1, sp, #0xe
0000000000673c08	mov	x0, x19
0000000000673c0c	mov	w2, #0x1
0000000000673c10	bl	0x888e18 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE4readEPcl
0000000000673c14	add	x1, sp, #0x8
0000000000673c18	mov	x0, x19
0000000000673c1c	mov	w2, #0x4
0000000000673c20	bl	0x888e18 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE4readEPcl
0000000000673c24	ldr	w24, [sp, #0x8]
0000000000673c28	ldrb	w8, [sp, #0xe]
0000000000673c2c	str	w8, [sp, #0x4]
0000000000673c30	str	x23, [sp, #0x18]
0000000000673c34	add	x1, sp, #0x4
0000000000673c38	add	x3, sp, #0x18
0000000000673c3c	add	x4, sp, #0x10
0000000000673c40	mov	x0, x20
0000000000673c44	mov	x2, x21
0000000000673c48	bl	__ZNSt3__16__treeINS_12__value_typeIijEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000673c4c	str	w24, [x0, #0x20]
0000000000673c50	add	w22, w22, #0x1
0000000000673c54	ldrb	w8, [sp, #0xf]
0000000000673c58	cmp	w22, w8
0000000000673c5c	b.lo	0x673c04
0000000000673c60	ldp	x29, x30, [sp, #0x50]
0000000000673c64	ldp	x20, x19, [sp, #0x40]
0000000000673c68	ldp	x22, x21, [sp, #0x30]
0000000000673c6c	ldp	x24, x23, [sp, #0x20]
0000000000673c70	add	sp, sp, #0x60
0000000000673c74	ret
```

### `ccDrawingSettings::Serialize(std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const`

- **符号原名**：`__ZNK17ccDrawingSettings9SerializeERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：50 行

```asm
0000000000673ad4	sub	sp, sp, #0x40
0000000000673ad8	stp	x22, x21, [sp, #0x10]
0000000000673adc	stp	x20, x19, [sp, #0x20]
0000000000673ae0	stp	x29, x30, [sp, #0x30]
0000000000673ae4	add	x29, sp, #0x30
0000000000673ae8	mov	x19, x1
0000000000673aec	mov	x20, x0
0000000000673af0	mov	x0, x1
0000000000673af4	mov	x1, x20
0000000000673af8	mov	w2, #0x68
0000000000673afc	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
0000000000673b00	ldr	x8, [x20, #0x60]
0000000000673b04	strb	w8, [sp, #0xf]
0000000000673b08	add	x1, sp, #0xf
0000000000673b0c	mov	x0, x19
0000000000673b10	mov	w2, #0x1
0000000000673b14	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
0000000000673b18	ldr	x21, [x20, #0x50]
0000000000673b1c	add	x20, x20, #0x58
0000000000673b20	cmp	x21, x20
0000000000673b24	b.eq	0x673b88
0000000000673b28	ldr	w8, [x21, #0x1c]
0000000000673b2c	strb	w8, [sp, #0xe]
0000000000673b30	add	x1, sp, #0xe
0000000000673b34	mov	x0, x19
0000000000673b38	mov	w2, #0x1
0000000000673b3c	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
0000000000673b40	add	x1, x21, #0x20
0000000000673b44	mov	x0, x19
0000000000673b48	mov	w2, #0x4
0000000000673b4c	bl	0x888f14 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl
0000000000673b50	ldr	x9, [x21, #0x8]
0000000000673b54	cbz	x9, 0x673b68
0000000000673b58	mov	x8, x9
0000000000673b5c	ldr	x9, [x9]
0000000000673b60	cbnz	x9, 0x673b58
0000000000673b64	b	0x673b7c
0000000000673b68	ldr	x8, [x21, #0x10]
0000000000673b6c	ldr	x9, [x8]
0000000000673b70	cmp	x9, x21
0000000000673b74	mov	x21, x8
0000000000673b78	b.ne	0x673b68
0000000000673b7c	mov	x21, x8
0000000000673b80	cmp	x8, x20
0000000000673b84	b.ne	0x673b28
0000000000673b88	ldp	x29, x30, [sp, #0x30]
0000000000673b8c	ldp	x20, x19, [sp, #0x20]
0000000000673b90	ldp	x22, x21, [sp, #0x10]
0000000000673b94	add	sp, sp, #0x40
0000000000673b98	ret
```

### `ccDrawingSettings::operator=(ccDrawingSettings const&)`

- **符号原名**：`__ZN17ccDrawingSettingsaSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：45 行

```asm
0000000000673a20	stp	x20, x19, [sp, #-0x20]!
0000000000673a24	stp	x29, x30, [sp, #0x10]
0000000000673a28	add	x29, sp, #0x10
0000000000673a2c	mov	x20, x1
0000000000673a30	mov	x19, x0
0000000000673a34	ldr	w8, [x1]
0000000000673a38	str	w8, [x0]
0000000000673a3c	ldr	w8, [x1, #0x10]
0000000000673a40	str	w8, [x0, #0x10]
0000000000673a44	ldr	w8, [x1, #0x4]
0000000000673a48	str	w8, [x0, #0x4]
0000000000673a4c	ldr	w8, [x1, #0xc]
0000000000673a50	str	w8, [x0, #0xc]
0000000000673a54	ldrh	w8, [x1, #0x8]
0000000000673a58	strh	w8, [x0, #0x8]
0000000000673a5c	ldrb	w8, [x1, #0xa]
0000000000673a60	strb	w8, [x0, #0xa]
0000000000673a64	ldr	w8, [x1, #0x30]
0000000000673a68	str	w8, [x0, #0x30]
0000000000673a6c	ldrh	w8, [x1, #0x34]
0000000000673a70	strh	w8, [x0, #0x34]
0000000000673a74	ldr	w8, [x1, #0x38]
0000000000673a78	str	w8, [x0, #0x38]
0000000000673a7c	ldrb	w8, [x1, #0x3c]
0000000000673a80	strb	w8, [x0, #0x3c]
0000000000673a84	ldr	d0, [x1, #0x40]
0000000000673a88	str	d0, [x0, #0x40]
0000000000673a8c	ldur	q0, [x1, #0x14]
0000000000673a90	stur	q0, [x0, #0x14]
0000000000673a94	ldur	d0, [x1, #0x24]
0000000000673a98	stur	d0, [x0, #0x24]
0000000000673a9c	ldr	w8, [x1, #0x2c]
0000000000673aa0	str	w8, [x0, #0x2c]
0000000000673aa4	cmp	x0, x1
0000000000673aa8	b.eq	0x673abc
0000000000673aac	add	x0, x19, #0x50
0000000000673ab0	ldr	x1, [x20, #0x50]
0000000000673ab4	add	x2, x20, #0x58
0000000000673ab8	bl	__ZNSt3__16__treeINS_12__value_typeIijEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SH_
0000000000673abc	ldr	d0, [x20, #0x48]
0000000000673ac0	str	d0, [x19, #0x48]
0000000000673ac4	mov	x0, x19
0000000000673ac8	ldp	x29, x30, [sp, #0x10]
0000000000673acc	ldp	x20, x19, [sp], #0x20
0000000000673ad0	ret
```

### `ccDrawingSettings::ccDrawingSettings(ccDrawingSettings const&)`

- **符号原名**：`__ZN17ccDrawingSettingsC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：43 行

```asm
0000000000673970	stp	x20, x19, [sp, #-0x20]!
0000000000673974	stp	x29, x30, [sp, #0x10]
0000000000673978	add	x29, sp, #0x10
000000000067397c	mov	x19, x0
0000000000673980	ldr	w8, [x1]
0000000000673984	str	w8, [x0]
0000000000673988	ldr	w8, [x1, #0x4]
000000000067398c	str	w8, [x0, #0x4]
0000000000673990	ldrb	w8, [x1, #0x8]
0000000000673994	strb	w8, [x0, #0x8]
0000000000673998	ldurh	w8, [x1, #0x9]
000000000067399c	sturh	w8, [x0, #0x9]
00000000006739a0	ldr	w8, [x1, #0xc]
00000000006739a4	str	w8, [x0, #0xc]
00000000006739a8	ldrb	w8, [x1, #0x10]
00000000006739ac	strb	w8, [x0, #0x10]
00000000006739b0	ldurh	w8, [x1, #0x11]
00000000006739b4	sturh	w8, [x0, #0x11]
00000000006739b8	ldrb	w8, [x1, #0x13]
00000000006739bc	strb	w8, [x0, #0x13]
00000000006739c0	ldur	q0, [x1, #0x14]
00000000006739c4	stur	q0, [x0, #0x14]
00000000006739c8	ldur	q0, [x1, #0x24]
00000000006739cc	stur	q0, [x0, #0x24]
00000000006739d0	ldrb	w8, [x1, #0x34]
00000000006739d4	strb	w8, [x0, #0x34]
00000000006739d8	ldrb	w8, [x1, #0x35]
00000000006739dc	strb	w8, [x0, #0x35]
00000000006739e0	ldr	w8, [x1, #0x38]
00000000006739e4	str	w8, [x0, #0x38]
00000000006739e8	ldrb	w8, [x1, #0x3c]
00000000006739ec	strb	w8, [x0, #0x3c]
00000000006739f0	ldr	d0, [x1, #0x40]
00000000006739f4	str	d0, [x0, #0x40]
00000000006739f8	ldr	d0, [x1, #0x48]
00000000006739fc	str	d0, [x0, #0x48]
0000000000673a00	add	x0, x0, #0x50
0000000000673a04	add	x1, x1, #0x50
0000000000673a08	bl	__ZNSt3__13mapIijNS_4lessIiEENS_9allocatorINS_4pairIKijEEEEEC2B8ue170006ERKS8_
0000000000673a0c	mov	x0, x19
0000000000673a10	ldp	x29, x30, [sp, #0x10]
0000000000673a14	ldp	x20, x19, [sp], #0x20
0000000000673a18	ret
```

### `ccDrawingSettings::ccDrawingSettings()`

- **符号原名**：`__ZN17ccDrawingSettingsC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：40 行

```asm
0000000000673638	stp	x22, x21, [sp, #-0x30]!
000000000067363c	stp	x20, x19, [sp, #0x10]
0000000000673640	stp	x29, x30, [sp, #0x20]
0000000000673644	add	x29, sp, #0x20
0000000000673648	mov	x19, x0
000000000067364c	stur	wzr, [x0, #0x7]
0000000000673650	str	xzr, [x0]
0000000000673654	stur	xzr, [x0, #0xc]
0000000000673658	adrp	x8, 758 ; 0x969000
000000000067365c	ldr	q0, [x8, #0x870]
0000000000673660	stur	q0, [x0, #0x14]
0000000000673664	adrp	x8, 758 ; 0x969000
0000000000673668	ldr	q0, [x8, #0x880]
000000000067366c	stur	q0, [x0, #0x24]
0000000000673670	strh	wzr, [x0, #0x34]
0000000000673674	mov	w8, #0x24
0000000000673678	str	w8, [x0, #0x38]
000000000067367c	strb	wzr, [x0, #0x3c]
0000000000673680	mov	x8, #0x3ff8000000000000
0000000000673684	str	x8, [x0, #0x40]
0000000000673688	adrp	x8, 754 ; 0x965000
000000000067368c	ldr	d0, [x8, #0xfd8]
0000000000673690	str	d0, [x0, #0x48]
0000000000673694	mov	x21, x0
0000000000673698	str	xzr, [x21, #0x58]!
000000000067369c	mov	x20, x0
00000000006736a0	str	x21, [x20, #0x50]!
00000000006736a4	str	xzr, [x0, #0x60]
00000000006736a8	bl	__ZN17ccDrawingSettings23SetDefaultElementColorsEv
00000000006736ac	mov	x0, x19
00000000006736b0	ldp	x29, x30, [sp, #0x20]
00000000006736b4	ldp	x20, x19, [sp, #0x10]
00000000006736b8	ldp	x22, x21, [sp], #0x30
00000000006736bc	ret
00000000006736c0	mov	x19, x0
00000000006736c4	ldr	x1, [x21]
00000000006736c8	mov	x0, x20
00000000006736cc	bl	__ZNSt3__16__treeINS_12__value_typeIijEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000006736d0	mov	x0, x19
00000000006736d4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccDrawingSettings::SetElementColor(int, unsigned int)`

- **符号原名**：`__ZN17ccDrawingSettings15SetElementColorEij`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
0000000000673cc4	sub	sp, sp, #0x40
0000000000673cc8	stp	x20, x19, [sp, #0x20]
0000000000673ccc	stp	x29, x30, [sp, #0x30]
0000000000673cd0	add	x29, sp, #0x30
0000000000673cd4	mov	x19, x2
0000000000673cd8	str	w1, [sp, #0xc]
0000000000673cdc	add	x0, x0, #0x50
0000000000673ce0	add	x8, sp, #0xc
0000000000673ce4	str	x8, [sp, #0x18]
0000000000673ce8	adrp	x2, 817 ; 0x9a4000
0000000000673cec	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000673cf0	add	x1, sp, #0xc
0000000000673cf4	add	x3, sp, #0x18
0000000000673cf8	add	x4, sp, #0x10
0000000000673cfc	bl	__ZNSt3__16__treeINS_12__value_typeIijEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000673d00	str	w19, [x0, #0x20]
0000000000673d04	ldp	x29, x30, [sp, #0x30]
0000000000673d08	ldp	x20, x19, [sp, #0x20]
0000000000673d0c	add	sp, sp, #0x40
0000000000673d10	ret
```

### `ccDrawingSettings::GetElementColor(int) const`

- **符号原名**：`__ZNK17ccDrawingSettings15GetElementColorEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
0000000000673c78	ldr	x9, [x0, #0x58]!
0000000000673c7c	cbz	x9, 0x673cb4
0000000000673c80	mov	x8, x0
0000000000673c84	ldr	w10, [x9, #0x1c]
0000000000673c88	add	x11, x9, #0x8
0000000000673c8c	cmp	w10, w1
0000000000673c90	csel	x10, x11, x9, lt
0000000000673c94	csel	x8, x8, x9, lt
0000000000673c98	ldr	x9, [x10]
0000000000673c9c	cbnz	x9, 0x673c84
0000000000673ca0	cmp	x8, x0
0000000000673ca4	b.eq	0x673cb4
0000000000673ca8	ldr	w9, [x8, #0x1c]
0000000000673cac	cmp	w9, w1
0000000000673cb0	b.le	0x673cbc
0000000000673cb4	mov	w0, #0x0
0000000000673cb8	ret
0000000000673cbc	ldr	w0, [x8, #0x20]
0000000000673cc0	ret
```

### `ccDrawingSettings::~ccDrawingSettings()`

- **符号原名**：`__ZN17ccDrawingSettingsD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
000000000067360c	stp	x20, x19, [sp, #-0x20]!
0000000000673610	stp	x29, x30, [sp, #0x10]
0000000000673614	add	x29, sp, #0x10
0000000000673618	mov	x19, x0
000000000067361c	add	x0, x0, #0x50
0000000000673620	ldr	x1, [x19, #0x58]
0000000000673624	bl	__ZNSt3__16__treeINS_12__value_typeIijEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000673628	mov	x0, x19
000000000067362c	ldp	x29, x30, [sp, #0x10]
0000000000673630	ldp	x20, x19, [sp], #0x20
0000000000673634	ret
```

