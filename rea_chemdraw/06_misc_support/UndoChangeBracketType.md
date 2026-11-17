# 类反汇编规范：`UndoChangeBracketType`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoChangeBracketType::UndoChangeBracketType(CDBracket*)` | 17 | Medium |
| `UndoChangeBracketType::UndoChangeBracketType(CDBracket*)` | 17 | Medium |
| `UndoChangeBracketType::Perform()` | 4 | Trivial/Inline |
| `UndoChangeBracketType::~UndoChangeBracketType()` | 1 | Trivial/Inline |
| `UndoChangeBracketType::~UndoChangeBracketType()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoChangeBracketType::UndoChangeBracketType(CDBracket*)`

- **符号原名**：`__ZN21UndoChangeBracketTypeC2EP9CDBracket`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000001aafa4	stp	x20, x19, [sp, #-0x20]!
00000000001aafa8	stp	x29, x30, [sp, #0x10]
00000000001aafac	add	x29, sp, #0x10
00000000001aafb0	mov	x19, x1
00000000001aafb4	ldr	x8, [x1, #0x70]
00000000001aafb8	ldr	x1, [x8, #0x8]
00000000001aafbc	mov	w2, #0xfc
00000000001aafc0	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000001aafc4	adrp	x8, 1249 ; 0x68b000
00000000001aafc8	add	x8, x8, #0xf0
00000000001aafcc	str	x8, [x0]
00000000001aafd0	str	x19, [x0, #0x18]
00000000001aafd4	ldr	w8, [x19, #0xf0]
00000000001aafd8	str	w8, [x0, #0x20]
00000000001aafdc	ldp	x29, x30, [sp, #0x10]
00000000001aafe0	ldp	x20, x19, [sp], #0x20
00000000001aafe4	ret
```

### `UndoChangeBracketType::UndoChangeBracketType(CDBracket*)`

- **符号原名**：`__ZN21UndoChangeBracketTypeC1EP9CDBracket`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000001aafe8	stp	x20, x19, [sp, #-0x20]!
00000000001aafec	stp	x29, x30, [sp, #0x10]
00000000001aaff0	add	x29, sp, #0x10
00000000001aaff4	mov	x19, x1
00000000001aaff8	ldr	x8, [x1, #0x70]
00000000001aaffc	ldr	x1, [x8, #0x8]
00000000001ab000	mov	w2, #0xfc
00000000001ab004	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000001ab008	adrp	x8, 1248 ; 0x68b000
00000000001ab00c	add	x8, x8, #0xf0
00000000001ab010	str	x8, [x0]
00000000001ab014	str	x19, [x0, #0x18]
00000000001ab018	ldr	w8, [x19, #0xf0]
00000000001ab01c	str	w8, [x0, #0x20]
00000000001ab020	ldp	x29, x30, [sp, #0x10]
00000000001ab024	ldp	x20, x19, [sp], #0x20
00000000001ab028	ret
```

### `UndoChangeBracketType::~UndoChangeBracketType()`

- **符号原名**：`__ZN21UndoChangeBracketTypeD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000001b071c	stp	x29, x30, [sp, #-0x10]!
00000000001b0720	mov	x29, sp
00000000001b0724	bl	__ZN11UndoCommandD2Ev
00000000001b0728	ldp	x29, x30, [sp], #0x10
00000000001b072c	b	0x5759a4 ; symbol stub for: __ZdlPv
```

