# 类反汇编规范：`TLCLane`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `TLCLane::TLCLane(CDTLCPlate*, int)` | 8 | Medium |
| `TLCLane::TLCLane(CDTLCPlate*, int)` | 8 | Medium |
| `TLCLane::TLCLane(TLCLane const&)` | 8 | Medium |
| `TLCLane::TLCLane(TLCLane const&)` | 8 | Medium |
| `TLCLane::DrawGraphics(CwPortBase&, cs::PointTemplate3D<double> const&) const` | 46 | Complex |
| `TLCLane::~TLCLane()` | 1 | Trivial/Inline |
| `TLCLane::~TLCLane()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `TLCLane::DrawGraphics(CwPortBase&, cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK7TLCLane12DrawGraphicsER10CwPortBaseRKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：46 行

```asm
0000000000194bb0	sub	sp, sp, #0x80
0000000000194bb4	stp	x22, x21, [sp, #0x50]
0000000000194bb8	stp	x20, x19, [sp, #0x60]
0000000000194bbc	stp	x29, x30, [sp, #0x70]
0000000000194bc0	add	x29, sp, #0x70
0000000000194bc4	ldrb	w8, [x0, #0x28]
0000000000194bc8	cbz	w8, 0x194c54
0000000000194bcc	mov	x19, x2
0000000000194bd0	mov	x20, x1
0000000000194bd4	mov	x21, x0
0000000000194bd8	ldr	x0, [x0, #0x30]
0000000000194bdc	add	x8, sp, #0x38
0000000000194be0	bl	__ZNK11CDPlateBase13GetLaneVectorEv
0000000000194be4	ldr	x0, [x21, #0x30]
0000000000194be8	bl	__ZNK8CDObject8GetScaleEv
0000000000194bec	mov	x22, x0
0000000000194bf0	ldp	d0, d1, [x19]
0000000000194bf4	ldp	d2, d3, [sp, #0x38]
0000000000194bf8	fsub	d4, d0, d2
0000000000194bfc	fsub	d5, d1, d3
0000000000194c00	ldr	d6, [x19, #0x10]
0000000000194c04	ldr	d7, [sp, #0x48]
0000000000194c08	fsub	d16, d6, d7
0000000000194c0c	stp	d4, d5, [sp, #0x20]
0000000000194c10	str	d16, [sp, #0x30]
0000000000194c14	fadd	d0, d0, d2
0000000000194c18	fadd	d1, d1, d3
0000000000194c1c	fadd	d2, d6, d7
0000000000194c20	stp	d0, d1, [sp, #0x8]
0000000000194c24	str	d2, [sp, #0x18]
0000000000194c28	ldr	x0, [x21, #0x30]
0000000000194c2c	bl	__ZNK8CDObject14GetPropLineWidEv
0000000000194c30	add	x2, sp, #0x20
0000000000194c34	add	x3, sp, #0x8
0000000000194c38	mov	x0, x22
0000000000194c3c	mov	x1, x20
0000000000194c40	bl	__Z12DrawPolyLineP8DocScaleR10CwPortBaseRKN2cs15PointTemplate3DIdEES7_d
0000000000194c44	mov	x0, x21
0000000000194c48	mov	x1, x20
0000000000194c4c	mov	x2, x19
0000000000194c50	bl	__ZNK9PlateLane12DrawGraphicsER10CwPortBaseRKN2cs15PointTemplate3DIdEE
0000000000194c54	ldp	x29, x30, [sp, #0x70]
0000000000194c58	ldp	x20, x19, [sp, #0x60]
0000000000194c5c	ldp	x22, x21, [sp, #0x50]
0000000000194c60	add	sp, sp, #0x80
0000000000194c64	ret
```

### `TLCLane::TLCLane(CDTLCPlate*, int)`

- **符号原名**：`__ZN7TLCLaneC2EP10CDTLCPlatei`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
0000000000194b30	stp	x29, x30, [sp, #-0x10]!
0000000000194b34	mov	x29, sp
0000000000194b38	bl	__ZN9PlateLaneC2EP11CDPlateBasei
0000000000194b3c	adrp	x8, 1269 ; 0x689000
0000000000194b40	add	x8, x8, #0x890
0000000000194b44	str	x8, [x0]
0000000000194b48	ldp	x29, x30, [sp], #0x10
0000000000194b4c	ret
```

### `TLCLane::TLCLane(CDTLCPlate*, int)`

- **符号原名**：`__ZN7TLCLaneC1EP10CDTLCPlatei`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
0000000000194b50	stp	x29, x30, [sp, #-0x10]!
0000000000194b54	mov	x29, sp
0000000000194b58	bl	__ZN9PlateLaneC2EP11CDPlateBasei
0000000000194b5c	adrp	x8, 1269 ; 0x689000
0000000000194b60	add	x8, x8, #0x890
0000000000194b64	str	x8, [x0]
0000000000194b68	ldp	x29, x30, [sp], #0x10
0000000000194b6c	ret
```

### `TLCLane::TLCLane(TLCLane const&)`

- **符号原名**：`__ZN7TLCLaneC2ERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
0000000000194b70	stp	x29, x30, [sp, #-0x10]!
0000000000194b74	mov	x29, sp
0000000000194b78	bl	__ZN9PlateLaneC2ERKS_
0000000000194b7c	adrp	x8, 1269 ; 0x689000
0000000000194b80	add	x8, x8, #0x890
0000000000194b84	str	x8, [x0]
0000000000194b88	ldp	x29, x30, [sp], #0x10
0000000000194b8c	ret
```

### `TLCLane::TLCLane(TLCLane const&)`

- **符号原名**：`__ZN7TLCLaneC1ERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
0000000000194b90	stp	x29, x30, [sp, #-0x10]!
0000000000194b94	mov	x29, sp
0000000000194b98	bl	__ZN9PlateLaneC2ERKS_
0000000000194b9c	adrp	x8, 1269 ; 0x689000
0000000000194ba0	add	x8, x8, #0x890
0000000000194ba4	str	x8, [x0]
0000000000194ba8	ldp	x29, x30, [sp], #0x10
0000000000194bac	ret
```

### `TLCLane::~TLCLane()`

- **符号原名**：`__ZN7TLCLaneD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000194cdc	stp	x29, x30, [sp, #-0x10]!
0000000000194ce0	mov	x29, sp
0000000000194ce4	bl	__ZN9PlateLaneD2Ev
0000000000194ce8	ldp	x29, x30, [sp], #0x10
0000000000194cec	b	0x5759a4 ; symbol stub for: __ZdlPv
```

