# 类反汇编规范：`WidthCacheMember`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `WidthCacheMember::~WidthCacheMember()` | 1 | Trivial/Inline |
| `WidthCacheMember::~WidthCacheMember()` | 1 | Trivial/Inline |
| `WidthCacheMember::operator<(WidthCacheMember const&) const` | 33 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `WidthCacheMember::operator<(WidthCacheMember const&) const`

- **符号原名**：`__ZNK16WidthCacheMemberltERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
000000000017402c	mov	x8, #0x0
0000000000174030	add	x9, x0, #0x19
0000000000174034	add	x10, x1, #0x19
0000000000174038	ldrb	w11, [x9, x8]
000000000017403c	ldrb	w12, [x10, x8]
0000000000174040	cmp	w11, w12
0000000000174044	b.ne	0x17407c
0000000000174048	add	x8, x8, #0x1
000000000017404c	cmp	x8, #0x4
0000000000174050	b.ne	0x174038
0000000000174054	ldrh	w8, [x0, #0x8]
0000000000174058	ldrh	w9, [x1, #0x8]
000000000017405c	cmp	w8, w9
0000000000174060	b.ne	0x174088
0000000000174064	ldr	d0, [x0, #0x10]
0000000000174068	ldr	d1, [x1, #0x10]
000000000017406c	fcmp	d0, d1
0000000000174070	b.eq	0x17409c
0000000000174074	cset	w0, mi
0000000000174078	ret
000000000017407c	sxtb	w8, w11
0000000000174080	sxtb	w9, w12
0000000000174084	b	0x174090
0000000000174088	sxth	w8, w8
000000000017408c	sxth	w9, w9
0000000000174090	cmp	w8, w9
0000000000174094	cset	w0, lt
0000000000174098	ret
000000000017409c	ldrb	w8, [x0, #0x18]
00000000001740a0	ldrb	w9, [x1, #0x18]
00000000001740a4	cmp	w8, w9
00000000001740a8	cset	w0, lo
00000000001740ac	ret
```

