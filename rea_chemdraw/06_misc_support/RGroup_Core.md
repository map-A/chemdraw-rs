# 类反汇编规范：`RGroup_Core`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `RGroup_Core::RGroup_Core(ccSet const&, int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int)` | 31 | Medium |
| `RGroup_Core::~RGroup_Core()` | 12 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `RGroup_Core::RGroup_Core(ccSet const&, int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int)`

- **符号原名**：`__ZN11RGroup_CoreC2ERK5ccSetiRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
00000000005518d0	stp	x22, x21, [sp, #-0x30]!
00000000005518d4	stp	x20, x19, [sp, #0x10]
00000000005518d8	stp	x29, x30, [sp, #0x20]
00000000005518dc	add	x29, sp, #0x20
00000000005518e0	mov	x20, x4
00000000005518e4	mov	x21, x3
00000000005518e8	mov	x22, x2
00000000005518ec	mov	x19, x0
00000000005518f0	bl	__ZN5ccSetC1ERKS_
00000000005518f4	str	w22, [x0, #0x58]
00000000005518f8	add	x0, x0, #0x60
00000000005518fc	ldrsb	w8, [x21, #0x17]
0000000000551900	tbnz	w8, #0x1f, 0x551918
0000000000551904	ldr	q0, [x21]
0000000000551908	ldr	x8, [x21, #0x10]
000000000055190c	str	x8, [x0, #0x10]
0000000000551910	str	q0, [x0]
0000000000551914	b	0x551920
0000000000551918	ldp	x1, x2, [x21]
000000000055191c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000551920	str	w20, [x19, #0x78]
0000000000551924	mov	x0, x19
0000000000551928	ldp	x29, x30, [sp, #0x20]
000000000055192c	ldp	x20, x19, [sp, #0x10]
0000000000551930	ldp	x22, x21, [sp], #0x30
0000000000551934	ret
0000000000551938	mov	x20, x0
000000000055193c	mov	x0, x19
0000000000551940	bl	__ZN5ccSetD1Ev
0000000000551944	mov	x0, x20
0000000000551948	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `RGroup_Core::~RGroup_Core()`

- **符号原名**：`__ZN11RGroup_CoreD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
000000000055194c	stp	x20, x19, [sp, #-0x20]!
0000000000551950	stp	x29, x30, [sp, #0x10]
0000000000551954	add	x29, sp, #0x10
0000000000551958	mov	x19, x0
000000000055195c	ldrsb	w8, [x0, #0x77]
0000000000551960	tbz	w8, #0x1f, 0x55196c
0000000000551964	ldr	x0, [x19, #0x60]
0000000000551968	bl	0x889280 ; symbol stub for: __ZdlPv
000000000055196c	mov	x0, x19
0000000000551970	ldp	x29, x30, [sp, #0x10]
0000000000551974	ldp	x20, x19, [sp], #0x20
0000000000551978	b	__ZN5ccSetD1Ev
```

