# 类反汇编规范：`ChmAtom`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ChmAtom::~ChmAtom()` | 28 | Medium |
| `ChmAtom::~ChmAtom()` | 1 | Trivial/Inline |
| `ChmAtom::UsesProperties() const` | 29 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ChmAtom::UsesProperties() const`

- **符号原名**：`__ZNK7ChmAtom14UsesPropertiesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
00000000004bff7c	ldrh	w8, [x0, #0x2c]
00000000004bff80	cbnz	w8, 0x4bffd8
00000000004bff84	ldrb	w8, [x0, #0x2e]
00000000004bff88	cbnz	w8, 0x4bffd8
00000000004bff8c	ldrb	w8, [x0, #0x2f]
00000000004bff90	cbnz	w8, 0x4bffd8
00000000004bff94	ldrb	w8, [x0, #0x30]
00000000004bff98	cmp	w8, #0x2
00000000004bff9c	b.ne	0x4bffd8
00000000004bffa0	ldrb	w8, [x0, #0x31]
00000000004bffa4	cbnz	w8, 0x4bffd8
00000000004bffa8	ldrb	w8, [x0, #0x32]
00000000004bffac	cbnz	w8, 0x4bffd8
00000000004bffb0	ldrb	w8, [x0, #0x33]
00000000004bffb4	cbnz	w8, 0x4bffd8
00000000004bffb8	ldrb	w8, [x0, #0x34]
00000000004bffbc	cbnz	w8, 0x4bffd8
00000000004bffc0	ldrb	w8, [x0, #0x35]
00000000004bffc4	cbnz	w8, 0x4bffd8
00000000004bffc8	ldrb	w8, [x0, #0x36]
00000000004bffcc	cbnz	w8, 0x4bffd8
00000000004bffd0	ldrb	w8, [x0, #0x37]
00000000004bffd4	cbz	w8, 0x4bffe0
00000000004bffd8	mov	w0, #0x1
00000000004bffdc	ret
00000000004bffe0	ldrb	w8, [x0, #0x38]
00000000004bffe4	cmp	w8, #0x0
00000000004bffe8	cset	w0, ne
00000000004bffec	ret
```

### `ChmAtom::~ChmAtom()`

- **符号原名**：`__ZN7ChmAtomD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000001271c0	stp	x20, x19, [sp, #-0x20]!
00000000001271c4	stp	x29, x30, [sp, #0x10]
00000000001271c8	add	x29, sp, #0x10
00000000001271cc	mov	x19, x0
00000000001271d0	ldr	x20, [x0, #0x20]
00000000001271d4	cbz	x20, 0x127210
00000000001271d8	ldrsb	w8, [x20, #0x6f]
00000000001271dc	tbz	w8, #0x1f, 0x1271e8
00000000001271e0	ldr	x0, [x20, #0x58]
00000000001271e4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001271e8	ldr	x0, [x20, #0x40]
00000000001271ec	cbz	x0, 0x1271f8
00000000001271f0	str	x0, [x20, #0x48]
00000000001271f4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001271f8	ldr	x0, [x20, #0x28]
00000000001271fc	cbz	x0, 0x127208
0000000000127200	str	x0, [x20, #0x30]
0000000000127204	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000127208	mov	x0, x20
000000000012720c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000127210	ldrsb	w8, [x19, #0x1f]
0000000000127214	tbz	w8, #0x1f, 0x127220
0000000000127218	ldr	x0, [x19, #0x8]
000000000012721c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000127220	mov	x0, x19
0000000000127224	ldp	x29, x30, [sp, #0x10]
0000000000127228	ldp	x20, x19, [sp], #0x20
000000000012722c	ret
```

