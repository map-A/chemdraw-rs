# 类反汇编规范：`UndoChangeGraphicType`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoChangeGraphicType::UndoChangeGraphicType(CDGraphic*)` | 57 | Complex |
| `UndoChangeGraphicType::UndoChangeGraphicType(CDGraphic*)` | 1 | Trivial/Inline |
| `UndoChangeGraphicType::Perform()` | 40 | Complex |
| `UndoChangeGraphicType::~UndoChangeGraphicType()` | 1 | Trivial/Inline |
| `UndoChangeGraphicType::~UndoChangeGraphicType()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoChangeGraphicType::UndoChangeGraphicType(CDGraphic*)`

- **符号原名**：`__ZN21UndoChangeGraphicTypeC2EP9CDGraphic`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：57 行

```asm
00000000002b5400	stp	x20, x19, [sp, #-0x20]!
00000000002b5404	stp	x29, x30, [sp, #0x10]
00000000002b5408	add	x29, sp, #0x10
00000000002b540c	mov	x20, x1
00000000002b5410	mov	x19, x0
00000000002b5414	ldr	x8, [x1, #0x70]
00000000002b5418	ldr	x1, [x8, #0x8]
00000000002b541c	mov	w2, #0xd3
00000000002b5420	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000002b5424	adrp	x8, 996 ; 0x699000
00000000002b5428	add	x8, x8, #0x9e0
00000000002b542c	str	x8, [x0]
00000000002b5430	str	x20, [x0, #0x18]
00000000002b5434	ldr	x8, [x20]
00000000002b5438	ldr	x8, [x8, #0x4f8]
00000000002b543c	mov	x0, x20
00000000002b5440	blr	x8
00000000002b5444	strb	w0, [x19, #0x20]
00000000002b5448	ldr	x8, [x20]
00000000002b544c	ldr	x8, [x8, #0x500]
00000000002b5450	mov	x0, x20
00000000002b5454	blr	x8
00000000002b5458	strb	w0, [x19, #0x21]
00000000002b545c	ldr	x8, [x20]
00000000002b5460	ldr	x8, [x8, #0x508]
00000000002b5464	mov	x0, x20
00000000002b5468	blr	x8
00000000002b546c	strb	w0, [x19, #0x22]
00000000002b5470	ldr	x8, [x20]
00000000002b5474	ldr	x8, [x8, #0x510]
00000000002b5478	mov	x0, x20
00000000002b547c	blr	x8
00000000002b5480	strb	w0, [x19, #0x23]
00000000002b5484	ldr	x8, [x20]
00000000002b5488	ldr	x8, [x8, #0x528]
00000000002b548c	mov	x0, x20
00000000002b5490	blr	x8
00000000002b5494	str	d0, [x19, #0x28]
00000000002b5498	ldr	x8, [x20]
00000000002b549c	ldr	x8, [x8, #0x530]
00000000002b54a0	mov	x0, x20
00000000002b54a4	blr	x8
00000000002b54a8	str	d0, [x19, #0x30]
00000000002b54ac	ldr	x8, [x20]
00000000002b54b0	ldr	x8, [x8, #0x538]
00000000002b54b4	mov	x0, x20
00000000002b54b8	blr	x8
00000000002b54bc	str	w0, [x19, #0x38]
00000000002b54c0	mov	x0, x19
00000000002b54c4	ldp	x29, x30, [sp, #0x10]
00000000002b54c8	ldp	x20, x19, [sp], #0x20
00000000002b54cc	ret
00000000002b54d0	mov	x20, x0
00000000002b54d4	mov	x0, x19
00000000002b54d8	bl	__ZN11UndoCommandD2Ev
00000000002b54dc	mov	x0, x20
00000000002b54e0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoChangeGraphicType::Perform()`

- **符号原名**：`__ZN21UndoChangeGraphicType7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
00000000002b54e8	stp	x20, x19, [sp, #-0x20]!
00000000002b54ec	stp	x29, x30, [sp, #0x10]
00000000002b54f0	add	x29, sp, #0x10
00000000002b54f4	mov	x19, x0
00000000002b54f8	ldr	x0, [x0, #0x18]
00000000002b54fc	ldrb	w1, [x19, #0x20]
00000000002b5500	ldr	x8, [x0]
00000000002b5504	ldr	x8, [x8, #0x540]
00000000002b5508	blr	x8
00000000002b550c	ldr	x0, [x19, #0x18]
00000000002b5510	ldrb	w1, [x19, #0x21]
00000000002b5514	ldr	x8, [x0]
00000000002b5518	ldr	x8, [x8, #0x550]
00000000002b551c	blr	x8
00000000002b5520	ldr	x0, [x19, #0x18]
00000000002b5524	ldrb	w1, [x19, #0x22]
00000000002b5528	ldr	x8, [x0]
00000000002b552c	ldr	x8, [x8, #0x558]
00000000002b5530	blr	x8
00000000002b5534	ldr	x0, [x19, #0x18]
00000000002b5538	ldrb	w1, [x19, #0x23]
00000000002b553c	ldr	x8, [x0]
00000000002b5540	ldr	x8, [x8, #0x560]
00000000002b5544	blr	x8
00000000002b5548	ldr	x0, [x19, #0x18]
00000000002b554c	ldr	d0, [x19, #0x28]
00000000002b5550	ldr	x8, [x0]
00000000002b5554	ldr	x8, [x8, #0x578]
00000000002b5558	blr	x8
00000000002b555c	ldr	x0, [x19, #0x18]
00000000002b5560	ldr	d0, [x19, #0x30]
00000000002b5564	ldr	x8, [x0]
00000000002b5568	ldr	x8, [x8, #0x570]
00000000002b556c	blr	x8
00000000002b5570	ldr	x8, [x19, #0x18]
00000000002b5574	ldr	w9, [x19, #0x38]
00000000002b5578	str	w9, [x8, #0x1a0]
00000000002b557c	ldp	x29, x30, [sp, #0x10]
00000000002b5580	ldp	x20, x19, [sp], #0x20
00000000002b5584	ret
```

### `UndoChangeGraphicType::~UndoChangeGraphicType()`

- **符号原名**：`__ZN21UndoChangeGraphicTypeD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000002b8800	stp	x29, x30, [sp, #-0x10]!
00000000002b8804	mov	x29, sp
00000000002b8808	bl	__ZN11UndoCommandD2Ev
00000000002b880c	ldp	x29, x30, [sp], #0x10
00000000002b8810	b	0x5759a4 ; symbol stub for: __ZdlPv
```

