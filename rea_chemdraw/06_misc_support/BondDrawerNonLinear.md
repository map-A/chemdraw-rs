# 类反汇编规范：`BondDrawerNonLinear`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `BondDrawerNonLinear::BondDrawerNonLinear(CDBond const&)` | 8 | Medium |
| `BondDrawerNonLinear::GetDrawOutlineEndCaps() const` | 34 | Complex |
| `BondDrawerNonLinear::~BondDrawerNonLinear()` | 1 | Trivial/Inline |
| `BondDrawerNonLinear::~BondDrawerNonLinear()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `BondDrawerNonLinear::GetDrawOutlineEndCaps() const`

- **符号原名**：`__ZNK19BondDrawerNonLinear21GetDrawOutlineEndCapsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
0000000000142604	stp	x20, x19, [sp, #-0x20]!
0000000000142608	stp	x29, x30, [sp, #0x10]
000000000014260c	add	x29, sp, #0x10
0000000000142610	mov	x19, x0
0000000000142614	ldr	x20, [x0, #0x8]
0000000000142618	ldrb	w8, [x20, #0x368]
000000000014261c	cbnz	w8, 0x142628
0000000000142620	add	x0, x20, #0x350
0000000000142624	bl	__ZNK9LazyValueINSt3__16vectorI8BondPartNS0_9allocatorIS2_EEEEE11RecalculateEv
0000000000142628	ldr	x8, [x20, #0x358]
000000000014262c	ldr	x9, [x20, #0x350]
0000000000142630	sub	x8, x8, x9
0000000000142634	cmp	x8, #0x58
0000000000142638	b.ne	0x14267c
000000000014263c	ldr	x8, [x19, #0x8]
0000000000142640	add	x19, x8, #0x350
0000000000142644	ldrb	w8, [x8, #0x368]
0000000000142648	cbnz	w8, 0x142654
000000000014264c	mov	x0, x19
0000000000142650	bl	__ZNK9LazyValueINSt3__16vectorI8BondPartNS0_9allocatorIS2_EEEEE11RecalculateEv
0000000000142654	ldr	x8, [x19]
0000000000142658	ldp	x8, x9, [x8, #0x40]
000000000014265c	sub	x8, x9, x8
0000000000142660	asr	x8, x8, #3
0000000000142664	mov	x9, #-0x5555555555555556
0000000000142668	movk	x9, #0xaaab
000000000014266c	mul	x8, x8, x9
0000000000142670	cmp	x8, #0x6
0000000000142674	cset	w0, lo
0000000000142678	b	0x142680
000000000014267c	mov	w0, #0x1
0000000000142680	ldp	x29, x30, [sp, #0x10]
0000000000142684	ldp	x20, x19, [sp], #0x20
0000000000142688	ret
```

### `BondDrawerNonLinear::BondDrawerNonLinear(CDBond const&)`

- **符号原名**：`__ZN19BondDrawerNonLinearC2ERK6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000001425e4	stp	x29, x30, [sp, #-0x10]!
00000000001425e8	mov	x29, sp
00000000001425ec	bl	__ZN10BondDrawerC2ERK6CDBond
00000000001425f0	adrp	x8, 1347 ; 0x685000
00000000001425f4	add	x8, x8, #0xe60
00000000001425f8	str	x8, [x0]
00000000001425fc	ldp	x29, x30, [sp], #0x10
0000000000142600	ret
```

