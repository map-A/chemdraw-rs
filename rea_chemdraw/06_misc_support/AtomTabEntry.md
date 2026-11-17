# 类反汇编规范：`AtomTabEntry`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：15

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `AtomTabEntry::AtomTabEntry()` | 32 | Medium |
| `AtomTabEntry::~AtomTabEntry()` | 22 | Medium |
| `AtomTabEntry::AtomTabEntry(AtomTabEntry const&)` | 67 | Complex |
| `AtomTabEntry::GetCCType() const` | 8 | Medium |
| `AtomTabEntry::AtomTabEntry() (.cold.1)` | 5 | Medium |
| `AtomTabEntry::AtomTabEntry() (.cold.1)` | 5 | Medium |
| `AtomTabEntry::AtomTabEntry() (.cold.1)` | 5 | Medium |
| `AtomTabEntry::AtomTabEntry() (.cold.1)` | 5 | Medium |
| `AtomTabEntry::AtomTabEntry() (.cold.1)` | 5 | Medium |
| `AtomTabEntry::AtomTabEntry() (.cold.1)` | 5 | Medium |
| `AtomTabEntry::AtomTabEntry() (.cold.1)` | 5 | Medium |
| `AtomTabEntry::AtomTabEntry() (.cold.1)` | 4 | Trivial/Inline |
| `AtomTabEntry::AtomTabEntry() (.cold.1)` | 5 | Medium |
| `AtomTabEntry::AtomTabEntry() (.cold.1)` | 5 | Medium |
| `AtomTabEntry::AtomTabEntry() (.cold.1)` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `AtomTabEntry::AtomTabEntry(AtomTabEntry const&)`

- **符号原名**：`__ZN12AtomTabEntryC2ERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：67 行

```asm
0000000000085c38	stp	x22, x21, [sp, #-0x30]!
0000000000085c3c	stp	x20, x19, [sp, #0x10]
0000000000085c40	stp	x29, x30, [sp, #0x20]
0000000000085c44	add	x29, sp, #0x20
0000000000085c48	mov	x21, x1
0000000000085c4c	mov	x19, x0
0000000000085c50	ldrsb	w8, [x1, #0x17]
0000000000085c54	tbnz	w8, #0x1f, 0x85c6c
0000000000085c58	ldr	q0, [x21]
0000000000085c5c	ldr	x8, [x21, #0x10]
0000000000085c60	str	x8, [x19, #0x10]
0000000000085c64	str	q0, [x19]
0000000000085c68	b	0x85c78
0000000000085c6c	ldp	x1, x2, [x21]
0000000000085c70	mov	x0, x19
0000000000085c74	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000085c78	ldrh	w8, [x21, #0x18]
0000000000085c7c	ldr	q0, [x21, #0x20]
0000000000085c80	str	q0, [x19, #0x20]
0000000000085c84	ldr	d0, [x21, #0x30]
0000000000085c88	mov	x20, x19
0000000000085c8c	str	xzr, [x20, #0x38]!
0000000000085c90	sturh	w8, [x20, #-0x20]
0000000000085c94	stur	d0, [x20, #-0x8]
0000000000085c98	stp	xzr, xzr, [x20, #0x8]
0000000000085c9c	ldp	x1, x2, [x21, #0x38]
0000000000085ca0	sub	x8, x2, x1
0000000000085ca4	asr	x3, x8, #2
0000000000085ca8	mov	x0, x20
0000000000085cac	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
0000000000085cb0	ldr	x8, [x21, #0x50]
0000000000085cb4	ldur	x9, [x21, #0x57]
0000000000085cb8	stur	x9, [x19, #0x57]
0000000000085cbc	str	x8, [x19, #0x50]
0000000000085cc0	add	x22, x19, #0x60
0000000000085cc4	add	x1, x21, #0x60
0000000000085cc8	mov	x0, x22
0000000000085ccc	bl	0x5746d8 ; symbol stub for: __ZN5ccSetC1ERKS_
0000000000085cd0	mov	x0, x19
0000000000085cd4	str	xzr, [x0, #0xb8]!
0000000000085cd8	stp	xzr, xzr, [x0, #0x8]
0000000000085cdc	ldp	x1, x2, [x21, #0xb8]
0000000000085ce0	sub	x8, x2, x1
0000000000085ce4	asr	x3, x8, #2
0000000000085ce8	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
0000000000085cec	mov	x0, x19
0000000000085cf0	ldp	x29, x30, [sp, #0x20]
0000000000085cf4	ldp	x20, x19, [sp, #0x10]
0000000000085cf8	ldp	x22, x21, [sp], #0x30
0000000000085cfc	ret
0000000000085d00	mov	x21, x0
0000000000085d04	mov	x0, x22
0000000000085d08	bl	0x5746f0 ; symbol stub for: __ZN5ccSetD1Ev
0000000000085d0c	b	0x85d14
0000000000085d10	mov	x21, x0
0000000000085d14	ldr	x0, [x20]
0000000000085d18	cbz	x0, 0x85d2c
0000000000085d1c	str	x0, [x19, #0x40]
0000000000085d20	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000085d24	b	0x85d2c
0000000000085d28	mov	x21, x0
0000000000085d2c	ldrsb	w8, [x19, #0x17]
0000000000085d30	tbz	w8, #0x1f, 0x85d3c
0000000000085d34	ldr	x0, [x19]
0000000000085d38	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000085d3c	mov	x0, x21
0000000000085d40	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `AtomTabEntry::AtomTabEntry()`

- **符号原名**：`__ZN12AtomTabEntryC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
000000000003102c	stp	x20, x19, [sp, #-0x20]!
0000000000031030	stp	x29, x30, [sp, #0x10]
0000000000031034	add	x29, sp, #0x10
0000000000031038	mov	x19, x0
000000000003103c	str	wzr, [x0, #0x58]
0000000000031040	strh	wzr, [x0, #0x5c]
0000000000031044	strb	wzr, [x0, #0x5e]
0000000000031048	add	x0, x0, #0x60
000000000003104c	stp	xzr, xzr, [x19, #0x8]
0000000000031050	str	xzr, [x19]
0000000000031054	strh	wzr, [x19, #0x18]
0000000000031058	movi.2d	v0, #0000000000000000
000000000003105c	stp	q0, q0, [x19, #0x20]
0000000000031060	str	q0, [x19, #0x40]
0000000000031064	stur	xzr, [x19, #0x4e]
0000000000031068	mov	w1, #-0x1
000000000003106c	bl	0x5746e4 ; symbol stub for: __ZN5ccSetC1Ei
0000000000031070	stp	xzr, xzr, [x19, #0xb8]
0000000000031074	str	xzr, [x19, #0xc8]
0000000000031078	mov	x0, x19
000000000003107c	ldp	x29, x30, [sp, #0x10]
0000000000031080	ldp	x20, x19, [sp], #0x20
0000000000031084	ret
0000000000031088	mov	x20, x0
000000000003108c	ldr	x0, [x19, #0x38]
0000000000031090	cbz	x0, 0x3109c
0000000000031094	str	x0, [x19, #0x40]
0000000000031098	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003109c	mov	x0, x19
00000000000310a0	bl	__ZN12AtomTabEntryC2Ev.cold.1
00000000000310a4	mov	x0, x20
00000000000310a8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `AtomTabEntry::~AtomTabEntry()`

- **符号原名**：`__ZN12AtomTabEntryD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
000000000004c158	stp	x20, x19, [sp, #-0x20]!
000000000004c15c	stp	x29, x30, [sp, #0x10]
000000000004c160	add	x29, sp, #0x10
000000000004c164	mov	x19, x0
000000000004c168	ldr	x0, [x0, #0xb8]
000000000004c16c	cbz	x0, 0x4c178
000000000004c170	str	x0, [x19, #0xc0]
000000000004c174	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000004c178	add	x0, x19, #0x60
000000000004c17c	bl	0x5746f0 ; symbol stub for: __ZN5ccSetD1Ev
000000000004c180	ldr	x0, [x19, #0x38]
000000000004c184	cbz	x0, 0x4c190
000000000004c188	str	x0, [x19, #0x40]
000000000004c18c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000004c190	ldrsb	w8, [x19, #0x17]
000000000004c194	tbz	w8, #0x1f, 0x4c1a0
000000000004c198	ldr	x0, [x19]
000000000004c19c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000004c1a0	mov	x0, x19
000000000004c1a4	ldp	x29, x30, [sp, #0x10]
000000000004c1a8	ldp	x20, x19, [sp], #0x20
000000000004c1ac	ret
```

### `AtomTabEntry::GetCCType() const`

- **符号原名**：`__ZNK12AtomTabEntry9GetCCTypeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000000e8a08	ldrsh	w8, [x0, #0x18]
00000000000e8a0c	sub	w9, w8, #0xc8
00000000000e8a10	cmp	w9, #0x2
00000000000e8a14	ccmp	w8, #0x0, #0x4, hs
00000000000e8a18	b.ne	0xe8a20
00000000000e8a1c	b	__Z18Label2AtomicNumberRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000000e8a20	mov	x0, x8
00000000000e8a24	ret
```

### `AtomTabEntry::AtomTabEntry() (.cold.1)`

- **符号原名**：`__ZN12AtomTabEntryC2Ev.cold.1`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000571fbc	ldrsb	w8, [x0, #0x17]
0000000000571fc0	tbnz	w8, #0x1f, 0x571fc8
0000000000571fc4	ret
0000000000571fc8	ldr	x0, [x0]
0000000000571fcc	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `AtomTabEntry::AtomTabEntry() (.cold.1)`

- **符号原名**：`__ZN12AtomTabEntryC2Ev.cold.1`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000571fd0	ldrsb	w8, [x0, #0x17]
0000000000571fd4	tbnz	w8, #0x1f, 0x571fdc
0000000000571fd8	ret
0000000000571fdc	ldr	x0, [x0]
0000000000571fe0	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `AtomTabEntry::AtomTabEntry() (.cold.1)`

- **符号原名**：`__ZN12AtomTabEntryC2Ev.cold.1`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000057200c	ldrsb	w8, [x0, #0x17]
0000000000572010	tbnz	w8, #0x1f, 0x572018
0000000000572014	ret
0000000000572018	ldr	x0, [x0]
000000000057201c	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `AtomTabEntry::AtomTabEntry() (.cold.1)`

- **符号原名**：`__ZN12AtomTabEntryC2Ev.cold.1`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000572040	ldrsb	w8, [x0, #0x17]
0000000000572044	tbnz	w8, #0x1f, 0x57204c
0000000000572048	ret
000000000057204c	ldr	x0, [x0]
0000000000572050	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `AtomTabEntry::AtomTabEntry() (.cold.1)`

- **符号原名**：`__ZN12AtomTabEntryC2Ev.cold.1`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000572054	ldrsb	w8, [x0, #0x17]
0000000000572058	tbnz	w8, #0x1f, 0x572060
000000000057205c	ret
0000000000572060	ldr	x0, [x0]
0000000000572064	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `AtomTabEntry::AtomTabEntry() (.cold.1)`

- **符号原名**：`__ZN12AtomTabEntryC2Ev.cold.1`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000572130	ldrsb	w8, [x0, #0x17]
0000000000572134	tbnz	w8, #0x1f, 0x57213c
0000000000572138	ret
000000000057213c	ldr	x0, [x0]
0000000000572140	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `AtomTabEntry::AtomTabEntry() (.cold.1)`

- **符号原名**：`__ZN12AtomTabEntryC2Ev.cold.1`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000572274	ldrsb	w8, [x0, #0x17]
0000000000572278	tbnz	w8, #0x1f, 0x572280
000000000057227c	ret
0000000000572280	ldr	x0, [x0]
0000000000572284	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `AtomTabEntry::AtomTabEntry() (.cold.1)`

- **符号原名**：`__ZN12AtomTabEntryC2Ev.cold.1`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000572700	ldrsb	w8, [x0, #0x17]
0000000000572704	tbnz	w8, #0x1f, 0x57270c
0000000000572708	ret
000000000057270c	ldr	x0, [x0]
0000000000572710	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `AtomTabEntry::AtomTabEntry() (.cold.1)`

- **符号原名**：`__ZN12AtomTabEntryC2Ev.cold.1`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000572714	ldrsb	w8, [x0, #0x17]
0000000000572718	tbnz	w8, #0x1f, 0x572720
000000000057271c	ret
0000000000572720	ldr	x0, [x0]
0000000000572724	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `AtomTabEntry::AtomTabEntry() (.cold.1)`

- **符号原名**：`__ZN12AtomTabEntryC2Ev.cold.1`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000572740	ldrsb	w8, [x0, #0x17]
0000000000572744	tbnz	w8, #0x1f, 0x57274c
0000000000572748	ret
000000000057274c	ldr	x0, [x0]
0000000000572750	b	0x5759a4 ; symbol stub for: __ZdlPv
```

