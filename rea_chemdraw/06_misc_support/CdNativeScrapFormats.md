# 类反汇编规范：`CdNativeScrapFormats`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CdNativeScrapFormats::CdNativeScrapFormats()` | 36 | Complex |
| `CdNativeScrapFormats::CdNativeScrapFormats()` | 1 | Trivial/Inline |
| `CdNativeScrapFormats::~CdNativeScrapFormats()` | 1 | Trivial/Inline |
| `CdNativeScrapFormats::~CdNativeScrapFormats()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CdNativeScrapFormats::CdNativeScrapFormats()`

- **符号原名**：`__ZN20CdNativeScrapFormatsC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
000000000031ccd8	stp	x22, x21, [sp, #-0x30]!
000000000031ccdc	stp	x20, x19, [sp, #0x10]
000000000031cce0	stp	x29, x30, [sp, #0x20]
000000000031cce4	add	x29, sp, #0x20
000000000031cce8	mov	x19, x0
000000000031ccec	bl	__ZN17CdCDXScrapFormatsC2Ev
000000000031ccf0	adrp	x8, 896 ; 0x69c000
000000000031ccf4	add	x8, x8, #0xdd8
000000000031ccf8	add	x8, x8, #0x10
000000000031ccfc	str	x8, [x0]
000000000031cd00	mov	w0, #0x78
000000000031cd04	bl	0x5759bc ; symbol stub for: __Znwm
000000000031cd08	mov	x20, x0
000000000031cd0c	bl	__ZN20CdStructureScrapDataC2Ev
000000000031cd10	mov	x0, x19
000000000031cd14	mov	x1, x20
000000000031cd18	bl	__ZN15CdScrapDataList3AddEP11CdScrapData
000000000031cd1c	mov	x0, x19
000000000031cd20	ldp	x29, x30, [sp, #0x20]
000000000031cd24	ldp	x20, x19, [sp, #0x10]
000000000031cd28	ldp	x22, x21, [sp], #0x30
000000000031cd2c	ret
000000000031cd30	mov	x21, x0
000000000031cd34	mov	x0, x20
000000000031cd38	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000031cd3c	b	0x31cd44
000000000031cd40	mov	x21, x0
000000000031cd44	mov	x0, x21
000000000031cd48	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
000000000031cd4c	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000031cd50	b	0x31cd1c
000000000031cd54	mov	x20, x0
000000000031cd58	mov	x0, x19
000000000031cd5c	bl	__ZN15CdScrapDataListD2Ev
000000000031cd60	mov	x0, x20
000000000031cd64	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdNativeScrapFormats::~CdNativeScrapFormats()`

- **符号原名**：`__ZN20CdNativeScrapFormatsD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000031d268	stp	x29, x30, [sp, #-0x10]!
000000000031d26c	mov	x29, sp
000000000031d270	bl	__ZN15CdScrapDataListD2Ev
000000000031d274	ldp	x29, x30, [sp], #0x10
000000000031d278	b	0x5759a4 ; symbol stub for: __ZdlPv
```

