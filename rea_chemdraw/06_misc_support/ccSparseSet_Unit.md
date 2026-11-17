# 类反汇编规范：`ccSparseSet_Unit`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccSparseSet_Unit::FirstBitInUnit() const` | 12 | Medium |
| `ccSparseSet_Unit::LastBitInUnit() const` | 16 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccSparseSet_Unit::LastBitInUnit() const`

- **符号原名**：`__ZNK16ccSparseSet_Unit13LastBitInUnitEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000000924b8	ldp	w8, w9, [x0]
00000000000924bc	cbz	w9, 0x924d0
00000000000924c0	cmp	w9, #0x1
00000000000924c4	b.ne	0x924d8
00000000000924c8	mov	w10, #0x0
00000000000924cc	b	0x924f0
00000000000924d0	mov	w10, #-0x1
00000000000924d4	b	0x924f0
00000000000924d8	mov	w10, #0x0
00000000000924dc	lsr	w11, w9, #1
00000000000924e0	add	w10, w10, #0x1
00000000000924e4	cmp	w9, #0x4
00000000000924e8	mov	x9, x11
00000000000924ec	b.hs	0x924dc
00000000000924f0	add	w0, w10, w8
00000000000924f4	ret
```

### `ccSparseSet_Unit::FirstBitInUnit() const`

- **符号原名**：`__ZNK16ccSparseSet_Unit14FirstBitInUnitEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
0000000000092488	ldp	w8, w10, [x0]
000000000009248c	cbz	w10, 0x924ac
0000000000092490	mov	w9, #0x0
0000000000092494	tbnz	w10, #0x0, 0x924b0
0000000000092498	mov	x11, x10
000000000009249c	add	w9, w9, #0x1
00000000000924a0	lsr	w10, w10, #1
00000000000924a4	tbz	w11, #0x1, 0x92498
00000000000924a8	b	0x924b0
00000000000924ac	mov	w9, #-0x1
00000000000924b0	add	w0, w9, w8
00000000000924b4	ret
```

