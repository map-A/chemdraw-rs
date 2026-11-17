# 类反汇编规范：`SXAxisRightY`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SXAxisRightY::SXAxisRightY(IAxisDataSource*, bool, bool, int, int, int, bool)` | 22 | Medium |
| `SXAxisRightY::SXAxisRightY(IAxisDataSource*, bool, bool, int, int, int, bool)` | 22 | Medium |
| `SXAxisRightY::~SXAxisRightY()` | 15 | Medium |
| `SXAxisRightY::~SXAxisRightY()` | 15 | Medium |
| `SXAxisRightY::IsLabeled() const` | 2 | Trivial/Inline |
| `SXAxisRightY::IsSecondaryAxis() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SXAxisRightY::SXAxisRightY(IAxisDataSource*, bool, bool, int, int, int, bool)`

- **符号原名**：`__ZN12SXAxisRightYC2EP15IAxisDataSourcebbiiib`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
00000000001a7e18	movi.2d	v0, #0000000000000000
00000000001a7e1c	stp	q0, q0, [x0, #0x10]
00000000001a7e20	strb	w2, [x0, #0x30]
00000000001a7e24	cmp	w4, #0x0
00000000001a7e28	cset	w8, ne
00000000001a7e2c	strb	w8, [x0, #0x31]
00000000001a7e30	stp	xzr, xzr, [x0, #0x40]
00000000001a7e34	str	xzr, [x0, #0x38]
00000000001a7e38	strb	wzr, [x0, #0x50]
00000000001a7e3c	strb	w8, [x0, #0x51]
00000000001a7e40	mov	w8, #0x2
00000000001a7e44	str	w8, [x0, #0x54]
00000000001a7e48	str	xzr, [x0, #0x58]
00000000001a7e4c	strb	w3, [x0, #0x60]
00000000001a7e50	stp	w5, w4, [x0, #0x64]
00000000001a7e54	adrp	x8, 1251 ; 0x68a000
00000000001a7e58	add	x8, x8, #0x5c0
00000000001a7e5c	str	w6, [x0, #0x6c]
00000000001a7e60	add	x8, x8, #0x10
00000000001a7e64	stp	x8, x1, [x0]
00000000001a7e68	strb	w7, [x0, #0x70]
00000000001a7e6c	ret
```

### `SXAxisRightY::SXAxisRightY(IAxisDataSource*, bool, bool, int, int, int, bool)`

- **符号原名**：`__ZN12SXAxisRightYC1EP15IAxisDataSourcebbiiib`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
00000000001a7e70	movi.2d	v0, #0000000000000000
00000000001a7e74	stp	q0, q0, [x0, #0x10]
00000000001a7e78	strb	w2, [x0, #0x30]
00000000001a7e7c	cmp	w4, #0x0
00000000001a7e80	cset	w8, ne
00000000001a7e84	strb	w8, [x0, #0x31]
00000000001a7e88	stp	xzr, xzr, [x0, #0x40]
00000000001a7e8c	str	xzr, [x0, #0x38]
00000000001a7e90	strb	wzr, [x0, #0x50]
00000000001a7e94	strb	w8, [x0, #0x51]
00000000001a7e98	mov	w8, #0x2
00000000001a7e9c	str	w8, [x0, #0x54]
00000000001a7ea0	str	xzr, [x0, #0x58]
00000000001a7ea4	strb	w3, [x0, #0x60]
00000000001a7ea8	stp	w5, w4, [x0, #0x64]
00000000001a7eac	adrp	x8, 1251 ; 0x68a000
00000000001a7eb0	add	x8, x8, #0x5c0
00000000001a7eb4	str	w6, [x0, #0x6c]
00000000001a7eb8	add	x8, x8, #0x10
00000000001a7ebc	stp	x8, x1, [x0]
00000000001a7ec0	strb	w7, [x0, #0x70]
00000000001a7ec4	ret
```

### `SXAxisRightY::~SXAxisRightY()`

- **符号原名**：`__ZN12SXAxisRightYD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
00000000001a8048	stp	x20, x19, [sp, #-0x20]!
00000000001a804c	stp	x29, x30, [sp, #0x10]
00000000001a8050	add	x29, sp, #0x10
00000000001a8054	mov	x19, x0
00000000001a8058	adrp	x8, 1250 ; 0x68a000
00000000001a805c	add	x8, x8, #0x640
00000000001a8060	str	x8, [x0]
00000000001a8064	ldrsb	w8, [x0, #0x4f]
00000000001a8068	tbz	w8, #0x1f, 0x1a8074
00000000001a806c	ldr	x0, [x19, #0x38]
00000000001a8070	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a8074	mov	x0, x19
00000000001a8078	ldp	x29, x30, [sp, #0x10]
00000000001a807c	ldp	x20, x19, [sp], #0x20
00000000001a8080	ret
```

### `SXAxisRightY::~SXAxisRightY()`

- **符号原名**：`__ZN12SXAxisRightYD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
00000000001a8084	stp	x20, x19, [sp, #-0x20]!
00000000001a8088	stp	x29, x30, [sp, #0x10]
00000000001a808c	add	x29, sp, #0x10
00000000001a8090	mov	x19, x0
00000000001a8094	adrp	x8, 1250 ; 0x68a000
00000000001a8098	add	x8, x8, #0x640
00000000001a809c	str	x8, [x0]
00000000001a80a0	ldrsb	w8, [x0, #0x4f]
00000000001a80a4	tbz	w8, #0x1f, 0x1a80b0
00000000001a80a8	ldr	x0, [x19, #0x38]
00000000001a80ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a80b0	mov	x0, x19
00000000001a80b4	ldp	x29, x30, [sp, #0x10]
00000000001a80b8	ldp	x20, x19, [sp], #0x20
00000000001a80bc	b	0x5759a4 ; symbol stub for: __ZdlPv
```

