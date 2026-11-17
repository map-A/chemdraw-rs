# 类反汇编规范：`StCoreTextGuard`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：9

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `StCoreTextGuard::StCoreTextGuard(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, __CFDictionary const*)` | 31 | Medium |
| `StCoreTextGuard::SetString(__CFString const*)` | 16 | Medium |
| `StCoreTextGuard::SetAttributes(__CFDictionary const*)` | 19 | Medium |
| `StCoreTextGuard::StCoreTextGuard(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, __CFDictionary const*)` | 1 | Trivial/Inline |
| `StCoreTextGuard::StCoreTextGuard(__CFString const*, __CFDictionary const*)` | 23 | Medium |
| `StCoreTextGuard::StCoreTextGuard(__CFString const*, __CFDictionary const*)` | 23 | Medium |
| `StCoreTextGuard::~StCoreTextGuard()` | 18 | Medium |
| `StCoreTextGuard::~StCoreTextGuard()` | 1 | Trivial/Inline |
| `StCoreTextGuard::GetCoreTextLine() const` | 21 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `StCoreTextGuard::StCoreTextGuard(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, __CFDictionary const*)`

- **符号原名**：`__ZN15StCoreTextGuardC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPK14__CFDictionary`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
000000000036fbec	stp	x22, x21, [sp, #-0x30]!
000000000036fbf0	stp	x20, x19, [sp, #0x10]
000000000036fbf4	stp	x29, x30, [sp, #0x20]
000000000036fbf8	add	x29, sp, #0x20
000000000036fbfc	mov	x20, x2
000000000036fc00	mov	x19, x0
000000000036fc04	stp	xzr, xzr, [x0]
000000000036fc08	str	xzr, [x0, #0x10]
000000000036fc0c	mov	x0, x1
000000000036fc10	bl	__Z27CFStringCreateWithStdStringRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000036fc14	mov	x21, x0
000000000036fc18	adrp	x8, 779 ; 0x67a000
000000000036fc1c	ldr	x8, [x8, #0xfd8] ; literal pool symbol address: _kCFAllocatorDefault
000000000036fc20	ldr	x0, [x8]
000000000036fc24	adrp	x8, 833 ; 0x6b0000
000000000036fc28	add	x8, x8, #0xfb8 ; Objc cfstring ref: @"bad cfstring ref"
000000000036fc2c	cmp	x21, #0x0
000000000036fc30	csel	x1, x8, x21, eq
000000000036fc34	bl	0x572914 ; symbol stub for: _CFStringCreateCopy
000000000036fc38	str	x0, [x19]
000000000036fc3c	cbz	x21, 0x36fc48
000000000036fc40	mov	x0, x21
000000000036fc44	bl	0x5728c0 ; symbol stub for: _CFRelease
000000000036fc48	mov	x0, x19
000000000036fc4c	mov	x1, x20
000000000036fc50	bl	__ZN15StCoreTextGuard13SetAttributesEPK14__CFDictionary
000000000036fc54	mov	x0, x19
000000000036fc58	ldp	x29, x30, [sp, #0x20]
000000000036fc5c	ldp	x20, x19, [sp, #0x10]
000000000036fc60	ldp	x22, x21, [sp], #0x30
000000000036fc64	ret
```

### `StCoreTextGuard::StCoreTextGuard(__CFString const*, __CFDictionary const*)`

- **符号原名**：`__ZN15StCoreTextGuardC2EPK10__CFStringPK14__CFDictionary`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
000000000036fcf8	stp	x20, x19, [sp, #-0x20]!
000000000036fcfc	stp	x29, x30, [sp, #0x10]
000000000036fd00	add	x29, sp, #0x10
000000000036fd04	mov	x19, x2
000000000036fd08	mov	x20, x0
000000000036fd0c	stp	xzr, xzr, [x0]
000000000036fd10	adrp	x8, 779 ; 0x67a000
000000000036fd14	ldr	x8, [x8, #0xfd8] ; literal pool symbol address: _kCFAllocatorDefault
000000000036fd18	str	xzr, [x0, #0x10]
000000000036fd1c	ldr	x0, [x8]
000000000036fd20	adrp	x8, 833 ; 0x6b0000
000000000036fd24	add	x8, x8, #0xfb8 ; Objc cfstring ref: @"bad cfstring ref"
000000000036fd28	cmp	x1, #0x0
000000000036fd2c	csel	x1, x8, x1, eq
000000000036fd30	bl	0x572914 ; symbol stub for: _CFStringCreateCopy
000000000036fd34	str	x0, [x20]
000000000036fd38	mov	x0, x20
000000000036fd3c	mov	x1, x19
000000000036fd40	bl	__ZN15StCoreTextGuard13SetAttributesEPK14__CFDictionary
000000000036fd44	mov	x0, x20
000000000036fd48	ldp	x29, x30, [sp, #0x10]
000000000036fd4c	ldp	x20, x19, [sp], #0x20
000000000036fd50	ret
```

### `StCoreTextGuard::StCoreTextGuard(__CFString const*, __CFDictionary const*)`

- **符号原名**：`__ZN15StCoreTextGuardC1EPK10__CFStringPK14__CFDictionary`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
000000000036fd54	stp	x20, x19, [sp, #-0x20]!
000000000036fd58	stp	x29, x30, [sp, #0x10]
000000000036fd5c	add	x29, sp, #0x10
000000000036fd60	mov	x19, x2
000000000036fd64	mov	x20, x0
000000000036fd68	stp	xzr, xzr, [x0]
000000000036fd6c	adrp	x8, 779 ; 0x67a000
000000000036fd70	ldr	x8, [x8, #0xfd8] ; literal pool symbol address: _kCFAllocatorDefault
000000000036fd74	str	xzr, [x0, #0x10]
000000000036fd78	ldr	x0, [x8]
000000000036fd7c	adrp	x8, 833 ; 0x6b0000
000000000036fd80	add	x8, x8, #0xfb8 ; Objc cfstring ref: @"bad cfstring ref"
000000000036fd84	cmp	x1, #0x0
000000000036fd88	csel	x1, x8, x1, eq
000000000036fd8c	bl	0x572914 ; symbol stub for: _CFStringCreateCopy
000000000036fd90	str	x0, [x20]
000000000036fd94	mov	x0, x20
000000000036fd98	mov	x1, x19
000000000036fd9c	bl	__ZN15StCoreTextGuard13SetAttributesEPK14__CFDictionary
000000000036fda0	mov	x0, x20
000000000036fda4	ldp	x29, x30, [sp, #0x10]
000000000036fda8	ldp	x20, x19, [sp], #0x20
000000000036fdac	ret
```

### `StCoreTextGuard::GetCoreTextLine() const`

- **符号原名**：`__ZNK15StCoreTextGuard15GetCoreTextLineEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
000000000036fdfc	stp	x20, x19, [sp, #-0x20]!
000000000036fe00	stp	x29, x30, [sp, #0x10]
000000000036fe04	add	x29, sp, #0x10
000000000036fe08	mov	x19, x0
000000000036fe0c	ldr	x8, [x0, #0x10]
000000000036fe10	cbnz	x8, 0x36fe40
000000000036fe14	adrp	x8, 779 ; 0x67a000
000000000036fe18	ldr	x8, [x8, #0xfd8] ; literal pool symbol address: _kCFAllocatorDefault
000000000036fe1c	ldr	x0, [x8]
000000000036fe20	ldp	x1, x2, [x19]
000000000036fe24	bl	0x5727a0 ; symbol stub for: _CFAttributedStringCreate
000000000036fe28	cbz	x0, 0x36fe40
000000000036fe2c	mov	x20, x0
000000000036fe30	bl	0x572eb4 ; symbol stub for: _CTLineCreateWithAttributedString
000000000036fe34	str	x0, [x19, #0x10]
000000000036fe38	mov	x0, x20
000000000036fe3c	bl	0x5728c0 ; symbol stub for: _CFRelease
000000000036fe40	ldr	x0, [x19, #0x10]
000000000036fe44	ldp	x29, x30, [sp, #0x10]
000000000036fe48	ldp	x20, x19, [sp], #0x20
000000000036fe4c	ret
```

### `StCoreTextGuard::SetAttributes(__CFDictionary const*)`

- **符号原名**：`__ZN15StCoreTextGuard13SetAttributesEPK14__CFDictionary`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
000000000036fca8	stp	x20, x19, [sp, #-0x20]!
000000000036fcac	stp	x29, x30, [sp, #0x10]
000000000036fcb0	add	x29, sp, #0x10
000000000036fcb4	mov	x19, x0
000000000036fcb8	adrp	x8, 779 ; 0x67a000
000000000036fcbc	ldr	x8, [x8, #0xfd8] ; literal pool symbol address: _kCFAllocatorDefault
000000000036fcc0	ldr	x0, [x8]
000000000036fcc4	cbz	x1, 0x36fcd0
000000000036fcc8	bl	0x572854 ; symbol stub for: _CFDictionaryCreateCopy
000000000036fccc	b	0x36fce4
000000000036fcd0	mov	x2, #0x0
000000000036fcd4	mov	x3, #0x0
000000000036fcd8	mov	x4, #0x0
000000000036fcdc	mov	x5, #0x0
000000000036fce0	bl	0x572848 ; symbol stub for: _CFDictionaryCreate
000000000036fce4	str	x0, [x19, #0x8]
000000000036fce8	ldp	x29, x30, [sp, #0x10]
000000000036fcec	ldp	x20, x19, [sp], #0x20
000000000036fcf0	ret
```

### `StCoreTextGuard::~StCoreTextGuard()`

- **符号原名**：`__ZN15StCoreTextGuardD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
000000000036fdb0	stp	x20, x19, [sp, #-0x20]!
000000000036fdb4	stp	x29, x30, [sp, #0x10]
000000000036fdb8	add	x29, sp, #0x10
000000000036fdbc	mov	x19, x0
000000000036fdc0	ldr	x0, [x0, #0x10]
000000000036fdc4	cbz	x0, 0x36fdcc
000000000036fdc8	bl	0x5728c0 ; symbol stub for: _CFRelease
000000000036fdcc	ldr	x0, [x19, #0x8]
000000000036fdd0	cbz	x0, 0x36fdd8
000000000036fdd4	bl	0x5728c0 ; symbol stub for: _CFRelease
000000000036fdd8	ldr	x0, [x19]
000000000036fddc	cbz	x0, 0x36fde4
000000000036fde0	bl	0x5728c0 ; symbol stub for: _CFRelease
000000000036fde4	mov	x0, x19
000000000036fde8	ldp	x29, x30, [sp, #0x10]
000000000036fdec	ldp	x20, x19, [sp], #0x20
000000000036fdf0	ret
000000000036fdf4	bl	___clang_call_terminate
```

### `StCoreTextGuard::SetString(__CFString const*)`

- **符号原名**：`__ZN15StCoreTextGuard9SetStringEPK10__CFString`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
000000000036fc68	stp	x20, x19, [sp, #-0x20]!
000000000036fc6c	stp	x29, x30, [sp, #0x10]
000000000036fc70	add	x29, sp, #0x10
000000000036fc74	mov	x19, x0
000000000036fc78	adrp	x8, 779 ; 0x67a000
000000000036fc7c	ldr	x8, [x8, #0xfd8] ; literal pool symbol address: _kCFAllocatorDefault
000000000036fc80	ldr	x0, [x8]
000000000036fc84	adrp	x8, 833 ; 0x6b0000
000000000036fc88	add	x8, x8, #0xfb8 ; Objc cfstring ref: @"bad cfstring ref"
000000000036fc8c	cmp	x1, #0x0
000000000036fc90	csel	x1, x8, x1, eq
000000000036fc94	bl	0x572914 ; symbol stub for: _CFStringCreateCopy
000000000036fc98	str	x0, [x19]
000000000036fc9c	ldp	x29, x30, [sp, #0x10]
000000000036fca0	ldp	x20, x19, [sp], #0x20
000000000036fca4	ret
```

