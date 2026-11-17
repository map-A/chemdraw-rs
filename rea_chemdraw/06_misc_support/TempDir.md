# 类反汇编规范：`TempDir`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `TempDir::TempDir(char const*)` | 20 | Medium |
| `TempDir::Push(char const*)` | 84 | Complex |
| `TempDir::TempDir(char const*)` | 20 | Medium |
| `TempDir::~TempDir()` | 16 | Medium |
| `TempDir::Release()` | 14 | Medium |
| `TempDir::~TempDir()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `TempDir::Push(char const*)`

- **符号原名**：`__ZN7TempDir4PushEPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：84 行

```asm
000000000038f9b8	stp	x28, x27, [sp, #-0x30]!
000000000038f9bc	stp	x20, x19, [sp, #0x10]
000000000038f9c0	stp	x29, x30, [sp, #0x20]
000000000038f9c4	add	x29, sp, #0x20
000000000038f9c8	mov	w9, #0x1410
000000000038f9cc	adrp	x16, 1557 ; 0x9a4000
000000000038f9d0	ldr	x16, [x16, #0xb50] ; literal pool symbol address: ___chkstk_darwin
000000000038f9d4	blr	x16
000000000038f9d8	sub	sp, sp, #0x1, lsl #12
000000000038f9dc	sub	sp, sp, #0x410
000000000038f9e0	mov	x19, x1
000000000038f9e4	adrp	x8, 1557 ; 0x9a4000
000000000038f9e8	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000038f9ec	ldr	x8, [x8]
000000000038f9f0	stur	x8, [x29, #-0x28]
000000000038f9f4	ldrb	w8, [x0, #0x400]
000000000038f9f8	cbz	w8, 0x38fa5c
000000000038f9fc	mov	w8, #0x1
000000000038fa00	strh	w8, [sp]
000000000038fa04	mov	w8, #0x1001
000000000038fa08	mov	x9, sp
000000000038fa0c	strb	wzr, [x9, x8]
000000000038fa10	strb	wzr, [sp, #0xc01]
000000000038fa14	strb	wzr, [sp, #0x801]
000000000038fa18	strb	wzr, [sp, #0x401]
000000000038fa1c	mov	x0, sp
000000000038fa20	mov	x1, x19
000000000038fa24	bl	__ZN7DosPath4PathEPKc
000000000038fa28	ldrsb	w0, [sp, #0x401]
000000000038fa2c	cbz	w0, 0x38fa48
000000000038fa30	bl	0x8893d0 ; symbol stub for: ___toupper
000000000038fa34	cmp	w0, #0x43
000000000038fa38	b.eq	0x38fa48
000000000038fa3c	ldrsb	w0, [sp, #0x401]
000000000038fa40	cbz	w0, 0x38fa48
000000000038fa44	bl	0x8893d0 ; symbol stub for: ___toupper
000000000038fa48	mov	x0, x19
000000000038fa4c	bl	0x88946c ; symbol stub for: _chdir
000000000038fa50	cmp	w0, #0x0
000000000038fa54	cset	w0, eq
000000000038fa58	b	0x38fad4
000000000038fa5c	mov	x20, x0
000000000038fa60	mov	w1, #0x400
000000000038fa64	bl	0x8895c8 ; symbol stub for: _getcwd
000000000038fa68	mov	w8, #-0x1
000000000038fa6c	str	w8, [x20, #0x404]
000000000038fa70	mov	w8, #0x1
000000000038fa74	strh	w8, [sp]
000000000038fa78	mov	w8, #0x1001
000000000038fa7c	mov	x9, sp
000000000038fa80	strb	wzr, [x9, x8]
000000000038fa84	strb	wzr, [sp, #0xc01]
000000000038fa88	strb	wzr, [sp, #0x801]
000000000038fa8c	strb	wzr, [sp, #0x401]
000000000038fa90	mov	x0, sp
000000000038fa94	mov	x1, x19
000000000038fa98	bl	__ZN7DosPath4PathEPKc
000000000038fa9c	ldrsb	w0, [sp, #0x401]
000000000038faa0	cbz	w0, 0x38fac0
000000000038faa4	bl	0x8893d0 ; symbol stub for: ___toupper
000000000038faa8	cmp	w0, #0x40
000000000038faac	b.eq	0x38fac0
000000000038fab0	cmp	w0, #0x43
000000000038fab4	b.eq	0x38fac0
000000000038fab8	mov	w8, #0x3
000000000038fabc	str	w8, [x20, #0x404]
000000000038fac0	mov	x0, x19
000000000038fac4	bl	0x88946c ; symbol stub for: _chdir
000000000038fac8	cmp	w0, #0x0
000000000038facc	cset	w0, eq
000000000038fad0	strb	w0, [x20, #0x400]
000000000038fad4	ldur	x8, [x29, #-0x28]
000000000038fad8	adrp	x9, 1557 ; 0x9a4000
000000000038fadc	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000038fae0	ldr	x9, [x9]
000000000038fae4	cmp	x9, x8
000000000038fae8	b.ne	0x38fb04
000000000038faec	add	sp, sp, #0x1, lsl #12
000000000038faf0	add	sp, sp, #0x410
000000000038faf4	ldp	x29, x30, [sp, #0x20]
000000000038faf8	ldp	x20, x19, [sp, #0x10]
000000000038fafc	ldp	x28, x27, [sp], #0x30
000000000038fb00	ret
000000000038fb04	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
```

### `TempDir::TempDir(char const*)`

- **符号原名**：`__ZN7TempDirC2EPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
000000000038f968	stp	x20, x19, [sp, #-0x20]!
000000000038f96c	stp	x29, x30, [sp, #0x10]
000000000038f970	add	x29, sp, #0x10
000000000038f974	mov	x19, x0
000000000038f978	strb	wzr, [x0, #0x400]
000000000038f97c	mov	w8, #-0x1
000000000038f980	str	w8, [x0, #0x404]
000000000038f984	cbz	x1, 0x38f99c
000000000038f988	ldrb	w8, [x1]
000000000038f98c	cbz	w8, 0x38f99c
000000000038f990	mov	x0, x19
000000000038f994	bl	__ZN7TempDir4PushEPKc
000000000038f998	b	0x38f9a8
000000000038f99c	mov	x0, x19
000000000038f9a0	mov	w1, #0x400
000000000038f9a4	bl	0x889454 ; symbol stub for: _bzero
000000000038f9a8	mov	x0, x19
000000000038f9ac	ldp	x29, x30, [sp, #0x10]
000000000038f9b0	ldp	x20, x19, [sp], #0x20
000000000038f9b4	ret
```

### `TempDir::TempDir(char const*)`

- **符号原名**：`__ZN7TempDirC1EPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
000000000038fb08	stp	x20, x19, [sp, #-0x20]!
000000000038fb0c	stp	x29, x30, [sp, #0x10]
000000000038fb10	add	x29, sp, #0x10
000000000038fb14	mov	x19, x0
000000000038fb18	strb	wzr, [x0, #0x400]
000000000038fb1c	mov	w8, #-0x1
000000000038fb20	str	w8, [x0, #0x404]
000000000038fb24	cbz	x1, 0x38fb3c
000000000038fb28	ldrb	w8, [x1]
000000000038fb2c	cbz	w8, 0x38fb3c
000000000038fb30	mov	x0, x19
000000000038fb34	bl	__ZN7TempDir4PushEPKc
000000000038fb38	b	0x38fb48
000000000038fb3c	mov	x0, x19
000000000038fb40	mov	w1, #0x400
000000000038fb44	bl	0x889454 ; symbol stub for: _bzero
000000000038fb48	mov	x0, x19
000000000038fb4c	ldp	x29, x30, [sp, #0x10]
000000000038fb50	ldp	x20, x19, [sp], #0x20
000000000038fb54	ret
```

### `TempDir::~TempDir()`

- **符号原名**：`__ZN7TempDirD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
000000000038fb58	stp	x20, x19, [sp, #-0x20]!
000000000038fb5c	stp	x29, x30, [sp, #0x10]
000000000038fb60	add	x29, sp, #0x10
000000000038fb64	mov	x19, x0
000000000038fb68	ldrb	w8, [x0, #0x400]
000000000038fb6c	cbz	w8, 0x38fb78
000000000038fb70	mov	x0, x19
000000000038fb74	bl	0x88946c ; symbol stub for: _chdir
000000000038fb78	mov	w8, #-0x1
000000000038fb7c	str	w8, [x19, #0x404]
000000000038fb80	strb	wzr, [x19, #0x400]
000000000038fb84	mov	x0, x19
000000000038fb88	ldp	x29, x30, [sp, #0x10]
000000000038fb8c	ldp	x20, x19, [sp], #0x20
000000000038fb90	ret
000000000038fb94	bl	___clang_call_terminate
```

### `TempDir::Release()`

- **符号原名**：`__ZN7TempDir7ReleaseEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
000000000038fb98	stp	x20, x19, [sp, #-0x20]!
000000000038fb9c	stp	x29, x30, [sp, #0x10]
000000000038fba0	add	x29, sp, #0x10
000000000038fba4	mov	x19, x0
000000000038fba8	ldrb	w8, [x0, #0x400]
000000000038fbac	cbz	w8, 0x38fbb8
000000000038fbb0	mov	x0, x19
000000000038fbb4	bl	0x88946c ; symbol stub for: _chdir
000000000038fbb8	mov	w8, #-0x1
000000000038fbbc	str	w8, [x19, #0x404]
000000000038fbc0	strb	wzr, [x19, #0x400]
000000000038fbc4	ldp	x29, x30, [sp, #0x10]
000000000038fbc8	ldp	x20, x19, [sp], #0x20
000000000038fbcc	ret
```

