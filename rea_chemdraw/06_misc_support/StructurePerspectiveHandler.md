# 类反汇编规范：`StructurePerspectiveHandler`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `StructurePerspectiveHandler::StructurePerspectiveHandler(CdSelection const&)` | 2 | Trivial/Inline |
| `StructurePerspectiveHandler::StructurePerspectiveHandler(CdSelection const&)` | 2 | Trivial/Inline |
| `StructurePerspectiveHandler::ToggleStructurePerspective(bool)` | 56 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `StructurePerspectiveHandler::ToggleStructurePerspective(bool)`

- **符号原名**：`__ZN27StructurePerspectiveHandler26ToggleStructurePerspectiveEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：56 行

```asm
000000000019ac14	sub	sp, sp, #0x50
000000000019ac18	stp	x22, x21, [sp, #0x20]
000000000019ac1c	stp	x20, x19, [sp, #0x30]
000000000019ac20	stp	x29, x30, [sp, #0x40]
000000000019ac24	add	x29, sp, #0x40
000000000019ac28	mov	x19, x1
000000000019ac2c	ldr	x0, [x0]
000000000019ac30	ldr	x8, [x0]
000000000019ac34	ldr	x8, [x8, #0x10]
000000000019ac38	blr	x8
000000000019ac3c	mov	x1, x0
000000000019ac40	add	x20, sp, #0x8
000000000019ac44	add	x0, sp, #0x8
000000000019ac48	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000019ac4c	ldr	x22, [sp, #0x8]
000000000019ac50	add	x21, x20, #0x8
000000000019ac54	cmp	x22, x21
000000000019ac58	b.eq	0x19acbc
000000000019ac5c	ldr	x20, [x22, #0x20]
000000000019ac60	ldr	x8, [x20]
000000000019ac64	ldr	x8, [x8, #0x3b8]
000000000019ac68	mov	x0, x20
000000000019ac6c	mov	x1, x19
000000000019ac70	blr	x8
000000000019ac74	ldr	x8, [x20]
000000000019ac78	ldr	x8, [x8, #0xb0]
000000000019ac7c	mov	x0, x20
000000000019ac80	blr	x8
000000000019ac84	ldr	x9, [x22, #0x8]
000000000019ac88	cbz	x9, 0x19ac9c
000000000019ac8c	mov	x8, x9
000000000019ac90	ldr	x9, [x9]
000000000019ac94	cbnz	x9, 0x19ac8c
000000000019ac98	b	0x19acb0
000000000019ac9c	ldr	x8, [x22, #0x10]
000000000019aca0	ldr	x9, [x8]
000000000019aca4	cmp	x9, x22
000000000019aca8	mov	x22, x8
000000000019acac	b.ne	0x19ac9c
000000000019acb0	mov	x22, x8
000000000019acb4	cmp	x8, x21
000000000019acb8	b.ne	0x19ac5c
000000000019acbc	ldr	x1, [sp, #0x10]
000000000019acc0	add	x0, sp, #0x8
000000000019acc4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000019acc8	ldp	x29, x30, [sp, #0x40]
000000000019accc	ldp	x20, x19, [sp, #0x30]
000000000019acd0	ldp	x22, x21, [sp, #0x20]
000000000019acd4	add	sp, sp, #0x50
000000000019acd8	ret
000000000019acdc	mov	x19, x0
000000000019ace0	ldr	x1, [sp, #0x10]
000000000019ace4	add	x0, sp, #0x8
000000000019ace8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000019acec	mov	x0, x19
000000000019acf0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

