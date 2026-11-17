# 类反汇编规范：`MonomerColorizer`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MonomerColorizer::GetShapeColor(cceMonomerTemplate const&) const` | 177 | Complex |
| `MonomerColorizer::GetLabelColor(cceMonomerTemplate const&) const` | 76 | Complex |
| `MonomerColorizer::GetAnnotationIndicatorColor() const` | 3 | Trivial/Inline |
| `MonomerColorizer::GetAnnotationIndicatorOutlineColor() const` | 3 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MonomerColorizer::GetShapeColor(cceMonomerTemplate const&) const`

- **符号原名**：`__ZNK16MonomerColorizer13GetShapeColorERK18cceMonomerTemplate`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：177 行

```asm
00000000004bbc48	sub	sp, sp, #0x40
00000000004bbc4c	stp	x20, x19, [sp, #0x20]
00000000004bbc50	stp	x29, x30, [sp, #0x30]
00000000004bbc54	add	x29, sp, #0x30
00000000004bbc58	mov	x20, x1
00000000004bbc5c	mov	x0, x1
00000000004bbc60	bl	0x574e64 ; symbol stub for: __ZNK18cceMonomerTemplate14GetPolymerTypeEv
00000000004bbc64	mov	x19, x0
00000000004bbc68	mov	x0, x20
00000000004bbc6c	bl	0x574e70 ; symbol stub for: __ZNK18cceMonomerTemplate16GetNaturalAnalogEv
00000000004bbc70	ldrsb	w8, [x0, #0x17]
00000000004bbc74	tbnz	w8, #0x1f, 0x4bbc8c
00000000004bbc78	ldr	q0, [x0]
00000000004bbc7c	ldr	x8, [x0, #0x10]
00000000004bbc80	str	x8, [sp, #0x10]
00000000004bbc84	str	q0, [sp]
00000000004bbc88	b	0x4bbc98
00000000004bbc8c	ldp	x1, x2, [x0]
00000000004bbc90	mov	x0, sp
00000000004bbc94	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000004bbc98	sub	w8, w19, #0x4
00000000004bbc9c	extr	w8, w19, w8, #0x2
00000000004bbca0	cmp	w8, #0x7
00000000004bbca4	b.hi	0x4bbd70
00000000004bbca8	adrp	x19, 225 ; 0x59c000
00000000004bbcac	add	x19, x19, #0xdae
00000000004bbcb0	adrp	x9, 225 ; 0x59c000
00000000004bbcb4	add	x9, x9, #0xcd8
00000000004bbcb8	adr	x10, #16
00000000004bbcbc	ldrb	w11, [x9, x8]
00000000004bbcc0	add	x10, x10, x11, lsl #2
00000000004bbcc4	br	x10
00000000004bbcc8	ldrsb	w8, [sp, #0x17]
00000000004bbccc	ldr	x9, [sp]
00000000004bbcd0	cmp	w8, #0x0
00000000004bbcd4	mov	x8, sp
00000000004bbcd8	csel	x8, x9, x8, lt
00000000004bbcdc	ldrsb	w0, [x8]
00000000004bbce0	bl	0x575af4 ; symbol stub for: ___toupper
00000000004bbce4	sub	w8, w0, #0x41
00000000004bbce8	cmp	w8, #0x18
00000000004bbcec	b.hi	0x4bbe38
00000000004bbcf0	adrp	x19, 225 ; 0x59c000
00000000004bbcf4	add	x19, x19, #0xd12
00000000004bbcf8	adrp	x9, 225 ; 0x59c000
00000000004bbcfc	add	x9, x9, #0xcf8
00000000004bbd00	adr	x10, #16
00000000004bbd04	ldrb	w11, [x9, x8]
00000000004bbd08	add	x10, x10, x11, lsl #2
00000000004bbd0c	br	x10
00000000004bbd10	adrp	x19, 225 ; 0x59c000
00000000004bbd14	add	x19, x19, #0xd2a
00000000004bbd18	b	0x4bbdb0
00000000004bbd1c	ldrsb	w8, [sp, #0x17]
00000000004bbd20	ldr	x9, [sp]
00000000004bbd24	cmp	w8, #0x0
00000000004bbd28	mov	x8, sp
00000000004bbd2c	csel	x8, x9, x8, lt
00000000004bbd30	ldrsb	w0, [x8]
00000000004bbd34	bl	0x575af4 ; symbol stub for: ___toupper
00000000004bbd38	sub	w8, w0, #0x41
00000000004bbd3c	cmp	w8, #0x17
00000000004bbd40	b.hi	0x4bbe04
00000000004bbd44	adrp	x19, 225 ; 0x59c000
00000000004bbd48	add	x19, x19, #0xd1e
00000000004bbd4c	adrp	x9, 225 ; 0x59c000
00000000004bbd50	add	x9, x9, #0xce0
00000000004bbd54	adr	x10, #16
00000000004bbd58	ldrb	w11, [x9, x8]
00000000004bbd5c	add	x10, x10, x11, lsl #2
00000000004bbd60	br	x10
00000000004bbd64	adrp	x19, 225 ; 0x59c000
00000000004bbd68	add	x19, x19, #0xd30
00000000004bbd6c	b	0x4bbdb0
00000000004bbd70	adrp	x19, 225 ; 0x59c000
00000000004bbd74	add	x19, x19, #0xdb4
00000000004bbd78	b	0x4bbdb0
00000000004bbd7c	ldrsb	w8, [sp, #0x17]
00000000004bbd80	ldr	x9, [sp]
00000000004bbd84	cmp	w8, #0x0
00000000004bbd88	mov	x8, sp
00000000004bbd8c	csel	x8, x9, x8, lt
00000000004bbd90	ldrsb	w0, [x8]
00000000004bbd94	bl	0x575af4 ; symbol stub for: ___toupper
00000000004bbd98	adrp	x8, 225 ; 0x59c000
00000000004bbd9c	add	x8, x8, #0xda8
00000000004bbda0	adrp	x9, 225 ; 0x59c000
00000000004bbda4	add	x9, x9, #0xd18
00000000004bbda8	cmp	w0, #0x52
00000000004bbdac	csel	x19, x9, x8, eq
00000000004bbdb0	ldrsb	w8, [sp, #0x17]
00000000004bbdb4	tbz	w8, #0x1f, 0x4bbdc0
00000000004bbdb8	ldr	x0, [sp]
00000000004bbdbc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004bbdc0	mov	x0, x19
00000000004bbdc4	ldp	x29, x30, [sp, #0x30]
00000000004bbdc8	ldp	x20, x19, [sp, #0x20]
00000000004bbdcc	add	sp, sp, #0x40
00000000004bbdd0	ret
00000000004bbdd4	adrp	x19, 225 ; 0x59c000
00000000004bbdd8	add	x19, x19, #0xd24
00000000004bbddc	b	0x4bbdb0
00000000004bbde0	adrp	x19, 225 ; 0x59c000
00000000004bbde4	add	x19, x19, #0xd8a
00000000004bbde8	b	0x4bbdb0
00000000004bbdec	adrp	x19, 225 ; 0x59c000
00000000004bbdf0	add	x19, x19, #0xd54
00000000004bbdf4	b	0x4bbdb0
00000000004bbdf8	adrp	x19, 225 ; 0x59c000
00000000004bbdfc	add	x19, x19, #0xd6c
00000000004bbe00	b	0x4bbdb0
00000000004bbe04	cbnz	w0, 0x4bbe48
00000000004bbe08	adrp	x19, 225 ; 0x59c000
00000000004bbe0c	add	x19, x19, #0xd66
00000000004bbe10	b	0x4bbdb0
00000000004bbe14	adrp	x19, 225 ; 0x59c000
00000000004bbe18	add	x19, x19, #0xd12
00000000004bbe1c	b	0x4bbdb0
00000000004bbe20	adrp	x19, 225 ; 0x59c000
00000000004bbe24	add	x19, x19, #0xda2
00000000004bbe28	b	0x4bbdb0
00000000004bbe2c	adrp	x19, 225 ; 0x59c000
00000000004bbe30	add	x19, x19, #0xd9c
00000000004bbe34	b	0x4bbdb0
00000000004bbe38	cbnz	w0, 0x4bbe48
00000000004bbe3c	adrp	x19, 225 ; 0x59c000
00000000004bbe40	add	x19, x19, #0xd90
00000000004bbe44	b	0x4bbdb0
00000000004bbe48	adrp	x19, 225 ; 0x59c000
00000000004bbe4c	add	x19, x19, #0xd96
00000000004bbe50	b	0x4bbdb0
00000000004bbe54	adrp	x19, 225 ; 0x59c000
00000000004bbe58	add	x19, x19, #0xd36
00000000004bbe5c	b	0x4bbdb0
00000000004bbe60	adrp	x19, 225 ; 0x59c000
00000000004bbe64	add	x19, x19, #0xd60
00000000004bbe68	b	0x4bbdb0
00000000004bbe6c	adrp	x19, 225 ; 0x59c000
00000000004bbe70	add	x19, x19, #0xd3c
00000000004bbe74	b	0x4bbdb0
00000000004bbe78	adrp	x19, 225 ; 0x59c000
00000000004bbe7c	add	x19, x19, #0xd42
00000000004bbe80	b	0x4bbdb0
00000000004bbe84	adrp	x19, 225 ; 0x59c000
00000000004bbe88	add	x19, x19, #0xd48
00000000004bbe8c	b	0x4bbdb0
00000000004bbe90	adrp	x19, 225 ; 0x59c000
00000000004bbe94	add	x19, x19, #0xd4e
00000000004bbe98	b	0x4bbdb0
00000000004bbe9c	adrp	x19, 225 ; 0x59c000
00000000004bbea0	add	x19, x19, #0xd5a
00000000004bbea4	b	0x4bbdb0
00000000004bbea8	adrp	x19, 225 ; 0x59c000
00000000004bbeac	add	x19, x19, #0xd1e
00000000004bbeb0	b	0x4bbdb0
00000000004bbeb4	adrp	x19, 225 ; 0x59c000
00000000004bbeb8	add	x19, x19, #0xd18
00000000004bbebc	b	0x4bbdb0
00000000004bbec0	adrp	x19, 225 ; 0x59c000
00000000004bbec4	add	x19, x19, #0xd72
00000000004bbec8	b	0x4bbdb0
00000000004bbecc	adrp	x19, 225 ; 0x59c000
00000000004bbed0	add	x19, x19, #0xd78
00000000004bbed4	b	0x4bbdb0
00000000004bbed8	adrp	x19, 225 ; 0x59c000
00000000004bbedc	add	x19, x19, #0xd7e
00000000004bbee0	b	0x4bbdb0
00000000004bbee4	adrp	x19, 225 ; 0x59c000
00000000004bbee8	add	x19, x19, #0xd84
00000000004bbeec	b	0x4bbdb0
00000000004bbef0	mov	x19, x0
00000000004bbef4	ldrsb	w8, [sp, #0x17]
00000000004bbef8	tbz	w8, #0x1f, 0x4bbf04
00000000004bbefc	ldr	x0, [sp]
00000000004bbf00	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004bbf04	mov	x0, x19
00000000004bbf08	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerColorizer::GetLabelColor(cceMonomerTemplate const&) const`

- **符号原名**：`__ZNK16MonomerColorizer13GetLabelColorERK18cceMonomerTemplate`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：76 行

```asm
00000000004bbf0c	sub	sp, sp, #0x40
00000000004bbf10	stp	x20, x19, [sp, #0x20]
00000000004bbf14	stp	x29, x30, [sp, #0x30]
00000000004bbf18	add	x29, sp, #0x30
00000000004bbf1c	mov	x20, x1
00000000004bbf20	mov	x0, x1
00000000004bbf24	bl	0x574e64 ; symbol stub for: __ZNK18cceMonomerTemplate14GetPolymerTypeEv
00000000004bbf28	mov	x19, x0
00000000004bbf2c	mov	x0, x20
00000000004bbf30	bl	0x574e70 ; symbol stub for: __ZNK18cceMonomerTemplate16GetNaturalAnalogEv
00000000004bbf34	ldrsb	w8, [x0, #0x17]
00000000004bbf38	tbnz	w8, #0x1f, 0x4bbf50
00000000004bbf3c	ldr	q0, [x0]
00000000004bbf40	ldr	x8, [x0, #0x10]
00000000004bbf44	str	x8, [sp, #0x10]
00000000004bbf48	str	q0, [sp]
00000000004bbf4c	b	0x4bbf5c
00000000004bbf50	ldp	x1, x2, [x0]
00000000004bbf54	mov	x0, sp
00000000004bbf58	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000004bbf5c	cmp	w19, #0x8
00000000004bbf60	b.eq	0x4bbfbc
00000000004bbf64	cmp	w19, #0x4
00000000004bbf68	b.ne	0x4bbff4
00000000004bbf6c	ldrsb	w8, [sp, #0x17]
00000000004bbf70	ldr	x9, [sp]
00000000004bbf74	cmp	w8, #0x0
00000000004bbf78	mov	x8, sp
00000000004bbf7c	csel	x8, x9, x8, lt
00000000004bbf80	ldrsb	w0, [x8]
00000000004bbf84	bl	0x575af4 ; symbol stub for: ___toupper
00000000004bbf88	sub	w8, w0, #0x41
00000000004bbf8c	cmp	w8, #0x18
00000000004bbf90	mov	w9, #0x1
00000000004bbf94	lsl	w8, w9, w8
00000000004bbf98	mov	w9, #0x9da1
00000000004bbf9c	movk	w9, #0x1ee, lsl #16
00000000004bbfa0	and	w8, w8, w9
00000000004bbfa4	ccmp	w8, #0x0, #0x4, ls
00000000004bbfa8	ccmp	w0, #0x0, #0x4, eq
00000000004bbfac	b.eq	0x4bbff4
00000000004bbfb0	adrp	x19, 225 ; 0x59c000
00000000004bbfb4	add	x19, x19, #0xdc0
00000000004bbfb8	b	0x4bbffc
00000000004bbfbc	ldrsb	w8, [sp, #0x17]
00000000004bbfc0	ldr	x9, [sp]
00000000004bbfc4	cmp	w8, #0x0
00000000004bbfc8	mov	x8, sp
00000000004bbfcc	csel	x8, x9, x8, lt
00000000004bbfd0	ldrsb	w0, [x8]
00000000004bbfd4	bl	0x575af4 ; symbol stub for: ___toupper
00000000004bbfd8	adrp	x19, 225 ; 0x59c000
00000000004bbfdc	add	x19, x19, #0xdc0
00000000004bbfe0	cbz	w0, 0x4bbffc
00000000004bbfe4	cmp	w0, #0x41
00000000004bbfe8	b.eq	0x4bbffc
00000000004bbfec	cmp	w0, #0x58
00000000004bbff0	b.eq	0x4bbffc
00000000004bbff4	adrp	x19, 225 ; 0x59c000
00000000004bbff8	add	x19, x19, #0xdba
00000000004bbffc	ldrsb	w8, [sp, #0x17]
00000000004bc000	tbz	w8, #0x1f, 0x4bc00c
00000000004bc004	ldr	x0, [sp]
00000000004bc008	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004bc00c	mov	x0, x19
00000000004bc010	ldp	x29, x30, [sp, #0x30]
00000000004bc014	ldp	x20, x19, [sp, #0x20]
00000000004bc018	add	sp, sp, #0x40
00000000004bc01c	ret
00000000004bc020	mov	x19, x0
00000000004bc024	ldrsb	w8, [sp, #0x17]
00000000004bc028	tbz	w8, #0x1f, 0x4bc034
00000000004bc02c	ldr	x0, [sp]
00000000004bc030	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004bc034	mov	x0, x19
00000000004bc038	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

