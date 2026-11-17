# 类反汇编规范：`algPoint`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `algPoint::ComputeHoleSizes(std::__1::vector<algPoint*, std::__1::allocator<algPoint*>>&, double&, double&, double&, algPointParams*)` | 57 | Complex |
| `algPoint::Clone()` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `algPoint::ComputeHoleSizes(std::__1::vector<algPoint*, std::__1::allocator<algPoint*>>&, double&, double&, double&, algPointParams*)`

- **符号原名**：`__ZN8algPoint16ComputeHoleSizesERNSt3__16vectorIPS_NS0_9allocatorIS2_EEEERdS7_S7_P14algPointParams`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：57 行

```asm
00000000003a65b0	stp	d9, d8, [sp, #-0x60]!
00000000003a65b4	stp	x26, x25, [sp, #0x10]
00000000003a65b8	stp	x24, x23, [sp, #0x20]
00000000003a65bc	stp	x22, x21, [sp, #0x30]
00000000003a65c0	stp	x20, x19, [sp, #0x40]
00000000003a65c4	stp	x29, x30, [sp, #0x50]
00000000003a65c8	add	x29, sp, #0x50
00000000003a65cc	mov	x19, x4
00000000003a65d0	mov	x8, #0x7fefffffffffffff
00000000003a65d4	str	x8, [x2]
00000000003a65d8	mov	x8, #-0x10000000000001
00000000003a65dc	str	x8, [x3]
00000000003a65e0	ldp	x8, x9, [x1]
00000000003a65e4	cmp	x8, x9
00000000003a65e8	b.eq	0x3a665c
00000000003a65ec	mov	x20, x5
00000000003a65f0	mov	x21, x3
00000000003a65f4	mov	x23, x2
00000000003a65f8	mov	x22, x1
00000000003a65fc	mov	x24, x0
00000000003a6600	movi	d8, #0000000000000000
00000000003a6604	mov	x25, x8
00000000003a6608	ldr	x1, [x25]
00000000003a660c	ldr	x8, [x24]
00000000003a6610	ldr	x8, [x8, #0x10]
00000000003a6614	mov	x0, x24
00000000003a6618	mov	x2, x20
00000000003a661c	blr	x8
00000000003a6620	ldr	d1, [x23]
00000000003a6624	fcmp	d0, d1
00000000003a6628	b.pl	0x3a6630
00000000003a662c	str	d0, [x23]
00000000003a6630	ldr	d1, [x21]
00000000003a6634	fcmp	d0, d1
00000000003a6638	b.le	0x3a6640
00000000003a663c	str	d0, [x21]
00000000003a6640	fadd	d8, d8, d0
00000000003a6644	add	x25, x25, #0x8
00000000003a6648	ldr	x8, [x22, #0x8]
00000000003a664c	cmp	x25, x8
00000000003a6650	b.ne	0x3a6608
00000000003a6654	ldr	x8, [x22]
00000000003a6658	b	0x3a6664
00000000003a665c	movi	d8, #0000000000000000
00000000003a6660	mov	x25, x8
00000000003a6664	sub	x8, x25, x8
00000000003a6668	asr	x8, x8, #3
00000000003a666c	ucvtf	d0, x8
00000000003a6670	fdiv	d0, d8, d0
00000000003a6674	str	d0, [x19]
00000000003a6678	ldp	x29, x30, [sp, #0x50]
00000000003a667c	ldp	x20, x19, [sp, #0x40]
00000000003a6680	ldp	x22, x21, [sp, #0x30]
00000000003a6684	ldp	x24, x23, [sp, #0x20]
00000000003a6688	ldp	x26, x25, [sp, #0x10]
00000000003a668c	ldp	d9, d8, [sp], #0x60
00000000003a6690	ret
```

