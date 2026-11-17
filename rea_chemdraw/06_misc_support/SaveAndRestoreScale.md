# 类反汇编规范：`SaveAndRestoreScale`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SaveAndRestoreScale::SaveAndRestoreScale(Page*)` | 12 | Medium |
| `SaveAndRestoreScale::SaveAndRestoreScale(Page*)` | 12 | Medium |
| `SaveAndRestoreScale::Release()` | 19 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SaveAndRestoreScale::Release()`

- **符号原名**：`__ZN19SaveAndRestoreScale7ReleaseEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
00000000003d01c8	stp	x20, x19, [sp, #-0x20]!
00000000003d01cc	stp	x29, x30, [sp, #0x10]
00000000003d01d0	add	x29, sp, #0x10
00000000003d01d4	ldrb	w8, [x0, #0x28]
00000000003d01d8	cbz	w8, 0x3d0208
00000000003d01dc	mov	x19, x0
00000000003d01e0	ldr	x0, [x0, #0x8]
00000000003d01e4	ldr	d0, [x19]
00000000003d01e8	bl	__ZN4Page11ChangeScaleEd
00000000003d01ec	ldr	x8, [x19, #0x8]
00000000003d01f0	ldr	x8, [x8, #0x2b0]
00000000003d01f4	ldr	q0, [x19, #0x10]
00000000003d01f8	str	q0, [x8, #0x20]
00000000003d01fc	ldr	d0, [x19, #0x20]
00000000003d0200	str	d0, [x8, #0x30]
00000000003d0204	strb	wzr, [x19, #0x28]
00000000003d0208	ldp	x29, x30, [sp, #0x10]
00000000003d020c	ldp	x20, x19, [sp], #0x20
00000000003d0210	ret
```

### `SaveAndRestoreScale::SaveAndRestoreScale(Page*)`

- **符号原名**：`__ZN19SaveAndRestoreScaleC2EP4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
00000000003d0168	stp	xzr, xzr, [x0, #0x18]
00000000003d016c	mov	w8, #0x1
00000000003d0170	strb	w8, [x0, #0x28]
00000000003d0174	stp	x1, xzr, [x0, #0x8]
00000000003d0178	ldr	x8, [x1, #0x2b0]
00000000003d017c	ldr	d0, [x8, #0x8]
00000000003d0180	str	d0, [x0]
00000000003d0184	ldr	d0, [x8, #0x30]
00000000003d0188	ldr	q1, [x8, #0x20]
00000000003d018c	str	q1, [x0, #0x10]
00000000003d0190	str	d0, [x0, #0x20]
00000000003d0194	ret
```

### `SaveAndRestoreScale::SaveAndRestoreScale(Page*)`

- **符号原名**：`__ZN19SaveAndRestoreScaleC1EP4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
00000000003d0198	stp	xzr, xzr, [x0, #0x18]
00000000003d019c	mov	w8, #0x1
00000000003d01a0	strb	w8, [x0, #0x28]
00000000003d01a4	stp	x1, xzr, [x0, #0x8]
00000000003d01a8	ldr	x8, [x1, #0x2b0]
00000000003d01ac	ldr	d0, [x8, #0x8]
00000000003d01b0	str	d0, [x0]
00000000003d01b4	ldr	d0, [x8, #0x30]
00000000003d01b8	ldr	q1, [x8, #0x20]
00000000003d01bc	str	q1, [x0, #0x10]
00000000003d01c0	str	d0, [x0, #0x20]
00000000003d01c4	ret
```

