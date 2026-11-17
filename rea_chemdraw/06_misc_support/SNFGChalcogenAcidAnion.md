# 类反汇编规范：`SNFGChalcogenAcidAnion`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNFGChalcogenAcidAnion::GetSubstituentRootName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&, bool&) const` | 54 | Complex |
| `SNFGChalcogenAcidAnion::~SNFGChalcogenAcidAnion()` | 1 | Trivial/Inline |
| `SNFGChalcogenAcidAnion::~SNFGChalcogenAcidAnion()` | 1 | Trivial/Inline |
| `SNFGChalcogenAcidAnion::AllowedCharge(int, int) const` | 14 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNFGChalcogenAcidAnion::GetSubstituentRootName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&, bool&) const`

- **符号原名**：`__ZNK22SNFGChalcogenAcidAnion22GetSubstituentRootNameERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEERb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：54 行

```asm
000000000066542c	stp	x20, x19, [sp, #-0x20]!
0000000000665430	stp	x29, x30, [sp, #0x10]
0000000000665434	add	x29, sp, #0x10
0000000000665438	mov	x19, x3
000000000066543c	mov	x20, x8
0000000000665440	ldr	x8, [x0]
0000000000665444	ldr	x9, [x8, #0x100]
0000000000665448	mov	x8, x20
000000000066544c	blr	x9
0000000000665450	ldrsb	w9, [x20, #0x17]
0000000000665454	and	w8, w9, #0xff
0000000000665458	tbnz	w9, #0x1f, 0x665478
000000000066545c	cmp	w8, #0x5
0000000000665460	b.lo	0x6654a8
0000000000665464	and	x9, x9, #0xff
0000000000665468	add	x10, x9, x20
000000000066546c	ldurb	w11, [x10, #-0x2]
0000000000665470	mov	x10, x20
0000000000665474	b	0x665490
0000000000665478	ldr	x9, [x20, #0x8]
000000000066547c	cmp	x9, #0x5
0000000000665480	b.lo	0x6654a8
0000000000665484	ldr	x10, [x20]
0000000000665488	add	x11, x9, x10
000000000066548c	ldurb	w11, [x11, #-0x2]
0000000000665490	cmp	w11, #0x74
0000000000665494	b.ne	0x6654a8
0000000000665498	add	x9, x9, x10
000000000066549c	ldurb	w9, [x9, #-0x1]
00000000006654a0	cmp	w9, #0x65
00000000006654a4	b.eq	0x6654b4
00000000006654a8	mov	w0, #0x498
00000000006654ac	bl	__Z16ThrowSNExceptioni
00000000006654b0	ldrb	w8, [x20, #0x17]
00000000006654b4	sxtb	w9, w8
00000000006654b8	ldp	x11, x10, [x20]
00000000006654bc	mov	w8, w8
00000000006654c0	cmp	w9, #0x0
00000000006654c4	csel	x8, x10, x8, lt
00000000006654c8	csel	x9, x11, x20, lt
00000000006654cc	add	x8, x8, x9
00000000006654d0	mov	w9, #0x6f
00000000006654d4	sturb	w9, [x8, #-0x1]
00000000006654d8	strb	wzr, [x19]
00000000006654dc	ldp	x29, x30, [sp, #0x10]
00000000006654e0	ldp	x20, x19, [sp], #0x20
00000000006654e4	ret
00000000006654e8	mov	x19, x0
00000000006654ec	ldrsb	w8, [x20, #0x17]
00000000006654f0	tbz	w8, #0x1f, 0x6654fc
00000000006654f4	ldr	x0, [x20]
00000000006654f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006654fc	mov	x0, x19
0000000000665500	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNFGChalcogenAcidAnion::AllowedCharge(int, int) const`

- **符号原名**：`__ZNK22SNFGChalcogenAcidAnion13AllowedChargeEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
000000000066d8fc	stp	x20, x19, [sp, #-0x20]!
000000000066d900	stp	x29, x30, [sp, #0x10]
000000000066d904	add	x29, sp, #0x10
000000000066d908	mov	x19, x2
000000000066d90c	mov	x20, x1
000000000066d910	bl	__Z15GetChalcogenSetv
000000000066d914	mov	x1, x20
000000000066d918	bl	__ZNK5ccSet5IsMemEi
000000000066d91c	cmn	w19, #0x1
000000000066d920	cset	w8, eq
000000000066d924	and	w0, w8, w0
000000000066d928	ldp	x29, x30, [sp, #0x10]
000000000066d92c	ldp	x20, x19, [sp], #0x20
000000000066d930	ret
```

