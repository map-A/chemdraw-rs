# 类反汇编规范：`CDGraphicOrbitalDXY`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDGraphicOrbitalDXY::CalcSplines() const` | 170 | Complex |
| `CDGraphicOrbitalDXY::~CDGraphicOrbitalDXY()` | 1 | Trivial/Inline |
| `CDGraphicOrbitalDXY::~CDGraphicOrbitalDXY()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDGraphicOrbitalDXY::CalcSplines() const`

- **符号原名**：`__ZNK19CDGraphicOrbitalDXY11CalcSplinesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：170 行

```asm
00000000003af164	sub	sp, sp, #0xf0
00000000003af168	stp	d11, d10, [sp, #0x80]
00000000003af16c	stp	d9, d8, [sp, #0x90]
00000000003af170	stp	x26, x25, [sp, #0xa0]
00000000003af174	stp	x24, x23, [sp, #0xb0]
00000000003af178	stp	x22, x21, [sp, #0xc0]
00000000003af17c	stp	x20, x19, [sp, #0xd0]
00000000003af180	stp	x29, x30, [sp, #0xe0]
00000000003af184	add	x29, sp, #0xe0
00000000003af188	mov	x19, x0
00000000003af18c	ldr	x8, [x0]
00000000003af190	ldr	x9, [x8, #0x448]
00000000003af194	add	x8, sp, #0x68
00000000003af198	blr	x9
00000000003af19c	ldr	d9, [sp, #0x70]
00000000003af1a0	ldr	x8, [x19]
00000000003af1a4	ldr	x9, [x8, #0x448]
00000000003af1a8	add	x8, sp, #0x68
00000000003af1ac	mov	x0, x19
00000000003af1b0	blr	x9
00000000003af1b4	ldr	d8, [sp, #0x68]
00000000003af1b8	add	x20, x19, #0x170
00000000003af1bc	ldp	x8, x9, [x19, #0x170]
00000000003af1c0	sub	x9, x9, x8
00000000003af1c4	cmp	x9, #0x1f
00000000003af1c8	b.hi	0x3af2a0
00000000003af1cc	add	x21, x19, #0x180
00000000003af1d0	mov	x23, #0x7ffffffffffffff8
00000000003af1d4	mov	x24, #0x1fffffffffffffff
00000000003af1d8	mov	w0, #0x1c0
00000000003af1dc	bl	0x5759bc ; symbol stub for: __Znwm
00000000003af1e0	mov	x22, x0
00000000003af1e4	ldr	x1, [x19, #0x70]
00000000003af1e8	bl	__ZN8CDSplineC1EPK4Page
00000000003af1ec	ldp	x9, x8, [x19, #0x178]
00000000003af1f0	cmp	x9, x8
00000000003af1f4	b.hs	0x3af204
00000000003af1f8	str	x22, [x9], #0x8
00000000003af1fc	str	x9, [x19, #0x178]
00000000003af200	b	0x3af290
00000000003af204	ldr	x10, [x20]
00000000003af208	sub	x9, x9, x10
00000000003af20c	asr	x25, x9, #3
00000000003af210	add	x9, x25, #0x1
00000000003af214	lsr	x11, x9, #61
00000000003af218	cbnz	x11, 0x3af3f0
00000000003af21c	sub	x8, x8, x10
00000000003af220	asr	x10, x8, #2
00000000003af224	cmp	x10, x9
00000000003af228	csel	x9, x10, x9, hi
00000000003af22c	cmp	x8, x23
00000000003af230	csel	x1, x9, x24, lo
00000000003af234	cbz	x1, 0x3af244
00000000003af238	mov	x0, x21
00000000003af23c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP8CDSplineEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000003af240	b	0x3af248
00000000003af244	mov	x0, #0x0
00000000003af248	add	x10, x0, x25, lsl #3
00000000003af24c	mov	x9, x10
00000000003af250	str	x22, [x9], #0x8
00000000003af254	ldp	x11, x8, [x19, #0x170]
00000000003af258	cmp	x8, x11
00000000003af25c	b.eq	0x3af274
00000000003af260	ldr	x12, [x8, #-0x8]!
00000000003af264	str	x12, [x10, #-0x8]!
00000000003af268	cmp	x8, x11
00000000003af26c	b.ne	0x3af260
00000000003af270	ldr	x8, [x20]
00000000003af274	add	x11, x0, x1, lsl #3
00000000003af278	stp	x10, x9, [x19, #0x170]
00000000003af27c	str	x11, [x19, #0x180]
00000000003af280	cbz	x8, 0x3af290
00000000003af284	mov	x0, x8
00000000003af288	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003af28c	ldr	x9, [x19, #0x178]
00000000003af290	ldr	x8, [x20]
00000000003af294	sub	x9, x9, x8
00000000003af298	cmp	x9, #0x20
00000000003af29c	b.lo	0x3af1d8
00000000003af2a0	ldr	x21, [x8]
00000000003af2a4	ldr	x8, [x19]
00000000003af2a8	ldr	x9, [x8, #0x1f8]
00000000003af2ac	add	x8, sp, #0x50
00000000003af2b0	mov	x0, x19
00000000003af2b4	blr	x9
00000000003af2b8	add	x1, sp, #0x50
00000000003af2bc	mov	x0, x21
00000000003af2c0	fmov	d0, d8
00000000003af2c4	fmov	d1, d9
00000000003af2c8	mov	w2, #0x1
00000000003af2cc	bl	__ZL11DrawOneLobeP8CDSplineN2cs15PointTemplate3DIdEEddb
00000000003af2d0	ldr	x8, [x19, #0x170]
00000000003af2d4	ldr	x21, [x8, #0x8]
00000000003af2d8	ldr	x8, [x19]
00000000003af2dc	ldr	x9, [x8, #0x1f8]
00000000003af2e0	add	x8, sp, #0x38
00000000003af2e4	mov	x0, x19
00000000003af2e8	blr	x9
00000000003af2ec	fneg	d11, d8
00000000003af2f0	fneg	d10, d9
00000000003af2f4	add	x1, sp, #0x38
00000000003af2f8	mov	x0, x21
00000000003af2fc	fmov	d0, d11
00000000003af300	fmov	d1, d10
00000000003af304	mov	w2, #0x1
00000000003af308	bl	__ZL11DrawOneLobeP8CDSplineN2cs15PointTemplate3DIdEEddb
00000000003af30c	ldr	w8, [x19, #0x1a4]
00000000003af310	cmp	w8, #0x208
00000000003af314	b.eq	0x3af344
00000000003af318	cmp	w8, #0x8
00000000003af31c	b.ne	0x3af364
00000000003af320	ldr	x8, [x20]
00000000003af324	ldr	x0, [x8]
00000000003af328	mov	w1, #0x1
00000000003af32c	bl	__ZN8CDSpline9SetShadedEb
00000000003af330	ldr	x8, [x20]
00000000003af334	ldr	x0, [x8, #0x8]
00000000003af338	mov	w1, #0x1
00000000003af33c	bl	__ZN8CDSpline9SetShadedEb
00000000003af340	b	0x3af364
00000000003af344	ldr	x8, [x20]
00000000003af348	ldr	x0, [x8]
00000000003af34c	mov	w1, #0x1
00000000003af350	bl	__ZN8CDSpline9SetFilledEb
00000000003af354	ldr	x8, [x20]
00000000003af358	ldr	x0, [x8, #0x8]
00000000003af35c	mov	w1, #0x1
00000000003af360	bl	__ZN8CDSpline9SetFilledEb
00000000003af364	ldr	x8, [x19, #0x170]
00000000003af368	ldr	x20, [x8, #0x10]
00000000003af36c	ldr	x8, [x19]
00000000003af370	ldr	x9, [x8, #0x1f8]
00000000003af374	add	x8, sp, #0x20
00000000003af378	mov	x0, x19
00000000003af37c	blr	x9
00000000003af380	add	x1, sp, #0x20
00000000003af384	mov	x0, x20
00000000003af388	fmov	d0, d9
00000000003af38c	fmov	d1, d11
00000000003af390	mov	w2, #0x1
00000000003af394	bl	__ZL11DrawOneLobeP8CDSplineN2cs15PointTemplate3DIdEEddb
00000000003af398	ldr	x8, [x19, #0x170]
00000000003af39c	ldr	x20, [x8, #0x18]
00000000003af3a0	ldr	x8, [x19]
00000000003af3a4	ldr	x9, [x8, #0x1f8]
00000000003af3a8	add	x8, sp, #0x8
00000000003af3ac	mov	x0, x19
00000000003af3b0	blr	x9
00000000003af3b4	add	x1, sp, #0x8
00000000003af3b8	mov	x0, x20
00000000003af3bc	fmov	d0, d10
00000000003af3c0	fmov	d1, d8
00000000003af3c4	mov	w2, #0x1
00000000003af3c8	bl	__ZL11DrawOneLobeP8CDSplineN2cs15PointTemplate3DIdEEddb
00000000003af3cc	ldp	x29, x30, [sp, #0xe0]
00000000003af3d0	ldp	x20, x19, [sp, #0xd0]
00000000003af3d4	ldp	x22, x21, [sp, #0xc0]
00000000003af3d8	ldp	x24, x23, [sp, #0xb0]
00000000003af3dc	ldp	x26, x25, [sp, #0xa0]
00000000003af3e0	ldp	d9, d8, [sp, #0x90]
00000000003af3e4	ldp	d11, d10, [sp, #0x80]
00000000003af3e8	add	sp, sp, #0xf0
00000000003af3ec	ret
00000000003af3f0	mov	x0, x20
00000000003af3f4	bl	__ZNKSt3__16vectorIP8CDSplineNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
00000000003af3f8	mov	x19, x0
00000000003af3fc	mov	x0, x22
00000000003af400	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003af404	mov	x0, x19
00000000003af408	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGraphicOrbitalDXY::~CDGraphicOrbitalDXY()`

- **符号原名**：`__ZN19CDGraphicOrbitalDXYD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000003af470	stp	x29, x30, [sp, #-0x10]!
00000000003af474	mov	x29, sp
00000000003af478	bl	__ZN9CDGraphicD2Ev
00000000003af47c	ldp	x29, x30, [sp], #0x10
00000000003af480	b	0x5759a4 ; symbol stub for: __ZdlPv
```

