# 类反汇编规范：`RLogicItem`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `RLogicItem::~RLogicItem()` | 20 | Medium |
| `RLogicItem::RLogicItem(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool)` | 61 | Complex |
| `RLogicItem::RLogicItem(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool)` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `RLogicItem::RLogicItem(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool)`

- **符号原名**：`__ZN10RLogicItemC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_S8_b`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：61 行

```asm
00000000004a02a4	stp	x24, x23, [sp, #-0x40]!
00000000004a02a8	stp	x22, x21, [sp, #0x10]
00000000004a02ac	stp	x20, x19, [sp, #0x20]
00000000004a02b0	stp	x29, x30, [sp, #0x30]
00000000004a02b4	add	x29, sp, #0x30
00000000004a02b8	mov	x20, x4
00000000004a02bc	mov	x21, x3
00000000004a02c0	mov	x23, x2
00000000004a02c4	mov	x19, x0
00000000004a02c8	ldrsb	w8, [x1, #0x17]
00000000004a02cc	tbnz	w8, #0x1f, 0x4a02e4
00000000004a02d0	ldr	q0, [x1]
00000000004a02d4	ldr	x8, [x1, #0x10]
00000000004a02d8	str	x8, [x19, #0x10]
00000000004a02dc	str	q0, [x19]
00000000004a02e0	b	0x4a02f4
00000000004a02e4	ldp	x8, x2, [x1]
00000000004a02e8	mov	x0, x19
00000000004a02ec	mov	x1, x8
00000000004a02f0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000004a02f4	add	x22, x19, #0x18
00000000004a02f8	ldrsb	w8, [x23, #0x17]
00000000004a02fc	tbnz	w8, #0x1f, 0x4a0314
00000000004a0300	ldr	q0, [x23]
00000000004a0304	ldr	x8, [x23, #0x10]
00000000004a0308	str	x8, [x22, #0x10]
00000000004a030c	str	q0, [x22]
00000000004a0310	b	0x4a0320
00000000004a0314	ldp	x1, x2, [x23]
00000000004a0318	mov	x0, x22
00000000004a031c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000004a0320	add	x0, x19, #0x30
00000000004a0324	ldrsb	w8, [x21, #0x17]
00000000004a0328	tbnz	w8, #0x1f, 0x4a0340
00000000004a032c	ldr	q0, [x21]
00000000004a0330	ldr	x8, [x21, #0x10]
00000000004a0334	str	x8, [x0, #0x10]
00000000004a0338	str	q0, [x0]
00000000004a033c	b	0x4a0348
00000000004a0340	ldp	x1, x2, [x21]
00000000004a0344	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000004a0348	strb	w20, [x19, #0x48]
00000000004a034c	mov	x0, x19
00000000004a0350	ldp	x29, x30, [sp, #0x30]
00000000004a0354	ldp	x20, x19, [sp, #0x20]
00000000004a0358	ldp	x22, x21, [sp, #0x10]
00000000004a035c	ldp	x24, x23, [sp], #0x40
00000000004a0360	ret
00000000004a0364	mov	x20, x0
00000000004a0368	ldrsb	w8, [x19, #0x2f]
00000000004a036c	tbz	w8, #0x1f, 0x4a0380
00000000004a0370	ldr	x0, [x22]
00000000004a0374	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004a0378	b	0x4a0380
00000000004a037c	mov	x20, x0
00000000004a0380	ldrsb	w8, [x19, #0x17]
00000000004a0384	tbz	w8, #0x1f, 0x4a0390
00000000004a0388	ldr	x0, [x19]
00000000004a038c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004a0390	mov	x0, x20
00000000004a0394	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `RLogicItem::~RLogicItem()`

- **符号原名**：`__ZN10RLogicItemD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
0000000000404050	stp	x20, x19, [sp, #-0x20]!
0000000000404054	stp	x29, x30, [sp, #0x10]
0000000000404058	add	x29, sp, #0x10
000000000040405c	mov	x19, x0
0000000000404060	ldrsb	w8, [x0, #0x47]
0000000000404064	tbz	w8, #0x1f, 0x404070
0000000000404068	ldr	x0, [x19, #0x30]
000000000040406c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000404070	ldrsb	w8, [x19, #0x2f]
0000000000404074	tbz	w8, #0x1f, 0x404080
0000000000404078	ldr	x0, [x19, #0x18]
000000000040407c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000404080	ldrsb	w8, [x19, #0x17]
0000000000404084	tbz	w8, #0x1f, 0x404090
0000000000404088	ldr	x0, [x19]
000000000040408c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000404090	mov	x0, x19
0000000000404094	ldp	x29, x30, [sp, #0x10]
0000000000404098	ldp	x20, x19, [sp], #0x20
000000000040409c	ret
```

