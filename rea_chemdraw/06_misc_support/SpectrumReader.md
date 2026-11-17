# 类反汇编规范：`SpectrumReader`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：10

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SpectrumReader::SpectrumReader()` | 10 | Medium |
| `SpectrumReader::SpectrumReader()` | 10 | Medium |
| `SpectrumReader::~SpectrumReader()` | 28 | Medium |
| `SpectrumReader::~SpectrumReader()` | 1 | Trivial/Inline |
| `SpectrumReader::~SpectrumReader()` | 5 | Medium |
| `SpectrumReader::ReadFromMemory(char const*, unsigned int)` | 87 | Complex |
| `SpectrumReader::SetErrorString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |
| `SpectrumReader::GetNumSpectra()` | 40 | Complex |
| `SpectrumReader::GetSpectrum(int)` | 40 | Complex |
| `SpectrumReader::ErrorString()` | 53 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SpectrumReader::ReadFromMemory(char const*, unsigned int)`

- **符号原名**：`__ZN14SpectrumReader14ReadFromMemoryEPKcj`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：87 行

```asm
00000000000de844	sub	sp, sp, #0x50
00000000000de848	stp	x22, x21, [sp, #0x20]
00000000000de84c	stp	x20, x19, [sp, #0x30]
00000000000de850	stp	x29, x30, [sp, #0x40]
00000000000de854	add	x29, sp, #0x40
00000000000de858	mov	x20, x2
00000000000de85c	mov	x21, x1
00000000000de860	mov	x19, x0
00000000000de864	ldr	x0, [x0, #0x18]
00000000000de868	cbz	x0, 0xde870
00000000000de86c	bl	0x575998 ; symbol stub for: __ZdaPv
00000000000de870	stp	xzr, x21, [x19, #0x18]
00000000000de874	str	w20, [x19, #0x28]
00000000000de878	mov	x0, x21
00000000000de87c	mov	x1, x20
00000000000de880	bl	__ZN13JcampCompound7IsValidEPKcj
00000000000de884	cbz	w0, 0xde8ec
00000000000de888	mov	w0, #0x70
00000000000de88c	bl	0x5759bc ; symbol stub for: __Znwm
00000000000de890	adrp	x8, 1444 ; 0x682000
00000000000de894	add	x8, x8, #0x498
00000000000de898	add	x8, x8, #0x10
00000000000de89c	str	x8, [x0]
00000000000de8a0	strb	wzr, [x0, #0x8]
00000000000de8a4	add	x8, x0, #0x18
00000000000de8a8	stp	xzr, x8, [x0, #0x10]
00000000000de8ac	stp	x8, xzr, [x0, #0x20]
00000000000de8b0	str	wzr, [x0, #0x30]
00000000000de8b4	str	xzr, [x0, #0x38]
00000000000de8b8	str	wzr, [x0, #0x40]
00000000000de8bc	movi.2d	v0, #0000000000000000
00000000000de8c0	stur	q0, [x0, #0x48]
00000000000de8c4	stur	q0, [x0, #0x58]
00000000000de8c8	str	wzr, [x0, #0x68]
00000000000de8cc	str	x0, [x19, #0x10]
00000000000de8d0	ldr	x1, [x19, #0x20]
00000000000de8d4	ldr	w2, [x19, #0x28]
00000000000de8d8	ldp	x29, x30, [sp, #0x40]
00000000000de8dc	ldp	x20, x19, [sp, #0x30]
00000000000de8e0	ldp	x22, x21, [sp, #0x20]
00000000000de8e4	add	sp, sp, #0x50
00000000000de8e8	b	__ZN13JcampCompound4ReadEPKcj
00000000000de8ec	ldr	x0, [x19, #0x20]
00000000000de8f0	ldr	w1, [x19, #0x28]
00000000000de8f4	bl	__ZN8Galactic7IsValidEPKcj
00000000000de8f8	cbz	w0, 0xde940
00000000000de8fc	mov	w0, #0x30
00000000000de900	bl	0x5759bc ; symbol stub for: __Znwm
00000000000de904	adrp	x8, 1444 ; 0x682000
00000000000de908	add	x8, x8, #0x4c8
00000000000de90c	add	x8, x8, #0x10
00000000000de910	str	x8, [x0]
00000000000de914	str	wzr, [x0, #0x8]
00000000000de918	movi.2d	v0, #0000000000000000
00000000000de91c	stp	q0, q0, [x0, #0x10]
00000000000de920	str	x0, [x19, #0x8]
00000000000de924	ldr	x1, [x19, #0x20]
00000000000de928	ldr	w2, [x19, #0x28]
00000000000de92c	ldp	x29, x30, [sp, #0x40]
00000000000de930	ldp	x20, x19, [sp, #0x30]
00000000000de934	ldp	x22, x21, [sp, #0x20]
00000000000de938	add	sp, sp, #0x50
00000000000de93c	b	__ZN8Galactic4ReadEPKcj
00000000000de940	adrp	x1, 1338 ; 0x618000
00000000000de944	add	x1, x1, #0xc ; literal pool for: "The data is not a recognizable spectrum data format."
00000000000de948	add	x0, sp, #0x8
00000000000de94c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000de950	add	x0, x19, #0x30
00000000000de954	add	x1, sp, #0x8
00000000000de958	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000000de95c	ldrsb	w8, [sp, #0x1f]
00000000000de960	tbz	w8, #0x1f, 0xde96c
00000000000de964	ldr	x0, [sp, #0x8]
00000000000de968	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000de96c	mov	w0, #0x0
00000000000de970	ldp	x29, x30, [sp, #0x40]
00000000000de974	ldp	x20, x19, [sp, #0x30]
00000000000de978	ldp	x22, x21, [sp, #0x20]
00000000000de97c	add	sp, sp, #0x50
00000000000de980	ret
00000000000de984	mov	x19, x0
00000000000de988	ldrsb	w8, [sp, #0x1f]
00000000000de98c	tbz	w8, #0x1f, 0xde998
00000000000de990	ldr	x0, [sp, #0x8]
00000000000de994	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000de998	mov	x0, x19
00000000000de99c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SpectrumReader::ErrorString()`

- **符号原名**：`__ZN14SpectrumReader11ErrorStringEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：53 行

```asm
00000000000deae8	sub	sp, sp, #0x20
00000000000deaec	stp	x29, x30, [sp, #0x10]
00000000000deaf0	add	x29, sp, #0x10
00000000000deaf4	adrp	x8, 1521 ; 0x6cf000
00000000000deaf8	add	x8, x8, #0xf78
00000000000deafc	ldaprb	w8, [x8]
00000000000deb00	tbz	w8, #0x0, 0xdeb64
00000000000deb04	add	x8, x0, #0x30
00000000000deb08	ldrsb	w9, [x0, #0x47]
00000000000deb0c	tbnz	w9, #0x1f, 0xdeb1c
00000000000deb10	and	x9, x9, #0xff
00000000000deb14	cbnz	x9, 0xdeb54
00000000000deb18	b	0xdeb24
00000000000deb1c	ldr	x9, [x0, #0x38]
00000000000deb20	cbnz	x9, 0xdeb54
00000000000deb24	ldr	x8, [x0, #0x8]
00000000000deb28	cbz	x8, 0xdeb3c
00000000000deb2c	mov	x0, x8
00000000000deb30	ldp	x29, x30, [sp, #0x10]
00000000000deb34	add	sp, sp, #0x20
00000000000deb38	b	__ZN8Galactic11ErrorStringEv
00000000000deb3c	ldr	x8, [x0, #0x10]
00000000000deb40	add	x9, x8, #0x48
00000000000deb44	adrp	x10, 1521 ; 0x6cf000
00000000000deb48	add	x10, x10, #0xf60
00000000000deb4c	cmp	x8, #0x0
00000000000deb50	csel	x8, x10, x9, eq
00000000000deb54	mov	x0, x8
00000000000deb58	ldp	x29, x30, [sp, #0x10]
00000000000deb5c	add	sp, sp, #0x20
00000000000deb60	ret
00000000000deb64	adrp	x8, 1521 ; 0x6cf000
00000000000deb68	add	x8, x8, #0xf78
00000000000deb6c	str	x0, [sp, #0x8]
00000000000deb70	mov	x0, x8
00000000000deb74	bl	0x575a34 ; symbol stub for: ___cxa_guard_acquire
00000000000deb78	mov	x8, x0
00000000000deb7c	ldr	x0, [sp, #0x8]
00000000000deb80	cbz	w8, 0xdeb04
00000000000deb84	adrp	x1, 1521 ; 0x6cf000
00000000000deb88	add	x1, x1, #0xf60
00000000000deb8c	stp	xzr, xzr, [x1]
00000000000deb90	str	xzr, [x1, #0x10]
00000000000deb94	adrp	x0, 1436 ; 0x67a000
00000000000deb98	ldr	x0, [x0, #0x3c0] ; literal pool symbol address: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000000deb9c	adrp	x2, -222 ; 0x0
00000000000deba0	add	x2, x2, #0x0
00000000000deba4	bl	0x5759e0 ; symbol stub for: ___cxa_atexit
00000000000deba8	adrp	x0, 1521 ; 0x6cf000
00000000000debac	add	x0, x0, #0xf78
00000000000debb0	bl	0x575a40 ; symbol stub for: ___cxa_guard_release
00000000000debb4	ldr	x0, [sp, #0x8]
00000000000debb8	b	0xdeb04
```

### `SpectrumReader::GetNumSpectra()`

- **符号原名**：`__ZN14SpectrumReader13GetNumSpectraEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
00000000000de9a8	sub	sp, sp, #0x40
00000000000de9ac	stp	x20, x19, [sp, #0x20]
00000000000de9b0	stp	x29, x30, [sp, #0x30]
00000000000de9b4	add	x29, sp, #0x30
00000000000de9b8	mov	x19, x0
00000000000de9bc	ldr	x0, [x0, #0x8]
00000000000de9c0	cbz	x0, 0xde9d4
00000000000de9c4	ldp	x29, x30, [sp, #0x30]
00000000000de9c8	ldp	x20, x19, [sp, #0x20]
00000000000de9cc	add	sp, sp, #0x40
00000000000de9d0	b	__ZN8Galactic13GetNumSpectraEv
00000000000de9d4	ldr	x0, [x19, #0x10]
00000000000de9d8	cbz	x0, 0xde9ec
00000000000de9dc	ldp	x29, x30, [sp, #0x30]
00000000000de9e0	ldp	x20, x19, [sp, #0x20]
00000000000de9e4	add	sp, sp, #0x40
00000000000de9e8	b	__ZN13JcampCompound13GetNumSpectraEv
00000000000de9ec	adrp	x1, 1338 ; 0x618000
00000000000de9f0	add	x1, x1, #0x41 ; literal pool for: "No spectrum file is open."
00000000000de9f4	add	x0, sp, #0x8
00000000000de9f8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000de9fc	add	x0, x19, #0x30
00000000000dea00	add	x1, sp, #0x8
00000000000dea04	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000000dea08	ldrsb	w8, [sp, #0x1f]
00000000000dea0c	tbz	w8, #0x1f, 0xdea18
00000000000dea10	ldr	x0, [sp, #0x8]
00000000000dea14	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000dea18	mov	w0, #0x0
00000000000dea1c	ldp	x29, x30, [sp, #0x30]
00000000000dea20	ldp	x20, x19, [sp, #0x20]
00000000000dea24	add	sp, sp, #0x40
00000000000dea28	ret
00000000000dea2c	mov	x19, x0
00000000000dea30	ldrsb	w8, [sp, #0x1f]
00000000000dea34	tbz	w8, #0x1f, 0xdea40
00000000000dea38	ldr	x0, [sp, #0x8]
00000000000dea3c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000dea40	mov	x0, x19
00000000000dea44	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SpectrumReader::GetSpectrum(int)`

- **符号原名**：`__ZN14SpectrumReader11GetSpectrumEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
00000000000dea48	sub	sp, sp, #0x40
00000000000dea4c	stp	x20, x19, [sp, #0x20]
00000000000dea50	stp	x29, x30, [sp, #0x30]
00000000000dea54	add	x29, sp, #0x30
00000000000dea58	mov	x19, x0
00000000000dea5c	ldr	x0, [x0, #0x8]
00000000000dea60	cbz	x0, 0xdea74
00000000000dea64	ldp	x29, x30, [sp, #0x30]
00000000000dea68	ldp	x20, x19, [sp, #0x20]
00000000000dea6c	add	sp, sp, #0x40
00000000000dea70	b	__ZN8Galactic11GetSpectrumEi
00000000000dea74	ldr	x0, [x19, #0x10]
00000000000dea78	cbz	x0, 0xdea8c
00000000000dea7c	ldp	x29, x30, [sp, #0x30]
00000000000dea80	ldp	x20, x19, [sp, #0x20]
00000000000dea84	add	sp, sp, #0x40
00000000000dea88	b	__ZN13JcampCompound11GetSpectrumEi
00000000000dea8c	adrp	x1, 1338 ; 0x618000
00000000000dea90	add	x1, x1, #0x41 ; literal pool for: "No spectrum file is open."
00000000000dea94	add	x0, sp, #0x8
00000000000dea98	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000dea9c	add	x0, x19, #0x30
00000000000deaa0	add	x1, sp, #0x8
00000000000deaa4	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000000deaa8	ldrsb	w8, [sp, #0x1f]
00000000000deaac	tbz	w8, #0x1f, 0xdeab8
00000000000deab0	ldr	x0, [sp, #0x8]
00000000000deab4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000deab8	mov	x0, #0x0
00000000000deabc	ldp	x29, x30, [sp, #0x30]
00000000000deac0	ldp	x20, x19, [sp, #0x20]
00000000000deac4	add	sp, sp, #0x40
00000000000deac8	ret
00000000000deacc	mov	x19, x0
00000000000dead0	ldrsb	w8, [sp, #0x1f]
00000000000dead4	tbz	w8, #0x1f, 0xdeae0
00000000000dead8	ldr	x0, [sp, #0x8]
00000000000deadc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000deae0	mov	x0, x19
00000000000deae4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SpectrumReader::~SpectrumReader()`

- **符号原名**：`__ZN14SpectrumReaderD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
00000000000de7bc	stp	x20, x19, [sp, #-0x20]!
00000000000de7c0	stp	x29, x30, [sp, #0x10]
00000000000de7c4	add	x29, sp, #0x10
00000000000de7c8	mov	x19, x0
00000000000de7cc	adrp	x8, 1444 ; 0x682000
00000000000de7d0	add	x8, x8, #0x478
00000000000de7d4	str	x8, [x0]
00000000000de7d8	ldr	x0, [x0, #0x10]
00000000000de7dc	cbz	x0, 0xde7ec
00000000000de7e0	ldr	x8, [x0]
00000000000de7e4	ldr	x8, [x8, #0x8]
00000000000de7e8	blr	x8
00000000000de7ec	ldr	x0, [x19, #0x8]
00000000000de7f0	cbz	x0, 0xde800
00000000000de7f4	ldr	x8, [x0]
00000000000de7f8	ldr	x8, [x8, #0x8]
00000000000de7fc	blr	x8
00000000000de800	ldr	x0, [x19, #0x18]
00000000000de804	cbz	x0, 0xde80c
00000000000de808	bl	0x575998 ; symbol stub for: __ZdaPv
00000000000de80c	ldrsb	w8, [x19, #0x47]
00000000000de810	tbz	w8, #0x1f, 0xde81c
00000000000de814	ldr	x0, [x19, #0x30]
00000000000de818	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000de81c	mov	x0, x19
00000000000de820	ldp	x29, x30, [sp, #0x10]
00000000000de824	ldp	x20, x19, [sp], #0x20
00000000000de828	ret
```

### `SpectrumReader::SpectrumReader()`

- **符号原名**：`__ZN14SpectrumReaderC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
00000000000de76c	adrp	x8, 1444 ; 0x682000
00000000000de770	add	x8, x8, #0x478
00000000000de774	str	x8, [x0]
00000000000de778	stp	xzr, xzr, [x0, #0x38]
00000000000de77c	str	xzr, [x0, #0x30]
00000000000de780	movi.2d	v0, #0000000000000000
00000000000de784	stur	q0, [x0, #0x8]
00000000000de788	stur	q0, [x0, #0x18]
00000000000de78c	str	wzr, [x0, #0x28]
00000000000de790	ret
```

### `SpectrumReader::SpectrumReader()`

- **符号原名**：`__ZN14SpectrumReaderC1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
00000000000de794	adrp	x8, 1444 ; 0x682000
00000000000de798	add	x8, x8, #0x478
00000000000de79c	str	x8, [x0]
00000000000de7a0	stp	xzr, xzr, [x0, #0x38]
00000000000de7a4	str	xzr, [x0, #0x30]
00000000000de7a8	movi.2d	v0, #0000000000000000
00000000000de7ac	stur	q0, [x0, #0x8]
00000000000de7b0	stur	q0, [x0, #0x18]
00000000000de7b4	str	wzr, [x0, #0x28]
00000000000de7b8	ret
```

### `SpectrumReader::~SpectrumReader()`

- **符号原名**：`__ZN14SpectrumReaderD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000000de830	stp	x29, x30, [sp, #-0x10]!
00000000000de834	mov	x29, sp
00000000000de838	bl	__ZN14SpectrumReaderD2Ev
00000000000de83c	ldp	x29, x30, [sp], #0x10
00000000000de840	b	0x5759a4 ; symbol stub for: __ZdlPv
```

