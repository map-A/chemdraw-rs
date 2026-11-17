# 类反汇编规范：`SNFGHeteroAcidHalide`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNFGHeteroAcidHalide::GetSuffixFirstWord(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 90 | Complex |
| `SNFGHeteroAcidHalide::~SNFGHeteroAcidHalide()` | 1 | Trivial/Inline |
| `SNFGHeteroAcidHalide::~SNFGHeteroAcidHalide()` | 1 | Trivial/Inline |
| `SNFGHeteroAcidHalide::AllowFunctionalAtomChainConnections() const` | 2 | Trivial/Inline |
| `SNFGHeteroAcidHalide::GetTrivialNameType() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNFGHeteroAcidHalide::GetSuffixFirstWord(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const`

- **符号原名**：`__ZNK20SNFGHeteroAcidHalide18GetSuffixFirstWordERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：90 行

```asm
000000000066a534	sub	sp, sp, #0x150
000000000066a538	stp	x28, x27, [sp, #0x100]
000000000066a53c	stp	x24, x23, [sp, #0x110]
000000000066a540	stp	x22, x21, [sp, #0x120]
000000000066a544	stp	x20, x19, [sp, #0x130]
000000000066a548	stp	x29, x30, [sp, #0x140]
000000000066a54c	add	x29, sp, #0x140
000000000066a550	mov	x20, x2
000000000066a554	mov	x21, x1
000000000066a558	mov	x22, x0
000000000066a55c	mov	x19, x8
000000000066a560	ldr	x8, [x1]
000000000066a564	ldr	x8, [x8, #0x20]
000000000066a568	mov	x0, x1
000000000066a56c	blr	x8
000000000066a570	mov	x23, x0
000000000066a574	ldr	x24, [x20]
000000000066a578	ldr	w2, [x24, #0x8]
000000000066a57c	add	x3, x24, #0x10
000000000066a580	add	x0, sp, #0x18
000000000066a584	mov	x1, x23
000000000066a588	mov	x4, #0x0
000000000066a58c	mov	w5, #0x1
000000000066a590	bl	__ZN10AcidRankerC2ERK10ccMoleculeiRK5ccSetPK12SNQueryMatchb
000000000066a594	ldr	w1, [x24, #0x8]
000000000066a598	ldr	x8, [x23]
000000000066a59c	ldr	x8, [x8, #0x198]
000000000066a5a0	mov	x0, x23
000000000066a5a4	blr	x8
000000000066a5a8	ldr	w8, [x0, #0x14]
000000000066a5ac	cmp	w8, #0xf
000000000066a5b0	b.ne	0x66a5d4
000000000066a5b4	ldp	w8, w9, [sp, #0x64]
000000000066a5b8	ldr	w10, [sp, #0x44]
000000000066a5bc	ldr	w11, [sp, #0x50]
000000000066a5c0	add	w8, w8, w10
000000000066a5c4	add	w8, w8, w9
000000000066a5c8	cmp	w8, #0x1
000000000066a5cc	ccmp	w11, #0x3, #0x0, eq
000000000066a5d0	b.eq	0x66a610
000000000066a5d4	mov	x8, x19
000000000066a5d8	mov	x0, x22
000000000066a5dc	mov	x1, x21
000000000066a5e0	mov	x2, x20
000000000066a5e4	bl	__ZNK18SNFGCarboxylicAcid18GetSuffixFirstWordERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE
000000000066a5e8	add	x8, sp, #0x18
000000000066a5ec	add	x0, x8, #0x90
000000000066a5f0	bl	__ZN5ccSetD1Ev
000000000066a5f4	ldp	x29, x30, [sp, #0x140]
000000000066a5f8	ldp	x20, x19, [sp, #0x130]
000000000066a5fc	ldp	x22, x21, [sp, #0x120]
000000000066a600	ldp	x24, x23, [sp, #0x110]
000000000066a604	ldp	x28, x27, [sp, #0x100]
000000000066a608	add	sp, sp, #0x150
000000000066a60c	ret
000000000066a610	ldr	x8, [x22]
000000000066a614	ldr	x9, [x8, #0x148]
000000000066a618	mov	x8, sp
000000000066a61c	mov	x0, x22
000000000066a620	mov	x1, x21
000000000066a624	mov	x2, x20
000000000066a628	blr	x9
000000000066a62c	adrp	x1, 690 ; 0x91c000
000000000066a630	add	x1, x1, #0x24a ; literal pool for: "yl"
000000000066a634	mov	x0, sp
000000000066a638	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000066a63c	ldr	q0, [x0]
000000000066a640	ldr	x8, [x0, #0x10]
000000000066a644	str	x8, [x19, #0x10]
000000000066a648	str	q0, [x19]
000000000066a64c	stp	xzr, xzr, [x0, #0x8]
000000000066a650	str	xzr, [x0]
000000000066a654	ldrsb	w8, [sp, #0x17]
000000000066a658	tbz	w8, #0x1f, 0x66a5e8
000000000066a65c	ldr	x0, [sp]
000000000066a660	bl	0x889280 ; symbol stub for: __ZdlPv
000000000066a664	b	0x66a5e8
000000000066a668	mov	x19, x0
000000000066a66c	ldrsb	w8, [sp, #0x17]
000000000066a670	tbz	w8, #0x1f, 0x66a688
000000000066a674	ldr	x0, [sp]
000000000066a678	bl	0x889280 ; symbol stub for: __ZdlPv
000000000066a67c	b	0x66a688
000000000066a680	b	0x66a684
000000000066a684	mov	x19, x0
000000000066a688	add	x8, sp, #0x18
000000000066a68c	add	x0, x8, #0x90
000000000066a690	bl	__ZN5ccSetD1Ev
000000000066a694	mov	x0, x19
000000000066a698	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

