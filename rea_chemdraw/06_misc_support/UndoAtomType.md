# 类反汇编规范：`UndoAtomType`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoAtomType::UndoAtomType(CDAtom*)` | 15 | Medium |
| `UndoAtomType::UndoAtomType(CDAtom*)` | 15 | Medium |
| `UndoAtomType::Perform()` | 39 | Complex |
| `UndoAtomType::~UndoAtomType()` | 1 | Trivial/Inline |
| `UndoAtomType::~UndoAtomType()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoAtomType::Perform()`

- **符号原名**：`__ZN12UndoAtomType7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：39 行

```asm
0000000000240088	stp	x22, x21, [sp, #-0x30]!
000000000024008c	stp	x20, x19, [sp, #0x10]
0000000000240090	stp	x29, x30, [sp, #0x20]
0000000000240094	add	x29, sp, #0x20
0000000000240098	mov	x19, x0
000000000024009c	ldr	x20, [x0, #0x18]
00000000002400a0	mov	w0, #0x78
00000000002400a4	bl	0x5759bc ; symbol stub for: __Znwm
00000000002400a8	mov	x21, x0
00000000002400ac	mov	w1, #0xcf
00000000002400b0	mov	x2, x20
00000000002400b4	bl	__ZN14UndoAtomValuesC2EiP6CDAtom
00000000002400b8	adrp	x8, 1109 ; 0x695000
00000000002400bc	add	x8, x8, #0xa90
00000000002400c0	str	x8, [x21]
00000000002400c4	ldr	w8, [x20, #0xf0]
00000000002400c8	str	w8, [x21, #0x74]
00000000002400cc	ldr	x8, [x20]
00000000002400d0	ldr	x8, [x8, #0x1c8]
00000000002400d4	mov	x0, x20
00000000002400d8	mov	x1, x21
00000000002400dc	mov	w2, #0x1
00000000002400e0	blr	x8
00000000002400e4	mov	x0, x19
00000000002400e8	bl	__ZN14UndoAtomValues7PerformEv
00000000002400ec	ldr	x0, [x19, #0x18]
00000000002400f0	ldr	w8, [x19, #0x74]
00000000002400f4	str	w8, [x0, #0xf0]
00000000002400f8	ldr	x8, [x0]
00000000002400fc	ldr	x1, [x8, #0xb0]
0000000000240100	ldp	x29, x30, [sp, #0x20]
0000000000240104	ldp	x20, x19, [sp, #0x10]
0000000000240108	ldp	x22, x21, [sp], #0x30
000000000024010c	br	x1
0000000000240110	mov	x19, x0
0000000000240114	mov	x0, x21
0000000000240118	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000024011c	mov	x0, x19
0000000000240120	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoAtomType::UndoAtomType(CDAtom*)`

- **符号原名**：`__ZN12UndoAtomTypeC2EP6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
0000000000240010	stp	x20, x19, [sp, #-0x20]!
0000000000240014	stp	x29, x30, [sp, #0x10]
0000000000240018	add	x29, sp, #0x10
000000000024001c	mov	x19, x1
0000000000240020	mov	w1, #0xcf
0000000000240024	mov	x2, x19
0000000000240028	bl	__ZN14UndoAtomValuesC2EiP6CDAtom
000000000024002c	adrp	x8, 1109 ; 0x695000
0000000000240030	add	x8, x8, #0xa90
0000000000240034	str	x8, [x0]
0000000000240038	ldr	w8, [x19, #0xf0]
000000000024003c	str	w8, [x0, #0x74]
0000000000240040	ldp	x29, x30, [sp, #0x10]
0000000000240044	ldp	x20, x19, [sp], #0x20
0000000000240048	ret
```

### `UndoAtomType::UndoAtomType(CDAtom*)`

- **符号原名**：`__ZN12UndoAtomTypeC1EP6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
000000000024004c	stp	x20, x19, [sp, #-0x20]!
0000000000240050	stp	x29, x30, [sp, #0x10]
0000000000240054	add	x29, sp, #0x10
0000000000240058	mov	x19, x1
000000000024005c	mov	w1, #0xcf
0000000000240060	mov	x2, x19
0000000000240064	bl	__ZN14UndoAtomValuesC2EiP6CDAtom
0000000000240068	adrp	x8, 1109 ; 0x695000
000000000024006c	add	x8, x8, #0xa90
0000000000240070	str	x8, [x0]
0000000000240074	ldr	w8, [x19, #0xf0]
0000000000240078	str	w8, [x0, #0x74]
000000000024007c	ldp	x29, x30, [sp, #0x10]
0000000000240080	ldp	x20, x19, [sp], #0x20
0000000000240084	ret
```

### `UndoAtomType::~UndoAtomType()`

- **符号原名**：`__ZN12UndoAtomTypeD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000024a3e8	stp	x29, x30, [sp, #-0x10]!
000000000024a3ec	mov	x29, sp
000000000024a3f0	bl	__ZN11UndoCommandD2Ev
000000000024a3f4	ldp	x29, x30, [sp], #0x10
000000000024a3f8	b	0x5759a4 ; symbol stub for: __ZdlPv
```

