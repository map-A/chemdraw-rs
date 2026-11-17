# 类反汇编规范：`AbasHitMapPerComponent`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `AbasHitMapPerComponent::GetInvolvedAtoms_T() const` | 29 | Medium |
| `AbasHitMapPerComponent::GetInvolvedBonds_T() const` | 29 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `AbasHitMapPerComponent::GetInvolvedAtoms_T() const`

- **符号原名**：`__ZNK22AbasHitMapPerComponent18GetInvolvedAtoms_TEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
0000000000606c84	stp	x22, x21, [sp, #-0x30]!
0000000000606c88	stp	x20, x19, [sp, #0x10]
0000000000606c8c	stp	x29, x30, [sp, #0x20]
0000000000606c90	add	x29, sp, #0x20
0000000000606c94	mov	x20, x0
0000000000606c98	mov	x19, x8
0000000000606c9c	mov	x0, x8
0000000000606ca0	mov	w1, #-0x1
0000000000606ca4	bl	__ZN5ccSetC1Ei
0000000000606ca8	ldr	x21, [x20]
0000000000606cac	ldr	x8, [x20, #0x8]
0000000000606cb0	cmp	x21, x8
0000000000606cb4	b.eq	0x606cd4
0000000000606cb8	mov	x0, x21
0000000000606cbc	bl	__ZNK10AbasHitMap18GetInvolvedAtoms_TEv
0000000000606cc0	mov	x1, x0
0000000000606cc4	mov	x0, x19
0000000000606cc8	bl	__ZN5ccSetpLERKS_
0000000000606ccc	add	x21, x21, #0x178
0000000000606cd0	b	0x606cac
0000000000606cd4	ldp	x29, x30, [sp, #0x20]
0000000000606cd8	ldp	x20, x19, [sp, #0x10]
0000000000606cdc	ldp	x22, x21, [sp], #0x30
0000000000606ce0	ret
0000000000606ce4	mov	x20, x0
0000000000606ce8	mov	x0, x19
0000000000606cec	bl	__ZN5ccSetD1Ev
0000000000606cf0	mov	x0, x20
0000000000606cf4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `AbasHitMapPerComponent::GetInvolvedBonds_T() const`

- **符号原名**：`__ZNK22AbasHitMapPerComponent18GetInvolvedBonds_TEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
0000000000606da8	stp	x22, x21, [sp, #-0x30]!
0000000000606dac	stp	x20, x19, [sp, #0x10]
0000000000606db0	stp	x29, x30, [sp, #0x20]
0000000000606db4	add	x29, sp, #0x20
0000000000606db8	mov	x20, x0
0000000000606dbc	mov	x19, x8
0000000000606dc0	mov	x0, x8
0000000000606dc4	mov	w1, #-0x1
0000000000606dc8	bl	__ZN5ccSetC1Ei
0000000000606dcc	ldr	x21, [x20]
0000000000606dd0	ldr	x8, [x20, #0x8]
0000000000606dd4	cmp	x21, x8
0000000000606dd8	b.eq	0x606df8
0000000000606ddc	mov	x0, x21
0000000000606de0	bl	__ZNK10AbasHitMap18GetInvolvedBonds_TEv
0000000000606de4	mov	x1, x0
0000000000606de8	mov	x0, x19
0000000000606dec	bl	__ZN5ccSetpLERKS_
0000000000606df0	add	x21, x21, #0x178
0000000000606df4	b	0x606dd0
0000000000606df8	ldp	x29, x30, [sp, #0x20]
0000000000606dfc	ldp	x20, x19, [sp, #0x10]
0000000000606e00	ldp	x22, x21, [sp], #0x30
0000000000606e04	ret
0000000000606e08	mov	x20, x0
0000000000606e0c	mov	x0, x19
0000000000606e10	bl	__ZN5ccSetD1Ev
0000000000606e14	mov	x0, x20
0000000000606e18	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

