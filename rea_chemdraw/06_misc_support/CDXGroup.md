# 类反汇编规范：`CDXGroup`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：12

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXGroup::CDXGroup(int)` | 10 | Medium |
| `CDXGroup::CDXGroup(int)` | 10 | Medium |
| `CDXGroup::~CDXGroup()` | 1 | Trivial/Inline |
| `CDXGroup::~CDXGroup()` | 1 | Trivial/Inline |
| `CDXGroup::~CDXGroup()` | 5 | Medium |
| `CDXGroup::Clone() const` | 21 | Medium |
| `CDXGroup::CDXGroup(CDXGroup const&)` | 8 | Medium |
| `CDXGroup::CDXGroup(CDXGroup const&)` | 8 | Medium |
| `CDXGroup::CDXGroup(CDXFragment const&)` | 8 | Medium |
| `CDXGroup::CDXGroup(CDXFragment const&)` | 8 | Medium |
| `CDXGroup::XMLObjectName() const` | 4 | Trivial/Inline |
| `CDXGroup::GetTag() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXGroup::Clone() const`

- **符号原名**：`__ZNK8CDXGroup5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
00000000000a50a0	stp	x20, x19, [sp, #-0x20]!
00000000000a50a4	stp	x29, x30, [sp, #0x10]
00000000000a50a8	add	x29, sp, #0x10
00000000000a50ac	mov	x20, x0
00000000000a50b0	mov	w0, #0x158
00000000000a50b4	bl	0x889298 ; symbol stub for: __Znwm
00000000000a50b8	mov	x19, x0
00000000000a50bc	mov	x1, x20
00000000000a50c0	bl	__ZN18CDXGroupOrFragmentC2ERKS_
00000000000a50c4	adrp	x8, 2329 ; 0x9be000
00000000000a50c8	add	x8, x8, #0x998
00000000000a50cc	str	x8, [x19]
00000000000a50d0	mov	x0, x19
00000000000a50d4	ldp	x29, x30, [sp, #0x10]
00000000000a50d8	ldp	x20, x19, [sp], #0x20
00000000000a50dc	ret
00000000000a50e0	mov	x20, x0
00000000000a50e4	mov	x0, x19
00000000000a50e8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a50ec	mov	x0, x20
00000000000a50f0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXGroup::CDXGroup(int)`

- **符号原名**：`__ZN8CDXGroupC2Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
00000000000a5034	stp	x29, x30, [sp, #-0x10]!
00000000000a5038	mov	x29, sp
00000000000a503c	mov	x2, x1
00000000000a5040	mov	w1, #0x8002
00000000000a5044	bl	__ZN18CDXGroupOrFragmentC2Eti
00000000000a5048	adrp	x8, 2329 ; 0x9be000
00000000000a504c	add	x8, x8, #0x998
00000000000a5050	str	x8, [x0]
00000000000a5054	ldp	x29, x30, [sp], #0x10
00000000000a5058	ret
```

### `CDXGroup::CDXGroup(int)`

- **符号原名**：`__ZN8CDXGroupC1Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
00000000000a505c	stp	x29, x30, [sp, #-0x10]!
00000000000a5060	mov	x29, sp
00000000000a5064	mov	x2, x1
00000000000a5068	mov	w1, #0x8002
00000000000a506c	bl	__ZN18CDXGroupOrFragmentC2Eti
00000000000a5070	adrp	x8, 2329 ; 0x9be000
00000000000a5074	add	x8, x8, #0x998
00000000000a5078	str	x8, [x0]
00000000000a507c	ldp	x29, x30, [sp], #0x10
00000000000a5080	ret
```

### `CDXGroup::CDXGroup(CDXGroup const&)`

- **符号原名**：`__ZN8CDXGroupC1ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
00000000000a50f4	stp	x29, x30, [sp, #-0x10]!
00000000000a50f8	mov	x29, sp
00000000000a50fc	bl	__ZN18CDXGroupOrFragmentC2ERKS_
00000000000a5100	adrp	x8, 2329 ; 0x9be000
00000000000a5104	add	x8, x8, #0x998
00000000000a5108	str	x8, [x0]
00000000000a510c	ldp	x29, x30, [sp], #0x10
00000000000a5110	ret
```

### `CDXGroup::CDXGroup(CDXGroup const&)`

- **符号原名**：`__ZN8CDXGroupC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
00000000000a5114	stp	x29, x30, [sp, #-0x10]!
00000000000a5118	mov	x29, sp
00000000000a511c	bl	__ZN18CDXGroupOrFragmentC2ERKS_
00000000000a5120	adrp	x8, 2329 ; 0x9be000
00000000000a5124	add	x8, x8, #0x998
00000000000a5128	str	x8, [x0]
00000000000a512c	ldp	x29, x30, [sp], #0x10
00000000000a5130	ret
```

### `CDXGroup::CDXGroup(CDXFragment const&)`

- **符号原名**：`__ZN8CDXGroupC2ERK11CDXFragment`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
00000000000a5134	stp	x29, x30, [sp, #-0x10]!
00000000000a5138	mov	x29, sp
00000000000a513c	bl	__ZN18CDXGroupOrFragmentC2ERKS_
00000000000a5140	adrp	x8, 2329 ; 0x9be000
00000000000a5144	add	x8, x8, #0x998
00000000000a5148	str	x8, [x0]
00000000000a514c	ldp	x29, x30, [sp], #0x10
00000000000a5150	ret
```

### `CDXGroup::CDXGroup(CDXFragment const&)`

- **符号原名**：`__ZN8CDXGroupC1ERK11CDXFragment`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
00000000000a5154	stp	x29, x30, [sp, #-0x10]!
00000000000a5158	mov	x29, sp
00000000000a515c	bl	__ZN18CDXGroupOrFragmentC2ERKS_
00000000000a5160	adrp	x8, 2329 ; 0x9be000
00000000000a5164	add	x8, x8, #0x998
00000000000a5168	str	x8, [x0]
00000000000a516c	ldp	x29, x30, [sp], #0x10
00000000000a5170	ret
```

### `CDXGroup::~CDXGroup()`

- **符号原名**：`__ZN8CDXGroupD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000000a508c	stp	x29, x30, [sp, #-0x10]!
00000000000a5090	mov	x29, sp
00000000000a5094	bl	__ZN18CDXGroupOrFragmentD2Ev
00000000000a5098	ldp	x29, x30, [sp], #0x10
00000000000a509c	b	0x889280 ; symbol stub for: __ZdlPv
```

