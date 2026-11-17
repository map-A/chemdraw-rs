# 类反汇编规范：`CdPasteScrapFormatsBase`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CdPasteScrapFormatsBase::CdPasteScrapFormatsBase()` | 70 | Complex |
| `CdPasteScrapFormatsBase::~CdPasteScrapFormatsBase()` | 1 | Trivial/Inline |
| `CdPasteScrapFormatsBase::~CdPasteScrapFormatsBase()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CdPasteScrapFormatsBase::CdPasteScrapFormatsBase()`

- **符号原名**：`__ZN23CdPasteScrapFormatsBaseC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：70 行

```asm
000000000031cf34	stp	x22, x21, [sp, #-0x30]!
000000000031cf38	stp	x20, x19, [sp, #0x10]
000000000031cf3c	stp	x29, x30, [sp, #0x20]
000000000031cf40	add	x29, sp, #0x20
000000000031cf44	mov	x19, x0
000000000031cf48	bl	__ZN20CdNativeScrapFormatsC2Ev
000000000031cf4c	adrp	x8, 896 ; 0x69c000
000000000031cf50	add	x8, x8, #0xe38
000000000031cf54	add	x8, x8, #0x10
000000000031cf58	str	x8, [x0]
000000000031cf5c	mov	w0, #0x3
000000000031cf60	bl	__Z18IsFeatureAvailable7Feature
000000000031cf64	cbz	w0, 0x31cf78
000000000031cf68	bl	__ZN17CdSketchScrapData7SCreateEv
000000000031cf6c	mov	x1, x0
000000000031cf70	mov	x0, x19
000000000031cf74	bl	__ZN15CdScrapDataList3AddEP11CdScrapData
000000000031cf78	mov	w0, #0x25
000000000031cf7c	bl	__Z18IsFeatureAvailable7Feature
000000000031cf80	cbz	w0, 0x31cfbc
000000000031cf84	mov	w0, #0x30
000000000031cf88	bl	0x5759bc ; symbol stub for: __Znwm
000000000031cf8c	mov	x20, x0
000000000031cf90	bl	__ZN11CwReferenceC2Ev
000000000031cf94	stp	xzr, xzr, [x20, #0x10]
000000000031cf98	str	xzr, [x20, #0x20]
000000000031cf9c	adrp	x8, 899 ; 0x69f000
000000000031cfa0	add	x8, x8, #0x50
000000000031cfa4	add	x8, x8, #0x10
000000000031cfa8	str	x8, [x20]
000000000031cfac	strb	wzr, [x20, #0x28]
000000000031cfb0	mov	x0, x19
000000000031cfb4	mov	x1, x20
000000000031cfb8	bl	__ZN15CdScrapDataList3AddEP11CdScrapData
000000000031cfbc	mov	w0, #0x26
000000000031cfc0	bl	__Z18IsFeatureAvailable7Feature
000000000031cfc4	cbz	w0, 0x31cffc
000000000031cfc8	mov	w0, #0x28
000000000031cfcc	bl	0x5759bc ; symbol stub for: __Znwm
000000000031cfd0	mov	x20, x0
000000000031cfd4	bl	__ZN11CwReferenceC2Ev
000000000031cfd8	stp	xzr, xzr, [x20, #0x10]
000000000031cfdc	str	xzr, [x20, #0x20]
000000000031cfe0	adrp	x8, 864 ; 0x67c000
000000000031cfe4	add	x8, x8, #0x3d0
000000000031cfe8	add	x8, x8, #0x10
000000000031cfec	str	x8, [x20]
000000000031cff0	mov	x0, x19
000000000031cff4	mov	x1, x20
000000000031cff8	bl	__ZN15CdScrapDataList3AddEP11CdScrapData
000000000031cffc	mov	x0, x19
000000000031d000	ldp	x29, x30, [sp, #0x20]
000000000031d004	ldp	x20, x19, [sp, #0x10]
000000000031d008	ldp	x22, x21, [sp], #0x30
000000000031d00c	ret
000000000031d010	b	0x31d014
000000000031d014	mov	x21, x0
000000000031d018	mov	x0, x20
000000000031d01c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000031d020	b	0x31d028
000000000031d024	mov	x21, x0
000000000031d028	mov	x0, x21
000000000031d02c	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
000000000031d030	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000031d034	b	0x31cffc
000000000031d038	mov	x20, x0
000000000031d03c	mov	x0, x19
000000000031d040	bl	__ZN15CdScrapDataListD2Ev
000000000031d044	mov	x0, x20
000000000031d048	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

