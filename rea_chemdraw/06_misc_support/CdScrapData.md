# 类反汇编规范：`CdScrapData`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：9

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CdScrapData::DeleteThis()` | 5 | Medium |
| `CdScrapData::RebuildFromData(short, short, char**)` | 2 | Trivial/Inline |
| `CdScrapData::InsertInPicture(CwPortBase&) const` | 2 | Trivial/Inline |
| `CdScrapData::PasteDirectFrom(Page*, std::__1::basic_istream<char, std::__1::char_traits<char>>*, PastePreference) const` | 2 | Trivial/Inline |
| `CdScrapData::PasteInDocument(Page*, PastePreference) const` | 2 | Trivial/Inline |
| `CdScrapData::BeginPaste(Page*, long) const` | 94 | Complex |
| `CdScrapData::EndPaste(Page const*, short) const` | 19 | Medium |
| `CdScrapData::IsPresentIn(CwPasteContext*) const` | 17 | Medium |
| `CdScrapData::CopyDirectTo(std::__1::basic_ostream<char, std::__1::char_traits<char>>*, CdSelection const&) const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CdScrapData::BeginPaste(Page*, long) const`

- **符号原名**：`__ZNK11CdScrapData10BeginPasteEP4Pagel`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：94 行

```asm
000000000006212c	sub	sp, sp, #0xa0
0000000000062130	stp	x20, x19, [sp, #0x80]
0000000000062134	stp	x29, x30, [sp, #0x90]
0000000000062138	add	x29, sp, #0x90
000000000006213c	mov	x19, x2
0000000000062140	mov	x0, x1
0000000000062144	bl	__ZNK4Page7GetPortEv
0000000000062148	ldr	x8, [x0]
000000000006214c	ldr	x8, [x8, #0x40]
0000000000062150	blr	x8
0000000000062154	cmp	w0, #0xc
0000000000062158	b.eq	0x62218
000000000006215c	adrp	x20, 1458 ; 0x614000
0000000000062160	add	x20, x20, #0xcff ; literal pool for: ""
0000000000062164	sub	x0, x29, #0x40
0000000000062168	mov	x1, x20
000000000006216c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000062170	add	x0, sp, #0x38
0000000000062174	mov	x1, x20
0000000000062178	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000006217c	adrp	x1, 1458 ; 0x614000
0000000000062180	add	x1, x1, #0xcff ; literal pool for: ""
0000000000062184	add	x0, sp, #0x20
0000000000062188	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000006218c	adrp	x1, 1458 ; 0x614000
0000000000062190	add	x1, x1, #0xcff ; literal pool for: ""
0000000000062194	add	x0, sp, #0x8
0000000000062198	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000006219c	sub	x8, x29, #0x28
00000000000621a0	sub	x1, x29, #0x40
00000000000621a4	add	x2, sp, #0x38
00000000000621a8	add	x3, sp, #0x20
00000000000621ac	add	x4, sp, #0x8
00000000000621b0	mov	w0, #0x19
00000000000621b4	bl	__Z14Rsrc_GetStringiRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_S7_S7_
00000000000621b8	sub	x0, x29, #0x28
00000000000621bc	mov	x1, x19
00000000000621c0	mov	w2, #0x0
00000000000621c4	bl	__Z12NewStatusBarRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEl8AbortArg
00000000000621c8	ldursb	w8, [x29, #-0x11]
00000000000621cc	tbz	w8, #0x1f, 0x621d8
00000000000621d0	ldur	x0, [x29, #-0x28]
00000000000621d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000621d8	ldrsb	w8, [sp, #0x1f]
00000000000621dc	tbz	w8, #0x1f, 0x621e8
00000000000621e0	ldr	x0, [sp, #0x8]
00000000000621e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000621e8	ldrsb	w8, [sp, #0x37]
00000000000621ec	tbz	w8, #0x1f, 0x621f8
00000000000621f0	ldr	x0, [sp, #0x20]
00000000000621f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000621f8	ldrsb	w8, [sp, #0x4f]
00000000000621fc	tbz	w8, #0x1f, 0x62208
0000000000062200	ldr	x0, [sp, #0x38]
0000000000062204	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000062208	ldursb	w8, [x29, #-0x29]
000000000006220c	tbz	w8, #0x1f, 0x62218
0000000000062210	ldur	x0, [x29, #-0x40]
0000000000062214	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000062218	ldp	x29, x30, [sp, #0x90]
000000000006221c	ldp	x20, x19, [sp, #0x80]
0000000000062220	add	sp, sp, #0xa0
0000000000062224	ret
0000000000062228	mov	x19, x0
000000000006222c	ldursb	w8, [x29, #-0x11]
0000000000062230	tbz	w8, #0x1f, 0x62244
0000000000062234	ldur	x0, [x29, #-0x28]
0000000000062238	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000006223c	b	0x62244
0000000000062240	mov	x19, x0
0000000000062244	ldrsb	w8, [sp, #0x1f]
0000000000062248	tbz	w8, #0x1f, 0x6225c
000000000006224c	ldr	x0, [sp, #0x8]
0000000000062250	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000062254	b	0x6225c
0000000000062258	mov	x19, x0
000000000006225c	ldrsb	w8, [sp, #0x37]
0000000000062260	tbz	w8, #0x1f, 0x62274
0000000000062264	ldr	x0, [sp, #0x20]
0000000000062268	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000006226c	b	0x62274
0000000000062270	mov	x19, x0
0000000000062274	ldrsb	w8, [sp, #0x4f]
0000000000062278	tbz	w8, #0x1f, 0x6228c
000000000006227c	ldr	x0, [sp, #0x38]
0000000000062280	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000062284	b	0x6228c
0000000000062288	mov	x19, x0
000000000006228c	ldursb	w8, [x29, #-0x29]
0000000000062290	tbz	w8, #0x1f, 0x6229c
0000000000062294	ldur	x0, [x29, #-0x40]
0000000000062298	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000006229c	mov	x0, x19
00000000000622a0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdScrapData::EndPaste(Page const*, short) const`

- **符号原名**：`__ZNK11CdScrapData8EndPasteEPK4Pages`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
00000000000622a4	stp	x20, x19, [sp, #-0x20]!
00000000000622a8	stp	x29, x30, [sp, #0x10]
00000000000622ac	add	x29, sp, #0x10
00000000000622b0	mov	x19, x2
00000000000622b4	mov	x0, x1
00000000000622b8	bl	__ZNK4Page7GetPortEv
00000000000622bc	ldr	x8, [x0]
00000000000622c0	ldr	x8, [x8, #0x40]
00000000000622c4	blr	x8
00000000000622c8	cmp	w0, #0xc
00000000000622cc	b.ne	0x622e0
00000000000622d0	mov	x0, x19
00000000000622d4	ldp	x29, x30, [sp, #0x10]
00000000000622d8	ldp	x20, x19, [sp], #0x20
00000000000622dc	ret
00000000000622e0	mov	x0, x19
00000000000622e4	ldp	x29, x30, [sp, #0x10]
00000000000622e8	ldp	x20, x19, [sp], #0x20
00000000000622ec	b	__Z14CloseStatusBars
```

### `CdScrapData::IsPresentIn(CwPasteContext*) const`

- **符号原名**：`__ZNK11CdScrapData11IsPresentInEP14CwPasteContext`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000000622f0	cbz	x1, 0x6232c
00000000000622f4	stp	x20, x19, [sp, #-0x20]!
00000000000622f8	stp	x29, x30, [sp, #0x10]
00000000000622fc	add	x29, sp, #0x10
0000000000062300	mov	x19, x1
0000000000062304	ldr	x8, [x0]
0000000000062308	ldr	x8, [x8, #0x60]
000000000006230c	blr	x8
0000000000062310	mov	x1, x0
0000000000062314	ldr	x8, [x19]
0000000000062318	ldr	x2, [x8, #0x18]
000000000006231c	mov	x0, x19
0000000000062320	ldp	x29, x30, [sp, #0x10]
0000000000062324	ldp	x20, x19, [sp], #0x20
0000000000062328	br	x2
000000000006232c	mov	w0, #0x0
0000000000062330	ret
```

### `CdScrapData::DeleteThis()`

- **符号原名**：`__ZN11CdScrapData10DeleteThisEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000001e374	cbz	x0, 0x1e384
000000000001e378	ldr	x8, [x0]
000000000001e37c	ldr	x1, [x8, #0x8]
000000000001e380	br	x1
000000000001e384	ret
```

