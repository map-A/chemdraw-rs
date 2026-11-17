# 类反汇编规范：`UndoMovePlateItem`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoMovePlateItem::UndoMovePlateItem(PlateItemBase*, int)` | 26 | Medium |
| `UndoMovePlateItem::UndoMovePlateItem(PlateItemBase*, int)` | 1 | Trivial/Inline |
| `UndoMovePlateItem::Perform()` | 30 | Medium |
| `UndoMovePlateItem::~UndoMovePlateItem()` | 1 | Trivial/Inline |
| `UndoMovePlateItem::~UndoMovePlateItem()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoMovePlateItem::Perform()`

- **符号原名**：`__ZN17UndoMovePlateItem7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
00000000004a1018	stp	x20, x19, [sp, #-0x20]!
00000000004a101c	stp	x29, x30, [sp, #0x10]
00000000004a1020	add	x29, sp, #0x10
00000000004a1024	mov	x19, x0
00000000004a1028	ldr	x0, [x0, #0x18]
00000000004a102c	bl	__ZNK13PlateItemBase8GetPlateEv
00000000004a1030	mov	x20, x0
00000000004a1034	ldr	x1, [x19, #0x18]
00000000004a1038	ldr	x8, [x0]
00000000004a103c	ldr	x8, [x8, #0x578]
00000000004a1040	blr	x8
00000000004a1044	mov	x1, x0
00000000004a1048	ldr	x8, [x20]
00000000004a104c	ldr	x8, [x8, #0x1c8]
00000000004a1050	mov	x0, x20
00000000004a1054	mov	w2, #0x1
00000000004a1058	blr	x8
00000000004a105c	ldr	x0, [x19, #0x18]
00000000004a1060	ldr	d0, [x19, #0x20]
00000000004a1064	ldr	x8, [x0]
00000000004a1068	ldr	x8, [x8, #0x40]
00000000004a106c	blr	x8
00000000004a1070	ldr	x0, [x19, #0x18]
00000000004a1074	ldr	d0, [x19, #0x28]
00000000004a1078	bl	__ZN13PlateItemBase8SetWidthEd
00000000004a107c	ldr	x0, [x19, #0x18]
00000000004a1080	ldr	d0, [x19, #0x30]
00000000004a1084	ldp	x29, x30, [sp, #0x10]
00000000004a1088	ldp	x20, x19, [sp], #0x20
00000000004a108c	b	__ZN13PlateItemBase9SetHeightEd
```

### `UndoMovePlateItem::UndoMovePlateItem(PlateItemBase*, int)`

- **符号原名**：`__ZN17UndoMovePlateItemC2EP13PlateItemBasei`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：26 行

```asm
00000000004a0fac	stp	x22, x21, [sp, #-0x30]!
00000000004a0fb0	stp	x20, x19, [sp, #0x10]
00000000004a0fb4	stp	x29, x30, [sp, #0x20]
00000000004a0fb8	add	x29, sp, #0x20
00000000004a0fbc	mov	x19, x2
00000000004a0fc0	mov	x20, x1
00000000004a0fc4	mov	x21, x0
00000000004a0fc8	mov	x0, x1
00000000004a0fcc	bl	__ZNK13PlateItemBase8GetPlateEv
00000000004a0fd0	ldr	x8, [x0, #0x70]
00000000004a0fd4	ldr	x1, [x8, #0x8]
00000000004a0fd8	mov	x0, x21
00000000004a0fdc	mov	x2, x19
00000000004a0fe0	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000004a0fe4	adrp	x8, 522 ; 0x6aa000
00000000004a0fe8	add	x8, x8, #0xe80
00000000004a0fec	str	x8, [x21]
00000000004a0ff0	str	x20, [x21, #0x18]
00000000004a0ff4	ldr	d0, [x20, #0x20]
00000000004a0ff8	str	d0, [x21, #0x20]
00000000004a0ffc	ldr	q0, [x20, #0x30]
00000000004a1000	stur	q0, [x21, #0x28]
00000000004a1004	ldp	x29, x30, [sp, #0x20]
00000000004a1008	ldp	x20, x19, [sp, #0x10]
00000000004a100c	ldp	x22, x21, [sp], #0x30
00000000004a1010	ret
```

### `UndoMovePlateItem::~UndoMovePlateItem()`

- **符号原名**：`__ZN17UndoMovePlateItemD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004a1198	stp	x29, x30, [sp, #-0x10]!
00000000004a119c	mov	x29, sp
00000000004a11a0	bl	__ZN11UndoCommandD2Ev
00000000004a11a4	ldp	x29, x30, [sp], #0x10
00000000004a11a8	b	0x5759a4 ; symbol stub for: __ZdlPv
```

