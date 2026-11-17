# 类反汇编规范：`CdPictureScrapFormats`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CdPictureScrapFormats::CdPictureScrapFormats()` | 73 | Complex |
| `CdPictureScrapFormats::CdPictureScrapFormats()` | 1 | Trivial/Inline |
| `CdPictureScrapFormats::~CdPictureScrapFormats()` | 1 | Trivial/Inline |
| `CdPictureScrapFormats::~CdPictureScrapFormats()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CdPictureScrapFormats::CdPictureScrapFormats()`

- **符号原名**：`__ZN21CdPictureScrapFormatsC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：73 行

```asm
000000000031cd6c	stp	x22, x21, [sp, #-0x30]!
000000000031cd70	stp	x20, x19, [sp, #0x10]
000000000031cd74	stp	x29, x30, [sp, #0x20]
000000000031cd78	add	x29, sp, #0x20
000000000031cd7c	mov	x19, x0
000000000031cd80	bl	__ZN20CdNativeScrapFormatsC2Ev
000000000031cd84	adrp	x8, 896 ; 0x69c000
000000000031cd88	add	x8, x8, #0xdf8
000000000031cd8c	add	x8, x8, #0x10
000000000031cd90	str	x8, [x0]
000000000031cd94	mov	w0, #0x3
000000000031cd98	bl	__Z18IsFeatureAvailable7Feature
000000000031cd9c	tbnz	w0, #0x0, 0x31cdac
000000000031cda0	mov	w0, #0x7
000000000031cda4	bl	__Z18IsFeatureAvailable7Feature
000000000031cda8	cbz	w0, 0x31cdbc
000000000031cdac	bl	__ZN17CdSketchScrapData7SCreateEv
000000000031cdb0	mov	x1, x0
000000000031cdb4	mov	x0, x19
000000000031cdb8	bl	__ZN15CdScrapDataList3AddEP11CdScrapData
000000000031cdbc	mov	w0, #0x25
000000000031cdc0	bl	__Z18IsFeatureAvailable7Feature
000000000031cdc4	cbz	w0, 0x31ce00
000000000031cdc8	mov	w0, #0x30
000000000031cdcc	bl	0x5759bc ; symbol stub for: __Znwm
000000000031cdd0	mov	x20, x0
000000000031cdd4	bl	__ZN11CwReferenceC2Ev
000000000031cdd8	stp	xzr, xzr, [x20, #0x10]
000000000031cddc	str	xzr, [x20, #0x20]
000000000031cde0	adrp	x8, 899 ; 0x69f000
000000000031cde4	add	x8, x8, #0x50
000000000031cde8	add	x8, x8, #0x10
000000000031cdec	str	x8, [x20]
000000000031cdf0	strb	wzr, [x20, #0x28]
000000000031cdf4	mov	x0, x19
000000000031cdf8	mov	x1, x20
000000000031cdfc	bl	__ZN15CdScrapDataList3AddEP11CdScrapData
000000000031ce00	mov	w0, #0x4
000000000031ce04	bl	__Z18IsFeatureAvailable7Feature
000000000031ce08	cbz	w0, 0x31ce40
000000000031ce0c	mov	w0, #0x28
000000000031ce10	bl	0x5759bc ; symbol stub for: __Znwm
000000000031ce14	mov	x20, x0
000000000031ce18	bl	__ZN11CwReferenceC2Ev
000000000031ce1c	stp	xzr, xzr, [x20, #0x10]
000000000031ce20	str	xzr, [x20, #0x20]
000000000031ce24	adrp	x8, 864 ; 0x67c000
000000000031ce28	add	x8, x8, #0x3d0
000000000031ce2c	add	x8, x8, #0x10
000000000031ce30	str	x8, [x20]
000000000031ce34	mov	x0, x19
000000000031ce38	mov	x1, x20
000000000031ce3c	bl	__ZN15CdScrapDataList3AddEP11CdScrapData
000000000031ce40	mov	x0, x19
000000000031ce44	ldp	x29, x30, [sp, #0x20]
000000000031ce48	ldp	x20, x19, [sp, #0x10]
000000000031ce4c	ldp	x22, x21, [sp], #0x30
000000000031ce50	ret
000000000031ce54	b	0x31ce58
000000000031ce58	mov	x21, x0
000000000031ce5c	mov	x0, x20
000000000031ce60	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000031ce64	b	0x31ce6c
000000000031ce68	mov	x21, x0
000000000031ce6c	mov	x0, x21
000000000031ce70	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
000000000031ce74	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000031ce78	b	0x31ce40
000000000031ce7c	mov	x20, x0
000000000031ce80	mov	x0, x19
000000000031ce84	bl	__ZN15CdScrapDataListD2Ev
000000000031ce88	mov	x0, x20
000000000031ce8c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdPictureScrapFormats::~CdPictureScrapFormats()`

- **符号原名**：`__ZN21CdPictureScrapFormatsD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000031d280	stp	x29, x30, [sp, #-0x10]!
000000000031d284	mov	x29, sp
000000000031d288	bl	__ZN15CdScrapDataListD2Ev
000000000031d28c	ldp	x29, x30, [sp], #0x10
000000000031d290	b	0x5759a4 ; symbol stub for: __ZdlPv
```

