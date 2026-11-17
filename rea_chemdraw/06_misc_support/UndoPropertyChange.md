# 类反汇编规范：`UndoPropertyChange`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoPropertyChange::UndoPropertyChange(CDStoichiometryGrid*, int, CDVariant, bool)` | 36 | Complex |
| `UndoPropertyChange::~UndoPropertyChange()` | 13 | Medium |
| `UndoPropertyChange::~UndoPropertyChange()` | 14 | Medium |
| `UndoPropertyChange::Perform()` | 115 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoPropertyChange::Perform()`

- **符号原名**：`__ZN18UndoPropertyChange7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：115 行

```asm
00000000003318f0	sub	sp, sp, #0x70
00000000003318f4	stp	x24, x23, [sp, #0x30]
00000000003318f8	stp	x22, x21, [sp, #0x40]
00000000003318fc	stp	x20, x19, [sp, #0x50]
0000000000331900	stp	x29, x30, [sp, #0x60]
0000000000331904	add	x29, sp, #0x60
0000000000331908	ldr	w8, [x0, #0x20]
000000000033190c	ubfx	w9, w8, #8, #8
0000000000331910	ubfx	w10, w8, #16, #8
0000000000331914	cmp	w8, #0x100
0000000000331918	csel	w8, wzr, w10, lt
000000000033191c	csinv	w21, w9, wzr, ge
0000000000331920	str	w8, [sp, #0x1c]
0000000000331924	ldr	x8, [x0, #0x18]
0000000000331928	mov	x9, x8
000000000033192c	ldr	x11, [x9, #0xf8]!
0000000000331930	cbz	x11, 0x331a88
0000000000331934	mov	x19, x0
0000000000331938	mov	x10, x9
000000000033193c	ldr	w12, [x11, #0x20]
0000000000331940	add	x13, x11, #0x8
0000000000331944	cmp	w12, w21
0000000000331948	csel	x12, x13, x11, lt
000000000033194c	csel	x10, x10, x11, lt
0000000000331950	ldr	x11, [x12]
0000000000331954	cbnz	x11, 0x33193c
0000000000331958	cmp	x10, x9
000000000033195c	b.eq	0x331a88
0000000000331960	ldr	w9, [x10, #0x20]
0000000000331964	cmp	w9, w21
0000000000331968	b.gt	0x331a88
000000000033196c	str	w21, [sp, #0x20]
0000000000331970	add	x0, x8, #0xf0
0000000000331974	add	x8, sp, #0x20
0000000000331978	str	x8, [sp]
000000000033197c	adrp	x20, 841 ; 0x67a000
0000000000331980	ldr	x20, [x20, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000331984	add	x1, sp, #0x20
0000000000331988	mov	x3, sp
000000000033198c	add	x4, sp, #0x28
0000000000331990	mov	x2, x20
0000000000331994	bl	__ZNSt3__16__treeINS_12__value_typeIiP18CReactionComponentEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000331998	ldr	x8, [x0, #0x28]
000000000033199c	add	x0, x8, #0x20
00000000003319a0	add	x22, sp, #0x1c
00000000003319a4	str	x22, [sp]
00000000003319a8	add	x23, sp, #0x20
00000000003319ac	add	x1, sp, #0x1c
00000000003319b0	mov	x3, sp
00000000003319b4	add	x4, sp, #0x20
00000000003319b8	mov	x2, x20
00000000003319bc	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000003319c0	ldr	x8, [x0, #0x28]
00000000003319c4	cbz	x8, 0x331a88
00000000003319c8	ldr	x8, [x19, #0x18]
00000000003319cc	str	w21, [sp, #0x20]
00000000003319d0	add	x0, x8, #0xf0
00000000003319d4	str	x23, [sp]
00000000003319d8	adrp	x20, 841 ; 0x67a000
00000000003319dc	ldr	x20, [x20, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003319e0	add	x1, sp, #0x20
00000000003319e4	mov	x3, sp
00000000003319e8	add	x4, sp, #0x28
00000000003319ec	mov	x2, x20
00000000003319f0	bl	__ZNSt3__16__treeINS_12__value_typeIiP18CReactionComponentEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000003319f4	ldr	x8, [x0, #0x28]
00000000003319f8	add	x0, x8, #0x20
00000000003319fc	str	x22, [sp]
0000000000331a00	add	x1, sp, #0x1c
0000000000331a04	mov	x3, sp
0000000000331a08	add	x4, sp, #0x20
0000000000331a0c	mov	x2, x20
0000000000331a10	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000331a14	ldr	x8, [x0, #0x28]
0000000000331a18	ldr	x20, [x8, #0x18]
0000000000331a1c	add	x0, x19, #0x28
0000000000331a20	mov	x8, sp
0000000000331a24	bl	__ZNK9CDVariant8AsStringEv
0000000000331a28	ldr	x8, [x20]
0000000000331a2c	ldr	x8, [x8, #0x480]
0000000000331a30	mov	x1, sp
0000000000331a34	mov	x0, x20
0000000000331a38	mov	w2, #0x0
0000000000331a3c	blr	x8
0000000000331a40	ldrsb	w8, [sp, #0x17]
0000000000331a44	tbz	w8, #0x1f, 0x331a50
0000000000331a48	ldr	x0, [sp]
0000000000331a4c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000331a50	ldr	x20, [x19, #0x18]
0000000000331a54	ldr	w19, [x19, #0x20]
0000000000331a58	ldr	x8, [x20]
0000000000331a5c	ldr	x8, [x8, #0x1c0]
0000000000331a60	mov	x0, x20
0000000000331a64	blr	x8
0000000000331a68	mov	x0, x20
0000000000331a6c	mov	x1, x19
0000000000331a70	mov	w2, #0x1
0000000000331a74	bl	__ZN19CDStoichiometryGrid16OnPropertyChangeEib
0000000000331a78	ldr	x8, [x20]
0000000000331a7c	ldr	x8, [x8, #0x1c0]
0000000000331a80	mov	x0, x20
0000000000331a84	blr	x8
0000000000331a88	ldp	x29, x30, [sp, #0x60]
0000000000331a8c	ldp	x20, x19, [sp, #0x50]
0000000000331a90	ldp	x22, x21, [sp, #0x40]
0000000000331a94	ldp	x24, x23, [sp, #0x30]
0000000000331a98	add	sp, sp, #0x70
0000000000331a9c	ret
0000000000331aa0	mov	x19, x0
0000000000331aa4	ldrsb	w8, [sp, #0x17]
0000000000331aa8	tbz	w8, #0x1f, 0x331ab4
0000000000331aac	ldr	x0, [sp]
0000000000331ab0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000331ab4	mov	x0, x19
0000000000331ab8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoPropertyChange::UndoPropertyChange(CDStoichiometryGrid*, int, CDVariant, bool)`

- **符号原名**：`__ZN18UndoPropertyChangeC2EP19CDStoichiometryGridi9CDVariantb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
00000000003317f4	stp	x24, x23, [sp, #-0x40]!
00000000003317f8	stp	x22, x21, [sp, #0x10]
00000000003317fc	stp	x20, x19, [sp, #0x20]
0000000000331800	stp	x29, x30, [sp, #0x30]
0000000000331804	add	x29, sp, #0x30
0000000000331808	mov	x20, x4
000000000033180c	mov	x21, x3
0000000000331810	mov	x22, x2
0000000000331814	mov	x23, x1
0000000000331818	mov	x19, x0
000000000033181c	ldr	x8, [x1, #0x70]
0000000000331820	ldr	x1, [x8, #0x8]
0000000000331824	mov	w2, #0xcc
0000000000331828	bl	__ZN11UndoCommandC2EP11DocumentMaci
000000000033182c	adrp	x8, 876 ; 0x69d000
0000000000331830	add	x8, x8, #0x710
0000000000331834	add	x8, x8, #0x10
0000000000331838	str	x8, [x0]
000000000033183c	str	x23, [x0, #0x18]
0000000000331840	str	w22, [x0, #0x20]
0000000000331844	add	x0, x0, #0x28
0000000000331848	mov	x1, x21
000000000033184c	bl	__ZN9CDVariantC1ERKS_
0000000000331850	eor	w8, w20, #0x1
0000000000331854	strb	w8, [x19, #0x70]
0000000000331858	mov	x0, x19
000000000033185c	ldp	x29, x30, [sp, #0x30]
0000000000331860	ldp	x20, x19, [sp, #0x20]
0000000000331864	ldp	x22, x21, [sp, #0x10]
0000000000331868	ldp	x24, x23, [sp], #0x40
000000000033186c	ret
0000000000331870	mov	x20, x0
0000000000331874	mov	x0, x19
0000000000331878	bl	__ZN11UndoCommandD2Ev
000000000033187c	mov	x0, x20
0000000000331880	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoPropertyChange::~UndoPropertyChange()`

- **符号原名**：`__ZN18UndoPropertyChangeD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
00000000003318b8	stp	x20, x19, [sp, #-0x20]!
00000000003318bc	stp	x29, x30, [sp, #0x10]
00000000003318c0	add	x29, sp, #0x10
00000000003318c4	mov	x19, x0
00000000003318c8	adrp	x8, 876 ; 0x69d000
00000000003318cc	add	x8, x8, #0x710
00000000003318d0	add	x8, x8, #0x10
00000000003318d4	str	x8, [x0], #0x28
00000000003318d8	bl	__ZN9CDVariantD1Ev
00000000003318dc	mov	x0, x19
00000000003318e0	bl	__ZN11UndoCommandD2Ev
00000000003318e4	ldp	x29, x30, [sp, #0x10]
00000000003318e8	ldp	x20, x19, [sp], #0x20
00000000003318ec	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `UndoPropertyChange::~UndoPropertyChange()`

- **符号原名**：`__ZN18UndoPropertyChangeD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
0000000000331884	stp	x20, x19, [sp, #-0x20]!
0000000000331888	stp	x29, x30, [sp, #0x10]
000000000033188c	add	x29, sp, #0x10
0000000000331890	mov	x19, x0
0000000000331894	adrp	x8, 876 ; 0x69d000
0000000000331898	add	x8, x8, #0x710
000000000033189c	add	x8, x8, #0x10
00000000003318a0	str	x8, [x0], #0x28
00000000003318a4	bl	__ZN9CDVariantD1Ev
00000000003318a8	mov	x0, x19
00000000003318ac	ldp	x29, x30, [sp, #0x10]
00000000003318b0	ldp	x20, x19, [sp], #0x20
00000000003318b4	b	__ZN11UndoCommandD2Ev
```

