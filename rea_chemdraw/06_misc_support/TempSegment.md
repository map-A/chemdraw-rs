# 类反汇编规范：`TempSegment`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `TempSegment::~TempSegment()` | 1 | Trivial/Inline |
| `TempSegment::~TempSegment()` | 5 | Medium |
| `TempSegment::~TempSegment()` | 24 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `TempSegment::~TempSegment()`

- **符号原名**：`__ZN11TempSegmentD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
0000000000398f70	sub	sp, sp, #0x30
0000000000398f74	stp	x20, x19, [sp, #0x10]
0000000000398f78	stp	x29, x30, [sp, #0x20]
0000000000398f7c	add	x29, sp, #0x20
0000000000398f80	mov	x19, x0
0000000000398f84	adrp	x8, 1583 ; 0x9c7000
0000000000398f88	add	x8, x8, #0x8d8
0000000000398f8c	add	x8, x8, #0x10
0000000000398f90	str	x8, [x0]
0000000000398f94	bl	__ZN7Segment9DeleteAllEv
0000000000398f98	adrp	x8, 1579 ; 0x9c3000
0000000000398f9c	add	x8, x8, #0xe10
0000000000398fa0	add	x8, x8, #0x10
0000000000398fa4	mov	x9, x19
0000000000398fa8	str	x8, [x9], #0x18
0000000000398fac	str	x9, [sp, #0x8]
0000000000398fb0	add	x0, sp, #0x8
0000000000398fb4	bl	__ZNSt3__16vectorI9StereoObjNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000398fb8	mov	x0, x19
0000000000398fbc	ldp	x29, x30, [sp, #0x20]
0000000000398fc0	ldp	x20, x19, [sp, #0x10]
0000000000398fc4	add	sp, sp, #0x30
0000000000398fc8	ret
0000000000398fcc	bl	___clang_call_terminate
```

### `TempSegment::~TempSegment()`

- **符号原名**：`__ZN11TempSegmentD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000398f5c	stp	x29, x30, [sp, #-0x10]!
0000000000398f60	mov	x29, sp
0000000000398f64	bl	__ZN11TempSegmentD2Ev
0000000000398f68	ldp	x29, x30, [sp], #0x10
0000000000398f6c	b	0x889280 ; symbol stub for: __ZdlPv
```

