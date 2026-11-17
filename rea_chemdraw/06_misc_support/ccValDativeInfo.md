# 类反汇编规范：`ccValDativeInfo`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccValDativeInfo::ccValDativeInfo(int, int)` | 69 | Complex |
| `ccValDativeInfo::ccValDativeInfo(int, int)` | 1 | Trivial/Inline |
| `ccValDativeInfo::ReconsiderAsDativeBond(int, int, int)` | 28 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccValDativeInfo::ccValDativeInfo(int, int)`

- **符号原名**：`__ZN15ccValDativeInfoC2Eii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：69 行

```asm
00000000003abfa0	sub	sp, sp, #0x50
00000000003abfa4	stp	x24, x23, [sp, #0x10]
00000000003abfa8	stp	x22, x21, [sp, #0x20]
00000000003abfac	stp	x20, x19, [sp, #0x30]
00000000003abfb0	stp	x29, x30, [sp, #0x40]
00000000003abfb4	add	x29, sp, #0x40
00000000003abfb8	mov	x21, x1
00000000003abfbc	mov	x19, x0
00000000003abfc0	mov	x1, x2
00000000003abfc4	bl	__ZN5ccSetC1Ei
00000000003abfc8	add	x20, x0, #0x58
00000000003abfcc	sxtw	x22, w21
00000000003abfd0	strb	wzr, [sp, #0xf]
00000000003abfd4	add	x2, sp, #0xf
00000000003abfd8	mov	x0, x20
00000000003abfdc	mov	x1, x22
00000000003abfe0	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEEC2EmRKh
00000000003abfe4	add	x21, x19, #0x70
00000000003abfe8	strb	wzr, [sp, #0xe]
00000000003abfec	add	x2, sp, #0xe
00000000003abff0	mov	x0, x21
00000000003abff4	mov	x1, x22
00000000003abff8	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEEC2EmRKh
00000000003abffc	add	x23, x19, #0x88
00000000003ac000	strb	wzr, [sp, #0xd]
00000000003ac004	add	x2, sp, #0xd
00000000003ac008	mov	x0, x23
00000000003ac00c	mov	x1, x22
00000000003ac010	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEEC2EmRKh
00000000003ac014	add	x0, x19, #0xa0
00000000003ac018	strb	wzr, [sp, #0xc]
00000000003ac01c	add	x2, sp, #0xc
00000000003ac020	mov	x1, x22
00000000003ac024	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEEC2EmRKh
00000000003ac028	str	wzr, [x19, #0xb8]
00000000003ac02c	str	xzr, [x19, #0xd0]
00000000003ac030	mov	x8, x19
00000000003ac034	str	xzr, [x8, #0xc8]!
00000000003ac038	str	x8, [x19, #0xc0]
00000000003ac03c	mov	x0, x19
00000000003ac040	ldp	x29, x30, [sp, #0x40]
00000000003ac044	ldp	x20, x19, [sp, #0x30]
00000000003ac048	ldp	x22, x21, [sp, #0x20]
00000000003ac04c	ldp	x24, x23, [sp, #0x10]
00000000003ac050	add	sp, sp, #0x50
00000000003ac054	ret
00000000003ac058	mov	x22, x0
00000000003ac05c	ldr	x0, [x23]
00000000003ac060	cbz	x0, 0x3ac074
00000000003ac064	str	x0, [x19, #0x90]
00000000003ac068	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003ac06c	b	0x3ac074
00000000003ac070	mov	x22, x0
00000000003ac074	ldr	x0, [x21]
00000000003ac078	cbz	x0, 0x3ac08c
00000000003ac07c	str	x0, [x19, #0x78]
00000000003ac080	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003ac084	b	0x3ac08c
00000000003ac088	mov	x22, x0
00000000003ac08c	ldr	x0, [x20]
00000000003ac090	cbz	x0, 0x3ac0a4
00000000003ac094	str	x0, [x19, #0x60]
00000000003ac098	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003ac09c	b	0x3ac0a4
00000000003ac0a0	mov	x22, x0
00000000003ac0a4	mov	x0, x19
00000000003ac0a8	bl	__ZN5ccSetD1Ev
00000000003ac0ac	mov	x0, x22
00000000003ac0b0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccValDativeInfo::ReconsiderAsDativeBond(int, int, int)`

- **符号原名**：`__ZN15ccValDativeInfo22ReconsiderAsDativeBondEiii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000003af028	sub	sp, sp, #0x40
00000000003af02c	stp	x22, x21, [sp, #0x10]
00000000003af030	stp	x20, x19, [sp, #0x20]
00000000003af034	stp	x29, x30, [sp, #0x30]
00000000003af038	add	x29, sp, #0x30
00000000003af03c	mov	x19, x2
00000000003af040	mov	x20, x1
00000000003af044	mov	x21, x0
00000000003af048	mov	x1, x3
00000000003af04c	mov	w2, #0x1
00000000003af050	bl	__ZN5ccSet6SetMemEib
00000000003af054	add	x0, x21, #0xc0
00000000003af058	stp	w20, w19, [sp, #0x8]
00000000003af05c	add	x1, sp, #0x8
00000000003af060	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE15__emplace_multiIJNS_4pairIKiiEEEEENS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEDpOT_
00000000003af064	ldr	x8, [x21, #0x70]
00000000003af068	ldrb	w9, [x8, w20, sxtw]
00000000003af06c	add	w9, w9, #0x1
00000000003af070	strb	w9, [x8, w20, sxtw]
00000000003af074	ldr	x8, [x21, #0x58]
00000000003af078	ldrb	w9, [x8, w19, sxtw]
00000000003af07c	add	w9, w9, #0x1
00000000003af080	strb	w9, [x8, w19, sxtw]
00000000003af084	ldp	x29, x30, [sp, #0x30]
00000000003af088	ldp	x20, x19, [sp, #0x20]
00000000003af08c	ldp	x22, x21, [sp, #0x10]
00000000003af090	add	sp, sp, #0x40
00000000003af094	ret
```

