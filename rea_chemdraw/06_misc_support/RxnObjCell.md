# 类反汇编规范：`RxnObjCell`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：9

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `RxnObjCell::AddObj(CDObject*)` | 103 | Complex |
| `RxnObjCell::AddObjs(CDObjectSet<CDObject>&)` | 30 | Medium |
| `RxnObjCell::~RxnObjCell()` | 1 | Trivial/Inline |
| `RxnObjCell::~RxnObjCell()` | 5 | Medium |
| `RxnObjCell::IsEmpty() const` | 4 | Trivial/Inline |
| `RxnObjCell::IsObjCell() const` | 2 | Trivial/Inline |
| `RxnObjCell::IsArrowCell() const` | 2 | Trivial/Inline |
| `RxnObjCell::IsPlusCell() const` | 2 | Trivial/Inline |
| `RxnObjCell::~RxnObjCell()` | 28 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `RxnObjCell::AddObj(CDObject*)`

- **符号原名**：`__ZN10RxnObjCell6AddObjEP8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：103 行

```asm
0000000000125f04	sub	sp, sp, #0x70
0000000000125f08	stp	x22, x21, [sp, #0x40]
0000000000125f0c	stp	x20, x19, [sp, #0x50]
0000000000125f10	stp	x29, x30, [sp, #0x60]
0000000000125f14	add	x29, sp, #0x60
0000000000125f18	mov	x19, x1
0000000000125f1c	mov	x20, x0
0000000000125f20	mov	x21, x0
0000000000125f24	ldp	x9, x8, [x21, #0x70]!
0000000000125f28	mov	x10, x9
0000000000125f2c	cmp	x9, x8
0000000000125f30	b.eq	0x125f50
0000000000125f34	ldr	x11, [x10]
0000000000125f38	cmp	x11, x19
0000000000125f3c	b.eq	0x125f50
0000000000125f40	add	x10, x10, #0x8
0000000000125f44	cmp	x10, x8
0000000000125f48	b.ne	0x125f34
0000000000125f4c	mov	x10, x8
0000000000125f50	cmp	x10, x8
0000000000125f54	b.ne	0x126084
0000000000125f58	mov	x0, x20
0000000000125f5c	ldr	x10, [x0, #0x80]!
0000000000125f60	cmp	x8, x10
0000000000125f64	b.eq	0x125f74
0000000000125f68	str	x19, [x8], #0x8
0000000000125f6c	str	x8, [x20, #0x78]
0000000000125f70	b	0x125ff4
0000000000125f74	sub	x8, x8, x9
0000000000125f78	asr	x22, x8, #3
0000000000125f7c	add	x9, x22, #0x1
0000000000125f80	lsr	x10, x9, #61
0000000000125f84	cbnz	x10, 0x126098
0000000000125f88	asr	x10, x8, #2
0000000000125f8c	cmp	x10, x9
0000000000125f90	csel	x9, x10, x9, hi
0000000000125f94	mov	x10, #0x7ffffffffffffff8
0000000000125f98	mov	x11, #0x1fffffffffffffff
0000000000125f9c	cmp	x8, x10
0000000000125fa0	csel	x1, x9, x11, lo
0000000000125fa4	cbz	x1, 0x125fb0
0000000000125fa8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP8CDObjectEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000125fac	b	0x125fb4
0000000000125fb0	mov	x0, #0x0
0000000000125fb4	add	x9, x0, x22, lsl #3
0000000000125fb8	add	x8, x0, x1, lsl #3
0000000000125fbc	mov	x10, x9
0000000000125fc0	str	x19, [x10], #0x8
0000000000125fc4	ldp	x11, x0, [x20, #0x70]
0000000000125fc8	cmp	x0, x11
0000000000125fcc	b.eq	0x125fe4
0000000000125fd0	ldr	x12, [x0, #-0x8]!
0000000000125fd4	str	x12, [x9, #-0x8]!
0000000000125fd8	cmp	x0, x11
0000000000125fdc	b.ne	0x125fd0
0000000000125fe0	ldr	x0, [x21]
0000000000125fe4	stp	x9, x10, [x20, #0x70]
0000000000125fe8	str	x8, [x20, #0x80]
0000000000125fec	cbz	x0, 0x125ff4
0000000000125ff0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000125ff4	add	x21, x20, #0x8
0000000000125ff8	ldr	d0, [x20, #0x20]
0000000000125ffc	ldr	d1, [x20, #0x10]
0000000000126000	fsub	d0, d0, d1
0000000000126004	fneg	d1, d0
0000000000126008	fcmp	d0, #0.0
000000000012600c	fcsel	d1, d1, d0, mi
0000000000126010	adrp	x8, 1122 ; 0x588000
0000000000126014	ldr	d0, [x8, #0x3a0]
0000000000126018	fcmp	d1, d0
000000000012601c	b.ls	0x126068
0000000000126020	ldr	d1, [x20, #0x18]
0000000000126024	ldr	d2, [x20, #0x8]
0000000000126028	fsub	d1, d1, d2
000000000012602c	fneg	d2, d1
0000000000126030	fcmp	d1, #0.0
0000000000126034	fcsel	d1, d2, d1, mi
0000000000126038	fcmp	d1, d0
000000000012603c	b.ls	0x126068
0000000000126040	ldr	x8, [x19]
0000000000126044	ldr	x9, [x8, #0x1d0]
0000000000126048	mov	x8, sp
000000000012604c	mov	x0, x19
0000000000126050	blr	x9
0000000000126054	add	x8, sp, #0x20
0000000000126058	mov	x1, sp
000000000012605c	mov	x0, x21
0000000000126060	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
0000000000126064	b	0x12607c
0000000000126068	ldr	x8, [x19]
000000000012606c	ldr	x9, [x8, #0x1d0]
0000000000126070	add	x8, sp, #0x20
0000000000126074	mov	x0, x19
0000000000126078	blr	x9
000000000012607c	ldp	q0, q1, [sp, #0x20]
0000000000126080	stp	q0, q1, [x21]
0000000000126084	ldp	x29, x30, [sp, #0x60]
0000000000126088	ldp	x20, x19, [sp, #0x50]
000000000012608c	ldp	x22, x21, [sp, #0x40]
0000000000126090	add	sp, sp, #0x70
0000000000126094	ret
0000000000126098	mov	x0, x21
000000000012609c	bl	__ZNKSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
```

### `RxnObjCell::AddObjs(CDObjectSet<CDObject>&)`

- **符号原名**：`__ZN10RxnObjCell7AddObjsER11CDObjectSetI8CDObjectE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
00000000001260a0	stp	x22, x21, [sp, #-0x30]!
00000000001260a4	stp	x20, x19, [sp, #0x10]
00000000001260a8	stp	x29, x30, [sp, #0x20]
00000000001260ac	add	x29, sp, #0x20
00000000001260b0	mov	x19, x1
00000000001260b4	ldr	x21, [x19], #0x8
00000000001260b8	cmp	x21, x19
00000000001260bc	b.eq	0x126108
00000000001260c0	mov	x20, x0
00000000001260c4	ldr	x1, [x21, #0x20]
00000000001260c8	mov	x0, x20
00000000001260cc	bl	__ZN10RxnObjCell6AddObjEP8CDObject
00000000001260d0	ldr	x9, [x21, #0x8]
00000000001260d4	cbz	x9, 0x1260e8
00000000001260d8	mov	x8, x9
00000000001260dc	ldr	x9, [x9]
00000000001260e0	cbnz	x9, 0x1260d8
00000000001260e4	b	0x1260fc
00000000001260e8	ldr	x8, [x21, #0x10]
00000000001260ec	ldr	x9, [x8]
00000000001260f0	cmp	x9, x21
00000000001260f4	mov	x21, x8
00000000001260f8	b.ne	0x1260e8
00000000001260fc	mov	x21, x8
0000000000126100	cmp	x8, x19
0000000000126104	b.ne	0x1260c4
0000000000126108	ldp	x29, x30, [sp, #0x20]
000000000012610c	ldp	x20, x19, [sp, #0x10]
0000000000126110	ldp	x22, x21, [sp], #0x30
0000000000126114	ret
```

### `RxnObjCell::~RxnObjCell()`

- **符号原名**：`__ZN10RxnObjCellD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
0000000000130b7c	stp	x20, x19, [sp, #-0x20]!
0000000000130b80	stp	x29, x30, [sp, #0x10]
0000000000130b84	add	x29, sp, #0x10
0000000000130b88	mov	x19, x0
0000000000130b8c	adrp	x8, 1364 ; 0x684000
0000000000130b90	add	x8, x8, #0xf30
0000000000130b94	add	x8, x8, #0x10
0000000000130b98	str	x8, [x0]
0000000000130b9c	ldr	x0, [x0, #0x70]
0000000000130ba0	cbz	x0, 0x130bac
0000000000130ba4	str	x0, [x19, #0x78]
0000000000130ba8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000130bac	ldr	x0, [x19, #0x58]
0000000000130bb0	cbz	x0, 0x130bbc
0000000000130bb4	str	x0, [x19, #0x60]
0000000000130bb8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000130bbc	ldr	x0, [x19, #0x40]
0000000000130bc0	cbz	x0, 0x130bcc
0000000000130bc4	str	x0, [x19, #0x48]
0000000000130bc8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000130bcc	ldr	x0, [x19, #0x28]
0000000000130bd0	cbz	x0, 0x130bdc
0000000000130bd4	str	x0, [x19, #0x30]
0000000000130bd8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000130bdc	mov	x0, x19
0000000000130be0	ldp	x29, x30, [sp, #0x10]
0000000000130be4	ldp	x20, x19, [sp], #0x20
0000000000130be8	ret
```

### `RxnObjCell::~RxnObjCell()`

- **符号原名**：`__ZN10RxnObjCellD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000130b40	stp	x29, x30, [sp, #-0x10]!
0000000000130b44	mov	x29, sp
0000000000130b48	bl	__ZN10RxnObjCellD2Ev
0000000000130b4c	ldp	x29, x30, [sp], #0x10
0000000000130b50	b	0x5759a4 ; symbol stub for: __ZdlPv
```

