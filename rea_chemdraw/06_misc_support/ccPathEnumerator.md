# 类反汇编规范：`ccPathEnumerator`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：12

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccPathEnumerator::ccPathEnumerator(ccMolecule const&)` | 25 | Medium |
| `ccPathEnumerator::ccPathEnumerator(ccMolecule const&)` | 1 | Trivial/Inline |
| `ccPathEnumerator::~ccPathEnumerator()` | 19 | Medium |
| `ccPathEnumerator::~ccPathEnumerator()` | 1 | Trivial/Inline |
| `ccPathEnumerator::~ccPathEnumerator()` | 5 | Medium |
| `ccPathEnumerator::MaxPathLength() const` | 14 | Medium |
| `ccPathEnumerator::Begin(int)` | 6 | Medium |
| `ccPathEnumerator::Next()` | 2 | Trivial/Inline |
| `ccPathEnumerator::Enumerate(int, bool (*)(std::__1::vector<int, std::__1::allocator<int>> const&, void*), void*)` | 2 | Trivial/Inline |
| `ccPathEnumerator::GetCurrentPath() const` | 3 | Trivial/Inline |
| `ccPathEnumerator::PathLength() const` | 3 | Trivial/Inline |
| `ccPathEnumerator::NumFound() const` | 3 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccPathEnumerator::ccPathEnumerator(ccMolecule const&)`

- **符号原名**：`__ZN16ccPathEnumeratorC2ERK10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
000000000002f984	stp	x22, x21, [sp, #-0x30]!
000000000002f988	stp	x20, x19, [sp, #0x10]
000000000002f98c	stp	x29, x30, [sp, #0x20]
000000000002f990	add	x29, sp, #0x20
000000000002f994	mov	x21, x1
000000000002f998	mov	x19, x0
000000000002f99c	adrp	x8, 2422 ; 0x9a5000
000000000002f9a0	add	x8, x8, #0xd08
000000000002f9a4	str	x8, [x0]
000000000002f9a8	mov	w0, #0x58
000000000002f9ac	bl	0x889298 ; symbol stub for: __Znwm
000000000002f9b0	mov	x20, x0
000000000002f9b4	mov	x1, x21
000000000002f9b8	bl	__ZN21ccPathEnumerator_ImplC2ERK10ccMolecule
000000000002f9bc	str	x20, [x19, #0x8]
000000000002f9c0	mov	x0, x19
000000000002f9c4	ldp	x29, x30, [sp, #0x20]
000000000002f9c8	ldp	x20, x19, [sp, #0x10]
000000000002f9cc	ldp	x22, x21, [sp], #0x30
000000000002f9d0	ret
000000000002f9d4	mov	x19, x0
000000000002f9d8	mov	x0, x20
000000000002f9dc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002f9e0	mov	x0, x19
000000000002f9e4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccPathEnumerator::~ccPathEnumerator()`

- **符号原名**：`__ZN16ccPathEnumeratorD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
000000000002f9f0	stp	x20, x19, [sp, #-0x20]!
000000000002f9f4	stp	x29, x30, [sp, #0x10]
000000000002f9f8	add	x29, sp, #0x10
000000000002f9fc	mov	x19, x0
000000000002fa00	adrp	x8, 2422 ; 0x9a5000
000000000002fa04	add	x8, x8, #0xd08
000000000002fa08	str	x8, [x0]
000000000002fa0c	ldr	x20, [x0, #0x8]
000000000002fa10	cbz	x20, 0x2fa2c
000000000002fa14	ldr	x0, [x20, #0x8]
000000000002fa18	cbz	x0, 0x2fa24
000000000002fa1c	str	x0, [x20, #0x10]
000000000002fa20	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002fa24	mov	x0, x20
000000000002fa28	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002fa2c	mov	x0, x19
000000000002fa30	ldp	x29, x30, [sp, #0x10]
000000000002fa34	ldp	x20, x19, [sp], #0x20
000000000002fa38	ret
```

### `ccPathEnumerator::MaxPathLength() const`

- **符号原名**：`__ZNK16ccPathEnumerator13MaxPathLengthEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
000000000002fa54	stp	x20, x19, [sp, #-0x20]!
000000000002fa58	stp	x29, x30, [sp, #0x10]
000000000002fa5c	add	x29, sp, #0x10
000000000002fa60	ldr	x19, [x0, #0x8]
000000000002fa64	ldr	w0, [x19, #0x38]
000000000002fa68	tbz	w0, #0x1f, 0x2fa80
000000000002fa6c	ldr	x0, [x19, #0x40]
000000000002fa70	ldr	x8, [x0]
000000000002fa74	ldr	x8, [x8, #0x130]
000000000002fa78	blr	x8
000000000002fa7c	str	w0, [x19, #0x38]
000000000002fa80	ldp	x29, x30, [sp, #0x10]
000000000002fa84	ldp	x20, x19, [sp], #0x20
000000000002fa88	ret
```

### `ccPathEnumerator::Begin(int)`

- **符号原名**：`__ZN16ccPathEnumerator5BeginEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：6 行

```asm
000000000002fac4	ldr	x0, [x0, #0x8]
000000000002fac8	strb	wzr, [x0, #0x24]
000000000002facc	adrp	x2, 0 ; 0x2f000
000000000002fad0	add	x2, x2, #0xf88
000000000002fad4	mov	x3, x0
000000000002fad8	b	__ZN21ccPathEnumerator_Impl9EnumerateEiPFbRKNSt3__16vectorIiNS0_9allocatorIiEEEEPvES7_
```

### `ccPathEnumerator::~ccPathEnumerator()`

- **符号原名**：`__ZN16ccPathEnumeratorD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000002fa40	stp	x29, x30, [sp, #-0x10]!
000000000002fa44	mov	x29, sp
000000000002fa48	bl	__ZN16ccPathEnumeratorD2Ev
000000000002fa4c	ldp	x29, x30, [sp], #0x10
000000000002fa50	b	0x889280 ; symbol stub for: __ZdlPv
```

