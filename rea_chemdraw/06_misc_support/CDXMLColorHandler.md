# 类反汇编规范：`CDXMLColorHandler`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXMLColorHandler::CDXMLColorHandler(XMLParser*, char const**)` | 90 | Complex |
| `CDXMLColorHandler::CDXMLColorHandler(XMLParser*, char const**)` | 1 | Trivial/Inline |
| `CDXMLColorHandler::~CDXMLColorHandler()` | 1 | Trivial/Inline |
| `CDXMLColorHandler::~CDXMLColorHandler()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXMLColorHandler::CDXMLColorHandler(XMLParser*, char const**)`

- **符号原名**：`__ZN17CDXMLColorHandlerC2EP9XMLParserPPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：90 行

```asm
0000000000293c28	sub	sp, sp, #0x80
0000000000293c2c	stp	d9, d8, [sp, #0x10]
0000000000293c30	stp	x28, x27, [sp, #0x20]
0000000000293c34	stp	x26, x25, [sp, #0x30]
0000000000293c38	stp	x24, x23, [sp, #0x40]
0000000000293c3c	stp	x22, x21, [sp, #0x50]
0000000000293c40	stp	x20, x19, [sp, #0x60]
0000000000293c44	stp	x29, x30, [sp, #0x70]
0000000000293c48	add	x29, sp, #0x70
0000000000293c4c	mov	x20, x1
0000000000293c50	mov	x19, x0
0000000000293c54	adrp	x8, 1840 ; 0x9c3000
0000000000293c58	add	x8, x8, #0x400
0000000000293c5c	add	x8, x8, #0x10
0000000000293c60	stp	x8, x1, [x0]
0000000000293c64	ldr	x24, [x2]
0000000000293c68	cbz	x24, 0x293d14
0000000000293c6c	mov	w25, #0x0
0000000000293c70	mov	w26, #0x0
0000000000293c74	mov	w27, #0x0
0000000000293c78	add	x28, x2, #0x8
0000000000293c7c	adrp	x21, 1666 ; 0x915000
0000000000293c80	add	x21, x21, #0x4a5 ; literal pool for: "r"
0000000000293c84	adrp	x8, 1741 ; 0x960000
0000000000293c88	ldr	d8, [x8, #0xac0]
0000000000293c8c	adrp	x22, 1670 ; 0x919000
0000000000293c90	add	x22, x22, #0x68f ; literal pool for: "g"
0000000000293c94	adrp	x23, 1666 ; 0x915000
0000000000293c98	add	x23, x23, #0x4af ; literal pool for: "b"
0000000000293c9c	mov	x0, x24
0000000000293ca0	mov	x1, x21
0000000000293ca4	bl	0x889b5c ; symbol stub for: _strcmp
0000000000293ca8	cbz	w0, 0x293ce0
0000000000293cac	mov	x0, x24
0000000000293cb0	mov	x1, x22
0000000000293cb4	bl	0x889b5c ; symbol stub for: _strcmp
0000000000293cb8	cbz	w0, 0x293cf4
0000000000293cbc	mov	x0, x24
0000000000293cc0	mov	x1, x23
0000000000293cc4	bl	0x889b5c ; symbol stub for: _strcmp
0000000000293cc8	cbnz	w0, 0x293d04
0000000000293ccc	ldr	x0, [x28]
0000000000293cd0	bl	0x889430 ; symbol stub for: _atof
0000000000293cd4	fmul	d0, d0, d8
0000000000293cd8	fcvtzs	w25, d0
0000000000293cdc	b	0x293d04
0000000000293ce0	ldr	x0, [x28]
0000000000293ce4	bl	0x889430 ; symbol stub for: _atof
0000000000293ce8	fmul	d0, d0, d8
0000000000293cec	fcvtzs	w27, d0
0000000000293cf0	b	0x293d04
0000000000293cf4	ldr	x0, [x28]
0000000000293cf8	bl	0x889430 ; symbol stub for: _atof
0000000000293cfc	fmul	d0, d0, d8
0000000000293d00	fcvtzs	w26, d0
0000000000293d04	ldr	x24, [x28, #0x8]
0000000000293d08	add	x28, x28, #0x10
0000000000293d0c	cbnz	x24, 0x293c9c
0000000000293d10	b	0x293d20
0000000000293d14	mov	w27, #0x0
0000000000293d18	mov	w26, #0x0
0000000000293d1c	mov	w25, #0x0
0000000000293d20	add	w8, w27, w27, lsl #8
0000000000293d24	strh	w8, [sp, #0x8]
0000000000293d28	add	w8, w26, w26, lsl #8
0000000000293d2c	strh	w8, [sp, #0xa]
0000000000293d30	add	w8, w25, w25, lsl #8
0000000000293d34	strh	w8, [sp, #0xc]
0000000000293d38	ldr	x0, [x20, #0x70]
0000000000293d3c	cbz	x0, 0x293d68
0000000000293d40	adrp	x1, 1858 ; 0x9d5000
0000000000293d44	add	x1, x1, #0x3e0
0000000000293d48	adrp	x2, 1851 ; 0x9ce000
0000000000293d4c	add	x2, x2, #0x9f0
0000000000293d50	mov	x3, #0x0
0000000000293d54	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000293d58	cbz	x0, 0x293d68
0000000000293d5c	add	x0, x0, #0x178
0000000000293d60	add	x1, sp, #0x8
0000000000293d64	bl	__ZN13CDXColorTable8AddColorERK8CDXColor
0000000000293d68	mov	x0, x19
0000000000293d6c	ldp	x29, x30, [sp, #0x70]
0000000000293d70	ldp	x20, x19, [sp, #0x60]
0000000000293d74	ldp	x22, x21, [sp, #0x50]
0000000000293d78	ldp	x24, x23, [sp, #0x40]
0000000000293d7c	ldp	x26, x25, [sp, #0x30]
0000000000293d80	ldp	x28, x27, [sp, #0x20]
0000000000293d84	ldp	d9, d8, [sp, #0x10]
0000000000293d88	add	sp, sp, #0x80
0000000000293d8c	ret
```

