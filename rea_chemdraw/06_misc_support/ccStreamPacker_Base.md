# 类反汇编规范：`ccStreamPacker_Base`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccStreamPacker_Base::ccStreamPacker_Base()` | 11 | Medium |
| `ccStreamPacker_Base::ccStreamPacker_Base(ccStreamPacker_Base const&)` | 13 | Medium |
| `ccStreamPacker_Base::NumBitsRequiredToStoreValue(unsigned int)` | 17 | Medium |
| `ccStreamPacker_Base::~ccStreamPacker_Base()` | 1 | Trivial/Inline |
| `ccStreamPacker_Base::~ccStreamPacker_Base()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccStreamPacker_Base::NumBitsRequiredToStoreValue(unsigned int)`

- **符号原名**：`__ZN19ccStreamPacker_Base27NumBitsRequiredToStoreValueEj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
00000000003b0a2c	cbz	w0, 0x3b0a40
00000000003b0a30	cmp	w0, #0x1
00000000003b0a34	b.ne	0x3b0a48
00000000003b0a38	mov	w8, #0x0
00000000003b0a3c	b	0x3b0a60
00000000003b0a40	mov	w8, #-0x1
00000000003b0a44	b	0x3b0a60
00000000003b0a48	mov	w8, #0x0
00000000003b0a4c	lsr	w9, w0, #1
00000000003b0a50	add	w8, w8, #0x1
00000000003b0a54	cmp	w0, #0x4
00000000003b0a58	mov	x0, x9
00000000003b0a5c	b.hs	0x3b0a4c
00000000003b0a60	cmp	w8, #0x0
00000000003b0a64	csel	w8, w8, wzr, gt
00000000003b0a68	add	w0, w8, #0x1
00000000003b0a6c	ret
```

### `ccStreamPacker_Base::ccStreamPacker_Base(ccStreamPacker_Base const&)`

- **符号原名**：`__ZN19ccStreamPacker_BaseC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
00000000003b0018	adrp	x8, 1559 ; 0x9c7000
00000000003b001c	add	x8, x8, #0xc28
00000000003b0020	add	x8, x8, #0x10
00000000003b0024	str	x8, [x0]
00000000003b0028	ldr	w8, [x1, #0x8]
00000000003b002c	str	w8, [x0, #0x8]
00000000003b0030	ldrb	w8, [x1, #0xc]
00000000003b0034	strb	w8, [x0, #0xc]
00000000003b0038	ldr	w8, [x1, #0x10]
00000000003b003c	str	w8, [x0, #0x10]
00000000003b0040	ldrb	w8, [x1, #0x14]
00000000003b0044	strb	w8, [x0, #0x14]
00000000003b0048	ret
```

### `ccStreamPacker_Base::ccStreamPacker_Base()`

- **符号原名**：`__ZN19ccStreamPacker_BaseC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
00000000003affec	adrp	x8, 1560 ; 0x9c7000
00000000003afff0	add	x8, x8, #0xc28
00000000003afff4	add	x8, x8, #0x10
00000000003afff8	str	x8, [x0]
00000000003afffc	str	wzr, [x0, #0x8]
00000000003b0000	strb	wzr, [x0, #0xc]
00000000003b0004	mov	w8, #0x2
00000000003b0008	str	w8, [x0, #0x10]
00000000003b000c	mov	w8, #0x1
00000000003b0010	strb	w8, [x0, #0x14]
00000000003b0014	ret
```

