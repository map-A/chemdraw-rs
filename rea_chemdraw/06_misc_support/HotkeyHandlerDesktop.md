# 类反汇编规范：`HotkeyHandlerDesktop`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `HotkeyHandlerDesktop::HotkeyHandlerDesktop(DocumentMac&)` | 8 | Medium |
| `HotkeyHandlerDesktop::HotkeyHandlerDesktop(DocumentMac&)` | 8 | Medium |
| `HotkeyHandlerDesktop::SelectToolByID(ToolID, short)` | 3 | Trivial/Inline |
| `HotkeyHandlerDesktop::SelectToolByToolbarName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 12 | Medium |
| `HotkeyHandlerDesktop::~HotkeyHandlerDesktop()` | 1 | Trivial/Inline |
| `HotkeyHandlerDesktop::~HotkeyHandlerDesktop()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `HotkeyHandlerDesktop::SelectToolByToolbarName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN20HotkeyHandlerDesktop23SelectToolByToolbarNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
0000000000346164	stp	x29, x30, [sp, #-0x10]!
0000000000346168	mov	x29, sp
000000000034616c	mov	x0, x1
0000000000346170	bl	__ZN14ToolbarContext17StatusBroadcaster21SGetDataSourceFromTagERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
0000000000346174	bl	__ZN14ToolbarContext7Command20SGetCommandForSourceEj
0000000000346178	ldr	w0, [x0, #0x68]
000000000034617c	adrp	x1, 874 ; 0x6b0000
0000000000346180	add	x1, x1, #0xfb8 ; Objc cfstring ref: @"bad cfstring ref"
0000000000346184	mov	w2, #0x0
0000000000346188	mov	x3, #0x0
000000000034618c	ldp	x29, x30, [sp], #0x10
0000000000346190	b	__ZN14ToolbarContext7Command5SFireEjPK10__CFStringiPKNS_14StatusListenerE
```

### `HotkeyHandlerDesktop::HotkeyHandlerDesktop(DocumentMac&)`

- **符号原名**：`__ZN20HotkeyHandlerDesktopC2ER11DocumentMac`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
0000000000346118	stp	x29, x30, [sp, #-0x10]!
000000000034611c	mov	x29, sp
0000000000346120	bl	__ZN13HotkeyHandlerC2ER11DocumentMac
0000000000346124	adrp	x8, 856 ; 0x69e000
0000000000346128	add	x8, x8, #0xfb8
000000000034612c	str	x8, [x0]
0000000000346130	ldp	x29, x30, [sp], #0x10
0000000000346134	ret
```

### `HotkeyHandlerDesktop::HotkeyHandlerDesktop(DocumentMac&)`

- **符号原名**：`__ZN20HotkeyHandlerDesktopC1ER11DocumentMac`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
0000000000346138	stp	x29, x30, [sp, #-0x10]!
000000000034613c	mov	x29, sp
0000000000346140	bl	__ZN13HotkeyHandlerC2ER11DocumentMac
0000000000346144	adrp	x8, 856 ; 0x69e000
0000000000346148	add	x8, x8, #0xfb8
000000000034614c	str	x8, [x0]
0000000000346150	ldp	x29, x30, [sp], #0x10
0000000000346154	ret
```

### `HotkeyHandlerDesktop::~HotkeyHandlerDesktop()`

- **符号原名**：`__ZN20HotkeyHandlerDesktopD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000346198	stp	x29, x30, [sp, #-0x10]!
000000000034619c	mov	x29, sp
00000000003461a0	bl	__ZN13HotkeyHandlerD2Ev
00000000003461a4	ldp	x29, x30, [sp], #0x10
00000000003461a8	b	0x5759a4 ; symbol stub for: __ZdlPv
```

