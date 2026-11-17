# 类反汇编规范：`CDXUnknownObject`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXUnknownObject::Clone() const` | 23 | Medium |
| `CDXUnknownObject::XMLObjectName() const` | 4 | Trivial/Inline |
| `CDXUnknownObject::~CDXUnknownObject()` | 1 | Trivial/Inline |
| `CDXUnknownObject::~CDXUnknownObject()` | 5 | Medium |
| `CDXUnknownObject::GetTag() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXUnknownObject::Clone() const`

- **符号原名**：`__ZNK16CDXUnknownObject5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
00000000006934b0	stp	x20, x19, [sp, #-0x20]!
00000000006934b4	stp	x29, x30, [sp, #0x10]
00000000006934b8	add	x29, sp, #0x10
00000000006934bc	mov	x19, x0
00000000006934c0	mov	w0, #0x38
00000000006934c4	bl	0x889298 ; symbol stub for: __Znwm
00000000006934c8	mov	x20, x0
00000000006934cc	mov	x1, x19
00000000006934d0	bl	__ZN9CDXObjectC2ERKS_
00000000006934d4	adrp	x8, 834 ; 0x9d5000
00000000006934d8	add	x8, x8, #0x348
00000000006934dc	str	x8, [x20]
00000000006934e0	ldrh	w8, [x19, #0x30]
00000000006934e4	strh	w8, [x20, #0x30]
00000000006934e8	mov	x0, x20
00000000006934ec	ldp	x29, x30, [sp, #0x10]
00000000006934f0	ldp	x20, x19, [sp], #0x20
00000000006934f4	ret
00000000006934f8	mov	x19, x0
00000000006934fc	mov	x0, x20
0000000000693500	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000693504	mov	x0, x19
0000000000693508	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXUnknownObject::~CDXUnknownObject()`

- **符号原名**：`__ZN16CDXUnknownObjectD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000069b3c4	stp	x29, x30, [sp, #-0x10]!
000000000069b3c8	mov	x29, sp
000000000069b3cc	bl	__ZN9CDXObjectD2Ev
000000000069b3d0	ldp	x29, x30, [sp], #0x10
000000000069b3d4	b	0x889280 ; symbol stub for: __ZdlPv
```

