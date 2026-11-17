# 类反汇编规范：`ReactionRestorer`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ReactionRestorer::ReactionRestorer(CdSelection const&)` | 79 | Complex |
| `ReactionRestorer::ReactionRestorer(CdSelection const&)` | 1 | Trivial/Inline |
| `ReactionRestorer::Restore() const` | 46 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ReactionRestorer::ReactionRestorer(CdSelection const&)`

- **符号原名**：`__ZN16ReactionRestorerC2ERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：79 行

```asm
000000000031d9f8	sub	sp, sp, #0x60
000000000031d9fc	stp	x22, x21, [sp, #0x30]
000000000031da00	stp	x20, x19, [sp, #0x40]
000000000031da04	stp	x29, x30, [sp, #0x50]
000000000031da08	add	x29, sp, #0x50
000000000031da0c	mov	x19, x0
000000000031da10	stp	xzr, xzr, [x0]
000000000031da14	str	xzr, [x0, #0x10]
000000000031da18	mov	x0, x1
000000000031da1c	bl	__ZNK11CdSelection17GetRxnInterpreterEv
000000000031da20	cbz	x0, 0x31da5c
000000000031da24	bl	__ZNK14RxnInterpreter10GetSchemesEv
000000000031da28	cmp	x0, x19
000000000031da2c	b.eq	0x31da44
000000000031da30	ldp	x1, x2, [x0]
000000000031da34	sub	x8, x2, x1
000000000031da38	asr	x3, x8, #5
000000000031da3c	mov	x0, x19
000000000031da40	bl	__ZNSt3__16vectorI9RxnSchemeNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
000000000031da44	mov	x0, x19
000000000031da48	ldp	x29, x30, [sp, #0x50]
000000000031da4c	ldp	x20, x19, [sp, #0x40]
000000000031da50	ldp	x22, x21, [sp, #0x30]
000000000031da54	add	sp, sp, #0x60
000000000031da58	ret
000000000031da5c	mov	w0, #0x20
000000000031da60	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000031da64	mov	x20, x0
000000000031da68	adrp	x1, 783 ; 0x62c000
000000000031da6c	add	x1, x1, #0x8be ; literal pool for: "reactionInterpreter"
000000000031da70	add	x0, sp, #0x18
000000000031da74	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000031da78	adrp	x1, 783 ; 0x62c000
000000000031da7c	add	x1, x1, #0x8d2 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/ReactionRestorer.cpp"
000000000031da80	mov	x0, sp
000000000031da84	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000031da88	mov	w22, #0x1
000000000031da8c	add	x1, sp, #0x18
000000000031da90	mov	x2, sp
000000000031da94	mov	x0, x20
000000000031da98	mov	w3, #0x14
000000000031da9c	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
000000000031daa0	mov	w22, #0x0
000000000031daa4	adrp	x1, 861 ; 0x67a000
000000000031daa8	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
000000000031daac	adrp	x2, 860 ; 0x679000
000000000031dab0	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
000000000031dab4	mov	x0, x20
000000000031dab8	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000031dabc	brk	#0x1
000000000031dac0	mov	x21, x0
000000000031dac4	ldrsb	w8, [sp, #0x17]
000000000031dac8	tbz	w8, #0x1f, 0x31dad4
000000000031dacc	ldr	x0, [sp]
000000000031dad0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000031dad4	ldrsb	w8, [sp, #0x2f]
000000000031dad8	tbz	w8, #0x1f, 0x31daec
000000000031dadc	ldr	x0, [sp, #0x18]
000000000031dae0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000031dae4	tbnz	w22, #0x0, 0x31db10
000000000031dae8	b	0x31db20
000000000031daec	cbnz	w22, 0x31db10
000000000031daf0	b	0x31db20
000000000031daf4	mov	x21, x0
000000000031daf8	ldrsb	w8, [sp, #0x2f]
000000000031dafc	tbz	w8, #0x1f, 0x31db10
000000000031db00	ldr	x0, [sp, #0x18]
000000000031db04	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000031db08	b	0x31db10
000000000031db0c	mov	x21, x0
000000000031db10	mov	x0, x20
000000000031db14	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000031db18	b	0x31db20
000000000031db1c	mov	x21, x0
000000000031db20	str	x19, [sp, #0x18]
000000000031db24	add	x0, sp, #0x18
000000000031db28	bl	__ZNSt3__16vectorI9RxnSchemeNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000031db2c	mov	x0, x21
000000000031db30	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ReactionRestorer::Restore() const`

- **符号原名**：`__ZNK16ReactionRestorer7RestoreEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：46 行

```asm
000000000031db38	sub	sp, sp, #0xd0
000000000031db3c	stp	x20, x19, [sp, #0xb0]
000000000031db40	stp	x29, x30, [sp, #0xc0]
000000000031db44	add	x29, sp, #0xc0
000000000031db48	mov	x20, x0
000000000031db4c	mov	x0, sp
000000000031db50	bl	__ZN16ReactionNeatenerC1Ev
000000000031db54	mov	x0, sp
000000000031db58	mov	w1, #0x0
000000000031db5c	bl	__ZN16ReactionNeatener13SetAddPlussesEb
000000000031db60	ldp	x19, x20, [x20]
000000000031db64	cmp	x19, x20
000000000031db68	b.eq	0x31db80
000000000031db6c	mov	x0, sp
000000000031db70	mov	x1, x19
000000000031db74	bl	__ZN16ReactionNeatener6NeatenERK9RxnScheme
000000000031db78	add	x19, x19, #0x20
000000000031db7c	b	0x31db64
000000000031db80	mov	x19, sp
000000000031db84	add	x0, x19, #0x70
000000000031db88	ldr	x1, [sp, #0x78]
000000000031db8c	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDTextN2cs15PointTemplate3DIdEEEENS_19__map_value_compareIS3_S7_NS_4lessIS3_EELb1EEENS_9allocatorIS7_EEE7destroyEPNS_11__tree_nodeIS7_PvEE
000000000031db90	add	x0, x19, #0x58
000000000031db94	ldr	x1, [sp, #0x60]
000000000031db98	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDTextP8CDObjectEENS_19__map_value_compareIS3_S6_NS_4lessIS3_EELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
000000000031db9c	add	x0, x19, #0x40
000000000031dba0	ldr	x1, [sp, #0x48]
000000000031dba4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000031dba8	add	x8, x19, #0x28
000000000031dbac	stur	x8, [x29, #-0x18]
000000000031dbb0	sub	x0, x29, #0x18
000000000031dbb4	bl	__ZNSt3__16vectorIN16ReactionNeatener7RxnPartENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
000000000031dbb8	add	x8, x19, #0x10
000000000031dbbc	stur	x8, [x29, #-0x18]
000000000031dbc0	sub	x0, x29, #0x18
000000000031dbc4	bl	__ZNSt3__16vectorI9RxnSchemeNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000031dbc8	ldp	x29, x30, [sp, #0xc0]
000000000031dbcc	ldp	x20, x19, [sp, #0xb0]
000000000031dbd0	add	sp, sp, #0xd0
000000000031dbd4	ret
000000000031dbd8	b	0x31dbdc
000000000031dbdc	mov	x19, x0
000000000031dbe0	mov	x0, sp
000000000031dbe4	bl	__ZN16ReactionNeatenerD1Ev
000000000031dbe8	mov	x0, x19
000000000031dbec	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

