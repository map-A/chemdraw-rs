# 类反汇编规范：`MolDBLock`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MolDBLock::MolDBLock(MolDB*, ccErr**, bool)` | 16 | Medium |
| `MolDBLock::~MolDBLock()` | 1 | Trivial/Inline |
| `MolDBLock::MolDBLock(MolDB*, ccErr**, bool)` | 16 | Medium |
| `MolDBLock::Lock(ccErr**)` | 142 | Complex |
| `MolDBLock::~MolDBLock()` | 22 | Medium |
| `MolDBLock::Release()` | 17 | Medium |
| `MolDBLock::~MolDBLock()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MolDBLock::Lock(ccErr**)`

- **符号原名**：`__ZN9MolDBLock4LockEPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：142 行

```asm
000000000030890c	sub	sp, sp, #0x60
0000000000308910	stp	x22, x21, [sp, #0x30]
0000000000308914	stp	x20, x19, [sp, #0x40]
0000000000308918	stp	x29, x30, [sp, #0x50]
000000000030891c	add	x29, sp, #0x50
0000000000308920	mov	x20, x0
0000000000308924	ldr	w8, [x0, #0x10]
0000000000308928	cbz	w8, 0x30893c
000000000030892c	add	w8, w8, #0x1
0000000000308930	str	w8, [x20, #0x10]
0000000000308934	mov	w19, #0x1
0000000000308938	b	0x308990
000000000030893c	mov	x19, x1
0000000000308940	add	x0, sp, #0x18
0000000000308944	mov	x1, #0x0
0000000000308948	bl	__ZN6ccErr2C1EP5ccErr
000000000030894c	ldr	x0, [x20, #0x8]
0000000000308950	ldr	x8, [x0]
0000000000308954	ldr	x8, [x8, #0x48]
0000000000308958	blr	x8
000000000030895c	ldr	x8, [sp, #0x28]
0000000000308960	cbz	x8, 0x308978
0000000000308964	add	x1, sp, #0x18
0000000000308968	mov	x0, x19
000000000030896c	bl	__Z6SetFREPP5ccErrR6ccErr2
0000000000308970	mov	x19, x0
0000000000308974	b	0x308988
0000000000308978	ldr	w8, [x20, #0x10]
000000000030897c	add	w8, w8, #0x1
0000000000308980	str	w8, [x20, #0x10]
0000000000308984	mov	w19, #0x1
0000000000308988	add	x0, sp, #0x18
000000000030898c	bl	__ZN6ccErr2D1Ev
0000000000308990	mov	x0, x19
0000000000308994	ldp	x29, x30, [sp, #0x50]
0000000000308998	ldp	x20, x19, [sp, #0x40]
000000000030899c	ldp	x22, x21, [sp, #0x30]
00000000003089a0	add	sp, sp, #0x60
00000000003089a4	ret
00000000003089a8	mov	x22, x1
00000000003089ac	cmp	w22, #0x4
00000000003089b0	b.ne	0x3089e0
00000000003089b4	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
00000000003089b8	ldr	x21, [x0, #0x10]
00000000003089bc	str	xzr, [x0, #0x10]
00000000003089c0	ldr	x0, [sp, #0x28]
00000000003089c4	cbz	x0, 0x3089d4
00000000003089c8	ldr	x8, [x0]
00000000003089cc	ldr	x8, [x8, #0x8]
00000000003089d0	blr	x8
00000000003089d4	str	x21, [sp, #0x28]
00000000003089d8	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
00000000003089dc	b	0x30895c
00000000003089e0	cmp	w22, #0x3
00000000003089e4	b.ne	0x308a28
00000000003089e8	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
00000000003089ec	ldr	x8, [x0]
00000000003089f0	ldr	x8, [x8, #0x10]
00000000003089f4	blr	x8
00000000003089f8	mov	x1, x0
00000000003089fc	mov	x0, sp
0000000000308a00	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000308a04	add	x0, sp, #0x18
0000000000308a08	mov	x1, sp
0000000000308a0c	bl	__ZN6ccErr28SetErrorERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000308a10	ldrsb	w8, [sp, #0x17]
0000000000308a14	tbz	w8, #0x1f, 0x308a20
0000000000308a18	ldr	x0, [sp]
0000000000308a1c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000308a20	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
0000000000308a24	b	0x30895c
0000000000308a28	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
0000000000308a2c	cmp	w22, #0x2
0000000000308a30	b.ne	0x308a84
0000000000308a34	mov	x21, x0
0000000000308a38	ldr	x8, [x0]
0000000000308a3c	ldr	x8, [x8, #0x10]
0000000000308a40	blr	x8
0000000000308a44	mov	x1, x0
0000000000308a48	mov	x0, sp
0000000000308a4c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000308a50	ldr	x8, [x21]
0000000000308a54	ldr	x8, [x8, #0x8]
0000000000308a58	mov	x0, x21
0000000000308a5c	blr	x8
0000000000308a60	add	x0, sp, #0x18
0000000000308a64	mov	x1, sp
0000000000308a68	bl	__ZN6ccErr28SetErrorERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000308a6c	ldrsb	w8, [sp, #0x17]
0000000000308a70	tbz	w8, #0x1f, 0x308a7c
0000000000308a74	ldr	x0, [sp]
0000000000308a78	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000308a7c	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
0000000000308a80	b	0x30895c
0000000000308a84	adrp	x1, 1549 ; 0x915000
0000000000308a88	add	x1, x1, #0xa3d ; literal pool for: "Unknown error"
0000000000308a8c	mov	x0, sp
0000000000308a90	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000308a94	add	x0, sp, #0x18
0000000000308a98	mov	x1, sp
0000000000308a9c	bl	__ZN6ccErr28SetErrorERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000308aa0	ldrsb	w8, [sp, #0x17]
0000000000308aa4	tbz	w8, #0x1f, 0x308ab0
0000000000308aa8	ldr	x0, [sp]
0000000000308aac	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000308ab0	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
0000000000308ab4	b	0x30895c
0000000000308ab8	mov	x19, x0
0000000000308abc	ldrsb	w8, [sp, #0x17]
0000000000308ac0	tbz	w8, #0x1f, 0x308ad4
0000000000308ac4	ldr	x0, [sp]
0000000000308ac8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000308acc	b	0x308ad4
0000000000308ad0	mov	x19, x0
0000000000308ad4	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
0000000000308ad8	b	0x308b34
0000000000308adc	mov	x19, x0
0000000000308ae0	ldrsb	w8, [sp, #0x17]
0000000000308ae4	tbz	w8, #0x1f, 0x308af8
0000000000308ae8	ldr	x0, [sp]
0000000000308aec	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000308af0	b	0x308af8
0000000000308af4	mov	x19, x0
0000000000308af8	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
0000000000308afc	b	0x308b34
0000000000308b00	b	0x308b30
0000000000308b04	mov	x19, x0
0000000000308b08	ldrsb	w8, [sp, #0x17]
0000000000308b0c	tbz	w8, #0x1f, 0x308b20
0000000000308b10	ldr	x0, [sp]
0000000000308b14	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000308b18	b	0x308b20
0000000000308b1c	mov	x19, x0
0000000000308b20	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
0000000000308b24	b	0x308b34
0000000000308b28	bl	___clang_call_terminate
0000000000308b2c	b	0x308b30
0000000000308b30	mov	x19, x0
0000000000308b34	add	x0, sp, #0x18
0000000000308b38	bl	__ZN6ccErr2D1Ev
0000000000308b3c	mov	x0, x19
0000000000308b40	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolDBLock::~MolDBLock()`

- **符号原名**：`__ZN9MolDBLockD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
0000000000308b44	stp	x20, x19, [sp, #-0x20]!
0000000000308b48	stp	x29, x30, [sp, #0x10]
0000000000308b4c	add	x29, sp, #0x10
0000000000308b50	mov	x19, x0
0000000000308b54	adrp	x8, 1725 ; 0x9c5000
0000000000308b58	add	x8, x8, #0xcb8
0000000000308b5c	str	x8, [x0]
0000000000308b60	ldr	w8, [x0, #0x10]
0000000000308b64	cmp	w8, #0x1
0000000000308b68	b.lt	0x308b88
0000000000308b6c	ldr	x0, [x19, #0x8]
0000000000308b70	ldr	x8, [x0]
0000000000308b74	ldr	x8, [x8, #0x50]
0000000000308b78	blr	x8
0000000000308b7c	ldr	w8, [x19, #0x10]
0000000000308b80	sub	w8, w8, #0x1
0000000000308b84	str	w8, [x19, #0x10]
0000000000308b88	mov	x0, x19
0000000000308b8c	ldp	x29, x30, [sp, #0x10]
0000000000308b90	ldp	x20, x19, [sp], #0x20
0000000000308b94	ret
0000000000308b98	bl	___clang_call_terminate
```

### `MolDBLock::Release()`

- **符号原名**：`__ZN9MolDBLock7ReleaseEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
0000000000308b9c	stp	x20, x19, [sp, #-0x20]!
0000000000308ba0	stp	x29, x30, [sp, #0x10]
0000000000308ba4	add	x29, sp, #0x10
0000000000308ba8	ldr	w8, [x0, #0x10]
0000000000308bac	cmp	w8, #0x1
0000000000308bb0	b.lt	0x308bd4
0000000000308bb4	mov	x19, x0
0000000000308bb8	ldr	x0, [x0, #0x8]
0000000000308bbc	ldr	x8, [x0]
0000000000308bc0	ldr	x8, [x8, #0x50]
0000000000308bc4	blr	x8
0000000000308bc8	ldr	w8, [x19, #0x10]
0000000000308bcc	sub	w8, w8, #0x1
0000000000308bd0	str	w8, [x19, #0x10]
0000000000308bd4	ldp	x29, x30, [sp, #0x10]
0000000000308bd8	ldp	x20, x19, [sp], #0x20
0000000000308bdc	ret
```

### `MolDBLock::MolDBLock(MolDB*, ccErr**, bool)`

- **符号原名**：`__ZN9MolDBLockC1EP5MolDBPP5ccErrb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000003084b0	stp	x20, x19, [sp, #-0x20]!
00000000003084b4	stp	x29, x30, [sp, #0x10]
00000000003084b8	add	x29, sp, #0x10
00000000003084bc	mov	x19, x0
00000000003084c0	adrp	x8, 1725 ; 0x9c5000
00000000003084c4	add	x8, x8, #0xcb8
00000000003084c8	stp	x8, x1, [x0]
00000000003084cc	str	wzr, [x0, #0x10]
00000000003084d0	cbz	w3, 0x3084e0
00000000003084d4	mov	x0, x19
00000000003084d8	mov	x1, x2
00000000003084dc	bl	__ZN9MolDBLock4LockEPP5ccErr
00000000003084e0	mov	x0, x19
00000000003084e4	ldp	x29, x30, [sp, #0x10]
00000000003084e8	ldp	x20, x19, [sp], #0x20
00000000003084ec	ret
```

### `MolDBLock::MolDBLock(MolDB*, ccErr**, bool)`

- **符号原名**：`__ZN9MolDBLockC2EP5MolDBPP5ccErrb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000003088cc	stp	x20, x19, [sp, #-0x20]!
00000000003088d0	stp	x29, x30, [sp, #0x10]
00000000003088d4	add	x29, sp, #0x10
00000000003088d8	mov	x19, x0
00000000003088dc	adrp	x8, 1725 ; 0x9c5000
00000000003088e0	add	x8, x8, #0xcb8
00000000003088e4	stp	x8, x1, [x0]
00000000003088e8	str	wzr, [x0, #0x10]
00000000003088ec	cbz	w3, 0x3088fc
00000000003088f0	mov	x0, x19
00000000003088f4	mov	x1, x2
00000000003088f8	bl	__ZN9MolDBLock4LockEPP5ccErr
00000000003088fc	mov	x0, x19
0000000000308900	ldp	x29, x30, [sp, #0x10]
0000000000308904	ldp	x20, x19, [sp], #0x20
0000000000308908	ret
```

### `MolDBLock::~MolDBLock()`

- **符号原名**：`__ZN9MolDBLockD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000308be0	stp	x29, x30, [sp, #-0x10]!
0000000000308be4	mov	x29, sp
0000000000308be8	bl	__ZN9MolDBLockD2Ev
0000000000308bec	ldp	x29, x30, [sp], #0x10
0000000000308bf0	b	0x889280 ; symbol stub for: __ZdlPv
```

