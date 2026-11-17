# 类反汇编规范：`EnvironmentServiceMac`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `EnvironmentServiceMac::GetSelectionColor() const` | 37 | Complex |
| `EnvironmentServiceMac::~EnvironmentServiceMac()` | 1 | Trivial/Inline |
| `EnvironmentServiceMac::~EnvironmentServiceMac()` | 1 | Trivial/Inline |
| `EnvironmentServiceMac::IsMacOS() const` | 2 | Trivial/Inline |
| `EnvironmentServiceMac::IsWindows() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `EnvironmentServiceMac::GetSelectionColor() const`

- **符号原名**：`__ZNK21EnvironmentServiceMac17GetSelectionColorEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
00000000001b1090	stp	x22, x21, [sp, #-0x30]!
00000000001b1094	stp	x20, x19, [sp, #0x10]
00000000001b1098	stp	x29, x30, [sp, #0x20]
00000000001b109c	add	x29, sp, #0x20
00000000001b10a0	mov	x19, x8
00000000001b10a4	adrp	x8, 1303 ; 0x6c8000
00000000001b10a8	ldr	x0, [x8, #0x840] ; Objc class ref: bad class ref
00000000001b10ac	bl	_objc_msgSend$selectedControlColor
00000000001b10b0	mov	x29, x29
00000000001b10b4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001b10b8	mov	x21, x0
00000000001b10bc	fmov	d0, #0.75000000
00000000001b10c0	bl	"_objc_msgSend$colorWithAlphaComponent:"
00000000001b10c4	mov	x29, x29
00000000001b10c8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001b10cc	mov	x20, x0
00000000001b10d0	mov	x0, x21
00000000001b10d4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001b10d8	cbz	x20, 0x1b10ec
00000000001b10dc	mov	x8, x19
00000000001b10e0	mov	x0, x20
00000000001b10e4	bl	_objc_msgSend$CDColor
00000000001b10e8	b	0x1b10f0
00000000001b10ec	stp	xzr, xzr, [x19]
00000000001b10f0	mov	x0, x20
00000000001b10f4	ldp	x29, x30, [sp, #0x20]
00000000001b10f8	ldp	x20, x19, [sp, #0x10]
00000000001b10fc	ldp	x22, x21, [sp], #0x30
00000000001b1100	b	0x575fd4 ; symbol stub for: _objc_release
00000000001b1104	mov	x19, x0
00000000001b1108	mov	x21, x20
00000000001b110c	b	0x1b1114
00000000001b1110	mov	x19, x0
00000000001b1114	mov	x0, x21
00000000001b1118	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001b111c	mov	x0, x19
00000000001b1120	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

