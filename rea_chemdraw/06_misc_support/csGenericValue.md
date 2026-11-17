# 类反汇编规范：`csGenericValue`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `csGenericValue::GetAsString() const` | 18 | Medium |
| `csGenericValue::PurgeCharBuf()` | 19 | Medium |
| `csGenericValue::Copy(csGenericValue const&)` | 40 | Complex |
| `csGenericValue::asString() const` | 86 | Complex |
| `csGenericValue::SetFromString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, csGenericValueType)` | 135 | Complex |
| `csGenericValue::SetAsString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 32 | Medium |
| `csGenericValue::SetAsString(char const*)` | 31 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `csGenericValue::SetFromString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, csGenericValueType)`

- **符号原名**：`__ZN14csGenericValue13SetFromStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE18csGenericValueType`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：135 行

```asm
00000000000d583c	sub	sp, sp, #0x160
00000000000d5840	stp	d9, d8, [sp, #0x120]
00000000000d5844	stp	x22, x21, [sp, #0x130]
00000000000d5848	stp	x20, x19, [sp, #0x140]
00000000000d584c	stp	x29, x30, [sp, #0x150]
00000000000d5850	add	x29, sp, #0x150
00000000000d5854	cmp	w2, #0x6
00000000000d5858	b.hi	0xd59ec
00000000000d585c	mov	x19, x0
00000000000d5860	mov	w8, w2
00000000000d5864	adrp	x9, 2180 ; 0x959000
00000000000d5868	add	x9, x9, #0x9e6
00000000000d586c	adr	x10, #16
00000000000d5870	ldrb	w11, [x9, x8]
00000000000d5874	add	x10, x10, x11, lsl #2
00000000000d5878	br	x10
00000000000d587c	add	x20, sp, #0x10
00000000000d5880	add	x0, sp, #0x10
00000000000d5884	mov	w2, #0x8
00000000000d5888	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000000d588c	add	x0, sp, #0x10
00000000000d5890	add	x1, sp, #0x8
00000000000d5894	bl	0x888e9c ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERd
00000000000d5898	ldr	d8, [sp, #0x8]
00000000000d589c	mov	x0, x19
00000000000d58a0	bl	__ZN14csGenericValue12PurgeCharBufEv
00000000000d58a4	str	wzr, [x19]
00000000000d58a8	str	d8, [x19, #0x8]
00000000000d58ac	b	0xd598c
00000000000d58b0	add	x20, sp, #0x10
00000000000d58b4	add	x0, sp, #0x10
00000000000d58b8	mov	w2, #0x8
00000000000d58bc	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000000d58c0	add	x0, sp, #0x10
00000000000d58c4	add	x1, sp, #0x8
00000000000d58c8	bl	0x888eb4 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERi
00000000000d58cc	ldr	w21, [sp, #0x8]
00000000000d58d0	mov	x0, x19
00000000000d58d4	bl	__ZN14csGenericValue12PurgeCharBufEv
00000000000d58d8	mov	w8, #0x2
00000000000d58dc	str	w8, [x19]
00000000000d58e0	str	w21, [x19, #0x8]
00000000000d58e4	b	0xd598c
00000000000d58e8	add	x20, sp, #0x10
00000000000d58ec	add	x0, sp, #0x10
00000000000d58f0	mov	w2, #0x8
00000000000d58f4	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000000d58f8	add	x0, sp, #0x10
00000000000d58fc	add	x1, sp, #0x8
00000000000d5900	bl	0x888ef0 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERx
00000000000d5904	ldr	x21, [sp, #0x8]
00000000000d5908	mov	x0, x19
00000000000d590c	bl	__ZN14csGenericValue12PurgeCharBufEv
00000000000d5910	mov	w8, #0x3
00000000000d5914	str	w8, [x19]
00000000000d5918	str	x21, [x19, #0x8]
00000000000d591c	b	0xd598c
00000000000d5920	add	x20, sp, #0x10
00000000000d5924	add	x0, sp, #0x10
00000000000d5928	mov	w2, #0x8
00000000000d592c	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000000d5930	add	x0, sp, #0x10
00000000000d5934	add	x1, sp, #0x8
00000000000d5938	bl	0x888e90 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERb
00000000000d593c	ldrb	w21, [sp, #0x8]
00000000000d5940	mov	x0, x19
00000000000d5944	bl	__ZN14csGenericValue12PurgeCharBufEv
00000000000d5948	mov	w8, #0x4
00000000000d594c	str	w8, [x19]
00000000000d5950	strb	w21, [x19, #0x8]
00000000000d5954	b	0xd598c
00000000000d5958	add	x20, sp, #0x10
00000000000d595c	add	x0, sp, #0x10
00000000000d5960	mov	w2, #0x8
00000000000d5964	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000000d5968	add	x0, sp, #0x10
00000000000d596c	add	x1, sp, #0x8
00000000000d5970	bl	0x888ea8 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERf
00000000000d5974	ldr	s8, [sp, #0x8]
00000000000d5978	mov	x0, x19
00000000000d597c	bl	__ZN14csGenericValue12PurgeCharBufEv
00000000000d5980	mov	w8, #0x1
00000000000d5984	str	w8, [x19]
00000000000d5988	str	s8, [x19, #0x8]
00000000000d598c	adrp	x21, 2255 ; 0x9a4000
00000000000d5990	ldr	x21, [x21, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000000d5994	ldr	x8, [x21]
00000000000d5998	str	x8, [sp, #0x10]
00000000000d599c	ldr	x9, [x21, #0x18]
00000000000d59a0	ldur	x8, [x8, #-0x18]
00000000000d59a4	str	x9, [x20, x8]
00000000000d59a8	add	x19, x20, #0x10
00000000000d59ac	adrp	x8, 2307 ; 0x9d8000
00000000000d59b0	add	x8, x8, #0x750
00000000000d59b4	add	x8, x8, #0x10
00000000000d59b8	str	x8, [sp, #0x20]
00000000000d59bc	ldrsb	w8, [sp, #0x77]
00000000000d59c0	tbz	w8, #0x1f, 0xd59cc
00000000000d59c4	ldr	x0, [sp, #0x60]
00000000000d59c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000d59cc	mov	x0, x19
00000000000d59d0	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000000d59d4	add	x1, x21, #0x8
00000000000d59d8	add	x19, sp, #0x10
00000000000d59dc	add	x0, sp, #0x10
00000000000d59e0	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
00000000000d59e4	add	x0, x19, #0x78
00000000000d59e8	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000000d59ec	ldp	x29, x30, [sp, #0x150]
00000000000d59f0	ldp	x20, x19, [sp, #0x140]
00000000000d59f4	ldp	x22, x21, [sp, #0x130]
00000000000d59f8	ldp	d9, d8, [sp, #0x120]
00000000000d59fc	add	sp, sp, #0x160
00000000000d5a00	ret
00000000000d5a04	mov	x0, x19
00000000000d5a08	ldp	x29, x30, [sp, #0x150]
00000000000d5a0c	ldp	x20, x19, [sp, #0x140]
00000000000d5a10	ldp	x22, x21, [sp, #0x130]
00000000000d5a14	ldp	d9, d8, [sp, #0x120]
00000000000d5a18	add	sp, sp, #0x160
00000000000d5a1c	b	__ZN14csGenericValue11SetAsStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000d5a20	mov	x0, x19
00000000000d5a24	bl	__ZN14csGenericValue12PurgeCharBufEv
00000000000d5a28	mov	w8, #0x6
00000000000d5a2c	str	w8, [x19]
00000000000d5a30	b	0xd59ec
00000000000d5a34	b	0xd5a44
00000000000d5a38	b	0xd5a44
00000000000d5a3c	b	0xd5a44
00000000000d5a40	b	0xd5a44
00000000000d5a44	mov	x19, x0
00000000000d5a48	add	x0, sp, #0x10
00000000000d5a4c	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000000d5a50	mov	x0, x19
00000000000d5a54	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csGenericValue::asString() const`

- **符号原名**：`__ZNK14csGenericValue8asStringEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：86 行

```asm
00000000000cf658	sub	sp, sp, #0x140
00000000000cf65c	stp	x22, x21, [sp, #0x110]
00000000000cf660	stp	x20, x19, [sp, #0x120]
00000000000cf664	stp	x29, x30, [sp, #0x130]
00000000000cf668	add	x29, sp, #0x130
00000000000cf66c	mov	x20, x0
00000000000cf670	mov	x19, x8
00000000000cf674	add	x21, sp, #0x8
00000000000cf678	add	x0, sp, #0x8
00000000000cf67c	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000000cf680	ldr	w8, [x20]
00000000000cf684	cmp	w8, #0x5
00000000000cf688	b.hi	0xcf71c
00000000000cf68c	adrp	x9, 2186 ; 0x959000
00000000000cf690	add	x9, x9, #0x9b8
00000000000cf694	adr	x10, #16
00000000000cf698	ldrb	w11, [x9, x8]
00000000000cf69c	add	x10, x10, x11, lsl #2
00000000000cf6a0	br	x10
00000000000cf6a4	ldr	d0, [x20, #0x8]
00000000000cf6a8	add	x0, sp, #0x8
00000000000cf6ac	bl	0x888f68 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000000cf6b0	b	0xcf71c
00000000000cf6b4	ldr	s0, [x20, #0x8]
00000000000cf6b8	add	x0, sp, #0x8
00000000000cf6bc	bl	0x888f74 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEf
00000000000cf6c0	b	0xcf71c
00000000000cf6c4	ldr	w1, [x20, #0x8]
00000000000cf6c8	add	x0, sp, #0x8
00000000000cf6cc	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000000cf6d0	b	0xcf71c
00000000000cf6d4	ldr	x1, [x20, #0x8]
00000000000cf6d8	add	x0, sp, #0x8
00000000000cf6dc	bl	0x888fc8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEx
00000000000cf6e0	b	0xcf71c
00000000000cf6e4	ldrb	w1, [x20, #0x8]
00000000000cf6e8	add	x0, sp, #0x8
00000000000cf6ec	bl	0x888f5c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEb
00000000000cf6f0	b	0xcf71c
00000000000cf6f4	ldr	x8, [x20, #0x8]
00000000000cf6f8	cbz	x8, 0xcf71c
00000000000cf6fc	ldrb	w9, [x8, #0x17]
00000000000cf700	sxtb	w10, w9
00000000000cf704	ldp	x11, x12, [x8]
00000000000cf708	cmp	w10, #0x0
00000000000cf70c	csel	x1, x11, x8, lt
00000000000cf710	csel	x2, x12, x9, lt
00000000000cf714	add	x0, sp, #0x8
00000000000cf718	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000cf71c	add	x20, x21, #0x8
00000000000cf720	mov	x8, x19
00000000000cf724	mov	x0, x20
00000000000cf728	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000000cf72c	adrp	x19, 2313 ; 0x9d8000
00000000000cf730	add	x19, x19, #0x6c8
00000000000cf734	ldr	x8, [x19]
00000000000cf738	str	x8, [sp, #0x8]
00000000000cf73c	ldr	x9, [x19, #0x18]
00000000000cf740	ldur	x8, [x8, #-0x18]
00000000000cf744	add	x21, sp, #0x8
00000000000cf748	str	x9, [x21, x8]
00000000000cf74c	adrp	x8, 2313 ; 0x9d8000
00000000000cf750	add	x8, x8, #0x750
00000000000cf754	add	x8, x8, #0x10
00000000000cf758	str	x8, [sp, #0x10]
00000000000cf75c	ldrsb	w8, [sp, #0x67]
00000000000cf760	tbz	w8, #0x1f, 0xcf76c
00000000000cf764	ldr	x0, [sp, #0x50]
00000000000cf768	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000cf76c	mov	x0, x20
00000000000cf770	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000000cf774	add	x1, x19, #0x8
00000000000cf778	add	x0, sp, #0x8
00000000000cf77c	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000000cf780	add	x0, x21, #0x70
00000000000cf784	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000000cf788	ldp	x29, x30, [sp, #0x130]
00000000000cf78c	ldp	x20, x19, [sp, #0x120]
00000000000cf790	ldp	x22, x21, [sp, #0x110]
00000000000cf794	add	sp, sp, #0x140
00000000000cf798	ret
00000000000cf79c	mov	x19, x0
00000000000cf7a0	add	x0, sp, #0x8
00000000000cf7a4	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000000cf7a8	mov	x0, x19
00000000000cf7ac	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csGenericValue::Copy(csGenericValue const&)`

- **符号原名**：`__ZN14csGenericValue4CopyERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：40 行

```asm
0000000000051b48	stp	x22, x21, [sp, #-0x30]!
0000000000051b4c	stp	x20, x19, [sp, #0x10]
0000000000051b50	stp	x29, x30, [sp, #0x20]
0000000000051b54	add	x29, sp, #0x20
0000000000051b58	mov	x20, x1
0000000000051b5c	mov	x19, x0
0000000000051b60	bl	__ZN14csGenericValue12PurgeCharBufEv
0000000000051b64	ldr	w8, [x20]
0000000000051b68	str	w8, [x19]
0000000000051b6c	ldr	w8, [x20]
0000000000051b70	cmp	w8, #0x5
0000000000051b74	b.ne	0x51ba8
0000000000051b78	ldr	x21, [x20, #0x8]
0000000000051b7c	cbz	x21, 0x51bc4
0000000000051b80	mov	w0, #0x18
0000000000051b84	bl	0x889298 ; symbol stub for: __Znwm
0000000000051b88	mov	x20, x0
0000000000051b8c	ldrsb	w8, [x21, #0x17]
0000000000051b90	tbnz	w8, #0x1f, 0x51bb4
0000000000051b94	ldr	q0, [x21]
0000000000051b98	ldr	x8, [x21, #0x10]
0000000000051b9c	str	x8, [x20, #0x10]
0000000000051ba0	str	q0, [x20]
0000000000051ba4	b	0x51bc0
0000000000051ba8	ldr	d0, [x20, #0x8]
0000000000051bac	str	d0, [x19, #0x8]
0000000000051bb0	b	0x51bc4
0000000000051bb4	ldp	x1, x2, [x21]
0000000000051bb8	mov	x0, x20
0000000000051bbc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000051bc0	str	x20, [x19, #0x8]
0000000000051bc4	ldp	x29, x30, [sp, #0x20]
0000000000051bc8	ldp	x20, x19, [sp, #0x10]
0000000000051bcc	ldp	x22, x21, [sp], #0x30
0000000000051bd0	ret
0000000000051bd4	mov	x19, x0
0000000000051bd8	mov	x0, x20
0000000000051bdc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000051be0	mov	x0, x19
0000000000051be4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csGenericValue::SetAsString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN14csGenericValue11SetAsStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
00000000000d5a58	stp	x22, x21, [sp, #-0x30]!
00000000000d5a5c	stp	x20, x19, [sp, #0x10]
00000000000d5a60	stp	x29, x30, [sp, #0x20]
00000000000d5a64	add	x29, sp, #0x20
00000000000d5a68	mov	x21, x1
00000000000d5a6c	mov	x19, x0
00000000000d5a70	bl	__ZN14csGenericValue12PurgeCharBufEv
00000000000d5a74	mov	w8, #0x5
00000000000d5a78	str	w8, [x19]
00000000000d5a7c	mov	w0, #0x18
00000000000d5a80	bl	0x889298 ; symbol stub for: __Znwm
00000000000d5a84	mov	x20, x0
00000000000d5a88	ldrsb	w8, [x21, #0x17]
00000000000d5a8c	tbnz	w8, #0x1f, 0xd5aa4
00000000000d5a90	ldr	q0, [x21]
00000000000d5a94	str	q0, [x20]
00000000000d5a98	ldr	x8, [x21, #0x10]
00000000000d5a9c	str	x8, [x20, #0x10]
00000000000d5aa0	b	0xd5ab0
00000000000d5aa4	ldp	x1, x2, [x21]
00000000000d5aa8	mov	x0, x20
00000000000d5aac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000d5ab0	str	x20, [x19, #0x8]
00000000000d5ab4	ldp	x29, x30, [sp, #0x20]
00000000000d5ab8	ldp	x20, x19, [sp, #0x10]
00000000000d5abc	ldp	x22, x21, [sp], #0x30
00000000000d5ac0	ret
00000000000d5ac4	mov	x19, x0
00000000000d5ac8	mov	x0, x20
00000000000d5acc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000d5ad0	mov	x0, x19
00000000000d5ad4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csGenericValue::SetAsString(char const*)`

- **符号原名**：`__ZN14csGenericValue11SetAsStringEPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
00000000002e0588	sub	sp, sp, #0x40
00000000002e058c	stp	x20, x19, [sp, #0x20]
00000000002e0590	stp	x29, x30, [sp, #0x30]
00000000002e0594	add	x29, sp, #0x30
00000000002e0598	mov	x19, x0
00000000002e059c	cbz	x1, 0x2e05c8
00000000002e05a0	add	x0, sp, #0x8
00000000002e05a4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002e05a8	add	x1, sp, #0x8
00000000002e05ac	mov	x0, x19
00000000002e05b0	bl	__ZN14csGenericValue11SetAsStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002e05b4	ldrsb	w8, [sp, #0x1f]
00000000002e05b8	tbz	w8, #0x1f, 0x2e05d8
00000000002e05bc	ldr	x0, [sp, #0x8]
00000000002e05c0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002e05c4	b	0x2e05d8
00000000002e05c8	mov	x0, x19
00000000002e05cc	bl	__ZN14csGenericValue12PurgeCharBufEv
00000000002e05d0	mov	w8, #0x6
00000000002e05d4	str	w8, [x19]
00000000002e05d8	ldp	x29, x30, [sp, #0x30]
00000000002e05dc	ldp	x20, x19, [sp, #0x20]
00000000002e05e0	add	sp, sp, #0x40
00000000002e05e4	ret
00000000002e05e8	mov	x19, x0
00000000002e05ec	ldrsb	w8, [sp, #0x1f]
00000000002e05f0	tbz	w8, #0x1f, 0x2e05fc
00000000002e05f4	ldr	x0, [sp, #0x8]
00000000002e05f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002e05fc	mov	x0, x19
00000000002e0600	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csGenericValue::PurgeCharBuf()`

- **符号原名**：`__ZN14csGenericValue12PurgeCharBufEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
000000000004858c	stp	x20, x19, [sp, #-0x20]!
0000000000048590	stp	x29, x30, [sp, #0x10]
0000000000048594	add	x29, sp, #0x10
0000000000048598	ldr	w8, [x0]
000000000004859c	cmp	w8, #0x5
00000000000485a0	b.ne	0x485cc
00000000000485a4	mov	x19, x0
00000000000485a8	ldr	x20, [x0, #0x8]
00000000000485ac	cbz	x20, 0x485cc
00000000000485b0	ldrsb	w8, [x20, #0x17]
00000000000485b4	tbz	w8, #0x1f, 0x485c0
00000000000485b8	ldr	x0, [x20]
00000000000485bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000485c0	mov	x0, x20
00000000000485c4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000485c8	str	xzr, [x19, #0x8]
00000000000485cc	ldp	x29, x30, [sp, #0x10]
00000000000485d0	ldp	x20, x19, [sp], #0x20
00000000000485d4	ret
```

### `csGenericValue::GetAsString() const`

- **符号原名**：`__ZNK14csGenericValue11GetAsStringEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
0000000000046758	ldr	w9, [x0]
000000000004675c	cmp	w9, #0x5
0000000000046760	b.ne	0x46788
0000000000046764	ldr	x9, [x0, #0x8]
0000000000046768	cbz	x9, 0x46788
000000000004676c	ldrsb	w10, [x9, #0x17]
0000000000046770	tbnz	w10, #0x1f, 0x46794
0000000000046774	ldr	q0, [x9]
0000000000046778	ldr	x9, [x9, #0x10]
000000000004677c	str	x9, [x8, #0x10]
0000000000046780	str	q0, [x8]
0000000000046784	ret
0000000000046788	stp	xzr, xzr, [x8]
000000000004678c	str	xzr, [x8, #0x10]
0000000000046790	ret
0000000000046794	ldp	x1, x2, [x9]
0000000000046798	mov	x0, x8
000000000004679c	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

