# 类反汇编规范：`CdCDXScrapFormats`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CdCDXScrapFormats::CdCDXScrapFormats()` | 64 | Complex |
| `CdCDXScrapFormats::CdCDXScrapFormats()` | 1 | Trivial/Inline |
| `CdCDXScrapFormats::~CdCDXScrapFormats()` | 1 | Trivial/Inline |
| `CdCDXScrapFormats::~CdCDXScrapFormats()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CdCDXScrapFormats::CdCDXScrapFormats()`

- **符号原名**：`__ZN17CdCDXScrapFormatsC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：64 行

```asm
000000000031cbd4	stp	x22, x21, [sp, #-0x30]!
000000000031cbd8	stp	x20, x19, [sp, #0x10]
000000000031cbdc	stp	x29, x30, [sp, #0x20]
000000000031cbe0	add	x29, sp, #0x20
000000000031cbe4	mov	x19, x0
000000000031cbe8	add	x8, x0, #0x8
000000000031cbec	stp	xzr, xzr, [x0, #0x18]
000000000031cbf0	str	x8, [x0, #0x10]
000000000031cbf4	adrp	x9, 896 ; 0x69c000
000000000031cbf8	add	x9, x9, #0xdb8
000000000031cbfc	add	x9, x9, #0x10
000000000031cc00	stp	x9, x8, [x0]
000000000031cc04	mov	w0, #0x28
000000000031cc08	bl	0x5759bc ; symbol stub for: __Znwm
000000000031cc0c	mov	x20, x0
000000000031cc10	bl	__ZN11CwReferenceC2Ev
000000000031cc14	stp	xzr, xzr, [x20, #0x10]
000000000031cc18	str	xzr, [x20, #0x20]
000000000031cc1c	adrp	x8, 888 ; 0x694000
000000000031cc20	add	x8, x8, #0x6c8
000000000031cc24	add	x8, x8, #0x10
000000000031cc28	str	x8, [x20]
000000000031cc2c	mov	x0, x19
000000000031cc30	mov	x1, x20
000000000031cc34	bl	__ZN15CdScrapDataList3AddEP11CdScrapData
000000000031cc38	mov	w0, #0x48
000000000031cc3c	bl	__Z18IsFeatureAvailable7Feature
000000000031cc40	cbz	w0, 0x31cc84
000000000031cc44	mov	w0, #0x28
000000000031cc48	bl	0x5759bc ; symbol stub for: __Znwm
000000000031cc4c	mov	x20, x0
000000000031cc50	str	xzr, [x0, #0x20]
000000000031cc54	movi.2d	v0, #0000000000000000
000000000031cc58	stp	q0, q0, [x0]
000000000031cc5c	bl	__ZN11CwReferenceC2Ev
000000000031cc60	stp	xzr, xzr, [x20, #0x10]
000000000031cc64	str	xzr, [x20, #0x20]
000000000031cc68	adrp	x8, 865 ; 0x67d000
000000000031cc6c	add	x8, x8, #0xb50
000000000031cc70	add	x8, x8, #0x10
000000000031cc74	str	x8, [x20]
000000000031cc78	mov	x0, x19
000000000031cc7c	mov	x1, x20
000000000031cc80	bl	__ZN15CdScrapDataList3AddEP11CdScrapData
000000000031cc84	mov	x0, x19
000000000031cc88	ldp	x29, x30, [sp, #0x20]
000000000031cc8c	ldp	x20, x19, [sp, #0x10]
000000000031cc90	ldp	x22, x21, [sp], #0x30
000000000031cc94	ret
000000000031cc98	b	0x31cc9c
000000000031cc9c	mov	x21, x0
000000000031cca0	mov	x0, x20
000000000031cca4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000031cca8	b	0x31ccb0
000000000031ccac	mov	x21, x0
000000000031ccb0	mov	x0, x21
000000000031ccb4	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
000000000031ccb8	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000031ccbc	b	0x31cc84
000000000031ccc0	mov	x20, x0
000000000031ccc4	mov	x0, x19
000000000031ccc8	bl	__ZN15CdScrapDataListD2Ev
000000000031cccc	mov	x0, x20
000000000031ccd0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdCDXScrapFormats::~CdCDXScrapFormats()`

- **符号原名**：`__ZN17CdCDXScrapFormatsD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000031d250	stp	x29, x30, [sp, #-0x10]!
000000000031d254	mov	x29, sp
000000000031d258	bl	__ZN15CdScrapDataListD2Ev
000000000031d25c	ldp	x29, x30, [sp], #0x10
000000000031d260	b	0x5759a4 ; symbol stub for: __ZdlPv
```

