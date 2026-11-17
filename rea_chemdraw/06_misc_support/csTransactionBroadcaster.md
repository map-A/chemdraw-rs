# 类反汇编规范：`csTransactionBroadcaster`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `csTransactionBroadcaster::BroadcastTransaction(std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, boost::any, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, boost::any>>>&)` | 21 | Medium |
| `csTransactionBroadcaster::csTransactionBroadcaster()` | 20 | Medium |
| `csTransactionBroadcaster::~csTransactionBroadcaster()` | 95 | Complex |
| `csTransactionBroadcaster::~csTransactionBroadcaster()` | 1 | Trivial/Inline |
| `csTransactionBroadcaster::~csTransactionBroadcaster()` | 5 | Medium |
| `csTransactionBroadcaster::AddListener(csTransactionListener*)` | 101 | Complex |
| `csTransactionBroadcaster::RemoveListener(csTransactionListener*)` | 92 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `csTransactionBroadcaster::AddListener(csTransactionListener*)`

- **符号原名**：`__ZN24csTransactionBroadcaster11AddListenerEP21csTransactionListener`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：101 行

```asm
000000000010d4f4	sub	sp, sp, #0x40
000000000010d4f8	stp	x22, x21, [sp, #0x10]
000000000010d4fc	stp	x20, x19, [sp, #0x20]
000000000010d500	stp	x29, x30, [sp, #0x30]
000000000010d504	add	x29, sp, #0x30
000000000010d508	mov	x20, x1
000000000010d50c	mov	x19, x0
000000000010d510	add	x8, x0, #0x20
000000000010d514	str	x8, [sp]
000000000010d518	strb	wzr, [sp, #0x8]
000000000010d51c	mov	x0, sp
000000000010d520	bl	__ZN5boost11unique_lockINS_5mutexEE4lockEv
000000000010d524	add	x21, x19, #0x8
000000000010d528	ldr	x8, [x19, #0x10]
000000000010d52c	cmp	x8, x21
000000000010d530	b.eq	0x10d548
000000000010d534	ldr	x9, [x8, #0x10]
000000000010d538	cmp	x9, x20
000000000010d53c	b.eq	0x10d590
000000000010d540	ldr	x8, [x8, #0x8]
000000000010d544	b	0x10d52c
000000000010d548	mov	w0, #0x18
000000000010d54c	bl	0x5759bc ; symbol stub for: __Znwm
000000000010d550	stp	x21, x20, [x0, #0x8]
000000000010d554	ldr	x8, [x19, #0x8]
000000000010d558	str	x8, [x0]
000000000010d55c	str	x0, [x8, #0x8]
000000000010d560	str	x0, [x19, #0x8]
000000000010d564	ldr	x8, [x19, #0x18]
000000000010d568	add	x8, x8, #0x1
000000000010d56c	str	x8, [x19, #0x18]
000000000010d570	mov	x0, sp
000000000010d574	bl	__ZN5boost11unique_lockINS_5mutexEED2Ev
000000000010d578	ldr	x8, [x20]
000000000010d57c	ldr	x8, [x8, #0x18]
000000000010d580	mov	x0, x20
000000000010d584	mov	x1, x19
000000000010d588	blr	x8
000000000010d58c	b	0x10d598
000000000010d590	mov	x0, sp
000000000010d594	bl	__ZN5boost11unique_lockINS_5mutexEED2Ev
000000000010d598	ldp	x29, x30, [sp, #0x30]
000000000010d59c	ldp	x20, x19, [sp, #0x20]
000000000010d5a0	ldp	x22, x21, [sp, #0x10]
000000000010d5a4	add	sp, sp, #0x40
000000000010d5a8	ret
000000000010d5ac	mov	x22, x1
000000000010d5b0	mov	x21, x0
000000000010d5b4	mov	x0, sp
000000000010d5b8	bl	__ZN5boost11unique_lockINS_5mutexEED2Ev
000000000010d5bc	b	0x10d5c8
000000000010d5c0	mov	x22, x1
000000000010d5c4	mov	x21, x0
000000000010d5c8	mov	x0, x21
000000000010d5cc	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
000000000010d5d0	cmp	w22, #0x2
000000000010d5d4	b.ne	0x10d644
000000000010d5d8	mov	x21, x0
000000000010d5dc	adrp	x0, 1389 ; 0x67a000
000000000010d5e0	ldr	x0, [x0, #0x578] ; literal pool symbol address: __ZNSt3__14coutE
000000000010d5e4	adrp	x1, 1291 ; 0x618000
000000000010d5e8	add	x1, x1, #0xd02 ; literal pool for: "AddListener(): MonoThread ignored exception: "
000000000010d5ec	mov	w2, #0x2d
000000000010d5f0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000010d5f4	ldr	w1, [x21, #0x10]
000000000010d5f8	ldr	x8, [x21, #0x20]
000000000010d5fc	cmp	x8, #0x1
000000000010d600	b.ne	0x10d638
000000000010d604	ldr	x8, [x21, #0x18]
000000000010d608	mov	x9, #0x5b3
000000000010d60c	movk	x9, #0x1440, lsl #16
000000000010d610	movk	x9, #0x4800, lsl #32
000000000010d614	umulh	x9, x8, x9
000000000010d618	sub	x10, x8, x9
000000000010d61c	add	x9, x9, x10, lsr #1
000000000010d620	lsr	x9, x9, #20
000000000010d624	mov	w10, #0xfff7
000000000010d628	movk	w10, #0x1f, lsl #16
000000000010d62c	msub	w8, w9, w10, w8
000000000010d630	mov	w9, #0x3e8
000000000010d634	madd	w1, w8, w9, w1
000000000010d638	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000010d63c	bl	__ZNSt3__14endlB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_
000000000010d640	b	0x10d660
000000000010d644	adrp	x0, 1389 ; 0x67a000
000000000010d648	ldr	x0, [x0, #0x578] ; literal pool symbol address: __ZNSt3__14coutE
000000000010d64c	adrp	x1, 1291 ; 0x618000
000000000010d650	add	x1, x1, #0xd02 ; literal pool for: "AddListener(): MonoThread ignored exception: "
000000000010d654	mov	w2, #0x2d
000000000010d658	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000010d65c	bl	__ZNSt3__14endlB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_
000000000010d660	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000010d664	b	0x10d578
000000000010d668	mov	x19, x0
000000000010d66c	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000010d670	b	0x10d67c
000000000010d674	mov	x19, x0
000000000010d678	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000010d67c	mov	x0, x19
000000000010d680	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
000000000010d684	bl	___clang_call_terminate
```

### `csTransactionBroadcaster::~csTransactionBroadcaster()`

- **符号原名**：`__ZN24csTransactionBroadcasterD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：95 行

```asm
000000000010cfa8	sub	sp, sp, #0x70
000000000010cfac	stp	x28, x27, [sp, #0x10]
000000000010cfb0	stp	x26, x25, [sp, #0x20]
000000000010cfb4	stp	x24, x23, [sp, #0x30]
000000000010cfb8	stp	x22, x21, [sp, #0x40]
000000000010cfbc	stp	x20, x19, [sp, #0x50]
000000000010cfc0	stp	x29, x30, [sp, #0x60]
000000000010cfc4	add	x29, sp, #0x60
000000000010cfc8	mov	x19, x0
000000000010cfcc	adrp	x8, 1400 ; 0x684000
000000000010cfd0	add	x8, x8, #0x58
000000000010cfd4	str	x8, [x0]
000000000010cfd8	ldr	x8, [x0, #0x18]
000000000010cfdc	cbz	x8, 0x10d0e8
000000000010cfe0	adrp	x20, 1390 ; 0x67a000
000000000010cfe4	ldr	x20, [x20, #0x578] ; literal pool symbol address: __ZNSt3__14coutE
000000000010cfe8	add	x24, x19, #0x20
000000000010cfec	mov	x25, #0x5b3
000000000010cff0	movk	x25, #0x1440, lsl #16
000000000010cff4	movk	x25, #0x4800, lsl #32
000000000010cff8	mov	w26, #0xfff7
000000000010cffc	movk	w26, #0x1f, lsl #16
000000000010d000	mov	w27, #0x3e8
000000000010d004	adrp	x21, 1291 ; 0x618000
000000000010d008	add	x21, x21, #0xcc6 ; literal pool for: "~csTransactionBroadcaster(): MonoThread ignored exception: "
000000000010d00c	str	x24, [sp]
000000000010d010	strb	wzr, [sp, #0x8]
000000000010d014	mov	x0, sp
000000000010d018	bl	__ZN5boost11unique_lockINS_5mutexEE4lockEv
000000000010d01c	ldr	x0, [x19, #0x10]
000000000010d020	ldp	x8, x22, [x0, #0x8]
000000000010d024	ldr	x9, [x0]
000000000010d028	str	x8, [x9, #0x8]
000000000010d02c	ldr	x8, [x0, #0x8]
000000000010d030	str	x9, [x8]
000000000010d034	ldr	x8, [x19, #0x18]
000000000010d038	sub	x8, x8, #0x1
000000000010d03c	str	x8, [x19, #0x18]
000000000010d040	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000010d044	mov	x0, sp
000000000010d048	bl	__ZN5boost11unique_lockINS_5mutexEED2Ev
000000000010d04c	cbz	x22, 0x10d068
000000000010d050	ldr	x8, [x22]
000000000010d054	ldr	x8, [x8, #0x20]
000000000010d058	mov	x0, x22
000000000010d05c	mov	x1, x19
000000000010d060	mov	w2, #0x0
000000000010d064	blr	x8
000000000010d068	ldr	x8, [x19, #0x18]
000000000010d06c	cbnz	x8, 0x10d00c
000000000010d070	b	0x10d0e8
000000000010d074	mov	x23, x1
000000000010d078	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
000000000010d07c	cmp	w23, #0x2
000000000010d080	b.ne	0x10d0cc
000000000010d084	mov	x22, x0
000000000010d088	mov	x0, x20
000000000010d08c	mov	x1, x21
000000000010d090	mov	w2, #0x3b
000000000010d094	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000010d098	ldr	w1, [x22, #0x10]
000000000010d09c	ldr	x8, [x22, #0x20]
000000000010d0a0	cmp	x8, #0x1
000000000010d0a4	b.ne	0x10d0c4
000000000010d0a8	ldr	x8, [x22, #0x18]
000000000010d0ac	umulh	x9, x8, x25
000000000010d0b0	sub	x10, x8, x9
000000000010d0b4	add	x9, x9, x10, lsr #1
000000000010d0b8	lsr	x9, x9, #20
000000000010d0bc	msub	w8, w9, w26, w8
000000000010d0c0	madd	w1, w8, w27, w1
000000000010d0c4	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000010d0c8	b	0x10d0dc
000000000010d0cc	mov	x0, x20
000000000010d0d0	mov	x1, x21
000000000010d0d4	mov	w2, #0x3b
000000000010d0d8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000010d0dc	bl	__ZNSt3__14endlB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_
000000000010d0e0	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000010d0e4	b	0x10d068
000000000010d0e8	add	x20, x19, #0x8
000000000010d0ec	add	x0, x19, #0x20
000000000010d0f0	bl	__ZN5boost5mutexD2Ev
000000000010d0f4	mov	x0, x20
000000000010d0f8	bl	__ZNSt3__110__list_impIP21csTransactionListenerNS_9allocatorIS2_EEE5clearEv
000000000010d0fc	mov	x0, x19
000000000010d100	ldp	x29, x30, [sp, #0x60]
000000000010d104	ldp	x20, x19, [sp, #0x50]
000000000010d108	ldp	x22, x21, [sp, #0x40]
000000000010d10c	ldp	x24, x23, [sp, #0x30]
000000000010d110	ldp	x26, x25, [sp, #0x20]
000000000010d114	ldp	x28, x27, [sp, #0x10]
000000000010d118	add	sp, sp, #0x70
000000000010d11c	ret
000000000010d120	bl	___clang_call_terminate
```

### `csTransactionBroadcaster::RemoveListener(csTransactionListener*)`

- **符号原名**：`__ZN24csTransactionBroadcaster14RemoveListenerEP21csTransactionListener`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：92 行

```asm
000000000010d688	sub	sp, sp, #0x30
000000000010d68c	stp	x20, x19, [sp, #0x10]
000000000010d690	stp	x29, x30, [sp, #0x20]
000000000010d694	add	x29, sp, #0x20
000000000010d698	mov	x20, x1
000000000010d69c	mov	x19, x0
000000000010d6a0	add	x8, x0, #0x20
000000000010d6a4	str	x8, [sp]
000000000010d6a8	strb	wzr, [sp, #0x8]
000000000010d6ac	mov	x0, sp
000000000010d6b0	bl	__ZN5boost11unique_lockINS_5mutexEE4lockEv
000000000010d6b4	add	x8, x19, #0x8
000000000010d6b8	ldr	x0, [x19, #0x10]
000000000010d6bc	cmp	x0, x8
000000000010d6c0	b.eq	0x10d6dc
000000000010d6c4	ldp	x9, x10, [x0, #0x8]
000000000010d6c8	cmp	x10, x20
000000000010d6cc	b.eq	0x10d6e8
000000000010d6d0	mov	x0, x9
000000000010d6d4	cmp	x9, x8
000000000010d6d8	b.ne	0x10d6c4
000000000010d6dc	mov	x0, sp
000000000010d6e0	bl	__ZN5boost11unique_lockINS_5mutexEED2Ev
000000000010d6e4	b	0x10d728
000000000010d6e8	ldr	x8, [x0]
000000000010d6ec	str	x9, [x8, #0x8]
000000000010d6f0	ldr	x9, [x0, #0x8]
000000000010d6f4	str	x8, [x9]
000000000010d6f8	ldr	x8, [x19, #0x18]
000000000010d6fc	sub	x8, x8, #0x1
000000000010d700	str	x8, [x19, #0x18]
000000000010d704	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000010d708	mov	x0, sp
000000000010d70c	bl	__ZN5boost11unique_lockINS_5mutexEED2Ev
000000000010d710	ldr	x8, [x20]
000000000010d714	ldr	x8, [x8, #0x20]
000000000010d718	mov	x0, x20
000000000010d71c	mov	x1, x19
000000000010d720	mov	w2, #0x0
000000000010d724	blr	x8
000000000010d728	ldp	x29, x30, [sp, #0x20]
000000000010d72c	ldp	x20, x19, [sp, #0x10]
000000000010d730	add	sp, sp, #0x30
000000000010d734	ret
000000000010d738	mov	x20, x1
000000000010d73c	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
000000000010d740	cmp	w20, #0x2
000000000010d744	b.ne	0x10d7b4
000000000010d748	mov	x19, x0
000000000010d74c	adrp	x0, 1389 ; 0x67a000
000000000010d750	ldr	x0, [x0, #0x578] ; literal pool symbol address: __ZNSt3__14coutE
000000000010d754	adrp	x1, 1291 ; 0x618000
000000000010d758	add	x1, x1, #0xd30 ; literal pool for: "RemoveListener(): MonoThread ignored exception: "
000000000010d75c	mov	w2, #0x30
000000000010d760	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000010d764	ldr	w1, [x19, #0x10]
000000000010d768	ldr	x8, [x19, #0x20]
000000000010d76c	cmp	x8, #0x1
000000000010d770	b.ne	0x10d7a8
000000000010d774	ldr	x8, [x19, #0x18]
000000000010d778	mov	x9, #0x5b3
000000000010d77c	movk	x9, #0x1440, lsl #16
000000000010d780	movk	x9, #0x4800, lsl #32
000000000010d784	umulh	x9, x8, x9
000000000010d788	sub	x10, x8, x9
000000000010d78c	add	x9, x9, x10, lsr #1
000000000010d790	lsr	x9, x9, #20
000000000010d794	mov	w10, #0xfff7
000000000010d798	movk	w10, #0x1f, lsl #16
000000000010d79c	msub	w8, w9, w10, w8
000000000010d7a0	mov	w9, #0x3e8
000000000010d7a4	madd	w1, w8, w9, w1
000000000010d7a8	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000010d7ac	bl	__ZNSt3__14endlB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_
000000000010d7b0	b	0x10d7d0
000000000010d7b4	adrp	x0, 1389 ; 0x67a000
000000000010d7b8	ldr	x0, [x0, #0x578] ; literal pool symbol address: __ZNSt3__14coutE
000000000010d7bc	adrp	x1, 1291 ; 0x618000
000000000010d7c0	add	x1, x1, #0xd30 ; literal pool for: "RemoveListener(): MonoThread ignored exception: "
000000000010d7c4	mov	w2, #0x30
000000000010d7c8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000010d7cc	bl	__ZNSt3__14endlB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_
000000000010d7d0	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000010d7d4	b	0x10d728
000000000010d7d8	mov	x19, x0
000000000010d7dc	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000010d7e0	b	0x10d7ec
000000000010d7e4	mov	x19, x0
000000000010d7e8	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000010d7ec	mov	x0, x19
000000000010d7f0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
000000000010d7f4	bl	___clang_call_terminate
```

### `csTransactionBroadcaster::BroadcastTransaction(std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, boost::any, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, boost::any>>>&)`

- **符号原名**：`__ZN24csTransactionBroadcaster20BroadcastTransactionERNSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEN5boost3anyENS0_4lessIS7_EENS5_INS0_4pairIKS7_S9_EEEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
000000000010ce40	stp	x22, x21, [sp, #-0x30]!
000000000010ce44	stp	x20, x19, [sp, #0x10]
000000000010ce48	stp	x29, x30, [sp, #0x20]
000000000010ce4c	add	x29, sp, #0x20
000000000010ce50	add	x20, x0, #0x8
000000000010ce54	ldr	x8, [x0, #0x10]
000000000010ce58	cmp	x8, x20
000000000010ce5c	b.eq	0x10ce84
000000000010ce60	mov	x19, x1
000000000010ce64	ldp	x21, x0, [x8, #0x8]
000000000010ce68	ldr	x8, [x0]
000000000010ce6c	ldr	x8, [x8, #0x10]
000000000010ce70	mov	x1, x19
000000000010ce74	blr	x8
000000000010ce78	mov	x8, x21
000000000010ce7c	cmp	x21, x20
000000000010ce80	b.ne	0x10ce64
000000000010ce84	ldp	x29, x30, [sp, #0x20]
000000000010ce88	ldp	x20, x19, [sp, #0x10]
000000000010ce8c	ldp	x22, x21, [sp], #0x30
000000000010ce90	ret
```

### `csTransactionBroadcaster::csTransactionBroadcaster()`

- **符号原名**：`__ZN24csTransactionBroadcasterC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
000000000010cf58	stp	x20, x19, [sp, #-0x20]!
000000000010cf5c	stp	x29, x30, [sp, #0x10]
000000000010cf60	add	x29, sp, #0x10
000000000010cf64	mov	x20, x0
000000000010cf68	adrp	x8, 1400 ; 0x684000
000000000010cf6c	add	x8, x8, #0x58
000000000010cf70	add	x19, x0, #0x8
000000000010cf74	stp	x8, x19, [x0]
000000000010cf78	stp	x19, xzr, [x0, #0x10]
000000000010cf7c	add	x0, x0, #0x20
000000000010cf80	bl	__ZN5boost5mutexC2Ev
000000000010cf84	mov	x0, x20
000000000010cf88	ldp	x29, x30, [sp, #0x10]
000000000010cf8c	ldp	x20, x19, [sp], #0x20
000000000010cf90	ret
000000000010cf94	mov	x20, x0
000000000010cf98	mov	x0, x19
000000000010cf9c	bl	__ZNSt3__110__list_impIP21csTransactionListenerNS_9allocatorIS2_EEE5clearEv
000000000010cfa0	mov	x0, x20
000000000010cfa4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `csTransactionBroadcaster::~csTransactionBroadcaster()`

- **符号原名**：`__ZN24csTransactionBroadcasterD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000010d4e0	stp	x29, x30, [sp, #-0x10]!
000000000010d4e4	mov	x29, sp
000000000010d4e8	bl	__ZN24csTransactionBroadcasterD2Ev
000000000010d4ec	ldp	x29, x30, [sp], #0x10
000000000010d4f0	b	0x5759a4 ; symbol stub for: __ZdlPv
```

