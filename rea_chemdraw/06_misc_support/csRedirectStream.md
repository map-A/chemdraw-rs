# 类反汇编规范：`csRedirectStream`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `csRedirectStream::Redirect(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, std::__1::basic_streambuf<char, std::__1::char_traits<char>>*)` | 30 | Medium |
| `csRedirectStream::~csRedirectStream()` | 19 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `csRedirectStream::Redirect(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, std::__1::basic_streambuf<char, std::__1::char_traits<char>>*)`

- **符号原名**：`__ZN16csRedirectStream8RedirectERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEPNS0_15basic_streambufIcS3_EE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
000000000002d30c	stp	x22, x21, [sp, #-0x30]!
000000000002d310	stp	x20, x19, [sp, #0x10]
000000000002d314	stp	x29, x30, [sp, #0x20]
000000000002d318	add	x29, sp, #0x20
000000000002d31c	mov	x19, x2
000000000002d320	mov	x20, x1
000000000002d324	mov	x21, x0
000000000002d328	ldr	x8, [x0]
000000000002d32c	cbz	x8, 0x2d34c
000000000002d330	ldr	x9, [x8]
000000000002d334	ldur	x9, [x9, #-0x18]
000000000002d338	add	x0, x8, x9
000000000002d33c	ldr	x8, [x21, #0x8]
000000000002d340	str	x8, [x0, #0x28]
000000000002d344	mov	w1, #0x0
000000000002d348	bl	0x8891a8 ; symbol stub for: __ZNSt3__18ios_base5clearEj
000000000002d34c	stp	x20, xzr, [x21]
000000000002d350	ldr	x8, [x20]
000000000002d354	ldur	x9, [x8, #-0x18]
000000000002d358	add	x9, x20, x9
000000000002d35c	ldr	x9, [x9, #0x28]
000000000002d360	str	x9, [x21, #0x8]
000000000002d364	ldur	x8, [x8, #-0x18]
000000000002d368	add	x0, x20, x8
000000000002d36c	str	x19, [x0, #0x28]
000000000002d370	mov	w1, #0x0
000000000002d374	ldp	x29, x30, [sp, #0x20]
000000000002d378	ldp	x20, x19, [sp, #0x10]
000000000002d37c	ldp	x22, x21, [sp], #0x30
000000000002d380	b	0x8891a8 ; symbol stub for: __ZNSt3__18ios_base5clearEj
```

### `csRedirectStream::~csRedirectStream()`

- **符号原名**：`__ZN16csRedirectStreamD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
000000000002d384	stp	x20, x19, [sp, #-0x20]!
000000000002d388	stp	x29, x30, [sp, #0x10]
000000000002d38c	add	x29, sp, #0x10
000000000002d390	mov	x19, x0
000000000002d394	ldr	x8, [x0]
000000000002d398	cbz	x8, 0x2d3b8
000000000002d39c	ldr	x9, [x8]
000000000002d3a0	ldur	x9, [x9, #-0x18]
000000000002d3a4	add	x0, x8, x9
000000000002d3a8	ldr	x8, [x19, #0x8]
000000000002d3ac	str	x8, [x0, #0x28]
000000000002d3b0	mov	w1, #0x0
000000000002d3b4	bl	0x8891a8 ; symbol stub for: __ZNSt3__18ios_base5clearEj
000000000002d3b8	stp	xzr, xzr, [x19]
000000000002d3bc	mov	x0, x19
000000000002d3c0	ldp	x29, x30, [sp, #0x10]
000000000002d3c4	ldp	x20, x19, [sp], #0x20
000000000002d3c8	ret
000000000002d3cc	bl	___clang_call_terminate
```

