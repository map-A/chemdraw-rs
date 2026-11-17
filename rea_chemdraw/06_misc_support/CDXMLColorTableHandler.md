# 类反汇编规范：`CDXMLColorTableHandler`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXMLColorTableHandler::CDXMLColorTableHandler(XMLParser*, char const**)` | 52 | Complex |
| `CDXMLColorTableHandler::CDXMLColorTableHandler(XMLParser*, char const**)` | 1 | Trivial/Inline |
| `CDXMLColorTableHandler::startElement(char const*, char const**)` | 90 | Complex |
| `CDXMLColorTableHandler::~CDXMLColorTableHandler()` | 1 | Trivial/Inline |
| `CDXMLColorTableHandler::~CDXMLColorTableHandler()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXMLColorTableHandler::startElement(char const*, char const**)`

- **符号原名**：`__ZN22CDXMLColorTableHandler12startElementEPKcPS1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：90 行

```asm
0000000000293e68	sub	sp, sp, #0x60
0000000000293e6c	stp	x22, x21, [sp, #0x30]
0000000000293e70	stp	x20, x19, [sp, #0x40]
0000000000293e74	stp	x29, x30, [sp, #0x50]
0000000000293e78	add	x29, sp, #0x50
0000000000293e7c	ldr	x19, [x0, #0x8]
0000000000293e80	cbz	x19, 0x293ef8
0000000000293e84	mov	x20, x2
0000000000293e88	adrp	x8, 1670 ; 0x919000
0000000000293e8c	add	x8, x8, #0x689 ; literal pool for: "color"
0000000000293e90	mov	x0, x1
0000000000293e94	mov	x1, x8
0000000000293e98	bl	0x889b5c ; symbol stub for: _strcmp
0000000000293e9c	mov	x22, x0
0000000000293ea0	mov	w0, #0x10
0000000000293ea4	bl	0x889298 ; symbol stub for: __Znwm
0000000000293ea8	mov	x21, x0
0000000000293eac	cbz	w22, 0x293ec4
0000000000293eb0	mov	x0, x21
0000000000293eb4	mov	x1, x19
0000000000293eb8	mov	x2, x20
0000000000293ebc	bl	__ZN17XMLUnknownHandlerC1EP9XMLParserPPKc
0000000000293ec0	b	0x293ed4
0000000000293ec4	mov	x0, x21
0000000000293ec8	mov	x1, x19
0000000000293ecc	mov	x2, x20
0000000000293ed0	bl	__ZN17CDXMLColorHandlerC2EP9XMLParserPPKc
0000000000293ed4	str	x21, [sp, #0x18]
0000000000293ed8	add	x0, x19, #0x40
0000000000293edc	add	x1, sp, #0x18
0000000000293ee0	bl	__ZNSt3__15dequeIP17XMLElementHandlerNS_9allocatorIS2_EEE9push_backERKS2_
0000000000293ee4	ldp	x29, x30, [sp, #0x50]
0000000000293ee8	ldp	x20, x19, [sp, #0x40]
0000000000293eec	ldp	x22, x21, [sp, #0x30]
0000000000293ef0	add	sp, sp, #0x60
0000000000293ef4	ret
0000000000293ef8	mov	w0, #0x20
0000000000293efc	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000293f00	mov	x19, x0
0000000000293f04	adrp	x1, 1676 ; 0x91f000
0000000000293f08	add	x1, x1, #0xbd6 ; literal pool for: "parser != nullptr"
0000000000293f0c	add	x0, sp, #0x18
0000000000293f10	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000293f14	adrp	x1, 1676 ; 0x91f000
0000000000293f18	add	x1, x1, #0xbe8 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/CommonCS/LibCommon/Src/CDXMLParser.cpp"
0000000000293f1c	mov	x0, sp
0000000000293f20	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000293f24	mov	w21, #0x1
0000000000293f28	add	x1, sp, #0x18
0000000000293f2c	mov	x2, sp
0000000000293f30	mov	x0, x19
0000000000293f34	mov	w3, #0xfa
0000000000293f38	bl	__ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
0000000000293f3c	mov	w21, #0x0
0000000000293f40	adrp	x1, 1838 ; 0x9c1000
0000000000293f44	add	x1, x1, #0x48
0000000000293f48	adrp	x2, -350 ; 0x135000
0000000000293f4c	add	x2, x2, #0x1c0
0000000000293f50	mov	x0, x19
0000000000293f54	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000293f58	brk	#0x1
0000000000293f5c	mov	x20, x0
0000000000293f60	ldrsb	w8, [sp, #0x17]
0000000000293f64	tbz	w8, #0x1f, 0x293f70
0000000000293f68	ldr	x0, [sp]
0000000000293f6c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000293f70	ldrsb	w8, [sp, #0x2f]
0000000000293f74	tbz	w8, #0x1f, 0x293f88
0000000000293f78	ldr	x0, [sp, #0x18]
0000000000293f7c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000293f80	tbnz	w21, #0x0, 0x293fb0
0000000000293f84	b	0x293fc8
0000000000293f88	cbnz	w21, 0x293fb0
0000000000293f8c	b	0x293fc8
0000000000293f90	mov	x20, x0
0000000000293f94	ldrsb	w8, [sp, #0x2f]
0000000000293f98	tbz	w8, #0x1f, 0x293fb0
0000000000293f9c	ldr	x0, [sp, #0x18]
0000000000293fa0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000293fa4	b	0x293fb0
0000000000293fa8	b	0x293fbc
0000000000293fac	mov	x20, x0
0000000000293fb0	mov	x0, x19
0000000000293fb4	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
0000000000293fb8	b	0x293fc8
0000000000293fbc	mov	x20, x0
0000000000293fc0	mov	x0, x21
0000000000293fc4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000293fc8	mov	x0, x20
0000000000293fcc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXMLColorTableHandler::CDXMLColorTableHandler(XMLParser*, char const**)`

- **符号原名**：`__ZN22CDXMLColorTableHandlerC2EP9XMLParserPPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：52 行

```asm
0000000000293d94	stp	x20, x19, [sp, #-0x20]!
0000000000293d98	stp	x29, x30, [sp, #0x10]
0000000000293d9c	add	x29, sp, #0x10
0000000000293da0	mov	x19, x0
0000000000293da4	adrp	x8, 1840 ; 0x9c3000
0000000000293da8	add	x8, x8, #0x448
0000000000293dac	stp	x8, x1, [x0]
0000000000293db0	ldr	x8, [x1, #0xa0]
0000000000293db4	cbz	x8, 0x293e1c
0000000000293db8	ldr	x9, [x1, #0x98]
0000000000293dbc	add	x8, x8, x9
0000000000293dc0	sub	x8, x8, #0x1
0000000000293dc4	ldr	x9, [x1, #0x80]
0000000000293dc8	lsr	x10, x8, #6
0000000000293dcc	and	x10, x10, #0x3fffffffffffff8
0000000000293dd0	ldr	x9, [x9, x10]
0000000000293dd4	and	x8, x8, #0x1ff
0000000000293dd8	ldr	x0, [x9, x8, lsl #3]
0000000000293ddc	cbz	x0, 0x293e1c
0000000000293de0	adrp	x1, 1858 ; 0x9d5000
0000000000293de4	add	x1, x1, #0x3e0
0000000000293de8	adrp	x2, 1851 ; 0x9ce000
0000000000293dec	add	x2, x2, #0x9f0
0000000000293df0	mov	x3, #0x0
0000000000293df4	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000293df8	str	x0, [x19, #0x10]
0000000000293dfc	cbz	x0, 0x293e20
0000000000293e00	add	x0, x0, #0x178
0000000000293e04	mov	w1, #0x2
0000000000293e08	bl	__ZNSt3__16vectorI8CDXColorNS_9allocatorIS1_EEE6resizeEm
0000000000293e0c	mov	x0, x19
0000000000293e10	ldp	x29, x30, [sp, #0x10]
0000000000293e14	ldp	x20, x19, [sp], #0x20
0000000000293e18	ret
0000000000293e1c	str	xzr, [x19, #0x10]
0000000000293e20	mov	w0, #0x10
0000000000293e24	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000293e28	mov	x19, x0
0000000000293e2c	adrp	x1, 1676 ; 0x91f000
0000000000293e30	add	x1, x1, #0xbaf ; literal pool for: "colortable not contained in a document"
0000000000293e34	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000293e38	adrp	x1, 1809 ; 0x9a4000
0000000000293e3c	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
0000000000293e40	adrp	x2, 1809 ; 0x9a4000
0000000000293e44	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000293e48	mov	x0, x19
0000000000293e4c	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000293e50	mov	x20, x0
0000000000293e54	mov	x0, x19
0000000000293e58	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
0000000000293e5c	mov	x0, x20
0000000000293e60	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

