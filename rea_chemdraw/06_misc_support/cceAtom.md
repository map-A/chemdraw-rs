# 类反汇编规范：`cceAtom`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `cceAtom::~cceAtom()` | 1 | Trivial/Inline |
| `cceAtom::~cceAtom()` | 5 | Medium |
| `cceAtom::GetType() const` | 2 | Trivial/Inline |
| `cceAtom::GetTypePlusBases() const` | 2 | Trivial/Inline |
| `cceAtom::Dump(unsigned long, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, bool) const` | 1 | Trivial/Inline |
| `cceAtom::checkExpanded() const` | 25 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `cceAtom::checkExpanded() const`

- **符号原名**：`__ZNK7cceAtom13checkExpandedEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
00000000006da610	stp	x20, x19, [sp, #-0x20]!
00000000006da614	stp	x29, x30, [sp, #0x10]
00000000006da618	add	x29, sp, #0x10
00000000006da61c	ldr	x8, [x0, #0x68]
00000000006da620	cbz	x8, 0x6da630
00000000006da624	ldp	x29, x30, [sp, #0x10]
00000000006da628	ldp	x20, x19, [sp], #0x20
00000000006da62c	ret
00000000006da630	mov	w0, #0x10
00000000006da634	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000006da638	mov	x19, x0
00000000006da63c	adrp	x1, 611 ; 0x93d000
00000000006da640	add	x1, x1, #0x237 ; literal pool for: "This atom has not been expanded."
00000000006da644	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000006da648	adrp	x1, 714 ; 0x9a4000
00000000006da64c	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
00000000006da650	adrp	x2, 714 ; 0x9a4000
00000000006da654	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000006da658	mov	x0, x19
00000000006da65c	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000006da660	mov	x20, x0
00000000006da664	mov	x0, x19
00000000006da668	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000006da66c	mov	x0, x20
00000000006da670	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceAtom::~cceAtom()`

- **符号原名**：`__ZN7cceAtomD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000006da4b8	stp	x29, x30, [sp, #-0x10]!
00000000006da4bc	mov	x29, sp
00000000006da4c0	bl	__ZN7cceNodeD2Ev
00000000006da4c4	ldp	x29, x30, [sp], #0x10
00000000006da4c8	b	0x889280 ; symbol stub for: __ZdlPv
```

