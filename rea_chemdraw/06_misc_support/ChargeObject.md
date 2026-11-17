# 类反汇编规范：`ChargeObject`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ChargeObject::ChargeObject(CDObject const*, CDObject const*, CDXDatumID, short, short, cs::PointTemplate3D<double> const&, bool)` | 30 | Medium |
| `ChargeObject::ChargeObject(CDObject const*, CDObject const*, CDXDatumID, short, short, cs::PointTemplate3D<double> const&, bool)` | 1 | Trivial/Inline |
| `ChargeObject::~ChargeObject()` | 1 | Trivial/Inline |
| `ChargeObject::~ChargeObject()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ChargeObject::ChargeObject(CDObject const*, CDObject const*, CDXDatumID, short, short, cs::PointTemplate3D<double> const&, bool)`

- **符号原名**：`__ZN12ChargeObjectC2EPK8CDObjectS2_10CDXDatumIDssRKN2cs15PointTemplate3DIdEEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
000000000014ac1c	stp	x20, x19, [sp, #-0x20]!
000000000014ac20	stp	x29, x30, [sp, #0x10]
000000000014ac24	add	x29, sp, #0x10
000000000014ac28	mov	x19, x0
000000000014ac2c	adrp	x8, 1340 ; 0x686000
000000000014ac30	add	x8, x8, #0x1c8
000000000014ac34	add	x8, x8, #0x10
000000000014ac38	stp	x8, x1, [x0]
000000000014ac3c	str	x2, [x0, #0x10]
000000000014ac40	str	w3, [x0, #0x18]
000000000014ac44	strh	w4, [x0, #0x1c]
000000000014ac48	strh	w5, [x0, #0x1e]
000000000014ac4c	ldr	q0, [x6]
000000000014ac50	str	q0, [x0, #0x20]
000000000014ac54	ldr	d0, [x6, #0x10]
000000000014ac58	str	d0, [x0, #0x30]
000000000014ac5c	cbz	x1, 0x14ac84
000000000014ac60	cbz	x2, 0x14ac84
000000000014ac64	cbz	w7, 0x14ac84
000000000014ac68	ldr	x8, [x2, #0x30]
000000000014ac6c	cbz	x8, 0x14ac84
000000000014ac70	ldr	x9, [x1]
000000000014ac74	ldr	x9, [x9, #0x1a0]
000000000014ac78	mov	x0, x1
000000000014ac7c	mov	x1, x8
000000000014ac80	blr	x9
000000000014ac84	mov	x0, x19
000000000014ac88	ldp	x29, x30, [sp, #0x10]
000000000014ac8c	ldp	x20, x19, [sp], #0x20
000000000014ac90	ret
```

