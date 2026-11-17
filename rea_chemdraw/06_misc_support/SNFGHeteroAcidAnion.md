# 类反汇编规范：`SNFGHeteroAcidAnion`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNFGHeteroAcidAnion::GetSubstituentRootName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&, bool&) const` | 54 | Complex |
| `SNFGHeteroAcidAnion::~SNFGHeteroAcidAnion()` | 1 | Trivial/Inline |
| `SNFGHeteroAcidAnion::~SNFGHeteroAcidAnion()` | 1 | Trivial/Inline |
| `SNFGHeteroAcidAnion::AllowedCharge(int, int) const` | 14 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNFGHeteroAcidAnion::GetSubstituentRootName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&, bool&) const`

- **符号原名**：`__ZNK19SNFGHeteroAcidAnion22GetSubstituentRootNameERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEERb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：54 行

```asm
0000000000665504	stp	x20, x19, [sp, #-0x20]!
0000000000665508	stp	x29, x30, [sp, #0x10]
000000000066550c	add	x29, sp, #0x10
0000000000665510	mov	x19, x3
0000000000665514	mov	x20, x8
0000000000665518	ldr	x8, [x0]
000000000066551c	ldr	x9, [x8, #0x100]
0000000000665520	mov	x8, x20
0000000000665524	blr	x9
0000000000665528	ldrsb	w9, [x20, #0x17]
000000000066552c	and	w8, w9, #0xff
0000000000665530	tbnz	w9, #0x1f, 0x665550
0000000000665534	cmp	w8, #0x5
0000000000665538	b.lo	0x665580
000000000066553c	and	x9, x9, #0xff
0000000000665540	add	x10, x9, x20
0000000000665544	ldurb	w11, [x10, #-0x2]
0000000000665548	mov	x10, x20
000000000066554c	b	0x665568
0000000000665550	ldr	x9, [x20, #0x8]
0000000000665554	cmp	x9, #0x5
0000000000665558	b.lo	0x665580
000000000066555c	ldr	x10, [x20]
0000000000665560	add	x11, x9, x10
0000000000665564	ldurb	w11, [x11, #-0x2]
0000000000665568	cmp	w11, #0x74
000000000066556c	b.ne	0x665580
0000000000665570	add	x9, x9, x10
0000000000665574	ldurb	w9, [x9, #-0x1]
0000000000665578	cmp	w9, #0x65
000000000066557c	b.eq	0x66558c
0000000000665580	mov	w0, #0x498
0000000000665584	bl	__Z16ThrowSNExceptioni
0000000000665588	ldrb	w8, [x20, #0x17]
000000000066558c	sxtb	w9, w8
0000000000665590	ldp	x11, x10, [x20]
0000000000665594	mov	w8, w8
0000000000665598	cmp	w9, #0x0
000000000066559c	csel	x8, x10, x8, lt
00000000006655a0	csel	x9, x11, x20, lt
00000000006655a4	add	x8, x8, x9
00000000006655a8	mov	w9, #0x6f
00000000006655ac	sturb	w9, [x8, #-0x1]
00000000006655b0	strb	wzr, [x19]
00000000006655b4	ldp	x29, x30, [sp, #0x10]
00000000006655b8	ldp	x20, x19, [sp], #0x20
00000000006655bc	ret
00000000006655c0	mov	x19, x0
00000000006655c4	ldrsb	w8, [x20, #0x17]
00000000006655c8	tbz	w8, #0x1f, 0x6655d4
00000000006655cc	ldr	x0, [x20]
00000000006655d0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006655d4	mov	x0, x19
00000000006655d8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNFGHeteroAcidAnion::AllowedCharge(int, int) const`

- **符号原名**：`__ZNK19SNFGHeteroAcidAnion13AllowedChargeEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
000000000066d964	stp	x20, x19, [sp, #-0x20]!
000000000066d968	stp	x29, x30, [sp, #0x10]
000000000066d96c	add	x29, sp, #0x10
000000000066d970	mov	x19, x2
000000000066d974	mov	x20, x1
000000000066d978	bl	__Z15GetChalcogenSetv
000000000066d97c	mov	x1, x20
000000000066d980	bl	__ZNK5ccSet5IsMemEi
000000000066d984	cmn	w19, #0x1
000000000066d988	cset	w8, eq
000000000066d98c	and	w0, w8, w0
000000000066d990	ldp	x29, x30, [sp, #0x10]
000000000066d994	ldp	x20, x19, [sp], #0x20
000000000066d998	ret
```

