# 类反汇编规范：`ccOstreamFork`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccOstreamFork::ccOstreamFork()` | 70 | Complex |
| `ccOstreamFork::ccOstreamFork()` | 62 | Complex |
| `ccOstreamFork::~ccOstreamFork()` | 25 | Medium |
| `ccOstreamFork::~ccOstreamFork()` | 13 | Medium |
| `ccOstreamFork::~ccOstreamFork()` | 13 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccOstreamFork::ccOstreamFork()`

- **符号原名**：`__ZN13ccOstreamForkC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：70 行

```asm
00000000006d4114	stp	x26, x25, [sp, #-0x50]!
00000000006d4118	stp	x24, x23, [sp, #0x10]
00000000006d411c	stp	x22, x21, [sp, #0x20]
00000000006d4120	stp	x20, x19, [sp, #0x30]
00000000006d4124	stp	x29, x30, [sp, #0x40]
00000000006d4128	add	x29, sp, #0x40
00000000006d412c	mov	x22, x1
00000000006d4130	mov	x19, x0
00000000006d4134	ldr	x8, [x1]
00000000006d4138	str	x8, [x0]
00000000006d413c	ldr	x9, [x1, #0x18]
00000000006d4140	ldur	x8, [x8, #-0x18]
00000000006d4144	str	x9, [x0, x8]
00000000006d4148	adrp	x25, 770 ; 0x9d6000
00000000006d414c	add	x25, x25, #0x200
00000000006d4150	mov	x21, x0
00000000006d4154	str	x25, [x21, #0x8]!
00000000006d4158	add	x23, x0, #0x20
00000000006d415c	mov	x20, x1
00000000006d4160	ldr	x8, [x20, #0x8]!
00000000006d4164	str	x8, [x0]
00000000006d4168	ldr	x9, [x20, #0x8]
00000000006d416c	ldur	x8, [x8, #-0x18]
00000000006d4170	str	x9, [x0, x8]
00000000006d4174	ldr	x8, [x0]
00000000006d4178	ldur	x8, [x8, #-0x18]
00000000006d417c	add	x24, x0, x8
00000000006d4180	mov	x0, x24
00000000006d4184	mov	x1, x23
00000000006d4188	bl	0x889190 ; symbol stub for: __ZNSt3__18ios_base4initEPv
00000000006d418c	str	xzr, [x24, #0x88]
00000000006d4190	mov	w8, #-0x1
00000000006d4194	str	w8, [x24, #0x90]
00000000006d4198	mov	x0, x21
00000000006d419c	bl	__ZN8ccObjectC2Ev
00000000006d41a0	ldr	x8, [x22]
00000000006d41a4	str	x8, [x19]
00000000006d41a8	ldr	x9, [x22, #0x18]
00000000006d41ac	ldur	x8, [x8, #-0x18]
00000000006d41b0	str	x9, [x19, x8]
00000000006d41b4	str	x25, [x19, #0x8]
00000000006d41b8	mov	x0, x23
00000000006d41bc	bl	0x889040 ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEEC2Ev
00000000006d41c0	movi.2d	v0, #0000000000000000
00000000006d41c4	stp	q0, q0, [x19, #0x60]
00000000006d41c8	mov	w8, #0x10
00000000006d41cc	adrp	x9, 770 ; 0x9d6000
00000000006d41d0	add	x9, x9, #0x158
00000000006d41d4	str	w8, [x19, #0x80]
00000000006d41d8	str	x9, [x19, #0x20]
00000000006d41dc	stur	q0, [x19, #0x88]
00000000006d41e0	stur	q0, [x19, #0x98]
00000000006d41e4	stur	q0, [x19, #0xa8]
00000000006d41e8	mov	x0, x19
00000000006d41ec	ldp	x29, x30, [sp, #0x40]
00000000006d41f0	ldp	x20, x19, [sp, #0x30]
00000000006d41f4	ldp	x22, x21, [sp, #0x20]
00000000006d41f8	ldp	x24, x23, [sp, #0x10]
00000000006d41fc	ldp	x26, x25, [sp], #0x50
00000000006d4200	ret
00000000006d4204	mov	x22, x0
00000000006d4208	mov	x0, x21
00000000006d420c	bl	__ZN8ccObjectD2Ev
00000000006d4210	b	0x6d4218
00000000006d4214	mov	x22, x0
00000000006d4218	mov	x0, x19
00000000006d421c	mov	x1, x20
00000000006d4220	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000006d4224	mov	x0, x22
00000000006d4228	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccOstreamFork::ccOstreamFork()`

- **符号原名**：`__ZN13ccOstreamForkC1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：62 行

```asm
00000000006d422c	stp	x22, x21, [sp, #-0x30]!
00000000006d4230	stp	x20, x19, [sp, #0x10]
00000000006d4234	stp	x29, x30, [sp, #0x20]
00000000006d4238	add	x29, sp, #0x20
00000000006d423c	mov	x20, x0
00000000006d4240	adrp	x8, 770 ; 0x9d6000
00000000006d4244	add	x8, x8, #0x368
00000000006d4248	add	x9, x8, #0x28
00000000006d424c	mov	x19, x0
00000000006d4250	str	x9, [x19, #0xb8]!
00000000006d4254	adrp	x9, 770 ; 0x9d6000
00000000006d4258	add	x9, x9, #0x200
00000000006d425c	mov	x21, x0
00000000006d4260	str	x9, [x21, #0x8]!
00000000006d4264	mov	x22, x0
00000000006d4268	str	x8, [x22], #0x20
00000000006d426c	mov	x0, x19
00000000006d4270	mov	x1, x22
00000000006d4274	bl	0x889190 ; symbol stub for: __ZNSt3__18ios_base4initEPv
00000000006d4278	str	xzr, [x20, #0x140]
00000000006d427c	mov	w8, #-0x1
00000000006d4280	str	w8, [x20, #0x148]
00000000006d4284	mov	x0, x21
00000000006d4288	bl	__ZN8ccObjectC2Ev
00000000006d428c	adrp	x8, 770 ; 0x9d6000
00000000006d4290	add	x8, x8, #0x1e0
00000000006d4294	add	x9, x8, #0x58
00000000006d4298	str	x9, [x20, #0xb8]
00000000006d429c	add	x9, x8, #0x20
00000000006d42a0	stp	x8, x9, [x20]
00000000006d42a4	mov	x0, x22
00000000006d42a8	bl	0x889040 ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEEC2Ev
00000000006d42ac	movi.2d	v0, #0000000000000000
00000000006d42b0	stp	q0, q0, [x20, #0x60]
00000000006d42b4	mov	w8, #0x10
00000000006d42b8	adrp	x9, 770 ; 0x9d6000
00000000006d42bc	add	x9, x9, #0x158
00000000006d42c0	str	w8, [x20, #0x80]
00000000006d42c4	str	x9, [x20, #0x20]
00000000006d42c8	stur	q0, [x20, #0x88]
00000000006d42cc	stur	q0, [x20, #0x98]
00000000006d42d0	stur	q0, [x20, #0xa8]
00000000006d42d4	mov	x0, x20
00000000006d42d8	ldp	x29, x30, [sp, #0x20]
00000000006d42dc	ldp	x20, x19, [sp, #0x10]
00000000006d42e0	ldp	x22, x21, [sp], #0x30
00000000006d42e4	ret
00000000006d42e8	mov	x22, x0
00000000006d42ec	mov	x0, x21
00000000006d42f0	bl	__ZN8ccObjectD2Ev
00000000006d42f4	b	0x6d42fc
00000000006d42f8	mov	x22, x0
00000000006d42fc	adrp	x1, 770 ; 0x9d6000
00000000006d4300	add	x1, x1, #0x250
00000000006d4304	mov	x0, x20
00000000006d4308	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000006d430c	b	0x6d4314
00000000006d4310	mov	x22, x0
00000000006d4314	mov	x0, x19
00000000006d4318	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000006d431c	mov	x0, x22
00000000006d4320	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccOstreamFork::~ccOstreamFork()`

- **符号原名**：`__ZN13ccOstreamForkD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
00000000006d4324	stp	x22, x21, [sp, #-0x30]!
00000000006d4328	stp	x20, x19, [sp, #0x10]
00000000006d432c	stp	x29, x30, [sp, #0x20]
00000000006d4330	add	x29, sp, #0x20
00000000006d4334	mov	x19, x1
00000000006d4338	mov	x20, x0
00000000006d433c	ldr	x8, [x1]
00000000006d4340	str	x8, [x0]
00000000006d4344	ldr	x9, [x1, #0x18]
00000000006d4348	ldur	x8, [x8, #-0x18]
00000000006d434c	str	x9, [x0, x8]
00000000006d4350	adrp	x8, 770 ; 0x9d6000
00000000006d4354	add	x8, x8, #0x200
00000000006d4358	mov	x21, x0
00000000006d435c	str	x8, [x21, #0x8]!
00000000006d4360	add	x0, x0, #0x20
00000000006d4364	bl	__ZN23ccOStreamFork_streambufD2Ev
00000000006d4368	mov	x0, x21
00000000006d436c	bl	__ZN8ccObjectD2Ev
00000000006d4370	add	x1, x19, #0x8
00000000006d4374	mov	x0, x20
00000000006d4378	ldp	x29, x30, [sp, #0x20]
00000000006d437c	ldp	x20, x19, [sp, #0x10]
00000000006d4380	ldp	x22, x21, [sp], #0x30
00000000006d4384	b	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
```

### `ccOstreamFork::~ccOstreamFork()`

- **符号原名**：`__ZN13ccOstreamForkD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
00000000006d4388	stp	x20, x19, [sp, #-0x20]!
00000000006d438c	stp	x29, x30, [sp, #0x10]
00000000006d4390	add	x29, sp, #0x10
00000000006d4394	mov	x19, x0
00000000006d4398	adrp	x1, 770 ; 0x9d6000
00000000006d439c	add	x1, x1, #0x248
00000000006d43a0	bl	__ZN13ccOstreamForkD2Ev
00000000006d43a4	add	x0, x0, #0xb8
00000000006d43a8	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000006d43ac	mov	x0, x19
00000000006d43b0	ldp	x29, x30, [sp, #0x10]
00000000006d43b4	ldp	x20, x19, [sp], #0x20
00000000006d43b8	ret
```

### `ccOstreamFork::~ccOstreamFork()`

- **符号原名**：`__ZN13ccOstreamForkD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
00000000006d4418	stp	x20, x19, [sp, #-0x20]!
00000000006d441c	stp	x29, x30, [sp, #0x10]
00000000006d4420	add	x29, sp, #0x10
00000000006d4424	mov	x19, x0
00000000006d4428	adrp	x1, 770 ; 0x9d6000
00000000006d442c	add	x1, x1, #0x248
00000000006d4430	bl	__ZN13ccOstreamForkD2Ev
00000000006d4434	add	x0, x0, #0xb8
00000000006d4438	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000006d443c	mov	x0, x19
00000000006d4440	ldp	x29, x30, [sp, #0x10]
00000000006d4444	ldp	x20, x19, [sp], #0x20
00000000006d4448	b	0x889280 ; symbol stub for: __ZdlPv
```

