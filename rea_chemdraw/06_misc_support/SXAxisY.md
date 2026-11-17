# 类反汇编规范：`SXAxisY`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SXAxisY::SXAxisY(IAxisDataSource*, bool, bool, int, int, int)` | 21 | Medium |
| `SXAxisY::SXAxisY(IAxisDataSource*, bool, bool, int, int, int)` | 21 | Medium |
| `SXAxisY::~SXAxisY()` | 15 | Medium |
| `SXAxisY::~SXAxisY()` | 15 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SXAxisY::SXAxisY(IAxisDataSource*, bool, bool, int, int, int)`

- **符号原名**：`__ZN7SXAxisYC2EP15IAxisDataSourcebbiii`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
00000000001a76bc	movi.2d	v0, #0000000000000000
00000000001a76c0	stp	q0, q0, [x0, #0x10]
00000000001a76c4	strb	w2, [x0, #0x30]
00000000001a76c8	cmp	w4, #0x0
00000000001a76cc	cset	w8, ne
00000000001a76d0	strb	w8, [x0, #0x31]
00000000001a76d4	stp	xzr, xzr, [x0, #0x40]
00000000001a76d8	str	xzr, [x0, #0x38]
00000000001a76dc	strb	wzr, [x0, #0x50]
00000000001a76e0	strb	w8, [x0, #0x51]
00000000001a76e4	mov	w8, #0x2
00000000001a76e8	str	w8, [x0, #0x54]
00000000001a76ec	str	xzr, [x0, #0x58]
00000000001a76f0	strb	w3, [x0, #0x60]
00000000001a76f4	stp	w5, w4, [x0, #0x64]
00000000001a76f8	str	w6, [x0, #0x6c]
00000000001a76fc	adrp	x8, 1251 ; 0x68a000
00000000001a7700	add	x8, x8, #0x550
00000000001a7704	add	x8, x8, #0x10
00000000001a7708	stp	x8, x1, [x0]
00000000001a770c	ret
```

### `SXAxisY::SXAxisY(IAxisDataSource*, bool, bool, int, int, int)`

- **符号原名**：`__ZN7SXAxisYC1EP15IAxisDataSourcebbiii`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
00000000001a7710	movi.2d	v0, #0000000000000000
00000000001a7714	stp	q0, q0, [x0, #0x10]
00000000001a7718	strb	w2, [x0, #0x30]
00000000001a771c	cmp	w4, #0x0
00000000001a7720	cset	w8, ne
00000000001a7724	strb	w8, [x0, #0x31]
00000000001a7728	stp	xzr, xzr, [x0, #0x40]
00000000001a772c	str	xzr, [x0, #0x38]
00000000001a7730	strb	wzr, [x0, #0x50]
00000000001a7734	strb	w8, [x0, #0x51]
00000000001a7738	mov	w8, #0x2
00000000001a773c	str	w8, [x0, #0x54]
00000000001a7740	str	xzr, [x0, #0x58]
00000000001a7744	strb	w3, [x0, #0x60]
00000000001a7748	stp	w5, w4, [x0, #0x64]
00000000001a774c	str	w6, [x0, #0x6c]
00000000001a7750	adrp	x8, 1251 ; 0x68a000
00000000001a7754	add	x8, x8, #0x550
00000000001a7758	add	x8, x8, #0x10
00000000001a775c	stp	x8, x1, [x0]
00000000001a7760	ret
```

### `SXAxisY::~SXAxisY()`

- **符号原名**：`__ZN7SXAxisYD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
00000000001a7fd0	stp	x20, x19, [sp, #-0x20]!
00000000001a7fd4	stp	x29, x30, [sp, #0x10]
00000000001a7fd8	add	x29, sp, #0x10
00000000001a7fdc	mov	x19, x0
00000000001a7fe0	adrp	x8, 1251 ; 0x68a000
00000000001a7fe4	add	x8, x8, #0x640
00000000001a7fe8	str	x8, [x0]
00000000001a7fec	ldrsb	w8, [x0, #0x4f]
00000000001a7ff0	tbz	w8, #0x1f, 0x1a7ffc
00000000001a7ff4	ldr	x0, [x19, #0x38]
00000000001a7ff8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a7ffc	mov	x0, x19
00000000001a8000	ldp	x29, x30, [sp, #0x10]
00000000001a8004	ldp	x20, x19, [sp], #0x20
00000000001a8008	ret
```

### `SXAxisY::~SXAxisY()`

- **符号原名**：`__ZN7SXAxisYD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
00000000001a800c	stp	x20, x19, [sp, #-0x20]!
00000000001a8010	stp	x29, x30, [sp, #0x10]
00000000001a8014	add	x29, sp, #0x10
00000000001a8018	mov	x19, x0
00000000001a801c	adrp	x8, 1250 ; 0x68a000
00000000001a8020	add	x8, x8, #0x640
00000000001a8024	str	x8, [x0]
00000000001a8028	ldrsb	w8, [x0, #0x4f]
00000000001a802c	tbz	w8, #0x1f, 0x1a8038
00000000001a8030	ldr	x0, [x19, #0x38]
00000000001a8034	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a8038	mov	x0, x19
00000000001a803c	ldp	x29, x30, [sp, #0x10]
00000000001a8040	ldp	x20, x19, [sp], #0x20
00000000001a8044	b	0x5759a4 ; symbol stub for: __ZdlPv
```

