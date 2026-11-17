# 类反汇编规范：`AtomAttachmentStatus`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `AtomAttachmentStatus::SetAttachmentProcessedFor(CDAtom&)` | 57 | Complex |
| `AtomAttachmentStatus::SetAttachmentSelectedFor(CDAtom&)` | 56 | Complex |
| `AtomAttachmentStatus::~AtomAttachmentStatus()` | 18 | Medium |
| `AtomAttachmentStatus::CleanUpRootAtom()` | 28 | Medium |
| `AtomAttachmentStatus::~AtomAttachmentStatus()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `AtomAttachmentStatus::SetAttachmentProcessedFor(CDAtom&)`

- **符号原名**：`__ZN20AtomAttachmentStatus25SetAttachmentProcessedForER6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：57 行

```asm
0000000000099e24	stp	x22, x21, [sp, #-0x30]!
0000000000099e28	stp	x20, x19, [sp, #0x10]
0000000000099e2c	stp	x29, x30, [sp, #0x20]
0000000000099e30	add	x29, sp, #0x20
0000000000099e34	mov	x21, x1
0000000000099e38	mov	x19, x0
0000000000099e3c	ldr	x8, [x0, #0x28]!
0000000000099e40	ldur	x10, [x0, #-0x8]
0000000000099e44	cmp	x10, x8
0000000000099e48	b.hs	0x99e58
0000000000099e4c	str	x21, [x10], #0x8
0000000000099e50	str	x10, [x19, #0x20]
0000000000099e54	b	0x99ef0
0000000000099e58	sub	x20, x0, #0x10
0000000000099e5c	ldr	x9, [x20]
0000000000099e60	sub	x10, x10, x9
0000000000099e64	asr	x22, x10, #3
0000000000099e68	add	x10, x22, #0x1
0000000000099e6c	lsr	x11, x10, #61
0000000000099e70	cbnz	x11, 0x99f00
0000000000099e74	mov	x11, #0x7ffffffffffffff8
0000000000099e78	sub	x8, x8, x9
0000000000099e7c	asr	x9, x8, #2
0000000000099e80	cmp	x9, x10
0000000000099e84	csel	x9, x9, x10, hi
0000000000099e88	cmp	x8, x11
0000000000099e8c	mov	x8, #0x1fffffffffffffff
0000000000099e90	csel	x1, x9, x8, lo
0000000000099e94	cbz	x1, 0x99ea0
0000000000099e98	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP6CDAtomEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000099e9c	b	0x99ea4
0000000000099ea0	mov	x0, #0x0
0000000000099ea4	add	x9, x0, x22, lsl #3
0000000000099ea8	add	x8, x0, x1, lsl #3
0000000000099eac	mov	x10, x9
0000000000099eb0	str	x21, [x10], #0x8
0000000000099eb4	ldp	x11, x0, [x19, #0x18]
0000000000099eb8	cmp	x0, x11
0000000000099ebc	b.eq	0x99ed4
0000000000099ec0	ldr	x12, [x0, #-0x8]!
0000000000099ec4	str	x12, [x9, #-0x8]!
0000000000099ec8	cmp	x0, x11
0000000000099ecc	b.ne	0x99ec0
0000000000099ed0	ldr	x0, [x20]
0000000000099ed4	stp	x9, x10, [x19, #0x18]
0000000000099ed8	str	x8, [x19, #0x28]
0000000000099edc	cbz	x0, 0x99ef0
0000000000099ee0	ldp	x29, x30, [sp, #0x20]
0000000000099ee4	ldp	x20, x19, [sp, #0x10]
0000000000099ee8	ldp	x22, x21, [sp], #0x30
0000000000099eec	b	0x5759a4 ; symbol stub for: __ZdlPv
0000000000099ef0	ldp	x29, x30, [sp, #0x20]
0000000000099ef4	ldp	x20, x19, [sp, #0x10]
0000000000099ef8	ldp	x22, x21, [sp], #0x30
0000000000099efc	ret
0000000000099f00	mov	x0, x20
0000000000099f04	bl	__ZNKSt3__16vectorIP6CDAtomNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
```

### `AtomAttachmentStatus::SetAttachmentSelectedFor(CDAtom&)`

- **符号原名**：`__ZN20AtomAttachmentStatus24SetAttachmentSelectedForER6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：56 行

```asm
0000000000194748	stp	x22, x21, [sp, #-0x30]!
000000000019474c	stp	x20, x19, [sp, #0x10]
0000000000194750	stp	x29, x30, [sp, #0x20]
0000000000194754	add	x29, sp, #0x20
0000000000194758	mov	x20, x1
000000000019475c	mov	x19, x0
0000000000194760	ldr	x8, [x0, #0x10]!
0000000000194764	ldur	x10, [x0, #-0x8]
0000000000194768	cmp	x10, x8
000000000019476c	b.hs	0x19477c
0000000000194770	str	x20, [x10], #0x8
0000000000194774	str	x10, [x19, #0x8]
0000000000194778	b	0x194810
000000000019477c	ldr	x9, [x19]
0000000000194780	sub	x10, x10, x9
0000000000194784	asr	x21, x10, #3
0000000000194788	add	x10, x21, #0x1
000000000019478c	lsr	x11, x10, #61
0000000000194790	cbnz	x11, 0x194820
0000000000194794	mov	x11, #0x7ffffffffffffff8
0000000000194798	sub	x8, x8, x9
000000000019479c	asr	x9, x8, #2
00000000001947a0	cmp	x9, x10
00000000001947a4	csel	x9, x9, x10, hi
00000000001947a8	cmp	x8, x11
00000000001947ac	mov	x8, #0x1fffffffffffffff
00000000001947b0	csel	x1, x9, x8, lo
00000000001947b4	cbz	x1, 0x1947c0
00000000001947b8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP6CDAtomEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000001947bc	b	0x1947c4
00000000001947c0	mov	x0, #0x0
00000000001947c4	add	x9, x0, x21, lsl #3
00000000001947c8	add	x8, x0, x1, lsl #3
00000000001947cc	mov	x10, x9
00000000001947d0	str	x20, [x10], #0x8
00000000001947d4	ldp	x11, x0, [x19]
00000000001947d8	cmp	x0, x11
00000000001947dc	b.eq	0x1947f4
00000000001947e0	ldr	x12, [x0, #-0x8]!
00000000001947e4	str	x12, [x9, #-0x8]!
00000000001947e8	cmp	x0, x11
00000000001947ec	b.ne	0x1947e0
00000000001947f0	ldr	x0, [x19]
00000000001947f4	stp	x9, x10, [x19]
00000000001947f8	str	x8, [x19, #0x10]
00000000001947fc	cbz	x0, 0x194810
0000000000194800	ldp	x29, x30, [sp, #0x20]
0000000000194804	ldp	x20, x19, [sp, #0x10]
0000000000194808	ldp	x22, x21, [sp], #0x30
000000000019480c	b	0x5759a4 ; symbol stub for: __ZdlPv
0000000000194810	ldp	x29, x30, [sp, #0x20]
0000000000194814	ldp	x20, x19, [sp, #0x10]
0000000000194818	ldp	x22, x21, [sp], #0x30
000000000019481c	ret
0000000000194820	mov	x0, x19
0000000000194824	bl	__ZNKSt3__16vectorIP6CDAtomNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
```

### `AtomAttachmentStatus::CleanUpRootAtom()`

- **符号原名**：`__ZN20AtomAttachmentStatus15CleanUpRootAtomEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
00000000001bb82c	stp	x20, x19, [sp, #-0x20]!
00000000001bb830	stp	x29, x30, [sp, #0x10]
00000000001bb834	add	x29, sp, #0x10
00000000001bb838	sub	sp, sp, #0x250
00000000001bb83c	ldr	x1, [x0, #0x30]
00000000001bb840	cbz	x1, 0x1bb878
00000000001bb844	mov	x19, x0
00000000001bb848	add	x0, sp, #0x10
00000000001bb84c	bl	__ZN16CdSpecificObjectC1EPK8CDObject
00000000001bb850	mov	w8, #0x100
00000000001bb854	strh	w8, [sp, #0x8]
00000000001bb858	mov	w8, #0x1
00000000001bb85c	strb	w8, [sp, #0xa]
00000000001bb860	add	x0, sp, #0x8
00000000001bb864	add	x1, sp, #0x10
00000000001bb868	bl	__ZNK20ObjectCleanupHandler15CleanUpSequenceERK11CdSelection
00000000001bb86c	str	xzr, [x19, #0x30]
00000000001bb870	add	x0, sp, #0x10
00000000001bb874	bl	__ZN11CdSelectionD2Ev
00000000001bb878	add	sp, sp, #0x250
00000000001bb87c	ldp	x29, x30, [sp, #0x10]
00000000001bb880	ldp	x20, x19, [sp], #0x20
00000000001bb884	ret
00000000001bb888	mov	x19, x0
00000000001bb88c	add	x0, sp, #0x10
00000000001bb890	bl	__ZN11CdSelectionD2Ev
00000000001bb894	mov	x0, x19
00000000001bb898	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `AtomAttachmentStatus::~AtomAttachmentStatus()`

- **符号原名**：`__ZN20AtomAttachmentStatusD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
00000000001bb7e4	stp	x20, x19, [sp, #-0x20]!
00000000001bb7e8	stp	x29, x30, [sp, #0x10]
00000000001bb7ec	add	x29, sp, #0x10
00000000001bb7f0	mov	x19, x0
00000000001bb7f4	bl	__ZN20AtomAttachmentStatus15CleanUpRootAtomEv
00000000001bb7f8	ldr	x0, [x19, #0x18]
00000000001bb7fc	cbz	x0, 0x1bb808
00000000001bb800	str	x0, [x19, #0x20]
00000000001bb804	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001bb808	ldr	x0, [x19]
00000000001bb80c	cbz	x0, 0x1bb818
00000000001bb810	str	x0, [x19, #0x8]
00000000001bb814	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001bb818	mov	x0, x19
00000000001bb81c	ldp	x29, x30, [sp, #0x10]
00000000001bb820	ldp	x20, x19, [sp], #0x20
00000000001bb824	ret
00000000001bb828	bl	___clang_call_terminate
```

