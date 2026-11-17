# 类反汇编规范：`UndoMovePlanarObject`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoMovePlanarObject::UndoMovePlanarObject(CDPlanarObject*, int)` | 36 | Complex |
| `UndoMovePlanarObject::UndoMovePlanarObject(CDPlanarObject*, int)` | 1 | Trivial/Inline |
| `UndoMovePlanarObject::Perform()` | 44 | Complex |
| `UndoMovePlanarObject::~UndoMovePlanarObject()` | 1 | Trivial/Inline |
| `UndoMovePlanarObject::~UndoMovePlanarObject()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoMovePlanarObject::Perform()`

- **符号原名**：`__ZN20UndoMovePlanarObject7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：44 行

```asm
000000000020c5b0	stp	x20, x19, [sp, #-0x20]!
000000000020c5b4	stp	x29, x30, [sp, #0x10]
000000000020c5b8	add	x29, sp, #0x10
000000000020c5bc	mov	x19, x0
000000000020c5c0	mov	w0, #0x68
000000000020c5c4	bl	0x5759bc ; symbol stub for: __Znwm
000000000020c5c8	mov	x20, x0
000000000020c5cc	ldr	x1, [x19, #0x18]
000000000020c5d0	ldr	w2, [x19, #0x8]
000000000020c5d4	bl	__ZN20UndoMovePlanarObjectC2EP14CDPlanarObjecti
000000000020c5d8	mov	x0, x19
000000000020c5dc	mov	x1, x20
000000000020c5e0	mov	w2, #0x1
000000000020c5e4	bl	__ZN11UndoCommand12UndoByObjectEPS_b
000000000020c5e8	ldr	x0, [x19, #0x18]
000000000020c5ec	add	x1, x19, #0x20
000000000020c5f0	ldr	x8, [x0]
000000000020c5f4	ldr	x8, [x8, #0x468]
000000000020c5f8	blr	x8
000000000020c5fc	ldr	x0, [x19, #0x18]
000000000020c600	add	x1, x19, #0x38
000000000020c604	ldr	x8, [x0]
000000000020c608	ldr	x8, [x8, #0x470]
000000000020c60c	blr	x8
000000000020c610	ldr	x0, [x19, #0x18]
000000000020c614	add	x1, x19, #0x50
000000000020c618	ldr	x8, [x0]
000000000020c61c	ldr	x8, [x8, #0x478]
000000000020c620	blr	x8
000000000020c624	ldr	x0, [x19, #0x18]
000000000020c628	ldr	x8, [x0]
000000000020c62c	ldr	x8, [x8, #0x348]
000000000020c630	blr	x8
000000000020c634	ldr	x0, [x19, #0x18]
000000000020c638	ldr	x8, [x0]
000000000020c63c	ldr	x1, [x8, #0xb0]
000000000020c640	ldp	x29, x30, [sp, #0x10]
000000000020c644	ldp	x20, x19, [sp], #0x20
000000000020c648	br	x1
000000000020c64c	mov	x19, x0
000000000020c650	mov	x0, x20
000000000020c654	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020c658	mov	x0, x19
000000000020c65c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoMovePlanarObject::UndoMovePlanarObject(CDPlanarObject*, int)`

- **符号原名**：`__ZN20UndoMovePlanarObjectC2EP14CDPlanarObjecti`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
000000000020c51c	stp	x20, x19, [sp, #-0x20]!
000000000020c520	stp	x29, x30, [sp, #0x10]
000000000020c524	add	x29, sp, #0x10
000000000020c528	mov	x20, x1
000000000020c52c	mov	x19, x0
000000000020c530	ldr	x8, [x1, #0x70]
000000000020c534	ldr	x1, [x8, #0x8]
000000000020c538	bl	__ZN11UndoCommandC2EP11DocumentMaci
000000000020c53c	adrp	x8, 1160 ; 0x694000
000000000020c540	add	x8, x8, #0x2d0
000000000020c544	str	x8, [x0]
000000000020c548	str	x20, [x0, #0x18]
000000000020c54c	add	x8, x0, #0x20
000000000020c550	ldr	x9, [x20]
000000000020c554	ldr	x9, [x9, #0x440]
000000000020c558	mov	x0, x20
000000000020c55c	blr	x9
000000000020c560	add	x8, x19, #0x38
000000000020c564	ldr	x9, [x20]
000000000020c568	ldr	x9, [x9, #0x448]
000000000020c56c	mov	x0, x20
000000000020c570	blr	x9
000000000020c574	add	x8, x19, #0x50
000000000020c578	ldr	x9, [x20]
000000000020c57c	ldr	x9, [x9, #0x450]
000000000020c580	mov	x0, x20
000000000020c584	blr	x9
000000000020c588	mov	x0, x19
000000000020c58c	ldp	x29, x30, [sp, #0x10]
000000000020c590	ldp	x20, x19, [sp], #0x20
000000000020c594	ret
000000000020c598	mov	x20, x0
000000000020c59c	mov	x0, x19
000000000020c5a0	bl	__ZN11UndoCommandD2Ev
000000000020c5a4	mov	x0, x20
000000000020c5a8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoMovePlanarObject::~UndoMovePlanarObject()`

- **符号原名**：`__ZN20UndoMovePlanarObjectD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000020ce0c	stp	x29, x30, [sp, #-0x10]!
000000000020ce10	mov	x29, sp
000000000020ce14	bl	__ZN11UndoCommandD2Ev
000000000020ce18	ldp	x29, x30, [sp], #0x10
000000000020ce1c	b	0x5759a4 ; symbol stub for: __ZdlPv
```

