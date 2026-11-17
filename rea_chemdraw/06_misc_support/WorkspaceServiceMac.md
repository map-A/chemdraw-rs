# 类反汇编规范：`WorkspaceServiceMac`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `WorkspaceServiceMac::OpenURL(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 52 | Complex |
| `WorkspaceServiceMac::~WorkspaceServiceMac()` | 1 | Trivial/Inline |
| `WorkspaceServiceMac::~WorkspaceServiceMac()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `WorkspaceServiceMac::OpenURL(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK19WorkspaceServiceMac7OpenURLERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：52 行

```asm
000000000063e904	stp	x22, x21, [sp, #-0x30]!
000000000063e908	stp	x20, x19, [sp, #0x10]
000000000063e90c	stp	x29, x30, [sp, #0x20]
000000000063e910	add	x29, sp, #0x20
000000000063e914	mov	x20, x1
000000000063e918	adrp	x8, 930 ; 0x9e0000
000000000063e91c	ldr	x0, [x8, #0x228] ; Objc class ref: bad class ref
000000000063e920	bl	_objc_msgSend$sharedWorkspace
000000000063e924	mov	x29, x29
000000000063e928	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000063e92c	mov	x19, x0
000000000063e930	adrp	x8, 930 ; 0x9e0000
000000000063e934	ldr	x21, [x8, #0x230] ; Objc class ref: bad class ref
000000000063e938	adrp	x8, 930 ; 0x9e0000
000000000063e93c	ldr	x0, [x8, #0x220] ; Objc class ref: bad class ref
000000000063e940	mov	x2, x20
000000000063e944	bl	"_objc_msgSend$stringWithStdUTF8String:"
000000000063e948	mov	x29, x29
000000000063e94c	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000063e950	mov	x20, x0
000000000063e954	mov	x0, x21
000000000063e958	mov	x2, x20
000000000063e95c	bl	"_objc_msgSend$URLWithString:"
000000000063e960	mov	x29, x29
000000000063e964	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000063e968	mov	x21, x0
000000000063e96c	mov	x0, x19
000000000063e970	mov	x2, x21
000000000063e974	bl	"_objc_msgSend$openURL:"
000000000063e978	mov	x0, x21
000000000063e97c	bl	0x88970c ; symbol stub for: _objc_release
000000000063e980	mov	x0, x20
000000000063e984	bl	0x88970c ; symbol stub for: _objc_release
000000000063e988	mov	x0, x19
000000000063e98c	ldp	x29, x30, [sp, #0x20]
000000000063e990	ldp	x20, x19, [sp, #0x10]
000000000063e994	ldp	x22, x21, [sp], #0x30
000000000063e998	b	0x88970c ; symbol stub for: _objc_release
000000000063e99c	mov	x1, x21
000000000063e9a0	mov	x21, x0
000000000063e9a4	mov	x0, x1
000000000063e9a8	bl	0x88970c ; symbol stub for: _objc_release
000000000063e9ac	b	0x63e9b4
000000000063e9b0	mov	x21, x0
000000000063e9b4	mov	x0, x20
000000000063e9b8	bl	0x88970c ; symbol stub for: _objc_release
000000000063e9bc	b	0x63e9c4
000000000063e9c0	mov	x21, x0
000000000063e9c4	mov	x0, x19
000000000063e9c8	bl	0x88970c ; symbol stub for: _objc_release
000000000063e9cc	mov	x0, x21
000000000063e9d0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

