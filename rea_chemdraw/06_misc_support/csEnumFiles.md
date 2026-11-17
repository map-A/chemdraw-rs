# 类反汇编规范：`csEnumFiles`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `csEnumFiles::csEnumFiles(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned int, unsigned int, unsigned int)` | 38 | Complex |
| `csEnumFiles::csEnumFiles(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned int, unsigned int, unsigned int)` | 1 | Trivial/Inline |
| `csEnumFiles::~csEnumFiles()` | 14 | Medium |
| `csEnumFiles::~csEnumFiles()` | 14 | Medium |
| `csEnumFiles::Next(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 4 | Trivial/Inline |
| `csEnumFiles::NumFound() const` | 3 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `csEnumFiles::csEnumFiles(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned int, unsigned int, unsigned int)`

- **符号原名**：`__ZN11csEnumFilesC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEjjj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：38 行

```asm
00000000002f3e0c	stp	x24, x23, [sp, #-0x40]!
00000000002f3e10	stp	x22, x21, [sp, #0x10]
00000000002f3e14	stp	x20, x19, [sp, #0x20]
00000000002f3e18	stp	x29, x30, [sp, #0x30]
00000000002f3e1c	add	x29, sp, #0x30
00000000002f3e20	mov	x19, x4
00000000002f3e24	mov	x20, x3
00000000002f3e28	mov	x21, x2
00000000002f3e2c	mov	x22, x1
00000000002f3e30	mov	x23, x0
00000000002f3e34	mov	w0, #0x88
00000000002f3e38	bl	0x889298 ; symbol stub for: __Znwm
00000000002f3e3c	strh	wzr, [x0, #0x8]
00000000002f3e40	strb	wzr, [x0, #0xa]
00000000002f3e44	stp	wzr, wzr, [x0, #0xc]
00000000002f3e48	movi.2d	v0, #0000000000000000
00000000002f3e4c	stur	q0, [x0, #0x18]
00000000002f3e50	stur	q0, [x0, #0x28]
00000000002f3e54	stur	q0, [x0, #0x38]
00000000002f3e58	stur	q0, [x0, #0x48]
00000000002f3e5c	stur	q0, [x0, #0x58]
00000000002f3e60	stur	q0, [x0, #0x68]
00000000002f3e64	stp	xzr, xzr, [x0, #0x78]
00000000002f3e68	adrp	x8, 1746 ; 0x9c5000
00000000002f3e6c	add	x8, x8, #0x958
00000000002f3e70	str	x8, [x0]
00000000002f3e74	str	x0, [x23]
00000000002f3e78	mov	x1, x22
00000000002f3e7c	mov	x2, x21
00000000002f3e80	mov	x3, x20
00000000002f3e84	mov	x4, x19
00000000002f3e88	bl	__ZN16csEnumFiles_Base10InitializeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEjjj
00000000002f3e8c	mov	x0, x23
00000000002f3e90	ldp	x29, x30, [sp, #0x30]
00000000002f3e94	ldp	x20, x19, [sp, #0x20]
00000000002f3e98	ldp	x22, x21, [sp, #0x10]
00000000002f3e9c	ldp	x24, x23, [sp], #0x40
00000000002f3ea0	ret
```

### `csEnumFiles::~csEnumFiles()`

- **符号原名**：`__ZN11csEnumFilesD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
00000000002f3ea8	stp	x20, x19, [sp, #-0x20]!
00000000002f3eac	stp	x29, x30, [sp, #0x10]
00000000002f3eb0	add	x29, sp, #0x10
00000000002f3eb4	mov	x19, x0
00000000002f3eb8	ldr	x0, [x0]
00000000002f3ebc	cbz	x0, 0x2f3ecc
00000000002f3ec0	ldr	x8, [x0]
00000000002f3ec4	ldr	x8, [x8, #0x8]
00000000002f3ec8	blr	x8
00000000002f3ecc	str	xzr, [x19]
00000000002f3ed0	mov	x0, x19
00000000002f3ed4	ldp	x29, x30, [sp, #0x10]
00000000002f3ed8	ldp	x20, x19, [sp], #0x20
00000000002f3edc	ret
```

### `csEnumFiles::~csEnumFiles()`

- **符号原名**：`__ZN11csEnumFilesD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
00000000002f3ee0	stp	x20, x19, [sp, #-0x20]!
00000000002f3ee4	stp	x29, x30, [sp, #0x10]
00000000002f3ee8	add	x29, sp, #0x10
00000000002f3eec	mov	x19, x0
00000000002f3ef0	ldr	x0, [x0]
00000000002f3ef4	cbz	x0, 0x2f3f04
00000000002f3ef8	ldr	x8, [x0]
00000000002f3efc	ldr	x8, [x8, #0x8]
00000000002f3f00	blr	x8
00000000002f3f04	str	xzr, [x19]
00000000002f3f08	mov	x0, x19
00000000002f3f0c	ldp	x29, x30, [sp, #0x10]
00000000002f3f10	ldp	x20, x19, [sp], #0x20
00000000002f3f14	ret
```

