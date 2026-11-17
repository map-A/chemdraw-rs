# 类反汇编规范：`DeferUpdate`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `DeferUpdate::DeferUpdate(DocumentBase*)` | 10 | Medium |
| `DeferUpdate::DeferUpdate(DocumentBase*)` | 10 | Medium |
| `DeferUpdate::~DeferUpdate()` | 36 | Complex |
| `DeferUpdate::~DeferUpdate()` | 1 | Trivial/Inline |
| `DeferUpdate::~DeferUpdate()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `DeferUpdate::~DeferUpdate()`

- **符号原名**：`__ZN11DeferUpdateD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
000000000013a190	stp	x20, x19, [sp, #-0x20]!
000000000013a194	stp	x29, x30, [sp, #0x10]
000000000013a198	add	x29, sp, #0x10
000000000013a19c	mov	x19, x0
000000000013a1a0	adrp	x8, 1355 ; 0x685000
000000000013a1a4	add	x8, x8, #0x128
000000000013a1a8	str	x8, [x0]
000000000013a1ac	adrp	x8, 1490 ; 0x70c000
000000000013a1b0	add	x8, x8, #0x768
000000000013a1b4	ldrsh	w8, [x8]
000000000013a1b8	cmp	w8, #0x1
000000000013a1bc	b.gt	0x13a1ec
000000000013a1c0	ldr	x0, [x19, #0x10]
000000000013a1c4	cbz	x0, 0x13a1ec
000000000013a1c8	ldr	x8, [x0]
000000000013a1cc	ldr	x8, [x8, #0x120]
000000000013a1d0	blr	x8
000000000013a1d4	ldr	x8, [x19, #0x10]
000000000013a1d8	ldr	x0, [x8, #0x268]
000000000013a1dc	cbz	x0, 0x13a1ec
000000000013a1e0	ldr	x8, [x0]
000000000013a1e4	ldr	x8, [x8, #0xa8]
000000000013a1e8	blr	x8
000000000013a1ec	adrp	x8, 1355 ; 0x685000
000000000013a1f0	add	x8, x8, #0x170
000000000013a1f4	add	x8, x8, #0x10
000000000013a1f8	str	x8, [x19]
000000000013a1fc	ldr	x8, [x19, #0x8]
000000000013a200	ldrh	w9, [x8]
000000000013a204	sub	w9, w9, #0x1
000000000013a208	strh	w9, [x8]
000000000013a20c	mov	x0, x19
000000000013a210	ldp	x29, x30, [sp, #0x10]
000000000013a214	ldp	x20, x19, [sp], #0x20
000000000013a218	ret
000000000013a21c	bl	___clang_call_terminate
```

### `DeferUpdate::DeferUpdate(DocumentBase*)`

- **符号原名**：`__ZN11DeferUpdateC2EP12DocumentBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
000000000013a140	adrp	x8, 1490 ; 0x70c000
000000000013a144	add	x8, x8, #0x768
000000000013a148	ldrh	w9, [x8]
000000000013a14c	add	w9, w9, #0x1
000000000013a150	strh	w9, [x8]
000000000013a154	adrp	x9, 1355 ; 0x685000
000000000013a158	add	x9, x9, #0x128
000000000013a15c	stp	x9, x8, [x0]
000000000013a160	str	x1, [x0, #0x10]
000000000013a164	ret
```

### `DeferUpdate::DeferUpdate(DocumentBase*)`

- **符号原名**：`__ZN11DeferUpdateC1EP12DocumentBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
000000000013a168	adrp	x8, 1490 ; 0x70c000
000000000013a16c	add	x8, x8, #0x768
000000000013a170	ldrh	w9, [x8]
000000000013a174	add	w9, w9, #0x1
000000000013a178	strh	w9, [x8]
000000000013a17c	adrp	x9, 1355 ; 0x685000
000000000013a180	add	x9, x9, #0x128
000000000013a184	stp	x9, x8, [x0]
000000000013a188	str	x1, [x0, #0x10]
000000000013a18c	ret
```

### `DeferUpdate::~DeferUpdate()`

- **符号原名**：`__ZN11DeferUpdateD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000013a224	stp	x29, x30, [sp, #-0x10]!
000000000013a228	mov	x29, sp
000000000013a22c	bl	__ZN11DeferUpdateD2Ev
000000000013a230	ldp	x29, x30, [sp], #0x10
000000000013a234	b	0x5759a4 ; symbol stub for: __ZdlPv
```

