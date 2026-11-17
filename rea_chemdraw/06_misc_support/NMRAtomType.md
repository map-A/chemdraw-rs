# 类反汇编规范：`NMRAtomType`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `NMRAtomType::NMRAtomType()` | 12 | Medium |
| `NMRAtomType::NMRAtomType()` | 12 | Medium |
| `NMRAtomType::PrintNeighborArray(int)` | 86 | Complex |
| `NMRAtomType::ToString()` | 418 | Complex |
| `NMRAtomType::~NMRAtomType()` | 16 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `NMRAtomType::ToString()`

- **符号原名**：`__ZN11NMRAtomType8ToStringEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：418 行

```asm
00000000000c1e50	sub	sp, sp, #0x80
00000000000c1e54	stp	x24, x23, [sp, #0x40]
00000000000c1e58	stp	x22, x21, [sp, #0x50]
00000000000c1e5c	stp	x20, x19, [sp, #0x60]
00000000000c1e60	stp	x29, x30, [sp, #0x70]
00000000000c1e64	add	x29, sp, #0x70
00000000000c1e68	mov	x20, x0
00000000000c1e6c	mov	x19, x8
00000000000c1e70	ldr	w0, [x0]
00000000000c1e74	add	x8, sp, #0x20
00000000000c1e78	mov	x1, #0x0
00000000000c1e7c	bl	0x5743d8 ; symbol stub for: __ZN2cs8NumToStrEiPKc
00000000000c1e80	adrp	x2, 1366 ; 0x617000
00000000000c1e84	add	x2, x2, #0x7f7 ; literal pool for: "sym="
00000000000c1e88	add	x0, sp, #0x20
00000000000c1e8c	mov	x1, #0x0
00000000000c1e90	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000000c1e94	ldr	q0, [x0]
00000000000c1e98	ldr	x8, [x0, #0x10]
00000000000c1e9c	str	x8, [x19, #0x10]
00000000000c1ea0	str	q0, [x19]
00000000000c1ea4	stp	xzr, xzr, [x0, #0x8]
00000000000c1ea8	str	xzr, [x0]
00000000000c1eac	ldrsb	w8, [sp, #0x37]
00000000000c1eb0	tbz	w8, #0x1f, 0xc1ebc
00000000000c1eb4	ldr	x0, [sp, #0x20]
00000000000c1eb8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c1ebc	ldr	w0, [x20, #0x6c]
00000000000c1ec0	add	x8, sp, #0x8
00000000000c1ec4	mov	x1, #0x0
00000000000c1ec8	bl	0x5743d8 ; symbol stub for: __ZN2cs8NumToStrEiPKc
00000000000c1ecc	adrp	x2, 1366 ; 0x617000
00000000000c1ed0	add	x2, x2, #0x7fc ; literal pool for: " clas="
00000000000c1ed4	add	x0, sp, #0x8
00000000000c1ed8	mov	x1, #0x0
00000000000c1edc	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000000c1ee0	ldr	q0, [x0]
00000000000c1ee4	ldr	x8, [x0, #0x10]
00000000000c1ee8	str	x8, [sp, #0x30]
00000000000c1eec	str	q0, [sp, #0x20]
00000000000c1ef0	stp	xzr, xzr, [x0, #0x8]
00000000000c1ef4	str	xzr, [x0]
00000000000c1ef8	ldrb	w8, [sp, #0x37]
00000000000c1efc	sxtb	w9, w8
00000000000c1f00	ldp	x10, x11, [sp, #0x20]
00000000000c1f04	cmp	w9, #0x0
00000000000c1f08	add	x9, sp, #0x20
00000000000c1f0c	csel	x1, x10, x9, lt
00000000000c1f10	csel	x2, x11, x8, lt
00000000000c1f14	mov	x0, x19
00000000000c1f18	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000000c1f1c	ldrsb	w8, [sp, #0x37]
00000000000c1f20	tbz	w8, #0x1f, 0xc1f2c
00000000000c1f24	ldr	x0, [sp, #0x20]
00000000000c1f28	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c1f2c	ldrsb	w8, [sp, #0x1f]
00000000000c1f30	tbz	w8, #0x1f, 0xc1f3c
00000000000c1f34	ldr	x0, [sp, #0x8]
00000000000c1f38	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c1f3c	ldr	w0, [x20, #0x70]
00000000000c1f40	add	x8, sp, #0x8
00000000000c1f44	mov	x1, #0x0
00000000000c1f48	bl	0x5743d8 ; symbol stub for: __ZN2cs8NumToStrEiPKc
00000000000c1f4c	adrp	x2, 1366 ; 0x617000
00000000000c1f50	add	x2, x2, #0x803 ; literal pool for: " sym="
00000000000c1f54	add	x0, sp, #0x8
00000000000c1f58	mov	x1, #0x0
00000000000c1f5c	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000000c1f60	ldr	q0, [x0]
00000000000c1f64	ldr	x8, [x0, #0x10]
00000000000c1f68	str	x8, [sp, #0x30]
00000000000c1f6c	str	q0, [sp, #0x20]
00000000000c1f70	stp	xzr, xzr, [x0, #0x8]
00000000000c1f74	str	xzr, [x0]
00000000000c1f78	ldrb	w8, [sp, #0x37]
00000000000c1f7c	sxtb	w9, w8
00000000000c1f80	ldp	x10, x11, [sp, #0x20]
00000000000c1f84	cmp	w9, #0x0
00000000000c1f88	add	x9, sp, #0x20
00000000000c1f8c	csel	x1, x10, x9, lt
00000000000c1f90	csel	x2, x11, x8, lt
00000000000c1f94	mov	x0, x19
00000000000c1f98	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000000c1f9c	ldrsb	w8, [sp, #0x37]
00000000000c1fa0	tbz	w8, #0x1f, 0xc1fac
00000000000c1fa4	ldr	x0, [sp, #0x20]
00000000000c1fa8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c1fac	ldrsb	w8, [sp, #0x1f]
00000000000c1fb0	tbz	w8, #0x1f, 0xc1fbc
00000000000c1fb4	ldr	x0, [sp, #0x8]
00000000000c1fb8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c1fbc	ldr	w0, [x20, #0x80]
00000000000c1fc0	add	x8, sp, #0x8
00000000000c1fc4	mov	x1, #0x0
00000000000c1fc8	bl	0x5743d8 ; symbol stub for: __ZN2cs8NumToStrEiPKc
00000000000c1fcc	adrp	x2, 1366 ; 0x617000
00000000000c1fd0	add	x2, x2, #0x809 ; literal pool for: " sub="
00000000000c1fd4	add	x0, sp, #0x8
00000000000c1fd8	mov	x1, #0x0
00000000000c1fdc	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000000c1fe0	ldr	q0, [x0]
00000000000c1fe4	ldr	x8, [x0, #0x10]
00000000000c1fe8	str	x8, [sp, #0x30]
00000000000c1fec	str	q0, [sp, #0x20]
00000000000c1ff0	stp	xzr, xzr, [x0, #0x8]
00000000000c1ff4	str	xzr, [x0]
00000000000c1ff8	ldrb	w8, [sp, #0x37]
00000000000c1ffc	sxtb	w9, w8
00000000000c2000	ldp	x10, x11, [sp, #0x20]
00000000000c2004	cmp	w9, #0x0
00000000000c2008	add	x9, sp, #0x20
00000000000c200c	csel	x1, x10, x9, lt
00000000000c2010	csel	x2, x11, x8, lt
00000000000c2014	mov	x0, x19
00000000000c2018	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000000c201c	ldrsb	w8, [sp, #0x37]
00000000000c2020	tbz	w8, #0x1f, 0xc202c
00000000000c2024	ldr	x0, [sp, #0x20]
00000000000c2028	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c202c	ldrsb	w8, [sp, #0x1f]
00000000000c2030	tbz	w8, #0x1f, 0xc203c
00000000000c2034	ldr	x0, [sp, #0x8]
00000000000c2038	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c203c	ldr	w0, [x20, #0x30]
00000000000c2040	add	x8, sp, #0x8
00000000000c2044	mov	x1, #0x0
00000000000c2048	bl	0x5743d8 ; symbol stub for: __ZN2cs8NumToStrEiPKc
00000000000c204c	adrp	x2, 1365 ; 0x617000
00000000000c2050	add	x2, x2, #0x80f ; literal pool for: " nH="
00000000000c2054	add	x0, sp, #0x8
00000000000c2058	mov	x1, #0x0
00000000000c205c	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000000c2060	ldr	q0, [x0]
00000000000c2064	ldr	x8, [x0, #0x10]
00000000000c2068	str	x8, [sp, #0x30]
00000000000c206c	str	q0, [sp, #0x20]
00000000000c2070	stp	xzr, xzr, [x0, #0x8]
00000000000c2074	str	xzr, [x0]
00000000000c2078	ldrb	w8, [sp, #0x37]
00000000000c207c	sxtb	w9, w8
00000000000c2080	ldp	x10, x11, [sp, #0x20]
00000000000c2084	cmp	w9, #0x0
00000000000c2088	add	x9, sp, #0x20
00000000000c208c	csel	x1, x10, x9, lt
00000000000c2090	csel	x2, x11, x8, lt
00000000000c2094	mov	x0, x19
00000000000c2098	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000000c209c	ldrsb	w8, [sp, #0x37]
00000000000c20a0	tbz	w8, #0x1f, 0xc20ac
00000000000c20a4	ldr	x0, [sp, #0x20]
00000000000c20a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c20ac	ldrsb	w8, [sp, #0x1f]
00000000000c20b0	tbz	w8, #0x1f, 0xc20bc
00000000000c20b4	ldr	x0, [sp, #0x8]
00000000000c20b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c20bc	ldr	w0, [x20, #0x78]
00000000000c20c0	add	x8, sp, #0x8
00000000000c20c4	mov	x1, #0x0
00000000000c20c8	bl	0x5743d8 ; symbol stub for: __ZN2cs8NumToStrEiPKc
00000000000c20cc	adrp	x2, 1365 ; 0x617000
00000000000c20d0	add	x2, x2, #0x814 ; literal pool for: " ringSize="
00000000000c20d4	add	x0, sp, #0x8
00000000000c20d8	mov	x1, #0x0
00000000000c20dc	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000000c20e0	ldr	q0, [x0]
00000000000c20e4	ldr	x8, [x0, #0x10]
00000000000c20e8	str	x8, [sp, #0x30]
00000000000c20ec	str	q0, [sp, #0x20]
00000000000c20f0	stp	xzr, xzr, [x0, #0x8]
00000000000c20f4	str	xzr, [x0]
00000000000c20f8	ldrb	w8, [sp, #0x37]
00000000000c20fc	sxtb	w9, w8
00000000000c2100	ldp	x10, x11, [sp, #0x20]
00000000000c2104	cmp	w9, #0x0
00000000000c2108	add	x9, sp, #0x20
00000000000c210c	csel	x1, x10, x9, lt
00000000000c2110	csel	x2, x11, x8, lt
00000000000c2114	mov	x0, x19
00000000000c2118	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000000c211c	ldrsb	w8, [sp, #0x37]
00000000000c2120	tbz	w8, #0x1f, 0xc212c
00000000000c2124	ldr	x0, [sp, #0x20]
00000000000c2128	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c212c	ldrsb	w8, [sp, #0x1f]
00000000000c2130	tbz	w8, #0x1f, 0xc213c
00000000000c2134	ldr	x0, [sp, #0x8]
00000000000c2138	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c213c	ldr	w0, [x20, #0x74]
00000000000c2140	add	x8, sp, #0x8
00000000000c2144	mov	x1, #0x0
00000000000c2148	bl	0x5743d8 ; symbol stub for: __ZN2cs8NumToStrEiPKc
00000000000c214c	adrp	x2, 1365 ; 0x617000
00000000000c2150	add	x2, x2, #0x81f ; literal pool for: " ringNumber="
00000000000c2154	add	x0, sp, #0x8
00000000000c2158	mov	x1, #0x0
00000000000c215c	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000000c2160	ldr	q0, [x0]
00000000000c2164	ldr	x8, [x0, #0x10]
00000000000c2168	str	x8, [sp, #0x30]
00000000000c216c	str	q0, [sp, #0x20]
00000000000c2170	stp	xzr, xzr, [x0, #0x8]
00000000000c2174	str	xzr, [x0]
00000000000c2178	ldrb	w8, [sp, #0x37]
00000000000c217c	sxtb	w9, w8
00000000000c2180	ldp	x10, x11, [sp, #0x20]
00000000000c2184	cmp	w9, #0x0
00000000000c2188	add	x9, sp, #0x20
00000000000c218c	csel	x1, x10, x9, lt
00000000000c2190	csel	x2, x11, x8, lt
00000000000c2194	mov	x0, x19
00000000000c2198	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000000c219c	ldrsb	w8, [sp, #0x37]
00000000000c21a0	tbz	w8, #0x1f, 0xc21ac
00000000000c21a4	ldr	x0, [sp, #0x20]
00000000000c21a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c21ac	ldrsb	w8, [sp, #0x1f]
00000000000c21b0	tbz	w8, #0x1f, 0xc21bc
00000000000c21b4	ldr	x0, [sp, #0x8]
00000000000c21b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c21bc	add	x0, x20, #0x8
00000000000c21c0	add	x8, sp, #0x8
00000000000c21c4	mov	w1, #0x4
00000000000c21c8	mov	w2, #0x2
00000000000c21cc	bl	__Z8NumToStrIdENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKT_ii
00000000000c21d0	adrp	x2, 1365 ; 0x617000
00000000000c21d4	add	x2, x2, #0x82c ; literal pool for: " x="
00000000000c21d8	add	x0, sp, #0x8
00000000000c21dc	mov	x1, #0x0
00000000000c21e0	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000000c21e4	ldr	q0, [x0]
00000000000c21e8	ldr	x8, [x0, #0x10]
00000000000c21ec	str	x8, [sp, #0x30]
00000000000c21f0	str	q0, [sp, #0x20]
00000000000c21f4	stp	xzr, xzr, [x0, #0x8]
00000000000c21f8	str	xzr, [x0]
00000000000c21fc	ldrb	w8, [sp, #0x37]
00000000000c2200	sxtb	w9, w8
00000000000c2204	ldp	x10, x11, [sp, #0x20]
00000000000c2208	cmp	w9, #0x0
00000000000c220c	add	x9, sp, #0x20
00000000000c2210	csel	x1, x10, x9, lt
00000000000c2214	csel	x2, x11, x8, lt
00000000000c2218	mov	x0, x19
00000000000c221c	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000000c2220	ldrsb	w8, [sp, #0x37]
00000000000c2224	tbz	w8, #0x1f, 0xc2230
00000000000c2228	ldr	x0, [sp, #0x20]
00000000000c222c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c2230	ldrsb	w8, [sp, #0x1f]
00000000000c2234	tbz	w8, #0x1f, 0xc2240
; ... (truncated 168 instructions)
```

### `NMRAtomType::PrintNeighborArray(int)`

- **符号原名**：`__ZN11NMRAtomType18PrintNeighborArrayEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：86 行

```asm
00000000000c1cf8	sub	sp, sp, #0x50
00000000000c1cfc	stp	x24, x23, [sp, #0x10]
00000000000c1d00	stp	x22, x21, [sp, #0x20]
00000000000c1d04	stp	x20, x19, [sp, #0x30]
00000000000c1d08	stp	x29, x30, [sp, #0x40]
00000000000c1d0c	add	x29, sp, #0x40
00000000000c1d10	mov	x21, x1
00000000000c1d14	mov	x20, x0
00000000000c1d18	adrp	x19, 1465 ; 0x67a000
00000000000c1d1c	ldr	x19, [x19, #0x578] ; literal pool symbol address: __ZNSt3__14coutE
00000000000c1d20	adrp	x1, 1366 ; 0x617000
00000000000c1d24	add	x1, x1, #0x7df ; literal pool for: "ii="
00000000000c1d28	mov	x0, x19
00000000000c1d2c	mov	w2, #0x3
00000000000c1d30	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000c1d34	mov	x1, x21
00000000000c1d38	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000000c1d3c	adrp	x1, 1366 ; 0x617000
00000000000c1d40	add	x1, x1, #0x7e3 ; literal pool for: " NumNeighbors="
00000000000c1d44	mov	w2, #0xe
00000000000c1d48	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000c1d4c	ldp	x9, x8, [x20, #0x38]
00000000000c1d50	sub	x8, x8, x9
00000000000c1d54	lsr	x1, x8, #2
00000000000c1d58	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000000c1d5c	adrp	x1, 1366 ; 0x617000
00000000000c1d60	add	x1, x1, #0x7f2 ; literal pool for: ":   "
00000000000c1d64	mov	w2, #0x4
00000000000c1d68	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000c1d6c	ldp	x9, x8, [x20, #0x38]
00000000000c1d70	sub	x8, x8, x9
00000000000c1d74	lsr	x8, x8, #2
00000000000c1d78	cmp	w8, #0x1
00000000000c1d7c	b.lt	0xc1dc8
00000000000c1d80	mov	x23, #0x0
00000000000c1d84	adrp	x21, 1465 ; 0x67a000
00000000000c1d88	ldr	x21, [x21, #0x578] ; literal pool symbol address: __ZNSt3__14coutE
00000000000c1d8c	adrp	x22, 1364 ; 0x615000
00000000000c1d90	add	x22, x22, #0x774 ; literal pool for: " "
00000000000c1d94	mov	x0, x21
00000000000c1d98	mov	x1, x22
00000000000c1d9c	mov	w2, #0x1
00000000000c1da0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000c1da4	ldr	x8, [x20, #0x38]
00000000000c1da8	ldr	w1, [x8, x23, lsl #2]
00000000000c1dac	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000000c1db0	add	x23, x23, #0x1
00000000000c1db4	ldp	x9, x8, [x20, #0x38]
00000000000c1db8	sub	x8, x8, x9
00000000000c1dbc	lsr	x8, x8, #2
00000000000c1dc0	cmp	x23, w8, sxtw
00000000000c1dc4	b.lt	0xc1d94
00000000000c1dc8	ldr	x8, [x19]
00000000000c1dcc	ldur	x8, [x8, #-0x18]
00000000000c1dd0	add	x0, x19, x8
00000000000c1dd4	add	x8, sp, #0x8
00000000000c1dd8	bl	0x575350 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000000c1ddc	adrp	x1, 1465 ; 0x67a000
00000000000c1de0	ldr	x1, [x1, #0x588] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000000c1de4	add	x0, sp, #0x8
00000000000c1de8	bl	0x575338 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000000c1dec	ldr	x8, [x0]
00000000000c1df0	ldr	x8, [x8, #0x38]
00000000000c1df4	mov	w1, #0xa
00000000000c1df8	blr	x8
00000000000c1dfc	mov	x19, x0
00000000000c1e00	add	x0, sp, #0x8
00000000000c1e04	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000000c1e08	adrp	x20, 1465 ; 0x67a000
00000000000c1e0c	ldr	x20, [x20, #0x578] ; literal pool symbol address: __ZNSt3__14coutE
00000000000c1e10	mov	x0, x20
00000000000c1e14	mov	x1, x19
00000000000c1e18	bl	0x575644 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000000c1e1c	mov	x0, x20
00000000000c1e20	bl	0x575650 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000000c1e24	ldp	x29, x30, [sp, #0x40]
00000000000c1e28	ldp	x20, x19, [sp, #0x30]
00000000000c1e2c	ldp	x22, x21, [sp, #0x20]
00000000000c1e30	ldp	x24, x23, [sp, #0x10]
00000000000c1e34	add	sp, sp, #0x50
00000000000c1e38	ret
00000000000c1e3c	mov	x19, x0
00000000000c1e40	add	x0, sp, #0x8
00000000000c1e44	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000000c1e48	mov	x0, x19
00000000000c1e4c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `NMRAtomType::~NMRAtomType()`

- **符号原名**：`__ZN11NMRAtomTypeD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000000c2c84	stp	x20, x19, [sp, #-0x20]!
00000000000c2c88	stp	x29, x30, [sp, #0x10]
00000000000c2c8c	add	x29, sp, #0x10
00000000000c2c90	mov	x19, x0
00000000000c2c94	ldr	x0, [x0, #0x50]
00000000000c2c98	cbz	x0, 0xc2ca4
00000000000c2c9c	str	x0, [x19, #0x58]
00000000000c2ca0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c2ca4	ldr	x0, [x19, #0x38]
00000000000c2ca8	cbz	x0, 0xc2cb4
00000000000c2cac	str	x0, [x19, #0x40]
00000000000c2cb0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c2cb4	mov	x0, x19
00000000000c2cb8	ldp	x29, x30, [sp, #0x10]
00000000000c2cbc	ldp	x20, x19, [sp], #0x20
00000000000c2cc0	ret
```

### `NMRAtomType::NMRAtomType()`

- **符号原名**：`__ZN11NMRAtomTypeC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
00000000000c1c98	str	wzr, [x0]
00000000000c1c9c	movi.2d	v0, #0000000000000000
00000000000c1ca0	stur	q0, [x0, #0x8]
00000000000c1ca4	stur	q0, [x0, #0x18]
00000000000c1ca8	stur	q0, [x0, #0x24]
00000000000c1cac	stur	q0, [x0, #0x38]
00000000000c1cb0	stur	q0, [x0, #0x48]
00000000000c1cb4	stur	q0, [x0, #0x58]
00000000000c1cb8	stur	q0, [x0, #0x68]
00000000000c1cbc	stur	q0, [x0, #0x78]
00000000000c1cc0	stur	q0, [x0, #0x88]
00000000000c1cc4	ret
```

### `NMRAtomType::NMRAtomType()`

- **符号原名**：`__ZN11NMRAtomTypeC1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
00000000000c1cc8	str	wzr, [x0]
00000000000c1ccc	movi.2d	v0, #0000000000000000
00000000000c1cd0	stur	q0, [x0, #0x8]
00000000000c1cd4	stur	q0, [x0, #0x18]
00000000000c1cd8	stur	q0, [x0, #0x24]
00000000000c1cdc	stur	q0, [x0, #0x38]
00000000000c1ce0	stur	q0, [x0, #0x48]
00000000000c1ce4	stur	q0, [x0, #0x58]
00000000000c1ce8	stur	q0, [x0, #0x68]
00000000000c1cec	stur	q0, [x0, #0x78]
00000000000c1cf0	stur	q0, [x0, #0x88]
00000000000c1cf4	ret
```

