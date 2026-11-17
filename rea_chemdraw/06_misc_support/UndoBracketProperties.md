# 类反汇编规范：`UndoBracketProperties`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoBracketProperties::UndoBracketProperties(CDBracket*)` | 23 | Medium |
| `UndoBracketProperties::UndoBracketProperties(CDBracket*)` | 1 | Trivial/Inline |
| `UndoBracketProperties::Perform()` | 17 | Medium |
| `UndoBracketProperties::~UndoBracketProperties()` | 1 | Trivial/Inline |
| `UndoBracketProperties::~UndoBracketProperties()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoBracketProperties::UndoBracketProperties(CDBracket*)`

- **符号原名**：`__ZN21UndoBracketPropertiesC2EP9CDBracket`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
00000000001ab100	stp	x20, x19, [sp, #-0x20]!
00000000001ab104	stp	x29, x30, [sp, #0x10]
00000000001ab108	add	x29, sp, #0x10
00000000001ab10c	mov	x19, x1
00000000001ab110	ldr	x8, [x1, #0x70]
00000000001ab114	ldr	x1, [x8, #0x8]
00000000001ab118	mov	w2, #0xfc
00000000001ab11c	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000001ab120	adrp	x8, 1248 ; 0x68b000
00000000001ab124	add	x8, x8, #0x120
00000000001ab128	str	x8, [x0]
00000000001ab12c	str	x19, [x0, #0x18]
00000000001ab130	ldr	d0, [x19, #0x148]
00000000001ab134	str	d0, [x0, #0x20]
00000000001ab138	ldr	w8, [x19, #0x150]
00000000001ab13c	str	w8, [x0, #0x28]
00000000001ab140	ldrb	w8, [x19, #0x154]
00000000001ab144	cbz	w8, 0x1ab150
00000000001ab148	mov	w8, #0x13
00000000001ab14c	str	w8, [x0, #0x20]
00000000001ab150	ldp	x29, x30, [sp, #0x10]
00000000001ab154	ldp	x20, x19, [sp], #0x20
00000000001ab158	ret
```

### `UndoBracketProperties::Perform()`

- **符号原名**：`__ZN21UndoBracketProperties7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000001ab168	stp	x20, x19, [sp, #-0x20]!
00000000001ab16c	stp	x29, x30, [sp, #0x10]
00000000001ab170	add	x29, sp, #0x10
00000000001ab174	mov	x19, x0
00000000001ab178	ldr	x0, [x0, #0x18]
00000000001ab17c	ldr	w1, [x19, #0x20]
00000000001ab180	bl	__ZN9CDBracket15SetBracketUsageE15CDXBracketUsage
00000000001ab184	ldr	x0, [x19, #0x18]
00000000001ab188	ldr	w1, [x19, #0x24]
00000000001ab18c	mov	w2, #0x1
00000000001ab190	bl	__ZN9CDBracket23SetPolymerRepeatPatternE23CDXPolymerRepeatPatternb
00000000001ab194	ldr	x0, [x19, #0x18]
00000000001ab198	ldr	w1, [x19, #0x28]
00000000001ab19c	mov	w2, #0x1
00000000001ab1a0	ldp	x29, x30, [sp, #0x10]
00000000001ab1a4	ldp	x20, x19, [sp], #0x20
00000000001ab1a8	b	__ZN9CDBracket18SetPolymerFlipTypeE18CDXPolymerFlipTypeb
```

### `UndoBracketProperties::~UndoBracketProperties()`

- **符号原名**：`__ZN21UndoBracketPropertiesD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000001b0734	stp	x29, x30, [sp, #-0x10]!
00000000001b0738	mov	x29, sp
00000000001b073c	bl	__ZN11UndoCommandD2Ev
00000000001b0740	ldp	x29, x30, [sp], #0x10
00000000001b0744	b	0x5759a4 ; symbol stub for: __ZdlPv
```

