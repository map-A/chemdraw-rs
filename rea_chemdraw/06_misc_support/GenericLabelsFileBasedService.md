# 类反汇编规范：`GenericLabelsFileBasedService`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `GenericLabelsFileBasedService::Load()` | 57 | Complex |
| `GenericLabelsFileBasedService::~GenericLabelsFileBasedService()` | 1 | Trivial/Inline |
| `GenericLabelsFileBasedService::~GenericLabelsFileBasedService()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `GenericLabelsFileBasedService::Load()`

- **符号原名**：`__ZN29GenericLabelsFileBasedService4LoadEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：57 行

```asm
00000000000ed368	sub	sp, sp, #0x100
00000000000ed36c	stp	x20, x19, [sp, #0xe0]
00000000000ed370	stp	x29, x30, [sp, #0xf0]
00000000000ed374	add	x29, sp, #0xf0
00000000000ed378	mov	x19, x0
00000000000ed37c	add	x0, sp, #0x28
00000000000ed380	bl	__ZN6CwFileC1Ev
00000000000ed384	ldp	x8, x9, [x19, #0x8]
00000000000ed388	cmp	x8, x9
00000000000ed38c	cset	w8, eq
00000000000ed390	strb	w8, [sp, #0x27]
00000000000ed394	stp	xzr, xzr, [sp, #0x8]
00000000000ed398	str	xzr, [sp, #0x18]
00000000000ed39c	add	x2, x19, #0x20
00000000000ed3a0	add	x1, sp, #0x27
00000000000ed3a4	add	x3, sp, #0x8
00000000000ed3a8	mov	w0, #0x47
00000000000ed3ac	bl	__Z26ReadChemDrawFolderTextFilesRbR7TimeRecPNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
00000000000ed3b0	cbnz	w0, 0xed3c8
00000000000ed3b4	ldrb	w8, [sp, #0x27]
00000000000ed3b8	cbz	w8, 0xed3c8
00000000000ed3bc	add	x1, sp, #0x8
00000000000ed3c0	mov	x0, x19
00000000000ed3c4	bl	__ZN20GenericLabelsService12LoadFromTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000ed3c8	ldrsb	w8, [sp, #0x1f]
00000000000ed3cc	tbz	w8, #0x1f, 0xed3d8
00000000000ed3d0	ldr	x0, [sp, #0x8]
00000000000ed3d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000ed3d8	adrp	x8, 1446 ; 0x693000
00000000000ed3dc	add	x8, x8, #0x88
00000000000ed3e0	add	x8, x8, #0x10
00000000000ed3e4	str	x8, [sp, #0x28]
00000000000ed3e8	add	x8, sp, #0x28
00000000000ed3ec	add	x0, x8, #0x48
00000000000ed3f0	bl	__ZN16MacFileReferenceD1Ev
00000000000ed3f4	add	x0, sp, #0x28
00000000000ed3f8	bl	__ZN13FileInterfaceD2Ev
00000000000ed3fc	ldp	x29, x30, [sp, #0xf0]
00000000000ed400	ldp	x20, x19, [sp, #0xe0]
00000000000ed404	add	sp, sp, #0x100
00000000000ed408	ret
00000000000ed40c	mov	x19, x0
00000000000ed410	ldrsb	w8, [sp, #0x1f]
00000000000ed414	tbz	w8, #0x1f, 0xed420
00000000000ed418	ldr	x0, [sp, #0x8]
00000000000ed41c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000ed420	adrp	x8, 1446 ; 0x693000
00000000000ed424	add	x8, x8, #0x88
00000000000ed428	add	x8, x8, #0x10
00000000000ed42c	str	x8, [sp, #0x28]
00000000000ed430	add	x8, sp, #0x28
00000000000ed434	add	x0, x8, #0x48
00000000000ed438	bl	__ZN16MacFileReferenceD1Ev
00000000000ed43c	add	x0, sp, #0x28
00000000000ed440	bl	__ZN13FileInterfaceD2Ev
00000000000ed444	mov	x0, x19
00000000000ed448	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `GenericLabelsFileBasedService::~GenericLabelsFileBasedService()`

- **符号原名**：`__ZN29GenericLabelsFileBasedServiceD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000000ed450	stp	x29, x30, [sp, #-0x10]!
00000000000ed454	mov	x29, sp
00000000000ed458	bl	__ZN20GenericLabelsServiceD2Ev
00000000000ed45c	ldp	x29, x30, [sp], #0x10
00000000000ed460	b	0x5759a4 ; symbol stub for: __ZdlPv
```

