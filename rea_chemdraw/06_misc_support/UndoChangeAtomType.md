# 类反汇编规范：`UndoChangeAtomType`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoChangeAtomType::UndoChangeAtomType(CDAtom*)` | 18 | Medium |
| `UndoChangeAtomType::UndoChangeAtomType(CDAtom*)` | 18 | Medium |
| `UndoChangeAtomType::Perform()` | 37 | Complex |
| `UndoChangeAtomType::~UndoChangeAtomType()` | 1 | Trivial/Inline |
| `UndoChangeAtomType::~UndoChangeAtomType()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoChangeAtomType::Perform()`

- **符号原名**：`__ZN18UndoChangeAtomType7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
00000000002401b4	stp	x22, x21, [sp, #-0x30]!
00000000002401b8	stp	x20, x19, [sp, #0x10]
00000000002401bc	stp	x29, x30, [sp, #0x20]
00000000002401c0	add	x29, sp, #0x20
00000000002401c4	mov	x19, x0
00000000002401c8	ldr	x20, [x0, #0x18]
00000000002401cc	mov	w0, #0x28
00000000002401d0	bl	0x5759bc ; symbol stub for: __Znwm
00000000002401d4	mov	x21, x0
00000000002401d8	ldr	x8, [x20, #0x70]
00000000002401dc	ldr	x1, [x8, #0x8]
00000000002401e0	mov	w2, #0xd5
00000000002401e4	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000002401e8	adrp	x8, 1109 ; 0x695000
00000000002401ec	add	x8, x8, #0xac0
00000000002401f0	str	x8, [x21]
00000000002401f4	str	x20, [x21, #0x18]
00000000002401f8	ldr	w8, [x20, #0xf0]
00000000002401fc	ldr	w9, [x20, #0x138]
0000000000240200	stp	w8, w9, [x21, #0x20]
0000000000240204	ldr	x8, [x20]
0000000000240208	ldr	x8, [x8, #0x1c8]
000000000024020c	mov	x0, x20
0000000000240210	mov	x1, x21
0000000000240214	mov	w2, #0x1
0000000000240218	blr	x8
000000000024021c	ldr	x0, [x19, #0x18]
0000000000240220	ldp	w1, w2, [x19, #0x20]
0000000000240224	ldp	x29, x30, [sp, #0x20]
0000000000240228	ldp	x20, x19, [sp, #0x10]
000000000024022c	ldp	x22, x21, [sp], #0x30
0000000000240230	b	__ZN6CDAtom7SetTypeE8AtomType25CDXExternalConnectionType
0000000000240234	mov	x19, x0
0000000000240238	mov	x0, x21
000000000024023c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000240240	mov	x0, x19
0000000000240244	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoChangeAtomType::UndoChangeAtomType(CDAtom*)`

- **符号原名**：`__ZN18UndoChangeAtomTypeC2EP6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
0000000000240124	stp	x20, x19, [sp, #-0x20]!
0000000000240128	stp	x29, x30, [sp, #0x10]
000000000024012c	add	x29, sp, #0x10
0000000000240130	mov	x19, x1
0000000000240134	ldr	x8, [x1, #0x70]
0000000000240138	ldr	x1, [x8, #0x8]
000000000024013c	mov	w2, #0xd5
0000000000240140	bl	__ZN11UndoCommandC2EP11DocumentMaci
0000000000240144	adrp	x8, 1109 ; 0x695000
0000000000240148	add	x8, x8, #0xac0
000000000024014c	str	x8, [x0]
0000000000240150	str	x19, [x0, #0x18]
0000000000240154	ldr	w8, [x19, #0xf0]
0000000000240158	ldr	w9, [x19, #0x138]
000000000024015c	stp	w8, w9, [x0, #0x20]
0000000000240160	ldp	x29, x30, [sp, #0x10]
0000000000240164	ldp	x20, x19, [sp], #0x20
0000000000240168	ret
```

### `UndoChangeAtomType::UndoChangeAtomType(CDAtom*)`

- **符号原名**：`__ZN18UndoChangeAtomTypeC1EP6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
000000000024016c	stp	x20, x19, [sp, #-0x20]!
0000000000240170	stp	x29, x30, [sp, #0x10]
0000000000240174	add	x29, sp, #0x10
0000000000240178	mov	x19, x1
000000000024017c	ldr	x8, [x1, #0x70]
0000000000240180	ldr	x1, [x8, #0x8]
0000000000240184	mov	w2, #0xd5
0000000000240188	bl	__ZN11UndoCommandC2EP11DocumentMaci
000000000024018c	adrp	x8, 1109 ; 0x695000
0000000000240190	add	x8, x8, #0xac0
0000000000240194	str	x8, [x0]
0000000000240198	str	x19, [x0, #0x18]
000000000024019c	ldr	w8, [x19, #0xf0]
00000000002401a0	ldr	w9, [x19, #0x138]
00000000002401a4	stp	w8, w9, [x0, #0x20]
00000000002401a8	ldp	x29, x30, [sp, #0x10]
00000000002401ac	ldp	x20, x19, [sp], #0x20
00000000002401b0	ret
```

### `UndoChangeAtomType::~UndoChangeAtomType()`

- **符号原名**：`__ZN18UndoChangeAtomTypeD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000024a328	stp	x29, x30, [sp, #-0x10]!
000000000024a32c	mov	x29, sp
000000000024a330	bl	__ZN11UndoCommandD2Ev
000000000024a334	ldp	x29, x30, [sp], #0x10
000000000024a338	b	0x5759a4 ; symbol stub for: __ZdlPv
```

