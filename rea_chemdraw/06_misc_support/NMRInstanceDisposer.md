# 类反汇编规范：`NMRInstanceDisposer`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `NMRInstanceDisposer::~NMRInstanceDisposer()` | 17 | Medium |
| `NMRInstanceDisposer::~NMRInstanceDisposer()` | 17 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `NMRInstanceDisposer::~NMRInstanceDisposer()`

- **符号原名**：`__ZN19NMRInstanceDisposerD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000000c34d8	stp	x20, x19, [sp, #-0x20]!
00000000000c34dc	stp	x29, x30, [sp, #0x10]
00000000000c34e0	add	x29, sp, #0x10
00000000000c34e4	mov	x19, x0
00000000000c34e8	adrp	x8, 1471 ; 0x682000
00000000000c34ec	add	x8, x8, #0x2b0
00000000000c34f0	add	x8, x8, #0x10
00000000000c34f4	str	x8, [x0]
00000000000c34f8	adrp	x20, 1609 ; 0x70c000
00000000000c34fc	ldr	x0, [x20, #0x870]
00000000000c3500	cbz	x0, 0xc350c
00000000000c3504	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c3508	str	xzr, [x20, #0x870]
00000000000c350c	mov	x0, x19
00000000000c3510	ldp	x29, x30, [sp, #0x10]
00000000000c3514	ldp	x20, x19, [sp], #0x20
00000000000c3518	ret
```

### `NMRInstanceDisposer::~NMRInstanceDisposer()`

- **符号原名**：`__ZN19NMRInstanceDisposerD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000000c7098	stp	x20, x19, [sp, #-0x20]!
00000000000c709c	stp	x29, x30, [sp, #0x10]
00000000000c70a0	add	x29, sp, #0x10
00000000000c70a4	mov	x19, x0
00000000000c70a8	adrp	x8, 1467 ; 0x682000
00000000000c70ac	add	x8, x8, #0x2b0
00000000000c70b0	add	x8, x8, #0x10
00000000000c70b4	str	x8, [x0]
00000000000c70b8	adrp	x20, 1605 ; 0x70c000
00000000000c70bc	ldr	x0, [x20, #0x870]
00000000000c70c0	cbz	x0, 0xc70cc
00000000000c70c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c70c8	str	xzr, [x20, #0x870]
00000000000c70cc	mov	x0, x19
00000000000c70d0	ldp	x29, x30, [sp, #0x10]
00000000000c70d4	ldp	x20, x19, [sp], #0x20
00000000000c70d8	b	0x5759a4 ; symbol stub for: __ZdlPv
```

