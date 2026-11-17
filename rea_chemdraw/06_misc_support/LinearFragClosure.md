# 类反汇编规范：`LinearFragClosure`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `LinearFragClosure::AppendString(LineNotationType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const` | 71 | Complex |
| `LinearFragClosure::~LinearFragClosure()` | 1 | Trivial/Inline |
| `LinearFragClosure::~LinearFragClosure()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `LinearFragClosure::AppendString(LineNotationType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const`

- **符号原名**：`__ZNK17LinearFragClosure12AppendStringE16LineNotationTypeRNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：71 行

```asm
000000000036a30c	sub	sp, sp, #0x40
000000000036a310	stp	x20, x19, [sp, #0x20]
000000000036a314	stp	x29, x30, [sp, #0x30]
000000000036a318	add	x29, sp, #0x30
000000000036a31c	mov	x19, x2
000000000036a320	mov	x20, x0
000000000036a324	cbz	w1, 0x36a37c
000000000036a328	ldrb	w8, [x20, #0x20]
000000000036a32c	cbnz	w8, 0x36a3dc
000000000036a330	adrp	x1, 1456 ; 0x91a000
000000000036a334	add	x1, x1, #0x5f7 ; literal pool for: "@"
000000000036a338	mov	x0, x19
000000000036a33c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000036a340	ldr	w8, [x20, #0x18]
000000000036a344	add	w0, w8, #0x1
000000000036a348	add	x20, sp, #0x8
000000000036a34c	add	x8, sp, #0x8
000000000036a350	mov	x1, #0x0
000000000036a354	bl	__ZN2cs8NumToStrEiPKc
000000000036a358	ldrb	w8, [sp, #0x1f]
000000000036a35c	sxtb	w9, w8
000000000036a360	ldp	x10, x11, [sp, #0x8]
000000000036a364	cmp	w9, #0x0
000000000036a368	csel	x1, x10, x20, lt
000000000036a36c	csel	x2, x11, x8, lt
000000000036a370	mov	x0, x19
000000000036a374	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000036a378	b	0x36a3cc
000000000036a37c	ldr	w8, [x20, #0x10]
000000000036a380	cmp	w8, #0xa
000000000036a384	b.lt	0x36a3ec
000000000036a388	adrp	x1, 1458 ; 0x91c000
000000000036a38c	add	x1, x1, #0xf3 ; literal pool for: "%"
000000000036a390	mov	x0, x19
000000000036a394	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000036a398	ldr	w0, [x20, #0x10]
000000000036a39c	add	x20, sp, #0x8
000000000036a3a0	add	x8, sp, #0x8
000000000036a3a4	mov	x1, #0x0
000000000036a3a8	bl	__ZN2cs8NumToStrEiPKc
000000000036a3ac	ldrb	w8, [sp, #0x1f]
000000000036a3b0	sxtb	w9, w8
000000000036a3b4	ldp	x10, x11, [sp, #0x8]
000000000036a3b8	cmp	w9, #0x0
000000000036a3bc	csel	x1, x10, x20, lt
000000000036a3c0	csel	x2, x11, x8, lt
000000000036a3c4	mov	x0, x19
000000000036a3c8	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000036a3cc	ldrsb	w8, [sp, #0x1f]
000000000036a3d0	tbz	w8, #0x1f, 0x36a3dc
000000000036a3d4	ldr	x0, [sp, #0x8]
000000000036a3d8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000036a3dc	ldp	x29, x30, [sp, #0x30]
000000000036a3e0	ldp	x20, x19, [sp, #0x20]
000000000036a3e4	add	sp, sp, #0x40
000000000036a3e8	ret
000000000036a3ec	add	w8, w8, #0x30
000000000036a3f0	sxtb	w1, w8
000000000036a3f4	mov	x0, x19
000000000036a3f8	ldp	x29, x30, [sp, #0x30]
000000000036a3fc	ldp	x20, x19, [sp, #0x20]
000000000036a400	add	sp, sp, #0x40
000000000036a404	b	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
000000000036a408	b	0x36a40c
000000000036a40c	mov	x19, x0
000000000036a410	ldrsb	w8, [sp, #0x1f]
000000000036a414	tbz	w8, #0x1f, 0x36a420
000000000036a418	ldr	x0, [sp, #0x8]
000000000036a41c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000036a420	mov	x0, x19
000000000036a424	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

