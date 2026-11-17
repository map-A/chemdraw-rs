# 类反汇编规范：`ccFile_iostreambuf`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccFile_iostreambuf::sync()` | 24 | Medium |
| `ccFile_iostreambuf::xsputn(char const*, int)` | 14 | Medium |
| `ccFile_iostreambuf::~ccFile_iostreambuf()` | 1 | Trivial/Inline |
| `ccFile_iostreambuf::~ccFile_iostreambuf()` | 5 | Medium |
| `ccFile_iostreambuf::~ccFile_iostreambuf()` | 15 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccFile_iostreambuf::sync()`

- **符号原名**：`__ZN18ccFile_iostreambuf4syncEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
00000000002b9698	stp	x20, x19, [sp, #-0x20]!
00000000002b969c	stp	x29, x30, [sp, #0x10]
00000000002b96a0	add	x29, sp, #0x10
00000000002b96a4	ldr	x1, [x0, #0x28]
00000000002b96a8	cbz	x1, 0x2b96e0
00000000002b96ac	mov	x19, x0
00000000002b96b0	ldr	x8, [x0, #0x30]
00000000002b96b4	subs	x2, x8, x1
00000000002b96b8	b.eq	0x2b96e0
00000000002b96bc	ldr	w0, [x19, #0x40]
00000000002b96c0	mov	x3, #0x0
00000000002b96c4	mov	x4, #0x0
00000000002b96c8	bl	__ZL11ccFileWriteiPKvxPP5ccErrPx
00000000002b96cc	cbz	w0, 0x2b96e8
00000000002b96d0	mov	w0, #0x0
00000000002b96d4	ldr	x8, [x19, #0x28]
00000000002b96d8	str	x8, [x19, #0x30]
00000000002b96dc	b	0x2b96ec
00000000002b96e0	mov	w0, #0x0
00000000002b96e4	b	0x2b96ec
00000000002b96e8	mov	w0, #-0x1
00000000002b96ec	ldp	x29, x30, [sp, #0x10]
00000000002b96f0	ldp	x20, x19, [sp], #0x20
00000000002b96f4	ret
```

### `ccFile_iostreambuf::~ccFile_iostreambuf()`

- **符号原名**：`__ZN18ccFile_iostreambufD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
00000000002b9fa0	stp	x20, x19, [sp, #-0x20]!
00000000002b9fa4	stp	x29, x30, [sp, #0x10]
00000000002b9fa8	add	x29, sp, #0x10
00000000002b9fac	mov	x19, x0
00000000002b9fb0	adrp	x8, 1802 ; 0x9c3000
00000000002b9fb4	add	x8, x8, #0xa30
00000000002b9fb8	str	x8, [x0]
00000000002b9fbc	ldr	x0, [x0, #0x48]
00000000002b9fc0	cbz	x0, 0x2b9fcc
00000000002b9fc4	str	x0, [x19, #0x50]
00000000002b9fc8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b9fcc	mov	x0, x19
00000000002b9fd0	ldp	x29, x30, [sp, #0x10]
00000000002b9fd4	ldp	x20, x19, [sp], #0x20
00000000002b9fd8	b	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
```

### `ccFile_iostreambuf::xsputn(char const*, int)`

- **符号原名**：`__ZN18ccFile_iostreambuf6xsputnEPKci`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
00000000002b96f8	stp	x20, x19, [sp, #-0x20]!
00000000002b96fc	stp	x29, x30, [sp, #0x10]
00000000002b9700	add	x29, sp, #0x10
00000000002b9704	mov	x19, x2
00000000002b9708	ldr	w0, [x0, #0x40]
00000000002b970c	sxtw	x2, w19
00000000002b9710	mov	x3, #0x0
00000000002b9714	mov	x4, #0x0
00000000002b9718	bl	__ZL11ccFileWriteiPKvxPP5ccErrPx
00000000002b971c	cmp	w0, #0x0
00000000002b9720	csel	w0, w19, wzr, ne
00000000002b9724	ldp	x29, x30, [sp, #0x10]
00000000002b9728	ldp	x20, x19, [sp], #0x20
00000000002b972c	ret
```

### `ccFile_iostreambuf::~ccFile_iostreambuf()`

- **符号原名**：`__ZN18ccFile_iostreambufD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000002b9eb0	stp	x29, x30, [sp, #-0x10]!
00000000002b9eb4	mov	x29, sp
00000000002b9eb8	bl	__ZN18ccFile_iostreambufD2Ev
00000000002b9ebc	ldp	x29, x30, [sp], #0x10
00000000002b9ec0	b	0x889280 ; symbol stub for: __ZdlPv
```

