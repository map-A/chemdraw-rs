# 类反汇编规范：`StereoObj`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `StereoObj::GetTypeName()` | 12 | Medium |
| `StereoObj::StereoObj(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, bool)` | 1375 | Complex |
| `StereoObj::StereoObj(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, bool)` | 1 | Trivial/Inline |
| `StereoObj::~StereoObj()` | 1 | Trivial/Inline |
| `StereoObj::~StereoObj()` | 5 | Medium |
| `StereoObj::~StereoObj()` | 21 | Medium |
| `StereoObj::StereoObj(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, StereoObj::StereoType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>)` | 66 | Complex |
| `StereoObj::StereoObj(StereoObj const&)` | 67 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `StereoObj::StereoObj(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, bool)`

- **符号原名**：`__ZN9StereoObjC2ENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1375 行

```asm
000000000000510c	sub	sp, sp, #0x130
0000000000005110	stp	x28, x27, [sp, #0xd0]
0000000000005114	stp	x26, x25, [sp, #0xe0]
0000000000005118	stp	x24, x23, [sp, #0xf0]
000000000000511c	stp	x22, x21, [sp, #0x100]
0000000000005120	stp	x20, x19, [sp, #0x110]
0000000000005124	stp	x29, x30, [sp, #0x120]
0000000000005128	add	x29, sp, #0x120
000000000000512c	mov	x24, x2
0000000000005130	mov	x23, x1
0000000000005134	mov	x19, x0
0000000000005138	bl	__ZN8ccObjectC2Ev
000000000000513c	adrp	x8, 2464 ; 0x9a5000
0000000000005140	add	x8, x8, #0x440
0000000000005144	add	x8, x8, #0x10
0000000000005148	str	x8, [x0]
000000000000514c	movi.2d	v0, #0000000000000000
0000000000005150	mov	x20, x0
0000000000005154	str	q0, [x20, #0x18]!
0000000000005158	add	x21, x0, #0x30
000000000000515c	add	x22, x0, #0x58
0000000000005160	stur	q0, [x0, #0x28]
0000000000005164	stur	q0, [x0, #0x38]
0000000000005168	mov	x0, x22
000000000000516c	mov	w1, #-0x1
0000000000005170	bl	__ZN5ccSetC1Ei
0000000000005174	adrp	x1, 2320 ; 0x915000
0000000000005178	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000000517c	mov	x0, x20
0000000000005180	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000005184	adrp	x1, 2320 ; 0x915000
0000000000005188	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000000518c	mov	x0, x21
0000000000005190	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000005194	movi	d0, #0xffffffff00000000
0000000000005198	str	d0, [x19, #0x48]
000000000000519c	mov	w8, #-0x1
00000000000051a0	str	w8, [x19, #0x50]
00000000000051a4	strh	wzr, [x19, #0xb0]
00000000000051a8	ldrsb	w8, [x23, #0x17]
00000000000051ac	tbnz	w8, #0x1f, 0x51f0
00000000000051b0	and	w8, w8, #0xff
00000000000051b4	cmp	w8, #0x3
00000000000051b8	b.hi	0x52b0
00000000000051bc	adrp	x9, 2387 ; 0x958000
00000000000051c0	add	x9, x9, #0x2cc
00000000000051c4	adr	x10, #16
00000000000051c8	ldrb	w11, [x9, x8]
00000000000051cc	add	x10, x10, x11, lsl #2
00000000000051d0	br	x10
00000000000051d4	ldrb	w9, [x23]
00000000000051d8	mov	w8, #0x1
00000000000051dc	cmp	w9, #0x2b
00000000000051e0	b.eq	0x531c
00000000000051e4	cmp	w9, #0x2d
00000000000051e8	b.eq	0x531c
00000000000051ec	b	0x52b0
00000000000051f0	ldr	x8, [x23, #0x8]
00000000000051f4	cbz	x8, 0x532c
00000000000051f8	cmp	x8, #0x1
00000000000051fc	b.eq	0x5308
0000000000005200	cmp	x8, #0x2
0000000000005204	b.ne	0x5220
0000000000005208	ldr	x8, [x23]
000000000000520c	ldrh	w8, [x8]
0000000000005210	mov	w9, #0x2d2b
0000000000005214	cmp	w8, w9
0000000000005218	b.eq	0x5318
000000000000521c	ldr	x8, [x23, #0x8]
0000000000005220	cmp	x8, #0x3
0000000000005224	b.ne	0x5250
0000000000005228	ldr	x8, [x23]
000000000000522c	ldrh	w9, [x8]
0000000000005230	mov	w10, #0x2f2b
0000000000005234	eor	w9, w9, w10
0000000000005238	ldrb	w8, [x8, #0x2]
000000000000523c	mov	w10, #0x2d
0000000000005240	eor	w8, w8, w10
0000000000005244	orr	w8, w9, w8
0000000000005248	cbz	w8, 0x5318
000000000000524c	ldr	x8, [x23, #0x8]
0000000000005250	cmp	x8, #0x2
0000000000005254	b.ne	0x52b0
0000000000005258	ldr	x9, [x23]
000000000000525c	b	0x52a0
0000000000005260	ldrh	w9, [x23]
0000000000005264	mov	w10, #0x2d2b
0000000000005268	cmp	w9, w10
000000000000526c	b.ne	0x5294
0000000000005270	b	0x5318
0000000000005274	ldrh	w9, [x23]
0000000000005278	mov	w10, #0x2f2b
000000000000527c	eor	w9, w9, w10
0000000000005280	ldrb	w10, [x23, #0x2]
0000000000005284	mov	w11, #0x2d
0000000000005288	eor	w10, w10, w11
000000000000528c	orr	w9, w9, w10
0000000000005290	cbz	w9, 0x5318
0000000000005294	mov	x9, x23
0000000000005298	cmp	w8, #0x2
000000000000529c	b.ne	0x52b0
00000000000052a0	ldrh	w8, [x9]
00000000000052a4	mov	w9, #0x2f2b
00000000000052a8	cmp	w8, w9
00000000000052ac	b.eq	0x5318
00000000000052b0	adrp	x1, 2320 ; 0x915000
00000000000052b4	add	x1, x1, #0x453 ; literal pool for: "atactic"
00000000000052b8	mov	x0, x23
00000000000052bc	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
00000000000052c0	tbnz	w0, #0x0, 0x5318
00000000000052c4	adrp	x1, 2320 ; 0x915000
00000000000052c8	add	x1, x1, #0x45b ; literal pool for: "isotactic"
00000000000052cc	mov	x0, x23
00000000000052d0	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
00000000000052d4	tbnz	w0, #0x0, 0x5318
00000000000052d8	adrp	x1, 2320 ; 0x915000
00000000000052dc	add	x1, x1, #0x465 ; literal pool for: "syndiotactic"
00000000000052e0	mov	x0, x23
00000000000052e4	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
00000000000052e8	tbnz	w0, #0x0, 0x5318
00000000000052ec	adrp	x1, 2320 ; 0x915000
00000000000052f0	add	x1, x1, #0x3dd ; literal pool for: "cis"
00000000000052f4	mov	x0, x23
00000000000052f8	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
00000000000052fc	tbz	w0, #0x0, 0x536c
0000000000005300	mov	w8, #0x8
0000000000005304	b	0x531c
0000000000005308	ldr	x9, [x23]
000000000000530c	ldrb	w9, [x9]
0000000000005310	cmp	w9, #0x2b
0000000000005314	b.ne	0x5350
0000000000005318	mov	w8, #0x1
000000000000531c	str	w8, [x19, #0x48]
0000000000005320	mov	x0, x20
0000000000005324	mov	x1, x23
0000000000005328	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000000532c	mov	x0, x19
0000000000005330	ldp	x29, x30, [sp, #0x120]
0000000000005334	ldp	x20, x19, [sp, #0x110]
0000000000005338	ldp	x22, x21, [sp, #0x100]
000000000000533c	ldp	x24, x23, [sp, #0xf0]
0000000000005340	ldp	x26, x25, [sp, #0xe0]
0000000000005344	ldp	x28, x27, [sp, #0xd0]
0000000000005348	add	sp, sp, #0x130
000000000000534c	ret
0000000000005350	cmp	x8, #0x2
0000000000005354	b.eq	0x5208
0000000000005358	cmp	x8, #0x1
000000000000535c	b.ne	0x5220
0000000000005360	cmp	w9, #0x2d
0000000000005364	b.ne	0x5200
0000000000005368	b	0x5318
000000000000536c	adrp	x1, 2320 ; 0x915000
0000000000005370	add	x1, x1, #0x3e1 ; literal pool for: "trans"
0000000000005374	mov	x0, x23
0000000000005378	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
000000000000537c	tbz	w0, #0x0, 0x5388
0000000000005380	mov	w8, #0x9
0000000000005384	b	0x531c
0000000000005388	adrp	x1, 2320 ; 0x915000
000000000000538c	add	x1, x1, #0x3e7 ; literal pool for: "cis+trans"
0000000000005390	mov	x0, x23
0000000000005394	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
0000000000005398	tbnz	w0, #0x0, 0x53b0
000000000000539c	adrp	x1, 2320 ; 0x915000
00000000000053a0	add	x1, x1, #0x472 ; literal pool for: "cisandtrans"
00000000000053a4	mov	x0, x23
00000000000053a8	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
00000000000053ac	tbz	w0, #0x0, 0x53b8
00000000000053b0	mov	w8, #0xa
00000000000053b4	b	0x531c
00000000000053b8	adrp	x1, 2320 ; 0x915000
00000000000053bc	add	x1, x1, #0x3f1 ; literal pool for: "allcis"
00000000000053c0	mov	x0, x23
00000000000053c4	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
00000000000053c8	tbz	w0, #0x0, 0x53d4
00000000000053cc	mov	w8, #0xb
00000000000053d0	b	0x531c
00000000000053d4	adrp	x1, 2320 ; 0x915000
00000000000053d8	add	x1, x1, #0x3f8 ; literal pool for: "alltrans"
00000000000053dc	mov	x0, x23
00000000000053e0	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
00000000000053e4	tbz	w0, #0x0, 0x53f0
00000000000053e8	mov	w8, #0xc
00000000000053ec	b	0x531c
00000000000053f0	adrp	x1, 2320 ; 0x915000
00000000000053f4	add	x1, x1, #0x401 ; literal pool for: "meso"
00000000000053f8	mov	x0, x23
00000000000053fc	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
0000000000005400	tbz	w0, #0x0, 0x540c
0000000000005404	mov	w8, #0xd
0000000000005408	b	0x531c
000000000000540c	adrp	x1, 2320 ; 0x915000
0000000000005410	add	x1, x1, #0x47e ; literal pool for: "xi"
0000000000005414	mov	x0, x23
0000000000005418	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
000000000000541c	tbz	w0, #0x0, 0x5428
0000000000005420	mov	w8, #0x10
0000000000005424	b	0x531c
0000000000005428	adrp	x1, 2320 ; 0x915000
000000000000542c	add	x1, x1, #0x414 ; literal pool for: "rac"
0000000000005430	mov	x0, x23
0000000000005434	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
0000000000005438	tbnz	w0, #0x0, 0x5450
000000000000543c	adrp	x1, 2320 ; 0x915000
0000000000005440	add	x1, x1, #0x481 ; literal pool for: "racemic"
0000000000005444	mov	x0, x23
0000000000005448	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
000000000000544c	tbz	w0, #0x0, 0x5458
0000000000005450	mov	w8, #0x11
0000000000005454	b	0x531c
0000000000005458	adrp	x1, 2320 ; 0x915000
000000000000545c	add	x1, x1, #0x418 ; literal pool for: "rel"
0000000000005460	mov	x0, x23
0000000000005464	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
0000000000005468	tbz	w0, #0x0, 0x5474
000000000000546c	mov	w8, #0x12
0000000000005470	b	0x531c
0000000000005474	adrp	x1, 2320 ; 0x915000
0000000000005478	add	x1, x1, #0x41c ; literal pool for: "ent"
000000000000547c	mov	x0, x23
0000000000005480	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
0000000000005484	tbz	w0, #0x0, 0x5490
0000000000005488	mov	w8, #0x13
000000000000548c	b	0x531c
0000000000005490	adrp	x1, 2320 ; 0x915000
0000000000005494	add	x1, x1, #0x420 ; literal pool for: "endo"
0000000000005498	mov	x0, x23
000000000000549c	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
00000000000054a0	tbz	w0, #0x0, 0x54ac
00000000000054a4	mov	w8, #0x14
00000000000054a8	b	0x531c
00000000000054ac	adrp	x1, 2320 ; 0x915000
00000000000054b0	add	x1, x1, #0x425 ; literal pool for: "exo"
00000000000054b4	mov	x0, x23
00000000000054b8	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
00000000000054bc	tbz	w0, #0x0, 0x54c8
00000000000054c0	mov	w8, #0x15
00000000000054c4	b	0x531c
00000000000054c8	adrp	x1, 2320 ; 0x915000
00000000000054cc	add	x1, x1, #0x429 ; literal pool for: "syn"
00000000000054d0	mov	x0, x23
00000000000054d4	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
00000000000054d8	tbz	w0, #0x0, 0x54e4
00000000000054dc	mov	w8, #0x16
00000000000054e0	b	0x531c
00000000000054e4	adrp	x1, 2320 ; 0x915000
00000000000054e8	add	x1, x1, #0x42d ; literal pool for: "anti"
00000000000054ec	mov	x0, x23
00000000000054f0	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
; ... (truncated 1125 instructions)
```

### `StereoObj::StereoObj(StereoObj const&)`

- **符号原名**：`__ZN9StereoObjC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：67 行

```asm
00000000000111b4	stp	x22, x21, [sp, #-0x30]!
00000000000111b8	stp	x20, x19, [sp, #0x10]
00000000000111bc	stp	x29, x30, [sp, #0x20]
00000000000111c0	add	x29, sp, #0x20
00000000000111c4	mov	x21, x1
00000000000111c8	mov	x19, x0
00000000000111cc	bl	__ZN8ccObjectC2Ev
00000000000111d0	adrp	x8, 2452 ; 0x9a5000
00000000000111d4	add	x8, x8, #0x440
00000000000111d8	add	x8, x8, #0x10
00000000000111dc	mov	x20, x0
00000000000111e0	str	x8, [x20], #0x18
00000000000111e4	ldrsb	w8, [x21, #0x2f]
00000000000111e8	tbnz	w8, #0x1f, 0x11204
00000000000111ec	add	x8, x21, #0x18
00000000000111f0	ldr	q0, [x8]
00000000000111f4	ldr	x8, [x8, #0x10]
00000000000111f8	str	x8, [x20, #0x10]
00000000000111fc	str	q0, [x20]
0000000000011200	b	0x11210
0000000000011204	ldp	x1, x2, [x21, #0x18]
0000000000011208	mov	x0, x20
000000000001120c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000011210	add	x22, x19, #0x30
0000000000011214	ldrsb	w8, [x21, #0x47]
0000000000011218	tbnz	w8, #0x1f, 0x11234
000000000001121c	add	x8, x21, #0x30
0000000000011220	ldr	q0, [x8]
0000000000011224	ldr	x8, [x8, #0x10]
0000000000011228	str	x8, [x22, #0x10]
000000000001122c	str	q0, [x22]
0000000000011230	b	0x11240
0000000000011234	ldp	x1, x2, [x21, #0x30]
0000000000011238	mov	x0, x22
000000000001123c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000011240	ldr	d0, [x21, #0x48]
0000000000011244	str	d0, [x19, #0x48]
0000000000011248	ldr	w8, [x21, #0x50]
000000000001124c	str	w8, [x19, #0x50]
0000000000011250	add	x0, x19, #0x58
0000000000011254	add	x1, x21, #0x58
0000000000011258	bl	__ZN5ccSetC1ERKS_
000000000001125c	strb	wzr, [x19, #0xb0]
0000000000011260	ldrb	w8, [x21, #0xb1]
0000000000011264	strb	w8, [x19, #0xb1]
0000000000011268	mov	x0, x19
000000000001126c	ldp	x29, x30, [sp, #0x20]
0000000000011270	ldp	x20, x19, [sp, #0x10]
0000000000011274	ldp	x22, x21, [sp], #0x30
0000000000011278	ret
000000000001127c	mov	x21, x0
0000000000011280	b	0x112a0
0000000000011284	mov	x21, x0
0000000000011288	b	0x112b0
000000000001128c	mov	x21, x0
0000000000011290	ldrsb	w8, [x19, #0x47]
0000000000011294	tbz	w8, #0x1f, 0x112a0
0000000000011298	ldr	x0, [x22]
000000000001129c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000112a0	ldrsb	w8, [x19, #0x2f]
00000000000112a4	tbz	w8, #0x1f, 0x112b0
00000000000112a8	ldr	x0, [x20]
00000000000112ac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000112b0	mov	x0, x19
00000000000112b4	bl	__ZN8ccObjectD2Ev
00000000000112b8	mov	x0, x21
00000000000112bc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `StereoObj::StereoObj(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, StereoObj::StereoType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>)`

- **符号原名**：`__ZN9StereoObjC2ENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS_10StereoTypeES6_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：66 行

```asm
00000000000109f4	stp	x24, x23, [sp, #-0x40]!
00000000000109f8	stp	x22, x21, [sp, #0x10]
00000000000109fc	stp	x20, x19, [sp, #0x20]
0000000000010a00	stp	x29, x30, [sp, #0x30]
0000000000010a04	add	x29, sp, #0x30
0000000000010a08	mov	x23, x3
0000000000010a0c	mov	x21, x2
0000000000010a10	mov	x22, x1
0000000000010a14	mov	x19, x0
0000000000010a18	bl	__ZN8ccObjectC2Ev
0000000000010a1c	adrp	x8, 2453 ; 0x9a5000
0000000000010a20	add	x8, x8, #0x440
0000000000010a24	add	x8, x8, #0x10
0000000000010a28	mov	x20, x0
0000000000010a2c	str	x8, [x20], #0x18
0000000000010a30	ldrsb	w8, [x22, #0x17]
0000000000010a34	tbnz	w8, #0x1f, 0x10a4c
0000000000010a38	ldr	q0, [x22]
0000000000010a3c	ldr	x8, [x22, #0x10]
0000000000010a40	str	x8, [x20, #0x10]
0000000000010a44	str	q0, [x20]
0000000000010a48	b	0x10a58
0000000000010a4c	ldp	x1, x2, [x22]
0000000000010a50	mov	x0, x20
0000000000010a54	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000010a58	add	x22, x19, #0x30
0000000000010a5c	ldrsb	w8, [x23, #0x17]
0000000000010a60	tbnz	w8, #0x1f, 0x10a78
0000000000010a64	ldr	q0, [x23]
0000000000010a68	ldr	x8, [x23, #0x10]
0000000000010a6c	str	x8, [x22, #0x10]
0000000000010a70	str	q0, [x22]
0000000000010a74	b	0x10a84
0000000000010a78	ldp	x1, x2, [x23]
0000000000010a7c	mov	x0, x22
0000000000010a80	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000010a84	str	w21, [x19, #0x48]
0000000000010a88	movi.2d	v0, #0xffffffffffffffff
0000000000010a8c	stur	d0, [x19, #0x4c]
0000000000010a90	add	x0, x19, #0x58
0000000000010a94	mov	w1, #-0x1
0000000000010a98	bl	__ZN5ccSetC1Ei
0000000000010a9c	strh	wzr, [x19, #0xb0]
0000000000010aa0	mov	x0, x19
0000000000010aa4	ldp	x29, x30, [sp, #0x30]
0000000000010aa8	ldp	x20, x19, [sp, #0x20]
0000000000010aac	ldp	x22, x21, [sp, #0x10]
0000000000010ab0	ldp	x24, x23, [sp], #0x40
0000000000010ab4	ret
0000000000010ab8	mov	x21, x0
0000000000010abc	b	0x10adc
0000000000010ac0	mov	x21, x0
0000000000010ac4	b	0x10aec
0000000000010ac8	mov	x21, x0
0000000000010acc	ldrsb	w8, [x19, #0x47]
0000000000010ad0	tbz	w8, #0x1f, 0x10adc
0000000000010ad4	ldr	x0, [x22]
0000000000010ad8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000010adc	ldrsb	w8, [x19, #0x2f]
0000000000010ae0	tbz	w8, #0x1f, 0x10aec
0000000000010ae4	ldr	x0, [x20]
0000000000010ae8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000010aec	mov	x0, x19
0000000000010af0	bl	__ZN8ccObjectD2Ev
0000000000010af4	mov	x0, x21
0000000000010af8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `StereoObj::~StereoObj()`

- **符号原名**：`__ZN9StereoObjD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
000000000000bd8c	stp	x20, x19, [sp, #-0x20]!
000000000000bd90	stp	x29, x30, [sp, #0x10]
000000000000bd94	add	x29, sp, #0x10
000000000000bd98	mov	x19, x0
000000000000bd9c	adrp	x8, 2458 ; 0x9a5000
000000000000bda0	add	x8, x8, #0x440
000000000000bda4	add	x8, x8, #0x10
000000000000bda8	str	x8, [x0], #0x58
000000000000bdac	bl	__ZN5ccSetD1Ev
000000000000bdb0	ldrsb	w8, [x19, #0x47]
000000000000bdb4	tbz	w8, #0x1f, 0xbdc0
000000000000bdb8	ldr	x0, [x19, #0x30]
000000000000bdbc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000000bdc0	ldrsb	w8, [x19, #0x2f]
000000000000bdc4	tbz	w8, #0x1f, 0xbdd0
000000000000bdc8	ldr	x0, [x19, #0x18]
000000000000bdcc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000000bdd0	mov	x0, x19
000000000000bdd4	ldp	x29, x30, [sp, #0x10]
000000000000bdd8	ldp	x20, x19, [sp], #0x20
000000000000bddc	b	__ZN8ccObjectD2Ev
```

### `StereoObj::GetTypeName()`

- **符号原名**：`__ZN9StereoObj11GetTypeNameEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
00000000000050dc	mov	x9, x0
00000000000050e0	mov	x0, x8
00000000000050e4	ldrsw	x8, [x9, #0x48]
00000000000050e8	cmp	w8, #0x17
00000000000050ec	b.hi	0x5100
00000000000050f0	adrp	x9, 2464 ; 0x9a5000
00000000000050f4	add	x9, x9, #0x4c8
00000000000050f8	ldr	x1, [x9, x8, lsl #3]
00000000000050fc	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000005100	adrp	x1, 2320 ; 0x915000
0000000000005104	add	x1, x1, #0x2f9 ; literal pool for: ""
0000000000005108	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
```

### `StereoObj::~StereoObj()`

- **符号原名**：`__ZN9StereoObjD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000000bd1c	stp	x29, x30, [sp, #-0x10]!
000000000000bd20	mov	x29, sp
000000000000bd24	bl	__ZN9StereoObjD2Ev
000000000000bd28	ldp	x29, x30, [sp], #0x10
000000000000bd2c	b	0x889280 ; symbol stub for: __ZdlPv
```

