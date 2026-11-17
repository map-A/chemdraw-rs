# 类反汇编规范：`ccTautomericRegion`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：10

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccTautomericRegion::~ccTautomericRegion()` | 20 | Medium |
| `ccTautomericRegion::ccTautomericRegion()` | 66 | Complex |
| `ccTautomericRegion::ccTautomericRegion()` | 1 | Trivial/Inline |
| `ccTautomericRegion::ccTautomericRegion(ccTautomericRegion const&, int, int)` | 114 | Complex |
| `ccTautomericRegion::operator=(ccTautomericRegion const&)` | 32 | Medium |
| `ccTautomericRegion::ccTautomericRegion(ccTautomericRegion const&, int, int)` | 1 | Trivial/Inline |
| `ccTautomericRegion::operator==(ccTautomericRegion const&) const` | 32 | Medium |
| `ccTautomericRegion::operator<(ccTautomericRegion const&) const` | 40 | Complex |
| `ccTautomericRegion::MakeText(bool) const` | 365 | Complex |
| `ccTautomericRegion::Dump(bool) const` | 162 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccTautomericRegion::MakeText(bool) const`

- **符号原名**：`__ZNK18ccTautomericRegion8MakeTextEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：365 行

```asm
00000000004b101c	sub	sp, sp, #0xe0
00000000004b1020	stp	x24, x23, [sp, #0xa0]
00000000004b1024	stp	x22, x21, [sp, #0xb0]
00000000004b1028	stp	x20, x19, [sp, #0xc0]
00000000004b102c	stp	x29, x30, [sp, #0xd0]
00000000004b1030	add	x29, sp, #0xd0
00000000004b1034	mov	x20, x0
00000000004b1038	mov	x19, x8
00000000004b103c	adrp	x8, 1267 ; 0x9a4000
00000000004b1040	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000004b1044	ldr	x8, [x8]
00000000004b1048	stur	x8, [x29, #-0x38]
00000000004b104c	stp	xzr, xzr, [x19]
00000000004b1050	str	xzr, [x19, #0x10]
00000000004b1054	ldr	w0, [x0, #0x274]
00000000004b1058	adrp	x1, 1126 ; 0x917000
00000000004b105c	add	x1, x1, #0x83b ; literal pool for: "%d"
00000000004b1060	add	x8, sp, #0x30
00000000004b1064	bl	__ZN2cs8NumToStrEiPKc
00000000004b1068	adrp	x2, 1126 ; 0x917000
00000000004b106c	add	x2, x2, #0x84f ; literal pool for: "["
00000000004b1070	add	x0, sp, #0x30
00000000004b1074	mov	x1, #0x0
00000000004b1078	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000004b107c	ldr	q0, [x0]
00000000004b1080	ldr	x8, [x0, #0x10]
00000000004b1084	str	x8, [sp, #0x60]
00000000004b1088	str	q0, [sp, #0x50]
00000000004b108c	stp	xzr, xzr, [x0, #0x8]
00000000004b1090	str	xzr, [x0]
00000000004b1094	ldr	w0, [x20, #0x270]
00000000004b1098	adrp	x1, 1145 ; 0x92a000
00000000004b109c	add	x1, x1, #0xba5 ; literal pool for: ",%d"
00000000004b10a0	add	x21, sp, #0x18
00000000004b10a4	add	x8, sp, #0x18
00000000004b10a8	bl	__ZN2cs8NumToStrEiPKc
00000000004b10ac	ldrb	w8, [sp, #0x2f]
00000000004b10b0	sxtb	w9, w8
00000000004b10b4	ldp	x10, x11, [sp, #0x18]
00000000004b10b8	cmp	w9, #0x0
00000000004b10bc	csel	x1, x10, x21, lt
00000000004b10c0	csel	x2, x11, x8, lt
00000000004b10c4	add	x0, sp, #0x50
00000000004b10c8	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000004b10cc	ldr	q0, [x0]
00000000004b10d0	ldr	x8, [x0, #0x10]
00000000004b10d4	stur	x8, [x29, #-0x50]
00000000004b10d8	stur	q0, [x29, #-0x60]
00000000004b10dc	stp	xzr, xzr, [x0, #0x8]
00000000004b10e0	str	xzr, [x0]
00000000004b10e4	ldr	w0, [x20, #0x268]
00000000004b10e8	adrp	x1, 1145 ; 0x92a000
00000000004b10ec	add	x1, x1, #0xba5 ; literal pool for: ",%d"
00000000004b10f0	mov	x21, sp
00000000004b10f4	mov	x8, sp
00000000004b10f8	bl	__ZN2cs8NumToStrEiPKc
00000000004b10fc	ldrb	w8, [sp, #0x17]
00000000004b1100	sxtb	w9, w8
00000000004b1104	ldp	x10, x11, [sp]
00000000004b1108	cmp	w9, #0x0
00000000004b110c	csel	x1, x10, x21, lt
00000000004b1110	csel	x2, x11, x8, lt
00000000004b1114	sub	x0, x29, #0x60
00000000004b1118	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000004b111c	sub	x21, x29, #0x48
00000000004b1120	ldp	x22, x8, [x0]
00000000004b1124	stur	x8, [x29, #-0x48]
00000000004b1128	ldur	x8, [x0, #0xf]
00000000004b112c	stur	x8, [x21, #0x7]
00000000004b1130	ldrb	w23, [x0, #0x17]
00000000004b1134	stp	xzr, xzr, [x0, #0x8]
00000000004b1138	str	xzr, [x0]
00000000004b113c	ldrsb	w8, [x19, #0x17]
00000000004b1140	tbz	w8, #0x1f, 0x4b114c
00000000004b1144	ldr	x0, [x19]
00000000004b1148	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004b114c	ldur	x8, [x29, #-0x48]
00000000004b1150	stp	x22, x8, [x19]
00000000004b1154	ldur	x8, [x21, #0x7]
00000000004b1158	stur	x8, [x19, #0xf]
00000000004b115c	strb	w23, [x19, #0x17]
00000000004b1160	ldrsb	w8, [sp, #0x17]
00000000004b1164	tbz	w8, #0x1f, 0x4b1170
00000000004b1168	ldr	x0, [sp]
00000000004b116c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004b1170	ldursb	w8, [x29, #-0x49]
00000000004b1174	tbz	w8, #0x1f, 0x4b1180
00000000004b1178	ldur	x0, [x29, #-0x60]
00000000004b117c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004b1180	ldrsb	w8, [sp, #0x2f]
00000000004b1184	tbz	w8, #0x1f, 0x4b1190
00000000004b1188	ldr	x0, [sp, #0x18]
00000000004b118c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004b1190	ldrsb	w8, [sp, #0x67]
00000000004b1194	tbz	w8, #0x1f, 0x4b11a0
00000000004b1198	ldr	x0, [sp, #0x50]
00000000004b119c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004b11a0	ldrsb	w8, [sp, #0x47]
00000000004b11a4	tbz	w8, #0x1f, 0x4b11b0
00000000004b11a8	ldr	x0, [sp, #0x30]
00000000004b11ac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004b11b0	ldr	w0, [x20, #0x26c]
00000000004b11b4	cbz	w0, 0x4b11fc
00000000004b11b8	adrp	x1, 1145 ; 0x92a000
00000000004b11bc	add	x1, x1, #0xba5 ; literal pool for: ",%d"
00000000004b11c0	sub	x21, x29, #0x60
00000000004b11c4	sub	x8, x29, #0x60
00000000004b11c8	bl	__ZN2cs8NumToStrEiPKc
00000000004b11cc	ldurb	w8, [x29, #-0x49]
00000000004b11d0	sxtb	w9, w8
00000000004b11d4	ldp	x10, x11, [x29, #-0x60]
00000000004b11d8	cmp	w9, #0x0
00000000004b11dc	csel	x1, x10, x21, lt
00000000004b11e0	csel	x2, x11, x8, lt
00000000004b11e4	mov	x0, x19
00000000004b11e8	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000004b11ec	ldursb	w8, [x29, #-0x49]
00000000004b11f0	tbz	w8, #0x1f, 0x4b11fc
00000000004b11f4	ldur	x0, [x29, #-0x60]
00000000004b11f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004b11fc	ldr	w0, [x20, #0x54]
00000000004b1200	tbz	w0, #0x1f, 0x4b1210
00000000004b1204	mov	x0, x20
00000000004b1208	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004b120c	str	w0, [x20, #0x54]
00000000004b1210	adrp	x1, 1145 ; 0x92a000
00000000004b1214	add	x1, x1, #0xba9 ; literal pool for: "/%d"
00000000004b1218	add	x8, sp, #0x50
00000000004b121c	bl	__ZN2cs8NumToStrEiPKc
00000000004b1220	add	x21, x20, #0x58
00000000004b1224	ldr	w0, [x20, #0xac]
00000000004b1228	tbz	w0, #0x1f, 0x4b1238
00000000004b122c	mov	x0, x21
00000000004b1230	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004b1234	str	w0, [x20, #0xac]
00000000004b1238	adrp	x1, 1145 ; 0x92a000
00000000004b123c	add	x1, x1, #0xbad ; literal pool for: ",%d]"
00000000004b1240	add	x22, sp, #0x30
00000000004b1244	add	x8, sp, #0x30
00000000004b1248	bl	__ZN2cs8NumToStrEiPKc
00000000004b124c	ldrb	w8, [sp, #0x47]
00000000004b1250	sxtb	w9, w8
00000000004b1254	ldp	x10, x11, [sp, #0x30]
00000000004b1258	cmp	w9, #0x0
00000000004b125c	csel	x1, x10, x22, lt
00000000004b1260	csel	x2, x11, x8, lt
00000000004b1264	add	x0, sp, #0x50
00000000004b1268	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000004b126c	ldr	q0, [x0]
00000000004b1270	ldr	x8, [x0, #0x10]
00000000004b1274	stur	x8, [x29, #-0x50]
00000000004b1278	stur	q0, [x29, #-0x60]
00000000004b127c	stp	xzr, xzr, [x0, #0x8]
00000000004b1280	str	xzr, [x0]
00000000004b1284	ldurb	w8, [x29, #-0x49]
00000000004b1288	sxtb	w9, w8
00000000004b128c	ldp	x10, x11, [x29, #-0x60]
00000000004b1290	cmp	w9, #0x0
00000000004b1294	sub	x9, x29, #0x60
00000000004b1298	csel	x1, x10, x9, lt
00000000004b129c	csel	x2, x11, x8, lt
00000000004b12a0	mov	x0, x19
00000000004b12a4	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000004b12a8	ldursb	w8, [x29, #-0x49]
00000000004b12ac	tbz	w8, #0x1f, 0x4b12b8
00000000004b12b0	ldur	x0, [x29, #-0x60]
00000000004b12b4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004b12b8	ldrsb	w8, [sp, #0x47]
00000000004b12bc	tbz	w8, #0x1f, 0x4b12c8
00000000004b12c0	ldr	x0, [sp, #0x30]
00000000004b12c4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004b12c8	ldrsb	w8, [sp, #0x67]
00000000004b12cc	tbz	w8, #0x1f, 0x4b12d8
00000000004b12d0	ldr	x0, [sp, #0x50]
00000000004b12d4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004b12d8	adrp	x1, 1145 ; 0x92a000
00000000004b12dc	add	x1, x1, #0xbb2 ; literal pool for: "=[Db,Sb,Mig"
00000000004b12e0	mov	x0, x19
00000000004b12e4	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000004b12e8	ldr	w8, [x20, #0x26c]
00000000004b12ec	cbz	w8, 0x4b1300
00000000004b12f0	adrp	x1, 1145 ; 0x92a000
00000000004b12f4	add	x1, x1, #0xbbe ; literal pool for: ",Chg"
00000000004b12f8	mov	x0, x19
00000000004b12fc	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000004b1300	adrp	x1, 1145 ; 0x92a000
00000000004b1304	add	x1, x1, #0xbc3 ; literal pool for: "/Bd,EndPt]"
00000000004b1308	mov	x0, x19
00000000004b130c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000004b1310	add	x8, sp, #0x18
00000000004b1314	mov	x0, x20
00000000004b1318	bl	__ZNK5ccSet9SetToTextEv
00000000004b131c	adrp	x2, 1145 ; 0x92a000
00000000004b1320	add	x2, x2, #0xbce ; literal pool for: " Deloc bds = "
00000000004b1324	add	x0, sp, #0x18
00000000004b1328	mov	x1, #0x0
00000000004b132c	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000004b1330	ldr	q0, [x0]
00000000004b1334	ldr	x8, [x0, #0x10]
00000000004b1338	str	x8, [sp, #0x40]
00000000004b133c	str	q0, [sp, #0x30]
00000000004b1340	stp	xzr, xzr, [x0, #0x8]
00000000004b1344	str	xzr, [x0]
00000000004b1348	adrp	x1, 1145 ; 0x92a000
00000000004b134c	add	x1, x1, #0xbdc ; literal pool for: "; Endpts= "
00000000004b1350	add	x0, sp, #0x30
00000000004b1354	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000004b1358	ldr	q0, [x0]
00000000004b135c	ldr	x8, [x0, #0x10]
00000000004b1360	str	x8, [sp, #0x60]
00000000004b1364	str	q0, [sp, #0x50]
00000000004b1368	stp	xzr, xzr, [x0, #0x8]
00000000004b136c	str	xzr, [x0]
00000000004b1370	mov	x20, sp
00000000004b1374	mov	x8, sp
00000000004b1378	mov	x0, x21
00000000004b137c	bl	__ZNK5ccSet9SetToTextEv
00000000004b1380	ldrb	w8, [sp, #0x17]
00000000004b1384	sxtb	w9, w8
00000000004b1388	ldp	x10, x11, [sp]
00000000004b138c	cmp	w9, #0x0
00000000004b1390	csel	x1, x10, x20, lt
00000000004b1394	csel	x2, x11, x8, lt
00000000004b1398	add	x0, sp, #0x50
00000000004b139c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000004b13a0	ldr	q0, [x0]
00000000004b13a4	ldr	x8, [x0, #0x10]
00000000004b13a8	stur	x8, [x29, #-0x50]
00000000004b13ac	stur	q0, [x29, #-0x60]
00000000004b13b0	stp	xzr, xzr, [x0, #0x8]
00000000004b13b4	str	xzr, [x0]
00000000004b13b8	ldurb	w8, [x29, #-0x49]
00000000004b13bc	sxtb	w9, w8
00000000004b13c0	ldp	x10, x11, [x29, #-0x60]
00000000004b13c4	cmp	w9, #0x0
00000000004b13c8	sub	x9, x29, #0x60
00000000004b13cc	csel	x1, x10, x9, lt
00000000004b13d0	csel	x2, x11, x8, lt
00000000004b13d4	mov	x0, x19
00000000004b13d8	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000004b13dc	ldursb	w8, [x29, #-0x49]
00000000004b13e0	tbz	w8, #0x1f, 0x4b13ec
00000000004b13e4	ldur	x0, [x29, #-0x60]
00000000004b13e8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004b13ec	ldrsb	w8, [sp, #0x17]
00000000004b13f0	tbz	w8, #0x1f, 0x4b13fc
00000000004b13f4	ldr	x0, [sp]
00000000004b13f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004b13fc	ldrsb	w8, [sp, #0x67]
00000000004b1400	tbz	w8, #0x1f, 0x4b140c
; ... (truncated 115 instructions)
```

### `ccTautomericRegion::Dump(bool) const`

- **符号原名**：`__ZNK18ccTautomericRegion4DumpEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：162 行

```asm
00000000004b15d0	sub	sp, sp, #0x70
00000000004b15d4	stp	x22, x21, [sp, #0x40]
00000000004b15d8	stp	x20, x19, [sp, #0x50]
00000000004b15dc	stp	x29, x30, [sp, #0x60]
00000000004b15e0	add	x29, sp, #0x60
00000000004b15e4	mov	x20, x1
00000000004b15e8	mov	x19, x0
00000000004b15ec	add	x21, sp, #0x20
00000000004b15f0	add	x8, sp, #0x20
00000000004b15f4	mov	w1, #0x0
00000000004b15f8	bl	__ZNK18ccTautomericRegion8MakeTextEb
00000000004b15fc	ldrsb	w8, [sp, #0x37]
00000000004b1600	ldr	x9, [sp, #0x20]
00000000004b1604	cmp	w8, #0x0
00000000004b1608	csel	x1, x9, x21, lt
00000000004b160c	adrp	x0, 1348 ; 0x9f5000
00000000004b1610	add	x0, x0, #0x968
00000000004b1614	bl	__ZN8ccOutputlsEPKc
00000000004b1618	mov	x21, x0
00000000004b161c	ldr	w8, [x0, #0x74]
00000000004b1620	cbnz	w8, 0x4b1678
00000000004b1624	ldr	x8, [x21, #0x78]!
00000000004b1628	ldur	x8, [x8, #-0x18]
00000000004b162c	add	x0, x21, x8
00000000004b1630	add	x8, sp, #0x8
00000000004b1634	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000004b1638	adrp	x1, 1267 ; 0x9a4000
00000000004b163c	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000004b1640	add	x0, sp, #0x8
00000000004b1644	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000004b1648	ldr	x8, [x0]
00000000004b164c	ldr	x8, [x8, #0x38]
00000000004b1650	mov	w1, #0xa
00000000004b1654	blr	x8
00000000004b1658	mov	x22, x0
00000000004b165c	add	x0, sp, #0x8
00000000004b1660	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000004b1664	mov	x0, x21
00000000004b1668	mov	x1, x22
00000000004b166c	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000004b1670	mov	x0, x21
00000000004b1674	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000004b1678	ldrsb	w8, [sp, #0x37]
00000000004b167c	tbnz	w8, #0x1f, 0x4b1688
00000000004b1680	cbnz	w20, 0x4b1694
00000000004b1684	b	0x4b17b4
00000000004b1688	ldr	x0, [sp, #0x20]
00000000004b168c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004b1690	cbz	w20, 0x4b17b4
00000000004b1694	adrp	x2, 1348 ; 0x9f5000
00000000004b1698	add	x2, x2, #0x968
00000000004b169c	add	x0, sp, #0x20
00000000004b16a0	mov	w1, #0x3
00000000004b16a4	bl	__ZN10ccIndenterC1EiR8ccOutput
00000000004b16a8	adrp	x1, 1145 ; 0x92a000
00000000004b16ac	add	x1, x1, #0xbe7 ; literal pool for: "m_asHaveMigratingHydrogen"
00000000004b16b0	add	x0, sp, #0x8
00000000004b16b4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004b16b8	add	x0, x19, #0x1b8
00000000004b16bc	add	x1, sp, #0x8
00000000004b16c0	mov	w2, #-0x1
00000000004b16c4	bl	__ZNK5ccSet4DumpERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEi
00000000004b16c8	ldrsb	w8, [sp, #0x1f]
00000000004b16cc	tbz	w8, #0x1f, 0x4b16d8
00000000004b16d0	ldr	x0, [sp, #0x8]
00000000004b16d4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004b16d8	adrp	x1, 1145 ; 0x92a000
00000000004b16dc	add	x1, x1, #0xc01 ; literal pool for: "m_asNonHyflips"
00000000004b16e0	add	x0, sp, #0x8
00000000004b16e4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004b16e8	add	x0, x19, #0x160
00000000004b16ec	add	x1, sp, #0x8
00000000004b16f0	mov	w2, #-0x1
00000000004b16f4	bl	__ZNK5ccSet4DumpERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEi
00000000004b16f8	ldrsb	w8, [sp, #0x1f]
00000000004b16fc	tbz	w8, #0x1f, 0x4b1708
00000000004b1700	ldr	x0, [sp, #0x8]
00000000004b1704	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004b1708	adrp	x1, 1145 ; 0x92a000
00000000004b170c	add	x1, x1, #0xc10 ; literal pool for: "m_asAcceptor"
00000000004b1710	add	x0, sp, #0x8
00000000004b1714	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004b1718	add	x0, x19, #0x210
00000000004b171c	add	x1, sp, #0x8
00000000004b1720	mov	w2, #-0x1
00000000004b1724	bl	__ZNK5ccSet4DumpERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEi
00000000004b1728	ldrsb	w8, [sp, #0x1f]
00000000004b172c	tbz	w8, #0x1f, 0x4b1738
00000000004b1730	ldr	x0, [sp, #0x8]
00000000004b1734	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004b1738	adrp	x1, 1145 ; 0x92a000
00000000004b173c	add	x1, x1, #0xc1d ; literal pool for: "m_asFocal"
00000000004b1740	add	x0, sp, #0x8
00000000004b1744	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004b1748	add	x0, x19, #0x58
00000000004b174c	add	x1, sp, #0x8
00000000004b1750	mov	w2, #-0x1
00000000004b1754	bl	__ZNK5ccSet4DumpERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEi
00000000004b1758	ldrsb	w8, [sp, #0x1f]
00000000004b175c	tbz	w8, #0x1f, 0x4b1768
00000000004b1760	ldr	x0, [sp, #0x8]
00000000004b1764	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004b1768	adrp	x1, 1145 ; 0x92a000
00000000004b176c	add	x1, x1, #0xc27 ; literal pool for: "m_asFocalH"
00000000004b1770	add	x0, sp, #0x8
00000000004b1774	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004b1778	add	x0, x19, #0xb0
00000000004b177c	add	x1, sp, #0x8
00000000004b1780	mov	w2, #-0x1
00000000004b1784	bl	__ZNK5ccSet4DumpERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEi
00000000004b1788	ldrsb	w8, [sp, #0x1f]
00000000004b178c	tbz	w8, #0x1f, 0x4b1798
00000000004b1790	ldr	x0, [sp, #0x8]
00000000004b1794	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004b1798	adrp	x8, 1303 ; 0x9c8000
00000000004b179c	add	x8, x8, #0xec0
00000000004b17a0	add	x9, x8, #0x10
00000000004b17a4	str	x9, [sp, #0x20]
00000000004b17a8	ldr	x8, [x8, #0x20]
00000000004b17ac	add	x0, sp, #0x20
00000000004b17b0	blr	x8
00000000004b17b4	ldp	x29, x30, [sp, #0x60]
00000000004b17b8	ldp	x20, x19, [sp, #0x50]
00000000004b17bc	ldp	x22, x21, [sp, #0x40]
00000000004b17c0	add	sp, sp, #0x70
00000000004b17c4	ret
00000000004b17c8	bl	___clang_call_terminate
00000000004b17cc	b	0x4b17ec
00000000004b17d0	b	0x4b1804
00000000004b17d4	b	0x4b17ec
00000000004b17d8	b	0x4b1804
00000000004b17dc	b	0x4b17ec
00000000004b17e0	b	0x4b1804
00000000004b17e4	b	0x4b17ec
00000000004b17e8	b	0x4b1804
00000000004b17ec	mov	x19, x0
00000000004b17f0	ldrsb	w8, [sp, #0x1f]
00000000004b17f4	tbz	w8, #0x1f, 0x4b1808
00000000004b17f8	ldr	x0, [sp, #0x8]
00000000004b17fc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004b1800	b	0x4b1808
00000000004b1804	mov	x19, x0
00000000004b1808	adrp	x8, 1303 ; 0x9c8000
00000000004b180c	add	x8, x8, #0xec0
00000000004b1810	add	x9, x8, #0x10
00000000004b1814	str	x9, [sp, #0x20]
00000000004b1818	ldr	x8, [x8, #0x20]
00000000004b181c	add	x0, sp, #0x20
00000000004b1820	blr	x8
00000000004b1824	b	0x4b184c
00000000004b1828	mov	x19, x0
00000000004b182c	add	x0, sp, #0x8
00000000004b1830	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000004b1834	b	0x4b183c
00000000004b1838	mov	x19, x0
00000000004b183c	ldrsb	w8, [sp, #0x37]
00000000004b1840	tbz	w8, #0x1f, 0x4b184c
00000000004b1844	ldr	x0, [sp, #0x20]
00000000004b1848	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004b184c	mov	x0, x19
00000000004b1850	bl	0x888b00 ; symbol stub for: __Unwind_Resume
00000000004b1854	bl	___clang_call_terminate
```

### `ccTautomericRegion::ccTautomericRegion(ccTautomericRegion const&, int, int)`

- **符号原名**：`__ZN18ccTautomericRegionC2ERKS_ii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：114 行

```asm
00000000004b0cb0	stp	x28, x27, [sp, #-0x60]!
00000000004b0cb4	stp	x26, x25, [sp, #0x10]
00000000004b0cb8	stp	x24, x23, [sp, #0x20]
00000000004b0cbc	stp	x22, x21, [sp, #0x30]
00000000004b0cc0	stp	x20, x19, [sp, #0x40]
00000000004b0cc4	stp	x29, x30, [sp, #0x50]
00000000004b0cc8	add	x29, sp, #0x50
00000000004b0ccc	mov	x23, x3
00000000004b0cd0	mov	x25, x2
00000000004b0cd4	mov	x28, x1
00000000004b0cd8	mov	x19, x0
00000000004b0cdc	mov	w1, #-0x1
00000000004b0ce0	bl	__ZN5ccSetC1Ei
00000000004b0ce4	add	x20, x0, #0x58
00000000004b0ce8	mov	x0, x20
00000000004b0cec	mov	w1, #-0x1
00000000004b0cf0	bl	__ZN5ccSetC1Ei
00000000004b0cf4	add	x21, x19, #0xb0
00000000004b0cf8	mov	x0, x21
00000000004b0cfc	mov	w1, #-0x1
00000000004b0d00	bl	__ZN5ccSetC1Ei
00000000004b0d04	add	x22, x19, #0x108
00000000004b0d08	mov	x0, x22
00000000004b0d0c	mov	w1, #-0x1
00000000004b0d10	bl	__ZN5ccSetC1Ei
00000000004b0d14	add	x24, x19, #0x160
00000000004b0d18	mov	x0, x24
00000000004b0d1c	mov	w1, #-0x1
00000000004b0d20	bl	__ZN5ccSetC1Ei
00000000004b0d24	add	x26, x19, #0x1b8
00000000004b0d28	mov	x0, x26
00000000004b0d2c	mov	w1, #-0x1
00000000004b0d30	bl	__ZN5ccSetC1Ei
00000000004b0d34	add	x27, x19, #0x210
00000000004b0d38	mov	x0, x27
00000000004b0d3c	mov	w1, #-0x1
00000000004b0d40	bl	__ZN5ccSetC1Ei
00000000004b0d44	mov	x0, x19
00000000004b0d48	mov	x1, x28
00000000004b0d4c	bl	__ZN18ccTautomericRegionaSERKS_
00000000004b0d50	cbz	w25, 0x4b0dcc
00000000004b0d54	mov	x0, x20
00000000004b0d58	mov	x1, x25
00000000004b0d5c	mov	w2, #0x0
00000000004b0d60	mov	w3, #-0x1
00000000004b0d64	bl	__ZN5ccSet9ShiftBitsEiii
00000000004b0d68	mov	x0, x21
00000000004b0d6c	mov	x1, x25
00000000004b0d70	mov	w2, #0x0
00000000004b0d74	mov	w3, #-0x1
00000000004b0d78	bl	__ZN5ccSet9ShiftBitsEiii
00000000004b0d7c	mov	x0, x22
00000000004b0d80	mov	x1, x25
00000000004b0d84	mov	w2, #0x0
00000000004b0d88	mov	w3, #-0x1
00000000004b0d8c	bl	__ZN5ccSet9ShiftBitsEiii
00000000004b0d90	mov	x0, x24
00000000004b0d94	mov	x1, x25
00000000004b0d98	mov	w2, #0x0
00000000004b0d9c	mov	w3, #-0x1
00000000004b0da0	bl	__ZN5ccSet9ShiftBitsEiii
00000000004b0da4	mov	x0, x26
00000000004b0da8	mov	x1, x25
00000000004b0dac	mov	w2, #0x0
00000000004b0db0	mov	w3, #-0x1
00000000004b0db4	bl	__ZN5ccSet9ShiftBitsEiii
00000000004b0db8	mov	x0, x27
00000000004b0dbc	mov	x1, x25
00000000004b0dc0	mov	w2, #0x0
00000000004b0dc4	mov	w3, #-0x1
00000000004b0dc8	bl	__ZN5ccSet9ShiftBitsEiii
00000000004b0dcc	cbz	w23, 0x4b0de4
00000000004b0dd0	mov	x0, x19
00000000004b0dd4	mov	x1, x23
00000000004b0dd8	mov	w2, #0x0
00000000004b0ddc	mov	w3, #-0x1
00000000004b0de0	bl	__ZN5ccSet9ShiftBitsEiii
00000000004b0de4	mov	x0, x19
00000000004b0de8	ldp	x29, x30, [sp, #0x50]
00000000004b0dec	ldp	x20, x19, [sp, #0x40]
00000000004b0df0	ldp	x22, x21, [sp, #0x30]
00000000004b0df4	ldp	x24, x23, [sp, #0x20]
00000000004b0df8	ldp	x26, x25, [sp, #0x10]
00000000004b0dfc	ldp	x28, x27, [sp], #0x60
00000000004b0e00	ret
00000000004b0e04	mov	x23, x0
00000000004b0e08	b	0x4b0e40
00000000004b0e0c	mov	x23, x0
00000000004b0e10	b	0x4b0e48
00000000004b0e14	mov	x23, x0
00000000004b0e18	b	0x4b0e50
00000000004b0e1c	mov	x23, x0
00000000004b0e20	b	0x4b0e58
00000000004b0e24	mov	x23, x0
00000000004b0e28	b	0x4b0e60
00000000004b0e2c	mov	x23, x0
00000000004b0e30	b	0x4b0e68
00000000004b0e34	mov	x23, x0
00000000004b0e38	mov	x0, x27
00000000004b0e3c	bl	__ZN5ccSetD1Ev
00000000004b0e40	mov	x0, x26
00000000004b0e44	bl	__ZN5ccSetD1Ev
00000000004b0e48	mov	x0, x24
00000000004b0e4c	bl	__ZN5ccSetD1Ev
00000000004b0e50	mov	x0, x22
00000000004b0e54	bl	__ZN5ccSetD1Ev
00000000004b0e58	mov	x0, x21
00000000004b0e5c	bl	__ZN5ccSetD1Ev
00000000004b0e60	mov	x0, x20
00000000004b0e64	bl	__ZN5ccSetD1Ev
00000000004b0e68	mov	x0, x19
00000000004b0e6c	bl	__ZN5ccSetD1Ev
00000000004b0e70	mov	x0, x23
00000000004b0e74	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccTautomericRegion::ccTautomericRegion()`

- **符号原名**：`__ZN18ccTautomericRegionC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：66 行

```asm
00000000004b0ba4	stp	x24, x23, [sp, #-0x40]!
00000000004b0ba8	stp	x22, x21, [sp, #0x10]
00000000004b0bac	stp	x20, x19, [sp, #0x20]
00000000004b0bb0	stp	x29, x30, [sp, #0x30]
00000000004b0bb4	add	x29, sp, #0x30
00000000004b0bb8	mov	x19, x0
00000000004b0bbc	mov	w1, #-0x1
00000000004b0bc0	bl	__ZN5ccSetC1Ei
00000000004b0bc4	add	x20, x0, #0x58
00000000004b0bc8	mov	x0, x20
00000000004b0bcc	mov	w1, #-0x1
00000000004b0bd0	bl	__ZN5ccSetC1Ei
00000000004b0bd4	add	x21, x19, #0xb0
00000000004b0bd8	mov	x0, x21
00000000004b0bdc	mov	w1, #-0x1
00000000004b0be0	bl	__ZN5ccSetC1Ei
00000000004b0be4	add	x22, x19, #0x108
00000000004b0be8	mov	x0, x22
00000000004b0bec	mov	w1, #-0x1
00000000004b0bf0	bl	__ZN5ccSetC1Ei
00000000004b0bf4	add	x24, x19, #0x160
00000000004b0bf8	mov	x0, x24
00000000004b0bfc	mov	w1, #-0x1
00000000004b0c00	bl	__ZN5ccSetC1Ei
00000000004b0c04	add	x23, x19, #0x1b8
00000000004b0c08	mov	x0, x23
00000000004b0c0c	mov	w1, #-0x1
00000000004b0c10	bl	__ZN5ccSetC1Ei
00000000004b0c14	add	x0, x19, #0x210
00000000004b0c18	mov	w1, #-0x1
00000000004b0c1c	bl	__ZN5ccSetC1Ei
00000000004b0c20	add	x8, x19, #0x268
00000000004b0c24	movi.2d	v0, #0000000000000000
00000000004b0c28	str	q0, [x8]
00000000004b0c2c	mov	x0, x19
00000000004b0c30	ldp	x29, x30, [sp, #0x30]
00000000004b0c34	ldp	x20, x19, [sp, #0x20]
00000000004b0c38	ldp	x22, x21, [sp, #0x10]
00000000004b0c3c	ldp	x24, x23, [sp], #0x40
00000000004b0c40	ret
00000000004b0c44	mov	x8, x23
00000000004b0c48	mov	x23, x0
00000000004b0c4c	mov	x0, x8
00000000004b0c50	bl	__ZN5ccSetD1Ev
00000000004b0c54	b	0x4b0c5c
00000000004b0c58	mov	x23, x0
00000000004b0c5c	mov	x0, x24
00000000004b0c60	bl	__ZN5ccSetD1Ev
00000000004b0c64	b	0x4b0c6c
00000000004b0c68	mov	x23, x0
00000000004b0c6c	mov	x0, x22
00000000004b0c70	bl	__ZN5ccSetD1Ev
00000000004b0c74	b	0x4b0c7c
00000000004b0c78	mov	x23, x0
00000000004b0c7c	mov	x0, x21
00000000004b0c80	bl	__ZN5ccSetD1Ev
00000000004b0c84	b	0x4b0c8c
00000000004b0c88	mov	x23, x0
00000000004b0c8c	mov	x0, x20
00000000004b0c90	bl	__ZN5ccSetD1Ev
00000000004b0c94	mov	x0, x19
00000000004b0c98	bl	__ZN5ccSetD1Ev
00000000004b0c9c	mov	x0, x23
00000000004b0ca0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
00000000004b0ca4	mov	x23, x0
00000000004b0ca8	b	0x4b0c94
```

### `ccTautomericRegion::operator<(ccTautomericRegion const&) const`

- **符号原名**：`__ZNK18ccTautomericRegionltERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：40 行

```asm
00000000004b0f7c	stp	x20, x19, [sp, #-0x20]!
00000000004b0f80	stp	x29, x30, [sp, #0x10]
00000000004b0f84	add	x29, sp, #0x10
00000000004b0f88	mov	x19, x1
00000000004b0f8c	mov	x20, x0
00000000004b0f90	bl	__ZN5ccSet11CompareFastERKS_S1_
00000000004b0f94	cbnz	w0, 0x4b0fc8
00000000004b0f98	add	x0, x20, #0x58
00000000004b0f9c	add	x1, x19, #0x58
00000000004b0fa0	bl	__ZN5ccSet11CompareFastERKS_S1_
00000000004b0fa4	cbnz	w0, 0x4b0fc8
00000000004b0fa8	add	x0, x20, #0xb0
00000000004b0fac	add	x1, x19, #0xb0
00000000004b0fb0	bl	__ZN5ccSet11CompareFastERKS_S1_
00000000004b0fb4	cbnz	w0, 0x4b0fc8
00000000004b0fb8	add	x0, x20, #0x108
00000000004b0fbc	add	x1, x19, #0x108
00000000004b0fc0	bl	__ZN5ccSet11CompareFastERKS_S1_
00000000004b0fc4	cbz	w0, 0x4b0fd8
00000000004b0fc8	lsr	w0, w0, #31
00000000004b0fcc	ldp	x29, x30, [sp, #0x10]
00000000004b0fd0	ldp	x20, x19, [sp], #0x20
00000000004b0fd4	ret
00000000004b0fd8	ldr	w8, [x20, #0x268]
00000000004b0fdc	ldr	w9, [x19, #0x268]
00000000004b0fe0	cmp	w8, w9
00000000004b0fe4	b.ne	0x4b1014
00000000004b0fe8	ldr	w8, [x20, #0x26c]
00000000004b0fec	ldr	w9, [x19, #0x26c]
00000000004b0ff0	cmp	w8, w9
00000000004b0ff4	b.ne	0x4b1014
00000000004b0ff8	ldr	w8, [x20, #0x270]
00000000004b0ffc	ldr	w9, [x19, #0x270]
00000000004b1000	cmp	w8, w9
00000000004b1004	b.ne	0x4b1014
00000000004b1008	ldr	w8, [x20, #0x274]
00000000004b100c	ldr	w9, [x19, #0x274]
00000000004b1010	cmp	w8, w9
00000000004b1014	cset	w0, lt
00000000004b1018	b	0x4b0fcc
```

### `ccTautomericRegion::operator=(ccTautomericRegion const&)`

- **符号原名**：`__ZN18ccTautomericRegionaSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
00000000004b0e78	stp	x20, x19, [sp, #-0x20]!
00000000004b0e7c	stp	x29, x30, [sp, #0x10]
00000000004b0e80	add	x29, sp, #0x10
00000000004b0e84	mov	x19, x1
00000000004b0e88	mov	x20, x0
00000000004b0e8c	bl	__ZN5ccSetaSERKS_
00000000004b0e90	add	x1, x19, #0x58
00000000004b0e94	add	x0, x20, #0x58
00000000004b0e98	bl	__ZN5ccSetaSERKS_
00000000004b0e9c	add	x1, x19, #0xb0
00000000004b0ea0	add	x0, x20, #0xb0
00000000004b0ea4	bl	__ZN5ccSetaSERKS_
00000000004b0ea8	add	x1, x19, #0x108
00000000004b0eac	add	x0, x20, #0x108
00000000004b0eb0	bl	__ZN5ccSetaSERKS_
00000000004b0eb4	add	x1, x19, #0x160
00000000004b0eb8	add	x0, x20, #0x160
00000000004b0ebc	bl	__ZN5ccSetaSERKS_
00000000004b0ec0	add	x1, x19, #0x1b8
00000000004b0ec4	add	x0, x20, #0x1b8
00000000004b0ec8	bl	__ZN5ccSetaSERKS_
00000000004b0ecc	add	x1, x19, #0x210
00000000004b0ed0	add	x0, x20, #0x210
00000000004b0ed4	bl	__ZN5ccSetaSERKS_
00000000004b0ed8	add	x8, x19, #0x268
00000000004b0edc	add	x9, x20, #0x268
00000000004b0ee0	ldr	q0, [x8]
00000000004b0ee4	str	q0, [x9]
00000000004b0ee8	mov	x0, x20
00000000004b0eec	ldp	x29, x30, [sp, #0x10]
00000000004b0ef0	ldp	x20, x19, [sp], #0x20
00000000004b0ef4	ret
```

### `ccTautomericRegion::operator==(ccTautomericRegion const&) const`

- **符号原名**：`__ZNK18ccTautomericRegioneqERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
00000000004b0efc	stp	x20, x19, [sp, #-0x20]!
00000000004b0f00	stp	x29, x30, [sp, #0x10]
00000000004b0f04	add	x29, sp, #0x10
00000000004b0f08	mov	x19, x1
00000000004b0f0c	mov	x20, x0
00000000004b0f10	bl	__ZNK5ccSeteqERKS_
00000000004b0f14	cbz	w0, 0x4b0f70
00000000004b0f18	add	x0, x20, #0x58
00000000004b0f1c	add	x1, x19, #0x58
00000000004b0f20	bl	__ZNK5ccSeteqERKS_
00000000004b0f24	cbz	w0, 0x4b0f70
00000000004b0f28	ldr	w8, [x20, #0x268]
00000000004b0f2c	ldr	w9, [x19, #0x268]
00000000004b0f30	cmp	w8, w9
00000000004b0f34	b.ne	0x4b0f6c
00000000004b0f38	ldr	w8, [x20, #0x26c]
00000000004b0f3c	ldr	w9, [x19, #0x26c]
00000000004b0f40	cmp	w8, w9
00000000004b0f44	b.ne	0x4b0f6c
00000000004b0f48	ldr	w8, [x20, #0x270]
00000000004b0f4c	ldr	w9, [x19, #0x270]
00000000004b0f50	cmp	w8, w9
00000000004b0f54	b.ne	0x4b0f6c
00000000004b0f58	ldr	w8, [x20, #0x274]
00000000004b0f5c	ldr	w9, [x19, #0x274]
00000000004b0f60	cmp	w8, w9
00000000004b0f64	cset	w0, eq
00000000004b0f68	b	0x4b0f70
00000000004b0f6c	mov	w0, #0x0
00000000004b0f70	ldp	x29, x30, [sp, #0x10]
00000000004b0f74	ldp	x20, x19, [sp], #0x20
00000000004b0f78	ret
```

### `ccTautomericRegion::~ccTautomericRegion()`

- **符号原名**：`__ZN18ccTautomericRegionD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
00000000000b0ee4	stp	x20, x19, [sp, #-0x20]!
00000000000b0ee8	stp	x29, x30, [sp, #0x10]
00000000000b0eec	add	x29, sp, #0x10
00000000000b0ef0	mov	x19, x0
00000000000b0ef4	add	x0, x0, #0x210
00000000000b0ef8	bl	__ZN5ccSetD1Ev
00000000000b0efc	add	x0, x19, #0x1b8
00000000000b0f00	bl	__ZN5ccSetD1Ev
00000000000b0f04	add	x0, x19, #0x160
00000000000b0f08	bl	__ZN5ccSetD1Ev
00000000000b0f0c	add	x0, x19, #0x108
00000000000b0f10	bl	__ZN5ccSetD1Ev
00000000000b0f14	add	x0, x19, #0xb0
00000000000b0f18	bl	__ZN5ccSetD1Ev
00000000000b0f1c	add	x0, x19, #0x58
00000000000b0f20	bl	__ZN5ccSetD1Ev
00000000000b0f24	mov	x0, x19
00000000000b0f28	ldp	x29, x30, [sp, #0x10]
00000000000b0f2c	ldp	x20, x19, [sp], #0x20
00000000000b0f30	b	__ZN5ccSetD1Ev
```

