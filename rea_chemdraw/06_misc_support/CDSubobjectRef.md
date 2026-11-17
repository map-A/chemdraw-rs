# 类反汇编规范：`CDSubobjectRef`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDSubobjectRef::IsSame(CDObject const*) const` | 62 | Complex |
| `CDSubobjectRef::operator=(CDObject*)` | 16 | Medium |
| `CDSubobjectRef::~CDSubobjectRef()` | 1 | Trivial/Inline |
| `CDSubobjectRef::~CDSubobjectRef()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDSubobjectRef::IsSame(CDObject const*) const`

- **符号原名**：`__ZNK14CDSubobjectRef6IsSameEPK8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：62 行

```asm
000000000020305c	sub	sp, sp, #0x50
0000000000203060	stp	x22, x21, [sp, #0x20]
0000000000203064	stp	x20, x19, [sp, #0x30]
0000000000203068	stp	x29, x30, [sp, #0x40]
000000000020306c	add	x29, sp, #0x40
0000000000203070	ldr	x8, [x0, #0x8]
0000000000203074	orr	x9, x1, x8
0000000000203078	cbnz	x9, 0x203084
000000000020307c	mov	w20, #0x1
0000000000203080	b	0x203124
0000000000203084	mov	x19, x1
0000000000203088	mov	w20, #0x0
000000000020308c	cbz	x1, 0x203124
0000000000203090	cmp	x8, #0x0
0000000000203094	ccmp	x8, x19, #0x0, ne
0000000000203098	b.ne	0x203124
000000000020309c	mov	x21, x0
00000000002030a0	ldr	x8, [x19]
00000000002030a4	ldr	x8, [x8, #0x68]
00000000002030a8	mov	x0, x19
00000000002030ac	blr	x8
00000000002030b0	mov	x1, x0
00000000002030b4	mov	x0, sp
00000000002030b8	bl	__ZN8SubIndexC2ERKS_
00000000002030bc	ldr	w8, [x21, #0x10]
00000000002030c0	ldr	x9, [sp, #0x10]
00000000002030c4	cbz	x9, 0x2030d8
00000000002030c8	ldrb	w9, [sp, #0x18]
00000000002030cc	cbz	w9, 0x2030e4
00000000002030d0	mov	w9, #-0x1
00000000002030d4	b	0x2030ec
00000000002030d8	cmn	w8, #0x1
00000000002030dc	b.ne	0x20310c
00000000002030e0	b	0x203114
00000000002030e4	ldr	x9, [sp]
00000000002030e8	ldr	w9, [x9, #0x1c]
00000000002030ec	cmp	w8, w9
00000000002030f0	b.eq	0x203114
00000000002030f4	ldr	x8, [x19]
00000000002030f8	ldr	x8, [x8, #0x20]
00000000002030fc	mov	x1, sp
0000000000203100	mov	x0, x19
0000000000203104	blr	x8
0000000000203108	tbz	w0, #0x0, 0x203114
000000000020310c	mov	w20, #0x0
0000000000203110	b	0x203118
0000000000203114	mov	w20, #0x1
0000000000203118	ldr	x1, [sp, #0x8]
000000000020311c	mov	x0, sp
0000000000203120	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
0000000000203124	mov	x0, x20
0000000000203128	ldp	x29, x30, [sp, #0x40]
000000000020312c	ldp	x20, x19, [sp, #0x30]
0000000000203130	ldp	x22, x21, [sp, #0x20]
0000000000203134	add	sp, sp, #0x50
0000000000203138	ret
000000000020313c	mov	x19, x0
0000000000203140	ldr	x1, [sp, #0x8]
0000000000203144	mov	x0, sp
0000000000203148	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
000000000020314c	mov	x0, x19
0000000000203150	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDSubobjectRef::operator=(CDObject*)`

- **符号原名**：`__ZN14CDSubobjectRefaSEP8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
0000000000203154	stp	x20, x19, [sp, #-0x20]!
0000000000203158	stp	x29, x30, [sp, #0x10]
000000000020315c	add	x29, sp, #0x10
0000000000203160	mov	x19, x0
0000000000203164	str	x1, [x0, #0x8]
0000000000203168	cbz	x1, 0x203180
000000000020316c	ldr	x8, [x1]
0000000000203170	ldr	x8, [x8, #0x70]
0000000000203174	mov	x0, x1
0000000000203178	blr	x8
000000000020317c	b	0x203184
0000000000203180	mov	w0, #-0x1
0000000000203184	str	w0, [x19, #0x10]
0000000000203188	ldp	x29, x30, [sp, #0x10]
000000000020318c	ldp	x20, x19, [sp], #0x20
0000000000203190	ret
```

