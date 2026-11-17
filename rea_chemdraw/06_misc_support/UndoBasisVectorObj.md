# 类反汇编规范：`UndoBasisVectorObj`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoBasisVectorObj::UndoBasisVectorObj(CDBasisVector*)` | 34 | Complex |
| `UndoBasisVectorObj::UndoBasisVectorObj(CDBasisVector*)` | 1 | Trivial/Inline |
| `UndoBasisVectorObj::~UndoBasisVectorObj()` | 1 | Trivial/Inline |
| `UndoBasisVectorObj::~UndoBasisVectorObj()` | 5 | Medium |
| `UndoBasisVectorObj::Perform()` | 13 | Medium |
| `UndoBasisVectorObj::~UndoBasisVectorObj()` | 16 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoBasisVectorObj::UndoBasisVectorObj(CDBasisVector*)`

- **符号原名**：`__ZN18UndoBasisVectorObjC2EP13CDBasisVector`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
0000000000210adc	stp	x20, x19, [sp, #-0x20]!
0000000000210ae0	stp	x29, x30, [sp, #0x10]
0000000000210ae4	add	x29, sp, #0x10
0000000000210ae8	mov	x20, x1
0000000000210aec	mov	x19, x0
0000000000210af0	ldr	x8, [x1]
0000000000210af4	ldr	x8, [x8, #0x18]
0000000000210af8	mov	x0, x1
0000000000210afc	blr	x8
0000000000210b00	ldr	x8, [x0, #0x70]
0000000000210b04	ldr	x1, [x8, #0x8]
0000000000210b08	mov	x0, x19
0000000000210b0c	mov	w2, #0xcf
0000000000210b10	bl	__ZN11UndoCommandC2EP11DocumentMaci
0000000000210b14	adrp	x8, 1156 ; 0x694000
0000000000210b18	add	x8, x8, #0x478
0000000000210b1c	add	x8, x8, #0x10
0000000000210b20	str	x8, [x19]
0000000000210b24	str	x20, [x19, #0x18]
0000000000210b28	stp	xzr, xzr, [x19, #0x28]
0000000000210b2c	str	xzr, [x0, #0x20]!
0000000000210b30	ldp	x1, x2, [x20, #0x10]
0000000000210b34	sub	x8, x2, x1
0000000000210b38	asr	x3, x8, #3
0000000000210b3c	bl	__ZNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
0000000000210b40	mov	x0, x19
0000000000210b44	ldp	x29, x30, [sp, #0x10]
0000000000210b48	ldp	x20, x19, [sp], #0x20
0000000000210b4c	ret
0000000000210b50	mov	x20, x0
0000000000210b54	mov	x0, x19
0000000000210b58	bl	__ZN11UndoCommandD2Ev
0000000000210b5c	mov	x0, x20
0000000000210b60	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoBasisVectorObj::~UndoBasisVectorObj()`

- **符号原名**：`__ZN18UndoBasisVectorObjD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
0000000000210d84	stp	x20, x19, [sp, #-0x20]!
0000000000210d88	stp	x29, x30, [sp, #0x10]
0000000000210d8c	add	x29, sp, #0x10
0000000000210d90	mov	x19, x0
0000000000210d94	adrp	x8, 1156 ; 0x694000
0000000000210d98	add	x8, x8, #0x478
0000000000210d9c	add	x8, x8, #0x10
0000000000210da0	str	x8, [x0]
0000000000210da4	ldr	x0, [x0, #0x20]
0000000000210da8	cbz	x0, 0x210db4
0000000000210dac	str	x0, [x19, #0x28]
0000000000210db0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000210db4	mov	x0, x19
0000000000210db8	ldp	x29, x30, [sp, #0x10]
0000000000210dbc	ldp	x20, x19, [sp], #0x20
0000000000210dc0	b	__ZN11UndoCommandD2Ev
```

### `UndoBasisVectorObj::Perform()`

- **符号原名**：`__ZN18UndoBasisVectorObj7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
0000000000210d50	stp	x20, x19, [sp, #-0x20]!
0000000000210d54	stp	x29, x30, [sp, #0x10]
0000000000210d58	add	x29, sp, #0x10
0000000000210d5c	mov	x19, x0
0000000000210d60	ldr	x0, [x0, #0x18]
0000000000210d64	add	x1, x19, #0x20
0000000000210d68	ldr	x8, [x0]
0000000000210d6c	ldr	x8, [x8, #0x80]
0000000000210d70	blr	x8
0000000000210d74	str	xzr, [x19, #0x18]
0000000000210d78	ldp	x29, x30, [sp, #0x10]
0000000000210d7c	ldp	x20, x19, [sp], #0x20
0000000000210d80	ret
```

### `UndoBasisVectorObj::~UndoBasisVectorObj()`

- **符号原名**：`__ZN18UndoBasisVectorObjD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000210d3c	stp	x29, x30, [sp, #-0x10]!
0000000000210d40	mov	x29, sp
0000000000210d44	bl	__ZN18UndoBasisVectorObjD2Ev
0000000000210d48	ldp	x29, x30, [sp], #0x10
0000000000210d4c	b	0x5759a4 ; symbol stub for: __ZdlPv
```

