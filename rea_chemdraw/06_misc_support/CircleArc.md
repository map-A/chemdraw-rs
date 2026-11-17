# 类反汇编规范：`CircleArc`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CircleArc::CircleArc(double, double, DirectionOfRotation)` | 3 | Trivial/Inline |
| `CircleArc::CircleArc(double, double, DirectionOfRotation)` | 3 | Trivial/Inline |
| `CircleArc::GetAngleOfPosition(double) const` | 117 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CircleArc::GetAngleOfPosition(double) const`

- **符号原名**：`__ZNK9CircleArc18GetAngleOfPositionEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：117 行

```asm
00000000000bfefc	sub	sp, sp, #0x60
00000000000bff00	stp	x22, x21, [sp, #0x30]
00000000000bff04	stp	x20, x19, [sp, #0x40]
00000000000bff08	stp	x29, x30, [sp, #0x50]
00000000000bff0c	add	x29, sp, #0x50
00000000000bff10	fcmp	d0, #0.0
00000000000bff14	b.lt	0xbffa4
00000000000bff18	fmov	d1, #1.00000000
00000000000bff1c	fcmp	d0, d1
00000000000bff20	b.hi	0xc0008
00000000000bff24	ldp	d2, d1, [x0]
00000000000bff28	ldr	w8, [x0, #0x10]
00000000000bff2c	scvtf	d3, w8
00000000000bff30	fsub	d1, d1, d2
00000000000bff34	fmul	d4, d1, d3
00000000000bff38	adrp	x8, 1225 ; 0x588000
00000000000bff3c	ldr	d1, [x8, #0x538]
00000000000bff40	fadd	d5, d4, d1
00000000000bff44	fcmp	d4, #0.0
00000000000bff48	fcsel	d4, d5, d4, mi
00000000000bff4c	fmul	d0, d4, d0
00000000000bff50	fmadd	d0, d0, d3, d2
00000000000bff54	adrp	x8, 1227 ; 0x58a000
00000000000bff58	ldr	d2, [x8, #0xd28]
00000000000bff5c	fcmp	d0, d2
00000000000bff60	b.hi	0xbff6c
00000000000bff64	fadd	d0, d0, d1
00000000000bff68	b	0xbff5c
00000000000bff6c	adrp	x8, 1227 ; 0x58a000
00000000000bff70	ldr	d1, [x8, #0xa90]
00000000000bff74	fcmp	d0, d1
00000000000bff78	b.le	0xbff90
00000000000bff7c	adrp	x8, 1227 ; 0x58a000
00000000000bff80	ldr	d2, [x8, #0xd30]
00000000000bff84	fadd	d0, d0, d2
00000000000bff88	fcmp	d0, d1
00000000000bff8c	b.gt	0xbff84
00000000000bff90	ldp	x29, x30, [sp, #0x50]
00000000000bff94	ldp	x20, x19, [sp, #0x40]
00000000000bff98	ldp	x22, x21, [sp, #0x30]
00000000000bff9c	add	sp, sp, #0x60
00000000000bffa0	ret
00000000000bffa4	mov	w0, #0x20
00000000000bffa8	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000000bffac	mov	x19, x0
00000000000bffb0	adrp	x1, 1368 ; 0x617000
00000000000bffb4	add	x1, x1, #0x725 ; literal pool for: "fractionOfWayAroundFromStartToEnd >= 0"
00000000000bffb8	add	x0, sp, #0x18
00000000000bffbc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000bffc0	adrp	x1, 1368 ; 0x617000
00000000000bffc4	add	x1, x1, #0x74c ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/CircleArc.cpp"
00000000000bffc8	mov	x0, sp
00000000000bffcc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000bffd0	mov	w21, #0x1
00000000000bffd4	add	x1, sp, #0x18
00000000000bffd8	mov	x2, sp
00000000000bffdc	mov	x0, x19
00000000000bffe0	mov	w3, #0x29
00000000000bffe4	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000000bffe8	mov	w21, #0x0
00000000000bffec	adrp	x1, 1467 ; 0x67a000
00000000000bfff0	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000000bfff4	adrp	x2, 1466 ; 0x679000
00000000000bfff8	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000000bfffc	mov	x0, x19
00000000000c0000	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000000c0004	b	0xc0068
00000000000c0008	mov	w0, #0x20
00000000000c000c	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000000c0010	mov	x19, x0
00000000000c0014	adrp	x1, 1367 ; 0x617000
00000000000c0018	add	x1, x1, #0x7b8 ; literal pool for: "fractionOfWayAroundFromStartToEnd <= 1"
00000000000c001c	add	x0, sp, #0x18
00000000000c0020	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000c0024	adrp	x1, 1367 ; 0x617000
00000000000c0028	add	x1, x1, #0x74c ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/CircleArc.cpp"
00000000000c002c	mov	x0, sp
00000000000c0030	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000c0034	mov	w21, #0x1
00000000000c0038	add	x1, sp, #0x18
00000000000c003c	mov	x2, sp
00000000000c0040	mov	x0, x19
00000000000c0044	mov	w3, #0x2a
00000000000c0048	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000000c004c	mov	w21, #0x0
00000000000c0050	adrp	x1, 1466 ; 0x67a000
00000000000c0054	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000000c0058	adrp	x2, 1465 ; 0x679000
00000000000c005c	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000000c0060	mov	x0, x19
00000000000c0064	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000000c0068	brk	#0x1
00000000000c006c	b	0xc0074
00000000000c0070	b	0xc00a0
00000000000c0074	mov	x20, x0
00000000000c0078	ldrsb	w8, [sp, #0x17]
00000000000c007c	tbz	w8, #0x1f, 0xc0088
00000000000c0080	ldr	x0, [sp]
00000000000c0084	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c0088	ldrsb	w8, [sp, #0x2f]
00000000000c008c	tbz	w8, #0x1f, 0xc0098
00000000000c0090	ldr	x0, [sp, #0x18]
00000000000c0094	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c0098	tbnz	w21, #0x0, 0xc00c0
00000000000c009c	b	0xc00c8
00000000000c00a0	mov	x20, x0
00000000000c00a4	ldrsb	w8, [sp, #0x2f]
00000000000c00a8	tbz	w8, #0x1f, 0xc00c0
00000000000c00ac	ldr	x0, [sp, #0x18]
00000000000c00b0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c00b4	b	0xc00c0
00000000000c00b8	b	0xc00bc
00000000000c00bc	mov	x20, x0
00000000000c00c0	mov	x0, x19
00000000000c00c4	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000000c00c8	mov	x0, x20
00000000000c00cc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

