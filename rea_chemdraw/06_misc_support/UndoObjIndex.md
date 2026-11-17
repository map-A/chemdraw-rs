# 类反汇编规范：`UndoObjIndex`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoObjIndex::Perform()` | 38 | Complex |
| `UndoObjIndex::~UndoObjIndex()` | 1 | Trivial/Inline |
| `UndoObjIndex::~UndoObjIndex()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoObjIndex::Perform()`

- **符号原名**：`__ZN12UndoObjIndex7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：38 行

```asm
00000000002d08f4	stp	x22, x21, [sp, #-0x30]!
00000000002d08f8	stp	x20, x19, [sp, #0x10]
00000000002d08fc	stp	x29, x30, [sp, #0x20]
00000000002d0900	add	x29, sp, #0x20
00000000002d0904	mov	x19, x0
00000000002d0908	mov	w0, #0x28
00000000002d090c	bl	0x5759bc ; symbol stub for: __Znwm
00000000002d0910	mov	x20, x0
00000000002d0914	ldr	x21, [x19, #0x18]
00000000002d0918	ldr	x8, [x21, #0x70]
00000000002d091c	ldr	x1, [x8, #0x8]
00000000002d0920	mov	w2, #0xcb
00000000002d0924	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000002d0928	adrp	x8, 971 ; 0x69b000
00000000002d092c	add	x8, x8, #0xbf0
00000000002d0930	str	x8, [x20]
00000000002d0934	str	x21, [x20, #0x18]
00000000002d0938	ldr	w8, [x21, #0x28]
00000000002d093c	str	w8, [x20, #0x20]
00000000002d0940	mov	x0, x19
00000000002d0944	mov	x1, x20
00000000002d0948	mov	w2, #0x1
00000000002d094c	bl	__ZN11UndoCommand12UndoByObjectEPS_b
00000000002d0950	ldr	x0, [x19, #0x18]
00000000002d0954	ldr	w1, [x19, #0x20]
00000000002d0958	bl	__ZN8CDObject8SetIndexEi
00000000002d095c	ldr	x0, [x19, #0x18]
00000000002d0960	ldr	x8, [x0]
00000000002d0964	ldr	x1, [x8, #0xb0]
00000000002d0968	ldp	x29, x30, [sp, #0x20]
00000000002d096c	ldp	x20, x19, [sp, #0x10]
00000000002d0970	ldp	x22, x21, [sp], #0x30
00000000002d0974	br	x1
00000000002d0978	mov	x19, x0
00000000002d097c	mov	x0, x20
00000000002d0980	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002d0984	mov	x0, x19
00000000002d0988	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoObjIndex::~UndoObjIndex()`

- **符号原名**：`__ZN12UndoObjIndexD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000002d0a20	stp	x29, x30, [sp, #-0x10]!
00000000002d0a24	mov	x29, sp
00000000002d0a28	bl	__ZN11UndoCommandD2Ev
00000000002d0a2c	ldp	x29, x30, [sp], #0x10
00000000002d0a30	b	0x5759a4 ; symbol stub for: __ZdlPv
```

