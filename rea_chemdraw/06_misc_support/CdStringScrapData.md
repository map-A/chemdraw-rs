# 类反汇编规范：`CdStringScrapData`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：10

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CdStringScrapData::~CdStringScrapData()` | 16 | Medium |
| `CdStringScrapData::HasData() const` | 8 | Medium |
| `CdStringScrapData::GetDataSize() const` | 6 | Medium |
| `CdStringScrapData::GoesOnClipboard() const` | 2 | Trivial/Inline |
| `CdStringScrapData::PutOnClipboard(bool) const` | 41 | Complex |
| `CdStringScrapData::CopyDataTo(void*) const` | 22 | Medium |
| `CdStringScrapData::GetFromClipboard()` | 33 | Complex |
| `CdStringScrapData::UndoPartialPaste(Page&)` | 24 | Medium |
| `CdStringScrapData::~CdStringScrapData()` | 1 | Trivial/Inline |
| `CdStringScrapData::~CdStringScrapData()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CdStringScrapData::PutOnClipboard(bool) const`

- **符号原名**：`__ZNK17CdStringScrapData14PutOnClipboardEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：41 行

```asm
0000000000062334	stp	x22, x21, [sp, #-0x30]!
0000000000062338	stp	x20, x19, [sp, #0x10]
000000000006233c	stp	x29, x30, [sp, #0x20]
0000000000062340	add	x29, sp, #0x20
0000000000062344	mov	x20, x1
0000000000062348	mov	x19, x0
000000000006234c	ldr	x8, [x0]
0000000000062350	ldr	x8, [x8, #0x78]
0000000000062354	blr	x8
0000000000062358	cbz	w0, 0x62384
000000000006235c	tbnz	w20, #0x0, 0x62374
0000000000062360	ldr	x8, [x19]
0000000000062364	ldr	x8, [x8, #0x18]
0000000000062368	mov	x0, x19
000000000006236c	blr	x8
0000000000062370	cbz	w0, 0x62384
0000000000062374	ldrsb	w8, [x19, #0x27]
0000000000062378	tbnz	w8, #0x1f, 0x62398
000000000006237c	and	x20, x8, #0xff
0000000000062380	b	0x6239c
0000000000062384	mov	w0, #0x0
0000000000062388	ldp	x29, x30, [sp, #0x20]
000000000006238c	ldp	x20, x19, [sp, #0x10]
0000000000062390	ldp	x22, x21, [sp], #0x30
0000000000062394	ret
0000000000062398	ldr	x20, [x19, #0x18]
000000000006239c	add	x21, x19, #0x10
00000000000623a0	ldr	x8, [x19]
00000000000623a4	ldr	x8, [x8, #0x60]
00000000000623a8	mov	x0, x19
00000000000623ac	blr	x8
00000000000623b0	mov	x1, x0
00000000000623b4	ldrsb	w8, [x19, #0x27]
00000000000623b8	tbz	w8, #0x1f, 0x623c0
00000000000623bc	ldr	x21, [x21]
00000000000623c0	mov	x0, x20
00000000000623c4	mov	x2, x21
00000000000623c8	ldp	x29, x30, [sp, #0x20]
00000000000623cc	ldp	x20, x19, [sp, #0x10]
00000000000623d0	ldp	x22, x21, [sp], #0x30
00000000000623d4	b	__Z9ClpBd_Puti17ClipboardDataTypePKv
```

### `CdStringScrapData::GetFromClipboard()`

- **符号原名**：`__ZN17CdStringScrapData16GetFromClipboardEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
0000000000062430	sub	sp, sp, #0x40
0000000000062434	stp	x20, x19, [sp, #0x20]
0000000000062438	stp	x29, x30, [sp, #0x30]
000000000006243c	add	x29, sp, #0x30
0000000000062440	mov	x19, x0
0000000000062444	ldr	x8, [x0]
0000000000062448	ldr	x8, [x8, #0x18]
000000000006244c	blr	x8
0000000000062450	tbnz	w0, #0x0, 0x62494
0000000000062454	ldr	x8, [x19]
0000000000062458	ldr	x8, [x8, #0x60]
000000000006245c	mov	x0, x19
0000000000062460	blr	x8
0000000000062464	mov	x8, sp
0000000000062468	sub	x1, x29, #0x14
000000000006246c	bl	__Z9ClpBd_Get17ClipboardDataTypePi
0000000000062470	add	x20, x19, #0x10
0000000000062474	ldrsb	w8, [x19, #0x27]
0000000000062478	tbz	w8, #0x1f, 0x62484
000000000006247c	ldr	x0, [x20]
0000000000062480	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000062484	ldr	q0, [sp]
0000000000062488	str	q0, [x20]
000000000006248c	ldr	x8, [sp, #0x10]
0000000000062490	str	x8, [x20, #0x10]
0000000000062494	ldr	x8, [x19]
0000000000062498	ldr	x8, [x8, #0x18]
000000000006249c	mov	x0, x19
00000000000624a0	blr	x8
00000000000624a4	ldp	x29, x30, [sp, #0x30]
00000000000624a8	ldp	x20, x19, [sp, #0x20]
00000000000624ac	add	sp, sp, #0x40
00000000000624b0	ret
```

### `CdStringScrapData::UndoPartialPaste(Page&)`

- **符号原名**：`__ZN17CdStringScrapData16UndoPartialPasteER4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
00000000000624b4	stp	x20, x19, [sp, #-0x20]!
00000000000624b8	stp	x29, x30, [sp, #0x10]
00000000000624bc	add	x29, sp, #0x10
00000000000624c0	ldr	x19, [x0, #0x8]
00000000000624c4	ldr	x8, [x19, #0x210]
00000000000624c8	cbz	x8, 0x62508
00000000000624cc	mov	x0, x19
00000000000624d0	bl	__ZNK12DocumentBase11UndoEnabledEv
00000000000624d4	cbz	w0, 0x62508
00000000000624d8	mov	x0, x19
00000000000624dc	bl	__ZN12DocumentBase11PerformUndoEv
00000000000624e0	mov	x0, x19
00000000000624e4	bl	__ZNK12DocumentBase11RedoEnabledEv
00000000000624e8	cbz	w0, 0x62508
00000000000624ec	mov	x0, x19
00000000000624f0	bl	__ZN12DocumentBase12PopRedoStackEv
00000000000624f4	cbz	x0, 0x62508
00000000000624f8	bl	__ZN15SavedUndoRecordD1Ev
00000000000624fc	ldp	x29, x30, [sp, #0x10]
0000000000062500	ldp	x20, x19, [sp], #0x20
0000000000062504	b	0x5759a4 ; symbol stub for: __ZdlPv
0000000000062508	ldp	x29, x30, [sp, #0x10]
000000000006250c	ldp	x20, x19, [sp], #0x20
0000000000062510	ret
```

### `CdStringScrapData::CopyDataTo(void*) const`

- **符号原名**：`__ZNK17CdStringScrapData10CopyDataToEPv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
00000000000623d8	stp	x20, x19, [sp, #-0x20]!
00000000000623dc	stp	x29, x30, [sp, #0x10]
00000000000623e0	add	x29, sp, #0x10
00000000000623e4	mov	x19, x1
00000000000623e8	mov	x20, x0
00000000000623ec	ldr	x8, [x0]
00000000000623f0	ldr	x8, [x8, #0x18]
00000000000623f4	blr	x8
00000000000623f8	cbz	w0, 0x62410
00000000000623fc	ldrsb	w8, [x20, #0x27]
0000000000062400	tbnz	w8, #0x1f, 0x6241c
0000000000062404	add	x1, x20, #0x10
0000000000062408	and	x2, x8, #0xff
000000000006240c	b	0x62420
0000000000062410	ldp	x29, x30, [sp, #0x10]
0000000000062414	ldp	x20, x19, [sp], #0x20
0000000000062418	ret
000000000006241c	ldp	x1, x2, [x20, #0x10]
0000000000062420	mov	x0, x19
0000000000062424	ldp	x29, x30, [sp, #0x10]
0000000000062428	ldp	x20, x19, [sp], #0x20
000000000006242c	b	0x575e90 ; symbol stub for: _memcpy
```

### `CdStringScrapData::~CdStringScrapData()`

- **符号原名**：`__ZN17CdStringScrapDataD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
000000000001c634	stp	x20, x19, [sp, #-0x20]!
000000000001c638	stp	x29, x30, [sp, #0x10]
000000000001c63c	add	x29, sp, #0x10
000000000001c640	mov	x19, x0
000000000001c644	adrp	x8, 1634 ; 0x67e000
000000000001c648	add	x8, x8, #0xc00
000000000001c64c	add	x8, x8, #0x10
000000000001c650	str	x8, [x0]
000000000001c654	ldrsb	w8, [x0, #0x27]
000000000001c658	tbz	w8, #0x1f, 0x1c664
000000000001c65c	ldr	x0, [x19, #0x10]
000000000001c660	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001c664	mov	x0, x19
000000000001c668	ldp	x29, x30, [sp, #0x10]
000000000001c66c	ldp	x20, x19, [sp], #0x20
000000000001c670	b	__ZN11CwReferenceD2Ev
```

### `CdStringScrapData::HasData() const`

- **符号原名**：`__ZNK17CdStringScrapData7HasDataEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
000000000001e388	ldrsb	w8, [x0, #0x27]
000000000001e38c	tbnz	w8, #0x1f, 0x1e398
000000000001e390	and	x8, x8, #0xff
000000000001e394	b	0x1e39c
000000000001e398	ldr	x8, [x0, #0x18]
000000000001e39c	cmp	x8, #0x0
000000000001e3a0	cset	w0, ne
000000000001e3a4	ret
```

### `CdStringScrapData::GetDataSize() const`

- **符号原名**：`__ZNK17CdStringScrapData11GetDataSizeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
000000000001e3cc	ldrsb	w8, [x0, #0x27]
000000000001e3d0	tbnz	w8, #0x1f, 0x1e3dc
000000000001e3d4	and	x0, x8, #0xff
000000000001e3d8	ret
000000000001e3dc	ldr	x0, [x0, #0x18]
000000000001e3e0	ret
```

