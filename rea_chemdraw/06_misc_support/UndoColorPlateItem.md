# 类反汇编规范：`UndoColorPlateItem`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoColorPlateItem::UndoColorPlateItem(PlateItemBase*)` | 28 | Medium |
| `UndoColorPlateItem::~UndoColorPlateItem()` | 1 | Trivial/Inline |
| `UndoColorPlateItem::~UndoColorPlateItem()` | 5 | Medium |
| `UndoColorPlateItem::Perform()` | 30 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoColorPlateItem::Perform()`

- **符号原名**：`__ZN18UndoColorPlateItem7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
00000000001876fc	stp	x22, x21, [sp, #-0x30]!
0000000000187700	stp	x20, x19, [sp, #0x10]
0000000000187704	stp	x29, x30, [sp, #0x20]
0000000000187708	add	x29, sp, #0x20
000000000018770c	mov	x19, x0
0000000000187710	ldr	x22, [x0, #0x18]
0000000000187714	ldr	x8, [x22, #0x8]
0000000000187718	ldr	x20, [x8, #0x30]
000000000018771c	mov	w0, #0x30
0000000000187720	bl	0x5759bc ; symbol stub for: __Znwm
0000000000187724	mov	x21, x0
0000000000187728	mov	x1, x22
000000000018772c	bl	__ZN18UndoColorPlateItemC2EP13PlateItemBase
0000000000187730	ldr	x8, [x20]
0000000000187734	ldr	x8, [x8, #0x1c8]
0000000000187738	mov	x0, x20
000000000018773c	mov	x1, x21
0000000000187740	mov	w2, #0x1
0000000000187744	blr	x8
0000000000187748	ldr	x0, [x19, #0x18]
000000000018774c	add	x1, x19, #0x20
0000000000187750	ldp	x29, x30, [sp, #0x20]
0000000000187754	ldp	x20, x19, [sp, #0x10]
0000000000187758	ldp	x22, x21, [sp], #0x30
000000000018775c	b	__ZN13PlateItemBase8SetColorERK7CDColor
0000000000187760	mov	x19, x0
0000000000187764	mov	x0, x21
0000000000187768	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000018776c	mov	x0, x19
0000000000187770	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoColorPlateItem::UndoColorPlateItem(PlateItemBase*)`

- **符号原名**：`__ZN18UndoColorPlateItemC2EP13PlateItemBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
0000000000187674	stp	x20, x19, [sp, #-0x20]!
0000000000187678	stp	x29, x30, [sp, #0x10]
000000000018767c	add	x29, sp, #0x10
0000000000187680	mov	x20, x1
0000000000187684	mov	x19, x0
0000000000187688	ldr	x8, [x1, #0x8]
000000000018768c	ldr	x8, [x8, #0x30]
0000000000187690	ldr	x8, [x8, #0x70]
0000000000187694	ldr	x1, [x8, #0x8]
0000000000187698	mov	w2, #0xde
000000000018769c	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000001876a0	adrp	x8, 1282 ; 0x689000
00000000001876a4	add	x8, x8, #0x350
00000000001876a8	add	x8, x8, #0x10
00000000001876ac	str	x8, [x0]
00000000001876b0	str	x20, [x0, #0x18]
00000000001876b4	add	x8, x0, #0x20
00000000001876b8	mov	x0, x20
00000000001876bc	bl	__ZNK13PlateItemBase8GetColorEv
00000000001876c0	mov	x0, x19
00000000001876c4	ldp	x29, x30, [sp, #0x10]
00000000001876c8	ldp	x20, x19, [sp], #0x20
00000000001876cc	ret
00000000001876d0	mov	x20, x0
00000000001876d4	mov	x0, x19
00000000001876d8	bl	__ZN11UndoCommandD2Ev
00000000001876dc	mov	x0, x20
00000000001876e0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoColorPlateItem::~UndoColorPlateItem()`

- **符号原名**：`__ZN18UndoColorPlateItemD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000001876e8	stp	x29, x30, [sp, #-0x10]!
00000000001876ec	mov	x29, sp
00000000001876f0	bl	__ZN11UndoCommandD2Ev
00000000001876f4	ldp	x29, x30, [sp], #0x10
00000000001876f8	b	0x5759a4 ; symbol stub for: __ZdlPv
```

