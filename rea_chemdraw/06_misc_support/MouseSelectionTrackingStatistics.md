# 类反汇编规范：`MouseSelectionTrackingStatistics`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：34

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MouseSelectionTrackingStatistics::MouseSelectionTrackingStatistics()` | 1 | Trivial/Inline |
| `MouseSelectionTrackingStatistics::~MouseSelectionTrackingStatistics()` | 13 | Medium |
| `MouseSelectionTrackingStatistics::MouseSelectionTrackingStatistics()` | 37 | Complex |
| `MouseSelectionTrackingStatistics::SGetModel()` | 3 | Trivial/Inline |
| `MouseSelectionTrackingStatistics::SAddListener(ITrackingStatisticsListener*)` | 13 | Medium |
| `MouseSelectionTrackingStatistics::AddListener(ITrackingStatisticsListener*)` | 12 | Medium |
| `MouseSelectionTrackingStatistics::SRemoveListener(ITrackingStatisticsListener*)` | 4 | Trivial/Inline |
| `MouseSelectionTrackingStatistics::RemoveListener(ITrackingStatisticsListener*)` | 29 | Medium |
| `MouseSelectionTrackingStatistics::SGetValueForPath(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 4 | Trivial/Inline |
| `MouseSelectionTrackingStatistics::GetValueForPath(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 99 | Complex |
| `MouseSelectionTrackingStatistics::SSetSelectionOrigin(SelectionOrigin)` | 4 | Trivial/Inline |
| `MouseSelectionTrackingStatistics::SetSelectionOrigin(SelectionOrigin)` | 180 | Complex |
| `MouseSelectionTrackingStatistics::SUpdate(cs::RectTemplate<double> const&, cs::RectTemplate<double> const&, cs::RectTemplate<double> const&, int, bool)` | 8 | Medium |
| `MouseSelectionTrackingStatistics::Update(cs::RectTemplate<double> const&, cs::RectTemplate<double> const&, cs::RectTemplate<double> const&, int, bool)` | 375 | Complex |
| `MouseSelectionTrackingStatistics::SUpdateSelectionForDocument(DocumentMac const*)` | 44 | Complex |
| `MouseSelectionTrackingStatistics::SClear(bool)` | 4 | Trivial/Inline |
| `MouseSelectionTrackingStatistics::SUpdatePercent(double)` | 3 | Trivial/Inline |
| `MouseSelectionTrackingStatistics::UpdatePercent(double)` | 86 | Complex |
| `MouseSelectionTrackingStatistics::SUpdateAngle(double)` | 3 | Trivial/Inline |
| `MouseSelectionTrackingStatistics::UpdateAngle(double)` | 61 | Complex |
| `MouseSelectionTrackingStatistics::SUpdateDistanceAndAngle(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&)` | 5 | Medium |
| `MouseSelectionTrackingStatistics::UpdateDistanceAndAngle(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&)` | 200 | Complex |
| `MouseSelectionTrackingStatistics::SUpdateSize(int const&, int const&)` | 5 | Medium |
| `MouseSelectionTrackingStatistics::UpdateSize(int const&, int const&)` | 177 | Complex |
| `MouseSelectionTrackingStatistics::Clear(bool)` | 70 | Complex |
| `MouseSelectionTrackingStatistics::SIsHeld()` | 3 | Trivial/Inline |
| `MouseSelectionTrackingStatistics::IsHeld()` | 2 | Trivial/Inline |
| `MouseSelectionTrackingStatistics::SetValueForPath(CDVariant const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 40 | Complex |
| `MouseSelectionTrackingStatistics::CanPathBeHandled(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 236 | Complex |
| `MouseSelectionTrackingStatistics::CommitAValue(CDVariant const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |
| `MouseSelectionTrackingStatistics::UpdateSelectionRectValues()` | 215 | Complex |
| `MouseSelectionTrackingStatistics::NotifyListenersOfChange(std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const&)` | 34 | Complex |
| `MouseSelectionTrackingStatistics::SAddAllPathsToVector(std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>&)` | 742 | Complex |
| `MouseSelectionTrackingStatistics::~MouseSelectionTrackingStatistics()` | 14 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MouseSelectionTrackingStatistics::SAddAllPathsToVector(std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>&)`

- **符号原名**：`__ZN32MouseSelectionTrackingStatistics20SAddAllPathsToVectorERNSt3__16vectorINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS5_IS7_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：742 行

```asm
0000000000271ac4	sub	sp, sp, #0x80
0000000000271ac8	stp	x24, x23, [sp, #0x40]
0000000000271acc	stp	x22, x21, [sp, #0x50]
0000000000271ad0	stp	x20, x19, [sp, #0x60]
0000000000271ad4	stp	x29, x30, [sp, #0x70]
0000000000271ad8	add	x29, sp, #0x70
0000000000271adc	mov	x19, x0
0000000000271ae0	mov	x21, #-0x5555555555555556
0000000000271ae4	movk	x21, #0xaaa, lsl #48
0000000000271ae8	mov	x22, #0x5555555555555555
0000000000271aec	movk	x22, #0x555, lsl #48
0000000000271af0	adrp	x1, 950 ; 0x627000
0000000000271af4	add	x1, x1, #0xfc4 ; literal pool for: "tracking.cursorX"
0000000000271af8	mov	x0, sp
0000000000271afc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000271b00	mov	x23, x19
0000000000271b04	ldr	x8, [x23, #0x8]!
0000000000271b08	mov	x20, x23
0000000000271b0c	ldr	x9, [x20, #0x8]!
0000000000271b10	cmp	x8, x9
0000000000271b14	b.hs	0x271b30
0000000000271b18	ldr	q0, [sp]
0000000000271b1c	ldr	x9, [sp, #0x10]
0000000000271b20	str	x9, [x8, #0x10]
0000000000271b24	str	q0, [x8], #0x18
0000000000271b28	str	x8, [x23]
0000000000271b2c	b	0x271be4
0000000000271b30	ldr	x10, [x19]
0000000000271b34	sub	x8, x8, x10
0000000000271b38	asr	x8, x8, #3
0000000000271b3c	mov	x11, #-0x5555555555555556
0000000000271b40	movk	x11, #0xaaab
0000000000271b44	mul	x24, x8, x11
0000000000271b48	add	x8, x24, #0x1
0000000000271b4c	cmp	x8, x21
0000000000271b50	b.hi	0x27255c
0000000000271b54	sub	x9, x9, x10
0000000000271b58	asr	x9, x9, #3
0000000000271b5c	mul	x9, x9, x11
0000000000271b60	lsl	x10, x9, #1
0000000000271b64	cmp	x10, x8
0000000000271b68	csel	x8, x10, x8, hi
0000000000271b6c	cmp	x9, x22
0000000000271b70	csel	x1, x8, x21, lo
0000000000271b74	str	x20, [sp, #0x38]
0000000000271b78	cbz	x1, 0x271b88
0000000000271b7c	mov	x0, x20
0000000000271b80	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
0000000000271b84	b	0x271b8c
0000000000271b88	mov	x0, #0x0
0000000000271b8c	mov	w8, #0x18
0000000000271b90	madd	x9, x24, x8, x0
0000000000271b94	stp	x0, x9, [sp, #0x18]
0000000000271b98	madd	x8, x1, x8, x0
0000000000271b9c	str	x8, [sp, #0x30]
0000000000271ba0	ldr	q0, [sp]
0000000000271ba4	ldr	x8, [sp, #0x10]
0000000000271ba8	str	x8, [x9, #0x10]
0000000000271bac	str	q0, [x9]
0000000000271bb0	stp	xzr, xzr, [sp, #0x8]
0000000000271bb4	str	xzr, [sp]
0000000000271bb8	add	x8, x9, #0x18
0000000000271bbc	str	x8, [sp, #0x28]
0000000000271bc0	add	x1, sp, #0x18
0000000000271bc4	mov	x0, x19
0000000000271bc8	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS6_RS7_EE
0000000000271bcc	add	x0, sp, #0x18
0000000000271bd0	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
0000000000271bd4	ldrsb	w8, [sp, #0x17]
0000000000271bd8	tbz	w8, #0x1f, 0x271be4
0000000000271bdc	ldr	x0, [sp]
0000000000271be0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000271be4	adrp	x1, 950 ; 0x627000
0000000000271be8	add	x1, x1, #0xfd5 ; literal pool for: "tracking.cursorY"
0000000000271bec	mov	x0, sp
0000000000271bf0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000271bf4	ldr	x9, [x23]
0000000000271bf8	ldr	x8, [x20]
0000000000271bfc	cmp	x9, x8
0000000000271c00	b.hs	0x271c20
0000000000271c04	ldr	q0, [sp]
0000000000271c08	ldr	x8, [sp, #0x10]
0000000000271c0c	str	x8, [x9, #0x10]
0000000000271c10	str	q0, [x9]
0000000000271c14	add	x8, x9, #0x18
0000000000271c18	str	x8, [x23]
0000000000271c1c	b	0x271cd4
0000000000271c20	ldr	x10, [x19]
0000000000271c24	sub	x9, x9, x10
0000000000271c28	asr	x9, x9, #3
0000000000271c2c	mov	x11, #-0x5555555555555556
0000000000271c30	movk	x11, #0xaaab
0000000000271c34	mul	x24, x9, x11
0000000000271c38	add	x9, x24, #0x1
0000000000271c3c	cmp	x9, x21
0000000000271c40	b.hi	0x272568
0000000000271c44	sub	x8, x8, x10
0000000000271c48	asr	x8, x8, #3
0000000000271c4c	mul	x8, x8, x11
0000000000271c50	lsl	x10, x8, #1
0000000000271c54	cmp	x10, x9
0000000000271c58	csel	x9, x10, x9, hi
0000000000271c5c	cmp	x8, x22
0000000000271c60	csel	x1, x9, x21, lo
0000000000271c64	str	x20, [sp, #0x38]
0000000000271c68	cbz	x1, 0x271c78
0000000000271c6c	mov	x0, x20
0000000000271c70	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
0000000000271c74	b	0x271c7c
0000000000271c78	mov	x0, #0x0
0000000000271c7c	mov	w8, #0x18
0000000000271c80	madd	x9, x24, x8, x0
0000000000271c84	stp	x0, x9, [sp, #0x18]
0000000000271c88	madd	x8, x1, x8, x0
0000000000271c8c	str	x8, [sp, #0x30]
0000000000271c90	ldr	q0, [sp]
0000000000271c94	ldr	x8, [sp, #0x10]
0000000000271c98	str	x8, [x9, #0x10]
0000000000271c9c	str	q0, [x9]
0000000000271ca0	stp	xzr, xzr, [sp, #0x8]
0000000000271ca4	str	xzr, [sp]
0000000000271ca8	add	x8, x9, #0x18
0000000000271cac	str	x8, [sp, #0x28]
0000000000271cb0	add	x1, sp, #0x18
0000000000271cb4	mov	x0, x19
0000000000271cb8	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS6_RS7_EE
0000000000271cbc	add	x0, sp, #0x18
0000000000271cc0	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
0000000000271cc4	ldrsb	w8, [sp, #0x17]
0000000000271cc8	tbz	w8, #0x1f, 0x271cd4
0000000000271ccc	ldr	x0, [sp]
0000000000271cd0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000271cd4	adrp	x1, 950 ; 0x627000
0000000000271cd8	add	x1, x1, #0xfe6 ; literal pool for: "tracking.cursorDeltaX"
0000000000271cdc	mov	x0, sp
0000000000271ce0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000271ce4	ldr	x9, [x23]
0000000000271ce8	ldr	x8, [x20]
0000000000271cec	cmp	x9, x8
0000000000271cf0	b.hs	0x271d10
0000000000271cf4	ldr	q0, [sp]
0000000000271cf8	ldr	x8, [sp, #0x10]
0000000000271cfc	str	x8, [x9, #0x10]
0000000000271d00	str	q0, [x9]
0000000000271d04	add	x8, x9, #0x18
0000000000271d08	str	x8, [x23]
0000000000271d0c	b	0x271dc4
0000000000271d10	ldr	x10, [x19]
0000000000271d14	sub	x9, x9, x10
0000000000271d18	asr	x9, x9, #3
0000000000271d1c	mov	x11, #-0x5555555555555556
0000000000271d20	movk	x11, #0xaaab
0000000000271d24	mul	x24, x9, x11
0000000000271d28	add	x9, x24, #0x1
0000000000271d2c	cmp	x9, x21
0000000000271d30	b.hi	0x272574
0000000000271d34	sub	x8, x8, x10
0000000000271d38	asr	x8, x8, #3
0000000000271d3c	mul	x8, x8, x11
0000000000271d40	lsl	x10, x8, #1
0000000000271d44	cmp	x10, x9
0000000000271d48	csel	x9, x10, x9, hi
0000000000271d4c	cmp	x8, x22
0000000000271d50	csel	x1, x9, x21, lo
0000000000271d54	str	x20, [sp, #0x38]
0000000000271d58	cbz	x1, 0x271d68
0000000000271d5c	mov	x0, x20
0000000000271d60	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
0000000000271d64	b	0x271d6c
0000000000271d68	mov	x0, #0x0
0000000000271d6c	mov	w8, #0x18
0000000000271d70	madd	x9, x24, x8, x0
0000000000271d74	stp	x0, x9, [sp, #0x18]
0000000000271d78	madd	x8, x1, x8, x0
0000000000271d7c	str	x8, [sp, #0x30]
0000000000271d80	ldr	q0, [sp]
0000000000271d84	ldr	x8, [sp, #0x10]
0000000000271d88	str	x8, [x9, #0x10]
0000000000271d8c	str	q0, [x9]
0000000000271d90	stp	xzr, xzr, [sp, #0x8]
0000000000271d94	str	xzr, [sp]
0000000000271d98	add	x8, x9, #0x18
0000000000271d9c	str	x8, [sp, #0x28]
0000000000271da0	add	x1, sp, #0x18
0000000000271da4	mov	x0, x19
0000000000271da8	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS6_RS7_EE
0000000000271dac	add	x0, sp, #0x18
0000000000271db0	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
0000000000271db4	ldrsb	w8, [sp, #0x17]
0000000000271db8	tbz	w8, #0x1f, 0x271dc4
0000000000271dbc	ldr	x0, [sp]
0000000000271dc0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000271dc4	adrp	x1, 950 ; 0x627000
0000000000271dc8	add	x1, x1, #0xffc ; literal pool for: "tracking.cursorDeltaY"
0000000000271dcc	mov	x0, sp
0000000000271dd0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000271dd4	ldr	x9, [x23]
0000000000271dd8	ldr	x8, [x20]
0000000000271ddc	cmp	x9, x8
0000000000271de0	b.hs	0x271e00
0000000000271de4	ldr	q0, [sp]
0000000000271de8	ldr	x8, [sp, #0x10]
0000000000271dec	str	x8, [x9, #0x10]
0000000000271df0	str	q0, [x9]
0000000000271df4	add	x8, x9, #0x18
0000000000271df8	str	x8, [x23]
0000000000271dfc	b	0x271eb4
0000000000271e00	ldr	x10, [x19]
0000000000271e04	sub	x9, x9, x10
0000000000271e08	asr	x9, x9, #3
0000000000271e0c	mov	x11, #-0x5555555555555556
0000000000271e10	movk	x11, #0xaaab
0000000000271e14	mul	x24, x9, x11
0000000000271e18	add	x9, x24, #0x1
0000000000271e1c	cmp	x9, x21
0000000000271e20	b.hi	0x272580
0000000000271e24	sub	x8, x8, x10
0000000000271e28	asr	x8, x8, #3
0000000000271e2c	mul	x8, x8, x11
0000000000271e30	lsl	x10, x8, #1
0000000000271e34	cmp	x10, x9
0000000000271e38	csel	x9, x10, x9, hi
0000000000271e3c	cmp	x8, x22
0000000000271e40	csel	x1, x9, x21, lo
0000000000271e44	str	x20, [sp, #0x38]
0000000000271e48	cbz	x1, 0x271e58
0000000000271e4c	mov	x0, x20
0000000000271e50	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
0000000000271e54	b	0x271e5c
0000000000271e58	mov	x0, #0x0
0000000000271e5c	mov	w8, #0x18
0000000000271e60	madd	x9, x24, x8, x0
0000000000271e64	stp	x0, x9, [sp, #0x18]
0000000000271e68	madd	x8, x1, x8, x0
0000000000271e6c	str	x8, [sp, #0x30]
0000000000271e70	ldr	q0, [sp]
0000000000271e74	ldr	x8, [sp, #0x10]
0000000000271e78	str	x8, [x9, #0x10]
0000000000271e7c	str	q0, [x9]
0000000000271e80	stp	xzr, xzr, [sp, #0x8]
0000000000271e84	str	xzr, [sp]
0000000000271e88	add	x8, x9, #0x18
0000000000271e8c	str	x8, [sp, #0x28]
0000000000271e90	add	x1, sp, #0x18
0000000000271e94	mov	x0, x19
0000000000271e98	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS6_RS7_EE
0000000000271e9c	add	x0, sp, #0x18
0000000000271ea0	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
0000000000271ea4	ldrsb	w8, [sp, #0x17]
0000000000271ea8	tbz	w8, #0x1f, 0x271eb4
; ... (truncated 492 instructions)
```

### `MouseSelectionTrackingStatistics::Update(cs::RectTemplate<double> const&, cs::RectTemplate<double> const&, cs::RectTemplate<double> const&, int, bool)`

- **符号原名**：`__ZN32MouseSelectionTrackingStatistics6UpdateERKN2cs12RectTemplateIdEES4_S4_ib`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：375 行

```asm
0000000000270250	sub	sp, sp, #0x1d0
0000000000270254	stp	x28, x27, [sp, #0x180]
0000000000270258	stp	x24, x23, [sp, #0x190]
000000000027025c	stp	x22, x21, [sp, #0x1a0]
0000000000270260	stp	x20, x19, [sp, #0x1b0]
0000000000270264	stp	x29, x30, [sp, #0x1c0]
0000000000270268	add	x29, sp, #0x1c0
000000000027026c	mov	x22, x4
0000000000270270	mov	x23, x3
0000000000270274	mov	x21, x2
0000000000270278	mov	x20, x1
000000000027027c	mov	x19, x0
0000000000270280	ldrb	w24, [x0, #0x70]
0000000000270284	bl	0x5747f8 ; symbol stub for: __ZN7TimeRec11CurrentTimeEv
0000000000270288	cbz	w24, 0x270294
000000000027028c	str	d0, [x19, #0x78]
0000000000270290	b	0x2702a0
0000000000270294	ldr	d1, [x19, #0x78]
0000000000270298	fcmp	d0, d1
000000000027029c	b.mi	0x2706a4
00000000002702a0	strb	wzr, [x19, #0x70]
00000000002702a4	stp	xzr, xzr, [x29, #-0x58]
00000000002702a8	stur	xzr, [x29, #-0x48]
00000000002702ac	sub	x0, x29, #0xa0
00000000002702b0	bl	__ZN9CDVariantC1Ev
00000000002702b4	sub	x0, x29, #0x58
00000000002702b8	bl	__ZN32MouseSelectionTrackingStatistics20SAddAllPathsToVectorERNSt3__16vectorINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS5_IS7_EEEE
00000000002702bc	adrp	x1, 951 ; 0x627000
00000000002702c0	add	x1, x1, #0xfc4 ; literal pool for: "tracking.cursorX"
00000000002702c4	sub	x0, x29, #0xb8
00000000002702c8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002702cc	adrp	x1, 951 ; 0x627000
00000000002702d0	add	x1, x1, #0xfd5 ; literal pool for: "tracking.cursorY"
00000000002702d4	sub	x0, x29, #0xd0
00000000002702d8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002702dc	tbnz	w22, #0x0, 0x270314
00000000002702e0	ldr	x8, [x19]
00000000002702e4	ldr	x8, [x8, #0x38]
00000000002702e8	sub	x1, x29, #0xa0
00000000002702ec	sub	x2, x29, #0xb8
00000000002702f0	mov	x0, x19
00000000002702f4	blr	x8
00000000002702f8	ldr	x8, [x19]
00000000002702fc	ldr	x8, [x8, #0x38]
0000000000270300	sub	x1, x29, #0xa0
0000000000270304	sub	x2, x29, #0xd0
0000000000270308	mov	x0, x19
000000000027030c	blr	x8
0000000000270310	b	0x27036c
0000000000270314	ldr	d0, [x20, #0x8]
0000000000270318	add	x0, sp, #0xa8
000000000027031c	bl	__ZN9CDVariantC1Ed
0000000000270320	ldr	d0, [x20]
0000000000270324	add	x0, sp, #0x60
0000000000270328	bl	__ZN9CDVariantC1Ed
000000000027032c	ldr	x8, [x19]
0000000000270330	ldr	x8, [x8, #0x38]
0000000000270334	add	x1, sp, #0xa8
0000000000270338	sub	x2, x29, #0xb8
000000000027033c	mov	x0, x19
0000000000270340	blr	x8
0000000000270344	ldr	x8, [x19]
0000000000270348	ldr	x8, [x8, #0x38]
000000000027034c	add	x1, sp, #0x60
0000000000270350	sub	x2, x29, #0xd0
0000000000270354	mov	x0, x19
0000000000270358	blr	x8
000000000027035c	add	x0, sp, #0x60
0000000000270360	bl	__ZN9CDVariantD1Ev
0000000000270364	add	x0, sp, #0xa8
0000000000270368	bl	__ZN9CDVariantD1Ev
000000000027036c	adrp	x1, 951 ; 0x627000
0000000000270370	add	x1, x1, #0xfe6 ; literal pool for: "tracking.cursorDeltaX"
0000000000270374	add	x0, sp, #0x48
0000000000270378	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000027037c	adrp	x1, 951 ; 0x627000
0000000000270380	add	x1, x1, #0xffc ; literal pool for: "tracking.cursorDeltaY"
0000000000270384	add	x0, sp, #0x30
0000000000270388	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000027038c	tbnz	w22, #0x1, 0x2703c4
0000000000270390	ldr	x8, [x19]
0000000000270394	ldr	x8, [x8, #0x38]
0000000000270398	sub	x1, x29, #0xa0
000000000027039c	add	x2, sp, #0x48
00000000002703a0	mov	x0, x19
00000000002703a4	blr	x8
00000000002703a8	ldr	x8, [x19]
00000000002703ac	ldr	x8, [x8, #0x38]
00000000002703b0	sub	x1, x29, #0xa0
00000000002703b4	add	x2, sp, #0x30
00000000002703b8	mov	x0, x19
00000000002703bc	blr	x8
00000000002703c0	b	0x27042c
00000000002703c4	ldr	d0, [x20, #0x18]
00000000002703c8	ldr	d1, [x20, #0x8]
00000000002703cc	fsub	d0, d0, d1
00000000002703d0	add	x0, sp, #0xa8
00000000002703d4	bl	__ZN9CDVariantC1Ed
00000000002703d8	ldr	d0, [x20, #0x10]
00000000002703dc	ldr	d1, [x20]
00000000002703e0	fsub	d0, d0, d1
00000000002703e4	add	x0, sp, #0x60
00000000002703e8	bl	__ZN9CDVariantC1Ed
00000000002703ec	ldr	x8, [x19]
00000000002703f0	ldr	x8, [x8, #0x38]
00000000002703f4	add	x1, sp, #0xa8
00000000002703f8	add	x2, sp, #0x48
00000000002703fc	mov	x0, x19
0000000000270400	blr	x8
0000000000270404	ldr	x8, [x19]
0000000000270408	ldr	x8, [x8, #0x38]
000000000027040c	add	x1, sp, #0x60
0000000000270410	add	x2, sp, #0x30
0000000000270414	mov	x0, x19
0000000000270418	blr	x8
000000000027041c	add	x0, sp, #0x60
0000000000270420	bl	__ZN9CDVariantD1Ev
0000000000270424	add	x0, sp, #0xa8
0000000000270428	bl	__ZN9CDVariantD1Ev
000000000027042c	ldp	q0, q1, [x23]
0000000000270430	stp	q0, q1, [x19, #0x80]
0000000000270434	mov	x0, x19
0000000000270438	bl	__ZN32MouseSelectionTrackingStatistics25UpdateSelectionRectValuesEv
000000000027043c	adrp	x1, 952 ; 0x628000
0000000000270440	add	x1, x1, #0x12 ; literal pool for: "tracking.trackingAngle"
0000000000270444	add	x0, sp, #0x60
0000000000270448	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000027044c	tbnz	w22, #0x2, 0x27046c
0000000000270450	ldr	x8, [x19]
0000000000270454	ldr	x8, [x8, #0x38]
0000000000270458	sub	x1, x29, #0xa0
000000000027045c	add	x2, sp, #0x60
0000000000270460	mov	x0, x19
0000000000270464	blr	x8
0000000000270468	b	0x2704a8
000000000027046c	ldp	d0, d1, [x20, #0x10]
0000000000270470	ldp	d2, d3, [x20]
0000000000270474	fsub	d0, d0, d2
0000000000270478	fsub	d1, d1, d3
000000000027047c	bl	0x575b54 ; symbol stub for: _atan2
0000000000270480	add	x0, sp, #0xa8
0000000000270484	bl	__ZN9CDVariantC1Ed
0000000000270488	ldr	x8, [x19]
000000000027048c	ldr	x8, [x8, #0x38]
0000000000270490	add	x1, sp, #0xa8
0000000000270494	add	x2, sp, #0x60
0000000000270498	mov	x0, x19
000000000027049c	blr	x8
00000000002704a0	add	x0, sp, #0xa8
00000000002704a4	bl	__ZN9CDVariantD1Ev
00000000002704a8	adrp	x1, 952 ; 0x628000
00000000002704ac	add	x1, x1, #0x29 ; literal pool for: "tracking.trackingDelta"
00000000002704b0	add	x0, sp, #0x18
00000000002704b4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002704b8	tbnz	w22, #0x3, 0x2704d8
00000000002704bc	ldr	x8, [x19]
00000000002704c0	ldr	x8, [x8, #0x38]
00000000002704c4	sub	x1, x29, #0xa0
00000000002704c8	add	x2, sp, #0x18
00000000002704cc	mov	x0, x19
00000000002704d0	blr	x8
00000000002704d4	b	0x27053c
00000000002704d8	ldp	d1, d0, [x20]
00000000002704dc	ldp	d3, d2, [x20, #0x10]
00000000002704e0	fcmp	d0, d2
00000000002704e4	b.ne	0x2704f0
00000000002704e8	fabd	d0, d1, d3
00000000002704ec	b	0x270514
00000000002704f0	fcmp	d1, d3
00000000002704f4	b.ne	0x270500
00000000002704f8	fabd	d0, d0, d2
00000000002704fc	b	0x270514
0000000000270500	fsub	d0, d2, d0
0000000000270504	fsub	d1, d3, d1
0000000000270508	fmul	d1, d1, d1
000000000027050c	fmadd	d0, d0, d0, d1
0000000000270510	fsqrt	d0, d0
0000000000270514	add	x0, sp, #0xa8
0000000000270518	bl	__ZN9CDVariantC1Ed
000000000027051c	ldr	x8, [x19]
0000000000270520	ldr	x8, [x8, #0x38]
0000000000270524	add	x1, sp, #0xa8
0000000000270528	add	x2, sp, #0x18
000000000027052c	mov	x0, x19
0000000000270530	blr	x8
0000000000270534	add	x0, sp, #0xa8
0000000000270538	bl	__ZN9CDVariantD1Ev
000000000027053c	adrp	x1, 952 ; 0x628000
0000000000270540	add	x1, x1, #0x40 ; literal pool for: "tracking.resizeFraction"
0000000000270544	mov	x0, sp
0000000000270548	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000027054c	tbnz	w22, #0x4, 0x27056c
0000000000270550	ldr	x8, [x19]
0000000000270554	ldr	x8, [x8, #0x38]
0000000000270558	sub	x1, x29, #0xa0
000000000027055c	mov	x2, sp
0000000000270560	mov	x0, x19
0000000000270564	blr	x8
0000000000270568	b	0x270610
000000000027056c	ldp	d1, d0, [x21]
0000000000270570	ldp	d3, d2, [x21, #0x10]
0000000000270574	fcmp	d0, d2
0000000000270578	b.ne	0x270584
000000000027057c	fabd	d0, d1, d3
0000000000270580	b	0x2705a8
0000000000270584	fcmp	d1, d3
0000000000270588	b.ne	0x270594
000000000027058c	fabd	d0, d0, d2
0000000000270590	b	0x2705a8
0000000000270594	fsub	d0, d2, d0
0000000000270598	fsub	d1, d3, d1
000000000027059c	fmul	d1, d1, d1
00000000002705a0	fmadd	d0, d0, d0, d1
00000000002705a4	fsqrt	d0, d0
00000000002705a8	ldp	d2, d1, [x20]
00000000002705ac	ldp	d4, d3, [x20, #0x10]
00000000002705b0	fcmp	d1, d3
00000000002705b4	b.ne	0x2705c0
00000000002705b8	fabd	d1, d2, d4
00000000002705bc	b	0x2705e4
00000000002705c0	fcmp	d2, d4
00000000002705c4	b.ne	0x2705d0
00000000002705c8	fabd	d1, d1, d3
00000000002705cc	b	0x2705e4
00000000002705d0	fsub	d1, d3, d1
00000000002705d4	fsub	d2, d4, d2
00000000002705d8	fmul	d2, d2, d2
00000000002705dc	fmadd	d1, d1, d1, d2
00000000002705e0	fsqrt	d1, d1
00000000002705e4	fdiv	d0, d0, d1
00000000002705e8	add	x0, sp, #0xa8
00000000002705ec	bl	__ZN9CDVariantC1Ed
00000000002705f0	ldr	x8, [x19]
00000000002705f4	ldr	x8, [x8, #0x38]
00000000002705f8	add	x1, sp, #0xa8
00000000002705fc	mov	x2, sp
0000000000270600	mov	x0, x19
0000000000270604	blr	x8
0000000000270608	add	x0, sp, #0xa8
000000000027060c	bl	__ZN9CDVariantD1Ev
0000000000270610	sub	x1, x29, #0x58
0000000000270614	mov	x0, x19
0000000000270618	bl	__ZN32MouseSelectionTrackingStatistics23NotifyListenersOfChangeERKNSt3__16vectorINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS5_IS7_EEEE
000000000027061c	ldrsb	w8, [sp, #0x17]
0000000000270620	tbz	w8, #0x1f, 0x27062c
0000000000270624	ldr	x0, [sp]
0000000000270628	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000027062c	ldrsb	w8, [sp, #0x2f]
0000000000270630	tbz	w8, #0x1f, 0x27063c
0000000000270634	ldr	x0, [sp, #0x18]
; ... (truncated 125 instructions)
```

### `MouseSelectionTrackingStatistics::CanPathBeHandled(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK32MouseSelectionTrackingStatistics16CanPathBeHandledERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：236 行

```asm
0000000000271328	sub	sp, sp, #0x60
000000000027132c	stp	x22, x21, [sp, #0x30]
0000000000271330	stp	x20, x19, [sp, #0x40]
0000000000271334	stp	x29, x30, [sp, #0x50]
0000000000271338	add	x29, sp, #0x50
000000000027133c	mov	x19, x1
0000000000271340	mov	x20, x0
0000000000271344	add	x8, sp, #0x18
0000000000271348	mov	x0, x1
000000000027134c	bl	__ZN15DialogModelBase12SGetPathRootERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000271350	ldrsb	w8, [sp, #0x2f]
0000000000271354	tbnz	w8, #0x1f, 0x271368
0000000000271358	cmp	w8, #0x8
000000000027135c	b.ne	0x271394
0000000000271360	add	x8, sp, #0x18
0000000000271364	b	0x271378
0000000000271368	ldr	x8, [sp, #0x20]
000000000027136c	cmp	x8, #0x8
0000000000271370	b.ne	0x271394
0000000000271374	ldr	x8, [sp, #0x18]
0000000000271378	ldr	x8, [x8]
000000000027137c	mov	x9, #0x7274
0000000000271380	movk	x9, #0x6361, lsl #16
0000000000271384	movk	x9, #0x696b, lsl #32
0000000000271388	movk	x9, #0x676e, lsl #48
000000000027138c	cmp	x8, x9
0000000000271390	b.eq	0x271404
0000000000271394	ldrsb	w9, [x19, #0x17]
0000000000271398	tbnz	w9, #0x1f, 0x2713ac
000000000027139c	mov	x8, x19
00000000002713a0	cmp	w9, #0x10
00000000002713a4	b.eq	0x2713bc
00000000002713a8	b	0x2713f0
00000000002713ac	ldr	x8, [x19, #0x8]
00000000002713b0	cmp	x8, #0x10
00000000002713b4	b.ne	0x2713f0
00000000002713b8	ldr	x8, [x19]
00000000002713bc	mov	x9, #0x7270
00000000002713c0	movk	x9, #0x6665, lsl #16
00000000002713c4	movk	x9, #0x2e73, lsl #32
00000000002713c8	movk	x9, #0x6e69, lsl #48
00000000002713cc	ldp	x10, x8, [x8]
00000000002713d0	eor	x9, x10, x9
00000000002713d4	mov	x10, #0x6f66
00000000002713d8	movk	x10, #0x724f, lsl #16
00000000002713dc	movk	x10, #0x6769, lsl #32
00000000002713e0	movk	x10, #0x6e69, lsl #48
00000000002713e4	eor	x8, x8, x10
00000000002713e8	orr	x8, x9, x8
00000000002713ec	cbz	x8, 0x27168c
00000000002713f0	mov	x0, x20
00000000002713f4	mov	x1, x19
00000000002713f8	bl	__ZNK15DialogModelBase16CanPathBeHandledERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002713fc	mov	x19, x0
0000000000271400	b	0x271690
0000000000271404	mov	x8, sp
0000000000271408	mov	x0, x19
000000000027140c	bl	__ZN15DialogModelBase16SGetPathTerminusERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000271410	ldrsb	w9, [sp, #0x17]
0000000000271414	and	w8, w9, #0xff
0000000000271418	tbnz	w9, #0x1f, 0x271498
000000000027141c	cmp	w8, #0x7
0000000000271420	b.eq	0x2715b0
0000000000271424	cmp	w8, #0xa
0000000000271428	b.eq	0x27156c
000000000027142c	cmp	w8, #0xc
0000000000271430	b.ne	0x2715f8
0000000000271434	mov	x9, #0x7563
0000000000271438	movk	x9, #0x7372, lsl #16
000000000027143c	movk	x9, #0x726f, lsl #32
0000000000271440	movk	x9, #0x6544, lsl #48
0000000000271444	ldr	x10, [sp]
0000000000271448	eor	x10, x10, x9
000000000027144c	ldr	w11, [sp, #0x8]
0000000000271450	mov	w12, #0x746c
0000000000271454	movk	w12, #0x5861, lsl #16
0000000000271458	eor	x11, x11, x12
000000000027145c	orr	x10, x10, x11
0000000000271460	cbz	x10, 0x271674
0000000000271464	cmp	w8, #0xa
0000000000271468	b.eq	0x27156c
000000000027146c	cmp	w8, #0xc
0000000000271470	b.ne	0x2715f8
0000000000271474	ldr	x8, [sp]
0000000000271478	eor	x8, x8, x9
000000000027147c	ldr	w9, [sp, #0x8]
0000000000271480	mov	w10, #0x746c
0000000000271484	movk	w10, #0x5961, lsl #16
0000000000271488	eor	x9, x9, x10
000000000027148c	orr	x8, x8, x9
0000000000271490	cbnz	x8, 0x2715f8
0000000000271494	b	0x271674
0000000000271498	ldr	x9, [sp, #0x8]
000000000027149c	cmp	x9, #0x7
00000000002714a0	b.ne	0x2714f4
00000000002714a4	mov	w9, #0x7563
00000000002714a8	movk	w9, #0x7372, lsl #16
00000000002714ac	ldr	x10, [sp]
00000000002714b0	ldr	w11, [x10]
00000000002714b4	eor	w11, w11, w9
00000000002714b8	ldur	w12, [x10, #0x3]
00000000002714bc	mov	w13, #0x6f73
00000000002714c0	movk	w13, #0x5872, lsl #16
00000000002714c4	eor	w12, w12, w13
00000000002714c8	orr	w11, w11, w12
00000000002714cc	cbz	w11, 0x271674
00000000002714d0	ldr	w11, [x10]
00000000002714d4	eor	w9, w11, w9
00000000002714d8	ldur	w10, [x10, #0x3]
00000000002714dc	mov	w11, #0x6f73
00000000002714e0	movk	w11, #0x5972, lsl #16
00000000002714e4	eor	w10, w10, w11
00000000002714e8	orr	w9, w9, w10
00000000002714ec	cbz	w9, 0x271674
00000000002714f0	ldr	x9, [sp, #0x8]
00000000002714f4	cmp	x9, #0xc
00000000002714f8	b.ne	0x271574
00000000002714fc	mov	x10, #0x7563
0000000000271500	movk	x10, #0x7372, lsl #16
0000000000271504	movk	x10, #0x726f, lsl #32
0000000000271508	movk	x10, #0x6544, lsl #48
000000000027150c	ldr	x9, [sp]
0000000000271510	ldr	x11, [x9]
0000000000271514	eor	x11, x11, x10
0000000000271518	ldr	w9, [x9, #0x8]
000000000027151c	mov	w12, #0x746c
0000000000271520	movk	w12, #0x5861, lsl #16
0000000000271524	eor	x9, x9, x12
0000000000271528	orr	x9, x11, x9
000000000027152c	cbz	x9, 0x271674
0000000000271530	ldr	x9, [sp, #0x8]
0000000000271534	cmp	x9, #0xc
0000000000271538	b.ne	0x271574
000000000027153c	ldr	x11, [sp]
0000000000271540	ldr	x12, [x11]
0000000000271544	eor	x10, x12, x10
0000000000271548	ldr	w11, [x11, #0x8]
000000000027154c	mov	w12, #0x746c
0000000000271550	movk	w12, #0x5961, lsl #16
0000000000271554	eor	x11, x11, x12
0000000000271558	orr	x10, x10, x11
000000000027155c	cbz	x10, 0x271674
0000000000271560	tbnz	w8, #0x7, 0x271574
0000000000271564	cmp	w8, #0xa
0000000000271568	b.ne	0x2715f8
000000000027156c	mov	x8, sp
0000000000271570	b	0x271580
0000000000271574	cmp	x9, #0xa
0000000000271578	b.ne	0x2715f8
000000000027157c	ldr	x8, [sp]
0000000000271580	ldr	x9, [x8]
0000000000271584	mov	x10, #0x6573
0000000000271588	movk	x10, #0x656c, lsl #16
000000000027158c	movk	x10, #0x7463, lsl #32
0000000000271590	movk	x10, #0x6f69, lsl #48
0000000000271594	eor	x9, x9, x10
0000000000271598	ldrh	w8, [x8, #0x8]
000000000027159c	mov	w10, #0x586e
00000000002715a0	eor	x8, x8, x10
00000000002715a4	orr	x8, x9, x8
00000000002715a8	cbnz	x8, 0x2715f8
00000000002715ac	b	0x271674
00000000002715b0	mov	w8, #0x7563
00000000002715b4	movk	w8, #0x7372, lsl #16
00000000002715b8	ldr	w9, [sp]
00000000002715bc	eor	w9, w9, w8
00000000002715c0	ldur	w10, [sp, #0x3]
00000000002715c4	mov	w11, #0x6f73
00000000002715c8	movk	w11, #0x5872, lsl #16
00000000002715cc	eor	w10, w10, w11
00000000002715d0	orr	w9, w9, w10
00000000002715d4	cbz	w9, 0x271674
00000000002715d8	ldr	w9, [sp]
00000000002715dc	eor	w8, w9, w8
00000000002715e0	ldur	w9, [sp, #0x3]
00000000002715e4	mov	w10, #0x6f73
00000000002715e8	movk	w10, #0x5972, lsl #16
00000000002715ec	eor	w9, w9, w10
00000000002715f0	orr	w8, w8, w9
00000000002715f4	cbz	w8, 0x271674
00000000002715f8	adrp	x1, 950 ; 0x627000
00000000002715fc	add	x1, x1, #0xf16 ; literal pool for: "selectionY"
0000000000271600	mov	x0, sp
0000000000271604	bl	__ZNSt3__1neB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
0000000000271608	cbz	w0, 0x271674
000000000027160c	adrp	x1, 950 ; 0x627000
0000000000271610	add	x1, x1, #0xf21 ; literal pool for: "selectionWidth"
0000000000271614	mov	x0, sp
0000000000271618	bl	__ZNSt3__1neB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
000000000027161c	cbz	w0, 0x271674
0000000000271620	adrp	x1, 950 ; 0x627000
0000000000271624	add	x1, x1, #0xf30 ; literal pool for: "selectionHeight"
0000000000271628	mov	x0, sp
000000000027162c	bl	__ZNSt3__1neB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
0000000000271630	cbz	w0, 0x271674
0000000000271634	adrp	x1, 950 ; 0x627000
0000000000271638	add	x1, x1, #0xf40 ; literal pool for: "trackingAngle"
000000000027163c	mov	x0, sp
0000000000271640	bl	__ZNSt3__1neB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
0000000000271644	cbz	w0, 0x271674
0000000000271648	adrp	x1, 950 ; 0x627000
000000000027164c	add	x1, x1, #0xf4e ; literal pool for: "trackingDelta"
0000000000271650	mov	x0, sp
0000000000271654	bl	__ZNSt3__1neB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
0000000000271658	cbz	w0, 0x271674
000000000027165c	adrp	x1, 950 ; 0x627000
0000000000271660	add	x1, x1, #0xf5c ; literal pool for: "resizeFraction"
0000000000271664	mov	x0, sp
0000000000271668	bl	__ZNSt3__1neB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
000000000027166c	eor	w21, w0, #0x1
0000000000271670	b	0x271678
0000000000271674	mov	w21, #0x1
0000000000271678	ldrsb	w8, [sp, #0x17]
000000000027167c	tbz	w8, #0x1f, 0x271688
0000000000271680	ldr	x0, [sp]
0000000000271684	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000271688	tbz	w21, #0x0, 0x2713f0
000000000027168c	mov	w19, #0x1
0000000000271690	ldrsb	w8, [sp, #0x2f]
0000000000271694	tbz	w8, #0x1f, 0x2716a0
0000000000271698	ldr	x0, [sp, #0x18]
000000000027169c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002716a0	mov	x0, x19
00000000002716a4	ldp	x29, x30, [sp, #0x50]
00000000002716a8	ldp	x20, x19, [sp, #0x40]
00000000002716ac	ldp	x22, x21, [sp, #0x30]
00000000002716b0	add	sp, sp, #0x60
00000000002716b4	ret
00000000002716b8	b	0x2716bc
00000000002716bc	mov	x19, x0
00000000002716c0	ldrsb	w8, [sp, #0x2f]
00000000002716c4	tbz	w8, #0x1f, 0x2716d0
00000000002716c8	ldr	x0, [sp, #0x18]
00000000002716cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002716d0	mov	x0, x19
00000000002716d4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MouseSelectionTrackingStatistics::UpdateSelectionRectValues()`

- **符号原名**：`__ZN32MouseSelectionTrackingStatistics25UpdateSelectionRectValuesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：215 行

```asm
00000000002716e0	sub	sp, sp, #0x1c0
00000000002716e4	stp	d9, d8, [sp, #0x180]
00000000002716e8	stp	x28, x27, [sp, #0x190]
00000000002716ec	stp	x20, x19, [sp, #0x1a0]
00000000002716f0	stp	x29, x30, [sp, #0x1b0]
00000000002716f4	add	x29, sp, #0x1b0
00000000002716f8	mov	x19, x0
00000000002716fc	adrp	x1, 950 ; 0x627000
0000000000271700	add	x1, x1, #0xf6b ; literal pool for: "tracking.selectionX"
0000000000271704	sub	x0, x29, #0x48
0000000000271708	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000027170c	adrp	x1, 950 ; 0x627000
0000000000271710	add	x1, x1, #0xf7f ; literal pool for: "tracking.selectionY"
0000000000271714	sub	x0, x29, #0x60
0000000000271718	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000027171c	adrp	x1, 950 ; 0x627000
0000000000271720	add	x1, x1, #0xf93 ; literal pool for: "tracking.selectionWidth"
0000000000271724	sub	x0, x29, #0x78
0000000000271728	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000027172c	adrp	x1, 950 ; 0x627000
0000000000271730	add	x1, x1, #0xfab ; literal pool for: "tracking.selectionHeight"
0000000000271734	sub	x0, x29, #0x90
0000000000271738	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000027173c	add	x20, x19, #0x80
0000000000271740	mov	x8, #0xbdbb
0000000000271744	movk	x8, #0xd9d7, lsl #16
0000000000271748	movk	x8, #0x7cdf, lsl #32
000000000027174c	movk	x8, #0x3ddb, lsl #48
0000000000271750	str	x8, [sp, #0xd8]
0000000000271754	add	x1, sp, #0xd8
0000000000271758	mov	x0, x20
000000000027175c	bl	__ZNK2cs12RectTemplateIdE6IsNullERKd
0000000000271760	tbz	w0, #0x0, 0x2717d0
0000000000271764	add	x0, sp, #0xd8
0000000000271768	bl	__ZN9CDVariantC1Ev
000000000027176c	ldr	x8, [x19]
0000000000271770	ldr	x8, [x8, #0x38]
0000000000271774	add	x1, sp, #0xd8
0000000000271778	sub	x2, x29, #0x48
000000000027177c	mov	x0, x19
0000000000271780	blr	x8
0000000000271784	ldr	x8, [x19]
0000000000271788	ldr	x8, [x8, #0x38]
000000000027178c	add	x1, sp, #0xd8
0000000000271790	sub	x2, x29, #0x60
0000000000271794	mov	x0, x19
0000000000271798	blr	x8
000000000027179c	ldr	x8, [x19]
00000000002717a0	ldr	x8, [x8, #0x38]
00000000002717a4	add	x1, sp, #0xd8
00000000002717a8	sub	x2, x29, #0x78
00000000002717ac	mov	x0, x19
00000000002717b0	blr	x8
00000000002717b4	ldr	x8, [x19]
00000000002717b8	ldr	x8, [x8, #0x38]
00000000002717bc	add	x1, sp, #0xd8
00000000002717c0	sub	x2, x29, #0x90
00000000002717c4	mov	x0, x19
00000000002717c8	blr	x8
00000000002717cc	b	0x271928
00000000002717d0	adrp	x0, 950 ; 0x627000
00000000002717d4	add	x0, x0, #0xecd ; literal pool for: "infoOrigin"
00000000002717d8	bl	__Z14GetPrefIntegerPKc
00000000002717dc	mov	w8, #0x5556
00000000002717e0	movk	w8, #0x5555, lsl #16
00000000002717e4	smull	x8, w0, w8
00000000002717e8	lsr	x9, x8, #63
00000000002717ec	lsr	x8, x8, #32
00000000002717f0	adds	w8, w8, w9
00000000002717f4	b.eq	0x271814
00000000002717f8	cmp	w8, #0x1
00000000002717fc	b.eq	0x27181c
0000000000271800	movi	d8, #0000000000000000
0000000000271804	cmp	w8, #0x2
0000000000271808	b.ne	0x271830
000000000027180c	ldr	d8, [x19, #0x90]
0000000000271810	b	0x271830
0000000000271814	ldr	d8, [x20]
0000000000271818	b	0x271830
000000000027181c	ldr	d0, [x19, #0x80]
0000000000271820	ldr	d1, [x19, #0x90]
0000000000271824	fadd	d0, d0, d1
0000000000271828	fmov	d1, #0.50000000
000000000027182c	fmul	d8, d0, d1
0000000000271830	add	w8, w8, w8, lsl #1
0000000000271834	sub	w8, w0, w8
0000000000271838	cmp	w8, #0x2
000000000027183c	b.eq	0x271858
0000000000271840	cmp	w8, #0x1
0000000000271844	b.eq	0x271860
0000000000271848	movi	d0, #0000000000000000
000000000027184c	cbnz	w8, 0x271874
0000000000271850	ldr	d0, [x19, #0x88]
0000000000271854	b	0x271874
0000000000271858	ldr	d0, [x19, #0x98]
000000000027185c	b	0x271874
0000000000271860	ldr	d0, [x19, #0x88]
0000000000271864	ldr	d1, [x19, #0x98]
0000000000271868	fadd	d0, d0, d1
000000000027186c	fmov	d1, #0.50000000
0000000000271870	fmul	d0, d0, d1
0000000000271874	add	x0, sp, #0xd8
0000000000271878	bl	__ZN9CDVariantC1Ed
000000000027187c	add	x0, sp, #0x90
0000000000271880	fmov	d0, d8
0000000000271884	bl	__ZN9CDVariantC1Ed
0000000000271888	ldr	d0, [x19, #0x98]
000000000027188c	ldr	d1, [x19, #0x88]
0000000000271890	fsub	d0, d0, d1
0000000000271894	add	x0, sp, #0x48
0000000000271898	bl	__ZN9CDVariantC1Ed
000000000027189c	ldr	d0, [x19, #0x90]
00000000002718a0	ldr	d1, [x19, #0x80]
00000000002718a4	fsub	d0, d0, d1
00000000002718a8	mov	x0, sp
00000000002718ac	bl	__ZN9CDVariantC1Ed
00000000002718b0	ldr	x8, [x19]
00000000002718b4	ldr	x8, [x8, #0x38]
00000000002718b8	add	x1, sp, #0xd8
00000000002718bc	sub	x2, x29, #0x48
00000000002718c0	mov	x0, x19
00000000002718c4	blr	x8
00000000002718c8	ldr	x8, [x19]
00000000002718cc	ldr	x8, [x8, #0x38]
00000000002718d0	add	x1, sp, #0x90
00000000002718d4	sub	x2, x29, #0x60
00000000002718d8	mov	x0, x19
00000000002718dc	blr	x8
00000000002718e0	ldr	x8, [x19]
00000000002718e4	ldr	x8, [x8, #0x38]
00000000002718e8	add	x1, sp, #0x48
00000000002718ec	sub	x2, x29, #0x78
00000000002718f0	mov	x0, x19
00000000002718f4	blr	x8
00000000002718f8	ldr	x8, [x19]
00000000002718fc	ldr	x8, [x8, #0x38]
0000000000271900	mov	x1, sp
0000000000271904	sub	x2, x29, #0x90
0000000000271908	mov	x0, x19
000000000027190c	blr	x8
0000000000271910	mov	x0, sp
0000000000271914	bl	__ZN9CDVariantD1Ev
0000000000271918	add	x0, sp, #0x48
000000000027191c	bl	__ZN9CDVariantD1Ev
0000000000271920	add	x0, sp, #0x90
0000000000271924	bl	__ZN9CDVariantD1Ev
0000000000271928	add	x0, sp, #0xd8
000000000027192c	bl	__ZN9CDVariantD1Ev
0000000000271930	ldursb	w8, [x29, #-0x79]
0000000000271934	tbz	w8, #0x1f, 0x271940
0000000000271938	ldur	x0, [x29, #-0x90]
000000000027193c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000271940	ldursb	w8, [x29, #-0x61]
0000000000271944	tbz	w8, #0x1f, 0x271950
0000000000271948	ldur	x0, [x29, #-0x78]
000000000027194c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000271950	ldursb	w8, [x29, #-0x49]
0000000000271954	tbz	w8, #0x1f, 0x271960
0000000000271958	ldur	x0, [x29, #-0x60]
000000000027195c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000271960	ldursb	w8, [x29, #-0x31]
0000000000271964	tbz	w8, #0x1f, 0x271970
0000000000271968	ldur	x0, [x29, #-0x48]
000000000027196c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000271970	ldp	x29, x30, [sp, #0x1b0]
0000000000271974	ldp	x20, x19, [sp, #0x1a0]
0000000000271978	ldp	x28, x27, [sp, #0x190]
000000000027197c	ldp	d9, d8, [sp, #0x180]
0000000000271980	add	sp, sp, #0x1c0
0000000000271984	ret
0000000000271988	mov	x19, x0
000000000027198c	b	0x2719d4
0000000000271990	mov	x19, x0
0000000000271994	b	0x2719dc
0000000000271998	b	0x2719e8
000000000027199c	b	0x2719a8
00000000002719a0	b	0x2719a8
00000000002719a4	b	0x2719a8
00000000002719a8	mov	x19, x0
00000000002719ac	b	0x2719f4
00000000002719b0	mov	x19, x0
00000000002719b4	b	0x271a04
00000000002719b8	mov	x19, x0
00000000002719bc	b	0x271a14
00000000002719c0	mov	x19, x0
00000000002719c4	b	0x271a24
00000000002719c8	mov	x19, x0
00000000002719cc	mov	x0, sp
00000000002719d0	bl	__ZN9CDVariantD1Ev
00000000002719d4	add	x0, sp, #0x48
00000000002719d8	bl	__ZN9CDVariantD1Ev
00000000002719dc	add	x0, sp, #0x90
00000000002719e0	bl	__ZN9CDVariantD1Ev
00000000002719e4	b	0x2719ec
00000000002719e8	mov	x19, x0
00000000002719ec	add	x0, sp, #0xd8
00000000002719f0	bl	__ZN9CDVariantD1Ev
00000000002719f4	ldursb	w8, [x29, #-0x79]
00000000002719f8	tbz	w8, #0x1f, 0x271a04
00000000002719fc	ldur	x0, [x29, #-0x90]
0000000000271a00	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000271a04	ldursb	w8, [x29, #-0x61]
0000000000271a08	tbz	w8, #0x1f, 0x271a14
0000000000271a0c	ldur	x0, [x29, #-0x78]
0000000000271a10	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000271a14	ldursb	w8, [x29, #-0x49]
0000000000271a18	tbz	w8, #0x1f, 0x271a24
0000000000271a1c	ldur	x0, [x29, #-0x60]
0000000000271a20	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000271a24	ldursb	w8, [x29, #-0x31]
0000000000271a28	tbz	w8, #0x1f, 0x271a34
0000000000271a2c	ldur	x0, [x29, #-0x48]
0000000000271a30	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000271a34	mov	x0, x19
0000000000271a38	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MouseSelectionTrackingStatistics::UpdateDistanceAndAngle(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN32MouseSelectionTrackingStatistics22UpdateDistanceAndAngleERKN2cs15PointTemplate3DIdEES4_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：200 行

```asm
0000000000270b64	sub	sp, sp, #0xf0
0000000000270b68	stp	x24, x23, [sp, #0xb0]
0000000000270b6c	stp	x22, x21, [sp, #0xc0]
0000000000270b70	stp	x20, x19, [sp, #0xd0]
0000000000270b74	stp	x29, x30, [sp, #0xe0]
0000000000270b78	add	x29, sp, #0xe0
0000000000270b7c	mov	x20, x2
0000000000270b80	mov	x21, x1
0000000000270b84	mov	x19, x0
0000000000270b88	stp	xzr, xzr, [x29, #-0x48]
0000000000270b8c	stur	xzr, [x29, #-0x38]
0000000000270b90	adrp	x1, 952 ; 0x628000
0000000000270b94	add	x1, x1, #0x12 ; literal pool for: "tracking.trackingAngle"
0000000000270b98	add	x0, sp, #0x8
0000000000270b9c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000270ba0	sub	x8, x29, #0x48
0000000000270ba4	add	x22, x8, #0x10
0000000000270ba8	str	x22, [sp, #0x70]
0000000000270bac	mov	x0, x22
0000000000270bb0	mov	w1, #0x1
0000000000270bb4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
0000000000270bb8	stp	x0, x0, [sp, #0x50]
0000000000270bbc	mov	w8, #0x18
0000000000270bc0	madd	x8, x1, x8, x0
0000000000270bc4	str	x8, [sp, #0x68]
0000000000270bc8	ldur	q0, [sp, #0x8]
0000000000270bcc	ldr	x8, [sp, #0x18]
0000000000270bd0	str	x8, [x0, #0x10]
0000000000270bd4	str	q0, [x0]
0000000000270bd8	stp	xzr, xzr, [sp, #0x10]
0000000000270bdc	str	xzr, [sp, #0x8]
0000000000270be0	add	x8, x0, #0x18
0000000000270be4	str	x8, [sp, #0x60]
0000000000270be8	sub	x0, x29, #0x48
0000000000270bec	add	x1, sp, #0x50
0000000000270bf0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS6_RS7_EE
0000000000270bf4	add	x0, sp, #0x50
0000000000270bf8	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
0000000000270bfc	ldrsb	w8, [sp, #0x1f]
0000000000270c00	tbz	w8, #0x1f, 0x270c0c
0000000000270c04	ldr	x0, [sp, #0x8]
0000000000270c08	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000270c0c	adrp	x1, 952 ; 0x628000
0000000000270c10	add	x1, x1, #0x29 ; literal pool for: "tracking.trackingDelta"
0000000000270c14	add	x0, sp, #0x8
0000000000270c18	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000270c1c	ldp	x10, x9, [x29, #-0x40]
0000000000270c20	cmp	x10, x9
0000000000270c24	b.hs	0x270c44
0000000000270c28	ldur	q0, [sp, #0x8]
0000000000270c2c	ldr	x8, [sp, #0x18]
0000000000270c30	str	x8, [x10, #0x10]
0000000000270c34	str	q0, [x10]
0000000000270c38	add	x8, x10, #0x18
0000000000270c3c	stur	x8, [x29, #-0x40]
0000000000270c40	b	0x270d08
0000000000270c44	mov	x8, #-0x5555555555555556
0000000000270c48	movk	x8, #0xaaa, lsl #48
0000000000270c4c	ldur	x11, [x29, #-0x48]
0000000000270c50	sub	x10, x10, x11
0000000000270c54	asr	x10, x10, #3
0000000000270c58	mov	x12, #-0x5555555555555556
0000000000270c5c	movk	x12, #0xaaab
0000000000270c60	mul	x23, x10, x12
0000000000270c64	add	x10, x23, #0x1
0000000000270c68	cmp	x10, x8
0000000000270c6c	b.hi	0x270dfc
0000000000270c70	sub	x9, x9, x11
0000000000270c74	asr	x9, x9, #3
0000000000270c78	mul	x9, x9, x12
0000000000270c7c	lsl	x11, x9, #1
0000000000270c80	cmp	x11, x10
0000000000270c84	csel	x10, x11, x10, hi
0000000000270c88	mov	x11, #0x5555555555555555
0000000000270c8c	movk	x11, #0x555, lsl #48
0000000000270c90	cmp	x9, x11
0000000000270c94	csel	x1, x10, x8, lo
0000000000270c98	str	x22, [sp, #0x70]
0000000000270c9c	cbz	x1, 0x270cac
0000000000270ca0	mov	x0, x22
0000000000270ca4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
0000000000270ca8	b	0x270cb0
0000000000270cac	mov	x0, #0x0
0000000000270cb0	mov	w8, #0x18
0000000000270cb4	madd	x9, x23, x8, x0
0000000000270cb8	stp	x0, x9, [sp, #0x50]
0000000000270cbc	madd	x8, x1, x8, x0
0000000000270cc0	str	x8, [sp, #0x68]
0000000000270cc4	ldur	q0, [sp, #0x8]
0000000000270cc8	ldr	x8, [sp, #0x18]
0000000000270ccc	str	x8, [x9, #0x10]
0000000000270cd0	str	q0, [x9]
0000000000270cd4	stp	xzr, xzr, [sp, #0x10]
0000000000270cd8	str	xzr, [sp, #0x8]
0000000000270cdc	add	x8, x9, #0x18
0000000000270ce0	str	x8, [sp, #0x60]
0000000000270ce4	sub	x0, x29, #0x48
0000000000270ce8	add	x1, sp, #0x50
0000000000270cec	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS6_RS7_EE
0000000000270cf0	add	x0, sp, #0x50
0000000000270cf4	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
0000000000270cf8	ldrsb	w8, [sp, #0x1f]
0000000000270cfc	tbz	w8, #0x1f, 0x270d08
0000000000270d00	ldr	x0, [sp, #0x8]
0000000000270d04	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000270d08	bl	0x5747f8 ; symbol stub for: __ZN7TimeRec11CurrentTimeEv
0000000000270d0c	str	d0, [x19, #0x78]
0000000000270d10	mov	w8, #0x1
0000000000270d14	strb	w8, [x19, #0x70]
0000000000270d18	mov	x0, x19
0000000000270d1c	mov	w1, #0x1
0000000000270d20	bl	__ZN32MouseSelectionTrackingStatistics5ClearEb
0000000000270d24	ldp	d1, d0, [x20]
0000000000270d28	ldp	d3, d2, [x21]
0000000000270d2c	fsub	d0, d0, d2
0000000000270d30	fsub	d1, d1, d3
0000000000270d34	bl	0x575b54 ; symbol stub for: _atan2
0000000000270d38	add	x0, sp, #0x50
0000000000270d3c	bl	__ZN9CDVariantC1Ed
0000000000270d40	ldp	d0, d1, [x21]
0000000000270d44	ldp	d3, d2, [x20]
0000000000270d48	fcmp	d0, d3
0000000000270d4c	b.ne	0x270d58
0000000000270d50	fabd	d0, d1, d2
0000000000270d54	b	0x270d7c
0000000000270d58	fcmp	d1, d2
0000000000270d5c	b.ne	0x270d68
0000000000270d60	fabd	d0, d0, d3
0000000000270d64	b	0x270d7c
0000000000270d68	fsub	d0, d3, d0
0000000000270d6c	fsub	d1, d2, d1
0000000000270d70	fmul	d1, d1, d1
0000000000270d74	fmadd	d0, d0, d0, d1
0000000000270d78	fsqrt	d0, d0
0000000000270d7c	add	x0, sp, #0x8
0000000000270d80	bl	__ZN9CDVariantC1Ed
0000000000270d84	ldur	x2, [x29, #-0x48]
0000000000270d88	ldr	x8, [x19]
0000000000270d8c	ldr	x8, [x8, #0x38]
0000000000270d90	add	x1, sp, #0x50
0000000000270d94	mov	x0, x19
0000000000270d98	blr	x8
0000000000270d9c	ldur	x8, [x29, #-0x48]
0000000000270da0	add	x2, x8, #0x18
0000000000270da4	ldr	x8, [x19]
0000000000270da8	ldr	x8, [x8, #0x38]
0000000000270dac	add	x1, sp, #0x8
0000000000270db0	mov	x0, x19
0000000000270db4	blr	x8
0000000000270db8	sub	x20, x29, #0x48
0000000000270dbc	sub	x1, x29, #0x48
0000000000270dc0	mov	x0, x19
0000000000270dc4	bl	__ZN32MouseSelectionTrackingStatistics23NotifyListenersOfChangeERKNSt3__16vectorINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS5_IS7_EEEE
0000000000270dc8	add	x0, sp, #0x8
0000000000270dcc	bl	__ZN9CDVariantD1Ev
0000000000270dd0	add	x0, sp, #0x50
0000000000270dd4	bl	__ZN9CDVariantD1Ev
0000000000270dd8	str	x20, [sp, #0x50]
0000000000270ddc	add	x0, sp, #0x50
0000000000270de0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000270de4	ldp	x29, x30, [sp, #0xe0]
0000000000270de8	ldp	x20, x19, [sp, #0xd0]
0000000000270dec	ldp	x22, x21, [sp, #0xc0]
0000000000270df0	ldp	x24, x23, [sp, #0xb0]
0000000000270df4	add	sp, sp, #0xf0
0000000000270df8	ret
0000000000270dfc	sub	x0, x29, #0x48
0000000000270e00	bl	__ZNKSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE20__throw_length_errorB8ue170006Ev
0000000000270e04	brk	#0x1
0000000000270e08	b	0x270e28
0000000000270e0c	b	0x270e38
0000000000270e10	mov	x19, x0
0000000000270e14	b	0x270e64
0000000000270e18	b	0x270e50
0000000000270e1c	b	0x270e50
0000000000270e20	b	0x270e50
0000000000270e24	b	0x270e50
0000000000270e28	mov	x19, x0
0000000000270e2c	add	x0, sp, #0x50
0000000000270e30	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
0000000000270e34	b	0x270e3c
0000000000270e38	mov	x19, x0
0000000000270e3c	ldrsb	w8, [sp, #0x1f]
0000000000270e40	tbz	w8, #0x1f, 0x270e6c
0000000000270e44	ldr	x0, [sp, #0x8]
0000000000270e48	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000270e4c	b	0x270e6c
0000000000270e50	mov	x19, x0
0000000000270e54	b	0x270e6c
0000000000270e58	mov	x19, x0
0000000000270e5c	add	x0, sp, #0x8
0000000000270e60	bl	__ZN9CDVariantD1Ev
0000000000270e64	add	x0, sp, #0x50
0000000000270e68	bl	__ZN9CDVariantD1Ev
0000000000270e6c	sub	x8, x29, #0x48
0000000000270e70	str	x8, [sp, #0x8]
0000000000270e74	add	x0, sp, #0x8
0000000000270e78	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000270e7c	mov	x0, x19
0000000000270e80	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MouseSelectionTrackingStatistics::SetSelectionOrigin(SelectionOrigin)`

- **符号原名**：`__ZN32MouseSelectionTrackingStatistics18SetSelectionOriginE15SelectionOrigin`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：180 行

```asm
000000000026ff60	sub	sp, sp, #0x90
000000000026ff64	stp	x22, x21, [sp, #0x60]
000000000026ff68	stp	x20, x19, [sp, #0x70]
000000000026ff6c	stp	x29, x30, [sp, #0x80]
000000000026ff70	add	x29, sp, #0x80
000000000026ff74	mov	x19, x0
000000000026ff78	stp	xzr, xzr, [sp, #0x20]
000000000026ff7c	str	xzr, [sp, #0x30]
000000000026ff80	adrp	x0, 952 ; 0x627000
000000000026ff84	add	x0, x0, #0xecd ; literal pool for: "infoOrigin"
000000000026ff88	bl	__Z14SetPrefIntegerPKci
000000000026ff8c	mov	x0, x19
000000000026ff90	bl	__ZN32MouseSelectionTrackingStatistics25UpdateSelectionRectValuesEv
000000000026ff94	adrp	x1, 952 ; 0x627000
000000000026ff98	add	x1, x1, #0xf6b ; literal pool for: "tracking.selectionX"
000000000026ff9c	add	x0, sp, #0x8
000000000026ffa0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000026ffa4	add	x8, sp, #0x20
000000000026ffa8	add	x20, x8, #0x10
000000000026ffac	ldp	x10, x9, [sp, #0x28]
000000000026ffb0	cmp	x10, x9
000000000026ffb4	b.hs	0x26ffd4
000000000026ffb8	ldur	q0, [sp, #0x8]
000000000026ffbc	ldr	x8, [sp, #0x18]
000000000026ffc0	str	x8, [x10, #0x10]
000000000026ffc4	str	q0, [x10]
000000000026ffc8	add	x8, x10, #0x18
000000000026ffcc	str	x8, [sp, #0x28]
000000000026ffd0	b	0x270098
000000000026ffd4	mov	x8, #-0x5555555555555556
000000000026ffd8	movk	x8, #0xaaa, lsl #48
000000000026ffdc	ldr	x11, [sp, #0x20]
000000000026ffe0	sub	x10, x10, x11
000000000026ffe4	asr	x10, x10, #3
000000000026ffe8	mov	x12, #-0x5555555555555556
000000000026ffec	movk	x12, #0xaaab
000000000026fff0	mul	x21, x10, x12
000000000026fff4	add	x10, x21, #0x1
000000000026fff8	cmp	x10, x8
000000000026fffc	b.hi	0x2701c4
0000000000270000	sub	x9, x9, x11
0000000000270004	asr	x9, x9, #3
0000000000270008	mul	x9, x9, x12
000000000027000c	lsl	x11, x9, #1
0000000000270010	cmp	x11, x10
0000000000270014	csel	x10, x11, x10, hi
0000000000270018	mov	x11, #0x5555555555555555
000000000027001c	movk	x11, #0x555, lsl #48
0000000000270020	cmp	x9, x11
0000000000270024	csel	x1, x10, x8, lo
0000000000270028	str	x20, [sp, #0x58]
000000000027002c	cbz	x1, 0x27003c
0000000000270030	mov	x0, x20
0000000000270034	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
0000000000270038	b	0x270040
000000000027003c	mov	x0, #0x0
0000000000270040	mov	w8, #0x18
0000000000270044	madd	x9, x21, x8, x0
0000000000270048	stp	x0, x9, [sp, #0x38]
000000000027004c	madd	x8, x1, x8, x0
0000000000270050	str	x8, [sp, #0x50]
0000000000270054	ldur	q0, [sp, #0x8]
0000000000270058	ldr	x8, [sp, #0x18]
000000000027005c	str	x8, [x9, #0x10]
0000000000270060	str	q0, [x9]
0000000000270064	stp	xzr, xzr, [sp, #0x10]
0000000000270068	str	xzr, [sp, #0x8]
000000000027006c	add	x8, x9, #0x18
0000000000270070	str	x8, [sp, #0x48]
0000000000270074	add	x0, sp, #0x20
0000000000270078	add	x1, sp, #0x38
000000000027007c	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS6_RS7_EE
0000000000270080	add	x0, sp, #0x38
0000000000270084	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
0000000000270088	ldrsb	w8, [sp, #0x1f]
000000000027008c	tbz	w8, #0x1f, 0x270098
0000000000270090	ldr	x0, [sp, #0x8]
0000000000270094	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000270098	adrp	x1, 951 ; 0x627000
000000000027009c	add	x1, x1, #0xf7f ; literal pool for: "tracking.selectionY"
00000000002700a0	add	x0, sp, #0x8
00000000002700a4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002700a8	ldp	x10, x9, [sp, #0x28]
00000000002700ac	cmp	x10, x9
00000000002700b0	b.hs	0x2700d0
00000000002700b4	ldur	q0, [sp, #0x8]
00000000002700b8	ldr	x8, [sp, #0x18]
00000000002700bc	str	x8, [x10, #0x10]
00000000002700c0	str	q0, [x10]
00000000002700c4	add	x8, x10, #0x18
00000000002700c8	str	x8, [sp, #0x28]
00000000002700cc	b	0x270194
00000000002700d0	mov	x8, #-0x5555555555555556
00000000002700d4	movk	x8, #0xaaa, lsl #48
00000000002700d8	ldr	x11, [sp, #0x20]
00000000002700dc	sub	x10, x10, x11
00000000002700e0	asr	x10, x10, #3
00000000002700e4	mov	x12, #-0x5555555555555556
00000000002700e8	movk	x12, #0xaaab
00000000002700ec	mul	x21, x10, x12
00000000002700f0	add	x10, x21, #0x1
00000000002700f4	cmp	x10, x8
00000000002700f8	b.hi	0x2701d0
00000000002700fc	sub	x9, x9, x11
0000000000270100	asr	x9, x9, #3
0000000000270104	mul	x9, x9, x12
0000000000270108	lsl	x11, x9, #1
000000000027010c	cmp	x11, x10
0000000000270110	csel	x10, x11, x10, hi
0000000000270114	mov	x11, #0x5555555555555555
0000000000270118	movk	x11, #0x555, lsl #48
000000000027011c	cmp	x9, x11
0000000000270120	csel	x1, x10, x8, lo
0000000000270124	str	x20, [sp, #0x58]
0000000000270128	cbz	x1, 0x270138
000000000027012c	mov	x0, x20
0000000000270130	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
0000000000270134	b	0x27013c
0000000000270138	mov	x0, #0x0
000000000027013c	mov	w8, #0x18
0000000000270140	madd	x9, x21, x8, x0
0000000000270144	stp	x0, x9, [sp, #0x38]
0000000000270148	madd	x8, x1, x8, x0
000000000027014c	str	x8, [sp, #0x50]
0000000000270150	ldur	q0, [sp, #0x8]
0000000000270154	ldr	x8, [sp, #0x18]
0000000000270158	str	x8, [x9, #0x10]
000000000027015c	str	q0, [x9]
0000000000270160	stp	xzr, xzr, [sp, #0x10]
0000000000270164	str	xzr, [sp, #0x8]
0000000000270168	add	x8, x9, #0x18
000000000027016c	str	x8, [sp, #0x48]
0000000000270170	add	x0, sp, #0x20
0000000000270174	add	x1, sp, #0x38
0000000000270178	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS6_RS7_EE
000000000027017c	add	x0, sp, #0x38
0000000000270180	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
0000000000270184	ldrsb	w8, [sp, #0x1f]
0000000000270188	tbz	w8, #0x1f, 0x270194
000000000027018c	ldr	x0, [sp, #0x8]
0000000000270190	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000270194	add	x20, sp, #0x20
0000000000270198	add	x1, sp, #0x20
000000000027019c	mov	x0, x19
00000000002701a0	bl	__ZN32MouseSelectionTrackingStatistics23NotifyListenersOfChangeERKNSt3__16vectorINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS5_IS7_EEEE
00000000002701a4	str	x20, [sp, #0x38]
00000000002701a8	add	x0, sp, #0x38
00000000002701ac	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000002701b0	ldp	x29, x30, [sp, #0x80]
00000000002701b4	ldp	x20, x19, [sp, #0x70]
00000000002701b8	ldp	x22, x21, [sp, #0x60]
00000000002701bc	add	sp, sp, #0x90
00000000002701c0	ret
00000000002701c4	add	x0, sp, #0x20
00000000002701c8	bl	__ZNKSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE20__throw_length_errorB8ue170006Ev
00000000002701cc	b	0x2701d8
00000000002701d0	add	x0, sp, #0x20
00000000002701d4	bl	__ZNKSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE20__throw_length_errorB8ue170006Ev
00000000002701d8	brk	#0x1
00000000002701dc	b	0x2701e0
00000000002701e0	mov	x19, x0
00000000002701e4	add	x0, sp, #0x38
00000000002701e8	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
00000000002701ec	b	0x2701f8
00000000002701f0	b	0x2701f4
00000000002701f4	mov	x19, x0
00000000002701f8	ldrsb	w8, [sp, #0x1f]
00000000002701fc	tbz	w8, #0x1f, 0x270218
0000000000270200	ldr	x0, [sp, #0x8]
0000000000270204	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000270208	b	0x270218
000000000027020c	b	0x270214
0000000000270210	b	0x270214
0000000000270214	mov	x19, x0
0000000000270218	add	x8, sp, #0x20
000000000027021c	str	x8, [sp, #0x8]
0000000000270220	add	x0, sp, #0x8
0000000000270224	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000270228	mov	x0, x19
000000000027022c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MouseSelectionTrackingStatistics::UpdateSize(int const&, int const&)`

- **符号原名**：`__ZN32MouseSelectionTrackingStatistics10UpdateSizeERKiS1_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：177 行

```asm
0000000000270e98	sub	sp, sp, #0xf0
0000000000270e9c	stp	x24, x23, [sp, #0xb0]
0000000000270ea0	stp	x22, x21, [sp, #0xc0]
0000000000270ea4	stp	x20, x19, [sp, #0xd0]
0000000000270ea8	stp	x29, x30, [sp, #0xe0]
0000000000270eac	add	x29, sp, #0xe0
0000000000270eb0	mov	x20, x2
0000000000270eb4	mov	x21, x1
0000000000270eb8	mov	x19, x0
0000000000270ebc	mov	w1, #0x0
0000000000270ec0	bl	__ZN32MouseSelectionTrackingStatistics5ClearEb
0000000000270ec4	stp	xzr, xzr, [x29, #-0x48]
0000000000270ec8	stur	xzr, [x29, #-0x38]
0000000000270ecc	adrp	x1, 951 ; 0x627000
0000000000270ed0	add	x1, x1, #0xf93 ; literal pool for: "tracking.selectionWidth"
0000000000270ed4	add	x0, sp, #0x8
0000000000270ed8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000270edc	sub	x8, x29, #0x48
0000000000270ee0	add	x22, x8, #0x10
0000000000270ee4	str	x22, [sp, #0x70]
0000000000270ee8	mov	x0, x22
0000000000270eec	mov	w1, #0x1
0000000000270ef0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
0000000000270ef4	stp	x0, x0, [sp, #0x50]
0000000000270ef8	mov	w8, #0x18
0000000000270efc	madd	x8, x1, x8, x0
0000000000270f00	str	x8, [sp, #0x68]
0000000000270f04	ldur	q0, [sp, #0x8]
0000000000270f08	ldr	x8, [sp, #0x18]
0000000000270f0c	str	x8, [x0, #0x10]
0000000000270f10	str	q0, [x0]
0000000000270f14	stp	xzr, xzr, [sp, #0x10]
0000000000270f18	str	xzr, [sp, #0x8]
0000000000270f1c	add	x8, x0, #0x18
0000000000270f20	str	x8, [sp, #0x60]
0000000000270f24	sub	x0, x29, #0x48
0000000000270f28	add	x1, sp, #0x50
0000000000270f2c	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS6_RS7_EE
0000000000270f30	add	x0, sp, #0x50
0000000000270f34	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
0000000000270f38	ldrsb	w8, [sp, #0x1f]
0000000000270f3c	tbz	w8, #0x1f, 0x270f48
0000000000270f40	ldr	x0, [sp, #0x8]
0000000000270f44	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000270f48	adrp	x1, 951 ; 0x627000
0000000000270f4c	add	x1, x1, #0xfab ; literal pool for: "tracking.selectionHeight"
0000000000270f50	add	x0, sp, #0x8
0000000000270f54	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000270f58	ldp	x10, x9, [x29, #-0x40]
0000000000270f5c	cmp	x10, x9
0000000000270f60	b.hs	0x270f80
0000000000270f64	ldur	q0, [sp, #0x8]
0000000000270f68	ldr	x8, [sp, #0x18]
0000000000270f6c	str	x8, [x10, #0x10]
0000000000270f70	str	q0, [x10]
0000000000270f74	add	x8, x10, #0x18
0000000000270f78	stur	x8, [x29, #-0x40]
0000000000270f7c	b	0x271044
0000000000270f80	mov	x8, #-0x5555555555555556
0000000000270f84	movk	x8, #0xaaa, lsl #48
0000000000270f88	ldur	x11, [x29, #-0x48]
0000000000270f8c	sub	x10, x10, x11
0000000000270f90	asr	x10, x10, #3
0000000000270f94	mov	x12, #-0x5555555555555556
0000000000270f98	movk	x12, #0xaaab
0000000000270f9c	mul	x23, x10, x12
0000000000270fa0	add	x10, x23, #0x1
0000000000270fa4	cmp	x10, x8
0000000000270fa8	b.hi	0x2710dc
0000000000270fac	sub	x9, x9, x11
0000000000270fb0	asr	x9, x9, #3
0000000000270fb4	mul	x9, x9, x12
0000000000270fb8	lsl	x11, x9, #1
0000000000270fbc	cmp	x11, x10
0000000000270fc0	csel	x10, x11, x10, hi
0000000000270fc4	mov	x11, #0x5555555555555555
0000000000270fc8	movk	x11, #0x555, lsl #48
0000000000270fcc	cmp	x9, x11
0000000000270fd0	csel	x1, x10, x8, lo
0000000000270fd4	str	x22, [sp, #0x70]
0000000000270fd8	cbz	x1, 0x270fe8
0000000000270fdc	mov	x0, x22
0000000000270fe0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
0000000000270fe4	b	0x270fec
0000000000270fe8	mov	x0, #0x0
0000000000270fec	mov	w8, #0x18
0000000000270ff0	madd	x9, x23, x8, x0
0000000000270ff4	stp	x0, x9, [sp, #0x50]
0000000000270ff8	madd	x8, x1, x8, x0
0000000000270ffc	str	x8, [sp, #0x68]
0000000000271000	ldur	q0, [sp, #0x8]
0000000000271004	ldr	x8, [sp, #0x18]
0000000000271008	str	x8, [x9, #0x10]
000000000027100c	str	q0, [x9]
0000000000271010	stp	xzr, xzr, [sp, #0x10]
0000000000271014	str	xzr, [sp, #0x8]
0000000000271018	add	x8, x9, #0x18
000000000027101c	str	x8, [sp, #0x60]
0000000000271020	sub	x0, x29, #0x48
0000000000271024	add	x1, sp, #0x50
0000000000271028	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS6_RS7_EE
000000000027102c	add	x0, sp, #0x50
0000000000271030	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
0000000000271034	ldrsb	w8, [sp, #0x1f]
0000000000271038	tbz	w8, #0x1f, 0x271044
000000000027103c	ldr	x0, [sp, #0x8]
0000000000271040	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000271044	ldr	w8, [x21]
0000000000271048	scvtf	d0, w8
000000000027104c	add	x0, sp, #0x50
0000000000271050	bl	__ZN9CDVariantC1Ed
0000000000271054	ldr	w8, [x20]
0000000000271058	scvtf	d0, w8
000000000027105c	add	x0, sp, #0x8
0000000000271060	bl	__ZN9CDVariantC1Ed
0000000000271064	ldur	x2, [x29, #-0x48]
0000000000271068	ldr	x8, [x19]
000000000027106c	ldr	x8, [x8, #0x38]
0000000000271070	add	x1, sp, #0x50
0000000000271074	mov	x0, x19
0000000000271078	blr	x8
000000000027107c	ldur	x8, [x29, #-0x48]
0000000000271080	add	x2, x8, #0x18
0000000000271084	ldr	x8, [x19]
0000000000271088	ldr	x8, [x8, #0x38]
000000000027108c	add	x1, sp, #0x8
0000000000271090	mov	x0, x19
0000000000271094	blr	x8
0000000000271098	sub	x20, x29, #0x48
000000000027109c	sub	x1, x29, #0x48
00000000002710a0	mov	x0, x19
00000000002710a4	bl	__ZN32MouseSelectionTrackingStatistics23NotifyListenersOfChangeERKNSt3__16vectorINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS5_IS7_EEEE
00000000002710a8	add	x0, sp, #0x8
00000000002710ac	bl	__ZN9CDVariantD1Ev
00000000002710b0	add	x0, sp, #0x50
00000000002710b4	bl	__ZN9CDVariantD1Ev
00000000002710b8	str	x20, [sp, #0x50]
00000000002710bc	add	x0, sp, #0x50
00000000002710c0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000002710c4	ldp	x29, x30, [sp, #0xe0]
00000000002710c8	ldp	x20, x19, [sp, #0xd0]
00000000002710cc	ldp	x22, x21, [sp, #0xc0]
00000000002710d0	ldp	x24, x23, [sp, #0xb0]
00000000002710d4	add	sp, sp, #0xf0
00000000002710d8	ret
00000000002710dc	sub	x0, x29, #0x48
00000000002710e0	bl	__ZNKSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE20__throw_length_errorB8ue170006Ev
00000000002710e4	brk	#0x1
00000000002710e8	b	0x271100
00000000002710ec	b	0x271110
00000000002710f0	mov	x19, x0
00000000002710f4	b	0x27113c
00000000002710f8	b	0x271128
00000000002710fc	b	0x271128
0000000000271100	mov	x19, x0
0000000000271104	add	x0, sp, #0x50
0000000000271108	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
000000000027110c	b	0x271114
0000000000271110	mov	x19, x0
0000000000271114	ldrsb	w8, [sp, #0x1f]
0000000000271118	tbz	w8, #0x1f, 0x271144
000000000027111c	ldr	x0, [sp, #0x8]
0000000000271120	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000271124	b	0x271144
0000000000271128	mov	x19, x0
000000000027112c	b	0x271144
0000000000271130	mov	x19, x0
0000000000271134	add	x0, sp, #0x8
0000000000271138	bl	__ZN9CDVariantD1Ev
000000000027113c	add	x0, sp, #0x50
0000000000271140	bl	__ZN9CDVariantD1Ev
0000000000271144	sub	x8, x29, #0x48
0000000000271148	str	x8, [sp, #0x8]
000000000027114c	add	x0, sp, #0x8
0000000000271150	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000271154	mov	x0, x19
0000000000271158	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MouseSelectionTrackingStatistics::GetValueForPath(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK32MouseSelectionTrackingStatistics15GetValueForPathERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：99 行

```asm
000000000026fdc4	sub	sp, sp, #0xb0
000000000026fdc8	stp	x22, x21, [sp, #0x80]
000000000026fdcc	stp	x20, x19, [sp, #0x90]
000000000026fdd0	stp	x29, x30, [sp, #0xa0]
000000000026fdd4	add	x29, sp, #0xa0
000000000026fdd8	mov	x20, x1
000000000026fddc	mov	x21, x0
000000000026fde0	mov	x19, x8
000000000026fde4	mov	x0, x8
000000000026fde8	bl	__ZN9CDVariantC1Ev
000000000026fdec	ldrsb	w9, [x20, #0x17]
000000000026fdf0	tbnz	w9, #0x1f, 0x26fe04
000000000026fdf4	mov	x8, x20
000000000026fdf8	cmp	w9, #0x10
000000000026fdfc	b.eq	0x26fe14
000000000026fe00	b	0x26fe48
000000000026fe04	ldr	x8, [x20, #0x8]
000000000026fe08	cmp	x8, #0x10
000000000026fe0c	b.ne	0x26fe48
000000000026fe10	ldr	x8, [x20]
000000000026fe14	mov	x9, #0x7270
000000000026fe18	movk	x9, #0x6665, lsl #16
000000000026fe1c	movk	x9, #0x2e73, lsl #32
000000000026fe20	movk	x9, #0x6e69, lsl #48
000000000026fe24	ldp	x10, x8, [x8]
000000000026fe28	eor	x9, x10, x9
000000000026fe2c	mov	x10, #0x6f66
000000000026fe30	movk	x10, #0x724f, lsl #16
000000000026fe34	movk	x10, #0x6769, lsl #32
000000000026fe38	movk	x10, #0x6e69, lsl #48
000000000026fe3c	eor	x8, x8, x10
000000000026fe40	orr	x8, x9, x8
000000000026fe44	cbz	x8, 0x26fe80
000000000026fe48	add	x8, sp, #0x38
000000000026fe4c	mov	x0, x21
000000000026fe50	mov	x1, x20
000000000026fe54	bl	__ZNK15DialogModelBase15GetValueForPathERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000026fe58	add	x1, sp, #0x38
000000000026fe5c	mov	x0, x19
000000000026fe60	bl	__ZN9CDVariantaSERKS_
000000000026fe64	add	x0, sp, #0x38
000000000026fe68	bl	__ZN9CDVariantD1Ev
000000000026fe6c	ldp	x29, x30, [sp, #0xa0]
000000000026fe70	ldp	x20, x19, [sp, #0x90]
000000000026fe74	ldp	x22, x21, [sp, #0x80]
000000000026fe78	add	sp, sp, #0xb0
000000000026fe7c	ret
000000000026fe80	bl	__ZN17LocatableServiceTI17PreferenceManagerE10GetServiceEv
000000000026fe84	mov	x20, x0
000000000026fe88	adrp	x1, 952 ; 0x627000
000000000026fe8c	add	x1, x1, #0xecd ; literal pool for: "infoOrigin"
000000000026fe90	add	x0, sp, #0x20
000000000026fe94	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000026fe98	stp	xzr, xzr, [sp, #0x8]
000000000026fe9c	str	xzr, [sp, #0x18]
000000000026fea0	add	x8, sp, #0x38
000000000026fea4	add	x1, sp, #0x20
000000000026fea8	add	x2, sp, #0x8
000000000026feac	mov	x0, x20
000000000026feb0	bl	__ZN17PreferenceManager11ReadVariantERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000026feb4	add	x1, sp, #0x38
000000000026feb8	mov	x0, x19
000000000026febc	bl	__ZN9CDVariantaSERKS_
000000000026fec0	add	x0, sp, #0x38
000000000026fec4	bl	__ZN9CDVariantD1Ev
000000000026fec8	ldrsb	w8, [sp, #0x1f]
000000000026fecc	tbz	w8, #0x1f, 0x26fed8
000000000026fed0	ldr	x0, [sp, #0x8]
000000000026fed4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000026fed8	ldrsb	w8, [sp, #0x37]
000000000026fedc	tbz	w8, #0x1f, 0x26fe6c
000000000026fee0	ldr	x0, [sp, #0x20]
000000000026fee4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000026fee8	b	0x26fe6c
000000000026feec	mov	x20, x0
000000000026fef0	add	x0, sp, #0x38
000000000026fef4	bl	__ZN9CDVariantD1Ev
000000000026fef8	b	0x26ff00
000000000026fefc	mov	x20, x0
000000000026ff00	ldrsb	w8, [sp, #0x1f]
000000000026ff04	tbz	w8, #0x1f, 0x26ff10
000000000026ff08	ldr	x0, [sp, #0x8]
000000000026ff0c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000026ff10	ldrsb	w8, [sp, #0x37]
000000000026ff14	tbz	w8, #0x1f, 0x26ff40
000000000026ff18	ldr	x0, [sp, #0x20]
000000000026ff1c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000026ff20	b	0x26ff40
000000000026ff24	b	0x26ff3c
000000000026ff28	b	0x26ff3c
000000000026ff2c	mov	x20, x0
000000000026ff30	add	x0, sp, #0x38
000000000026ff34	bl	__ZN9CDVariantD1Ev
000000000026ff38	b	0x26ff40
000000000026ff3c	mov	x20, x0
000000000026ff40	mov	x0, x19
000000000026ff44	bl	__ZN9CDVariantD1Ev
000000000026ff48	mov	x0, x20
000000000026ff4c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MouseSelectionTrackingStatistics::UpdatePercent(double)`

- **符号原名**：`__ZN32MouseSelectionTrackingStatistics13UpdatePercentEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：86 行

```asm
00000000002708f8	sub	sp, sp, #0xb0
00000000002708fc	stp	d9, d8, [sp, #0x80]
0000000000270900	stp	x20, x19, [sp, #0x90]
0000000000270904	stp	x29, x30, [sp, #0xa0]
0000000000270908	add	x29, sp, #0xa0
000000000027090c	fmov	d8, d0
0000000000270910	mov	x19, x0
0000000000270914	mov	w1, #0x0
0000000000270918	bl	__ZN32MouseSelectionTrackingStatistics5ClearEb
000000000027091c	stp	xzr, xzr, [x29, #-0x38]
0000000000270920	stur	xzr, [x29, #-0x28]
0000000000270924	adrp	x1, 952 ; 0x628000
0000000000270928	add	x1, x1, #0x40 ; literal pool for: "tracking.resizeFraction"
000000000027092c	add	x0, sp, #0x50
0000000000270930	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000270934	sub	x8, x29, #0x38
0000000000270938	add	x0, x8, #0x10
000000000027093c	str	x0, [sp, #0x28]
0000000000270940	mov	w1, #0x1
0000000000270944	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
0000000000270948	stp	x0, x0, [sp, #0x8]
000000000027094c	mov	w8, #0x18
0000000000270950	madd	x8, x1, x8, x0
0000000000270954	str	x8, [sp, #0x20]
0000000000270958	ldr	q0, [sp, #0x50]
000000000027095c	ldr	x8, [sp, #0x60]
0000000000270960	str	x8, [x0, #0x10]
0000000000270964	str	q0, [x0]
0000000000270968	stp	xzr, xzr, [sp, #0x58]
000000000027096c	str	xzr, [sp, #0x50]
0000000000270970	add	x8, x0, #0x18
0000000000270974	str	x8, [sp, #0x18]
0000000000270978	sub	x0, x29, #0x38
000000000027097c	add	x1, sp, #0x8
0000000000270980	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS6_RS7_EE
0000000000270984	add	x0, sp, #0x8
0000000000270988	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
000000000027098c	ldrsb	w8, [sp, #0x67]
0000000000270990	tbz	w8, #0x1f, 0x27099c
0000000000270994	ldr	x0, [sp, #0x50]
0000000000270998	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000027099c	add	x0, sp, #0x8
00000000002709a0	fmov	d0, d8
00000000002709a4	bl	__ZN9CDVariantC1Ed
00000000002709a8	ldur	x2, [x29, #-0x38]
00000000002709ac	ldr	x8, [x19]
00000000002709b0	ldr	x8, [x8, #0x38]
00000000002709b4	add	x1, sp, #0x8
00000000002709b8	mov	x0, x19
00000000002709bc	blr	x8
00000000002709c0	sub	x20, x29, #0x38
00000000002709c4	sub	x1, x29, #0x38
00000000002709c8	mov	x0, x19
00000000002709cc	bl	__ZN32MouseSelectionTrackingStatistics23NotifyListenersOfChangeERKNSt3__16vectorINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS5_IS7_EEEE
00000000002709d0	add	x0, sp, #0x8
00000000002709d4	bl	__ZN9CDVariantD1Ev
00000000002709d8	str	x20, [sp, #0x8]
00000000002709dc	add	x0, sp, #0x8
00000000002709e0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000002709e4	ldp	x29, x30, [sp, #0xa0]
00000000002709e8	ldp	x20, x19, [sp, #0x90]
00000000002709ec	ldp	d9, d8, [sp, #0x80]
00000000002709f0	add	sp, sp, #0xb0
00000000002709f4	ret
00000000002709f8	b	0x270a24
00000000002709fc	mov	x19, x0
0000000000270a00	add	x0, sp, #0x8
0000000000270a04	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
0000000000270a08	b	0x270a10
0000000000270a0c	mov	x19, x0
0000000000270a10	ldrsb	w8, [sp, #0x67]
0000000000270a14	tbz	w8, #0x1f, 0x270a38
0000000000270a18	ldr	x0, [sp, #0x50]
0000000000270a1c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000270a20	b	0x270a38
0000000000270a24	mov	x19, x0
0000000000270a28	b	0x270a38
0000000000270a2c	mov	x19, x0
0000000000270a30	add	x0, sp, #0x8
0000000000270a34	bl	__ZN9CDVariantD1Ev
0000000000270a38	sub	x8, x29, #0x38
0000000000270a3c	str	x8, [sp, #0x50]
0000000000270a40	add	x0, sp, #0x50
0000000000270a44	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000270a48	mov	x0, x19
0000000000270a4c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MouseSelectionTrackingStatistics::Clear(bool)`

- **符号原名**：`__ZN32MouseSelectionTrackingStatistics5ClearEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：70 行

```asm
000000000027115c	sub	sp, sp, #0xb0
0000000000271160	stp	x22, x21, [sp, #0x80]
0000000000271164	stp	x20, x19, [sp, #0x90]
0000000000271168	stp	x29, x30, [sp, #0xa0]
000000000027116c	add	x29, sp, #0xa0
0000000000271170	mov	x20, x1
0000000000271174	mov	x19, x0
0000000000271178	add	x0, sp, #0x38
000000000027117c	bl	__ZN9CDVariantC1Ev
0000000000271180	stp	xzr, xzr, [sp, #0x20]
0000000000271184	str	xzr, [sp, #0x30]
0000000000271188	add	x0, sp, #0x20
000000000027118c	bl	__ZN32MouseSelectionTrackingStatistics20SAddAllPathsToVectorERNSt3__16vectorINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS5_IS7_EEEE
0000000000271190	ldr	x21, [sp, #0x20]
0000000000271194	ldr	x8, [sp, #0x28]
0000000000271198	cmp	x21, x8
000000000027119c	b.eq	0x2711f8
00000000002711a0	ldrsb	w8, [x21, #0x17]
00000000002711a4	tbnz	w8, #0x1f, 0x2711bc
00000000002711a8	ldr	q0, [x21]
00000000002711ac	ldr	x8, [x21, #0x10]
00000000002711b0	str	x8, [sp, #0x10]
00000000002711b4	str	q0, [sp]
00000000002711b8	b	0x2711c8
00000000002711bc	ldp	x1, x2, [x21]
00000000002711c0	mov	x0, sp
00000000002711c4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002711c8	ldr	x8, [x19]
00000000002711cc	ldr	x8, [x8, #0x38]
00000000002711d0	add	x1, sp, #0x38
00000000002711d4	mov	x2, sp
00000000002711d8	mov	x0, x19
00000000002711dc	blr	x8
00000000002711e0	ldrsb	w8, [sp, #0x17]
00000000002711e4	tbz	w8, #0x1f, 0x2711f0
00000000002711e8	ldr	x0, [sp]
00000000002711ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002711f0	add	x21, x21, #0x18
00000000002711f4	b	0x271194
00000000002711f8	tbz	w20, #0x0, 0x271208
00000000002711fc	add	x1, sp, #0x20
0000000000271200	mov	x0, x19
0000000000271204	bl	__ZN32MouseSelectionTrackingStatistics23NotifyListenersOfChangeERKNSt3__16vectorINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS5_IS7_EEEE
0000000000271208	add	x8, sp, #0x20
000000000027120c	str	x8, [sp]
0000000000271210	mov	x0, sp
0000000000271214	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000271218	add	x0, sp, #0x38
000000000027121c	bl	__ZN9CDVariantD1Ev
0000000000271220	ldp	x29, x30, [sp, #0xa0]
0000000000271224	ldp	x20, x19, [sp, #0x90]
0000000000271228	ldp	x22, x21, [sp, #0x80]
000000000027122c	add	sp, sp, #0xb0
0000000000271230	ret
0000000000271234	b	0x271238
0000000000271238	mov	x19, x0
000000000027123c	b	0x271254
0000000000271240	mov	x19, x0
0000000000271244	ldrsb	w8, [sp, #0x17]
0000000000271248	tbz	w8, #0x1f, 0x271254
000000000027124c	ldr	x0, [sp]
0000000000271250	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000271254	add	x8, sp, #0x20
0000000000271258	str	x8, [sp]
000000000027125c	mov	x0, sp
0000000000271260	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000271264	add	x0, sp, #0x38
0000000000271268	bl	__ZN9CDVariantD1Ev
000000000027126c	mov	x0, x19
0000000000271270	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MouseSelectionTrackingStatistics::UpdateAngle(double)`

- **符号原名**：`__ZN32MouseSelectionTrackingStatistics11UpdateAngleEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：61 行

```asm
0000000000270a5c	sub	sp, sp, #0xb0
0000000000270a60	stp	d9, d8, [sp, #0x80]
0000000000270a64	stp	x20, x19, [sp, #0x90]
0000000000270a68	stp	x29, x30, [sp, #0xa0]
0000000000270a6c	add	x29, sp, #0xa0
0000000000270a70	fmov	d8, d0
0000000000270a74	mov	x19, x0
0000000000270a78	stp	xzr, xzr, [x29, #-0x38]
0000000000270a7c	stur	xzr, [x29, #-0x28]
0000000000270a80	adrp	x1, 952 ; 0x628000
0000000000270a84	add	x1, x1, #0x12 ; literal pool for: "tracking.trackingAngle"
0000000000270a88	add	x0, sp, #0x50
0000000000270a8c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000270a90	sub	x0, x29, #0x38
0000000000270a94	add	x1, sp, #0x50
0000000000270a98	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_
0000000000270a9c	add	x0, sp, #0x8
0000000000270aa0	fmov	d0, d8
0000000000270aa4	bl	__ZN9CDVariantC1Ed
0000000000270aa8	ldr	x8, [x19]
0000000000270aac	ldr	x8, [x8, #0x38]
0000000000270ab0	add	x1, sp, #0x8
0000000000270ab4	add	x2, sp, #0x50
0000000000270ab8	mov	x0, x19
0000000000270abc	blr	x8
0000000000270ac0	sub	x1, x29, #0x38
0000000000270ac4	mov	x0, x19
0000000000270ac8	bl	__ZN32MouseSelectionTrackingStatistics23NotifyListenersOfChangeERKNSt3__16vectorINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS5_IS7_EEEE
0000000000270acc	add	x0, sp, #0x8
0000000000270ad0	bl	__ZN9CDVariantD1Ev
0000000000270ad4	ldrsb	w8, [sp, #0x67]
0000000000270ad8	tbz	w8, #0x1f, 0x270ae4
0000000000270adc	ldr	x0, [sp, #0x50]
0000000000270ae0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000270ae4	sub	x8, x29, #0x38
0000000000270ae8	str	x8, [sp, #0x8]
0000000000270aec	add	x0, sp, #0x8
0000000000270af0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000270af4	ldp	x29, x30, [sp, #0xa0]
0000000000270af8	ldp	x20, x19, [sp, #0x90]
0000000000270afc	ldp	d9, d8, [sp, #0x80]
0000000000270b00	add	sp, sp, #0xb0
0000000000270b04	ret
0000000000270b08	b	0x270b0c
0000000000270b0c	mov	x19, x0
0000000000270b10	b	0x270b28
0000000000270b14	mov	x19, x0
0000000000270b18	b	0x270b38
0000000000270b1c	mov	x19, x0
0000000000270b20	add	x0, sp, #0x8
0000000000270b24	bl	__ZN9CDVariantD1Ev
0000000000270b28	ldrsb	w8, [sp, #0x67]
0000000000270b2c	tbz	w8, #0x1f, 0x270b38
0000000000270b30	ldr	x0, [sp, #0x50]
0000000000270b34	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000270b38	sub	x8, x29, #0x38
0000000000270b3c	str	x8, [sp, #0x8]
0000000000270b40	add	x0, sp, #0x8
0000000000270b44	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000270b48	mov	x0, x19
0000000000270b4c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MouseSelectionTrackingStatistics::SUpdateSelectionForDocument(DocumentMac const*)`

- **符号原名**：`__ZN32MouseSelectionTrackingStatistics27SUpdateSelectionForDocumentEPK11DocumentMac`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：44 行

```asm
000000000027082c	sub	sp, sp, #0x70
0000000000270830	stp	x29, x30, [sp, #0x60]
0000000000270834	add	x29, sp, #0x60
0000000000270838	cbz	x0, 0x2708c4
000000000027083c	bl	__ZNK12DocumentBase11LassoedOnlyEv
0000000000270840	bl	__ZNK11CdSelection36GetAllSelectableObjectsLogicalBoundsEv
0000000000270844	ldp	d0, d2, [x0]
0000000000270848	stp	d0, d2, [x29, #-0x20]
000000000027084c	ldp	d1, d3, [x0, #0x10]
0000000000270850	stp	d1, d3, [x29, #-0x10]
0000000000270854	fsub	d2, d3, d2
0000000000270858	fneg	d3, d2
000000000027085c	fcmp	d2, #0.0
0000000000270860	fcsel	d3, d3, d2, mi
0000000000270864	adrp	x8, 792 ; 0x588000
0000000000270868	ldr	d2, [x8, #0x3a0]
000000000027086c	fcmp	d3, d2
0000000000270870	b.ls	0x2708c4
0000000000270874	fsub	d0, d1, d0
0000000000270878	fneg	d1, d0
000000000027087c	fcmp	d0, #0.0
0000000000270880	fcsel	d0, d1, d0, mi
0000000000270884	fcmp	d0, d2
0000000000270888	b.ls	0x2708c4
000000000027088c	movi.2d	v0, #0000000000000000
0000000000270890	stp	q0, q0, [sp, #0x20]
0000000000270894	stp	q0, q0, [sp]
0000000000270898	adrp	x0, 1180 ; 0x70c000
000000000027089c	add	x0, x0, #0xa80
00000000002708a0	add	x1, sp, #0x20
00000000002708a4	mov	x2, sp
00000000002708a8	sub	x3, x29, #0x20
00000000002708ac	mov	w4, #0x3
00000000002708b0	mov	w5, #0x0
00000000002708b4	bl	__ZN32MouseSelectionTrackingStatistics6UpdateERKN2cs12RectTemplateIdEES4_S4_ib
00000000002708b8	ldp	x29, x30, [sp, #0x60]
00000000002708bc	add	sp, sp, #0x70
00000000002708c0	ret
00000000002708c4	adrp	x0, 1180 ; 0x70c000
00000000002708c8	add	x0, x0, #0xa80
00000000002708cc	mov	w1, #0x1
00000000002708d0	ldp	x29, x30, [sp, #0x60]
00000000002708d4	add	sp, sp, #0x70
00000000002708d8	b	__ZN32MouseSelectionTrackingStatistics5ClearEb
```

### `MouseSelectionTrackingStatistics::SetValueForPath(CDVariant const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN32MouseSelectionTrackingStatistics15SetValueForPathERK9CDVariantRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
0000000000271288	stp	x20, x19, [sp, #-0x20]!
000000000027128c	stp	x29, x30, [sp, #0x10]
0000000000271290	add	x29, sp, #0x10
0000000000271294	mov	x19, x0
0000000000271298	ldrsb	w9, [x2, #0x17]
000000000027129c	tbnz	w9, #0x1f, 0x2712b0
00000000002712a0	mov	x8, x2
00000000002712a4	cmp	w9, #0x10
00000000002712a8	b.eq	0x2712c0
00000000002712ac	b	0x2712f4
00000000002712b0	ldr	x8, [x2, #0x8]
00000000002712b4	cmp	x8, #0x10
00000000002712b8	b.ne	0x2712f4
00000000002712bc	ldr	x8, [x2]
00000000002712c0	mov	x9, #0x7270
00000000002712c4	movk	x9, #0x6665, lsl #16
00000000002712c8	movk	x9, #0x2e73, lsl #32
00000000002712cc	movk	x9, #0x6e69, lsl #48
00000000002712d0	ldp	x10, x8, [x8]
00000000002712d4	eor	x9, x10, x9
00000000002712d8	mov	x10, #0x6f66
00000000002712dc	movk	x10, #0x724f, lsl #16
00000000002712e0	movk	x10, #0x6769, lsl #32
00000000002712e4	movk	x10, #0x6e69, lsl #48
00000000002712e8	eor	x8, x8, x10
00000000002712ec	orr	x8, x9, x8
00000000002712f0	cbz	x8, 0x271304
00000000002712f4	mov	x0, x19
00000000002712f8	ldp	x29, x30, [sp, #0x10]
00000000002712fc	ldp	x20, x19, [sp], #0x20
0000000000271300	b	__ZN15DialogModelBase15SetValueForPathERK9CDVariantRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE
0000000000271304	mov	x0, x1
0000000000271308	bl	__ZNK9CDVariant5AsIntEv
000000000027130c	mov	x1, x0
0000000000271310	mov	x0, x19
0000000000271314	bl	__ZN32MouseSelectionTrackingStatistics18SetSelectionOriginE15SelectionOrigin
0000000000271318	mov	w0, #0x1
000000000027131c	ldp	x29, x30, [sp, #0x10]
0000000000271320	ldp	x20, x19, [sp], #0x20
0000000000271324	ret
```

### `MouseSelectionTrackingStatistics::MouseSelectionTrackingStatistics()`

- **符号原名**：`__ZN32MouseSelectionTrackingStatisticsC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
000000000026fbdc	stp	x22, x21, [sp, #-0x30]!
000000000026fbe0	stp	x20, x19, [sp, #0x10]
000000000026fbe4	stp	x29, x30, [sp, #0x20]
000000000026fbe8	add	x29, sp, #0x20
000000000026fbec	mov	x19, x0
000000000026fbf0	bl	__ZN15DialogModelBaseC2Ev
000000000026fbf4	adrp	x8, 1063 ; 0x696000
000000000026fbf8	add	x8, x8, #0xe68
000000000026fbfc	mov	x9, x0
000000000026fc00	str	xzr, [x9, #0x60]!
000000000026fc04	str	x8, [x0]
000000000026fc08	mov	x20, x0
000000000026fc0c	str	x9, [x20, #0x58]!
000000000026fc10	str	xzr, [x0, #0x68]
000000000026fc14	strb	wzr, [x0, #0x70]
000000000026fc18	bl	0x5747f8 ; symbol stub for: __ZN7TimeRec11CurrentTimeEv
000000000026fc1c	str	d0, [x19, #0x78]
000000000026fc20	movi.2d	v0, #0000000000000000
000000000026fc24	stp	q0, q0, [x19, #0x80]
000000000026fc28	ldr	x8, [x19]
000000000026fc2c	ldr	x8, [x8, #0x88]
000000000026fc30	mov	x0, x19
000000000026fc34	mov	w1, #0x0
000000000026fc38	blr	x8
000000000026fc3c	mov	x0, x19
000000000026fc40	ldp	x29, x30, [sp, #0x20]
000000000026fc44	ldp	x20, x19, [sp, #0x10]
000000000026fc48	ldp	x22, x21, [sp], #0x30
000000000026fc4c	ret
000000000026fc50	mov	x21, x0
000000000026fc54	ldr	x1, [x19, #0x60]
000000000026fc58	mov	x0, x20
000000000026fc5c	bl	__ZNSt3__16__treeIP27ITrackingStatisticsListenerNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000026fc60	mov	x0, x19
000000000026fc64	bl	__ZN15DialogModelBaseD2Ev
000000000026fc68	mov	x0, x21
000000000026fc6c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MouseSelectionTrackingStatistics::NotifyListenersOfChange(std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const&)`

- **符号原名**：`__ZN32MouseSelectionTrackingStatistics23NotifyListenersOfChangeERKNSt3__16vectorINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS5_IS7_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
0000000000271a3c	stp	x22, x21, [sp, #-0x30]!
0000000000271a40	stp	x20, x19, [sp, #0x10]
0000000000271a44	stp	x29, x30, [sp, #0x20]
0000000000271a48	add	x29, sp, #0x20
0000000000271a4c	ldr	x22, [x0, #0x58]
0000000000271a50	add	x21, x0, #0x60
0000000000271a54	cmp	x22, x21
0000000000271a58	b.eq	0x271ab4
0000000000271a5c	mov	x19, x1
0000000000271a60	mov	x20, x0
0000000000271a64	ldr	x0, [x22, #0x20]
0000000000271a68	ldr	x8, [x0]
0000000000271a6c	ldr	x8, [x8, #0x10]
0000000000271a70	mov	x1, x20
0000000000271a74	mov	x2, x19
0000000000271a78	blr	x8
0000000000271a7c	ldr	x9, [x22, #0x8]
0000000000271a80	cbz	x9, 0x271a94
0000000000271a84	mov	x8, x9
0000000000271a88	ldr	x9, [x9]
0000000000271a8c	cbnz	x9, 0x271a84
0000000000271a90	b	0x271aa8
0000000000271a94	ldr	x8, [x22, #0x10]
0000000000271a98	ldr	x9, [x8]
0000000000271a9c	cmp	x9, x22
0000000000271aa0	mov	x22, x8
0000000000271aa4	b.ne	0x271a94
0000000000271aa8	mov	x22, x8
0000000000271aac	cmp	x8, x21
0000000000271ab0	b.ne	0x271a64
0000000000271ab4	ldp	x29, x30, [sp, #0x20]
0000000000271ab8	ldp	x20, x19, [sp, #0x10]
0000000000271abc	ldp	x22, x21, [sp], #0x30
0000000000271ac0	ret
```

### `MouseSelectionTrackingStatistics::RemoveListener(ITrackingStatisticsListener*)`

- **符号原名**：`__ZN32MouseSelectionTrackingStatistics14RemoveListenerEP27ITrackingStatisticsListener`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
000000000026fd40	stp	x20, x19, [sp, #-0x20]!
000000000026fd44	stp	x29, x30, [sp, #0x10]
000000000026fd48	add	x29, sp, #0x10
000000000026fd4c	mov	x8, x0
000000000026fd50	ldr	x9, [x8, #0x60]!
000000000026fd54	cbz	x9, 0x26fd90
000000000026fd58	sub	x0, x8, #0x8
000000000026fd5c	mov	x19, x8
000000000026fd60	ldr	x10, [x9, #0x20]
000000000026fd64	add	x11, x9, #0x8
000000000026fd68	cmp	x10, x1
000000000026fd6c	csel	x10, x11, x9, lo
000000000026fd70	csel	x19, x19, x9, lo
000000000026fd74	ldr	x9, [x10]
000000000026fd78	cbnz	x9, 0x26fd60
000000000026fd7c	cmp	x19, x8
000000000026fd80	b.eq	0x26fd90
000000000026fd84	ldr	x8, [x19, #0x20]
000000000026fd88	cmp	x8, x1
000000000026fd8c	b.ls	0x26fd9c
000000000026fd90	ldp	x29, x30, [sp, #0x10]
000000000026fd94	ldp	x20, x19, [sp], #0x20
000000000026fd98	ret
000000000026fd9c	mov	x1, x19
000000000026fda0	bl	__ZNSt3__16__treeIP27ITrackingStatisticsListenerNS_4lessIS2_EENS_9allocatorIS2_EEE21__remove_node_pointerEPNS_11__tree_nodeIS2_PvEE
000000000026fda4	mov	x0, x19
000000000026fda8	ldp	x29, x30, [sp, #0x10]
000000000026fdac	ldp	x20, x19, [sp], #0x20
000000000026fdb0	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `MouseSelectionTrackingStatistics::~MouseSelectionTrackingStatistics()`

- **符号原名**：`__ZN32MouseSelectionTrackingStatisticsD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
000000000027265c	stp	x20, x19, [sp, #-0x20]!
0000000000272660	stp	x29, x30, [sp, #0x10]
0000000000272664	add	x29, sp, #0x10
0000000000272668	mov	x19, x0
000000000027266c	adrp	x8, 1060 ; 0x696000
0000000000272670	add	x8, x8, #0xe68
0000000000272674	str	x8, [x0], #0x58
0000000000272678	ldr	x1, [x19, #0x60]
000000000027267c	bl	__ZNSt3__16__treeIP27ITrackingStatisticsListenerNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000272680	mov	x0, x19
0000000000272684	bl	__ZN15DialogModelBaseD2Ev
0000000000272688	ldp	x29, x30, [sp, #0x10]
000000000027268c	ldp	x20, x19, [sp], #0x20
0000000000272690	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `MouseSelectionTrackingStatistics::~MouseSelectionTrackingStatistics()`

- **符号原名**：`__ZN32MouseSelectionTrackingStatisticsD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
000000000026fba8	stp	x20, x19, [sp, #-0x20]!
000000000026fbac	stp	x29, x30, [sp, #0x10]
000000000026fbb0	add	x29, sp, #0x10
000000000026fbb4	mov	x19, x0
000000000026fbb8	adrp	x8, 1063 ; 0x696000
000000000026fbbc	add	x8, x8, #0xe68
000000000026fbc0	str	x8, [x0], #0x58
000000000026fbc4	ldr	x1, [x19, #0x60]
000000000026fbc8	bl	__ZNSt3__16__treeIP27ITrackingStatisticsListenerNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000026fbcc	mov	x0, x19
000000000026fbd0	ldp	x29, x30, [sp, #0x10]
000000000026fbd4	ldp	x20, x19, [sp], #0x20
000000000026fbd8	b	__ZN15DialogModelBaseD2Ev
```

### `MouseSelectionTrackingStatistics::SAddListener(ITrackingStatisticsListener*)`

- **符号原名**：`__ZN32MouseSelectionTrackingStatistics12SAddListenerEP27ITrackingStatisticsListener`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
000000000026fccc	sub	sp, sp, #0x20
000000000026fcd0	stp	x29, x30, [sp, #0x10]
000000000026fcd4	add	x29, sp, #0x10
000000000026fcd8	str	x0, [sp, #0x8]
000000000026fcdc	cbz	x0, 0x26fcf4
000000000026fce0	adrp	x0, 1181 ; 0x70c000
000000000026fce4	add	x0, x0, #0xad8
000000000026fce8	add	x1, sp, #0x8
000000000026fcec	add	x2, sp, #0x8
000000000026fcf0	bl	__ZNSt3__16__treeIP27ITrackingStatisticsListenerNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000026fcf4	ldp	x29, x30, [sp, #0x10]
000000000026fcf8	add	sp, sp, #0x20
000000000026fcfc	ret
```

### `MouseSelectionTrackingStatistics::AddListener(ITrackingStatisticsListener*)`

- **符号原名**：`__ZN32MouseSelectionTrackingStatistics11AddListenerEP27ITrackingStatisticsListener`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
000000000026fd00	sub	sp, sp, #0x20
000000000026fd04	stp	x29, x30, [sp, #0x10]
000000000026fd08	add	x29, sp, #0x10
000000000026fd0c	str	x1, [sp, #0x8]
000000000026fd10	cbz	x1, 0x26fd24
000000000026fd14	add	x0, x0, #0x58
000000000026fd18	add	x1, sp, #0x8
000000000026fd1c	add	x2, sp, #0x8
000000000026fd20	bl	__ZNSt3__16__treeIP27ITrackingStatisticsListenerNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000026fd24	ldp	x29, x30, [sp, #0x10]
000000000026fd28	add	sp, sp, #0x20
000000000026fd2c	ret
```

### `MouseSelectionTrackingStatistics::SUpdate(cs::RectTemplate<double> const&, cs::RectTemplate<double> const&, cs::RectTemplate<double> const&, int, bool)`

- **符号原名**：`__ZN32MouseSelectionTrackingStatistics7SUpdateERKN2cs12RectTemplateIdEES4_S4_ib`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
0000000000270230	mov	x4, x3
0000000000270234	mov	x3, x2
0000000000270238	mov	x2, x1
000000000027023c	mov	x1, x0
0000000000270240	adrp	x0, 1180 ; 0x70c000
0000000000270244	add	x0, x0, #0xa80
0000000000270248	mov	w5, #0x0
000000000027024c	b	__ZN32MouseSelectionTrackingStatistics6UpdateERKN2cs12RectTemplateIdEES4_S4_ib
```

### `MouseSelectionTrackingStatistics::SUpdateDistanceAndAngle(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN32MouseSelectionTrackingStatistics23SUpdateDistanceAndAngleERKN2cs15PointTemplate3DIdEES4_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000270b50	mov	x2, x1
0000000000270b54	mov	x1, x0
0000000000270b58	adrp	x0, 1180 ; 0x70c000
0000000000270b5c	add	x0, x0, #0xa80
0000000000270b60	b	__ZN32MouseSelectionTrackingStatistics22UpdateDistanceAndAngleERKN2cs15PointTemplate3DIdEES4_
```

### `MouseSelectionTrackingStatistics::SUpdateSize(int const&, int const&)`

- **符号原名**：`__ZN32MouseSelectionTrackingStatistics11SUpdateSizeERKiS1_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000270e84	mov	x2, x1
0000000000270e88	mov	x1, x0
0000000000270e8c	adrp	x0, 1180 ; 0x70c000
0000000000270e90	add	x0, x0, #0xa80
0000000000270e94	b	__ZN32MouseSelectionTrackingStatistics10UpdateSizeERKiS1_
```

