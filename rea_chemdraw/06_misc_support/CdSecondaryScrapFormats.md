# 类反汇编规范：`CdSecondaryScrapFormats`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CdSecondaryScrapFormats::CdSecondaryScrapFormats(bool)` | 127 | Complex |
| `CdSecondaryScrapFormats::CdSecondaryScrapFormats(bool)` | 1 | Trivial/Inline |
| `CdSecondaryScrapFormats::~CdSecondaryScrapFormats()` | 1 | Trivial/Inline |
| `CdSecondaryScrapFormats::~CdSecondaryScrapFormats()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CdSecondaryScrapFormats::CdSecondaryScrapFormats(bool)`

- **符号原名**：`__ZN23CdSecondaryScrapFormatsC2Eb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：127 行

```asm
000000000031d04c	stp	x20, x19, [sp, #-0x20]!
000000000031d050	stp	x29, x30, [sp, #0x10]
000000000031d054	add	x29, sp, #0x10
000000000031d058	mov	x19, x0
000000000031d05c	add	x8, x0, #0x8
000000000031d060	stp	xzr, xzr, [x0, #0x18]
000000000031d064	str	x8, [x0, #0x10]
000000000031d068	adrp	x9, 895 ; 0x69c000
000000000031d06c	add	x9, x9, #0xe60
000000000031d070	add	x9, x9, #0x10
000000000031d074	stp	x9, x8, [x0]
000000000031d078	cbz	w1, 0x31d0d0
000000000031d07c	mov	w0, #0x70
000000000031d080	bl	0x5759bc ; symbol stub for: __Znwm
000000000031d084	mov	x20, x0
000000000031d088	mov	w1, #0x0
000000000031d08c	bl	__ZN15CdTextScrapDataC1E13TextPasteType
000000000031d090	mov	x0, x19
000000000031d094	mov	x1, x20
000000000031d098	bl	__ZN15CdScrapDataList3AddEP11CdScrapData
000000000031d09c	mov	w0, #0x28
000000000031d0a0	bl	0x5759bc ; symbol stub for: __Znwm
000000000031d0a4	mov	x20, x0
000000000031d0a8	bl	__ZN11CwReferenceC2Ev
000000000031d0ac	stp	xzr, xzr, [x20, #0x10]
000000000031d0b0	str	xzr, [x20, #0x20]
000000000031d0b4	adrp	x8, 894 ; 0x69b000
000000000031d0b8	add	x8, x8, #0x920
000000000031d0bc	add	x8, x8, #0x10
000000000031d0c0	str	x8, [x20]
000000000031d0c4	mov	x0, x19
000000000031d0c8	mov	x1, x20
000000000031d0cc	bl	__ZN15CdScrapDataList3AddEP11CdScrapData
000000000031d0d0	mov	w0, #0x78
000000000031d0d4	bl	0x5759bc ; symbol stub for: __Znwm
000000000031d0d8	mov	x20, x0
000000000031d0dc	bl	__ZN20CdStructureScrapDataC2Ev
000000000031d0e0	mov	x0, x19
000000000031d0e4	mov	x1, x20
000000000031d0e8	bl	__ZN15CdScrapDataList3AddEP11CdScrapData
000000000031d0ec	mov	w0, #0x3
000000000031d0f0	bl	__Z18IsFeatureAvailable7Feature
000000000031d0f4	tbnz	w0, #0x0, 0x31d104
000000000031d0f8	mov	w0, #0x7
000000000031d0fc	bl	__Z18IsFeatureAvailable7Feature
000000000031d100	cbz	w0, 0x31d114
000000000031d104	bl	__ZN17CdSketchScrapData7SCreateEv
000000000031d108	mov	x1, x0
000000000031d10c	mov	x0, x19
000000000031d110	bl	__ZN15CdScrapDataList3AddEP11CdScrapData
000000000031d114	mov	w0, #0x25
000000000031d118	bl	__Z18IsFeatureAvailable7Feature
000000000031d11c	cbz	w0, 0x31d158
000000000031d120	mov	w0, #0x30
000000000031d124	bl	0x5759bc ; symbol stub for: __Znwm
000000000031d128	mov	x20, x0
000000000031d12c	bl	__ZN11CwReferenceC2Ev
000000000031d130	stp	xzr, xzr, [x20, #0x10]
000000000031d134	str	xzr, [x20, #0x20]
000000000031d138	adrp	x8, 898 ; 0x69f000
000000000031d13c	add	x8, x8, #0x50
000000000031d140	add	x8, x8, #0x10
000000000031d144	str	x8, [x20]
000000000031d148	strb	wzr, [x20, #0x28]
000000000031d14c	mov	x0, x19
000000000031d150	mov	x1, x20
000000000031d154	bl	__ZN15CdScrapDataList3AddEP11CdScrapData
000000000031d158	mov	w0, #0x4
000000000031d15c	bl	__Z18IsFeatureAvailable7Feature
000000000031d160	cbz	w0, 0x31d198
000000000031d164	mov	w0, #0x28
000000000031d168	bl	0x5759bc ; symbol stub for: __Znwm
000000000031d16c	mov	x20, x0
000000000031d170	bl	__ZN11CwReferenceC2Ev
000000000031d174	stp	xzr, xzr, [x20, #0x10]
000000000031d178	str	xzr, [x20, #0x20]
000000000031d17c	adrp	x8, 863 ; 0x67c000
000000000031d180	add	x8, x8, #0x3d0
000000000031d184	add	x8, x8, #0x10
000000000031d188	str	x8, [x20]
000000000031d18c	mov	x0, x19
000000000031d190	mov	x1, x20
000000000031d194	bl	__ZN15CdScrapDataList3AddEP11CdScrapData
000000000031d198	mov	w0, #0x1a
000000000031d19c	bl	__Z18IsFeatureAvailable7Feature
000000000031d1a0	cbz	w0, 0x31d1dc
000000000031d1a4	mov	w0, #0x40
000000000031d1a8	bl	0x5759bc ; symbol stub for: __Znwm
000000000031d1ac	mov	x20, x0
000000000031d1b0	bl	__ZN11CwReferenceC2Ev
000000000031d1b4	stp	xzr, xzr, [x20, #0x10]
000000000031d1b8	stp	xzr, xzr, [x20, #0x20]
000000000031d1bc	adrp	x8, 863 ; 0x67c000
000000000031d1c0	add	x8, x8, #0x478
000000000031d1c4	add	x8, x8, #0x10
000000000031d1c8	str	x8, [x20]
000000000031d1cc	stp	xzr, xzr, [x20, #0x30]
000000000031d1d0	mov	x0, x19
000000000031d1d4	mov	x1, x20
000000000031d1d8	bl	__ZN15CdScrapDataList3AddEP11CdScrapData
000000000031d1dc	mov	x0, x19
000000000031d1e0	ldp	x29, x30, [sp, #0x10]
000000000031d1e4	ldp	x20, x19, [sp], #0x20
000000000031d1e8	ret
000000000031d1ec	b	0x31d1f8
000000000031d1f0	b	0x31d1f8
000000000031d1f4	b	0x31d1f8
000000000031d1f8	mov	x8, x20
000000000031d1fc	mov	x20, x0
000000000031d200	mov	x0, x8
000000000031d204	b	0x31d218
000000000031d208	b	0x31d20c
000000000031d20c	mov	x1, x20
000000000031d210	mov	x20, x0
000000000031d214	mov	x0, x1
000000000031d218	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000031d21c	b	0x31d224
000000000031d220	mov	x20, x0
000000000031d224	mov	x0, x20
000000000031d228	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
000000000031d22c	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000031d230	b	0x31d1dc
000000000031d234	mov	x20, x0
000000000031d238	mov	x0, x19
000000000031d23c	bl	__ZN15CdScrapDataListD2Ev
000000000031d240	mov	x0, x20
000000000031d244	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdSecondaryScrapFormats::~CdSecondaryScrapFormats()`

- **符号原名**：`__ZN23CdSecondaryScrapFormatsD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000031d2b0	stp	x29, x30, [sp, #-0x10]!
000000000031d2b4	mov	x29, sp
000000000031d2b8	bl	__ZN15CdScrapDataListD2Ev
000000000031d2bc	ldp	x29, x30, [sp], #0x10
000000000031d2c0	b	0x5759a4 ; symbol stub for: __ZdlPv
```

