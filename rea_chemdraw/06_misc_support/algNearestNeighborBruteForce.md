# 类反汇编规范：`algNearestNeighborBruteForce`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：11

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `algNearestNeighborBruteForce::AddPoint(algPoint*)` | 70 | Complex |
| `algNearestNeighborBruteForce::RemovePoint(algPoint*)` | 61 | Complex |
| `algNearestNeighborBruteForce::FindRadiusNeighbors(algPoint*, double, std::__1::vector<algPoint*, std::__1::allocator<algPoint*>>&, std::__1::vector<double, std::__1::allocator<double>>&, bool)` | 143 | Complex |
| `algNearestNeighborBruteForce::FindNearestNeighbors(algPoint*, unsigned int, std::__1::vector<algPoint*, std::__1::allocator<algPoint*>>&, std::__1::vector<double, std::__1::allocator<double>>&, bool)` | 332 | Complex |
| `algNearestNeighborBruteForce::FindNearestNeighbor(algPoint*, algPoint*&, double&, bool)` | 58 | Complex |
| `algNearestNeighborBruteForce::~algNearestNeighborBruteForce()` | 1 | Trivial/Inline |
| `algNearestNeighborBruteForce::~algNearestNeighborBruteForce()` | 5 | Medium |
| `algNearestNeighborBruteForce::InsertPoint(algPoint*)` | 3 | Trivial/Inline |
| `algNearestNeighborBruteForce::ExtractPoint(algPoint*)` | 3 | Trivial/Inline |
| `algNearestNeighborBruteForce::Dump(std::__1::basic_ostream<char, std::__1::char_traits<char>>&)` | 1 | Trivial/Inline |
| `algNearestNeighborBruteForce::~algNearestNeighborBruteForce()` | 17 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `algNearestNeighborBruteForce::FindNearestNeighbors(algPoint*, unsigned int, std::__1::vector<algPoint*, std::__1::allocator<algPoint*>>&, std::__1::vector<double, std::__1::allocator<double>>&, bool)`

- **符号原名**：`__ZN28algNearestNeighborBruteForce20FindNearestNeighborsEP8algPointjRNSt3__16vectorIS1_NS2_9allocatorIS1_EEEERNS3_IdNS4_IdEEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：332 行

```asm
00000000005a3d1c	sub	sp, sp, #0xc0
00000000005a3d20	stp	d9, d8, [sp, #0x50]
00000000005a3d24	stp	x28, x27, [sp, #0x60]
00000000005a3d28	stp	x26, x25, [sp, #0x70]
00000000005a3d2c	stp	x24, x23, [sp, #0x80]
00000000005a3d30	stp	x22, x21, [sp, #0x90]
00000000005a3d34	stp	x20, x19, [sp, #0xa0]
00000000005a3d38	stp	x29, x30, [sp, #0xb0]
00000000005a3d3c	add	x29, sp, #0xb0
00000000005a3d40	mov	x20, x5
00000000005a3d44	mov	x19, x3
00000000005a3d48	mov	x27, x2
00000000005a3d4c	mov	x23, x1
00000000005a3d50	mov	x24, x0
00000000005a3d54	ldr	x8, [x0, #0x8]
00000000005a3d58	stp	x8, x4, [sp, #0x10]
00000000005a3d5c	mov	w1, w2
00000000005a3d60	add	x0, sp, #0x20
00000000005a3d64	bl	__ZNSt3__16vectorI19BruteNeighborHelperNS_9allocatorIS1_EEEC2Em
00000000005a3d68	ldp	x9, x8, [x24, #0x10]
00000000005a3d6c	sub	x8, x8, x9
00000000005a3d70	lsr	x22, x8, #3
00000000005a3d74	cmp	w22, #0x1
00000000005a3d78	b.lt	0x5a3f38
00000000005a3d7c	ubfx	x21, x8, #3, #32
00000000005a3d80	mov	w25, #0x1
00000000005a3d84	stp	w27, w20, [sp, #0x8]
00000000005a3d88	sub	w22, w22, #0x1
00000000005a3d8c	ldr	x8, [x24, #0x10]
00000000005a3d90	ldr	x26, [x8, w22, uxtw #3]
00000000005a3d94	cbz	w20, 0x5a3da0
00000000005a3d98	cmp	x26, x23
00000000005a3d9c	b.eq	0x5a3f30
00000000005a3da0	ldr	x8, [x26]
00000000005a3da4	ldr	x8, [x8, #0x10]
00000000005a3da8	mov	x0, x26
00000000005a3dac	mov	x1, x23
00000000005a3db0	ldr	x2, [sp, #0x10]
00000000005a3db4	blr	x8
00000000005a3db8	fmov	d8, d0
00000000005a3dbc	cmp	w22, w27
00000000005a3dc0	b.hs	0x5a3dd8
00000000005a3dc4	ldr	x8, [sp, #0x20]
00000000005a3dc8	add	x8, x8, x22, lsl #4
00000000005a3dcc	str	x26, [x8]
00000000005a3dd0	str	d8, [x8, #0x8]
00000000005a3dd4	b	0x5a3f30
00000000005a3dd8	tbz	w25, #0x0, 0x5a3e30
00000000005a3ddc	ldp	x27, x8, [sp, #0x20]
00000000005a3de0	adrp	x9, 0 ; 0x5a3000
00000000005a3de4	add	x9, x9, #0xd08
00000000005a3de8	str	x9, [sp, #0x40]
00000000005a3dec	sub	x8, x8, x27
00000000005a3df0	cmp	x8, #0x11
00000000005a3df4	b.lt	0x5a3e2c
00000000005a3df8	asr	x28, x8, #4
00000000005a3dfc	sub	x8, x28, #0x2
00000000005a3e00	lsr	x8, x8, #1
00000000005a3e04	add	x20, x8, #0x1
00000000005a3e08	add	x25, x27, x8, lsl #4
00000000005a3e0c	add	x1, sp, #0x40
00000000005a3e10	mov	x0, x27
00000000005a3e14	mov	x2, x28
00000000005a3e18	mov	x3, x25
00000000005a3e1c	bl	__ZNSt3__111__sift_downB8ue170006INS_17_ClassicAlgPolicyERPFbR19BruteNeighborHelperS3_ENS_11__wrap_iterIPS2_EEEEvT1_OT0_NS_15iterator_traitsISA_E15difference_typeESA_
00000000005a3e20	sub	x25, x25, #0x10
00000000005a3e24	sub	x20, x20, #0x1
00000000005a3e28	cbnz	x20, 0x5a3e0c
00000000005a3e2c	ldp	w27, w20, [sp, #0x8]
00000000005a3e30	ldr	x0, [sp, #0x20]
00000000005a3e34	ldr	d0, [x0, #0x8]
00000000005a3e38	fcmp	d8, d0
00000000005a3e3c	b.pl	0x5a3f2c
00000000005a3e40	ldr	x1, [sp, #0x28]
00000000005a3e44	adrp	x8, 0 ; 0x5a3000
00000000005a3e48	add	x8, x8, #0xd08
00000000005a3e4c	str	x8, [sp, #0x38]
00000000005a3e50	sub	x8, x1, x0
00000000005a3e54	asr	x3, x8, #4
00000000005a3e58	cmp	x8, #0x11
00000000005a3e5c	b.lt	0x5a3f10
00000000005a3e60	mov	x12, #0x0
00000000005a3e64	ldr	q0, [x0]
00000000005a3e68	str	q0, [sp, #0x40]
00000000005a3e6c	sub	x8, x3, #0x2
00000000005a3e70	lsr	x9, x8, #1
00000000005a3e74	mov	x10, x0
00000000005a3e78	add	x8, x12, #0x1
00000000005a3e7c	add	x8, x10, x8, lsl #4
00000000005a3e80	lsl	x13, x12, #1
00000000005a3e84	mov	w11, #0x1
00000000005a3e88	bfi	x11, x12, #1, #63
00000000005a3e8c	add	x12, x13, #0x2
00000000005a3e90	cmp	x12, x3
00000000005a3e94	b.ge	0x5a3eb0
00000000005a3e98	add	x13, x8, #0x10
00000000005a3e9c	ldr	d0, [x8, #0x8]
00000000005a3ea0	ldr	d1, [x8, #0x18]
00000000005a3ea4	fcmp	d0, d1
00000000005a3ea8	csel	x8, x13, x8, mi
00000000005a3eac	csel	x11, x12, x11, mi
00000000005a3eb0	ldr	q0, [x8]
00000000005a3eb4	str	q0, [x10]
00000000005a3eb8	mov	x10, x8
00000000005a3ebc	mov	x12, x11
00000000005a3ec0	cmp	x11, x9
00000000005a3ec4	b.le	0x5a3e78
00000000005a3ec8	sub	x9, x1, #0x10
00000000005a3ecc	cmp	x8, x9
00000000005a3ed0	b.eq	0x5a3efc
00000000005a3ed4	ldr	q0, [x9]
00000000005a3ed8	str	q0, [x8]
00000000005a3edc	add	x1, x8, #0x10
00000000005a3ee0	ldr	q0, [sp, #0x40]
00000000005a3ee4	str	q0, [x9]
00000000005a3ee8	sub	x8, x1, x0
00000000005a3eec	asr	x3, x8, #4
00000000005a3ef0	add	x2, sp, #0x38
00000000005a3ef4	bl	__ZNSt3__19__sift_upB8ue170006INS_17_ClassicAlgPolicyERPFbR19BruteNeighborHelperS3_ENS_11__wrap_iterIPS2_EEEEvT1_SA_OT0_NS_15iterator_traitsISA_E15difference_typeE
00000000005a3ef8	b	0x5a3f04
00000000005a3efc	ldr	q0, [sp, #0x40]
00000000005a3f00	str	q0, [x8]
00000000005a3f04	ldp	x0, x1, [sp, #0x20]
00000000005a3f08	sub	x8, x1, x0
00000000005a3f0c	asr	x3, x8, #4
00000000005a3f10	stur	x26, [x1, #-0x10]
00000000005a3f14	stur	d8, [x1, #-0x8]
00000000005a3f18	adrp	x8, 0 ; 0x5a3000
00000000005a3f1c	add	x8, x8, #0xd08
00000000005a3f20	str	x8, [sp, #0x40]
00000000005a3f24	add	x2, sp, #0x40
00000000005a3f28	bl	__ZNSt3__19__sift_upB8ue170006INS_17_ClassicAlgPolicyERPFbR19BruteNeighborHelperS3_ENS_11__wrap_iterIPS2_EEEEvT1_SA_OT0_NS_15iterator_traitsISA_E15difference_typeE
00000000005a3f2c	mov	w25, #0x0
00000000005a3f30	subs	x21, x21, #0x1
00000000005a3f34	b.gt	0x5a3d88
00000000005a3f38	ldp	x21, x24, [sp, #0x20]
00000000005a3f3c	adrp	x8, 0 ; 0x5a3000
00000000005a3f40	add	x8, x8, #0xd08
00000000005a3f44	str	x8, [sp, #0x38]
00000000005a3f48	sub	x8, x24, x21
00000000005a3f4c	cmp	x8, #0x11
00000000005a3f50	b.lt	0x5a401c
00000000005a3f54	lsr	x25, x8, #4
00000000005a3f58	mov	x8, #0x0
00000000005a3f5c	ldr	q0, [x21]
00000000005a3f60	str	q0, [sp, #0x40]
00000000005a3f64	sub	x9, x25, #0x2
00000000005a3f68	lsr	x26, x9, #1
00000000005a3f6c	mov	x27, x21
00000000005a3f70	add	x9, x27, x8, lsl #4
00000000005a3f74	add	x22, x9, #0x10
00000000005a3f78	lsl	x9, x8, #1
00000000005a3f7c	mov	w28, #0x1
00000000005a3f80	bfi	x28, x8, #1, #63
00000000005a3f84	add	x20, x9, #0x2
00000000005a3f88	cmp	x20, x25
00000000005a3f8c	b.ge	0x5a3fb0
00000000005a3f90	ldr	x8, [sp, #0x38]
00000000005a3f94	add	x23, x22, #0x10
00000000005a3f98	mov	x0, x22
00000000005a3f9c	mov	x1, x23
00000000005a3fa0	blr	x8
00000000005a3fa4	cmp	w0, #0x0
00000000005a3fa8	csel	x22, x23, x22, ne
00000000005a3fac	csel	x28, x20, x28, ne
00000000005a3fb0	ldr	q0, [x22]
00000000005a3fb4	str	q0, [x27]
00000000005a3fb8	mov	x27, x22
00000000005a3fbc	mov	x8, x28
00000000005a3fc0	cmp	x28, x26
00000000005a3fc4	b.le	0x5a3f70
00000000005a3fc8	sub	x24, x24, #0x10
00000000005a3fcc	cmp	x22, x24
00000000005a3fd0	b.eq	0x5a4000
00000000005a3fd4	ldr	q0, [x24]
00000000005a3fd8	str	q0, [x22]
00000000005a3fdc	add	x1, x22, #0x10
00000000005a3fe0	ldr	q0, [sp, #0x40]
00000000005a3fe4	str	q0, [x24]
00000000005a3fe8	sub	x8, x1, x21
00000000005a3fec	asr	x3, x8, #4
00000000005a3ff0	add	x2, sp, #0x38
00000000005a3ff4	mov	x0, x21
00000000005a3ff8	bl	__ZNSt3__19__sift_upB8ue170006INS_17_ClassicAlgPolicyERPFbR19BruteNeighborHelperS3_ENS_11__wrap_iterIPS2_EEEEvT1_SA_OT0_NS_15iterator_traitsISA_E15difference_typeE
00000000005a3ffc	b	0x5a4008
00000000005a4000	ldr	q0, [sp, #0x40]
00000000005a4004	str	q0, [x22]
00000000005a4008	sub	x8, x25, #0x1
00000000005a400c	cmp	x25, #0x2
00000000005a4010	mov	x25, x8
00000000005a4014	b.gt	0x5a3f58
00000000005a4018	ldp	x21, x24, [sp, #0x20]
00000000005a401c	ldr	x20, [x19]
00000000005a4020	str	x20, [x19, #0x8]
00000000005a4024	ldr	x9, [sp, #0x18]
00000000005a4028	ldr	x8, [x9]
00000000005a402c	str	x8, [x9, #0x8]
00000000005a4030	cmp	x24, x21
00000000005a4034	b.eq	0x5a41c0
00000000005a4038	mov	x24, #0x0
00000000005a403c	add	x22, x19, #0x10
00000000005a4040	add	x23, x9, #0x10
00000000005a4044	mov	x25, #0x7ffffffffffffff8
00000000005a4048	mov	x26, #0x1fffffffffffffff
00000000005a404c	add	x28, x21, x24, lsl #4
00000000005a4050	ldr	x8, [x28]
00000000005a4054	cbz	x8, 0x5a41bc
00000000005a4058	ldp	x9, x10, [x19, #0x8]
00000000005a405c	cmp	x9, x10
00000000005a4060	b.eq	0x5a4070
00000000005a4064	str	x8, [x9], #0x8
00000000005a4068	str	x9, [x19, #0x8]
00000000005a406c	b	0x5a40f8
00000000005a4070	ldr	x10, [x19]
00000000005a4074	sub	x9, x9, x10
00000000005a4078	asr	x27, x9, #3
00000000005a407c	add	x10, x27, #0x1
00000000005a4080	lsr	x11, x10, #61
00000000005a4084	cbnz	x11, 0x5a420c
00000000005a4088	asr	x11, x9, #2
00000000005a408c	cmp	x11, x10
00000000005a4090	csel	x10, x11, x10, hi
00000000005a4094	cmp	x9, x25
00000000005a4098	csel	x1, x10, x26, lo
00000000005a409c	cbz	x1, 0x5a40b0
00000000005a40a0	mov	x0, x22
00000000005a40a4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP8algPointEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000005a40a8	ldr	x8, [x28]
00000000005a40ac	b	0x5a40b4
00000000005a40b0	mov	x0, #0x0
00000000005a40b4	add	x9, x0, x27, lsl #3
00000000005a40b8	mov	x10, x9
00000000005a40bc	str	x8, [x10], #0x8
00000000005a40c0	ldp	x11, x8, [x19]
00000000005a40c4	cmp	x8, x11
00000000005a40c8	b.eq	0x5a40e0
00000000005a40cc	ldr	x12, [x8, #-0x8]!
00000000005a40d0	str	x12, [x9, #-0x8]!
00000000005a40d4	cmp	x8, x11
00000000005a40d8	b.ne	0x5a40cc
00000000005a40dc	ldr	x8, [x19]
00000000005a40e0	add	x11, x0, x1, lsl #3
00000000005a40e4	stp	x9, x10, [x19]
00000000005a40e8	str	x11, [x19, #0x10]
00000000005a40ec	cbz	x8, 0x5a40f8
00000000005a40f0	mov	x0, x8
00000000005a40f4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005a40f8	add	x8, x21, x24, lsl #4
00000000005a40fc	add	x21, x8, #0x8
00000000005a4100	ldr	x10, [sp, #0x18]
; ... (truncated 82 instructions)
```

### `algNearestNeighborBruteForce::FindRadiusNeighbors(algPoint*, double, std::__1::vector<algPoint*, std::__1::allocator<algPoint*>>&, std::__1::vector<double, std::__1::allocator<double>>&, bool)`

- **符号原名**：`__ZN28algNearestNeighborBruteForce19FindRadiusNeighborsEP8algPointdRNSt3__16vectorIS1_NS2_9allocatorIS1_EEEERNS3_IdNS4_IdEEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：143 行

```asm
00000000005a3acc	sub	sp, sp, #0x80
00000000005a3ad0	stp	d9, d8, [sp, #0x10]
00000000005a3ad4	stp	x28, x27, [sp, #0x20]
00000000005a3ad8	stp	x26, x25, [sp, #0x30]
00000000005a3adc	stp	x24, x23, [sp, #0x40]
00000000005a3ae0	stp	x22, x21, [sp, #0x50]
00000000005a3ae4	stp	x20, x19, [sp, #0x60]
00000000005a3ae8	stp	x29, x30, [sp, #0x70]
00000000005a3aec	add	x29, sp, #0x70
00000000005a3af0	ldr	x8, [x2]
00000000005a3af4	str	x8, [x2, #0x8]
00000000005a3af8	ldp	x10, x9, [x0, #0x10]
00000000005a3afc	ldr	x24, [x0, #0x8]
00000000005a3b00	sub	x9, x9, x10
00000000005a3b04	lsr	x10, x9, #3
00000000005a3b08	cmp	w10, #0x1
00000000005a3b0c	b.lt	0x5a3cc8
00000000005a3b10	mov	x21, x4
00000000005a3b14	mov	x20, x3
00000000005a3b18	mov	x19, x2
00000000005a3b1c	fmov	d8, d0
00000000005a3b20	mov	x22, x1
00000000005a3b24	mov	x23, x0
00000000005a3b28	add	x10, x2, #0x10
00000000005a3b2c	add	x8, x3, #0x10
00000000005a3b30	stp	x8, x10, [sp]
00000000005a3b34	ubfx	x28, x9, #3, #32
00000000005a3b38	sub	x25, x28, #0x1
00000000005a3b3c	ldr	x8, [x23, #0x10]
00000000005a3b40	ldr	x27, [x8, w25, uxtw #3]
00000000005a3b44	cbz	w21, 0x5a3b50
00000000005a3b48	cmp	x27, x22
00000000005a3b4c	b.eq	0x5a3cb4
00000000005a3b50	ldr	x8, [x27]
00000000005a3b54	ldr	x8, [x8, #0x10]
00000000005a3b58	mov	x0, x27
00000000005a3b5c	mov	x1, x22
00000000005a3b60	mov	x2, x24
00000000005a3b64	blr	x8
00000000005a3b68	fcmp	d0, d8
00000000005a3b6c	b.hi	0x5a3cb4
00000000005a3b70	fmov	d9, d0
00000000005a3b74	ldp	x8, x9, [x19, #0x8]
00000000005a3b78	cmp	x8, x9
00000000005a3b7c	b.eq	0x5a3b8c
00000000005a3b80	str	x27, [x8], #0x8
00000000005a3b84	str	x8, [x19, #0x8]
00000000005a3b88	b	0x5a3c18
00000000005a3b8c	ldr	x9, [x19]
00000000005a3b90	sub	x8, x8, x9
00000000005a3b94	asr	x26, x8, #3
00000000005a3b98	add	x9, x26, #0x1
00000000005a3b9c	lsr	x10, x9, #61
00000000005a3ba0	cbnz	x10, 0x5a3cf8
00000000005a3ba4	asr	x10, x8, #2
00000000005a3ba8	cmp	x10, x9
00000000005a3bac	csel	x9, x10, x9, hi
00000000005a3bb0	mov	x10, #0x7ffffffffffffff8
00000000005a3bb4	cmp	x8, x10
00000000005a3bb8	mov	x8, #0x1fffffffffffffff
00000000005a3bbc	csel	x1, x9, x8, lo
00000000005a3bc0	cbz	x1, 0x5a3bd0
00000000005a3bc4	ldr	x0, [sp, #0x8]
00000000005a3bc8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP8algPointEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000005a3bcc	b	0x5a3bd4
00000000005a3bd0	mov	x0, #0x0
00000000005a3bd4	add	x9, x0, x26, lsl #3
00000000005a3bd8	mov	x10, x9
00000000005a3bdc	str	x27, [x10], #0x8
00000000005a3be0	ldp	x11, x8, [x19]
00000000005a3be4	cmp	x8, x11
00000000005a3be8	b.eq	0x5a3c00
00000000005a3bec	ldr	x12, [x8, #-0x8]!
00000000005a3bf0	str	x12, [x9, #-0x8]!
00000000005a3bf4	cmp	x8, x11
00000000005a3bf8	b.ne	0x5a3bec
00000000005a3bfc	ldr	x8, [x19]
00000000005a3c00	add	x11, x0, x1, lsl #3
00000000005a3c04	stp	x9, x10, [x19]
00000000005a3c08	str	x11, [x19, #0x10]
00000000005a3c0c	cbz	x8, 0x5a3c18
00000000005a3c10	mov	x0, x8
00000000005a3c14	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005a3c18	ldp	x9, x8, [x20, #0x8]
00000000005a3c1c	cmp	x9, x8
00000000005a3c20	b.eq	0x5a3c30
00000000005a3c24	str	d9, [x9], #0x8
00000000005a3c28	str	x9, [x20, #0x8]
00000000005a3c2c	b	0x5a3cb4
00000000005a3c30	ldr	x0, [x20]
00000000005a3c34	sub	x8, x9, x0
00000000005a3c38	asr	x27, x8, #3
00000000005a3c3c	add	x10, x27, #0x1
00000000005a3c40	lsr	x11, x10, #61
00000000005a3c44	cbnz	x11, 0x5a3d00
00000000005a3c48	asr	x11, x8, #2
00000000005a3c4c	cmp	x11, x10
00000000005a3c50	csel	x10, x11, x10, hi
00000000005a3c54	mov	x11, #0x7ffffffffffffff8
00000000005a3c58	cmp	x8, x11
00000000005a3c5c	mov	x8, #0x1fffffffffffffff
00000000005a3c60	csel	x1, x10, x8, lo
00000000005a3c64	cbz	x1, 0x5a3c7c
00000000005a3c68	ldr	x0, [sp]
00000000005a3c6c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIdEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000005a3c70	mov	x8, x0
00000000005a3c74	ldp	x0, x9, [x20]
00000000005a3c78	b	0x5a3c80
00000000005a3c7c	mov	x8, #0x0
00000000005a3c80	add	x10, x8, x27, lsl #3
00000000005a3c84	mov	x11, x10
00000000005a3c88	str	d9, [x11], #0x8
00000000005a3c8c	cmp	x9, x0
00000000005a3c90	b.eq	0x5a3ca0
00000000005a3c94	ldr	d0, [x9, #-0x8]!
00000000005a3c98	str	d0, [x10, #-0x8]!
00000000005a3c9c	b	0x5a3c8c
00000000005a3ca0	add	x8, x8, x1, lsl #3
00000000005a3ca4	stp	x10, x11, [x20]
00000000005a3ca8	str	x8, [x20, #0x10]
00000000005a3cac	cbz	x0, 0x5a3cb4
00000000005a3cb0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005a3cb4	cmp	x28, #0x1
00000000005a3cb8	mov	x28, x25
00000000005a3cbc	b.gt	0x5a3b38
00000000005a3cc0	ldp	x8, x9, [x19]
00000000005a3cc4	b	0x5a3ccc
00000000005a3cc8	mov	x9, x8
00000000005a3ccc	sub	x8, x9, x8
00000000005a3cd0	lsr	x0, x8, #3
00000000005a3cd4	ldp	x29, x30, [sp, #0x70]
00000000005a3cd8	ldp	x20, x19, [sp, #0x60]
00000000005a3cdc	ldp	x22, x21, [sp, #0x50]
00000000005a3ce0	ldp	x24, x23, [sp, #0x40]
00000000005a3ce4	ldp	x26, x25, [sp, #0x30]
00000000005a3ce8	ldp	x28, x27, [sp, #0x20]
00000000005a3cec	ldp	d9, d8, [sp, #0x10]
00000000005a3cf0	add	sp, sp, #0x80
00000000005a3cf4	ret
00000000005a3cf8	mov	x0, x19
00000000005a3cfc	bl	__ZNKSt3__16vectorIP8algPointNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
00000000005a3d00	mov	x0, x20
00000000005a3d04	bl	__ZNKSt3__16vectorIdNS_9allocatorIdEEE20__throw_length_errorB8ue170006Ev
```

### `algNearestNeighborBruteForce::AddPoint(algPoint*)`

- **符号原名**：`__ZN28algNearestNeighborBruteForce8AddPointEP8algPoint`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：70 行

```asm
00000000005a38c0	sub	sp, sp, #0x50
00000000005a38c4	stp	x24, x23, [sp, #0x10]
00000000005a38c8	stp	x22, x21, [sp, #0x20]
00000000005a38cc	stp	x20, x19, [sp, #0x30]
00000000005a38d0	stp	x29, x30, [sp, #0x40]
00000000005a38d4	add	x29, sp, #0x40
00000000005a38d8	mov	x22, x1
00000000005a38dc	mov	x19, x0
00000000005a38e0	mov	x21, x0
00000000005a38e4	ldp	x8, x9, [x21, #0x10]!
00000000005a38e8	sub	x8, x9, x8
00000000005a38ec	lsr	x8, x8, #3
00000000005a38f0	add	x0, x21, #0x18
00000000005a38f4	str	x1, [sp]
00000000005a38f8	str	w8, [sp, #0x8]
00000000005a38fc	mov	x1, sp
00000000005a3900	mov	x2, sp
00000000005a3904	bl	__ZNSt3__16__treeINS_12__value_typeIP8algPointjEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JNS_4pairIS3_jEEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000005a3908	mov	x20, x1
00000000005a390c	tbz	w20, #0x0, 0x5a39b4
00000000005a3910	mov	x0, x19
00000000005a3914	ldr	x9, [x0, #0x20]!
00000000005a3918	ldur	x8, [x0, #-0x8]
00000000005a391c	cmp	x8, x9
00000000005a3920	b.eq	0x5a3930
00000000005a3924	str	x22, [x8], #0x8
00000000005a3928	str	x8, [x19, #0x18]
00000000005a392c	b	0x5a39b4
00000000005a3930	ldr	x9, [x21]
00000000005a3934	sub	x8, x8, x9
00000000005a3938	asr	x23, x8, #3
00000000005a393c	add	x9, x23, #0x1
00000000005a3940	lsr	x10, x9, #61
00000000005a3944	cbnz	x10, 0x5a39d0
00000000005a3948	asr	x10, x8, #2
00000000005a394c	cmp	x10, x9
00000000005a3950	csel	x9, x10, x9, hi
00000000005a3954	mov	x10, #0x7ffffffffffffff8
00000000005a3958	mov	x11, #0x1fffffffffffffff
00000000005a395c	cmp	x8, x10
00000000005a3960	csel	x1, x9, x11, lo
00000000005a3964	cbz	x1, 0x5a3970
00000000005a3968	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP8algPointEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000005a396c	b	0x5a3974
00000000005a3970	mov	x0, #0x0
00000000005a3974	add	x9, x0, x23, lsl #3
00000000005a3978	add	x8, x0, x1, lsl #3
00000000005a397c	mov	x10, x9
00000000005a3980	str	x22, [x10], #0x8
00000000005a3984	ldp	x11, x0, [x19, #0x10]
00000000005a3988	cmp	x0, x11
00000000005a398c	b.eq	0x5a39a4
00000000005a3990	ldr	x12, [x0, #-0x8]!
00000000005a3994	str	x12, [x9, #-0x8]!
00000000005a3998	cmp	x0, x11
00000000005a399c	b.ne	0x5a3990
00000000005a39a0	ldr	x0, [x21]
00000000005a39a4	stp	x9, x10, [x19, #0x10]
00000000005a39a8	str	x8, [x19, #0x20]
00000000005a39ac	cbz	x0, 0x5a39b4
00000000005a39b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005a39b4	and	w0, w20, #0x1
00000000005a39b8	ldp	x29, x30, [sp, #0x40]
00000000005a39bc	ldp	x20, x19, [sp, #0x30]
00000000005a39c0	ldp	x22, x21, [sp, #0x20]
00000000005a39c4	ldp	x24, x23, [sp, #0x10]
00000000005a39c8	add	sp, sp, #0x50
00000000005a39cc	ret
00000000005a39d0	mov	x0, x21
00000000005a39d4	bl	__ZNKSt3__16vectorIP8algPointNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
```

### `algNearestNeighborBruteForce::RemovePoint(algPoint*)`

- **符号原名**：`__ZN28algNearestNeighborBruteForce11RemovePointEP8algPoint`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：61 行

```asm
00000000005a39d8	sub	sp, sp, #0x50
00000000005a39dc	stp	x22, x21, [sp, #0x20]
00000000005a39e0	stp	x20, x19, [sp, #0x30]
00000000005a39e4	stp	x29, x30, [sp, #0x40]
00000000005a39e8	add	x29, sp, #0x40
00000000005a39ec	str	x1, [sp, #0x18]
00000000005a39f0	mov	x8, x0
00000000005a39f4	ldr	x10, [x8, #0x30]!
00000000005a39f8	cbz	x10, 0x5a3a38
00000000005a39fc	mov	x19, x0
00000000005a3a00	sub	x20, x8, #0x8
00000000005a3a04	mov	x9, x8
00000000005a3a08	ldr	x11, [x10, #0x20]
00000000005a3a0c	add	x12, x10, #0x8
00000000005a3a10	cmp	x11, x1
00000000005a3a14	csel	x11, x12, x10, lo
00000000005a3a18	csel	x9, x9, x10, lo
00000000005a3a1c	ldr	x10, [x11]
00000000005a3a20	cbnz	x10, 0x5a3a08
00000000005a3a24	cmp	x9, x8
00000000005a3a28	b.eq	0x5a3a38
00000000005a3a2c	ldr	x8, [x9, #0x20]
00000000005a3a30	cmp	x8, x1
00000000005a3a34	b.ls	0x5a3a50
00000000005a3a38	mov	w0, #0x0
00000000005a3a3c	ldp	x29, x30, [sp, #0x40]
00000000005a3a40	ldp	x20, x19, [sp, #0x30]
00000000005a3a44	ldp	x22, x21, [sp, #0x20]
00000000005a3a48	add	sp, sp, #0x50
00000000005a3a4c	ret
00000000005a3a50	ldr	w21, [x9, #0x28]
00000000005a3a54	add	x1, sp, #0x18
00000000005a3a58	mov	x0, x20
00000000005a3a5c	bl	__ZNSt3__16__treeINS_12__value_typeIP8algPointjEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE14__erase_uniqueIS3_EEmRKT_
00000000005a3a60	ldp	x8, x9, [x19, #0x10]
00000000005a3a64	sub	x10, x9, x8
00000000005a3a68	lsr	x10, x10, #3
00000000005a3a6c	sub	w10, w10, #0x1
00000000005a3a70	cmp	w21, w10
00000000005a3a74	b.hs	0x5a3abc
00000000005a3a78	ldr	x9, [x8, w10, sxtw #3]
00000000005a3a7c	str	x9, [sp, #0x10]
00000000005a3a80	str	x9, [x8, x21, lsl #3]
00000000005a3a84	ldr	x8, [sp, #0x18]
00000000005a3a88	ldr	x9, [x19, #0x10]
00000000005a3a8c	str	x8, [x9, w10, sxtw #3]
00000000005a3a90	add	x1, sp, #0x10
00000000005a3a94	mov	x0, x20
00000000005a3a98	bl	__ZNSt3__16__treeINS_12__value_typeIP8algPointjEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE14__erase_uniqueIS3_EEmRKT_
00000000005a3a9c	ldr	x8, [sp, #0x10]
00000000005a3aa0	str	x8, [sp]
00000000005a3aa4	str	w21, [sp, #0x8]
00000000005a3aa8	mov	x1, sp
00000000005a3aac	mov	x2, sp
00000000005a3ab0	mov	x0, x20
00000000005a3ab4	bl	__ZNSt3__16__treeINS_12__value_typeIP8algPointjEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JNS_4pairIS3_jEEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000005a3ab8	ldr	x9, [x19, #0x18]
00000000005a3abc	sub	x8, x9, #0x8
00000000005a3ac0	str	x8, [x19, #0x18]
00000000005a3ac4	mov	w0, #0x1
00000000005a3ac8	b	0x5a3a3c
```

### `algNearestNeighborBruteForce::FindNearestNeighbor(algPoint*, algPoint*&, double&, bool)`

- **符号原名**：`__ZN28algNearestNeighborBruteForce19FindNearestNeighborEP8algPointRS1_Rdb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：58 行

```asm
00000000005a424c	stp	x26, x25, [sp, #-0x50]!
00000000005a4250	stp	x24, x23, [sp, #0x10]
00000000005a4254	stp	x22, x21, [sp, #0x20]
00000000005a4258	stp	x20, x19, [sp, #0x30]
00000000005a425c	stp	x29, x30, [sp, #0x40]
00000000005a4260	add	x29, sp, #0x40
00000000005a4264	ldr	x24, [x0, #0x8]
00000000005a4268	mov	x8, #0x7fefffffffffffff
00000000005a426c	str	x8, [x3]
00000000005a4270	str	xzr, [x2]
00000000005a4274	ldp	x9, x8, [x0, #0x10]
00000000005a4278	sub	x8, x8, x9
00000000005a427c	lsr	x9, x8, #3
00000000005a4280	cmp	w9, #0x1
00000000005a4284	b.lt	0x5a4308
00000000005a4288	mov	x22, x4
00000000005a428c	mov	x20, x3
00000000005a4290	mov	x19, x2
00000000005a4294	mov	x21, x1
00000000005a4298	mov	x23, x0
00000000005a429c	ubfx	x8, x8, #3, #32
00000000005a42a0	add	x26, x8, #0x1
00000000005a42a4	sub	w8, w26, #0x2
00000000005a42a8	ldr	x9, [x23, #0x10]
00000000005a42ac	ldr	x25, [x9, w8, uxtw #3]
00000000005a42b0	cmp	x25, x21
00000000005a42b4	b.eq	0x5a42e8
00000000005a42b8	ldr	x8, [x25]
00000000005a42bc	ldr	x8, [x8, #0x10]
00000000005a42c0	mov	x0, x25
00000000005a42c4	mov	x1, x21
00000000005a42c8	mov	x2, x24
00000000005a42cc	blr	x8
00000000005a42d0	ldr	d1, [x20]
00000000005a42d4	fcmp	d0, d1
00000000005a42d8	b.pl	0x5a42ec
00000000005a42dc	str	x25, [x19]
00000000005a42e0	str	d0, [x20]
00000000005a42e4	b	0x5a42ec
00000000005a42e8	cbnz	w22, 0x5a4310
00000000005a42ec	sub	x26, x26, #0x1
00000000005a42f0	cmp	x26, #0x1
00000000005a42f4	b.hi	0x5a42a4
00000000005a42f8	ldr	x8, [x19]
00000000005a42fc	cmp	x8, #0x0
00000000005a4300	cset	w0, ne
00000000005a4304	b	0x5a431c
00000000005a4308	mov	w0, #0x0
00000000005a430c	b	0x5a431c
00000000005a4310	str	xzr, [x20]
00000000005a4314	str	x21, [x19]
00000000005a4318	mov	w0, #0x1
00000000005a431c	ldp	x29, x30, [sp, #0x40]
00000000005a4320	ldp	x20, x19, [sp, #0x30]
00000000005a4324	ldp	x22, x21, [sp, #0x20]
00000000005a4328	ldp	x24, x23, [sp, #0x10]
00000000005a432c	ldp	x26, x25, [sp], #0x50
00000000005a4330	ret
```

### `algNearestNeighborBruteForce::~algNearestNeighborBruteForce()`

- **符号原名**：`__ZN28algNearestNeighborBruteForceD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
00000000005a8f10	stp	x20, x19, [sp, #-0x20]!
00000000005a8f14	stp	x29, x30, [sp, #0x10]
00000000005a8f18	add	x29, sp, #0x10
00000000005a8f1c	mov	x19, x0
00000000005a8f20	adrp	x8, 1060 ; 0x9cc000
00000000005a8f24	add	x8, x8, #0xb48
00000000005a8f28	str	x8, [x0], #0x28
00000000005a8f2c	ldr	x1, [x19, #0x30]
00000000005a8f30	bl	__ZNSt3__16__treeINS_12__value_typeIP8algPointjEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000005a8f34	ldr	x0, [x19, #0x10]
00000000005a8f38	cbz	x0, 0x5a8f44
00000000005a8f3c	str	x0, [x19, #0x18]
00000000005a8f40	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005a8f44	mov	x0, x19
00000000005a8f48	ldp	x29, x30, [sp, #0x10]
00000000005a8f4c	ldp	x20, x19, [sp], #0x20
00000000005a8f50	ret
```

### `algNearestNeighborBruteForce::~algNearestNeighborBruteForce()`

- **符号原名**：`__ZN28algNearestNeighborBruteForceD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000005a8c04	stp	x29, x30, [sp, #-0x10]!
00000000005a8c08	mov	x29, sp
00000000005a8c0c	bl	__ZN28algNearestNeighborBruteForceD2Ev
00000000005a8c10	ldp	x29, x30, [sp], #0x10
00000000005a8c14	b	0x889280 ; symbol stub for: __ZdlPv
```

