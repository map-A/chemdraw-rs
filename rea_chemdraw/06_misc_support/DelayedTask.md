# 类反汇编规范：`DelayedTask`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `DelayedTask::DelayedTask(std::__1::function<void ()> const&)` | 6 | Medium |
| `DelayedTask::DelayedTask(std::__1::function<void ()> const&)` | 6 | Medium |
| `DelayedTask::~DelayedTask()` | 21 | Medium |
| `DelayedTask::Cancel()` | 18 | Medium |
| `DelayedTask::~DelayedTask()` | 1 | Trivial/Inline |
| `DelayedTask::PrimeWithDelayInMilliseconds(unsigned int)` | 63 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `DelayedTask::PrimeWithDelayInMilliseconds(unsigned int)`

- **符号原名**：`__ZN11DelayedTask28PrimeWithDelayInMillisecondsEj`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：63 行

```asm
000000000014c100	sub	sp, sp, #0x60
000000000014c104	stp	x22, x21, [sp, #0x30]
000000000014c108	stp	x20, x19, [sp, #0x40]
000000000014c10c	stp	x29, x30, [sp, #0x50]
000000000014c110	add	x29, sp, #0x50
000000000014c114	mov	x20, x1
000000000014c118	mov	x19, x0
000000000014c11c	adrp	x8, 1326 ; 0x67a000
000000000014c120	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000014c124	ldr	x8, [x8]
000000000014c128	str	x8, [sp, #0x28]
000000000014c12c	bl	__ZN11DelayedTask6CancelEv
000000000014c130	bl	__ZN17LocatableServiceTI26ApplicationEventDispatcherE7IsBoundEv
000000000014c134	cbz	w0, 0x14c194
000000000014c138	bl	__ZN17LocatableServiceTI26ApplicationEventDispatcherE10GetServiceEv
000000000014c13c	adrp	x8, 1338 ; 0x686000
000000000014c140	add	x8, x8, #0x238
000000000014c144	stp	x8, x19, [sp, #0x8]
000000000014c148	add	x21, sp, #0x8
000000000014c14c	str	x21, [sp, #0x20]
000000000014c150	ldr	x8, [x0]
000000000014c154	ldr	x8, [x8, #0x70]
000000000014c158	add	x1, sp, #0x8
000000000014c15c	mov	x2, x20
000000000014c160	blr	x8
000000000014c164	str	x0, [x19, #0x20]
000000000014c168	ldr	x0, [sp, #0x20]
000000000014c16c	cmp	x0, x21
000000000014c170	b.eq	0x14c180
000000000014c174	cbz	x0, 0x14c194
000000000014c178	mov	w8, #0x5
000000000014c17c	b	0x14c188
000000000014c180	mov	w8, #0x4
000000000014c184	add	x0, sp, #0x8
000000000014c188	ldr	x9, [x0]
000000000014c18c	ldr	x8, [x9, x8, lsl #3]
000000000014c190	blr	x8
000000000014c194	ldr	x8, [sp, #0x28]
000000000014c198	adrp	x9, 1326 ; 0x67a000
000000000014c19c	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000014c1a0	ldr	x9, [x9]
000000000014c1a4	cmp	x9, x8
000000000014c1a8	b.ne	0x14c1c0
000000000014c1ac	ldp	x29, x30, [sp, #0x50]
000000000014c1b0	ldp	x20, x19, [sp, #0x40]
000000000014c1b4	ldp	x22, x21, [sp, #0x30]
000000000014c1b8	add	sp, sp, #0x60
000000000014c1bc	ret
000000000014c1c0	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
000000000014c1c4	mov	x19, x0
000000000014c1c8	ldr	x0, [sp, #0x20]
000000000014c1cc	cmp	x0, x21
000000000014c1d0	b.ne	0x14c1e0
000000000014c1d4	mov	w8, #0x4
000000000014c1d8	add	x0, sp, #0x8
000000000014c1dc	b	0x14c1e8
000000000014c1e0	cbz	x0, 0x14c1f4
000000000014c1e4	mov	w8, #0x5
000000000014c1e8	ldr	x9, [x0]
000000000014c1ec	ldr	x8, [x9, x8, lsl #3]
000000000014c1f0	blr	x8
000000000014c1f4	mov	x0, x19
000000000014c1f8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DelayedTask::~DelayedTask()`

- **符号原名**：`__ZN11DelayedTaskD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
000000000014c060	stp	x20, x19, [sp, #-0x20]!
000000000014c064	stp	x29, x30, [sp, #0x10]
000000000014c068	add	x29, sp, #0x10
000000000014c06c	mov	x19, x0
000000000014c070	bl	__ZN11DelayedTask6CancelEv
000000000014c074	ldr	x0, [x19, #0x18]
000000000014c078	cmp	x0, x19
000000000014c07c	b.eq	0x14c08c
000000000014c080	cbz	x0, 0x14c0a0
000000000014c084	mov	w8, #0x5
000000000014c088	b	0x14c094
000000000014c08c	mov	w8, #0x4
000000000014c090	mov	x0, x19
000000000014c094	ldr	x9, [x0]
000000000014c098	ldr	x8, [x9, x8, lsl #3]
000000000014c09c	blr	x8
000000000014c0a0	mov	x0, x19
000000000014c0a4	ldp	x29, x30, [sp, #0x10]
000000000014c0a8	ldp	x20, x19, [sp], #0x20
000000000014c0ac	ret
000000000014c0b0	bl	___clang_call_terminate
```

### `DelayedTask::Cancel()`

- **符号原名**：`__ZN11DelayedTask6CancelEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
000000000014c0b4	stp	x20, x19, [sp, #-0x20]!
000000000014c0b8	stp	x29, x30, [sp, #0x10]
000000000014c0bc	add	x29, sp, #0x10
000000000014c0c0	ldr	x8, [x0, #0x20]
000000000014c0c4	cbz	x8, 0x14c0f0
000000000014c0c8	mov	x19, x0
000000000014c0cc	bl	__ZN17LocatableServiceTI26ApplicationEventDispatcherE7IsBoundEv
000000000014c0d0	cbz	w0, 0x14c0f0
000000000014c0d4	bl	__ZN17LocatableServiceTI26ApplicationEventDispatcherE10GetServiceEv
000000000014c0d8	ldr	x1, [x19, #0x20]
000000000014c0dc	ldr	x8, [x0]
000000000014c0e0	ldr	x2, [x8, #0x78]
000000000014c0e4	ldp	x29, x30, [sp, #0x10]
000000000014c0e8	ldp	x20, x19, [sp], #0x20
000000000014c0ec	br	x2
000000000014c0f0	ldp	x29, x30, [sp, #0x10]
000000000014c0f4	ldp	x20, x19, [sp], #0x20
000000000014c0f8	ret
```

### `DelayedTask::DelayedTask(std::__1::function<void ()> const&)`

- **符号原名**：`__ZN11DelayedTaskC2ERKNSt3__18functionIFvvEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
000000000014c030	stp	x29, x30, [sp, #-0x10]!
000000000014c034	mov	x29, sp
000000000014c038	bl	__ZNSt3__110__function12__value_funcIFvvEEC2B8ue170006ERKS3_
000000000014c03c	str	xzr, [x0, #0x20]
000000000014c040	ldp	x29, x30, [sp], #0x10
000000000014c044	ret
```

### `DelayedTask::DelayedTask(std::__1::function<void ()> const&)`

- **符号原名**：`__ZN11DelayedTaskC1ERKNSt3__18functionIFvvEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
000000000014c048	stp	x29, x30, [sp, #-0x10]!
000000000014c04c	mov	x29, sp
000000000014c050	bl	__ZNSt3__110__function12__value_funcIFvvEEC2B8ue170006ERKS3_
000000000014c054	str	xzr, [x0, #0x20]
000000000014c058	ldp	x29, x30, [sp], #0x10
000000000014c05c	ret
```

