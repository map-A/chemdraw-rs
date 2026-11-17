# 类反汇编规范：`StFileCloser`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `StFileCloser::~StFileCloser()` | 17 | Medium |
| `StFileCloser::~StFileCloser()` | 1 | Trivial/Inline |
| `StFileCloser::~StFileCloser()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `StFileCloser::~StFileCloser()`

- **符号原名**：`__ZN12StFileCloserD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000003bc748	stp	x20, x19, [sp, #-0x20]!
00000000003bc74c	stp	x29, x30, [sp, #0x10]
00000000003bc750	add	x29, sp, #0x10
00000000003bc754	mov	x19, x0
00000000003bc758	adrp	x8, 743 ; 0x6a3000
00000000003bc75c	add	x8, x8, #0xf98
00000000003bc760	str	x8, [x0]
00000000003bc764	ldr	x0, [x0, #0x8]
00000000003bc768	bl	__ZNK13FileInterface6IsOpenEv
00000000003bc76c	cbz	w0, 0x3bc778
00000000003bc770	ldr	x0, [x19, #0x8]
00000000003bc774	bl	__ZN13FileInterface5CloseEv
00000000003bc778	mov	x0, x19
00000000003bc77c	ldp	x29, x30, [sp, #0x10]
00000000003bc780	ldp	x20, x19, [sp], #0x20
00000000003bc784	ret
00000000003bc788	bl	___clang_call_terminate
```

### `StFileCloser::~StFileCloser()`

- **符号原名**：`__ZN12StFileCloserD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000003bc790	stp	x29, x30, [sp, #-0x10]!
00000000003bc794	mov	x29, sp
00000000003bc798	bl	__ZN12StFileCloserD2Ev
00000000003bc79c	ldp	x29, x30, [sp], #0x10
00000000003bc7a0	b	0x5759a4 ; symbol stub for: __ZdlPv
```

