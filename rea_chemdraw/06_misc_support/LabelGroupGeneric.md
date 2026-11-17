# 类反汇编规范：`LabelGroupGeneric`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：11

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `LabelGroupGeneric::LabelGroupGeneric(AtomTabEntry const&)` | 34 | Complex |
| `LabelGroupGeneric::LabelGroupGeneric(AtomTabEntry const&)` | 1 | Trivial/Inline |
| `LabelGroupGeneric::GetAvailableValences(int*, int*) const` | 4 | Trivial/Inline |
| `LabelGroupGeneric::TestConnection(LabelGroupReal*, int, preferredConnection) const` | 1 | Trivial/Inline |
| `LabelGroupGeneric::Clone() const` | 29 | Medium |
| `LabelGroupGeneric::ConvertLGNode(AtomBondTable&)` | 58 | Complex |
| `LabelGroupGeneric::~LabelGroupGeneric()` | 1 | Trivial/Inline |
| `LabelGroupGeneric::~LabelGroupGeneric()` | 5 | Medium |
| `LabelGroupGeneric::IsGeneric() const` | 2 | Trivial/Inline |
| `LabelGroupGeneric::AppendName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 8 | Medium |
| `LabelGroupGeneric::~LabelGroupGeneric()` | 25 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `LabelGroupGeneric::ConvertLGNode(AtomBondTable&)`

- **符号原名**：`__ZN17LabelGroupGeneric13ConvertLGNodeER13AtomBondTable`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：58 行

```asm
0000000000102288	stp	x24, x23, [sp, #-0x40]!
000000000010228c	stp	x22, x21, [sp, #0x10]
0000000000102290	stp	x20, x19, [sp, #0x20]
0000000000102294	stp	x29, x30, [sp, #0x30]
0000000000102298	add	x29, sp, #0x30
000000000010229c	mov	x19, x1
00000000001022a0	mov	x20, x0
00000000001022a4	add	x21, x0, #0x38
00000000001022a8	ldrsw	x23, [x0, #0x10]
00000000001022ac	ldr	x24, [x1]
00000000001022b0	mov	w8, #0xd0
00000000001022b4	smaddl	x22, w23, w8, x24
00000000001022b8	mov	x0, x22
00000000001022bc	mov	x1, x21
00000000001022c0	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001022c4	ldrh	w8, [x20, #0x50]
00000000001022c8	strh	w8, [x22, #0x18]
00000000001022cc	ldur	q0, [x20, #0x58]
00000000001022d0	str	q0, [x22, #0x20]
00000000001022d4	ldr	d0, [x20, #0x68]
00000000001022d8	str	d0, [x22, #0x30]
00000000001022dc	mov	w8, #0xd0
00000000001022e0	cmp	x22, x21
00000000001022e4	b.eq	0x102334
00000000001022e8	smaddl	x21, w23, w8, x24
00000000001022ec	add	x0, x21, #0x38
00000000001022f0	ldp	x1, x2, [x20, #0x70]
00000000001022f4	sub	x8, x2, x1
00000000001022f8	asr	x3, x8, #2
00000000001022fc	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
0000000000102300	ldr	x8, [x20, #0x88]
0000000000102304	ldur	x9, [x20, #0x8f]
0000000000102308	stur	x9, [x21, #0x57]
000000000010230c	str	x8, [x21, #0x50]
0000000000102310	add	x0, x21, #0x60
0000000000102314	add	x1, x20, #0x98
0000000000102318	bl	0x574708 ; symbol stub for: __ZN5ccSetaSERKS_
000000000010231c	add	x0, x21, #0xb8
0000000000102320	ldp	x1, x2, [x20, #0xf0]
0000000000102324	sub	x8, x2, x1
0000000000102328	asr	x3, x8, #2
000000000010232c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
0000000000102330	b	0x102354
0000000000102334	ldr	x9, [x20, #0x88]
0000000000102338	ldur	x10, [x20, #0x8f]
000000000010233c	smaddl	x8, w23, w8, x24
0000000000102340	stur	x10, [x8, #0x57]
0000000000102344	str	x9, [x8, #0x50]
0000000000102348	add	x0, x8, #0x60
000000000010234c	add	x1, x20, #0x98
0000000000102350	bl	0x574708 ; symbol stub for: __ZN5ccSetaSERKS_
0000000000102354	mov	x0, x20
0000000000102358	mov	x1, x19
000000000010235c	ldp	x29, x30, [sp, #0x30]
0000000000102360	ldp	x20, x19, [sp, #0x20]
0000000000102364	ldp	x22, x21, [sp, #0x10]
0000000000102368	ldp	x24, x23, [sp], #0x40
000000000010236c	b	__ZN14LabelGroupReal21HookUpConnectionBondsER13AtomBondTable
```

### `LabelGroupGeneric::LabelGroupGeneric(AtomTabEntry const&)`

- **符号原名**：`__ZN17LabelGroupGenericC2ERK12AtomTabEntry`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
0000000000102174	stp	x20, x19, [sp, #-0x20]!
0000000000102178	stp	x29, x30, [sp, #0x10]
000000000010217c	add	x29, sp, #0x10
0000000000102180	mov	x19, x0
0000000000102184	adrp	x8, 1549 ; 0x70f000
0000000000102188	add	x8, x8, #0xd20
000000000010218c	ldr	w9, [x8]
0000000000102190	str	w9, [x0, #0x10]
0000000000102194	stp	xzr, xzr, [x0, #0x20]
0000000000102198	str	xzr, [x0, #0x18]
000000000010219c	strb	wzr, [x0, #0x30]
00000000001021a0	mov	w10, #-0x1
00000000001021a4	str	w10, [x0, #0x34]
00000000001021a8	add	w9, w9, #0x1
00000000001021ac	str	w9, [x8]
00000000001021b0	adrp	x8, 1549 ; 0x70f000
00000000001021b4	add	x8, x8, #0xd24
00000000001021b8	ldr	w9, [x8]
00000000001021bc	add	w9, w9, #0x1
00000000001021c0	str	w9, [x8]
00000000001021c4	adrp	x8, 1409 ; 0x683000
00000000001021c8	add	x8, x8, #0xc88
00000000001021cc	stp	x8, x0, [x0]
00000000001021d0	add	x0, x0, #0x38
00000000001021d4	bl	__ZN12AtomTabEntryC2ERKS_
00000000001021d8	mov	x0, x19
00000000001021dc	ldp	x29, x30, [sp, #0x10]
00000000001021e0	ldp	x20, x19, [sp], #0x20
00000000001021e4	ret
00000000001021e8	mov	x20, x0
00000000001021ec	mov	x0, x19
00000000001021f0	bl	__ZN14LabelGroupRealD2Ev
00000000001021f4	mov	x0, x20
00000000001021f8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LabelGroupGeneric::Clone() const`

- **符号原名**：`__ZNK17LabelGroupGeneric5CloneEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
0000000000102214	stp	x20, x19, [sp, #-0x20]!
0000000000102218	stp	x29, x30, [sp, #0x10]
000000000010221c	add	x29, sp, #0x10
0000000000102220	mov	x20, x0
0000000000102224	mov	w0, #0x108
0000000000102228	bl	0x5759bc ; symbol stub for: __Znwm
000000000010222c	mov	x19, x0
0000000000102230	add	x1, x20, #0x38
0000000000102234	bl	__ZN17LabelGroupGenericC2ERK12AtomTabEntry
0000000000102238	ldr	x8, [x20, #0x8]
000000000010223c	str	x8, [x19, #0x8]
0000000000102240	mov	x0, x19
0000000000102244	mov	x1, x20
0000000000102248	bl	__ZN14LabelGroupReal19CopyConnectionsFromEPKS_
000000000010224c	mov	x0, x19
0000000000102250	ldp	x29, x30, [sp, #0x10]
0000000000102254	ldp	x20, x19, [sp], #0x20
0000000000102258	ret
000000000010225c	mov	x20, x0
0000000000102260	ldr	x8, [x19]
0000000000102264	ldr	x8, [x8, #0x10]
0000000000102268	mov	x0, x19
000000000010226c	blr	x8
0000000000102270	b	0x102280
0000000000102274	mov	x20, x0
0000000000102278	mov	x0, x19
000000000010227c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000102280	mov	x0, x20
0000000000102284	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LabelGroupGeneric::~LabelGroupGeneric()`

- **符号原名**：`__ZN17LabelGroupGenericD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
0000000000102cf0	stp	x20, x19, [sp, #-0x20]!
0000000000102cf4	stp	x29, x30, [sp, #0x10]
0000000000102cf8	add	x29, sp, #0x10
0000000000102cfc	mov	x19, x0
0000000000102d00	adrp	x8, 1409 ; 0x683000
0000000000102d04	add	x8, x8, #0xc88
0000000000102d08	str	x8, [x0]
0000000000102d0c	ldr	x0, [x0, #0xf0]
0000000000102d10	cbz	x0, 0x102d1c
0000000000102d14	str	x0, [x19, #0xf8]
0000000000102d18	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000102d1c	add	x0, x19, #0x98
0000000000102d20	bl	0x5746f0 ; symbol stub for: __ZN5ccSetD1Ev
0000000000102d24	ldr	x0, [x19, #0x70]
0000000000102d28	cbz	x0, 0x102d34
0000000000102d2c	str	x0, [x19, #0x78]
0000000000102d30	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000102d34	ldrsb	w8, [x19, #0x4f]
0000000000102d38	tbz	w8, #0x1f, 0x102d44
0000000000102d3c	ldr	x0, [x19, #0x38]
0000000000102d40	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000102d44	mov	x0, x19
0000000000102d48	ldp	x29, x30, [sp, #0x10]
0000000000102d4c	ldp	x20, x19, [sp], #0x20
0000000000102d50	b	__ZN14LabelGroupRealD2Ev
```

### `LabelGroupGeneric::AppendName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN17LabelGroupGeneric10AppendNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
0000000000102cb8	add	x0, x0, #0x38
0000000000102cbc	ldrb	w8, [x1, #0x17]
0000000000102cc0	sxtb	w9, w8
0000000000102cc4	ldp	x10, x11, [x1]
0000000000102cc8	cmp	w9, #0x0
0000000000102ccc	csel	x1, x10, x1, lt
0000000000102cd0	csel	x2, x11, x8, lt
0000000000102cd4	b	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
```

### `LabelGroupGeneric::~LabelGroupGeneric()`

- **符号原名**：`__ZN17LabelGroupGenericD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000102c30	stp	x29, x30, [sp, #-0x10]!
0000000000102c34	mov	x29, sp
0000000000102c38	bl	__ZN17LabelGroupGenericD2Ev
0000000000102c3c	ldp	x29, x30, [sp], #0x10
0000000000102c40	b	0x5759a4 ; symbol stub for: __ZdlPv
```

