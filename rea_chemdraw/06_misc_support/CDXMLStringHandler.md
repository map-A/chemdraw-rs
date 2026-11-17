# 类反汇编规范：`CDXMLStringHandler`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXMLStringHandler::CDXMLStringHandler(XMLParser*, char const**)` | 115 | Complex |
| `CDXMLStringHandler::CDXMLStringHandler(XMLParser*, char const**)` | 1 | Trivial/Inline |
| `CDXMLStringHandler::endElement(char const*)` | 90 | Complex |
| `CDXMLStringHandler::charData(char const*, int)` | 42 | Complex |
| `CDXMLStringHandler::~CDXMLStringHandler()` | 1 | Trivial/Inline |
| `CDXMLStringHandler::~CDXMLStringHandler()` | 5 | Medium |
| `CDXMLStringHandler::~CDXMLStringHandler()` | 19 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXMLStringHandler::CDXMLStringHandler(XMLParser*, char const**)`

- **符号原名**：`__ZN18CDXMLStringHandlerC2EP9XMLParserPPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：115 行

```asm
00000000002937ec	sub	sp, sp, #0xa0
00000000002937f0	stp	d9, d8, [sp, #0x30]
00000000002937f4	stp	x28, x27, [sp, #0x40]
00000000002937f8	stp	x26, x25, [sp, #0x50]
00000000002937fc	stp	x24, x23, [sp, #0x60]
0000000000293800	stp	x22, x21, [sp, #0x70]
0000000000293804	stp	x20, x19, [sp, #0x80]
0000000000293808	stp	x29, x30, [sp, #0x90]
000000000029380c	add	x29, sp, #0x90
0000000000293810	mov	x22, x2
0000000000293814	mov	x19, x0
0000000000293818	adrp	x8, 1840 ; 0x9c3000
000000000029381c	add	x8, x8, #0x3d8
0000000000293820	stp	x8, x1, [x0], #0x10
0000000000293824	adrp	x1, 1666 ; 0x915000
0000000000293828	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000029382c	bl	__ZN9CDXStringC1EPKc
0000000000293830	ldr	x20, [x22]
0000000000293834	cbz	x20, 0x29397c
0000000000293838	str	x0, [sp, #0x8]
000000000029383c	mov	w21, #0x0
0000000000293840	mov	w23, #0x0
0000000000293844	add	x22, x22, #0x8
0000000000293848	mov	w8, #0x3
000000000029384c	str	w8, [sp, #0x1c]
0000000000293850	mov	w8, #0xffff
0000000000293854	stp	wzr, w8, [sp, #0x14]
0000000000293858	adrp	x24, 1676 ; 0x91f000
000000000029385c	add	x24, x24, #0xba0 ; literal pool for: "font"
0000000000293860	adrp	x25, 1676 ; 0x91f000
0000000000293864	add	x25, x25, #0xba5 ; literal pool for: "size"
0000000000293868	adrp	x26, 1676 ; 0x91f000
000000000029386c	add	x26, x26, #0xbaa ; literal pool for: "face"
0000000000293870	fmov	d8, #20.00000000
0000000000293874	adrp	x27, 1670 ; 0x919000
0000000000293878	add	x27, x27, #0x689 ; literal pool for: "color"
000000000029387c	mov	w28, #0xffff
0000000000293880	mov	x0, x20
0000000000293884	mov	x1, x24
0000000000293888	bl	0x889b5c ; symbol stub for: _strcmp
000000000029388c	cbz	w0, 0x2938e8
0000000000293890	mov	x0, x20
0000000000293894	mov	x1, x25
0000000000293898	bl	0x889b5c ; symbol stub for: _strcmp
000000000029389c	cbz	w0, 0x2938f8
00000000002938a0	mov	x0, x20
00000000002938a4	mov	x1, x26
00000000002938a8	bl	0x889b5c ; symbol stub for: _strcmp
00000000002938ac	cbz	w0, 0x29390c
00000000002938b0	mov	x0, x20
00000000002938b4	mov	x1, x27
00000000002938b8	bl	0x889b5c ; symbol stub for: _strcmp
00000000002938bc	cbz	w0, 0x29391c
00000000002938c0	mov	x0, x20
00000000002938c4	adrp	x1, 1666 ; 0x915000
00000000002938c8	add	x1, x1, #0x406 ; literal pool for: "alpha"
00000000002938cc	bl	0x889b5c ; symbol stub for: _strcmp
00000000002938d0	cbnz	w0, 0x293928
00000000002938d4	ldr	x0, [x22]
00000000002938d8	bl	0x88943c ; symbol stub for: _atoi
00000000002938dc	mov	w8, #0x1
00000000002938e0	stp	w8, w0, [sp, #0x14]
00000000002938e4	b	0x293928
00000000002938e8	ldr	x0, [x22]
00000000002938ec	bl	0x88943c ; symbol stub for: _atoi
00000000002938f0	mov	x28, x0
00000000002938f4	b	0x293928
00000000002938f8	ldr	x0, [x22]
00000000002938fc	bl	0x889430 ; symbol stub for: _atof
0000000000293900	fmul	d0, d0, d8
0000000000293904	fcvtzs	w23, d0
0000000000293908	b	0x293928
000000000029390c	ldr	x0, [x22]
0000000000293910	bl	0x88943c ; symbol stub for: _atoi
0000000000293914	mov	x21, x0
0000000000293918	b	0x293928
000000000029391c	ldr	x0, [x22]
0000000000293920	bl	0x88943c ; symbol stub for: _atoi
0000000000293924	str	w0, [sp, #0x1c]
0000000000293928	ldr	x20, [x22, #0x8]
000000000029392c	add	x22, x22, #0x10
0000000000293930	cbnz	x20, 0x293880
0000000000293934	mov	w8, #0xffff
0000000000293938	cmp	w28, w8
000000000029393c	ldr	x20, [sp, #0x8]
0000000000293940	b.eq	0x29397c
0000000000293944	ldr	w8, [sp, #0x14]
0000000000293948	and	w8, w8, #0x1
000000000029394c	strh	wzr, [sp, #0x20]
0000000000293950	strh	w28, [sp, #0x22]
0000000000293954	strh	w21, [sp, #0x24]
0000000000293958	strh	w23, [sp, #0x26]
000000000029395c	ldr	w9, [sp, #0x1c]
0000000000293960	strh	w9, [sp, #0x28]
0000000000293964	ldr	w9, [sp, #0x18]
0000000000293968	strh	w9, [sp, #0x2a]
000000000029396c	strb	w8, [sp, #0x2c]
0000000000293970	add	x1, sp, #0x20
0000000000293974	mov	x0, x20
0000000000293978	bl	__ZN9CDXString8AddStyleERK8CDXStyle
000000000029397c	mov	x0, x19
0000000000293980	ldp	x29, x30, [sp, #0x90]
0000000000293984	ldp	x20, x19, [sp, #0x80]
0000000000293988	ldp	x22, x21, [sp, #0x70]
000000000029398c	ldp	x24, x23, [sp, #0x60]
0000000000293990	ldp	x26, x25, [sp, #0x50]
0000000000293994	ldp	x28, x27, [sp, #0x40]
0000000000293998	ldp	d9, d8, [sp, #0x30]
000000000029399c	add	sp, sp, #0xa0
00000000002939a0	ret
00000000002939a4	mov	x19, x0
00000000002939a8	mov	x0, x20
00000000002939ac	bl	__ZN9CDXStringD1Ev
00000000002939b0	mov	x0, x19
00000000002939b4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXMLStringHandler::endElement(char const*)`

- **符号原名**：`__ZN18CDXMLStringHandler10endElementEPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：90 行

```asm
00000000002939bc	sub	sp, sp, #0x70
00000000002939c0	stp	x22, x21, [sp, #0x40]
00000000002939c4	stp	x20, x19, [sp, #0x50]
00000000002939c8	stp	x29, x30, [sp, #0x60]
00000000002939cc	add	x29, sp, #0x60
00000000002939d0	mov	x20, x0
00000000002939d4	add	x19, x0, #0x10
00000000002939d8	ldp	x21, x8, [x0, #0x28]
00000000002939dc	cmp	x21, x8
00000000002939e0	b.eq	0x293a68
00000000002939e4	ldr	x8, [x20, #0x8]
00000000002939e8	ldr	x0, [x8, #0x70]
00000000002939ec	cbz	x0, 0x293a74
00000000002939f0	adrp	x1, 1858 ; 0x9d5000
00000000002939f4	add	x1, x1, #0x3e0
00000000002939f8	adrp	x2, 1851 ; 0x9ce000
00000000002939fc	add	x2, x2, #0x9f0
0000000000293a00	mov	x3, #0x0
0000000000293a04	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000293a08	cbz	x0, 0x293a74
0000000000293a0c	ldrh	w1, [x21, #0x2]
0000000000293a10	add	x21, sp, #0x20
0000000000293a14	add	x8, sp, #0x20
0000000000293a18	bl	__ZNK11CDXDocument10LookupFontEi
0000000000293a1c	ldr	w8, [sp, #0x24]
0000000000293a20	str	w8, [sp, #0x1c]
0000000000293a24	add	x0, x21, #0x8
0000000000293a28	mov	x8, sp
0000000000293a2c	add	x1, sp, #0x1c
0000000000293a30	mov	x2, x19
0000000000293a34	bl	__Z15UnicodeToStringRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP10CDXCharSetS7_
0000000000293a38	mov	x1, sp
0000000000293a3c	mov	x0, x19
0000000000293a40	bl	__ZN9CDXString7SetTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000293a44	ldrsb	w8, [sp, #0x17]
0000000000293a48	tbz	w8, #0x1f, 0x293a54
0000000000293a4c	ldr	x0, [sp]
0000000000293a50	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000293a54	ldrsb	w8, [sp, #0x3f]
0000000000293a58	tbz	w8, #0x1f, 0x293a74
0000000000293a5c	ldr	x0, [sp, #0x28]
0000000000293a60	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000293a64	b	0x293a74
0000000000293a68	mov	x0, x19
0000000000293a6c	mov	x1, x19
0000000000293a70	bl	__ZN9CDXString7SetTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000293a74	ldr	x8, [x20, #0x8]
0000000000293a78	ldp	x10, x9, [x8, #0x98]
0000000000293a7c	add	x9, x9, x10
0000000000293a80	sub	x9, x9, #0x1
0000000000293a84	ldr	x8, [x8, #0x80]
0000000000293a88	lsr	x10, x9, #6
0000000000293a8c	and	x10, x10, #0x3fffffffffffff8
0000000000293a90	ldr	x8, [x8, x10]
0000000000293a94	and	x9, x9, #0x1ff
0000000000293a98	ldr	x0, [x8, x9, lsl #3]
0000000000293a9c	ldr	x8, [x0]
0000000000293aa0	ldr	x8, [x8, #0x68]
0000000000293aa4	mov	x1, x19
0000000000293aa8	blr	x8
0000000000293aac	ldp	x29, x30, [sp, #0x60]
0000000000293ab0	ldp	x20, x19, [sp, #0x50]
0000000000293ab4	ldp	x22, x21, [sp, #0x40]
0000000000293ab8	add	sp, sp, #0x70
0000000000293abc	ret
0000000000293ac0	mov	x21, x0
0000000000293ac4	ldrsb	w8, [sp, #0x17]
0000000000293ac8	tbz	w8, #0x1f, 0x293adc
0000000000293acc	ldr	x0, [sp]
0000000000293ad0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000293ad4	b	0x293adc
0000000000293ad8	mov	x21, x0
0000000000293adc	ldrsb	w8, [sp, #0x3f]
0000000000293ae0	tbz	w8, #0x1f, 0x293af4
0000000000293ae4	ldr	x0, [sp, #0x28]
0000000000293ae8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000293aec	b	0x293af4
0000000000293af0	mov	x21, x0
0000000000293af4	mov	x0, x21
0000000000293af8	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
0000000000293afc	mov	x0, x19
0000000000293b00	mov	x1, x19
0000000000293b04	bl	__ZN9CDXString7SetTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000293b08	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
0000000000293b0c	b	0x293a74
0000000000293b10	mov	x19, x0
0000000000293b14	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
0000000000293b18	mov	x0, x19
0000000000293b1c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
0000000000293b20	bl	___clang_call_terminate
```

### `CDXMLStringHandler::charData(char const*, int)`

- **符号原名**：`__ZN18CDXMLStringHandler8charDataEPKci`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
0000000000293b80	sub	sp, sp, #0x40
0000000000293b84	stp	x20, x19, [sp, #0x20]
0000000000293b88	stp	x29, x30, [sp, #0x30]
0000000000293b8c	add	x29, sp, #0x30
0000000000293b90	mov	x19, x0
0000000000293b94	sxtw	x2, w2
0000000000293b98	add	x20, sp, #0x8
0000000000293b9c	add	x0, sp, #0x8
0000000000293ba0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006EPKcm
0000000000293ba4	ldrb	w9, [sp, #0x1f]
0000000000293ba8	sxtb	w8, w9
0000000000293bac	ldp	x10, x11, [sp, #0x8]
0000000000293bb0	cmp	w8, #0x0
0000000000293bb4	csel	x8, x10, x20, lt
0000000000293bb8	csel	x9, x11, x9, lt
0000000000293bbc	cbz	x9, 0x293be0
0000000000293bc0	mov	w10, #0xd
0000000000293bc4	ldrb	w11, [x8]
0000000000293bc8	cmp	w11, #0xa
0000000000293bcc	b.ne	0x293bd4
0000000000293bd0	strb	w10, [x8]
0000000000293bd4	add	x8, x8, #0x1
0000000000293bd8	subs	x9, x9, #0x1
0000000000293bdc	b.ne	0x293bc4
0000000000293be0	add	x0, x19, #0x10
0000000000293be4	add	x1, sp, #0x8
0000000000293be8	bl	__ZN9CDXStringpLERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000293bec	ldrsb	w8, [sp, #0x1f]
0000000000293bf0	tbz	w8, #0x1f, 0x293bfc
0000000000293bf4	ldr	x0, [sp, #0x8]
0000000000293bf8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000293bfc	ldp	x29, x30, [sp, #0x30]
0000000000293c00	ldp	x20, x19, [sp, #0x20]
0000000000293c04	add	sp, sp, #0x40
0000000000293c08	ret
0000000000293c0c	mov	x19, x0
0000000000293c10	ldrsb	w8, [sp, #0x1f]
0000000000293c14	tbz	w8, #0x1f, 0x293c20
0000000000293c18	ldr	x0, [sp, #0x8]
0000000000293c1c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000293c20	mov	x0, x19
0000000000293c24	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXMLStringHandler::~CDXMLStringHandler()`

- **符号原名**：`__ZN18CDXMLStringHandlerD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
0000000000295258	stp	x20, x19, [sp, #-0x20]!
000000000029525c	stp	x29, x30, [sp, #0x10]
0000000000295260	add	x29, sp, #0x10
0000000000295264	mov	x19, x0
0000000000295268	adrp	x8, 1838 ; 0x9c3000
000000000029526c	add	x8, x8, #0x3d8
0000000000295270	str	x8, [x0]
0000000000295274	ldr	x0, [x0, #0x28]
0000000000295278	cbz	x0, 0x295284
000000000029527c	str	x0, [x19, #0x30]
0000000000295280	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000295284	ldrsb	w8, [x19, #0x27]
0000000000295288	tbz	w8, #0x1f, 0x295294
000000000029528c	ldr	x0, [x19, #0x10]
0000000000295290	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000295294	mov	x0, x19
0000000000295298	ldp	x29, x30, [sp, #0x10]
000000000029529c	ldp	x20, x19, [sp], #0x20
00000000002952a0	ret
```

### `CDXMLStringHandler::~CDXMLStringHandler()`

- **符号原名**：`__ZN18CDXMLStringHandlerD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000294938	stp	x29, x30, [sp, #-0x10]!
000000000029493c	mov	x29, sp
0000000000294940	bl	__ZN18CDXMLStringHandlerD2Ev
0000000000294944	ldp	x29, x30, [sp], #0x10
0000000000294948	b	0x889280 ; symbol stub for: __ZdlPv
```

