# 类反汇编规范：`CDXMLPropRepHandler`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXMLPropRepHandler::CDXMLPropRepHandler(XMLParser*, char const**)` | 74 | Complex |
| `CDXMLPropRepHandler::CDXMLPropRepHandler(XMLParser*, char const**)` | 1 | Trivial/Inline |
| `CDXMLPropRepHandler::~CDXMLPropRepHandler()` | 1 | Trivial/Inline |
| `CDXMLPropRepHandler::~CDXMLPropRepHandler()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXMLPropRepHandler::CDXMLPropRepHandler(XMLParser*, char const**)`

- **符号原名**：`__ZN19CDXMLPropRepHandlerC2EP9XMLParserPPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：74 行

```asm
0000000000293fd0	sub	sp, sp, #0x60
0000000000293fd4	stp	x26, x25, [sp, #0x10]
0000000000293fd8	stp	x24, x23, [sp, #0x20]
0000000000293fdc	stp	x22, x21, [sp, #0x30]
0000000000293fe0	stp	x20, x19, [sp, #0x40]
0000000000293fe4	stp	x29, x30, [sp, #0x50]
0000000000293fe8	add	x29, sp, #0x50
0000000000293fec	mov	x19, x0
0000000000293ff0	adrp	x8, 1840 ; 0x9c3000
0000000000293ff4	add	x8, x8, #0x470
0000000000293ff8	add	x8, x8, #0x10
0000000000293ffc	stp	x8, x1, [x0]
0000000000294000	ldr	x25, [x2]
0000000000294004	cbz	x25, 0x2940d8
0000000000294008	mov	x22, x1
000000000029400c	mov	w20, #0x0
0000000000294010	add	x26, x2, #0x8
0000000000294014	mov	w21, #-0x1
0000000000294018	adrp	x23, 1675 ; 0x91f000
000000000029401c	add	x23, x23, #0xc47 ; literal pool for: "attribute"
0000000000294020	adrp	x24, 1675 ; 0x91f000
0000000000294024	add	x24, x24, #0xc51 ; literal pool for: "object"
0000000000294028	mov	x0, x25
000000000029402c	mov	x1, x23
0000000000294030	bl	0x889b5c ; symbol stub for: _strcmp
0000000000294034	cbz	w0, 0x294058
0000000000294038	mov	x0, x25
000000000029403c	mov	x1, x24
0000000000294040	bl	0x889b5c ; symbol stub for: _strcmp
0000000000294044	cbnz	w0, 0x294064
0000000000294048	ldr	x0, [x26]
000000000029404c	bl	0x88943c ; symbol stub for: _atoi
0000000000294050	mov	x21, x0
0000000000294054	b	0x294064
0000000000294058	ldr	x0, [x26]
000000000029405c	bl	__Z16CDXMLAttributeIDPKc
0000000000294060	mov	x20, x0
0000000000294064	ldr	x25, [x26, #0x8]
0000000000294068	add	x26, x26, #0x10
000000000029406c	cbnz	x25, 0x294028
0000000000294070	cmn	w21, #0x1
0000000000294074	b.eq	0x2940d8
0000000000294078	cbz	w20, 0x2940d8
000000000029407c	ldr	x8, [x22, #0xa0]
0000000000294080	cbz	x8, 0x2940d8
0000000000294084	ldr	x9, [x22, #0x98]
0000000000294088	add	x8, x8, x9
000000000029408c	sub	x8, x8, #0x1
0000000000294090	ldr	x9, [x22, #0x80]
0000000000294094	lsr	x10, x8, #6
0000000000294098	and	x10, x10, #0x3fffffffffffff8
000000000029409c	ldr	x9, [x9, x10]
00000000002940a0	and	x8, x8, #0x1ff
00000000002940a4	ldr	x0, [x9, x8, lsl #3]
00000000002940a8	cbz	x0, 0x2940d8
00000000002940ac	adrp	x1, 1857 ; 0x9d5000
00000000002940b0	add	x1, x1, #0x3e0
00000000002940b4	adrp	x2, 1843 ; 0x9c7000
00000000002940b8	add	x2, x2, #0x258
00000000002940bc	mov	x3, #0x0
00000000002940c0	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000002940c4	cbz	x0, 0x2940d8
00000000002940c8	str	w21, [sp, #0x8]
00000000002940cc	strh	w20, [sp, #0xc]
00000000002940d0	add	x1, sp, #0x8
00000000002940d4	bl	__ZN16CDXGraphicObject19PropertyRepresentedERK10CDXPropRep
00000000002940d8	mov	x0, x19
00000000002940dc	ldp	x29, x30, [sp, #0x50]
00000000002940e0	ldp	x20, x19, [sp, #0x40]
00000000002940e4	ldp	x22, x21, [sp, #0x30]
00000000002940e8	ldp	x24, x23, [sp, #0x20]
00000000002940ec	ldp	x26, x25, [sp, #0x10]
00000000002940f0	add	sp, sp, #0x60
00000000002940f4	ret
```

