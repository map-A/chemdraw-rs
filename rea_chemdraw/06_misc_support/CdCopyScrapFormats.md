# 类反汇编规范：`CdCopyScrapFormats`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CdCopyScrapFormats::CdCopyScrapFormats(bool)` | 39 | Complex |
| `CdCopyScrapFormats::CdCopyScrapFormats(bool)` | 1 | Trivial/Inline |
| `CdCopyScrapFormats::~CdCopyScrapFormats()` | 1 | Trivial/Inline |
| `CdCopyScrapFormats::~CdCopyScrapFormats()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CdCopyScrapFormats::CdCopyScrapFormats(bool)`

- **符号原名**：`__ZN18CdCopyScrapFormatsC2Eb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：39 行

```asm
000000000031ce94	stp	x22, x21, [sp, #-0x30]!
000000000031ce98	stp	x20, x19, [sp, #0x10]
000000000031ce9c	stp	x29, x30, [sp, #0x20]
000000000031cea0	add	x29, sp, #0x20
000000000031cea4	mov	x20, x1
000000000031cea8	mov	x19, x0
000000000031ceac	bl	__ZN21CdPictureScrapFormatsC2Ev
000000000031ceb0	adrp	x8, 896 ; 0x69c000
000000000031ceb4	add	x8, x8, #0xe18
000000000031ceb8	add	x8, x8, #0x10
000000000031cebc	str	x8, [x0]
000000000031cec0	cbz	w20, 0x31cee4
000000000031cec4	mov	w0, #0x70
000000000031cec8	bl	0x5759bc ; symbol stub for: __Znwm
000000000031cecc	mov	x20, x0
000000000031ced0	mov	w1, #0x0
000000000031ced4	bl	__ZN15CdTextScrapDataC1E13TextPasteType
000000000031ced8	mov	x0, x19
000000000031cedc	mov	x1, x20
000000000031cee0	bl	__ZN15CdScrapDataList3AddEP11CdScrapData
000000000031cee4	mov	x0, x19
000000000031cee8	ldp	x29, x30, [sp, #0x20]
000000000031ceec	ldp	x20, x19, [sp, #0x10]
000000000031cef0	ldp	x22, x21, [sp], #0x30
000000000031cef4	ret
000000000031cef8	mov	x21, x0
000000000031cefc	mov	x0, x20
000000000031cf00	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000031cf04	b	0x31cf0c
000000000031cf08	mov	x21, x0
000000000031cf0c	mov	x0, x21
000000000031cf10	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
000000000031cf14	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000031cf18	b	0x31cee4
000000000031cf1c	mov	x20, x0
000000000031cf20	mov	x0, x19
000000000031cf24	bl	__ZN15CdScrapDataListD2Ev
000000000031cf28	mov	x0, x20
000000000031cf2c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdCopyScrapFormats::~CdCopyScrapFormats()`

- **符号原名**：`__ZN18CdCopyScrapFormatsD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000031d298	stp	x29, x30, [sp, #-0x10]!
000000000031d29c	mov	x29, sp
000000000031d2a0	bl	__ZN15CdScrapDataListD2Ev
000000000031d2a4	ldp	x29, x30, [sp], #0x10
000000000031d2a8	b	0x5759a4 ; symbol stub for: __ZdlPv
```

