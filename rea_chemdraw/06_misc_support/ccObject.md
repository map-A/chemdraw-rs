# 类反汇编规范：`ccObject`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：12

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccObject::ccObject()` | 7 | Medium |
| `ccObject::ccObject()` | 7 | Medium |
| `ccObject::ccObject(ccObject const&)` | 7 | Medium |
| `ccObject::ccObject(ccObject const&)` | 7 | Medium |
| `ccObject::operator=(ccObject const&)` | 7 | Medium |
| `ccObject::~ccObject()` | 6 | Medium |
| `ccObject::~ccObject()` | 6 | Medium |
| `ccObject::~ccObject()` | 1 | Trivial/Inline |
| `ccObject::IsValid() const` | 6 | Medium |
| `ccObject::ObjType() const` | 2 | Trivial/Inline |
| `ccObject::GetAssociationMarker() const` | 2 | Trivial/Inline |
| `ccObject::SetAssociationMarker(unsigned int)` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccObject::ccObject()`

- **符号原名**：`__ZN8ccObjectC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
0000000000387230	adrp	x8, 1631 ; 0x9e6000
0000000000387234	ldr	x8, [x8, #0x6b8]
0000000000387238	adrp	x9, 1600 ; 0x9c7000
000000000038723c	add	x9, x9, #0x718
0000000000387240	stp	x9, x8, [x0]
0000000000387244	str	wzr, [x0, #0x10]
0000000000387248	ret
```

### `ccObject::ccObject()`

- **符号原名**：`__ZN8ccObjectC1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
000000000038724c	adrp	x8, 1631 ; 0x9e6000
0000000000387250	ldr	x8, [x8, #0x6b8]
0000000000387254	adrp	x9, 1600 ; 0x9c7000
0000000000387258	add	x9, x9, #0x718
000000000038725c	stp	x9, x8, [x0]
0000000000387260	str	wzr, [x0, #0x10]
0000000000387264	ret
```

### `ccObject::ccObject(ccObject const&)`

- **符号原名**：`__ZN8ccObjectC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
0000000000387268	adrp	x8, 1600 ; 0x9c7000
000000000038726c	add	x8, x8, #0x718
0000000000387270	ldr	x9, [x1, #0x8]
0000000000387274	stp	x8, x9, [x0]
0000000000387278	ldr	w8, [x1, #0x10]
000000000038727c	str	w8, [x0, #0x10]
0000000000387280	ret
```

### `ccObject::ccObject(ccObject const&)`

- **符号原名**：`__ZN8ccObjectC1ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
0000000000387284	adrp	x8, 1600 ; 0x9c7000
0000000000387288	add	x8, x8, #0x718
000000000038728c	ldr	x9, [x1, #0x8]
0000000000387290	stp	x8, x9, [x0]
0000000000387294	ldr	w8, [x1, #0x10]
0000000000387298	str	w8, [x0, #0x10]
000000000038729c	ret
```

### `ccObject::operator=(ccObject const&)`

- **符号原名**：`__ZN8ccObjectaSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
00000000003872a0	cmp	x1, x0
00000000003872a4	b.eq	0x3872b8
00000000003872a8	ldr	x8, [x1, #0x8]
00000000003872ac	str	x8, [x0, #0x8]
00000000003872b0	ldr	w8, [x1, #0x10]
00000000003872b4	str	w8, [x0, #0x10]
00000000003872b8	ret
```

### `ccObject::~ccObject()`

- **符号原名**：`__ZN8ccObjectD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：6 行

```asm
00000000003872bc	adrp	x8, 1600 ; 0x9c7000
00000000003872c0	add	x8, x8, #0x718
00000000003872c4	mov	w9, #0xcdcd
00000000003872c8	movk	w9, #0xcdcd, lsl #16
00000000003872cc	stp	x8, x9, [x0]
00000000003872d0	ret
```

### `ccObject::~ccObject()`

- **符号原名**：`__ZN8ccObjectD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：6 行

```asm
00000000003872d4	adrp	x8, 1600 ; 0x9c7000
00000000003872d8	add	x8, x8, #0x718
00000000003872dc	mov	w9, #0xcdcd
00000000003872e0	movk	w9, #0xcdcd, lsl #16
00000000003872e4	stp	x8, x9, [x0]
00000000003872e8	ret
```

### `ccObject::IsValid() const`

- **符号原名**：`__ZNK8ccObject7IsValidEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：6 行

```asm
00000000003872f0	ldr	x8, [x0, #0x8]
00000000003872f4	adrp	x9, 1631 ; 0x9e6000
00000000003872f8	ldr	x9, [x9, #0x6b8]
00000000003872fc	cmp	x8, x9
0000000000387300	cset	w0, eq
0000000000387304	ret
```

