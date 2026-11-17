# 类反汇编规范：`cceRGroupNumStringLess`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase/CoreChemistry`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `cceRGroupNumStringLess::operator()(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 93 | Complex |
| `cceRGroupNumStringLess::operator()(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 93 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `cceRGroupNumStringLess::operator()(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK22cceRGroupNumStringLessclERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：93 行

```asm
00000000000d4394	sub	sp, sp, #0x70
00000000000d4398	stp	x22, x21, [sp, #0x40]
00000000000d439c	stp	x20, x19, [sp, #0x50]
00000000000d43a0	stp	x29, x30, [sp, #0x60]
00000000000d43a4	add	x29, sp, #0x60
00000000000d43a8	mov	x19, x2
00000000000d43ac	ldrb	w9, [x1, #0x17]
00000000000d43b0	sxtb	w8, w9
00000000000d43b4	ldr	x10, [x1, #0x8]
00000000000d43b8	cmp	w8, #0x0
00000000000d43bc	csel	x20, x10, x9, lt
00000000000d43c0	ldrb	w9, [x2, #0x17]
00000000000d43c4	cmp	x20, #0x1
00000000000d43c8	b.hi	0xd43d4
00000000000d43cc	ldr	x10, [x19, #0x8]
00000000000d43d0	b	0xd43ec
00000000000d43d4	sxtb	w11, w9
00000000000d43d8	ldr	x10, [x19, #0x8]
00000000000d43dc	cmp	w11, #0x0
00000000000d43e0	csel	x11, x10, x9, lt
00000000000d43e4	cmp	x11, #0x1
00000000000d43e8	b.hi	0xd4444
00000000000d43ec	sxtb	w11, w9
00000000000d43f0	ldr	x12, [x19]
00000000000d43f4	ldr	x13, [x1]
00000000000d43f8	cmp	w8, #0x0
00000000000d43fc	csel	x0, x13, x1, lt
00000000000d4400	cmp	w11, #0x0
00000000000d4404	csel	x21, x10, x9, lt
00000000000d4408	csel	x1, x12, x19, lt
00000000000d440c	cmp	x21, x20
00000000000d4410	csel	x2, x21, x20, lo
00000000000d4414	bl	0x575e84 ; symbol stub for: _memcmp
00000000000d4418	cmp	x20, x21
00000000000d441c	cset	w8, lo
00000000000d4420	cmp	w0, #0x0
00000000000d4424	cset	w9, lt
00000000000d4428	csel	w19, w8, w9, eq
00000000000d442c	mov	x0, x19
00000000000d4430	ldp	x29, x30, [sp, #0x60]
00000000000d4434	ldp	x20, x19, [sp, #0x50]
00000000000d4438	ldp	x22, x21, [sp, #0x40]
00000000000d443c	add	sp, sp, #0x70
00000000000d4440	ret
00000000000d4444	add	x20, sp, #0x20
00000000000d4448	add	x0, sp, #0x20
00000000000d444c	add	x4, sp, #0x8
00000000000d4450	mov	w2, #0x1
00000000000d4454	mov	x3, #-0x1
00000000000d4458	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000000d445c	ldrsb	w8, [sp, #0x37]
00000000000d4460	ldr	x9, [sp, #0x20]
00000000000d4464	cmp	w8, #0x0
00000000000d4468	csel	x0, x9, x20, lt
00000000000d446c	bl	0x5741a4 ; symbol stub for: __ZN2cs10csStrToIntEPKc
00000000000d4470	mov	x20, x0
00000000000d4474	add	x21, sp, #0x8
00000000000d4478	add	x0, sp, #0x8
00000000000d447c	sub	x4, x29, #0x28
00000000000d4480	mov	x1, x19
00000000000d4484	mov	w2, #0x1
00000000000d4488	mov	x3, #-0x1
00000000000d448c	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000000d4490	ldrsb	w8, [sp, #0x1f]
00000000000d4494	ldr	x9, [sp, #0x8]
00000000000d4498	cmp	w8, #0x0
00000000000d449c	csel	x0, x9, x21, lt
00000000000d44a0	bl	0x5741a4 ; symbol stub for: __ZN2cs10csStrToIntEPKc
00000000000d44a4	cmp	w20, w0
00000000000d44a8	cset	w19, lt
00000000000d44ac	ldrsb	w8, [sp, #0x1f]
00000000000d44b0	tbz	w8, #0x1f, 0xd44bc
00000000000d44b4	ldr	x0, [sp, #0x8]
00000000000d44b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d44bc	ldrsb	w8, [sp, #0x37]
00000000000d44c0	tbz	w8, #0x1f, 0xd442c
00000000000d44c4	ldr	x0, [sp, #0x20]
00000000000d44c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d44cc	b	0xd442c
00000000000d44d0	mov	x19, x0
00000000000d44d4	ldrsb	w8, [sp, #0x1f]
00000000000d44d8	tbz	w8, #0x1f, 0xd44f0
00000000000d44dc	ldr	x0, [sp, #0x8]
00000000000d44e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d44e4	b	0xd44f0
00000000000d44e8	b	0xd44ec
00000000000d44ec	mov	x19, x0
00000000000d44f0	ldrsb	w8, [sp, #0x37]
00000000000d44f4	tbz	w8, #0x1f, 0xd4500
00000000000d44f8	ldr	x0, [sp, #0x20]
00000000000d44fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d4500	mov	x0, x19
00000000000d4504	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `cceRGroupNumStringLess::operator()(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK22cceRGroupNumStringLessclERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：93 行

```asm
00000000002b552c	sub	sp, sp, #0x70
00000000002b5530	stp	x22, x21, [sp, #0x40]
00000000002b5534	stp	x20, x19, [sp, #0x50]
00000000002b5538	stp	x29, x30, [sp, #0x60]
00000000002b553c	add	x29, sp, #0x60
00000000002b5540	mov	x19, x2
00000000002b5544	ldrb	w9, [x1, #0x17]
00000000002b5548	sxtb	w8, w9
00000000002b554c	ldr	x10, [x1, #0x8]
00000000002b5550	cmp	w8, #0x0
00000000002b5554	csel	x20, x10, x9, lt
00000000002b5558	ldrb	w9, [x2, #0x17]
00000000002b555c	cmp	x20, #0x1
00000000002b5560	b.hi	0x2b556c
00000000002b5564	ldr	x10, [x19, #0x8]
00000000002b5568	b	0x2b5584
00000000002b556c	sxtb	w11, w9
00000000002b5570	ldr	x10, [x19, #0x8]
00000000002b5574	cmp	w11, #0x0
00000000002b5578	csel	x11, x10, x9, lt
00000000002b557c	cmp	x11, #0x1
00000000002b5580	b.hi	0x2b55dc
00000000002b5584	sxtb	w11, w9
00000000002b5588	ldr	x12, [x19]
00000000002b558c	ldr	x13, [x1]
00000000002b5590	cmp	w8, #0x0
00000000002b5594	csel	x0, x13, x1, lt
00000000002b5598	cmp	w11, #0x0
00000000002b559c	csel	x21, x10, x9, lt
00000000002b55a0	csel	x1, x12, x19, lt
00000000002b55a4	cmp	x21, x20
00000000002b55a8	csel	x2, x21, x20, lo
00000000002b55ac	bl	0x88967c ; symbol stub for: _memcmp
00000000002b55b0	cmp	x20, x21
00000000002b55b4	cset	w8, lo
00000000002b55b8	cmp	w0, #0x0
00000000002b55bc	cset	w9, lt
00000000002b55c0	csel	w19, w8, w9, eq
00000000002b55c4	mov	x0, x19
00000000002b55c8	ldp	x29, x30, [sp, #0x60]
00000000002b55cc	ldp	x20, x19, [sp, #0x50]
00000000002b55d0	ldp	x22, x21, [sp, #0x40]
00000000002b55d4	add	sp, sp, #0x70
00000000002b55d8	ret
00000000002b55dc	add	x20, sp, #0x20
00000000002b55e0	add	x0, sp, #0x20
00000000002b55e4	add	x4, sp, #0x8
00000000002b55e8	mov	w2, #0x1
00000000002b55ec	mov	x3, #-0x1
00000000002b55f0	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000002b55f4	ldrsb	w8, [sp, #0x37]
00000000002b55f8	ldr	x9, [sp, #0x20]
00000000002b55fc	cmp	w8, #0x0
00000000002b5600	csel	x0, x9, x20, lt
00000000002b5604	bl	__ZN2cs10csStrToIntEPKc
00000000002b5608	mov	x20, x0
00000000002b560c	add	x21, sp, #0x8
00000000002b5610	add	x0, sp, #0x8
00000000002b5614	sub	x4, x29, #0x28
00000000002b5618	mov	x1, x19
00000000002b561c	mov	w2, #0x1
00000000002b5620	mov	x3, #-0x1
00000000002b5624	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000002b5628	ldrsb	w8, [sp, #0x1f]
00000000002b562c	ldr	x9, [sp, #0x8]
00000000002b5630	cmp	w8, #0x0
00000000002b5634	csel	x0, x9, x21, lt
00000000002b5638	bl	__ZN2cs10csStrToIntEPKc
00000000002b563c	cmp	w20, w0
00000000002b5640	cset	w19, lt
00000000002b5644	ldrsb	w8, [sp, #0x1f]
00000000002b5648	tbz	w8, #0x1f, 0x2b5654
00000000002b564c	ldr	x0, [sp, #0x8]
00000000002b5650	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b5654	ldrsb	w8, [sp, #0x37]
00000000002b5658	tbz	w8, #0x1f, 0x2b55c4
00000000002b565c	ldr	x0, [sp, #0x20]
00000000002b5660	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b5664	b	0x2b55c4
00000000002b5668	mov	x19, x0
00000000002b566c	ldrsb	w8, [sp, #0x1f]
00000000002b5670	tbz	w8, #0x1f, 0x2b5688
00000000002b5674	ldr	x0, [sp, #0x8]
00000000002b5678	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b567c	b	0x2b5688
00000000002b5680	b	0x2b5684
00000000002b5684	mov	x19, x0
00000000002b5688	ldrsb	w8, [sp, #0x37]
00000000002b568c	tbz	w8, #0x1f, 0x2b5698
00000000002b5690	ldr	x0, [sp, #0x20]
00000000002b5694	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b5698	mov	x0, x19
00000000002b569c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

