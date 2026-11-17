# 类反汇编规范：`SNConfig`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNConfig::SNConfig()` | 53 | Complex |
| `SNConfig::SNConfig()` | 1 | Trivial/Inline |
| `SNConfig::SNConfig(SNConfig const&)` | 60 | Complex |
| `SNConfig::SNConfig(SNConfig const&)` | 1 | Trivial/Inline |
| `SNConfig::~SNConfig()` | 16 | Medium |
| `SNConfig::~SNConfig()` | 16 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNConfig::SNConfig(SNConfig const&)`

- **符号原名**：`__ZN8SNConfigC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：60 行

```asm
00000000002baee8	sub	sp, sp, #0x50
00000000002baeec	stp	d9, d8, [sp, #0x20]
00000000002baef0	stp	x20, x19, [sp, #0x30]
00000000002baef4	stp	x29, x30, [sp, #0x40]
00000000002baef8	add	x29, sp, #0x40
00000000002baefc	mov	x20, x1
00000000002baf00	mov	x19, x0
00000000002baf04	ldr	x8, [x1]
00000000002baf08	ldr	x9, [x8, #0x10]
00000000002baf0c	add	x8, sp, #0x8
00000000002baf10	mov	x0, x1
00000000002baf14	blr	x9
00000000002baf18	ldr	x8, [x20]
00000000002baf1c	ldr	x8, [x8, #0x18]
00000000002baf20	mov	x0, x20
00000000002baf24	blr	x8
00000000002baf28	fmov	d8, d0
00000000002baf2c	adrp	x8, 1801 ; 0x9c3000
00000000002baf30	add	x8, x8, #0xbc0
00000000002baf34	add	x8, x8, #0x10
00000000002baf38	mov	x0, x19
00000000002baf3c	str	x8, [x0], #0x8
00000000002baf40	ldrsb	w8, [sp, #0x1f]
00000000002baf44	tbnz	w8, #0x1f, 0x2baf60
00000000002baf48	ldur	q0, [sp, #0x8]
00000000002baf4c	str	q0, [x0]
00000000002baf50	ldr	x8, [sp, #0x18]
00000000002baf54	str	x8, [x0, #0x10]
00000000002baf58	str	d8, [x19, #0x20]
00000000002baf5c	b	0x2baf7c
00000000002baf60	ldp	x1, x2, [sp, #0x8]
00000000002baf64	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002baf68	ldrsb	w8, [sp, #0x1f]
00000000002baf6c	str	d8, [x19, #0x20]
00000000002baf70	tbz	w8, #0x1f, 0x2baf7c
00000000002baf74	ldr	x0, [sp, #0x8]
00000000002baf78	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002baf7c	adrp	x8, 1801 ; 0x9c3000
00000000002baf80	add	x8, x8, #0xb68
00000000002baf84	add	x8, x8, #0x10
00000000002baf88	str	x8, [x19]
00000000002baf8c	ldr	d0, [x20, #0x28]
00000000002baf90	str	d0, [x19, #0x28]
00000000002baf94	ldr	q0, [x20, #0x30]
00000000002baf98	str	q0, [x19, #0x30]
00000000002baf9c	ldrb	w8, [x20, #0x40]
00000000002bafa0	strb	w8, [x19, #0x40]
00000000002bafa4	mov	x0, x19
00000000002bafa8	ldp	x29, x30, [sp, #0x40]
00000000002bafac	ldp	x20, x19, [sp, #0x30]
00000000002bafb0	ldp	d9, d8, [sp, #0x20]
00000000002bafb4	add	sp, sp, #0x50
00000000002bafb8	ret
00000000002bafbc	mov	x19, x0
00000000002bafc0	ldrsb	w8, [sp, #0x1f]
00000000002bafc4	tbz	w8, #0x1f, 0x2bafd0
00000000002bafc8	ldr	x0, [sp, #0x8]
00000000002bafcc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bafd0	mov	x0, x19
00000000002bafd4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNConfig::SNConfig()`

- **符号原名**：`__ZN8SNConfigC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：53 行

```asm
00000000002bae10	sub	sp, sp, #0x40
00000000002bae14	stp	x20, x19, [sp, #0x20]
00000000002bae18	stp	x29, x30, [sp, #0x30]
00000000002bae1c	add	x29, sp, #0x30
00000000002bae20	mov	x19, x0
00000000002bae24	adrp	x1, 1638 ; 0x920000
00000000002bae28	add	x1, x1, #0x8f0 ; literal pool for: "StructToName"
00000000002bae2c	add	x0, sp, #0x8
00000000002bae30	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002bae34	adrp	x8, 1801 ; 0x9c3000
00000000002bae38	add	x8, x8, #0xbc0
00000000002bae3c	add	x8, x8, #0x10
00000000002bae40	mov	x0, x19
00000000002bae44	str	x8, [x0], #0x8
00000000002bae48	ldrsb	w8, [sp, #0x1f]
00000000002bae4c	tbnz	w8, #0x1f, 0x2bae6c
00000000002bae50	ldur	q0, [sp, #0x8]
00000000002bae54	str	q0, [x0]
00000000002bae58	ldr	x8, [sp, #0x18]
00000000002bae5c	str	x8, [x0, #0x10]
00000000002bae60	mov	x8, #0x403a000000000000
00000000002bae64	str	x8, [x19, #0x20]
00000000002bae68	b	0x2bae8c
00000000002bae6c	ldp	x1, x2, [sp, #0x8]
00000000002bae70	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002bae74	ldrsb	w8, [sp, #0x1f]
00000000002bae78	mov	x9, #0x403a000000000000
00000000002bae7c	str	x9, [x19, #0x20]
00000000002bae80	tbz	w8, #0x1f, 0x2bae8c
00000000002bae84	ldr	x0, [sp, #0x8]
00000000002bae88	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bae8c	adrp	x8, 1801 ; 0x9c3000
00000000002bae90	add	x8, x8, #0xb68
00000000002bae94	add	x8, x8, #0x10
00000000002bae98	str	x8, [x19]
00000000002bae9c	strh	wzr, [x19, #0x28]
00000000002baea0	mov	w8, #0x1010101
00000000002baea4	stur	w8, [x19, #0x2a]
00000000002baea8	stur	xzr, [x19, #0x36]
00000000002baeac	stur	xzr, [x19, #0x2e]
00000000002baeb0	stur	wzr, [x19, #0x3d]
00000000002baeb4	mov	x0, x19
00000000002baeb8	ldp	x29, x30, [sp, #0x30]
00000000002baebc	ldp	x20, x19, [sp, #0x20]
00000000002baec0	add	sp, sp, #0x40
00000000002baec4	ret
00000000002baec8	mov	x19, x0
00000000002baecc	ldrsb	w8, [sp, #0x1f]
00000000002baed0	tbz	w8, #0x1f, 0x2baedc
00000000002baed4	ldr	x0, [sp, #0x8]
00000000002baed8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002baedc	mov	x0, x19
00000000002baee0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNConfig::~SNConfig()`

- **符号原名**：`__ZN8SNConfigD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000002bafdc	stp	x20, x19, [sp, #-0x20]!
00000000002bafe0	stp	x29, x30, [sp, #0x10]
00000000002bafe4	add	x29, sp, #0x10
00000000002bafe8	mov	x19, x0
00000000002bafec	adrp	x8, 1801 ; 0x9c3000
00000000002baff0	add	x8, x8, #0xbc0
00000000002baff4	add	x8, x8, #0x10
00000000002baff8	str	x8, [x0]
00000000002baffc	ldrsb	w8, [x0, #0x1f]
00000000002bb000	tbz	w8, #0x1f, 0x2bb00c
00000000002bb004	ldr	x0, [x19, #0x8]
00000000002bb008	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bb00c	mov	x0, x19
00000000002bb010	ldp	x29, x30, [sp, #0x10]
00000000002bb014	ldp	x20, x19, [sp], #0x20
00000000002bb018	ret
```

### `SNConfig::~SNConfig()`

- **符号原名**：`__ZN8SNConfigD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000002bb01c	stp	x20, x19, [sp, #-0x20]!
00000000002bb020	stp	x29, x30, [sp, #0x10]
00000000002bb024	add	x29, sp, #0x10
00000000002bb028	mov	x19, x0
00000000002bb02c	adrp	x8, 1800 ; 0x9c3000
00000000002bb030	add	x8, x8, #0xbc0
00000000002bb034	add	x8, x8, #0x10
00000000002bb038	str	x8, [x0]
00000000002bb03c	ldrsb	w8, [x0, #0x1f]
00000000002bb040	tbz	w8, #0x1f, 0x2bb04c
00000000002bb044	ldr	x0, [x19, #0x8]
00000000002bb048	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bb04c	mov	x0, x19
00000000002bb050	ldp	x29, x30, [sp, #0x10]
00000000002bb054	ldp	x20, x19, [sp], #0x20
00000000002bb058	b	0x889280 ; symbol stub for: __ZdlPv
```

