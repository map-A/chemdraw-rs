# 类反汇编规范：`SXAxisX`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SXAxisX::~SXAxisX()` | 16 | Medium |
| `SXAxisX::~SXAxisX()` | 16 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SXAxisX::~SXAxisX()`

- **符号原名**：`__ZN7SXAxisXD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
000000000026dc0c	stp	x20, x19, [sp, #-0x20]!
000000000026dc10	stp	x29, x30, [sp, #0x10]
000000000026dc14	add	x29, sp, #0x10
000000000026dc18	mov	x19, x0
000000000026dc1c	adrp	x8, 1053 ; 0x68a000
000000000026dc20	add	x8, x8, #0x630
000000000026dc24	add	x8, x8, #0x10
000000000026dc28	str	x8, [x0]
000000000026dc2c	ldrsb	w8, [x0, #0x4f]
000000000026dc30	tbz	w8, #0x1f, 0x26dc3c
000000000026dc34	ldr	x0, [x19, #0x38]
000000000026dc38	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000026dc3c	mov	x0, x19
000000000026dc40	ldp	x29, x30, [sp, #0x10]
000000000026dc44	ldp	x20, x19, [sp], #0x20
000000000026dc48	ret
```

### `SXAxisX::~SXAxisX()`

- **符号原名**：`__ZN7SXAxisXD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
000000000026dc4c	stp	x20, x19, [sp, #-0x20]!
000000000026dc50	stp	x29, x30, [sp, #0x10]
000000000026dc54	add	x29, sp, #0x10
000000000026dc58	mov	x19, x0
000000000026dc5c	adrp	x8, 1053 ; 0x68a000
000000000026dc60	add	x8, x8, #0x630
000000000026dc64	add	x8, x8, #0x10
000000000026dc68	str	x8, [x0]
000000000026dc6c	ldrsb	w8, [x0, #0x4f]
000000000026dc70	tbz	w8, #0x1f, 0x26dc7c
000000000026dc74	ldr	x0, [x19, #0x38]
000000000026dc78	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000026dc7c	mov	x0, x19
000000000026dc80	ldp	x29, x30, [sp, #0x10]
000000000026dc84	ldp	x20, x19, [sp], #0x20
000000000026dc88	b	0x5759a4 ; symbol stub for: __ZdlPv
```

