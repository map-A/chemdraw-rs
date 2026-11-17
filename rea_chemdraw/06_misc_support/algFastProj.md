# 类反汇编规范：`algFastProj`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：23

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `algFastProj::UpdateLastProjCrds(algFPPoint*)` | 10 | Medium |
| `algFastProj::UpdateLastProjCrds()` | 30 | Medium |
| `algFastProj::ComputeLastToCurrentSquaredDistance(algFPPoint*)` | 15 | Medium |
| `algFastProj::ComputeBoundingBox()` | 109 | Complex |
| `algFastProj::SelectRandomPointPairs(algFPPoint*&, algFPPoint*&, bool&)` | 128 | Complex |
| `algFastProj::ComputeRealPointDistance(algFPPoint*, algFPPoint*)` | 100 | Complex |
| `algFastProj::GetPairwiseProjCoordUpdateFunc()` | 12 | Medium |
| `algFastProj::EstimateBoundingBox()` | 48 | Complex |
| `algFastProj::InitDistanceCache()` | 53 | Complex |
| `algFastProj::InitMinMaxProjCrd()` | 66 | Complex |
| `algFastProj::EstimateProjectionErrors(unsigned int)` | 99 | Complex |
| `algFastProj::GetProjectionError(algPoint*)` | 19 | Medium |
| `algFastProj::HasProjectionConverged(double)` | 41 | Complex |
| `algFastProj::GetMinMaxProjectedCoordinates(unsigned int, double&, double&)` | 80 | Complex |
| `algFastProj::ResetProjection()` | 8 | Medium |
| `algFastProj::Reset(bool)` | 56 | Complex |
| `algFastProj::RegisterPoint(algPoint*, bool)` | 64 | Complex |
| `algFastProj::FixPoint(algPoint*, std::__1::vector<double, std::__1::allocator<double>>&)` | 92 | Complex |
| `algFastProj::UnfixPoint(algPoint*)` | 83 | Complex |
| `algFastProj::Begin(unsigned int, unsigned int, unsigned int, unsigned int, unsigned int)` | 124 | Complex |
| `algFastProj::Continue(unsigned int, double)` | 67 | Complex |
| `algFastProj::GetProjectedCoordinates(algPoint*, std::__1::vector<double, std::__1::allocator<double>>&)` | 44 | Complex |
| `algFastProj::Dump(std::__1::basic_ostream<char, std::__1::char_traits<char>>&)` | 148 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `algFastProj::Dump(std::__1::basic_ostream<char, std::__1::char_traits<char>>&)`

- **符号原名**：`__ZN11algFastProj4DumpERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：148 行

```asm
00000000003a2900	sub	sp, sp, #0x90
00000000003a2904	stp	d9, d8, [sp, #0x20]
00000000003a2908	stp	x28, x27, [sp, #0x30]
00000000003a290c	stp	x26, x25, [sp, #0x40]
00000000003a2910	stp	x24, x23, [sp, #0x50]
00000000003a2914	stp	x22, x21, [sp, #0x60]
00000000003a2918	stp	x20, x19, [sp, #0x70]
00000000003a291c	stp	x29, x30, [sp, #0x80]
00000000003a2920	add	x29, sp, #0x80
00000000003a2924	mov	x19, x1
00000000003a2928	mov	x20, x0
00000000003a292c	ldr	x8, [x0, #0x20]
00000000003a2930	ldr	x23, [x8, #0x20]
00000000003a2934	ldr	x8, [x0, #0x50]
00000000003a2938	ldr	w24, [x8]
00000000003a293c	adrp	x1, 1413 ; 0x927000
00000000003a2940	add	x1, x1, #0xcc1 ; literal pool for: "--dump----------------------"
00000000003a2944	mov	x0, x19
00000000003a2948	mov	w2, #0x1c
00000000003a294c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000003a2950	mov	x21, x0
00000000003a2954	ldr	x8, [x0]
00000000003a2958	ldur	x8, [x8, #-0x18]
00000000003a295c	add	x0, x0, x8
00000000003a2960	add	x8, sp, #0x18
00000000003a2964	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000003a2968	adrp	x1, 1538 ; 0x9a4000
00000000003a296c	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000003a2970	add	x0, sp, #0x18
00000000003a2974	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000003a2978	ldr	x8, [x0]
00000000003a297c	ldr	x8, [x8, #0x38]
00000000003a2980	mov	w1, #0xa
00000000003a2984	blr	x8
00000000003a2988	mov	x22, x0
00000000003a298c	add	x0, sp, #0x18
00000000003a2990	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000003a2994	mov	x0, x21
00000000003a2998	mov	x1, x22
00000000003a299c	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003a29a0	mov	x0, x21
00000000003a29a4	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000003a29a8	cmp	x23, #0x1
00000000003a29ac	b.lt	0x3a2b14
00000000003a29b0	mov	x21, #0x0
00000000003a29b4	mov	w8, #0x1
00000000003a29b8	str	x8, [sp, #0x10]
00000000003a29bc	adrp	x25, 1413 ; 0x927000
00000000003a29c0	add	x25, x25, #0xce2 ; literal pool for: ", p:"
00000000003a29c4	ldr	x0, [x20, #0x20]
00000000003a29c8	mov	x1, x21
00000000003a29cc	bl	__ZN11fgen_TArrayIP10algFPPointE2fiEm
00000000003a29d0	add	x8, x21, #0x1
00000000003a29d4	str	x8, [sp, #0x8]
00000000003a29d8	cmp	x23, x8
00000000003a29dc	b.le	0x3a2af8
00000000003a29e0	ldr	x26, [x0]
00000000003a29e4	ldr	x27, [sp, #0x10]
00000000003a29e8	ldr	x0, [x20, #0x20]
00000000003a29ec	mov	x1, x27
00000000003a29f0	bl	__ZN11fgen_TArrayIP10algFPPointE2fiEm
00000000003a29f4	ldr	x28, [x0]
00000000003a29f8	mov	x0, x20
00000000003a29fc	mov	x1, x26
00000000003a2a00	mov	x2, x28
00000000003a2a04	bl	__ZN11algFastProj24ComputeRealPointDistanceEP10algFPPointS1_
00000000003a2a08	fmov	d8, d0
00000000003a2a0c	cbz	w24, 0x3a2a3c
00000000003a2a10	ldr	x8, [x26, #0x18]
00000000003a2a14	ldr	x9, [x28, #0x18]
00000000003a2a18	movi	d0, #0000000000000000
00000000003a2a1c	mov	x10, x24
00000000003a2a20	ldr	d1, [x8], #0x8
00000000003a2a24	ldr	d2, [x9], #0x8
00000000003a2a28	fsub	d1, d1, d2
00000000003a2a2c	fmadd	d0, d1, d1, d0
00000000003a2a30	subs	x10, x10, #0x1
00000000003a2a34	b.ne	0x3a2a20
00000000003a2a38	b	0x3a2a40
00000000003a2a3c	movi	d0, #0000000000000000
00000000003a2a40	fsqrt	d9, d0
00000000003a2a44	mov	x0, x19
00000000003a2a48	mov	x1, x21
00000000003a2a4c	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000003a2a50	adrp	x1, 1397 ; 0x917000
00000000003a2a54	add	x1, x1, #0x859 ; literal pool for: ","
00000000003a2a58	mov	w2, #0x1
00000000003a2a5c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000003a2a60	mov	x1, x27
00000000003a2a64	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000003a2a68	adrp	x1, 1413 ; 0x927000
00000000003a2a6c	add	x1, x1, #0xcde ; literal pool for: " r:"
00000000003a2a70	mov	w2, #0x3
00000000003a2a74	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000003a2a78	fmov	d0, d8
00000000003a2a7c	bl	0x888f68 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000003a2a80	mov	x1, x25
00000000003a2a84	mov	w2, #0x4
00000000003a2a88	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000003a2a8c	fmov	d0, d9
00000000003a2a90	bl	0x888f68 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000003a2a94	mov	x28, x0
00000000003a2a98	ldr	x8, [x0]
00000000003a2a9c	ldur	x8, [x8, #-0x18]
00000000003a2aa0	add	x0, x0, x8
00000000003a2aa4	add	x8, sp, #0x18
00000000003a2aa8	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000003a2aac	add	x0, sp, #0x18
00000000003a2ab0	adrp	x1, 1538 ; 0x9a4000
00000000003a2ab4	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000003a2ab8	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000003a2abc	ldr	x8, [x0]
00000000003a2ac0	ldr	x8, [x8, #0x38]
00000000003a2ac4	mov	w1, #0xa
00000000003a2ac8	blr	x8
00000000003a2acc	mov	x22, x0
00000000003a2ad0	add	x0, sp, #0x18
00000000003a2ad4	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000003a2ad8	mov	x0, x28
00000000003a2adc	mov	x1, x22
00000000003a2ae0	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003a2ae4	mov	x0, x28
00000000003a2ae8	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000003a2aec	add	x27, x27, #0x1
00000000003a2af0	cmp	x23, x27
00000000003a2af4	b.gt	0x3a29e8
00000000003a2af8	ldr	x8, [sp, #0x10]
00000000003a2afc	add	x8, x8, #0x1
00000000003a2b00	str	x8, [sp, #0x10]
00000000003a2b04	ldr	x8, [sp, #0x8]
00000000003a2b08	mov	x21, x8
00000000003a2b0c	cmp	x8, x23
00000000003a2b10	b.ne	0x3a29c4
00000000003a2b14	ldp	x29, x30, [sp, #0x80]
00000000003a2b18	ldp	x20, x19, [sp, #0x70]
00000000003a2b1c	ldp	x22, x21, [sp, #0x60]
00000000003a2b20	ldp	x24, x23, [sp, #0x50]
00000000003a2b24	ldp	x26, x25, [sp, #0x40]
00000000003a2b28	ldp	x28, x27, [sp, #0x30]
00000000003a2b2c	ldp	d9, d8, [sp, #0x20]
00000000003a2b30	add	sp, sp, #0x90
00000000003a2b34	ret
00000000003a2b38	b	0x3a2b3c
00000000003a2b3c	mov	x19, x0
00000000003a2b40	add	x0, sp, #0x18
00000000003a2b44	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000003a2b48	mov	x0, x19
00000000003a2b4c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `algFastProj::SelectRandomPointPairs(algFPPoint*&, algFPPoint*&, bool&)`

- **符号原名**：`__ZN11algFastProj22SelectRandomPointPairsERP10algFPPointS2_Rb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：128 行

```asm
00000000003a11bc	sub	sp, sp, #0x60
00000000003a11c0	stp	x24, x23, [sp, #0x20]
00000000003a11c4	stp	x22, x21, [sp, #0x30]
00000000003a11c8	stp	x20, x19, [sp, #0x40]
00000000003a11cc	stp	x29, x30, [sp, #0x50]
00000000003a11d0	add	x29, sp, #0x50
00000000003a11d4	mov	x20, x0
00000000003a11d8	ldr	x0, [x0, #0x40]
00000000003a11dc	cbz	x0, 0x3a12f8
00000000003a11e0	mov	x23, x3
00000000003a11e4	mov	x19, x2
00000000003a11e8	mov	x21, x1
00000000003a11ec	ldr	x8, [x20, #0x20]
00000000003a11f0	ldr	w8, [x8, #0x20]
00000000003a11f4	sub	w24, w8, #0x1
00000000003a11f8	mov	w1, #0x0
00000000003a11fc	mov	x2, x24
00000000003a1200	bl	__ZN8csRandomclEii
00000000003a1204	mov	x22, x0
00000000003a1208	ldr	w1, [x20, #0x38]
00000000003a120c	cmp	w0, w1
00000000003a1210	b.hs	0x3a1230
00000000003a1214	mov	w8, #0x1
00000000003a1218	strb	w8, [x23]
00000000003a121c	ldr	x0, [x20, #0x40]
00000000003a1220	cbz	x0, 0x3a133c
00000000003a1224	mov	x2, x24
00000000003a1228	bl	__ZN8csRandomclEii
00000000003a122c	b	0x3a1270
00000000003a1230	ldr	x0, [x20, #0x40]
00000000003a1234	cbz	x0, 0x3a12b4
00000000003a1238	mov	w1, #0x0
00000000003a123c	mov	x2, x24
00000000003a1240	bl	__ZN8csRandomclEii
00000000003a1244	cmp	w0, w22
00000000003a1248	b.eq	0x3a1230
00000000003a124c	ldr	w8, [x20, #0x38]
00000000003a1250	cmp	w0, w8
00000000003a1254	b.hs	0x3a126c
00000000003a1258	mov	w8, #0x1
00000000003a125c	strb	w8, [x23]
00000000003a1260	mov	x23, x22
00000000003a1264	mov	x22, x0
00000000003a1268	b	0x3a1274
00000000003a126c	strb	wzr, [x23]
00000000003a1270	mov	x23, x0
00000000003a1274	mov	w1, w22
00000000003a1278	ldr	x0, [x20, #0x20]
00000000003a127c	bl	__ZN11fgen_TArrayIP10algFPPointE2fiEm
00000000003a1280	ldr	x8, [x0]
00000000003a1284	str	x8, [x21]
00000000003a1288	mov	w1, w23
00000000003a128c	ldr	x0, [x20, #0x20]
00000000003a1290	bl	__ZN11fgen_TArrayIP10algFPPointE2fiEm
00000000003a1294	ldr	x8, [x0]
00000000003a1298	str	x8, [x19]
00000000003a129c	ldp	x29, x30, [sp, #0x50]
00000000003a12a0	ldp	x20, x19, [sp, #0x40]
00000000003a12a4	ldp	x22, x21, [sp, #0x30]
00000000003a12a8	ldp	x24, x23, [sp, #0x20]
00000000003a12ac	add	sp, sp, #0x60
00000000003a12b0	ret
00000000003a12b4	adrp	x1, 1414 ; 0x927000
00000000003a12b8	add	x1, x1, #0xd34 ; literal pool for: "Single position not occupied"
00000000003a12bc	add	x0, sp, #0x8
00000000003a12c0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003a12c4	mov	w0, #0x18
00000000003a12c8	bl	0x889298 ; symbol stub for: __Znwm
00000000003a12cc	mov	x20, x0
00000000003a12d0	add	x1, sp, #0x8
00000000003a12d4	bl	__ZN8fgen_ErrC2ERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003a12d8	mov	w0, #0x8
00000000003a12dc	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000003a12e0	str	x20, [x0]
00000000003a12e4	adrp	x1, 1574 ; 0x9c7000
00000000003a12e8	add	x1, x1, #0x980
00000000003a12ec	mov	x2, #0x0
00000000003a12f0	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000003a12f4	b	0x3a137c
00000000003a12f8	adrp	x1, 1414 ; 0x927000
00000000003a12fc	add	x1, x1, #0xd34 ; literal pool for: "Single position not occupied"
00000000003a1300	add	x0, sp, #0x8
00000000003a1304	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003a1308	mov	w0, #0x18
00000000003a130c	bl	0x889298 ; symbol stub for: __Znwm
00000000003a1310	mov	x20, x0
00000000003a1314	add	x1, sp, #0x8
00000000003a1318	bl	__ZN8fgen_ErrC2ERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003a131c	mov	w0, #0x8
00000000003a1320	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000003a1324	str	x20, [x0]
00000000003a1328	adrp	x1, 1574 ; 0x9c7000
00000000003a132c	add	x1, x1, #0x980
00000000003a1330	mov	x2, #0x0
00000000003a1334	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000003a1338	b	0x3a137c
00000000003a133c	adrp	x1, 1414 ; 0x927000
00000000003a1340	add	x1, x1, #0xd34 ; literal pool for: "Single position not occupied"
00000000003a1344	add	x0, sp, #0x8
00000000003a1348	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003a134c	mov	w0, #0x18
00000000003a1350	bl	0x889298 ; symbol stub for: __Znwm
00000000003a1354	mov	x20, x0
00000000003a1358	add	x1, sp, #0x8
00000000003a135c	bl	__ZN8fgen_ErrC2ERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003a1360	mov	w0, #0x8
00000000003a1364	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000003a1368	str	x20, [x0]
00000000003a136c	adrp	x1, 1574 ; 0x9c7000
00000000003a1370	add	x1, x1, #0x980
00000000003a1374	mov	x2, #0x0
00000000003a1378	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000003a137c	brk	#0x1
00000000003a1380	b	0x3a1390
00000000003a1384	b	0x3a1390
00000000003a1388	b	0x3a13a0
00000000003a138c	b	0x3a13a0
00000000003a1390	mov	x19, x0
00000000003a1394	mov	x0, x20
00000000003a1398	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a139c	b	0x3a13a4
00000000003a13a0	mov	x19, x0
00000000003a13a4	ldrsb	w8, [sp, #0x1f]
00000000003a13a8	tbz	w8, #0x1f, 0x3a13b4
00000000003a13ac	ldr	x0, [sp, #0x8]
00000000003a13b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a13b4	mov	x0, x19
00000000003a13b8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `algFastProj::Begin(unsigned int, unsigned int, unsigned int, unsigned int, unsigned int)`

- **符号原名**：`__ZN11algFastProj5BeginEjjjjj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：124 行

```asm
00000000003a2554	sub	sp, sp, #0x70
00000000003a2558	stp	d9, d8, [sp, #0x20]
00000000003a255c	stp	x24, x23, [sp, #0x30]
00000000003a2560	stp	x22, x21, [sp, #0x40]
00000000003a2564	stp	x20, x19, [sp, #0x50]
00000000003a2568	stp	x29, x30, [sp, #0x60]
00000000003a256c	add	x29, sp, #0x60
00000000003a2570	ldr	x8, [x0, #0x20]
00000000003a2574	ldr	x21, [x8, #0x20]
00000000003a2578	ldr	w8, [x0, #0x38]
00000000003a257c	cmp	x21, x8
00000000003a2580	b.le	0x3a26b8
00000000003a2584	mov	x19, x0
00000000003a2588	ldr	x8, [x0, #0x50]
00000000003a258c	stp	w4, w3, [x8, #0x20]
00000000003a2590	str	w5, [x8, #0x28]
00000000003a2594	ldr	x8, [x0, #0x40]
00000000003a2598	cbz	x8, 0x3a26d4
00000000003a259c	sub	w9, w21, #0x1
00000000003a25a0	stp	w1, wzr, [x8]
00000000003a25a4	str	w9, [x8, #0x8]
00000000003a25a8	mov	w20, w2
00000000003a25ac	ldr	x0, [x19, #0x18]
00000000003a25b0	mov	x1, x20
00000000003a25b4	bl	__ZN11fgen_TArrayIdE8__createEm
00000000003a25b8	ldr	x0, [x19, #0x30]
00000000003a25bc	mov	x1, x20
00000000003a25c0	bl	__ZN11fgen_TArrayIdE8__createEm
00000000003a25c4	ldr	x0, [x19, #0x28]
00000000003a25c8	mov	x1, x20
00000000003a25cc	bl	__ZN11fgen_TArrayIdE8__createEm
00000000003a25d0	str	wzr, [x19, #0x3c]
00000000003a25d4	mov	w8, #0x1
00000000003a25d8	strb	w8, [x19, #0x8]
00000000003a25dc	strb	w8, [x19, #0x48]
00000000003a25e0	ldr	x8, [x19, #0x50]
00000000003a25e4	ldr	d0, [x8, #0x8]
00000000003a25e8	str	d0, [x8, #0x10]
00000000003a25ec	mov	x0, x19
00000000003a25f0	bl	__ZN11algFastProj17InitDistanceCacheEv
00000000003a25f4	cmp	x21, #0x1
00000000003a25f8	b.lt	0x3a2618
00000000003a25fc	mov	x20, #0x0
00000000003a2600	ldr	x0, [x19, #0x20]
00000000003a2604	mov	x1, x20
00000000003a2608	bl	__ZN11fgen_TArrayIP10algFPPointE2fiEm
00000000003a260c	add	w20, w20, #0x1
00000000003a2610	cmp	x21, x20
00000000003a2614	b.gt	0x3a2600
00000000003a2618	mov	x0, x19
00000000003a261c	bl	__ZN11algFastProj17InitMinMaxProjCrdEv
00000000003a2620	ldr	x8, [x19, #0x50]
00000000003a2624	ldr	w21, [x8]
00000000003a2628	ldr	x8, [x19, #0x20]
00000000003a262c	ldr	x8, [x8, #0x20]
00000000003a2630	str	w8, [sp, #0x8]
00000000003a2634	mov	x0, x19
00000000003a2638	bl	__ZN11algFastProj19EstimateBoundingBoxEv
00000000003a263c	adrp	x8, 1473 ; 0x963000
00000000003a2640	ldr	d1, [x8, #0x918]
00000000003a2644	stur	d1, [sp, #0xc]
00000000003a2648	ldr	w20, [x19, #0x38]
00000000003a264c	ldr	x0, [x19, #0x20]
00000000003a2650	ldr	x8, [x0, #0x20]
00000000003a2654	cmp	x8, x20
00000000003a2658	b.le	0x3a26b8
00000000003a265c	adrp	x8, 1473 ; 0x963000
00000000003a2660	ldr	d1, [x8, #0x910]
00000000003a2664	fdiv	d8, d0, d1
00000000003a2668	mov	x1, x20
00000000003a266c	bl	__ZN11fgen_TArrayIP10algFPPointE2fiEm
00000000003a2670	cbz	w21, 0x3a26a4
00000000003a2674	ldr	x8, [x0]
00000000003a2678	ldr	x22, [x8, #0x18]
00000000003a267c	ldr	x23, [x8, #0x8]
00000000003a2680	mov	x24, x21
00000000003a2684	add	x0, sp, #0x8
00000000003a2688	bl	__ZN8csRandomclEv
00000000003a268c	scvtf	d0, w0
00000000003a2690	fmul	d0, d8, d0
00000000003a2694	str	d0, [x23], #0x8
00000000003a2698	str	d0, [x22], #0x8
00000000003a269c	subs	x24, x24, #0x1
00000000003a26a0	b.ne	0x3a2684
00000000003a26a4	add	w20, w20, #0x1
00000000003a26a8	ldr	x0, [x19, #0x20]
00000000003a26ac	ldr	x8, [x0, #0x20]
00000000003a26b0	cmp	x8, x20
00000000003a26b4	b.gt	0x3a2668
00000000003a26b8	ldp	x29, x30, [sp, #0x60]
00000000003a26bc	ldp	x20, x19, [sp, #0x50]
00000000003a26c0	ldp	x22, x21, [sp, #0x40]
00000000003a26c4	ldp	x24, x23, [sp, #0x30]
00000000003a26c8	ldp	d9, d8, [sp, #0x20]
00000000003a26cc	add	sp, sp, #0x70
00000000003a26d0	ret
00000000003a26d4	adrp	x1, 1413 ; 0x927000
00000000003a26d8	add	x1, x1, #0xd34 ; literal pool for: "Single position not occupied"
00000000003a26dc	add	x0, sp, #0x8
00000000003a26e0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003a26e4	mov	w0, #0x18
00000000003a26e8	bl	0x889298 ; symbol stub for: __Znwm
00000000003a26ec	mov	x19, x0
00000000003a26f0	add	x1, sp, #0x8
00000000003a26f4	bl	__ZN8fgen_ErrC2ERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003a26f8	mov	w0, #0x8
00000000003a26fc	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000003a2700	str	x19, [x0]
00000000003a2704	adrp	x1, 1573 ; 0x9c7000
00000000003a2708	add	x1, x1, #0x980
00000000003a270c	mov	x2, #0x0
00000000003a2710	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000003a2714	brk	#0x1
00000000003a2718	mov	x20, x0
00000000003a271c	mov	x0, x19
00000000003a2720	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a2724	b	0x3a272c
00000000003a2728	mov	x20, x0
00000000003a272c	ldrsb	w8, [sp, #0x1f]
00000000003a2730	tbz	w8, #0x1f, 0x3a273c
00000000003a2734	ldr	x0, [sp, #0x8]
00000000003a2738	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a273c	mov	x0, x20
00000000003a2740	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `algFastProj::ComputeBoundingBox()`

- **符号原名**：`__ZN11algFastProj18ComputeBoundingBoxEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：109 行

```asm
00000000003a0d84	sub	sp, sp, #0x50
00000000003a0d88	stp	x22, x21, [sp, #0x20]
00000000003a0d8c	stp	x20, x19, [sp, #0x30]
00000000003a0d90	stp	x29, x30, [sp, #0x40]
00000000003a0d94	add	x29, sp, #0x40
00000000003a0d98	mov	x19, x0
00000000003a0d9c	ldr	x8, [x0, #0x20]
00000000003a0da0	ldr	x21, [x8, #0x20]
00000000003a0da4	cmp	x21, #0x1
00000000003a0da8	b.lt	0x3a0e64
00000000003a0dac	mov	x20, #0x0
00000000003a0db0	ldr	x8, [x19, #0x50]
00000000003a0db4	ldr	w22, [x8]
00000000003a0db8	ldr	x0, [x19, #0x20]
00000000003a0dbc	mov	x1, x20
00000000003a0dc0	bl	__ZN11fgen_TArrayIP10algFPPointE2fiEm
00000000003a0dc4	cbz	w22, 0x3a0e58
00000000003a0dc8	mov	x8, #0x0
00000000003a0dcc	ldr	x9, [x0]
00000000003a0dd0	ldr	x9, [x9, #0x18]
00000000003a0dd4	ldr	x10, [x19, #0x30]
00000000003a0dd8	ldp	x11, x12, [x10]
00000000003a0ddc	sub	x12, x12, x11
00000000003a0de0	asr	x12, x12, #3
00000000003a0de4	cmp	x12, x8
00000000003a0de8	b.eq	0x3a0e7c
00000000003a0dec	ldr	d0, [x9, x8, lsl #3]
00000000003a0df0	ldr	d1, [x11, x8, lsl #3]
00000000003a0df4	fcmp	d0, d1
00000000003a0df8	b.pl	0x3a0e14
00000000003a0dfc	str	d0, [x11, x8, lsl #3]
00000000003a0e00	ldr	x13, [x10, #0x20]
00000000003a0e04	cmp	x13, x8
00000000003a0e08	b.hi	0x3a0e14
00000000003a0e0c	add	x13, x8, #0x1
00000000003a0e10	str	x13, [x10, #0x20]
00000000003a0e14	ldr	x13, [x19, #0x28]
00000000003a0e18	ldp	x14, x15, [x13]
00000000003a0e1c	sub	x15, x15, x14
00000000003a0e20	cmp	x8, x15, asr #3
00000000003a0e24	b.hs	0x3a0ec0
00000000003a0e28	ldr	d1, [x14, x8, lsl #3]
00000000003a0e2c	fcmp	d0, d1
00000000003a0e30	b.le	0x3a0e4c
00000000003a0e34	str	d0, [x14, x8, lsl #3]
00000000003a0e38	ldr	x14, [x13, #0x20]
00000000003a0e3c	cmp	x14, x8
00000000003a0e40	b.hi	0x3a0e4c
00000000003a0e44	add	x14, x8, #0x1
00000000003a0e48	str	x14, [x13, #0x20]
00000000003a0e4c	add	x8, x8, #0x1
00000000003a0e50	cmp	x22, x8
00000000003a0e54	b.ne	0x3a0de4
00000000003a0e58	add	w20, w20, #0x1
00000000003a0e5c	cmp	x21, x20
00000000003a0e60	b.gt	0x3a0db8
00000000003a0e64	strb	wzr, [x19, #0x8]
00000000003a0e68	ldp	x29, x30, [sp, #0x40]
00000000003a0e6c	ldp	x20, x19, [sp, #0x30]
00000000003a0e70	ldp	x22, x21, [sp, #0x20]
00000000003a0e74	add	sp, sp, #0x50
00000000003a0e78	ret
00000000003a0e7c	adrp	x1, 1415 ; 0x927000
00000000003a0e80	add	x1, x1, #0xce7 ; literal pool for: "ERROR: Array overflow!"
00000000003a0e84	add	x0, sp, #0x8
00000000003a0e88	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003a0e8c	mov	w0, #0x18
00000000003a0e90	bl	0x889298 ; symbol stub for: __Znwm
00000000003a0e94	mov	x20, x0
00000000003a0e98	add	x1, sp, #0x8
00000000003a0e9c	bl	__ZN8fgen_ErrC2ERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003a0ea0	mov	w0, #0x8
00000000003a0ea4	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000003a0ea8	str	x20, [x0]
00000000003a0eac	adrp	x1, 1575 ; 0x9c7000
00000000003a0eb0	add	x1, x1, #0x980
00000000003a0eb4	mov	x2, #0x0
00000000003a0eb8	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000003a0ebc	b	0x3a0f00
00000000003a0ec0	adrp	x1, 1415 ; 0x927000
00000000003a0ec4	add	x1, x1, #0xce7 ; literal pool for: "ERROR: Array overflow!"
00000000003a0ec8	add	x0, sp, #0x8
00000000003a0ecc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003a0ed0	mov	w0, #0x18
00000000003a0ed4	bl	0x889298 ; symbol stub for: __Znwm
00000000003a0ed8	mov	x20, x0
00000000003a0edc	add	x1, sp, #0x8
00000000003a0ee0	bl	__ZN8fgen_ErrC2ERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003a0ee4	mov	w0, #0x8
00000000003a0ee8	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000003a0eec	str	x20, [x0]
00000000003a0ef0	adrp	x1, 1575 ; 0x9c7000
00000000003a0ef4	add	x1, x1, #0x980
00000000003a0ef8	mov	x2, #0x0
00000000003a0efc	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000003a0f00	brk	#0x1
00000000003a0f04	b	0x3a0f08
00000000003a0f08	mov	x19, x0
00000000003a0f0c	mov	x0, x20
00000000003a0f10	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a0f14	b	0x3a0f20
00000000003a0f18	b	0x3a0f1c
00000000003a0f1c	mov	x19, x0
00000000003a0f20	ldrsb	w8, [sp, #0x1f]
00000000003a0f24	tbz	w8, #0x1f, 0x3a0f30
00000000003a0f28	ldr	x0, [sp, #0x8]
00000000003a0f2c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a0f30	mov	x0, x19
00000000003a0f34	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `algFastProj::ComputeRealPointDistance(algFPPoint*, algFPPoint*)`

- **符号原名**：`__ZN11algFastProj24ComputeRealPointDistanceEP10algFPPointS1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：100 行

```asm
00000000003a13bc	sub	sp, sp, #0x50
00000000003a13c0	stp	d9, d8, [sp, #0x20]
00000000003a13c4	stp	x20, x19, [sp, #0x30]
00000000003a13c8	stp	x29, x30, [sp, #0x40]
00000000003a13cc	add	x29, sp, #0x40
00000000003a13d0	ldr	x8, [x0, #0x50]
00000000003a13d4	ldr	x9, [x0, #0x20]
00000000003a13d8	ldr	x9, [x9, #0x20]
00000000003a13dc	ldr	w10, [x8, #0x28]
00000000003a13e0	cmp	x9, x10
00000000003a13e4	b.ge	0x3a14b4
00000000003a13e8	mov	x19, x0
00000000003a13ec	ldr	w9, [x1, #0x28]
00000000003a13f0	ldr	w10, [x2, #0x28]
00000000003a13f4	cmp	w9, w10
00000000003a13f8	csel	w11, w9, w10, hi
00000000003a13fc	csel	w9, w9, w10, lo
00000000003a1400	sub	w10, w11, #0x1
00000000003a1404	mul	w10, w10, w11
00000000003a1408	add	w20, w9, w10, lsr #1
00000000003a140c	ldr	x9, [x0, #0x10]
00000000003a1410	ldp	x9, x10, [x9]
00000000003a1414	sub	x10, x10, x9
00000000003a1418	cmp	x20, x10, asr #3
00000000003a141c	b.hs	0x3a14dc
00000000003a1420	ldr	d8, [x9, x20, lsl #3]
00000000003a1424	fmov	d0, #-1.00000000
00000000003a1428	fcmp	d8, d0
00000000003a142c	b.ne	0x3a149c
00000000003a1430	ldr	x0, [x1, #0x30]
00000000003a1434	ldr	x1, [x2, #0x30]
00000000003a1438	ldr	x2, [x8, #0x30]
00000000003a143c	ldr	x8, [x0]
00000000003a1440	ldr	x8, [x8, #0x10]
00000000003a1444	blr	x8
00000000003a1448	fmov	d8, d0
00000000003a144c	ldr	x19, [x19, #0x10]
00000000003a1450	ldp	x8, x9, [x19]
00000000003a1454	sub	x9, x9, x8
00000000003a1458	cmp	x20, x9, asr #3
00000000003a145c	b.lo	0x3a1484
00000000003a1460	add	x8, x20, #0x1
00000000003a1464	ucvtf	d0, x8
00000000003a1468	adrp	x8, 1474 ; 0x963000
00000000003a146c	ldr	d1, [x8, #0x750]
00000000003a1470	fmul	d0, d0, d1
00000000003a1474	fcvtzu	x1, d0
00000000003a1478	mov	x0, x19
00000000003a147c	bl	__ZN11fgen_TArrayIdE8__createEm
00000000003a1480	ldr	x8, [x19]
00000000003a1484	str	d8, [x8, x20, lsl #3]
00000000003a1488	ldr	x8, [x19, #0x20]
00000000003a148c	cmp	x8, x20
00000000003a1490	b.hi	0x3a149c
00000000003a1494	add	x8, x20, #0x1
00000000003a1498	str	x8, [x19, #0x20]
00000000003a149c	fmov	d0, d8
00000000003a14a0	ldp	x29, x30, [sp, #0x40]
00000000003a14a4	ldp	x20, x19, [sp, #0x30]
00000000003a14a8	ldp	d9, d8, [sp, #0x20]
00000000003a14ac	add	sp, sp, #0x50
00000000003a14b0	ret
00000000003a14b4	ldr	x0, [x1, #0x30]
00000000003a14b8	ldr	x1, [x2, #0x30]
00000000003a14bc	ldr	x2, [x8, #0x30]
00000000003a14c0	ldr	x8, [x0]
00000000003a14c4	ldr	x3, [x8, #0x10]
00000000003a14c8	ldp	x29, x30, [sp, #0x40]
00000000003a14cc	ldp	x20, x19, [sp, #0x30]
00000000003a14d0	ldp	d9, d8, [sp, #0x20]
00000000003a14d4	add	sp, sp, #0x50
00000000003a14d8	br	x3
00000000003a14dc	adrp	x1, 1414 ; 0x927000
00000000003a14e0	add	x1, x1, #0xce7 ; literal pool for: "ERROR: Array overflow!"
00000000003a14e4	add	x0, sp, #0x8
00000000003a14e8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003a14ec	mov	w0, #0x18
00000000003a14f0	bl	0x889298 ; symbol stub for: __Znwm
00000000003a14f4	mov	x19, x0
00000000003a14f8	add	x1, sp, #0x8
00000000003a14fc	bl	__ZN8fgen_ErrC2ERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003a1500	mov	w0, #0x8
00000000003a1504	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000003a1508	str	x19, [x0]
00000000003a150c	adrp	x1, 1574 ; 0x9c7000
00000000003a1510	add	x1, x1, #0x980
00000000003a1514	mov	x2, #0x0
00000000003a1518	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000003a151c	brk	#0x1
00000000003a1520	mov	x20, x0
00000000003a1524	mov	x0, x19
00000000003a1528	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a152c	b	0x3a1534
00000000003a1530	mov	x20, x0
00000000003a1534	ldrsb	w8, [sp, #0x1f]
00000000003a1538	tbz	w8, #0x1f, 0x3a1544
00000000003a153c	ldr	x0, [sp, #0x8]
00000000003a1540	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a1544	mov	x0, x20
00000000003a1548	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `algFastProj::EstimateProjectionErrors(unsigned int)`

- **符号原名**：`__ZN11algFastProj24EstimateProjectionErrorsEj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：99 行

```asm
00000000003a1cdc	sub	sp, sp, #0x50
00000000003a1ce0	stp	x22, x21, [sp, #0x20]
00000000003a1ce4	stp	x20, x19, [sp, #0x30]
00000000003a1ce8	stp	x29, x30, [sp, #0x40]
00000000003a1cec	add	x29, sp, #0x40
00000000003a1cf0	mov	x19, x0
00000000003a1cf4	ldr	x8, [x0, #0x20]
00000000003a1cf8	ldr	x21, [x8, #0x20]
00000000003a1cfc	mov	w8, w1
00000000003a1d00	subs	x9, x21, #0x1
00000000003a1d04	cmp	x21, w1, uxtw
00000000003a1d08	csel	x22, x8, x9, gt
00000000003a1d0c	cmp	x21, #0x1
00000000003a1d10	b.lt	0x3a1d48
00000000003a1d14	mov	x20, #0x0
00000000003a1d18	ldr	x0, [x19, #0x20]
00000000003a1d1c	mov	x1, x20
00000000003a1d20	bl	__ZN11fgen_TArrayIP10algFPPointE2fiEm
00000000003a1d24	ldr	x8, [x0]
00000000003a1d28	str	wzr, [x8, #0x10]
00000000003a1d2c	str	xzr, [x8, #0x20]
00000000003a1d30	add	x20, x20, #0x1
00000000003a1d34	cmp	x21, x20
00000000003a1d38	b.ne	0x3a1d18
00000000003a1d3c	ldr	x8, [x19, #0x20]
00000000003a1d40	ldr	x8, [x8, #0x20]
00000000003a1d44	b	0x3a1d4c
00000000003a1d48	mov	x8, x21
00000000003a1d4c	mul	x9, x8, x22
00000000003a1d50	cmp	x9, #0x0
00000000003a1d54	cinc	x8, x9, lt
00000000003a1d58	cmp	x9, #0x1
00000000003a1d5c	b.le	0x3a1e08
00000000003a1d60	mov	x20, #0x0
00000000003a1d64	asr	x22, x8, #1
00000000003a1d68	add	x1, sp, #0x18
00000000003a1d6c	add	x2, sp, #0x10
00000000003a1d70	add	x3, sp, #0xf
00000000003a1d74	mov	x0, x19
00000000003a1d78	bl	__ZN11algFastProj22SelectRandomPointPairsERP10algFPPointS2_Rb
00000000003a1d7c	ldp	x2, x1, [sp, #0x10]
00000000003a1d80	mov	x0, x19
00000000003a1d84	bl	__ZN11algFastProj24ComputeRealPointDistanceEP10algFPPointS1_
00000000003a1d88	ldr	x8, [x19, #0x50]
00000000003a1d8c	ldr	w10, [x8]
00000000003a1d90	ldp	x8, x9, [sp, #0x10]
00000000003a1d94	cbz	w10, 0x3a1dc0
00000000003a1d98	ldr	x11, [x9, #0x18]
00000000003a1d9c	ldr	x12, [x8, #0x18]
00000000003a1da0	movi	d1, #0000000000000000
00000000003a1da4	ldr	d2, [x11], #0x8
00000000003a1da8	ldr	d3, [x12], #0x8
00000000003a1dac	fsub	d2, d2, d3
00000000003a1db0	fmadd	d1, d2, d2, d1
00000000003a1db4	subs	x10, x10, #0x1
00000000003a1db8	b.ne	0x3a1da4
00000000003a1dbc	b	0x3a1dc4
00000000003a1dc0	movi	d1, #0000000000000000
00000000003a1dc4	fsqrt	d1, d1
00000000003a1dc8	fabd	d0, d0, d1
00000000003a1dcc	ldr	d1, [x9, #0x20]
00000000003a1dd0	fadd	d1, d1, d0
00000000003a1dd4	str	d1, [x9, #0x20]
00000000003a1dd8	ldr	w10, [x9, #0x10]
00000000003a1ddc	add	w10, w10, #0x1
00000000003a1de0	str	w10, [x9, #0x10]
00000000003a1de4	ldr	d1, [x8, #0x20]
00000000003a1de8	fadd	d0, d0, d1
00000000003a1dec	str	d0, [x8, #0x20]
00000000003a1df0	ldr	w9, [x8, #0x10]
00000000003a1df4	add	w9, w9, #0x1
00000000003a1df8	str	w9, [x8, #0x10]
00000000003a1dfc	add	x20, x20, #0x1
00000000003a1e00	cmp	x20, x22
00000000003a1e04	b.ne	0x3a1d68
00000000003a1e08	cmp	x21, #0x1
00000000003a1e0c	b.lt	0x3a1e50
00000000003a1e10	mov	x20, #0x0
00000000003a1e14	ldr	x0, [x19, #0x20]
00000000003a1e18	mov	x1, x20
00000000003a1e1c	bl	__ZN11fgen_TArrayIP10algFPPointE2fiEm
00000000003a1e20	ldr	x8, [x0]
00000000003a1e24	ldr	w9, [x8, #0x10]
00000000003a1e28	cbz	w9, 0x3a1e3c
00000000003a1e2c	ldr	d0, [x8, #0x20]
00000000003a1e30	ucvtf	d1, w9
00000000003a1e34	fdiv	d0, d0, d1
00000000003a1e38	b	0x3a1e40
00000000003a1e3c	movi	d0, #0000000000000000
00000000003a1e40	str	d0, [x8, #0x20]
00000000003a1e44	add	x20, x20, #0x1
00000000003a1e48	cmp	x21, x20
00000000003a1e4c	b.ne	0x3a1e14
00000000003a1e50	strb	wzr, [x19, #0x48]
00000000003a1e54	ldp	x29, x30, [sp, #0x40]
00000000003a1e58	ldp	x20, x19, [sp, #0x30]
00000000003a1e5c	ldp	x22, x21, [sp, #0x20]
00000000003a1e60	add	sp, sp, #0x50
00000000003a1e64	ret
```

### `algFastProj::FixPoint(algPoint*, std::__1::vector<double, std::__1::allocator<double>>&)`

- **符号原名**：`__ZN11algFastProj8FixPointEP8algPointRNSt3__16vectorIdNS2_9allocatorIdEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：92 行

```asm
00000000003a2298	stp	x26, x25, [sp, #-0x50]!
00000000003a229c	stp	x24, x23, [sp, #0x10]
00000000003a22a0	stp	x22, x21, [sp, #0x20]
00000000003a22a4	stp	x20, x19, [sp, #0x30]
00000000003a22a8	stp	x29, x30, [sp, #0x40]
00000000003a22ac	add	x29, sp, #0x40
00000000003a22b0	mov	x19, x0
00000000003a22b4	mov	x8, x0
00000000003a22b8	ldr	x10, [x8, #0x60]!
00000000003a22bc	cbz	x10, 0x3a22f4
00000000003a22c0	mov	x9, x8
00000000003a22c4	ldr	x11, [x10, #0x20]
00000000003a22c8	add	x12, x10, #0x8
00000000003a22cc	cmp	x11, x1
00000000003a22d0	csel	x11, x12, x10, lo
00000000003a22d4	csel	x9, x9, x10, lo
00000000003a22d8	ldr	x10, [x11]
00000000003a22dc	cbnz	x10, 0x3a22c4
00000000003a22e0	cmp	x9, x8
00000000003a22e4	b.eq	0x3a22f4
00000000003a22e8	ldr	x10, [x9, #0x20]
00000000003a22ec	cmp	x10, x1
00000000003a22f0	b.ls	0x3a22f8
00000000003a22f4	mov	x9, x8
00000000003a22f8	ldr	x8, [x19, #0x50]
00000000003a22fc	ldr	w8, [x8]
00000000003a2300	ldr	x22, [x9, #0x28]
00000000003a2304	cbz	w8, 0x3a2320
00000000003a2308	ldr	x9, [x22, #0x18]
00000000003a230c	ldr	x10, [x2]
00000000003a2310	ldr	d0, [x10], #0x8
00000000003a2314	str	d0, [x9], #0x8
00000000003a2318	subs	x8, x8, #0x1
00000000003a231c	b.ne	0x3a2310
00000000003a2320	ldr	w20, [x19, #0x38]
00000000003a2324	ldr	x23, [x22, #0x28]
00000000003a2328	cmp	x23, x20
00000000003a232c	b.eq	0x3a23e8
00000000003a2330	b.le	0x3a23f0
00000000003a2334	ldr	x0, [x19, #0x20]
00000000003a2338	mov	x1, x20
00000000003a233c	bl	__ZN11fgen_TArrayIP10algFPPointE2fiEm
00000000003a2340	ldr	x25, [x0]
00000000003a2344	ldr	x21, [x19, #0x20]
00000000003a2348	ldp	x8, x9, [x21]
00000000003a234c	sub	x9, x9, x8
00000000003a2350	cmp	x23, x9, asr #3
00000000003a2354	adrp	x24, 1473 ; 0x963000
00000000003a2358	b.lo	0x3a237c
00000000003a235c	add	x8, x23, #0x1
00000000003a2360	ucvtf	d0, x8
00000000003a2364	ldr	d1, [x24, #0x750]
00000000003a2368	fmul	d0, d0, d1
00000000003a236c	fcvtzu	x1, d0
00000000003a2370	mov	x0, x21
00000000003a2374	bl	__ZN11fgen_TArrayIP10algFPPointE8__createEm
00000000003a2378	ldr	x8, [x21]
00000000003a237c	str	x25, [x8, x23, lsl #3]
00000000003a2380	ldr	x8, [x21, #0x20]
00000000003a2384	cmp	x8, x23
00000000003a2388	b.hi	0x3a2394
00000000003a238c	add	x8, x23, #0x1
00000000003a2390	str	x8, [x21, #0x20]
00000000003a2394	str	x23, [x25, #0x28]
00000000003a2398	ldr	x21, [x19, #0x20]
00000000003a239c	ldp	x8, x9, [x21]
00000000003a23a0	sub	x9, x9, x8
00000000003a23a4	cmp	x20, x9, asr #3
00000000003a23a8	b.lo	0x3a23cc
00000000003a23ac	add	x8, x20, #0x1
00000000003a23b0	ucvtf	d0, x8
00000000003a23b4	ldr	d1, [x24, #0x750]
00000000003a23b8	fmul	d0, d0, d1
00000000003a23bc	fcvtzu	x1, d0
00000000003a23c0	mov	x0, x21
00000000003a23c4	bl	__ZN11fgen_TArrayIP10algFPPointE8__createEm
00000000003a23c8	ldr	x8, [x21]
00000000003a23cc	str	x22, [x8, x20, lsl #3]
00000000003a23d0	ldr	x8, [x21, #0x20]
00000000003a23d4	cmp	x8, x20
00000000003a23d8	b.hi	0x3a23e4
00000000003a23dc	add	x8, x20, #0x1
00000000003a23e0	str	x8, [x21, #0x20]
00000000003a23e4	str	x20, [x22, #0x28]
00000000003a23e8	add	w8, w20, #0x1
00000000003a23ec	str	w8, [x19, #0x38]
00000000003a23f0	ldp	x29, x30, [sp, #0x40]
00000000003a23f4	ldp	x20, x19, [sp, #0x30]
00000000003a23f8	ldp	x22, x21, [sp, #0x20]
00000000003a23fc	ldp	x24, x23, [sp, #0x10]
00000000003a2400	ldp	x26, x25, [sp], #0x50
00000000003a2404	ret
```

### `algFastProj::UnfixPoint(algPoint*)`

- **符号原名**：`__ZN11algFastProj10UnfixPointEP8algPoint`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：83 行

```asm
00000000003a2408	stp	x26, x25, [sp, #-0x50]!
00000000003a240c	stp	x24, x23, [sp, #0x10]
00000000003a2410	stp	x22, x21, [sp, #0x20]
00000000003a2414	stp	x20, x19, [sp, #0x30]
00000000003a2418	stp	x29, x30, [sp, #0x40]
00000000003a241c	add	x29, sp, #0x40
00000000003a2420	mov	x19, x0
00000000003a2424	mov	x8, x0
00000000003a2428	ldr	x10, [x8, #0x60]!
00000000003a242c	cbz	x10, 0x3a2464
00000000003a2430	mov	x9, x8
00000000003a2434	ldr	x11, [x10, #0x20]
00000000003a2438	add	x12, x10, #0x8
00000000003a243c	cmp	x11, x1
00000000003a2440	csel	x11, x12, x10, lo
00000000003a2444	csel	x9, x9, x10, lo
00000000003a2448	ldr	x10, [x11]
00000000003a244c	cbnz	x10, 0x3a2434
00000000003a2450	cmp	x9, x8
00000000003a2454	b.eq	0x3a2464
00000000003a2458	ldr	x10, [x9, #0x20]
00000000003a245c	cmp	x10, x1
00000000003a2460	b.ls	0x3a2468
00000000003a2464	mov	x9, x8
00000000003a2468	ldr	x22, [x9, #0x28]
00000000003a246c	ldr	x24, [x22, #0x28]
00000000003a2470	ldr	w23, [x19, #0x38]
00000000003a2474	cmp	x24, x23
00000000003a2478	b.ne	0x3a2484
00000000003a247c	sub	w20, w23, #0x1
00000000003a2480	b	0x3a2538
00000000003a2484	b.ge	0x3a253c
00000000003a2488	ldr	x0, [x19, #0x20]
00000000003a248c	sub	x20, x23, #0x1
00000000003a2490	mov	x1, x20
00000000003a2494	bl	__ZN11fgen_TArrayIP10algFPPointE2fiEm
00000000003a2498	ldr	x26, [x0]
00000000003a249c	ldr	x21, [x19, #0x20]
00000000003a24a0	ldp	x8, x9, [x21]
00000000003a24a4	sub	x9, x9, x8
00000000003a24a8	cmp	x24, x9, asr #3
00000000003a24ac	adrp	x25, 1473 ; 0x963000
00000000003a24b0	b.lo	0x3a24d4
00000000003a24b4	add	x8, x24, #0x1
00000000003a24b8	ucvtf	d0, x8
00000000003a24bc	ldr	d1, [x25, #0x750]
00000000003a24c0	fmul	d0, d0, d1
00000000003a24c4	fcvtzu	x1, d0
00000000003a24c8	mov	x0, x21
00000000003a24cc	bl	__ZN11fgen_TArrayIP10algFPPointE8__createEm
00000000003a24d0	ldr	x8, [x21]
00000000003a24d4	str	x26, [x8, x24, lsl #3]
00000000003a24d8	ldr	x8, [x21, #0x20]
00000000003a24dc	cmp	x8, x24
00000000003a24e0	b.hi	0x3a24ec
00000000003a24e4	add	x8, x24, #0x1
00000000003a24e8	str	x8, [x21, #0x20]
00000000003a24ec	str	x24, [x26, #0x28]
00000000003a24f0	ldr	x21, [x19, #0x20]
00000000003a24f4	ldp	x8, x9, [x21]
00000000003a24f8	sub	x9, x9, x8
00000000003a24fc	cmp	x20, x9, asr #3
00000000003a2500	b.lo	0x3a2520
00000000003a2504	ucvtf	d0, w23
00000000003a2508	ldr	d1, [x25, #0x750]
00000000003a250c	fmul	d0, d0, d1
00000000003a2510	fcvtzu	x1, d0
00000000003a2514	mov	x0, x21
00000000003a2518	bl	__ZN11fgen_TArrayIP10algFPPointE8__createEm
00000000003a251c	ldr	x8, [x21]
00000000003a2520	str	x22, [x8, x20, lsl #3]
00000000003a2524	ldr	x8, [x21, #0x20]
00000000003a2528	cmp	x8, x20
00000000003a252c	b.hi	0x3a2534
00000000003a2530	str	x23, [x21, #0x20]
00000000003a2534	str	x20, [x22, #0x28]
00000000003a2538	str	w20, [x19, #0x38]
00000000003a253c	ldp	x29, x30, [sp, #0x40]
00000000003a2540	ldp	x20, x19, [sp, #0x30]
00000000003a2544	ldp	x22, x21, [sp, #0x20]
00000000003a2548	ldp	x24, x23, [sp, #0x10]
00000000003a254c	ldp	x26, x25, [sp], #0x50
00000000003a2550	ret
```

### `algFastProj::GetMinMaxProjectedCoordinates(unsigned int, double&, double&)`

- **符号原名**：`__ZN11algFastProj29GetMinMaxProjectedCoordinatesEjRdS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：80 行

```asm
00000000003a1f58	sub	sp, sp, #0x50
00000000003a1f5c	stp	x22, x21, [sp, #0x20]
00000000003a1f60	stp	x20, x19, [sp, #0x30]
00000000003a1f64	stp	x29, x30, [sp, #0x40]
00000000003a1f68	add	x29, sp, #0x40
00000000003a1f6c	mov	x19, x3
00000000003a1f70	mov	x20, x2
00000000003a1f74	mov	x22, x1
00000000003a1f78	mov	x21, x0
00000000003a1f7c	ldrb	w8, [x0, #0x8]
00000000003a1f80	cbz	w8, 0x3a1f8c
00000000003a1f84	mov	x0, x21
00000000003a1f88	bl	__ZN11algFastProj18ComputeBoundingBoxEv
00000000003a1f8c	mov	w8, w22
00000000003a1f90	ldr	x9, [x21, #0x30]
00000000003a1f94	ldp	x9, x10, [x9]
00000000003a1f98	sub	x10, x10, x9
00000000003a1f9c	cmp	x8, x10, asr #3
00000000003a1fa0	b.hs	0x3a1fdc
00000000003a1fa4	ldr	d0, [x9, x8, lsl #3]
00000000003a1fa8	str	d0, [x20]
00000000003a1fac	ldr	x9, [x21, #0x28]
00000000003a1fb0	ldp	x9, x10, [x9]
00000000003a1fb4	sub	x10, x10, x9
00000000003a1fb8	cmp	x8, x10, asr #3
00000000003a1fbc	b.hs	0x3a2020
00000000003a1fc0	ldr	d0, [x9, x8, lsl #3]
00000000003a1fc4	str	d0, [x19]
00000000003a1fc8	ldp	x29, x30, [sp, #0x40]
00000000003a1fcc	ldp	x20, x19, [sp, #0x30]
00000000003a1fd0	ldp	x22, x21, [sp, #0x20]
00000000003a1fd4	add	sp, sp, #0x50
00000000003a1fd8	ret
00000000003a1fdc	adrp	x1, 1414 ; 0x927000
00000000003a1fe0	add	x1, x1, #0xce7 ; literal pool for: "ERROR: Array overflow!"
00000000003a1fe4	add	x0, sp, #0x8
00000000003a1fe8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003a1fec	mov	w0, #0x18
00000000003a1ff0	bl	0x889298 ; symbol stub for: __Znwm
00000000003a1ff4	mov	x20, x0
00000000003a1ff8	add	x1, sp, #0x8
00000000003a1ffc	bl	__ZN8fgen_ErrC2ERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003a2000	mov	w0, #0x8
00000000003a2004	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000003a2008	str	x20, [x0]
00000000003a200c	adrp	x1, 1573 ; 0x9c7000
00000000003a2010	add	x1, x1, #0x980
00000000003a2014	mov	x2, #0x0
00000000003a2018	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000003a201c	b	0x3a2060
00000000003a2020	adrp	x1, 1413 ; 0x927000
00000000003a2024	add	x1, x1, #0xce7 ; literal pool for: "ERROR: Array overflow!"
00000000003a2028	add	x0, sp, #0x8
00000000003a202c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003a2030	mov	w0, #0x18
00000000003a2034	bl	0x889298 ; symbol stub for: __Znwm
00000000003a2038	mov	x20, x0
00000000003a203c	add	x1, sp, #0x8
00000000003a2040	bl	__ZN8fgen_ErrC2ERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003a2044	mov	w0, #0x8
00000000003a2048	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000003a204c	str	x20, [x0]
00000000003a2050	adrp	x1, 1573 ; 0x9c7000
00000000003a2054	add	x1, x1, #0x980
00000000003a2058	mov	x2, #0x0
00000000003a205c	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000003a2060	brk	#0x1
00000000003a2064	b	0x3a2068
00000000003a2068	mov	x19, x0
00000000003a206c	mov	x0, x20
00000000003a2070	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a2074	b	0x3a2080
00000000003a2078	b	0x3a207c
00000000003a207c	mov	x19, x0
00000000003a2080	ldrsb	w8, [sp, #0x1f]
00000000003a2084	tbz	w8, #0x1f, 0x3a2090
00000000003a2088	ldr	x0, [sp, #0x8]
00000000003a208c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a2090	mov	x0, x19
00000000003a2094	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `algFastProj::Continue(unsigned int, double)`

- **符号原名**：`__ZN11algFastProj8ContinueEjd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：67 行

```asm
00000000003a2744	stp	d9, d8, [sp, #-0x60]!
00000000003a2748	stp	x26, x25, [sp, #0x10]
00000000003a274c	stp	x24, x23, [sp, #0x20]
00000000003a2750	stp	x22, x21, [sp, #0x30]
00000000003a2754	stp	x20, x19, [sp, #0x40]
00000000003a2758	stp	x29, x30, [sp, #0x50]
00000000003a275c	add	x29, sp, #0x50
00000000003a2760	ldr	x8, [x0, #0x20]
00000000003a2764	ldr	x8, [x8, #0x20]
00000000003a2768	ldr	w9, [x0, #0x38]
00000000003a276c	cmp	x8, x9
00000000003a2770	b.le	0x3a27d4
00000000003a2774	mov	x19, x0
00000000003a2778	ldr	x20, [x0, #0x50]
00000000003a277c	ldr	w21, [x0, #0x3c]
00000000003a2780	ldr	w8, [x20, #0x24]
00000000003a2784	cmp	w21, w8
00000000003a2788	b.hs	0x3a27d4
00000000003a278c	fmov	d8, d0
00000000003a2790	add	w9, w21, w1
00000000003a2794	cmp	w9, w8
00000000003a2798	csel	w22, w9, w8, lo
00000000003a279c	mov	w8, #0x1
00000000003a27a0	strb	w8, [x19, #0x8]
00000000003a27a4	strb	w8, [x19, #0x48]
00000000003a27a8	mov	x0, x19
00000000003a27ac	bl	__ZN11algFastProj18UpdateLastProjCrdsEv
00000000003a27b0	ldr	x8, [x19, #0x50]
00000000003a27b4	ldr	w8, [x8]
00000000003a27b8	sub	w8, w8, #0x1
00000000003a27bc	cmp	w8, #0x2
00000000003a27c0	b.hi	0x3a27dc
00000000003a27c4	adrp	x9, 1573 ; 0x9c7000
00000000003a27c8	add	x9, x9, #0x9d0
00000000003a27cc	ldr	x23, [x9, w8, sxtw #3]
00000000003a27d0	b	0x3a27e4
00000000003a27d4	mov	w0, #0x0
00000000003a27d8	b	0x3a2834
00000000003a27dc	adrp	x23, -2 ; 0x3a0000
00000000003a27e0	add	x23, x23, #0xf38
00000000003a27e4	cmp	w21, w22
00000000003a27e8	b.hs	0x3a2814
00000000003a27ec	ldr	w24, [x20, #0x20]
00000000003a27f0	cbz	w24, 0x3a2808
00000000003a27f4	mov	x25, x24
00000000003a27f8	mov	x0, x19
00000000003a27fc	blr	x23
00000000003a2800	subs	w25, w25, #0x1
00000000003a2804	b.ne	0x3a27f8
00000000003a2808	add	w21, w21, #0x1
00000000003a280c	cmp	w21, w22
00000000003a2810	b.ne	0x3a27f0
00000000003a2814	str	w22, [x19, #0x3c]
00000000003a2818	ldp	d0, d1, [x20, #0x10]
00000000003a281c	fsub	d0, d0, d1
00000000003a2820	str	d0, [x20, #0x10]
00000000003a2824	mov	x0, x19
00000000003a2828	fmov	d0, d8
00000000003a282c	bl	__ZN11algFastProj22HasProjectionConvergedEd
00000000003a2830	eor	w0, w0, #0x1
00000000003a2834	ldp	x29, x30, [sp, #0x50]
00000000003a2838	ldp	x20, x19, [sp, #0x40]
00000000003a283c	ldp	x22, x21, [sp, #0x30]
00000000003a2840	ldp	x24, x23, [sp, #0x20]
00000000003a2844	ldp	x26, x25, [sp, #0x10]
00000000003a2848	ldp	d9, d8, [sp], #0x60
00000000003a284c	ret
```

### `algFastProj::InitMinMaxProjCrd()`

- **符号原名**：`__ZN11algFastProj17InitMinMaxProjCrdEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：66 行

```asm
00000000003a1bd4	stp	d9, d8, [sp, #-0x50]!
00000000003a1bd8	stp	x24, x23, [sp, #0x10]
00000000003a1bdc	stp	x22, x21, [sp, #0x20]
00000000003a1be0	stp	x20, x19, [sp, #0x30]
00000000003a1be4	stp	x29, x30, [sp, #0x40]
00000000003a1be8	add	x29, sp, #0x40
00000000003a1bec	ldr	x8, [x0, #0x50]
00000000003a1bf0	ldr	w21, [x8]
00000000003a1bf4	cbz	w21, 0x3a1cc4
00000000003a1bf8	mov	x19, x0
00000000003a1bfc	mov	x24, #0x0
00000000003a1c00	mov	x22, #0x759c
00000000003a1c04	movk	x22, #0x8800, lsl #16
00000000003a1c08	movk	x22, #0xe43c, lsl #32
00000000003a1c0c	movk	x22, #0x7e37, lsl #48
00000000003a1c10	mov	x23, #0x759c
00000000003a1c14	movk	x23, #0x8800, lsl #16
00000000003a1c18	movk	x23, #0xe43c, lsl #32
00000000003a1c1c	movk	x23, #0xfe37, lsl #48
00000000003a1c20	adrp	x8, 1474 ; 0x963000
00000000003a1c24	ldr	d8, [x8, #0x750]
00000000003a1c28	ldr	x20, [x19, #0x30]
00000000003a1c2c	ldp	x8, x9, [x20]
00000000003a1c30	sub	x9, x9, x8
00000000003a1c34	cmp	x24, x9, asr #3
00000000003a1c38	b.lo	0x3a1c58
00000000003a1c3c	add	x8, x24, #0x1
00000000003a1c40	ucvtf	d0, x8
00000000003a1c44	fmul	d0, d0, d8
00000000003a1c48	fcvtzu	x1, d0
00000000003a1c4c	mov	x0, x20
00000000003a1c50	bl	__ZN11fgen_TArrayIdE8__createEm
00000000003a1c54	ldr	x8, [x20]
00000000003a1c58	str	x22, [x8, x24, lsl #3]
00000000003a1c5c	ldr	x8, [x20, #0x20]
00000000003a1c60	cmp	x8, x24
00000000003a1c64	b.hi	0x3a1c70
00000000003a1c68	add	x8, x24, #0x1
00000000003a1c6c	str	x8, [x20, #0x20]
00000000003a1c70	ldr	x20, [x19, #0x28]
00000000003a1c74	ldp	x8, x9, [x20]
00000000003a1c78	sub	x9, x9, x8
00000000003a1c7c	cmp	x24, x9, asr #3
00000000003a1c80	b.lo	0x3a1ca0
00000000003a1c84	add	x8, x24, #0x1
00000000003a1c88	ucvtf	d0, x8
00000000003a1c8c	fmul	d0, d0, d8
00000000003a1c90	fcvtzu	x1, d0
00000000003a1c94	mov	x0, x20
00000000003a1c98	bl	__ZN11fgen_TArrayIdE8__createEm
00000000003a1c9c	ldr	x8, [x20]
00000000003a1ca0	str	x23, [x8, x24, lsl #3]
00000000003a1ca4	ldr	x9, [x20, #0x20]
00000000003a1ca8	add	x8, x24, #0x1
00000000003a1cac	cmp	x9, x24
00000000003a1cb0	b.hi	0x3a1cb8
00000000003a1cb4	str	x8, [x20, #0x20]
00000000003a1cb8	mov	x24, x8
00000000003a1cbc	cmp	x21, x8
00000000003a1cc0	b.ne	0x3a1c28
00000000003a1cc4	ldp	x29, x30, [sp, #0x40]
00000000003a1cc8	ldp	x20, x19, [sp, #0x30]
00000000003a1ccc	ldp	x22, x21, [sp, #0x20]
00000000003a1cd0	ldp	x24, x23, [sp, #0x10]
00000000003a1cd4	ldp	d9, d8, [sp], #0x50
00000000003a1cd8	ret
```

### `algFastProj::RegisterPoint(algPoint*, bool)`

- **符号原名**：`__ZN11algFastProj13RegisterPointEP8algPointb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：64 行

```asm
00000000003a2198	sub	sp, sp, #0x40
00000000003a219c	stp	x22, x21, [sp, #0x10]
00000000003a21a0	stp	x20, x19, [sp, #0x20]
00000000003a21a4	stp	x29, x30, [sp, #0x30]
00000000003a21a8	add	x29, sp, #0x30
00000000003a21ac	mov	x21, x1
00000000003a21b0	mov	x20, x0
00000000003a21b4	mov	w0, #0x38
00000000003a21b8	bl	0x889298 ; symbol stub for: __Znwm
00000000003a21bc	mov	x19, x0
00000000003a21c0	ldr	x8, [x20, #0x50]
00000000003a21c4	ldr	w8, [x8]
00000000003a21c8	adrp	x9, 1573 ; 0x9c7000
00000000003a21cc	add	x9, x9, #0x9a0
00000000003a21d0	add	x9, x9, #0x10
00000000003a21d4	str	x9, [x0]
00000000003a21d8	lsl	x22, x8, #3
00000000003a21dc	mov	x0, x22
00000000003a21e0	bl	0x88928c ; symbol stub for: __Znam
00000000003a21e4	str	x0, [x19, #0x8]
00000000003a21e8	str	wzr, [x19, #0x10]
00000000003a21ec	mov	x0, x22
00000000003a21f0	bl	0x88928c ; symbol stub for: __Znam
00000000003a21f4	stp	x0, xzr, [x19, #0x18]
00000000003a21f8	stp	xzr, x21, [x19, #0x28]
00000000003a21fc	add	x0, x20, #0x58
00000000003a2200	stp	x21, x19, [sp]
00000000003a2204	mov	x1, sp
00000000003a2208	mov	x2, sp
00000000003a220c	bl	__ZNSt3__16__treeINS_12__value_typeIP8algPointP10algFPPointEENS_19__map_value_compareIS3_S6_NS_4lessIS3_EELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS3_JNS_4pairIS3_S5_EEEEENSF_INS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000003a2210	ldr	x20, [x20, #0x20]
00000000003a2214	ldr	x21, [x20, #0x20]
00000000003a2218	ldp	x8, x9, [x20]
00000000003a221c	sub	x9, x9, x8
00000000003a2220	cmp	x21, x9, asr #3
00000000003a2224	b.hs	0x3a2230
00000000003a2228	str	x19, [x8, x21, lsl #3]
00000000003a222c	b	0x3a2264
00000000003a2230	add	x8, x21, #0x1
00000000003a2234	ucvtf	d0, x8
00000000003a2238	adrp	x8, 1473 ; 0x963000
00000000003a223c	ldr	d1, [x8, #0x750]
00000000003a2240	fmul	d0, d0, d1
00000000003a2244	fcvtzu	x1, d0
00000000003a2248	mov	x0, x20
00000000003a224c	bl	__ZN11fgen_TArrayIP10algFPPointE8__createEm
00000000003a2250	ldr	x8, [x20]
00000000003a2254	ldr	x9, [x20, #0x20]
00000000003a2258	str	x19, [x8, x21, lsl #3]
00000000003a225c	cmp	x9, x21
00000000003a2260	b.hi	0x3a226c
00000000003a2264	add	x8, x21, #0x1
00000000003a2268	str	x8, [x20, #0x20]
00000000003a226c	str	x21, [x19, #0x28]
00000000003a2270	ldp	x29, x30, [sp, #0x30]
00000000003a2274	ldp	x20, x19, [sp, #0x20]
00000000003a2278	ldp	x22, x21, [sp, #0x10]
00000000003a227c	add	sp, sp, #0x40
00000000003a2280	ret
00000000003a2284	mov	x20, x0
00000000003a2288	mov	x0, x19
00000000003a228c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a2290	mov	x0, x20
00000000003a2294	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `algFastProj::Reset(bool)`

- **符号原名**：`__ZN11algFastProj5ResetEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：56 行

```asm
00000000003a20b8	stp	x20, x19, [sp, #-0x20]!
00000000003a20bc	stp	x29, x30, [sp, #0x10]
00000000003a20c0	add	x29, sp, #0x10
00000000003a20c4	mov	x19, x0
00000000003a20c8	ldr	x8, [x0, #0x20]
00000000003a20cc	ldr	x8, [x8, #0x20]
00000000003a20d0	sub	x20, x8, #0x1
00000000003a20d4	tbz	w1, #0x0, 0x3a2128
00000000003a20d8	tbnz	x20, #0x3f, 0x3a2168
00000000003a20dc	ldr	x0, [x19, #0x20]
00000000003a20e0	mov	x1, x20
00000000003a20e4	bl	__ZN11fgen_TArrayIP10algFPPointE2fiEm
00000000003a20e8	ldr	x0, [x0]
00000000003a20ec	cbz	x0, 0x3a211c
00000000003a20f0	ldr	x8, [x19, #0x20]
00000000003a20f4	ldr	x9, [x8]
00000000003a20f8	str	xzr, [x9, x20, lsl #3]
00000000003a20fc	ldr	x9, [x8, #0x20]
00000000003a2100	cmp	x9, x20
00000000003a2104	b.hi	0x3a2110
00000000003a2108	add	x9, x20, #0x1
00000000003a210c	str	x9, [x8, #0x20]
00000000003a2110	ldr	x8, [x0]
00000000003a2114	ldr	x8, [x8, #0x8]
00000000003a2118	blr	x8
00000000003a211c	subs	x20, x20, #0x1
00000000003a2120	b.pl	0x3a20dc
00000000003a2124	b	0x3a2168
00000000003a2128	tbnz	x20, #0x3f, 0x3a2168
00000000003a212c	ldr	x0, [x19, #0x20]
00000000003a2130	mov	x1, x20
00000000003a2134	bl	__ZN11fgen_TArrayIP10algFPPointE2fiEm
00000000003a2138	ldr	x8, [x0]
00000000003a213c	cbz	x8, 0x3a2160
00000000003a2140	ldr	x8, [x19, #0x20]
00000000003a2144	ldr	x9, [x8]
00000000003a2148	str	xzr, [x9, x20, lsl #3]
00000000003a214c	ldr	x9, [x8, #0x20]
00000000003a2150	cmp	x9, x20
00000000003a2154	b.hi	0x3a2160
00000000003a2158	add	x9, x20, #0x1
00000000003a215c	str	x9, [x8, #0x20]
00000000003a2160	subs	x20, x20, #0x1
00000000003a2164	b.pl	0x3a212c
00000000003a2168	ldr	x8, [x19, #0x20]
00000000003a216c	str	xzr, [x8, #0x20]
00000000003a2170	str	wzr, [x19, #0x3c]
00000000003a2174	mov	w8, #0x1
00000000003a2178	strb	w8, [x19, #0x8]
00000000003a217c	strb	w8, [x19, #0x48]
00000000003a2180	ldr	x8, [x19, #0x50]
00000000003a2184	ldr	d0, [x8, #0x8]
00000000003a2188	str	d0, [x8, #0x10]
00000000003a218c	ldp	x29, x30, [sp, #0x10]
00000000003a2190	ldp	x20, x19, [sp], #0x20
00000000003a2194	ret
```

### `algFastProj::InitDistanceCache()`

- **符号原名**：`__ZN11algFastProj17InitDistanceCacheEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：53 行

```asm
00000000003a1b00	stp	d9, d8, [sp, #-0x50]!
00000000003a1b04	stp	x24, x23, [sp, #0x10]
00000000003a1b08	stp	x22, x21, [sp, #0x20]
00000000003a1b0c	stp	x20, x19, [sp, #0x30]
00000000003a1b10	stp	x29, x30, [sp, #0x40]
00000000003a1b14	add	x29, sp, #0x40
00000000003a1b18	ldr	x8, [x0, #0x50]
00000000003a1b1c	ldr	w8, [x8, #0x28]
00000000003a1b20	cmp	w8, #0x2
00000000003a1b24	b.lo	0x3a1bbc
00000000003a1b28	mov	x19, x0
00000000003a1b2c	sub	w9, w8, #0x1
00000000003a1b30	cmp	w8, w9
00000000003a1b34	csel	w10, w8, w9, hi
00000000003a1b38	csel	w8, w8, w9, lo
00000000003a1b3c	sub	w9, w10, #0x1
00000000003a1b40	mul	w9, w9, w10
00000000003a1b44	add	w20, w8, w9, lsr #1
00000000003a1b48	ldr	x0, [x0, #0x10]
00000000003a1b4c	mov	x1, x20
00000000003a1b50	bl	__ZN11fgen_TArrayIdE8__createEm
00000000003a1b54	cbz	w20, 0x3a1bbc
00000000003a1b58	mov	x23, #0x0
00000000003a1b5c	mov	x22, #-0x4010000000000000
00000000003a1b60	adrp	x8, 1474 ; 0x963000
00000000003a1b64	ldr	d8, [x8, #0x750]
00000000003a1b68	ldr	x21, [x19, #0x10]
00000000003a1b6c	ldp	x8, x9, [x21]
00000000003a1b70	sub	x9, x9, x8
00000000003a1b74	cmp	x23, x9, asr #3
00000000003a1b78	b.lo	0x3a1b98
00000000003a1b7c	add	x8, x23, #0x1
00000000003a1b80	ucvtf	d0, x8
00000000003a1b84	fmul	d0, d0, d8
00000000003a1b88	fcvtzu	x1, d0
00000000003a1b8c	mov	x0, x21
00000000003a1b90	bl	__ZN11fgen_TArrayIdE8__createEm
00000000003a1b94	ldr	x8, [x21]
00000000003a1b98	str	x22, [x8, x23, lsl #3]
00000000003a1b9c	ldr	x9, [x21, #0x20]
00000000003a1ba0	add	x8, x23, #0x1
00000000003a1ba4	cmp	x9, x23
00000000003a1ba8	b.hi	0x3a1bb0
00000000003a1bac	str	x8, [x21, #0x20]
00000000003a1bb0	mov	x23, x8
00000000003a1bb4	cmp	x20, x8
00000000003a1bb8	b.ne	0x3a1b68
00000000003a1bbc	ldp	x29, x30, [sp, #0x40]
00000000003a1bc0	ldp	x20, x19, [sp, #0x30]
00000000003a1bc4	ldp	x22, x21, [sp, #0x20]
00000000003a1bc8	ldp	x24, x23, [sp, #0x10]
00000000003a1bcc	ldp	d9, d8, [sp], #0x50
00000000003a1bd0	ret
```

### `algFastProj::EstimateBoundingBox()`

- **符号原名**：`__ZN11algFastProj19EstimateBoundingBoxEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：48 行

```asm
00000000003a1a40	sub	sp, sp, #0x50
00000000003a1a44	stp	d9, d8, [sp, #0x20]
00000000003a1a48	stp	x20, x19, [sp, #0x30]
00000000003a1a4c	stp	x29, x30, [sp, #0x40]
00000000003a1a50	add	x29, sp, #0x40
00000000003a1a54	ldr	x8, [x0, #0x50]
00000000003a1a58	ldr	x9, [x0, #0x20]
00000000003a1a5c	ldr	w9, [x9, #0x20]
00000000003a1a60	sub	w10, w9, #0x1
00000000003a1a64	cmp	w9, w10
00000000003a1a68	csel	w11, w9, w10, hi
00000000003a1a6c	csel	w9, w9, w10, lo
00000000003a1a70	sub	w10, w11, #0x1
00000000003a1a74	mul	w10, w10, w11
00000000003a1a78	add	w9, w9, w10, lsr #1
00000000003a1a7c	ucvtf	d0, w9
00000000003a1a80	mov	x9, #0x4059000000000000
00000000003a1a84	fmov	d1, x9
00000000003a1a88	fdiv	d0, d0, d1
00000000003a1a8c	fmov	d1, #20.00000000
00000000003a1a90	fmul	d0, d0, d1
00000000003a1a94	fcvtzu	w9, d0
00000000003a1a98	ldr	w8, [x8, #0x20]
00000000003a1a9c	cmp	w8, w9
00000000003a1aa0	csel	w20, w8, w9, lo
00000000003a1aa4	cbz	w20, 0x3a1ae4
00000000003a1aa8	mov	x19, x0
00000000003a1aac	movi	d8, #0000000000000000
00000000003a1ab0	add	x1, sp, #0x18
00000000003a1ab4	add	x2, sp, #0x10
00000000003a1ab8	add	x3, sp, #0xf
00000000003a1abc	mov	x0, x19
00000000003a1ac0	bl	__ZN11algFastProj22SelectRandomPointPairsERP10algFPPointS2_Rb
00000000003a1ac4	ldp	x2, x1, [sp, #0x10]
00000000003a1ac8	mov	x0, x19
00000000003a1acc	bl	__ZN11algFastProj24ComputeRealPointDistanceEP10algFPPointS1_
00000000003a1ad0	fcmp	d0, d8
00000000003a1ad4	fcsel	d8, d0, d8, gt
00000000003a1ad8	subs	w20, w20, #0x1
00000000003a1adc	b.ne	0x3a1ab0
00000000003a1ae0	b	0x3a1ae8
00000000003a1ae4	movi	d8, #0000000000000000
00000000003a1ae8	fmov	d0, d8
00000000003a1aec	ldp	x29, x30, [sp, #0x40]
00000000003a1af0	ldp	x20, x19, [sp, #0x30]
00000000003a1af4	ldp	d9, d8, [sp, #0x20]
00000000003a1af8	add	sp, sp, #0x50
00000000003a1afc	ret
```

### `algFastProj::GetProjectedCoordinates(algPoint*, std::__1::vector<double, std::__1::allocator<double>>&)`

- **符号原名**：`__ZN11algFastProj23GetProjectedCoordinatesEP8algPointRNSt3__16vectorIdNS2_9allocatorIdEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
00000000003a2850	stp	x22, x21, [sp, #-0x30]!
00000000003a2854	stp	x20, x19, [sp, #0x10]
00000000003a2858	stp	x29, x30, [sp, #0x20]
00000000003a285c	add	x29, sp, #0x20
00000000003a2860	mov	x19, x2
00000000003a2864	mov	x8, x0
00000000003a2868	ldr	x10, [x8, #0x60]!
00000000003a286c	cbz	x10, 0x3a28a4
00000000003a2870	mov	x9, x8
00000000003a2874	ldr	x11, [x10, #0x20]
00000000003a2878	add	x12, x10, #0x8
00000000003a287c	cmp	x11, x1
00000000003a2880	csel	x11, x12, x10, lo
00000000003a2884	csel	x9, x9, x10, lo
00000000003a2888	ldr	x10, [x11]
00000000003a288c	cbnz	x10, 0x3a2874
00000000003a2890	cmp	x9, x8
00000000003a2894	b.eq	0x3a28a4
00000000003a2898	ldr	x10, [x9, #0x20]
00000000003a289c	cmp	x10, x1
00000000003a28a0	b.ls	0x3a28a8
00000000003a28a4	mov	x9, x8
00000000003a28a8	ldr	x8, [x0, #0x50]
00000000003a28ac	ldrsw	x20, [x8]
00000000003a28b0	ldr	x8, [x9, #0x28]
00000000003a28b4	ldr	x21, [x8, #0x18]
00000000003a28b8	mov	x0, x19
00000000003a28bc	mov	x1, x20
00000000003a28c0	bl	__ZNSt3__16vectorIdNS_9allocatorIdEEE6resizeEm
00000000003a28c4	cmp	w20, #0x1
00000000003a28c8	b.lt	0x3a28f0
00000000003a28cc	and	x9, x20, #0xffffffff
00000000003a28d0	ldr	x8, [x19]
00000000003a28d4	add	x9, x9, #0x1
00000000003a28d8	sub	w10, w9, #0x2
00000000003a28dc	ldr	d0, [x21, w10, uxtw #3]
00000000003a28e0	str	d0, [x8, w10, uxtw #3]
00000000003a28e4	sub	x9, x9, #0x1
00000000003a28e8	cmp	x9, #0x1
00000000003a28ec	b.hi	0x3a28d8
00000000003a28f0	ldp	x29, x30, [sp, #0x20]
00000000003a28f4	ldp	x20, x19, [sp, #0x10]
00000000003a28f8	ldp	x22, x21, [sp], #0x30
00000000003a28fc	ret
```

### `algFastProj::HasProjectionConverged(double)`

- **符号原名**：`__ZN11algFastProj22HasProjectionConvergedEd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
00000000003a1eb4	stp	d9, d8, [sp, #-0x40]!
00000000003a1eb8	stp	x22, x21, [sp, #0x10]
00000000003a1ebc	stp	x20, x19, [sp, #0x20]
00000000003a1ec0	stp	x29, x30, [sp, #0x30]
00000000003a1ec4	add	x29, sp, #0x30
00000000003a1ec8	ldr	x8, [x0, #0x20]
00000000003a1ecc	ldr	x21, [x8, #0x20]
00000000003a1ed0	ldr	w20, [x0, #0x38]
00000000003a1ed4	cmp	x21, x20
00000000003a1ed8	b.le	0x3a1f38
00000000003a1edc	mov	x19, x0
00000000003a1ee0	fmul	d8, d0, d0
00000000003a1ee4	ldr	x0, [x19, #0x20]
00000000003a1ee8	mov	x1, x20
00000000003a1eec	bl	__ZN11fgen_TArrayIP10algFPPointE2fiEm
00000000003a1ef0	ldr	x8, [x19, #0x50]
00000000003a1ef4	ldr	w8, [x8]
00000000003a1ef8	cbz	w8, 0x3a1f2c
00000000003a1efc	ldr	x10, [x0]
00000000003a1f00	ldr	x9, [x10, #0x18]
00000000003a1f04	ldr	x10, [x10, #0x8]
00000000003a1f08	movi	d0, #0000000000000000
00000000003a1f0c	ldr	d1, [x9], #0x8
00000000003a1f10	ldr	d2, [x10], #0x8
00000000003a1f14	fsub	d1, d1, d2
00000000003a1f18	fmadd	d0, d1, d1, d0
00000000003a1f1c	subs	x8, x8, #0x1
00000000003a1f20	b.ne	0x3a1f0c
00000000003a1f24	fcmp	d0, d8
00000000003a1f28	b.gt	0x3a1f40
00000000003a1f2c	add	w20, w20, #0x1
00000000003a1f30	cmp	x21, x20
00000000003a1f34	b.gt	0x3a1ee4
00000000003a1f38	mov	w0, #0x1
00000000003a1f3c	b	0x3a1f44
00000000003a1f40	mov	w0, #0x0
00000000003a1f44	ldp	x29, x30, [sp, #0x30]
00000000003a1f48	ldp	x20, x19, [sp, #0x20]
00000000003a1f4c	ldp	x22, x21, [sp, #0x10]
00000000003a1f50	ldp	d9, d8, [sp], #0x40
00000000003a1f54	ret
```

### `algFastProj::UpdateLastProjCrds()`

- **符号原名**：`__ZN11algFastProj18UpdateLastProjCrdsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
00000000003a0cd0	stp	x22, x21, [sp, #-0x30]!
00000000003a0cd4	stp	x20, x19, [sp, #0x10]
00000000003a0cd8	stp	x29, x30, [sp, #0x20]
00000000003a0cdc	add	x29, sp, #0x20
00000000003a0ce0	ldr	x8, [x0, #0x20]
00000000003a0ce4	ldr	x21, [x8, #0x20]
00000000003a0ce8	ldr	w20, [x0, #0x38]
00000000003a0cec	cmp	x21, x20
00000000003a0cf0	b.le	0x3a0d38
00000000003a0cf4	mov	x19, x0
00000000003a0cf8	ldr	x0, [x19, #0x20]
00000000003a0cfc	mov	x1, x20
00000000003a0d00	bl	__ZN11fgen_TArrayIP10algFPPointE2fiEm
00000000003a0d04	ldr	x8, [x19, #0x50]
00000000003a0d08	ldr	w8, [x8]
00000000003a0d0c	cbz	w8, 0x3a0d2c
00000000003a0d10	ldr	x10, [x0]
00000000003a0d14	ldr	x9, [x10, #0x8]
00000000003a0d18	ldr	x10, [x10, #0x18]
00000000003a0d1c	ldr	d0, [x10], #0x8
00000000003a0d20	str	d0, [x9], #0x8
00000000003a0d24	subs	w8, w8, #0x1
00000000003a0d28	b.ne	0x3a0d1c
00000000003a0d2c	add	x20, x20, #0x1
00000000003a0d30	cmp	x20, x21
00000000003a0d34	b.ne	0x3a0cf8
00000000003a0d38	ldp	x29, x30, [sp, #0x20]
00000000003a0d3c	ldp	x20, x19, [sp, #0x10]
00000000003a0d40	ldp	x22, x21, [sp], #0x30
00000000003a0d44	ret
```

### `algFastProj::GetProjectionError(algPoint*)`

- **符号原名**：`__ZN11algFastProj18GetProjectionErrorEP8algPoint`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
00000000003a1e68	ldr	x9, [x0, #0x60]!
00000000003a1e6c	cbz	x9, 0x3a1ea4
00000000003a1e70	mov	x8, x0
00000000003a1e74	ldr	x10, [x9, #0x20]
00000000003a1e78	add	x11, x9, #0x8
00000000003a1e7c	cmp	x10, x1
00000000003a1e80	csel	x10, x11, x9, lo
00000000003a1e84	csel	x8, x8, x9, lo
00000000003a1e88	ldr	x9, [x10]
00000000003a1e8c	cbnz	x9, 0x3a1e74
00000000003a1e90	cmp	x8, x0
00000000003a1e94	b.eq	0x3a1ea4
00000000003a1e98	ldr	x9, [x8, #0x20]
00000000003a1e9c	cmp	x9, x1
00000000003a1ea0	b.ls	0x3a1ea8
00000000003a1ea4	mov	x8, x0
00000000003a1ea8	ldr	x8, [x8, #0x28]
00000000003a1eac	ldr	d0, [x8, #0x20]
00000000003a1eb0	ret
```

### `algFastProj::ComputeLastToCurrentSquaredDistance(algFPPoint*)`

- **符号原名**：`__ZN11algFastProj35ComputeLastToCurrentSquaredDistanceEP10algFPPoint`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
00000000003a0d48	ldr	x8, [x0, #0x50]
00000000003a0d4c	ldr	w8, [x8]
00000000003a0d50	cbz	w8, 0x3a0d7c
00000000003a0d54	ldr	x9, [x1, #0x18]
00000000003a0d58	ldr	x10, [x1, #0x8]
00000000003a0d5c	movi	d0, #0000000000000000
00000000003a0d60	ldr	d1, [x9], #0x8
00000000003a0d64	ldr	d2, [x10], #0x8
00000000003a0d68	fsub	d1, d1, d2
00000000003a0d6c	fmadd	d0, d1, d1, d0
00000000003a0d70	subs	x8, x8, #0x1
00000000003a0d74	b.ne	0x3a0d60
00000000003a0d78	ret
00000000003a0d7c	movi	d0, #0000000000000000
00000000003a0d80	ret
```

### `algFastProj::GetPairwiseProjCoordUpdateFunc()`

- **符号原名**：`__ZN11algFastProj30GetPairwiseProjCoordUpdateFuncEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
00000000003a1a10	ldr	x8, [x0, #0x50]
00000000003a1a14	ldr	w8, [x8]
00000000003a1a18	sub	w8, w8, #0x1
00000000003a1a1c	cmp	w8, #0x2
00000000003a1a20	b.hi	0x3a1a34
00000000003a1a24	adrp	x9, 1574 ; 0x9c7000
00000000003a1a28	add	x9, x9, #0x9d0
00000000003a1a2c	ldr	x0, [x9, w8, sxtw #3]
00000000003a1a30	ret
00000000003a1a34	adrp	x0, -1 ; 0x3a0000
00000000003a1a38	add	x0, x0, #0xf38
00000000003a1a3c	ret
```

### `algFastProj::UpdateLastProjCrds(algFPPoint*)`

- **符号原名**：`__ZN11algFastProj18UpdateLastProjCrdsEP10algFPPoint`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
00000000003a0ca8	ldr	x8, [x0, #0x50]
00000000003a0cac	ldr	w8, [x8]
00000000003a0cb0	cbz	w8, 0x3a0ccc
00000000003a0cb4	ldr	x9, [x1, #0x8]
00000000003a0cb8	ldr	x10, [x1, #0x18]
00000000003a0cbc	ldr	d0, [x10], #0x8
00000000003a0cc0	str	d0, [x9], #0x8
00000000003a0cc4	subs	w8, w8, #0x1
00000000003a0cc8	b.ne	0x3a0cbc
00000000003a0ccc	ret
```

### `algFastProj::ResetProjection()`

- **符号原名**：`__ZN11algFastProj15ResetProjectionEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
00000000003a2098	str	wzr, [x0, #0x3c]
00000000003a209c	mov	w8, #0x1
00000000003a20a0	strb	w8, [x0, #0x8]
00000000003a20a4	strb	w8, [x0, #0x48]
00000000003a20a8	ldr	x8, [x0, #0x50]
00000000003a20ac	ldr	d0, [x8, #0x8]
00000000003a20b0	str	d0, [x8, #0x10]
00000000003a20b4	ret
```

