# 类反汇编规范：`CDXReaderMac`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXReaderMac::CDXReaderMac(Page*, FontConversionTable&, cs::MatrixTemplate2D<double> const&, bool, cs::MatrixTemplate2D<double> const&, bool, PastePreference, std::__1::map<int, CDAtom*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, CDAtom*>>>&, cs::PointTemplate3D<double> const&)` | 13 | Medium |
| `CDXReaderMac::CDXReaderMac(Page*, FontConversionTable&, cs::MatrixTemplate2D<double> const&, bool, cs::MatrixTemplate2D<double> const&, bool, PastePreference, std::__1::map<int, CDAtom*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, CDAtom*>>>&, cs::PointTemplate3D<double> const&)` | 13 | Medium |
| `CDXReaderMac::~CDXReaderMac()` | 1 | Trivial/Inline |
| `CDXReaderMac::~CDXReaderMac()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXReaderMac::CDXReaderMac(Page*, FontConversionTable&, cs::MatrixTemplate2D<double> const&, bool, cs::MatrixTemplate2D<double> const&, bool, PastePreference, std::__1::map<int, CDAtom*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, CDAtom*>>>&, cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN12CDXReaderMacC1EP4PageR19FontConversionTableRKN2cs16MatrixTemplate2DIdEEbS8_b15PastePreferenceRNSt3__13mapIiP6CDAtomNSA_4lessIiEENSA_9allocatorINSA_4pairIKiSD_EEEEEERKNS4_15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
00000000004b91f0	sub	sp, sp, #0x20
00000000004b91f4	stp	x29, x30, [sp, #0x10]
00000000004b91f8	add	x29, sp, #0x10
00000000004b91fc	ldp	x8, x9, [x29, #0x10]
00000000004b9200	stp	x8, x9, [sp]
00000000004b9204	bl	__ZN9CDXReaderC2EP4PageR19FontConversionTableRKN2cs16MatrixTemplate2DIdEEbS8_b15PastePreferenceRNSt3__13mapIiP6CDAtomNSA_4lessIiEENSA_9allocatorINSA_4pairIKiSD_EEEEEERKNS4_15PointTemplate3DIdEE
00000000004b9208	adrp	x8, 499 ; 0x6ac000
00000000004b920c	add	x8, x8, #0xe80
00000000004b9210	add	x8, x8, #0x10
00000000004b9214	str	x8, [x0]
00000000004b9218	ldp	x29, x30, [sp, #0x10]
00000000004b921c	add	sp, sp, #0x20
00000000004b9220	ret
```

### `CDXReaderMac::CDXReaderMac(Page*, FontConversionTable&, cs::MatrixTemplate2D<double> const&, bool, cs::MatrixTemplate2D<double> const&, bool, PastePreference, std::__1::map<int, CDAtom*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, CDAtom*>>>&, cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN12CDXReaderMacC2EP4PageR19FontConversionTableRKN2cs16MatrixTemplate2DIdEEbS8_b15PastePreferenceRNSt3__13mapIiP6CDAtomNSA_4lessIiEENSA_9allocatorINSA_4pairIKiSD_EEEEEERKNS4_15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
00000000004b9224	sub	sp, sp, #0x20
00000000004b9228	stp	x29, x30, [sp, #0x10]
00000000004b922c	add	x29, sp, #0x10
00000000004b9230	ldp	x8, x9, [x29, #0x10]
00000000004b9234	stp	x8, x9, [sp]
00000000004b9238	bl	__ZN9CDXReaderC2EP4PageR19FontConversionTableRKN2cs16MatrixTemplate2DIdEEbS8_b15PastePreferenceRNSt3__13mapIiP6CDAtomNSA_4lessIiEENSA_9allocatorINSA_4pairIKiSD_EEEEEERKNS4_15PointTemplate3DIdEE
00000000004b923c	adrp	x8, 499 ; 0x6ac000
00000000004b9240	add	x8, x8, #0xe80
00000000004b9244	add	x8, x8, #0x10
00000000004b9248	str	x8, [x0]
00000000004b924c	ldp	x29, x30, [sp, #0x10]
00000000004b9250	add	sp, sp, #0x20
00000000004b9254	ret
```

### `CDXReaderMac::~CDXReaderMac()`

- **符号原名**：`__ZN12CDXReaderMacD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004b925c	stp	x29, x30, [sp, #-0x10]!
00000000004b9260	mov	x29, sp
00000000004b9264	bl	__ZN9CDXReaderD2Ev
00000000004b9268	ldp	x29, x30, [sp], #0x10
00000000004b926c	b	0x5759a4 ; symbol stub for: __ZdlPv
```

