# 类反汇编规范：`ccCoordinateSource_Vec`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：11

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccCoordinateSource_Vec::ccCoordinateSource_Vec(std::__1::vector<ccPoint3D, std::__1::allocator<ccPoint3D>> const&)` | 6 | Medium |
| `ccCoordinateSource_Vec::ccCoordinateSource_Vec(std::__1::vector<ccPoint3D, std::__1::allocator<ccPoint3D>> const&)` | 6 | Medium |
| `ccCoordinateSource_Vec::ccCoordinateSource_Vec(std::__1::vector<ccPoint3D, std::__1::allocator<ccPoint3D>>&)` | 7 | Medium |
| `ccCoordinateSource_Vec::ccCoordinateSource_Vec(std::__1::vector<ccPoint3D, std::__1::allocator<ccPoint3D>>&)` | 7 | Medium |
| `ccCoordinateSource_Vec::~ccCoordinateSource_Vec()` | 1 | Trivial/Inline |
| `ccCoordinateSource_Vec::~ccCoordinateSource_Vec()` | 1 | Trivial/Inline |
| `ccCoordinateSource_Vec::GetXY(int) const` | 7 | Medium |
| `ccCoordinateSource_Vec::GetXYZ(int) const` | 5 | Medium |
| `ccCoordinateSource_Vec::SetXY(int, ccPoint2D const&)` | 8 | Medium |
| `ccCoordinateSource_Vec::SetXYZ(int, ccPoint3D const&)` | 9 | Medium |
| `ccCoordinateSource_Vec::GetNA() const` | 8 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccCoordinateSource_Vec::SetXYZ(int, ccPoint3D const&)`

- **符号原名**：`__ZN22ccCoordinateSource_Vec6SetXYZEiRK9ccPoint3D`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
000000000038368c	ldr	x8, [x0, #0x8]
0000000000383690	ldr	x8, [x8]
0000000000383694	mov	w9, #0x18
0000000000383698	smaddl	x8, w1, w9, x8
000000000038369c	ldr	q0, [x2]
00000000003836a0	str	q0, [x8]
00000000003836a4	ldr	d0, [x2, #0x10]
00000000003836a8	str	d0, [x8, #0x10]
00000000003836ac	ret
```

### `ccCoordinateSource_Vec::SetXY(int, ccPoint2D const&)`

- **符号原名**：`__ZN22ccCoordinateSource_Vec5SetXYEiRK9ccPoint2D`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
000000000038366c	ldr	x8, [x0, #0x8]
0000000000383670	ldr	x8, [x8]
0000000000383674	mov	w9, #0x18
0000000000383678	smaddl	x8, w1, w9, x8
000000000038367c	ldr	q0, [x2]
0000000000383680	str	q0, [x8]
0000000000383684	str	xzr, [x8, #0x10]
0000000000383688	ret
```

### `ccCoordinateSource_Vec::GetNA() const`

- **符号原名**：`__ZNK22ccCoordinateSource_Vec5GetNAEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
00000000003836b0	ldr	x8, [x0, #0x8]
00000000003836b4	ldp	x8, x9, [x8]
00000000003836b8	sub	x8, x9, x8
00000000003836bc	lsr	x8, x8, #3
00000000003836c0	mov	w9, #0xaaab
00000000003836c4	movk	w9, #0xaaaa, lsl #16
00000000003836c8	mul	w0, w8, w9
00000000003836cc	ret
```

### `ccCoordinateSource_Vec::ccCoordinateSource_Vec(std::__1::vector<ccPoint3D, std::__1::allocator<ccPoint3D>>&)`

- **符号原名**：`__ZN22ccCoordinateSource_VecC2ERNSt3__16vectorI9ccPoint3DNS0_9allocatorIS2_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
0000000000382da4	adrp	x8, 1605 ; 0x9c7000
0000000000382da8	add	x8, x8, #0x3a8
0000000000382dac	add	x8, x8, #0x10
0000000000382db0	stp	x8, x1, [x0]
0000000000382db4	mov	w8, #0x1
0000000000382db8	strb	w8, [x0, #0x10]
0000000000382dbc	ret
```

### `ccCoordinateSource_Vec::ccCoordinateSource_Vec(std::__1::vector<ccPoint3D, std::__1::allocator<ccPoint3D>>&)`

- **符号原名**：`__ZN22ccCoordinateSource_VecC1ERNSt3__16vectorI9ccPoint3DNS0_9allocatorIS2_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
0000000000382dc0	adrp	x8, 1605 ; 0x9c7000
0000000000382dc4	add	x8, x8, #0x3a8
0000000000382dc8	add	x8, x8, #0x10
0000000000382dcc	stp	x8, x1, [x0]
0000000000382dd0	mov	w8, #0x1
0000000000382dd4	strb	w8, [x0, #0x10]
0000000000382dd8	ret
```

### `ccCoordinateSource_Vec::GetXY(int) const`

- **符号原名**：`__ZNK22ccCoordinateSource_Vec5GetXYEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
000000000038363c	ldr	x9, [x0, #0x8]
0000000000383640	ldr	x9, [x9]
0000000000383644	mov	w10, #0x18
0000000000383648	smull	x10, w1, w10
000000000038364c	ldr	q0, [x9, x10]
0000000000383650	str	q0, [x8]
0000000000383654	ret
```

### `ccCoordinateSource_Vec::ccCoordinateSource_Vec(std::__1::vector<ccPoint3D, std::__1::allocator<ccPoint3D>> const&)`

- **符号原名**：`__ZN22ccCoordinateSource_VecC2ERKNSt3__16vectorI9ccPoint3DNS0_9allocatorIS2_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：6 行

```asm
0000000000382d74	adrp	x8, 1605 ; 0x9c7000
0000000000382d78	add	x8, x8, #0x3a8
0000000000382d7c	add	x8, x8, #0x10
0000000000382d80	stp	x8, x1, [x0]
0000000000382d84	strb	wzr, [x0, #0x10]
0000000000382d88	ret
```

### `ccCoordinateSource_Vec::ccCoordinateSource_Vec(std::__1::vector<ccPoint3D, std::__1::allocator<ccPoint3D>> const&)`

- **符号原名**：`__ZN22ccCoordinateSource_VecC1ERKNSt3__16vectorI9ccPoint3DNS0_9allocatorIS2_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：6 行

```asm
0000000000382d8c	adrp	x8, 1605 ; 0x9c7000
0000000000382d90	add	x8, x8, #0x3a8
0000000000382d94	add	x8, x8, #0x10
0000000000382d98	stp	x8, x1, [x0]
0000000000382d9c	strb	wzr, [x0, #0x10]
0000000000382da0	ret
```

### `ccCoordinateSource_Vec::GetXYZ(int) const`

- **符号原名**：`__ZNK22ccCoordinateSource_Vec6GetXYZEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000383658	ldr	x8, [x0, #0x8]
000000000038365c	ldr	x8, [x8]
0000000000383660	mov	w9, #0x18
0000000000383664	smaddl	x0, w1, w9, x8
0000000000383668	ret
```

