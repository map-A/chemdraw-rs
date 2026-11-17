# 类反汇编规范：`ComplementaryFragmentAnalyzer`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ComplementaryFragmentAnalyzer::~ComplementaryFragmentAnalyzer()` | 20 | Medium |
| `ComplementaryFragmentAnalyzer::ComplementaryFragmentAnalyzer(std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>> const&, std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>> const&)` | 52 | Complex |
| `ComplementaryFragmentAnalyzer::MapComplementarity()` | 51 | Complex |
| `ComplementaryFragmentAnalyzer::ComplementaryFragmentAnalyzer(std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>> const&, std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>> const&)` | 1 | Trivial/Inline |
| `ComplementaryFragmentAnalyzer::HasComplementaryBases() const` | 4 | Trivial/Inline |
| `ComplementaryFragmentAnalyzer::HasSharedHydrogenBonds() const` | 2 | Trivial/Inline |
| `ComplementaryFragmentAnalyzer::GetSaturatedComplementaryMap() const` | 3 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ComplementaryFragmentAnalyzer::ComplementaryFragmentAnalyzer(std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>> const&, std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>> const&)`

- **符号原名**：`__ZN29ComplementaryFragmentAnalyzerC2ERKNSt3__16vectorIP6CDAtomNS0_9allocatorIS3_EEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：52 行

```asm
00000000001d8d0c	stp	x22, x21, [sp, #-0x30]!
00000000001d8d10	stp	x20, x19, [sp, #0x10]
00000000001d8d14	stp	x29, x30, [sp, #0x20]
00000000001d8d18	add	x29, sp, #0x20
00000000001d8d1c	mov	x21, x2
00000000001d8d20	mov	x19, x0
00000000001d8d24	mov	x20, x0
00000000001d8d28	str	xzr, [x20, #0x20]!
00000000001d8d2c	stp	xzr, xzr, [x0, #0x28]
00000000001d8d30	stp	xzr, xzr, [x0, #0x8]
00000000001d8d34	str	xzr, [x0]
00000000001d8d38	strb	wzr, [x0, #0x18]
00000000001d8d3c	ldp	x8, x2, [x1]
00000000001d8d40	sub	x9, x2, x8
00000000001d8d44	asr	x3, x9, #3
00000000001d8d48	mov	x0, x20
00000000001d8d4c	mov	x1, x8
00000000001d8d50	bl	__ZNSt3__16vectorIP6CDAtomNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000001d8d54	mov	x22, x19
00000000001d8d58	str	xzr, [x22, #0x38]!
00000000001d8d5c	stp	xzr, xzr, [x22, #0x8]
00000000001d8d60	ldp	x1, x2, [x21]
00000000001d8d64	sub	x8, x2, x1
00000000001d8d68	asr	x3, x8, #3
00000000001d8d6c	mov	x0, x22
00000000001d8d70	bl	__ZNSt3__16vectorIP6CDAtomNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000001d8d74	mov	x0, x19
00000000001d8d78	bl	__ZN29ComplementaryFragmentAnalyzer18MapComplementarityEv
00000000001d8d7c	mov	x0, x19
00000000001d8d80	ldp	x29, x30, [sp, #0x20]
00000000001d8d84	ldp	x20, x19, [sp, #0x10]
00000000001d8d88	ldp	x22, x21, [sp], #0x30
00000000001d8d8c	ret
00000000001d8d90	mov	x21, x0
00000000001d8d94	ldr	x0, [x22]
00000000001d8d98	cbz	x0, 0x1d8dac
00000000001d8d9c	str	x0, [x19, #0x40]
00000000001d8da0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001d8da4	b	0x1d8dac
00000000001d8da8	mov	x21, x0
00000000001d8dac	ldr	x0, [x20]
00000000001d8db0	cbz	x0, 0x1d8dc4
00000000001d8db4	str	x0, [x19, #0x28]
00000000001d8db8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001d8dbc	b	0x1d8dc4
00000000001d8dc0	mov	x21, x0
00000000001d8dc4	ldr	x0, [x19]
00000000001d8dc8	cbz	x0, 0x1d8dd4
00000000001d8dcc	str	x0, [x19, #0x8]
00000000001d8dd0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001d8dd4	mov	x0, x21
00000000001d8dd8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ComplementaryFragmentAnalyzer::MapComplementarity()`

- **符号原名**：`__ZN29ComplementaryFragmentAnalyzer18MapComplementarityEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：51 行

```asm
00000000001d8ddc	sub	sp, sp, #0x50
00000000001d8de0	stp	x22, x21, [sp, #0x20]
00000000001d8de4	stp	x20, x19, [sp, #0x30]
00000000001d8de8	stp	x29, x30, [sp, #0x40]
00000000001d8dec	add	x29, sp, #0x40
00000000001d8df0	mov	x19, x0
00000000001d8df4	add	x0, x0, #0x20
00000000001d8df8	add	x1, x19, #0x38
00000000001d8dfc	add	x22, sp, #0x8
00000000001d8e00	add	x8, sp, #0x8
00000000001d8e04	bl	__ZN26ComplementaryAnalyzerUtils30FindBestPairingBetweenTwoListsERKNSt3__16vectorIP6CDAtomNS0_9allocatorIS3_EEEES8_
00000000001d8e08	ldp	x20, x21, [sp, #0x8]
00000000001d8e0c	cmp	x20, x21
00000000001d8e10	b.eq	0x1d8e64
00000000001d8e14	cmp	x22, x19
00000000001d8e18	b.eq	0x1d8e38
00000000001d8e1c	sub	x8, x21, x20
00000000001d8e20	asr	x3, x8, #4
00000000001d8e24	mov	x0, x19
00000000001d8e28	mov	x1, x20
00000000001d8e2c	mov	x2, x21
00000000001d8e30	bl	__ZNSt3__16vectorINS_4pairIP6CDAtomS3_EENS_9allocatorIS4_EEE18__assign_with_sizeB8ue170006IPS4_S9_EEvT_T0_l
00000000001d8e34	ldp	x20, x21, [sp, #0x8]
00000000001d8e38	strb	wzr, [x19, #0x18]
00000000001d8e3c	cmp	x20, x21
00000000001d8e40	b.eq	0x1d8e60
00000000001d8e44	ldp	x0, x1, [x20]
00000000001d8e48	bl	__ZN26ComplementaryAnalyzerUtils37HasSharedHydrogenBondsBetweenMonomersERK6CDAtomS2_
00000000001d8e4c	cbnz	w0, 0x1d8e58
00000000001d8e50	add	x20, x20, #0x10
00000000001d8e54	b	0x1d8e3c
00000000001d8e58	mov	w8, #0x1
00000000001d8e5c	strb	w8, [x19, #0x18]
00000000001d8e60	ldr	x20, [sp, #0x8]
00000000001d8e64	cbz	x20, 0x1d8e74
00000000001d8e68	str	x20, [sp, #0x10]
00000000001d8e6c	mov	x0, x20
00000000001d8e70	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001d8e74	ldp	x29, x30, [sp, #0x40]
00000000001d8e78	ldp	x20, x19, [sp, #0x30]
00000000001d8e7c	ldp	x22, x21, [sp, #0x20]
00000000001d8e80	add	sp, sp, #0x50
00000000001d8e84	ret
00000000001d8e88	b	0x1d8e8c
00000000001d8e8c	mov	x19, x0
00000000001d8e90	ldr	x0, [sp, #0x8]
00000000001d8e94	cbz	x0, 0x1d8ea0
00000000001d8e98	str	x0, [sp, #0x10]
00000000001d8e9c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001d8ea0	mov	x0, x19
00000000001d8ea4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ComplementaryFragmentAnalyzer::~ComplementaryFragmentAnalyzer()`

- **符号原名**：`__ZN29ComplementaryFragmentAnalyzerD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
00000000001b131c	stp	x20, x19, [sp, #-0x20]!
00000000001b1320	stp	x29, x30, [sp, #0x10]
00000000001b1324	add	x29, sp, #0x10
00000000001b1328	mov	x19, x0
00000000001b132c	ldr	x0, [x0, #0x38]
00000000001b1330	cbz	x0, 0x1b133c
00000000001b1334	str	x0, [x19, #0x40]
00000000001b1338	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001b133c	ldr	x0, [x19, #0x20]
00000000001b1340	cbz	x0, 0x1b134c
00000000001b1344	str	x0, [x19, #0x28]
00000000001b1348	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001b134c	ldr	x0, [x19]
00000000001b1350	cbz	x0, 0x1b135c
00000000001b1354	str	x0, [x19, #0x8]
00000000001b1358	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001b135c	mov	x0, x19
00000000001b1360	ldp	x29, x30, [sp, #0x10]
00000000001b1364	ldp	x20, x19, [sp], #0x20
00000000001b1368	ret
```

