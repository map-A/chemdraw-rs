# 类反汇编规范：`SXAxisTopX`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SXAxisTopX::~SXAxisTopX()` | 16 | Medium |
| `SXAxisTopX::~SXAxisTopX()` | 16 | Medium |
| `SXAxisTopX::IsSecondaryAxis() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SXAxisTopX::~SXAxisTopX()`

- **符号原名**：`__ZN10SXAxisTopXD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
000000000026dc8c	stp	x20, x19, [sp, #-0x20]!
000000000026dc90	stp	x29, x30, [sp, #0x10]
000000000026dc94	add	x29, sp, #0x10
000000000026dc98	mov	x19, x0
000000000026dc9c	adrp	x8, 1053 ; 0x68a000
000000000026dca0	add	x8, x8, #0x630
000000000026dca4	add	x8, x8, #0x10
000000000026dca8	str	x8, [x0]
000000000026dcac	ldrsb	w8, [x0, #0x4f]
000000000026dcb0	tbz	w8, #0x1f, 0x26dcbc
000000000026dcb4	ldr	x0, [x19, #0x38]
000000000026dcb8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000026dcbc	mov	x0, x19
000000000026dcc0	ldp	x29, x30, [sp, #0x10]
000000000026dcc4	ldp	x20, x19, [sp], #0x20
000000000026dcc8	ret
```

### `SXAxisTopX::~SXAxisTopX()`

- **符号原名**：`__ZN10SXAxisTopXD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
000000000026dccc	stp	x20, x19, [sp, #-0x20]!
000000000026dcd0	stp	x29, x30, [sp, #0x10]
000000000026dcd4	add	x29, sp, #0x10
000000000026dcd8	mov	x19, x0
000000000026dcdc	adrp	x8, 1053 ; 0x68a000
000000000026dce0	add	x8, x8, #0x630
000000000026dce4	add	x8, x8, #0x10
000000000026dce8	str	x8, [x0]
000000000026dcec	ldrsb	w8, [x0, #0x4f]
000000000026dcf0	tbz	w8, #0x1f, 0x26dcfc
000000000026dcf4	ldr	x0, [x19, #0x38]
000000000026dcf8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000026dcfc	mov	x0, x19
000000000026dd00	ldp	x29, x30, [sp, #0x10]
000000000026dd04	ldp	x20, x19, [sp], #0x20
000000000026dd08	b	0x5759a4 ; symbol stub for: __ZdlPv
```

