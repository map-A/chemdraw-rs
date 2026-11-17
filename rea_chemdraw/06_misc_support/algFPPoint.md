# 类反汇编规范：`algFPPoint`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `algFPPoint::ComputeProjDistance(unsigned int, algFPPoint*)` | 15 | Medium |
| `algFPPoint::~algFPPoint()` | 1 | Trivial/Inline |
| `algFPPoint::~algFPPoint()` | 5 | Medium |
| `algFPPoint::~algFPPoint()` | 18 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `algFPPoint::~algFPPoint()`

- **符号原名**：`__ZN10algFPPointD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
00000000003a2df4	stp	x20, x19, [sp, #-0x20]!
00000000003a2df8	stp	x29, x30, [sp, #0x10]
00000000003a2dfc	add	x29, sp, #0x10
00000000003a2e00	mov	x19, x0
00000000003a2e04	adrp	x8, 1573 ; 0x9c7000
00000000003a2e08	add	x8, x8, #0x9a0
00000000003a2e0c	add	x8, x8, #0x10
00000000003a2e10	str	x8, [x0]
00000000003a2e14	ldr	x0, [x0, #0x18]
00000000003a2e18	cbz	x0, 0x3a2e20
00000000003a2e1c	bl	0x889274 ; symbol stub for: __ZdaPv
00000000003a2e20	ldr	x0, [x19, #0x8]
00000000003a2e24	cbz	x0, 0x3a2e2c
00000000003a2e28	bl	0x889274 ; symbol stub for: __ZdaPv
00000000003a2e2c	mov	x0, x19
00000000003a2e30	ldp	x29, x30, [sp, #0x10]
00000000003a2e34	ldp	x20, x19, [sp], #0x20
00000000003a2e38	ret
```

### `algFPPoint::ComputeProjDistance(unsigned int, algFPPoint*)`

- **符号原名**：`__ZN10algFPPoint19ComputeProjDistanceEjPS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
00000000003a0c6c	cbz	w1, 0x3a0c9c
00000000003a0c70	ldr	x8, [x0, #0x18]
00000000003a0c74	ldr	x9, [x2, #0x18]
00000000003a0c78	mov	w10, w1
00000000003a0c7c	movi	d0, #0000000000000000
00000000003a0c80	ldr	d1, [x8], #0x8
00000000003a0c84	ldr	d2, [x9], #0x8
00000000003a0c88	fsub	d1, d1, d2
00000000003a0c8c	fmadd	d0, d1, d1, d0
00000000003a0c90	subs	x10, x10, #0x1
00000000003a0c94	b.ne	0x3a0c80
00000000003a0c98	b	0x3a0ca0
00000000003a0c9c	movi	d0, #0000000000000000
00000000003a0ca0	fsqrt	d0, d0
00000000003a0ca4	ret
```

### `algFPPoint::~algFPPoint()`

- **符号原名**：`__ZN10algFPPointD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000003a2de0	stp	x29, x30, [sp, #-0x10]!
00000000003a2de4	mov	x29, sp
00000000003a2de8	bl	__ZN10algFPPointD2Ev
00000000003a2dec	ldp	x29, x30, [sp], #0x10
00000000003a2df0	b	0x889280 ; symbol stub for: __ZdlPv
```

