# 类反汇编规范：`CwReference`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CwReference::CwReference()` | 5 | Medium |
| `CwReference::~CwReference()` | 4 | Trivial/Inline |
| `CwReference::~CwReference()` | 1 | Trivial/Inline |
| `CwReference::~CwReference()` | 1 | Trivial/Inline |
| `CwReference::AddRef()` | 6 | Medium |
| `CwReference::Release()` | 14 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CwReference::Release()`

- **符号原名**：`__ZN11CwReference7ReleaseEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
000000000017d1d4	stp	x29, x30, [sp, #-0x10]!
000000000017d1d8	mov	x29, sp
000000000017d1dc	cbz	x0, 0x17d1fc
000000000017d1e0	ldr	x8, [x0, #0x8]
000000000017d1e4	subs	x8, x8, #0x1
000000000017d1e8	str	x8, [x0, #0x8]
000000000017d1ec	b.ne	0x17d200
000000000017d1f0	ldr	x8, [x0]
000000000017d1f4	ldr	x8, [x8, #0x10]
000000000017d1f8	blr	x8
000000000017d1fc	mov	x8, #0x0
000000000017d200	mov	x0, x8
000000000017d204	ldp	x29, x30, [sp], #0x10
000000000017d208	ret
```

### `CwReference::AddRef()`

- **符号原名**：`__ZN11CwReference6AddRefEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
000000000017d1bc	cbz	x0, 0x17d1d0
000000000017d1c0	mov	x8, x0
000000000017d1c4	ldr	x9, [x0, #0x8]
000000000017d1c8	add	x0, x9, #0x1
000000000017d1cc	str	x0, [x8, #0x8]
000000000017d1d0	ret
```

### `CwReference::CwReference()`

- **符号原名**：`__ZN11CwReferenceC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000017d190	adrp	x8, 1290 ; 0x687000
000000000017d194	add	x8, x8, #0x748
000000000017d198	mov	w9, #0x1
000000000017d19c	stp	x8, x9, [x0]
000000000017d1a0	ret
```

