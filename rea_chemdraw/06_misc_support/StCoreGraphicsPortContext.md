# 类反汇编规范：`StCoreGraphicsPortContext`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `StCoreGraphicsPortContext::StCoreGraphicsPortContext(CwCoreGraphicsPort const&)` | 1 | Trivial/Inline |
| `StCoreGraphicsPortContext::GetContext(bool, double, bool, bool) const` | 71 | Complex |
| `StCoreGraphicsPortContext::~StCoreGraphicsPortContext()` | 1 | Trivial/Inline |
| `StCoreGraphicsPortContext::StCoreGraphicsPortContext(CwCoreGraphicsPort const&)` | 53 | Complex |
| `StCoreGraphicsPortContext::~StCoreGraphicsPortContext()` | 17 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `StCoreGraphicsPortContext::GetContext(bool, double, bool, bool) const`

- **符号原名**：`__ZNK25StCoreGraphicsPortContext10GetContextEbdbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：71 行

```asm
000000000028bf5c	sub	sp, sp, #0x80
000000000028bf60	stp	d11, d10, [sp, #0x30]
000000000028bf64	stp	d9, d8, [sp, #0x40]
000000000028bf68	stp	x22, x21, [sp, #0x50]
000000000028bf6c	stp	x20, x19, [sp, #0x60]
000000000028bf70	stp	x29, x30, [sp, #0x70]
000000000028bf74	add	x29, sp, #0x70
000000000028bf78	mov	x19, x0
000000000028bf7c	adrp	x8, 1007 ; 0x67a000
000000000028bf80	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000028bf84	ldr	x8, [x8]
000000000028bf88	str	x8, [sp, #0x28]
000000000028bf8c	ldr	x0, [x0, #0x8]
000000000028bf90	cbz	x0, 0x28c040
000000000028bf94	mov	x21, x3
000000000028bf98	mov	x20, x2
000000000028bf9c	fmov	d8, d0
000000000028bfa0	bl	0x572bc0 ; symbol stub for: _CGContextSetShouldAntialias
000000000028bfa4	cbz	w21, 0x28c008
000000000028bfa8	ldr	x0, [x19]
000000000028bfac	bl	__ZNK10CwPortBase8GetScaleEv
000000000028bfb0	cbz	x0, 0x28c008
000000000028bfb4	ldr	d11, [x0, #0x8]
000000000028bfb8	ldp	d9, d10, [x0, #0x20]
000000000028bfbc	ldp	w8, w9, [x0, #0x10]
000000000028bfc0	ldr	x0, [x19, #0x8]
000000000028bfc4	scvtf	d0, w8
000000000028bfc8	scvtf	d1, w9
000000000028bfcc	bl	0x572c14 ; symbol stub for: _CGContextTranslateCTM
000000000028bfd0	fcmp	d11, #0.0
000000000028bfd4	b.eq	0x28bff8
000000000028bfd8	fmov	d0, #1.00000000
000000000028bfdc	fcmp	d8, d0
000000000028bfe0	fcsel	d1, d0, d11, lt
000000000028bfe4	fmul	d8, d1, d8
000000000028bfe8	fdiv	d0, d0, d11
000000000028bfec	ldr	x0, [x19, #0x8]
000000000028bff0	fmov	d1, d0
000000000028bff4	bl	0x572b60 ; symbol stub for: _CGContextScaleCTM
000000000028bff8	ldr	x0, [x19, #0x8]
000000000028bffc	fneg	d0, d9
000000000028c000	fneg	d1, d10
000000000028c004	bl	0x572c14 ; symbol stub for: _CGContextTranslateCTM
000000000028c008	fmov	d0, #1.00000000
000000000028c00c	fcmp	d8, d0
000000000028c010	b.lt	0x28c030
000000000028c014	stp	d8, d8, [sp, #0x8]
000000000028c018	stp	xzr, xzr, [sp, #0x18]
000000000028c01c	ldr	x0, [x19, #0x8]
000000000028c020	movi	d0, #0000000000000000
000000000028c024	add	x1, sp, #0x8
000000000028c028	mov	w2, #0x2
000000000028c02c	bl	0x572b90 ; symbol stub for: _CGContextSetLineDash
000000000028c030	ldr	x0, [x19, #0x8]
000000000028c034	mov	x1, x20
000000000028c038	bl	0x572b84 ; symbol stub for: _CGContextSetLineCap
000000000028c03c	ldr	x0, [x19, #0x8]
000000000028c040	ldr	x8, [sp, #0x28]
000000000028c044	adrp	x9, 1006 ; 0x67a000
000000000028c048	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000028c04c	ldr	x9, [x9]
000000000028c050	cmp	x9, x8
000000000028c054	b.ne	0x28c074
000000000028c058	ldp	x29, x30, [sp, #0x70]
000000000028c05c	ldp	x20, x19, [sp, #0x60]
000000000028c060	ldp	x22, x21, [sp, #0x50]
000000000028c064	ldp	d9, d8, [sp, #0x40]
000000000028c068	ldp	d11, d10, [sp, #0x30]
000000000028c06c	add	sp, sp, #0x80
000000000028c070	ret
000000000028c074	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
```

### `StCoreGraphicsPortContext::StCoreGraphicsPortContext(CwCoreGraphicsPort const&)`

- **符号原名**：`__ZN25StCoreGraphicsPortContextC2ERK18CwCoreGraphicsPort`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：53 行

```asm
0000000000290f78	stp	x24, x23, [sp, #-0x40]!
0000000000290f7c	stp	x22, x21, [sp, #0x10]
0000000000290f80	stp	x20, x19, [sp, #0x20]
0000000000290f84	stp	x29, x30, [sp, #0x30]
0000000000290f88	add	x29, sp, #0x30
0000000000290f8c	mov	x19, x0
0000000000290f90	str	x1, [x0]
0000000000290f94	ldr	x0, [x1, #0x88]
0000000000290f98	bl	0x572b3c ; symbol stub for: _CGContextRetain
0000000000290f9c	str	x0, [x19, #0x8]
0000000000290fa0	cbz	x0, 0x29101c
0000000000290fa4	adrp	x22, 1080 ; 0x6c8000
0000000000290fa8	ldr	x0, [x22, #0x868] ; Objc class ref: bad class ref
0000000000290fac	bl	_objc_msgSend$saveGraphicsState
0000000000290fb0	ldr	x0, [x22, #0x868]
0000000000290fb4	bl	_objc_msgSend$currentContext
0000000000290fb8	mov	x29, x29
0000000000290fbc	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000290fc0	bl	0x575fec ; symbol stub for: _objc_retainAutorelease
0000000000290fc4	mov	x20, x0
0000000000290fc8	bl	_objc_msgSend$CGContext
0000000000290fcc	mov	x21, x0
0000000000290fd0	ldr	x23, [x19, #0x8]
0000000000290fd4	mov	x0, x20
0000000000290fd8	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000290fdc	cmp	x21, x23
0000000000290fe0	b.eq	0x291014
0000000000290fe4	ldr	x0, [x22, #0x868]
0000000000290fe8	ldr	x2, [x19, #0x8]
0000000000290fec	mov	w3, #0x1
0000000000290ff0	bl	"_objc_msgSend$graphicsContextWithCGContext:flipped:"
0000000000290ff4	mov	x29, x29
0000000000290ff8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000290ffc	mov	x20, x0
0000000000291000	ldr	x0, [x22, #0x868]
0000000000291004	mov	x2, x20
0000000000291008	bl	"_objc_msgSend$setCurrentContext:"
000000000029100c	mov	x0, x20
0000000000291010	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000291014	ldr	x0, [x19, #0x8]
0000000000291018	bl	0x572b54 ; symbol stub for: _CGContextSaveGState
000000000029101c	mov	x0, x19
0000000000291020	ldp	x29, x30, [sp, #0x30]
0000000000291024	ldp	x20, x19, [sp, #0x20]
0000000000291028	ldp	x22, x21, [sp, #0x10]
000000000029102c	ldp	x24, x23, [sp], #0x40
0000000000291030	ret
0000000000291034	b	0x291038
0000000000291038	mov	x19, x0
000000000029103c	mov	x0, x20
0000000000291040	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000291044	mov	x0, x19
0000000000291048	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `StCoreGraphicsPortContext::~StCoreGraphicsPortContext()`

- **符号原名**：`__ZN25StCoreGraphicsPortContextD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
000000000029104c	stp	x20, x19, [sp, #-0x20]!
0000000000291050	stp	x29, x30, [sp, #0x10]
0000000000291054	add	x29, sp, #0x10
0000000000291058	mov	x19, x0
000000000029105c	ldr	x0, [x0, #0x8]
0000000000291060	cbz	x0, 0x29107c
0000000000291064	bl	0x572b30 ; symbol stub for: _CGContextRestoreGState
0000000000291068	adrp	x8, 1079 ; 0x6c8000
000000000029106c	ldr	x0, [x8, #0x868] ; Objc class ref: bad class ref
0000000000291070	bl	_objc_msgSend$restoreGraphicsState
0000000000291074	ldr	x0, [x19, #0x8]
0000000000291078	bl	0x572b24 ; symbol stub for: _CGContextRelease
000000000029107c	mov	x0, x19
0000000000291080	ldp	x29, x30, [sp, #0x10]
0000000000291084	ldp	x20, x19, [sp], #0x20
0000000000291088	ret
000000000029108c	bl	___clang_call_terminate
```

