# 类反汇编规范：`csTimeout_Base`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase/CoreChemistry`
- **方法总数**：12

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `csTimeout_Base::TimeSinceLastCallback() const` | 10 | Medium |
| `csTimeout_Base::TimeSinceLastCallback() const` | 10 | Medium |
| `csTimeout_Base::FractionConsumed() const` | 22 | Medium |
| `csTimeout_Base::Throw(csTimeout_Base&)` | 42 | Complex |
| `csTimeout_Base::Construct(int, bool, int, bool (*)(csTimeout_Base&), void*)` | 37 | Complex |
| `csTimeout_Base::operator=(csTimeout_Base const&)` | 9 | Medium |
| `csTimeout_Base::Reset(bool)` | 40 | Complex |
| `csTimeout_Base::HasExceeded(int) const` | 13 | Medium |
| `csTimeout_Base::KeepGoing(bool)` | 69 | Complex |
| `csTimeout_Base::ReturnOrThrow() const` | 50 | Complex |
| `csTimeout_Base::~csTimeout_Base()` | 1 | Trivial/Inline |
| `csTimeout_Base::~csTimeout_Base()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `csTimeout_Base::KeepGoing(bool)`

- **符号原名**：`__ZN14csTimeout_Base9KeepGoingEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：69 行

```asm
000000000048d180	stp	x20, x19, [sp, #-0x20]!
000000000048d184	stp	x29, x30, [sp, #0x10]
000000000048d188	add	x29, sp, #0x10
000000000048d18c	mov	x20, x1
000000000048d190	mov	x19, x0
000000000048d194	bl	__ZN18ThreadLocalTimeout21ThrowIfTimerIsExpiredEv
000000000048d198	ldr	x8, [x19, #0x20]
000000000048d19c	cbz	x8, 0x48d210
000000000048d1a0	tbnz	w20, #0x0, 0x48d1bc
000000000048d1a4	ldr	x8, [x19]
000000000048d1a8	ldr	x8, [x8, #0x28]
000000000048d1ac	mov	x0, x19
000000000048d1b0	blr	x8
000000000048d1b4	cbz	w0, 0x48d250
000000000048d1b8	ldr	x8, [x19, #0x20]
000000000048d1bc	ldr	w9, [x19, #0x30]
000000000048d1c0	add	w9, w9, #0x1
000000000048d1c4	str	w9, [x19, #0x30]
000000000048d1c8	mov	x0, x19
000000000048d1cc	blr	x8
000000000048d1d0	mov	x20, x0
000000000048d1d4	ldr	x8, [x19]
000000000048d1d8	ldr	x8, [x8, #0x10]
000000000048d1dc	mov	x0, x19
000000000048d1e0	mov	w1, #0x0
000000000048d1e4	blr	x8
000000000048d1e8	mov	w0, #0x0
000000000048d1ec	tbz	w20, #0x0, 0x48d254
000000000048d1f0	ldr	w1, [x19, #0x10]
000000000048d1f4	cbz	w1, 0x48d250
000000000048d1f8	ldr	x8, [x19]
000000000048d1fc	ldr	x8, [x8, #0x20]
000000000048d200	mov	x0, x19
000000000048d204	blr	x8
000000000048d208	eor	w0, w0, #0x1
000000000048d20c	b	0x48d254
000000000048d210	ldrb	w8, [x19, #0x8]
000000000048d214	cbz	w8, 0x48d250
000000000048d218	ldr	w1, [x19, #0x10]
000000000048d21c	cbz	w1, 0x48d250
000000000048d220	ldr	x8, [x19]
000000000048d224	ldr	x8, [x8, #0x20]
000000000048d228	mov	x0, x19
000000000048d22c	blr	x8
000000000048d230	mov	x8, x0
000000000048d234	mov	w0, #0x1
000000000048d238	cbz	w8, 0x48d254
000000000048d23c	str	w0, [x19, #0x30]
000000000048d240	mov	x0, x19
000000000048d244	ldp	x29, x30, [sp, #0x10]
000000000048d248	ldp	x20, x19, [sp], #0x20
000000000048d24c	b	__ZNK14csTimeout_Base13ReturnOrThrowEv
000000000048d250	mov	w0, #0x1
000000000048d254	ldp	x29, x30, [sp, #0x10]
000000000048d258	ldp	x20, x19, [sp], #0x20
000000000048d25c	ret
000000000048d260	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
000000000048d264	ldr	x8, [x19]
000000000048d268	ldr	x8, [x8, #0x10]
000000000048d26c	mov	x0, x19
000000000048d270	mov	w1, #0x0
000000000048d274	blr	x8
000000000048d278	bl	0x889328 ; symbol stub for: ___cxa_rethrow
000000000048d27c	brk	#0x1
000000000048d280	mov	x19, x0
000000000048d284	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
000000000048d288	mov	x0, x19
000000000048d28c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
000000000048d290	bl	___clang_call_terminate
```

### `csTimeout_Base::ReturnOrThrow() const`

- **符号原名**：`__ZNK14csTimeout_Base13ReturnOrThrowEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：50 行

```asm
000000000048d294	sub	sp, sp, #0x50
000000000048d298	stp	x22, x21, [sp, #0x20]
000000000048d29c	stp	x20, x19, [sp, #0x30]
000000000048d2a0	stp	x29, x30, [sp, #0x40]
000000000048d2a4	add	x29, sp, #0x40
000000000048d2a8	ldrb	w8, [x0, #0x9]
000000000048d2ac	cbnz	w8, 0x48d2c8
000000000048d2b0	mov	w0, #0x0
000000000048d2b4	ldp	x29, x30, [sp, #0x40]
000000000048d2b8	ldp	x20, x19, [sp, #0x30]
000000000048d2bc	ldp	x22, x21, [sp, #0x20]
000000000048d2c0	add	sp, sp, #0x50
000000000048d2c4	ret
000000000048d2c8	mov	w0, #0x10
000000000048d2cc	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000048d2d0	mov	x19, x0
000000000048d2d4	adrp	x1, 1168 ; 0x91d000
000000000048d2d8	add	x1, x1, #0xf98 ; literal pool for: "timeout"
000000000048d2dc	add	x0, sp, #0x8
000000000048d2e0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000048d2e4	mov	w21, #0x1
000000000048d2e8	add	x1, sp, #0x8
000000000048d2ec	mov	x0, x19
000000000048d2f0	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000048d2f4	adrp	x8, 1331 ; 0x9c0000
000000000048d2f8	add	x8, x8, #0x120
000000000048d2fc	add	x8, x8, #0x10
000000000048d300	str	x8, [x19]
000000000048d304	mov	w21, #0x0
000000000048d308	adrp	x1, 1331 ; 0x9c0000
000000000048d30c	add	x1, x1, #0xc8
000000000048d310	adrp	x2, -906 ; 0x103000
000000000048d314	add	x2, x2, #0xf40
000000000048d318	mov	x0, x19
000000000048d31c	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000048d320	brk	#0x1
000000000048d324	mov	x20, x0
000000000048d328	ldrsb	w8, [sp, #0x1f]
000000000048d32c	tbz	w8, #0x1f, 0x48d340
000000000048d330	ldr	x0, [sp, #0x8]
000000000048d334	bl	0x889280 ; symbol stub for: __ZdlPv
000000000048d338	tbnz	w21, #0x0, 0x48d34c
000000000048d33c	b	0x48d354
000000000048d340	cbnz	w21, 0x48d34c
000000000048d344	b	0x48d354
000000000048d348	mov	x20, x0
000000000048d34c	mov	x0, x19
000000000048d350	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000048d354	mov	x0, x20
000000000048d358	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csTimeout_Base::Throw(csTimeout_Base&)`

- **符号原名**：`__ZN14csTimeout_Base5ThrowERS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
00000000002764a4	sub	sp, sp, #0x50
00000000002764a8	stp	x22, x21, [sp, #0x20]
00000000002764ac	stp	x20, x19, [sp, #0x30]
00000000002764b0	stp	x29, x30, [sp, #0x40]
00000000002764b4	add	x29, sp, #0x40
00000000002764b8	mov	w0, #0x10
00000000002764bc	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000002764c0	mov	x19, x0
00000000002764c4	adrp	x1, 1703 ; 0x91d000
00000000002764c8	add	x1, x1, #0xf98 ; literal pool for: "timeout"
00000000002764cc	add	x0, sp, #0x8
00000000002764d0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002764d4	mov	w21, #0x1
00000000002764d8	add	x1, sp, #0x8
00000000002764dc	mov	x0, x19
00000000002764e0	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002764e4	adrp	x8, 1866 ; 0x9c0000
00000000002764e8	add	x8, x8, #0x120
00000000002764ec	add	x8, x8, #0x10
00000000002764f0	str	x8, [x19]
00000000002764f4	mov	w21, #0x0
00000000002764f8	adrp	x1, 1866 ; 0x9c0000
00000000002764fc	add	x1, x1, #0xc8
0000000000276500	adrp	x2, -371 ; 0x103000
0000000000276504	add	x2, x2, #0xf40
0000000000276508	mov	x0, x19
000000000027650c	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000276510	brk	#0x1
0000000000276514	mov	x20, x0
0000000000276518	ldrsb	w8, [sp, #0x1f]
000000000027651c	tbz	w8, #0x1f, 0x276530
0000000000276520	ldr	x0, [sp, #0x8]
0000000000276524	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000276528	tbnz	w21, #0x0, 0x27653c
000000000027652c	b	0x276544
0000000000276530	cbnz	w21, 0x27653c
0000000000276534	b	0x276544
0000000000276538	mov	x20, x0
000000000027653c	mov	x0, x19
0000000000276540	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
0000000000276544	mov	x0, x20
0000000000276548	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csTimeout_Base::Reset(bool)`

- **符号原名**：`__ZN14csTimeout_Base5ResetEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：40 行

```asm
000000000048cf88	stp	x22, x21, [sp, #-0x30]!
000000000048cf8c	stp	x20, x19, [sp, #0x10]
000000000048cf90	stp	x29, x30, [sp, #0x20]
000000000048cf94	add	x29, sp, #0x20
000000000048cf98	mov	x21, x1
000000000048cf9c	mov	x19, x0
000000000048cfa0	ldr	x8, [x0]
000000000048cfa4	ldr	x8, [x8, #0x30]
000000000048cfa8	blr	x8
000000000048cfac	mov	x20, x0
000000000048cfb0	ldr	x8, [x0]
000000000048cfb4	ldr	x8, [x8, #0x10]
000000000048cfb8	blr	x8
000000000048cfbc	cbz	w21, 0x48cfe8
000000000048cfc0	cbz	w0, 0x48cfc8
000000000048cfc4	bl	__Z16csGetRealTime_msv
000000000048cfc8	str	w0, [x20, #0x8]
000000000048cfcc	str	wzr, [x19, #0x30]
000000000048cfd0	ldr	x8, [x19]
000000000048cfd4	ldr	x8, [x8, #0x30]
000000000048cfd8	mov	x0, x19
000000000048cfdc	blr	x8
000000000048cfe0	ldr	w0, [x0, #0x8]
000000000048cfe4	b	0x48cff0
000000000048cfe8	cbz	w0, 0x48cff4
000000000048cfec	bl	__Z16csGetRealTime_msv
000000000048cff0	str	w0, [x19, #0x14]
000000000048cff4	str	wzr, [x19, #0x18]
000000000048cff8	ldr	w8, [x19, #0x10]
000000000048cffc	cbz	w8, 0x48d008
000000000048d000	mov	w8, #0x1
000000000048d004	b	0x48d014
000000000048d008	ldr	x8, [x19, #0x20]
000000000048d00c	cmp	x8, #0x0
000000000048d010	cset	w8, ne
000000000048d014	strb	w8, [x19, #0x8]
000000000048d018	ldp	x29, x30, [sp, #0x20]
000000000048d01c	ldp	x20, x19, [sp, #0x10]
000000000048d020	ldp	x22, x21, [sp], #0x30
000000000048d024	ret
```

### `csTimeout_Base::Construct(int, bool, int, bool (*)(csTimeout_Base&), void*)`

- **符号原名**：`__ZN14csTimeout_Base9ConstructEibiPFbRS_EPv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：37 行

```asm
000000000048cd84	stp	x26, x25, [sp, #-0x50]!
000000000048cd88	stp	x24, x23, [sp, #0x10]
000000000048cd8c	stp	x22, x21, [sp, #0x20]
000000000048cd90	stp	x20, x19, [sp, #0x30]
000000000048cd94	stp	x29, x30, [sp, #0x40]
000000000048cd98	add	x29, sp, #0x40
000000000048cd9c	mov	x22, x5
000000000048cda0	mov	x21, x4
000000000048cda4	mov	x23, x3
000000000048cda8	mov	x24, x2
000000000048cdac	mov	x20, x1
000000000048cdb0	mov	x19, x0
000000000048cdb4	ldr	x8, [x0]
000000000048cdb8	ldr	x8, [x8, #0x10]
000000000048cdbc	mov	w25, #0x1
000000000048cdc0	mov	w1, #0x1
000000000048cdc4	blr	x8
000000000048cdc8	cmp	x21, #0x0
000000000048cdcc	strb	w24, [x19, #0x9]
000000000048cdd0	csel	w8, wzr, w23, eq
000000000048cdd4	stp	x21, x22, [x19, #0x20]
000000000048cdd8	stp	w8, w20, [x19, #0xc]
000000000048cddc	cbz	w20, 0x48cdf4
000000000048cde0	strb	w25, [x19, #0x8]
000000000048cde4	cmp	w8, w20
000000000048cde8	b.le	0x48ce00
000000000048cdec	str	w20, [x19, #0xc]
000000000048cdf0	b	0x48ce00
000000000048cdf4	cmp	x21, #0x0
000000000048cdf8	cset	w8, ne
000000000048cdfc	strb	w8, [x19, #0x8]
000000000048ce00	ldp	x29, x30, [sp, #0x40]
000000000048ce04	ldp	x20, x19, [sp, #0x30]
000000000048ce08	ldp	x22, x21, [sp, #0x20]
000000000048ce0c	ldp	x24, x23, [sp, #0x10]
000000000048ce10	ldp	x26, x25, [sp], #0x50
000000000048ce14	ret
```

### `csTimeout_Base::FractionConsumed() const`

- **符号原名**：`__ZNK14csTimeout_Base16FractionConsumedEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
0000000000151548	stp	x20, x19, [sp, #-0x20]!
000000000015154c	stp	x29, x30, [sp, #0x10]
0000000000151550	add	x29, sp, #0x10
0000000000151554	ldr	w8, [x0, #0x10]
0000000000151558	cbz	w8, 0x151590
000000000015155c	mov	x19, x0
0000000000151560	ldr	x8, [x0]
0000000000151564	ldr	x8, [x8, #0x38]
0000000000151568	blr	x8
000000000015156c	mov	x20, x0
0000000000151570	bl	__Z16csGetRealTime_msv
0000000000151574	ldr	w8, [x20, #0x8]
0000000000151578	sub	w8, w0, w8
000000000015157c	scvtf	d0, w8
0000000000151580	ldr	w8, [x19, #0x10]
0000000000151584	scvtf	d1, w8
0000000000151588	fdiv	d0, d0, d1
000000000015158c	b	0x151594
0000000000151590	movi	d0, #0000000000000000
0000000000151594	ldp	x29, x30, [sp, #0x10]
0000000000151598	ldp	x20, x19, [sp], #0x20
000000000015159c	ret
```

### `csTimeout_Base::HasExceeded(int) const`

- **符号原名**：`__ZNK14csTimeout_Base11HasExceededEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
000000000048d0b0	stp	x20, x19, [sp, #-0x20]!
000000000048d0b4	stp	x29, x30, [sp, #0x10]
000000000048d0b8	add	x29, sp, #0x10
000000000048d0bc	mov	x19, x1
000000000048d0c0	mov	x20, x0
000000000048d0c4	bl	__Z16csGetRealTime_msv
000000000048d0c8	ldr	w8, [x20, #0x14]
000000000048d0cc	sub	w8, w0, w8
000000000048d0d0	cmp	w8, w19
000000000048d0d4	cset	w0, gt
000000000048d0d8	ldp	x29, x30, [sp, #0x10]
000000000048d0dc	ldp	x20, x19, [sp], #0x20
000000000048d0e0	ret
```

### `csTimeout_Base::TimeSinceLastCallback() const`

- **符号原名**：`__ZNK14csTimeout_Base21TimeSinceLastCallbackEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
00000000001b9f1c	stp	x20, x19, [sp, #-0x20]!
00000000001b9f20	stp	x29, x30, [sp, #0x10]
00000000001b9f24	add	x29, sp, #0x10
00000000001b9f28	mov	x19, x0
00000000001b9f2c	bl	0x5732c8 ; symbol stub for: __Z16csGetRealTime_msv
00000000001b9f30	ldr	w8, [x19, #0x14]
00000000001b9f34	sub	w0, w0, w8
00000000001b9f38	ldp	x29, x30, [sp, #0x10]
00000000001b9f3c	ldp	x20, x19, [sp], #0x20
00000000001b9f40	ret
```

### `csTimeout_Base::TimeSinceLastCallback() const`

- **符号原名**：`__ZNK14csTimeout_Base21TimeSinceLastCallbackEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
000000000002d230	stp	x20, x19, [sp, #-0x20]!
000000000002d234	stp	x29, x30, [sp, #0x10]
000000000002d238	add	x29, sp, #0x10
000000000002d23c	mov	x19, x0
000000000002d240	bl	__Z16csGetRealTime_msv
000000000002d244	ldr	w8, [x19, #0x14]
000000000002d248	sub	w0, w0, w8
000000000002d24c	ldp	x29, x30, [sp, #0x10]
000000000002d250	ldp	x20, x19, [sp], #0x20
000000000002d254	ret
```

### `csTimeout_Base::operator=(csTimeout_Base const&)`

- **符号原名**：`__ZN14csTimeout_BaseaSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
000000000048ce18	ldrh	w8, [x1, #0x8]
000000000048ce1c	strh	w8, [x0, #0x8]
000000000048ce20	ldp	x8, x9, [x1, #0x20]
000000000048ce24	stp	x8, x9, [x0, #0x20]
000000000048ce28	ldr	w8, [x1, #0x30]
000000000048ce2c	str	w8, [x0, #0x30]
000000000048ce30	ldur	q0, [x1, #0xc]
000000000048ce34	stur	q0, [x0, #0xc]
000000000048ce38	ret
```

