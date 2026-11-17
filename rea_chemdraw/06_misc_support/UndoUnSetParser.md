# 类反汇编规范：`UndoUnSetParser`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoUnSetParser::UndoUnSetParser(DocumentMac*, CDText*)` | 32 | Medium |
| `UndoUnSetParser::UndoUnSetParser(DocumentMac*, CDText*)` | 1 | Trivial/Inline |
| `UndoUnSetParser::~UndoUnSetParser()` | 28 | Medium |
| `UndoUnSetParser::~UndoUnSetParser()` | 1 | Trivial/Inline |
| `UndoUnSetParser::~UndoUnSetParser()` | 5 | Medium |
| `UndoUnSetParser::Perform()` | 24 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoUnSetParser::UndoUnSetParser(DocumentMac*, CDText*)`

- **符号原名**：`__ZN15UndoUnSetParserC2EP11DocumentMacP6CDText`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
00000000000b52c4	stp	x20, x19, [sp, #-0x20]!
00000000000b52c8	stp	x29, x30, [sp, #0x10]
00000000000b52cc	add	x29, sp, #0x10
00000000000b52d0	mov	x20, x2
00000000000b52d4	mov	x19, x0
00000000000b52d8	mov	w2, #0xcf
00000000000b52dc	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000000b52e0	adrp	x8, 1484 ; 0x681000
00000000000b52e4	add	x8, x8, #0x9c0
00000000000b52e8	str	x8, [x0]
00000000000b52ec	ldr	x8, [x20, #0x1b0]
00000000000b52f0	stp	x20, x8, [x0, #0x18]
00000000000b52f4	add	x0, x0, #0x28
00000000000b52f8	ldrsb	w8, [x20, #0x107]
00000000000b52fc	tbnz	w8, #0x1f, 0xb5318
00000000000b5300	add	x8, x20, #0xf0
00000000000b5304	ldr	q0, [x8]
00000000000b5308	ldr	x8, [x8, #0x10]
00000000000b530c	str	x8, [x0, #0x10]
00000000000b5310	str	q0, [x0]
00000000000b5314	b	0xb5320
00000000000b5318	ldp	x1, x2, [x20, #0xf0]
00000000000b531c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000b5320	mov	x0, x19
00000000000b5324	ldp	x29, x30, [sp, #0x10]
00000000000b5328	ldp	x20, x19, [sp], #0x20
00000000000b532c	ret
00000000000b5330	mov	x20, x0
00000000000b5334	mov	x0, x19
00000000000b5338	bl	__ZN11UndoCommandD2Ev
00000000000b533c	mov	x0, x20
00000000000b5340	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoUnSetParser::~UndoUnSetParser()`

- **符号原名**：`__ZN15UndoUnSetParserD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
00000000000b5348	stp	x20, x19, [sp, #-0x20]!
00000000000b534c	stp	x29, x30, [sp, #0x10]
00000000000b5350	add	x29, sp, #0x10
00000000000b5354	mov	x19, x0
00000000000b5358	adrp	x8, 1484 ; 0x681000
00000000000b535c	add	x8, x8, #0x9c0
00000000000b5360	str	x8, [x0]
00000000000b5364	ldr	x0, [x0, #0x20]
00000000000b5368	cbz	x0, 0xb5394
00000000000b536c	ldr	x8, [x19, #0x18]
00000000000b5370	cbz	x8, 0xb5394
00000000000b5374	ldrb	w9, [x8, #0x38]
00000000000b5378	cbnz	w9, 0xb5394
00000000000b537c	ldr	x8, [x8, #0x1b0]
00000000000b5380	cmp	x0, x8
00000000000b5384	b.eq	0xb5394
00000000000b5388	ldr	x8, [x0]
00000000000b538c	ldr	x8, [x8, #0x8]
00000000000b5390	blr	x8
00000000000b5394	stp	xzr, xzr, [x19, #0x18]
00000000000b5398	ldrsb	w8, [x19, #0x3f]
00000000000b539c	tbz	w8, #0x1f, 0xb53a8
00000000000b53a0	ldr	x0, [x19, #0x28]
00000000000b53a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000b53a8	mov	x0, x19
00000000000b53ac	ldp	x29, x30, [sp, #0x10]
00000000000b53b0	ldp	x20, x19, [sp], #0x20
00000000000b53b4	b	__ZN11UndoCommandD2Ev
```

### `UndoUnSetParser::Perform()`

- **符号原名**：`__ZN15UndoUnSetParser7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
00000000000b53d0	stp	x22, x21, [sp, #-0x30]!
00000000000b53d4	stp	x20, x19, [sp, #0x10]
00000000000b53d8	stp	x29, x30, [sp, #0x20]
00000000000b53dc	add	x29, sp, #0x20
00000000000b53e0	mov	x19, x0
00000000000b53e4	ldp	x20, x21, [x0, #0x18]
00000000000b53e8	ldr	x8, [x20, #0x1b0]
00000000000b53ec	cmp	x8, x21
00000000000b53f0	b.eq	0xb5404
00000000000b53f4	mov	x0, x20
00000000000b53f8	bl	__ZN6CDText11ClearParserEv
00000000000b53fc	str	x21, [x20, #0x1b0]
00000000000b5400	ldr	x20, [x19, #0x18]
00000000000b5404	add	x1, x19, #0x28
00000000000b5408	ldr	x8, [x20]
00000000000b540c	ldr	x8, [x8, #0x480]
00000000000b5410	mov	x0, x20
00000000000b5414	mov	w2, #0x1
00000000000b5418	blr	x8
00000000000b541c	str	xzr, [x19, #0x20]
00000000000b5420	ldp	x29, x30, [sp, #0x20]
00000000000b5424	ldp	x20, x19, [sp, #0x10]
00000000000b5428	ldp	x22, x21, [sp], #0x30
00000000000b542c	ret
```

### `UndoUnSetParser::~UndoUnSetParser()`

- **符号原名**：`__ZN15UndoUnSetParserD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000000b53bc	stp	x29, x30, [sp, #-0x10]!
00000000000b53c0	mov	x29, sp
00000000000b53c4	bl	__ZN15UndoUnSetParserD2Ev
00000000000b53c8	ldp	x29, x30, [sp], #0x10
00000000000b53cc	b	0x5759a4 ; symbol stub for: __ZdlPv
```

