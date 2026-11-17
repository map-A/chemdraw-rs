# 类反汇编规范：`UndoAssignTag`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoAssignTag::UndoAssignTag(CDObject const*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool)` | 109 | Complex |
| `UndoAssignTag::UndoAssignTag(CDObject const*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool)` | 1 | Trivial/Inline |
| `UndoAssignTag::Perform()` | 15 | Medium |
| `UndoAssignTag::~UndoAssignTag()` | 1 | Trivial/Inline |
| `UndoAssignTag::~UndoAssignTag()` | 5 | Medium |
| `UndoAssignTag::~UndoAssignTag()` | 20 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoAssignTag::UndoAssignTag(CDObject const*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool)`

- **符号原名**：`__ZN13UndoAssignTagC2EPK8CDObjectRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：109 行

```asm
0000000000200eac	stp	x26, x25, [sp, #-0x50]!
0000000000200eb0	stp	x24, x23, [sp, #0x10]
0000000000200eb4	stp	x22, x21, [sp, #0x20]
0000000000200eb8	stp	x20, x19, [sp, #0x30]
0000000000200ebc	stp	x29, x30, [sp, #0x40]
0000000000200ec0	add	x29, sp, #0x40
0000000000200ec4	mov	x21, x3
0000000000200ec8	mov	x22, x2
0000000000200ecc	mov	x23, x1
0000000000200ed0	mov	x19, x0
0000000000200ed4	ldr	x8, [x1, #0x70]
0000000000200ed8	ldr	x1, [x8, #0x8]
0000000000200edc	mov	w2, #0xfb
0000000000200ee0	bl	__ZN11UndoCommandC2EP11DocumentMaci
0000000000200ee4	adrp	x8, 1171 ; 0x693000
0000000000200ee8	add	x8, x8, #0x8b0
0000000000200eec	str	x8, [x0]
0000000000200ef0	str	x23, [x0, #0x18]
0000000000200ef4	add	x20, x0, #0x20
0000000000200ef8	ldrsb	w8, [x22, #0x17]
0000000000200efc	tbnz	w8, #0x1f, 0x200f14
0000000000200f00	ldr	q0, [x22]
0000000000200f04	ldr	x8, [x22, #0x10]
0000000000200f08	str	x8, [x20, #0x10]
0000000000200f0c	str	q0, [x20]
0000000000200f10	b	0x200f24
0000000000200f14	ldp	x1, x2, [x22]
0000000000200f18	mov	x0, x20
0000000000200f1c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000200f20	ldr	x23, [x19, #0x18]
0000000000200f24	str	xzr, [x19, #0x38]
0000000000200f28	strb	w21, [x19, #0x40]
0000000000200f2c	ldr	x25, [x23, #0xb0]
0000000000200f30	add	x24, x23, #0xb8
0000000000200f34	cmp	x25, x24
0000000000200f38	b.eq	0x201018
0000000000200f3c	ldrb	w8, [x22, #0x17]
0000000000200f40	sxtb	w9, w8
0000000000200f44	cmp	w9, #0x0
0000000000200f48	ldp	x10, x9, [x22]
0000000000200f4c	csel	x21, x9, x8, lt
0000000000200f50	csel	x22, x10, x22, lt
0000000000200f54	ldr	x23, [x25, #0x20]
0000000000200f58	ldrb	w8, [x23, #0x25f]
0000000000200f5c	sxtb	w9, w8
0000000000200f60	ldr	x10, [x23, #0x250]
0000000000200f64	cmp	w9, #0x0
0000000000200f68	csel	x9, x10, x8, lt
0000000000200f6c	cmp	x9, x21
0000000000200f70	b.ne	0x200fbc
0000000000200f74	add	x9, x23, #0x248
0000000000200f78	tbnz	w8, #0x7, 0x200fa8
0000000000200f7c	cbz	x21, 0x200ff8
0000000000200f80	mov	x10, x22
0000000000200f84	ldrb	w11, [x9]
0000000000200f88	ldrb	w12, [x10]
0000000000200f8c	cmp	w11, w12
0000000000200f90	b.ne	0x200fbc
0000000000200f94	add	x9, x9, #0x1
0000000000200f98	add	x10, x10, #0x1
0000000000200f9c	subs	x8, x8, #0x1
0000000000200fa0	b.ne	0x200f84
0000000000200fa4	b	0x200ff8
0000000000200fa8	ldr	x0, [x9]
0000000000200fac	mov	x1, x22
0000000000200fb0	mov	x2, x21
0000000000200fb4	bl	0x575e84 ; symbol stub for: _memcmp
0000000000200fb8	cbz	w0, 0x200ff8
0000000000200fbc	ldr	x9, [x25, #0x8]
0000000000200fc0	cbz	x9, 0x200fd4
0000000000200fc4	mov	x8, x9
0000000000200fc8	ldr	x9, [x9]
0000000000200fcc	cbnz	x9, 0x200fc4
0000000000200fd0	b	0x200fe8
0000000000200fd4	ldr	x8, [x25, #0x10]
0000000000200fd8	ldr	x9, [x8]
0000000000200fdc	cmp	x9, x25
0000000000200fe0	mov	x25, x8
0000000000200fe4	b.ne	0x200fd4
0000000000200fe8	mov	x25, x8
0000000000200fec	cmp	x8, x24
0000000000200ff0	b.ne	0x200f54
0000000000200ff4	b	0x201018
0000000000200ff8	str	x23, [x19, #0x38]
0000000000200ffc	ldr	x8, [x23]
0000000000201000	ldr	x8, [x8, #0x1c0]
0000000000201004	mov	x0, x23
0000000000201008	blr	x8
000000000020100c	ldr	x0, [x19, #0x38]
0000000000201010	mov	x1, #0x0
0000000000201014	bl	__ZN11CDObjectTag8SetOwnerEP8CDObject
0000000000201018	mov	x0, x19
000000000020101c	ldp	x29, x30, [sp, #0x40]
0000000000201020	ldp	x20, x19, [sp, #0x30]
0000000000201024	ldp	x22, x21, [sp, #0x20]
0000000000201028	ldp	x24, x23, [sp, #0x10]
000000000020102c	ldp	x26, x25, [sp], #0x50
0000000000201030	ret
0000000000201034	mov	x21, x0
0000000000201038	b	0x201050
000000000020103c	mov	x21, x0
0000000000201040	ldrsb	w8, [x19, #0x37]
0000000000201044	tbz	w8, #0x1f, 0x201050
0000000000201048	ldr	x0, [x20]
000000000020104c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000201050	mov	x0, x19
0000000000201054	bl	__ZN11UndoCommandD2Ev
0000000000201058	mov	x0, x21
000000000020105c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoAssignTag::~UndoAssignTag()`

- **符号原名**：`__ZN13UndoAssignTagD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
00000000002059e8	stp	x20, x19, [sp, #-0x20]!
00000000002059ec	stp	x29, x30, [sp, #0x10]
00000000002059f0	add	x29, sp, #0x10
00000000002059f4	mov	x19, x0
00000000002059f8	adrp	x8, 1166 ; 0x693000
00000000002059fc	add	x8, x8, #0x8b0
0000000000205a00	str	x8, [x0]
0000000000205a04	ldr	x0, [x0, #0x38]
0000000000205a08	cbz	x0, 0x205a18
0000000000205a0c	ldr	x8, [x0]
0000000000205a10	ldr	x8, [x8, #0x8]
0000000000205a14	blr	x8
0000000000205a18	ldrsb	w8, [x19, #0x37]
0000000000205a1c	tbz	w8, #0x1f, 0x205a28
0000000000205a20	ldr	x0, [x19, #0x20]
0000000000205a24	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000205a28	mov	x0, x19
0000000000205a2c	ldp	x29, x30, [sp, #0x10]
0000000000205a30	ldp	x20, x19, [sp], #0x20
0000000000205a34	b	__ZN11UndoCommandD2Ev
```

### `UndoAssignTag::Perform()`

- **符号原名**：`__ZN13UndoAssignTag7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
0000000000201064	stp	x20, x19, [sp, #-0x20]!
0000000000201068	stp	x29, x30, [sp, #0x10]
000000000020106c	add	x29, sp, #0x10
0000000000201070	mov	x19, x0
0000000000201074	ldr	x0, [x0, #0x18]
0000000000201078	add	x1, x19, #0x20
000000000020107c	ldr	x2, [x19, #0x38]
0000000000201080	ldrb	w3, [x19, #0x40]
0000000000201084	ldr	x8, [x0]
0000000000201088	ldr	x8, [x8, #0x150]
000000000020108c	blr	x8
0000000000201090	str	xzr, [x19, #0x38]
0000000000201094	ldp	x29, x30, [sp, #0x10]
0000000000201098	ldp	x20, x19, [sp], #0x20
000000000020109c	ret
```

### `UndoAssignTag::~UndoAssignTag()`

- **符号原名**：`__ZN13UndoAssignTagD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000205680	stp	x29, x30, [sp, #-0x10]!
0000000000205684	mov	x29, sp
0000000000205688	bl	__ZN13UndoAssignTagD2Ev
000000000020568c	ldp	x29, x30, [sp], #0x10
0000000000205690	b	0x5759a4 ; symbol stub for: __ZdlPv
```

