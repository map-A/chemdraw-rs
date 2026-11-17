# 类反汇编规范：`GlobOrganizer`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：9

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `GlobOrganizer::~GlobOrganizer()` | 1 | Trivial/Inline |
| `GlobOrganizer::Free()` | 13 | Medium |
| `GlobOrganizer::GlobOrganizer()` | 32 | Medium |
| `GlobOrganizer::~GlobOrganizer()` | 5 | Medium |
| `GlobOrganizer::~GlobOrganizer()` | 23 | Medium |
| `GlobOrganizer::GetGlobIndex(int) const` | 36 | Complex |
| `GlobOrganizer::Retrieve(int)` | 95 | Complex |
| `GlobOrganizer::Store(ccSet const&, ccSet const&, bool)` | 134 | Complex |
| `GlobOrganizer::Dump()` | 359 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `GlobOrganizer::Dump()`

- **符号原名**：`__ZN13GlobOrganizer4DumpEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：359 行

```asm
00000000002f6758	sub	sp, sp, #0xc0
00000000002f675c	stp	d11, d10, [sp, #0x40]
00000000002f6760	stp	d9, d8, [sp, #0x50]
00000000002f6764	stp	x28, x27, [sp, #0x60]
00000000002f6768	stp	x26, x25, [sp, #0x70]
00000000002f676c	stp	x24, x23, [sp, #0x80]
00000000002f6770	stp	x22, x21, [sp, #0x90]
00000000002f6774	stp	x20, x19, [sp, #0xa0]
00000000002f6778	stp	x29, x30, [sp, #0xb0]
00000000002f677c	add	x29, sp, #0xb0
00000000002f6780	mov	x25, x0
00000000002f6784	adrp	x1, 1581 ; 0x923000
00000000002f6788	add	x1, x1, #0x674 ; literal pool for: "------  Globs  ------\n"
00000000002f678c	add	x0, sp, #0x28
00000000002f6790	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002f6794	adrp	x0, 1791 ; 0x9f5000
00000000002f6798	add	x0, x0, #0x968
00000000002f679c	add	x1, sp, #0x28
00000000002f67a0	bl	__ZN8ccOutput15SetFormatStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002f67a4	ldrsb	w8, [sp, #0x3f]
00000000002f67a8	tbz	w8, #0x1f, 0x2f67b4
00000000002f67ac	ldr	x0, [sp, #0x28]
00000000002f67b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f67b4	add	x20, x25, #0x60
00000000002f67b8	adrp	x1, 1581 ; 0x923000
00000000002f67bc	add	x1, x1, #0x68b ; literal pool for: "all glob bds"
00000000002f67c0	add	x0, sp, #0x28
00000000002f67c4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002f67c8	add	x1, sp, #0x28
00000000002f67cc	mov	x0, x20
00000000002f67d0	mov	w2, #-0x1
00000000002f67d4	bl	__ZNK5ccSet4DumpERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEi
00000000002f67d8	ldrsb	w8, [sp, #0x3f]
00000000002f67dc	tbz	w8, #0x1f, 0x2f67e8
00000000002f67e0	ldr	x0, [sp, #0x28]
00000000002f67e4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f67e8	ldp	x9, x8, [x25, #0xc0]
00000000002f67ec	sub	x8, x8, x9
00000000002f67f0	lsr	x8, x8, #5
00000000002f67f4	mov	w9, #0x6db7
00000000002f67f8	movk	w9, #0xb6db, lsl #16
00000000002f67fc	mul	w8, w8, w9
00000000002f6800	cmp	w8, #0x1
00000000002f6804	b.lt	0x2f6c74
00000000002f6808	mov	x19, #0x0
00000000002f680c	adrp	x22, 1791 ; 0x9f5000
00000000002f6810	add	x22, x22, #0x968
00000000002f6814	adrp	x8, 1635 ; 0x959000
00000000002f6818	ldr	d8, [x8, #0x478]
00000000002f681c	fmov	d9, #-0.50000000
00000000002f6820	fmov	d10, #0.50000000
00000000002f6824	adrp	x27, 1581 ; 0x923000
00000000002f6828	add	x27, x27, #0x6d2 ; literal pool for: "%10.2lf"
00000000002f682c	adrp	x23, 1581 ; 0x923000
00000000002f6830	add	x23, x23, #0x6ee ; literal pool for: "%4X/%4X  "
00000000002f6834	adrp	x20, 1581 ; 0x923000
00000000002f6838	add	x20, x20, #0x6ac ; literal pool for: "%7d   "
00000000002f683c	str	x25, [sp, #0x8]
00000000002f6840	add	x0, sp, #0x28
00000000002f6844	adrp	x1, 1581 ; 0x923000
00000000002f6848	add	x1, x1, #0x698 ; literal pool for: "#%2d: bds="
00000000002f684c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002f6850	add	x1, sp, #0x28
00000000002f6854	mov	x0, x22
00000000002f6858	bl	__ZN8ccOutput15SetFormatStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002f685c	mov	x0, x22
00000000002f6860	mov	x1, x19
00000000002f6864	bl	__ZN8ccOutputlsEi
00000000002f6868	ldrsb	w8, [sp, #0x3f]
00000000002f686c	tbz	w8, #0x1f, 0x2f6878
00000000002f6870	ldr	x0, [sp, #0x28]
00000000002f6874	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f6878	ldr	x26, [x25, #0xc0]
00000000002f687c	mov	w8, #0xe0
00000000002f6880	madd	x24, x19, x8, x26
00000000002f6884	add	x0, x24, #0x30
00000000002f6888	bl	__ZNK5ccSet4DumpEv
00000000002f688c	add	x0, sp, #0x28
00000000002f6890	adrp	x1, 1581 ; 0x923000
00000000002f6894	add	x1, x1, #0x6a3 ; literal pool for: "  Atoms:"
00000000002f6898	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002f689c	add	x1, sp, #0x28
00000000002f68a0	mov	x0, x22
00000000002f68a4	bl	__ZN8ccOutput15SetFormatStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002f68a8	ldrsb	w8, [sp, #0x3f]
00000000002f68ac	tbz	w8, #0x1f, 0x2f68b8
00000000002f68b0	ldr	x0, [sp, #0x28]
00000000002f68b4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f68b8	mov	w8, #0xe0
00000000002f68bc	madd	x8, x19, x8, x26
00000000002f68c0	add	x28, x8, #0x88
00000000002f68c4	mov	x0, x28
00000000002f68c8	mov	w1, #-0x1
00000000002f68cc	bl	__ZNK5ccSet7NextMemEi
00000000002f68d0	cmn	w0, #0x1
00000000002f68d4	b.eq	0x2f6928
00000000002f68d8	mov	x21, x0
00000000002f68dc	add	x0, sp, #0x28
00000000002f68e0	mov	x1, x20
00000000002f68e4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002f68e8	add	x1, sp, #0x28
00000000002f68ec	mov	x0, x22
00000000002f68f0	bl	__ZN8ccOutput15SetFormatStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002f68f4	mov	x0, x22
00000000002f68f8	mov	x1, x21
00000000002f68fc	bl	__ZN8ccOutputlsEi
00000000002f6900	ldrsb	w8, [sp, #0x3f]
00000000002f6904	tbz	w8, #0x1f, 0x2f6910
00000000002f6908	ldr	x0, [sp, #0x28]
00000000002f690c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f6910	mov	x0, x28
00000000002f6914	mov	x1, x21
00000000002f6918	bl	__ZNK5ccSet7NextMemEi
00000000002f691c	mov	x21, x0
00000000002f6920	cmn	w0, #0x1
00000000002f6924	b.ne	0x2f68dc
00000000002f6928	add	x0, sp, #0x28
00000000002f692c	adrp	x1, 1581 ; 0x923000
00000000002f6930	add	x1, x1, #0x6b3 ; literal pool for: "\n    CFS:"
00000000002f6934	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002f6938	add	x1, sp, #0x28
00000000002f693c	mov	x0, x22
00000000002f6940	bl	__ZN8ccOutput15SetFormatStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002f6944	ldrsb	w8, [sp, #0x3f]
00000000002f6948	tbz	w8, #0x1f, 0x2f6954
00000000002f694c	ldr	x0, [sp, #0x28]
00000000002f6950	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f6954	mov	x20, #0x0
00000000002f6958	mov	x21, #0x0
00000000002f695c	str	x19, [sp, #0x10]
00000000002f6960	mov	w8, #0xe0
00000000002f6964	madd	x8, x19, x8, x26
00000000002f6968	add	x19, x8, #0xdc
00000000002f696c	ldr	w0, [x19]
00000000002f6970	tbz	w0, #0x1f, 0x2f6980
00000000002f6974	mov	x0, x28
00000000002f6978	bl	__ZNK5ccSet14CountTotalBitsEv
00000000002f697c	str	w0, [x19]
00000000002f6980	cmp	x21, w0, sxtw
00000000002f6984	b.ge	0x2f6a08
00000000002f6988	add	x0, sp, #0x28
00000000002f698c	adrp	x1, 1581 ; 0x923000
00000000002f6990	add	x1, x1, #0x6bd ; literal pool for: "  %3d..%3d"
00000000002f6994	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002f6998	add	x1, sp, #0x28
00000000002f699c	mov	x0, x22
00000000002f69a0	bl	__ZN8ccOutput15SetFormatStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002f69a4	ldr	x8, [x24]
00000000002f69a8	ldr	d0, [x8, x20]
00000000002f69ac	fmul	d0, d0, d8
00000000002f69b0	fcmp	d0, #0.0
00000000002f69b4	fcsel	d1, d10, d9, gt
00000000002f69b8	fadd	d0, d0, d1
00000000002f69bc	fcvtzs	w1, d0
00000000002f69c0	mov	x0, x22
00000000002f69c4	bl	__ZN8ccOutputlsEi
00000000002f69c8	ldr	x8, [x24]
00000000002f69cc	add	x8, x8, x20
00000000002f69d0	ldr	d0, [x8, #0x8]
00000000002f69d4	fmul	d0, d0, d8
00000000002f69d8	fcmp	d0, #0.0
00000000002f69dc	fcsel	d1, d10, d9, gt
00000000002f69e0	fadd	d0, d0, d1
00000000002f69e4	fcvtzs	w1, d0
00000000002f69e8	bl	__ZN8ccOutputlsEi
00000000002f69ec	ldrsb	w8, [sp, #0x3f]
00000000002f69f0	tbz	w8, #0x1f, 0x2f69fc
00000000002f69f4	ldr	x0, [sp, #0x28]
00000000002f69f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f69fc	add	x21, x21, #0x1
00000000002f6a00	add	x20, x20, #0x10
00000000002f6a04	b	0x2f696c
00000000002f6a08	add	x0, sp, #0x28
00000000002f6a0c	adrp	x1, 1581 ; 0x923000
00000000002f6a10	add	x1, x1, #0x6c8 ; literal pool for: "\n    V X:"
00000000002f6a14	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002f6a18	add	x1, sp, #0x28
00000000002f6a1c	mov	x0, x22
00000000002f6a20	bl	__ZN8ccOutput15SetFormatStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002f6a24	ldrsb	w8, [sp, #0x3f]
00000000002f6a28	tbz	w8, #0x1f, 0x2f6a34
00000000002f6a2c	ldr	x0, [sp, #0x28]
00000000002f6a30	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f6a34	mov	x20, #0x0
00000000002f6a38	mov	x21, #0x0
00000000002f6a3c	ldr	x8, [sp, #0x10]
00000000002f6a40	mov	w9, #0xe0
00000000002f6a44	madd	x8, x8, x9, x26
00000000002f6a48	add	x26, x8, #0x18
00000000002f6a4c	ldr	w0, [x19]
00000000002f6a50	tbz	w0, #0x1f, 0x2f6a60
00000000002f6a54	mov	x0, x28
00000000002f6a58	bl	__ZNK5ccSet14CountTotalBitsEv
00000000002f6a5c	str	w0, [x19]
00000000002f6a60	cmp	x21, w0, sxtw
00000000002f6a64	b.ge	0x2f6aac
00000000002f6a68	add	x0, sp, #0x28
00000000002f6a6c	mov	x1, x27
00000000002f6a70	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002f6a74	add	x1, sp, #0x28
00000000002f6a78	mov	x0, x22
00000000002f6a7c	bl	__ZN8ccOutput15SetFormatStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002f6a80	ldr	x8, [x26]
00000000002f6a84	ldr	d0, [x8, x20]
00000000002f6a88	mov	x0, x22
00000000002f6a8c	bl	__ZN8ccOutputlsEd
00000000002f6a90	ldrsb	w8, [sp, #0x3f]
00000000002f6a94	tbz	w8, #0x1f, 0x2f6aa0
00000000002f6a98	ldr	x0, [sp, #0x28]
00000000002f6a9c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f6aa0	add	x21, x21, #0x1
00000000002f6aa4	add	x20, x20, #0x10
00000000002f6aa8	b	0x2f6a4c
00000000002f6aac	add	x0, sp, #0x28
00000000002f6ab0	adrp	x1, 1581 ; 0x923000
00000000002f6ab4	add	x1, x1, #0x6da ; literal pool for: "\n    V Y:"
00000000002f6ab8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002f6abc	add	x1, sp, #0x28
00000000002f6ac0	mov	x0, x22
00000000002f6ac4	bl	__ZN8ccOutput15SetFormatStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002f6ac8	ldrsb	w8, [sp, #0x3f]
00000000002f6acc	tbz	w8, #0x1f, 0x2f6ad8
00000000002f6ad0	ldr	x0, [sp, #0x28]
00000000002f6ad4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f6ad8	mov	x20, #0x0
00000000002f6adc	mov	w21, #0x8
00000000002f6ae0	ldr	w0, [x19]
00000000002f6ae4	tbz	w0, #0x1f, 0x2f6af4
00000000002f6ae8	mov	x0, x28
00000000002f6aec	bl	__ZNK5ccSet14CountTotalBitsEv
00000000002f6af0	str	w0, [x19]
00000000002f6af4	cmp	x20, w0, sxtw
00000000002f6af8	b.ge	0x2f6b40
00000000002f6afc	add	x0, sp, #0x28
00000000002f6b00	mov	x1, x27
00000000002f6b04	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002f6b08	add	x1, sp, #0x28
00000000002f6b0c	mov	x0, x22
00000000002f6b10	bl	__ZN8ccOutput15SetFormatStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002f6b14	ldr	x8, [x26]
00000000002f6b18	ldr	d0, [x8, x21]
00000000002f6b1c	mov	x0, x22
00000000002f6b20	bl	__ZN8ccOutputlsEd
00000000002f6b24	ldrsb	w8, [sp, #0x3f]
00000000002f6b28	tbz	w8, #0x1f, 0x2f6b34
00000000002f6b2c	ldr	x0, [sp, #0x28]
00000000002f6b30	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f6b34	add	x20, x20, #0x1
00000000002f6b38	add	x21, x21, #0x10
00000000002f6b3c	b	0x2f6ae0
; ... (truncated 109 instructions)
```

### `GlobOrganizer::Store(ccSet const&, ccSet const&, bool)`

- **符号原名**：`__ZN13GlobOrganizer5StoreERK5ccSetS2_b`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：134 行

```asm
00000000002f6540	sub	sp, sp, #0x60
00000000002f6544	stp	x26, x25, [sp, #0x10]
00000000002f6548	stp	x24, x23, [sp, #0x20]
00000000002f654c	stp	x22, x21, [sp, #0x30]
00000000002f6550	stp	x20, x19, [sp, #0x40]
00000000002f6554	stp	x29, x30, [sp, #0x50]
00000000002f6558	add	x29, sp, #0x50
00000000002f655c	mov	x23, x3
00000000002f6560	mov	x21, x2
00000000002f6564	mov	x20, x1
00000000002f6568	mov	x19, x0
00000000002f656c	mov	x24, x0
00000000002f6570	ldp	x8, x9, [x24, #0xc0]!
00000000002f6574	sub	x8, x9, x8
00000000002f6578	asr	x8, x8, #5
00000000002f657c	mov	x9, #0x6db7
00000000002f6580	movk	x9, #0xb6db, lsl #16
00000000002f6584	movk	x9, #0xdb6d, lsl #32
00000000002f6588	movk	x9, #0x6db6, lsl #48
00000000002f658c	mul	x22, x8, x9
00000000002f6590	add	w8, w22, #0x1
00000000002f6594	sxtw	x1, w8
00000000002f6598	mov	x0, x24
00000000002f659c	bl	__ZNSt3__16vectorI10GlobPacketNS_9allocatorIS1_EEE6resizeEm
00000000002f65a0	sxtw	x26, w22
00000000002f65a4	ldr	x8, [x24]
00000000002f65a8	lsl	x9, x26, #8
00000000002f65ac	sub	x25, x9, x26, lsl #5
00000000002f65b0	add	x8, x8, x25
00000000002f65b4	add	x0, x8, #0x30
00000000002f65b8	mov	x1, x21
00000000002f65bc	bl	__ZN5ccSetaSERKS_
00000000002f65c0	ldr	x8, [x24]
00000000002f65c4	add	x8, x8, x25
00000000002f65c8	add	x0, x8, #0x88
00000000002f65cc	mov	x1, x20
00000000002f65d0	bl	__ZN5ccSetaSERKS_
00000000002f65d4	ldr	x8, [x24]
00000000002f65d8	add	x25, x8, x25
00000000002f65dc	ldr	w0, [x20, #0x54]
00000000002f65e0	tbz	w0, #0x1f, 0x2f65f0
00000000002f65e4	mov	x0, x20
00000000002f65e8	bl	__ZNK5ccSet14CountTotalBitsEv
00000000002f65ec	str	w0, [x20, #0x54]
00000000002f65f0	sxtw	x1, w0
00000000002f65f4	mov	x0, x25
00000000002f65f8	bl	__ZNSt3__16vectorI8ccSectorNS_9allocatorIS1_EEE6resizeEm
00000000002f65fc	ldr	x8, [x24]
00000000002f6600	mov	w9, #0xe0
00000000002f6604	smaddl	x8, w26, w9, x8
00000000002f6608	add	x24, x8, #0x18
00000000002f660c	ldr	w0, [x20, #0x54]
00000000002f6610	tbz	w0, #0x1f, 0x2f6620
00000000002f6614	mov	x0, x20
00000000002f6618	bl	__ZNK5ccSet14CountTotalBitsEv
00000000002f661c	str	w0, [x20, #0x54]
00000000002f6620	sxtw	x1, w0
00000000002f6624	mov	x0, x24
00000000002f6628	bl	__ZNSt3__16vectorI9ccPoint2DNS_9allocatorIS1_EEE6resizeEm
00000000002f662c	fmov	d0, #1.00000000
00000000002f6630	str	q0, [sp]
00000000002f6634	tbnz	w23, #0x0, 0x2f6690
00000000002f6638	ldr	x8, [x19, #0xb8]
00000000002f663c	add	x0, x8, #0x1a8
00000000002f6640	mov	x1, x20
00000000002f6644	bl	__ZNK5ccSet10IntersectsERKS_
00000000002f6648	tbnz	w0, #0x0, 0x2f6690
00000000002f664c	ldr	x8, [x19, #0xb8]
00000000002f6650	ldr	x0, [x8, #0x28]
00000000002f6654	ldr	x8, [x0]
00000000002f6658	ldr	x8, [x8, #0xc0]
00000000002f665c	mov	x1, x21
00000000002f6660	mov	w2, #0x0
00000000002f6664	blr	x8
00000000002f6668	adrp	x8, 1647 ; 0x965000
00000000002f666c	add	x8, x8, #0xce8
00000000002f6670	ldr	d1, [x8]
00000000002f6674	fadd	d1, d1, d1
00000000002f6678	fcmp	d0, d1
00000000002f667c	b.le	0x2f6690
00000000002f6680	ldr	x8, [x19, #0xb8]
00000000002f6684	ldr	d1, [x8, #0x78]
00000000002f6688	fdiv	d0, d1, d0
00000000002f668c	str	q0, [sp]
00000000002f6690	mov	w23, #-0x1
00000000002f6694	mov	x0, x20
00000000002f6698	mov	w1, #-0x1
00000000002f669c	bl	__ZNK5ccSet7NextMemEi
00000000002f66a0	cmn	w0, #0x1
00000000002f66a4	b.eq	0x2f670c
00000000002f66a8	mov	x1, x0
00000000002f66ac	mov	x24, #0x0
00000000002f66b0	mov	w25, #0xe0
00000000002f66b4	ldp	x8, x9, [x19, #0xb8]
00000000002f66b8	ldr	x10, [x8, #0x788]
00000000002f66bc	add	x10, x10, w1, sxtw #4
00000000002f66c0	smaddl	x9, w26, w25, x9
00000000002f66c4	ldr	x11, [x9]
00000000002f66c8	add	x11, x11, x24
00000000002f66cc	ldr	d0, [x10]
00000000002f66d0	str	d0, [x11]
00000000002f66d4	ldr	d0, [x10, #0x8]
00000000002f66d8	str	d0, [x11, #0x8]
00000000002f66dc	ldr	x8, [x8, #0x7d0]
00000000002f66e0	ldr	x9, [x9, #0x18]
00000000002f66e4	ldr	q0, [x8, w1, sxtw #4]
00000000002f66e8	ldr	q1, [sp]
00000000002f66ec	fmul.2d	v0, v0, v1[0]
00000000002f66f0	str	q0, [x9, x24]
00000000002f66f4	mov	x0, x20
00000000002f66f8	bl	__ZNK5ccSet7NextMemEi
00000000002f66fc	mov	x1, x0
00000000002f6700	add	x24, x24, #0x10
00000000002f6704	cmn	w0, #0x1
00000000002f6708	b.ne	0x2f66b4
00000000002f670c	add	x0, x19, #0x8
00000000002f6710	mov	x1, x20
00000000002f6714	bl	__ZN5ccSetpLERKS_
00000000002f6718	add	x0, x19, #0x60
00000000002f671c	mov	x1, x21
00000000002f6720	bl	__ZN5ccSetpLERKS_
00000000002f6724	ldr	x0, [x19, #0xb8]
00000000002f6728	mov	x1, x20
00000000002f672c	mov	x2, x22
00000000002f6730	ldr	q0, [sp]
00000000002f6734	bl	__ZN3SDG20StashAnyVirtualSpiroERK5ccSetid
00000000002f6738	str	w23, [x19, #0xd8]
00000000002f673c	ldp	x29, x30, [sp, #0x50]
00000000002f6740	ldp	x20, x19, [sp, #0x40]
00000000002f6744	ldp	x22, x21, [sp, #0x30]
00000000002f6748	ldp	x24, x23, [sp, #0x20]
00000000002f674c	ldp	x26, x25, [sp, #0x10]
00000000002f6750	add	sp, sp, #0x60
00000000002f6754	ret
```

### `GlobOrganizer::Retrieve(int)`

- **符号原名**：`__ZN13GlobOrganizer8RetrieveEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：95 行

```asm
00000000002f63c4	sub	sp, sp, #0xa0
00000000002f63c8	stp	x24, x23, [sp, #0x60]
00000000002f63cc	stp	x22, x21, [sp, #0x70]
00000000002f63d0	stp	x20, x19, [sp, #0x80]
00000000002f63d4	stp	x29, x30, [sp, #0x90]
00000000002f63d8	add	x29, sp, #0x90
00000000002f63dc	mov	x19, x0
00000000002f63e0	bl	__ZNK13GlobOrganizer12GetGlobIndexEi
00000000002f63e4	mov	x20, x0
00000000002f63e8	ldr	w8, [x19, #0xd8]
00000000002f63ec	cmp	w0, w8
00000000002f63f0	b.ne	0x2f63fc
00000000002f63f4	sxtw	x22, w20
00000000002f63f8	b	0x2f6500
00000000002f63fc	sxtw	x22, w20
00000000002f6400	ldr	x8, [x19, #0xc0]
00000000002f6404	mov	w9, #0xe0
00000000002f6408	smaddl	x8, w20, w9, x8
00000000002f640c	add	x0, x8, #0x88
00000000002f6410	mov	w1, #-0x1
00000000002f6414	bl	__ZNK5ccSet7NextMemEi
00000000002f6418	cmn	w0, #0x1
00000000002f641c	b.eq	0x2f6498
00000000002f6420	mov	x1, x0
00000000002f6424	mov	x21, #0x0
00000000002f6428	lsl	x8, x22, #8
00000000002f642c	sub	x23, x8, x22, lsl #5
00000000002f6430	mov	w24, #0x1
00000000002f6434	ldp	x9, x8, [x19, #0xb8]
00000000002f6438	add	x8, x8, x23
00000000002f643c	ldr	x10, [x8]
00000000002f6440	add	x10, x10, x21
00000000002f6444	ldr	x11, [x9, #0x788]
00000000002f6448	add	x11, x11, w1, sxtw #4
00000000002f644c	ldr	d0, [x10]
00000000002f6450	str	d0, [x11]
00000000002f6454	ldr	d0, [x10, #0x8]
00000000002f6458	str	d0, [x11, #0x8]
00000000002f645c	ldr	x8, [x8, #0x18]
00000000002f6460	ldr	x9, [x9, #0x7d0]
00000000002f6464	ldr	q0, [x8, x21]
00000000002f6468	str	q0, [x9, w1, sxtw #4]
00000000002f646c	ldr	x8, [x19, #0xb8]
00000000002f6470	ldr	x8, [x8, #0x798]
00000000002f6474	strb	w24, [x8, w1, sxtw]
00000000002f6478	ldr	x8, [x19, #0xc0]
00000000002f647c	add	x8, x8, x23
00000000002f6480	add	x0, x8, #0x88
00000000002f6484	bl	__ZNK5ccSet7NextMemEi
00000000002f6488	mov	x1, x0
00000000002f648c	add	x21, x21, #0x10
00000000002f6490	cmn	w0, #0x1
00000000002f6494	b.ne	0x2f6434
00000000002f6498	mov	w8, #0xe0
00000000002f649c	ldp	x10, x9, [x19, #0xb8]
00000000002f64a0	smaddl	x8, w22, w8, x9
00000000002f64a4	add	x0, x8, #0x88
00000000002f64a8	ldr	x1, [x10, #0x58]
00000000002f64ac	add	x8, sp, #0x8
00000000002f64b0	bl	__ZNK5ccSetanERKS_
00000000002f64b4	add	x0, sp, #0x8
00000000002f64b8	mov	w1, #-0x1
00000000002f64bc	bl	__ZNK5ccSet7NextMemEi
00000000002f64c0	mov	x21, x0
00000000002f64c4	cmn	w21, #0x1
00000000002f64c8	b.eq	0x2f64f4
00000000002f64cc	ldr	x8, [x19, #0xb8]
00000000002f64d0	add	x0, x8, #0xd80
00000000002f64d4	mov	x1, x21
00000000002f64d8	mov	x2, x20
00000000002f64dc	bl	__ZN10CSpiroList13DownloadSpiroEii
00000000002f64e0	add	x0, sp, #0x8
00000000002f64e4	mov	x1, x21
00000000002f64e8	bl	__ZNK5ccSet7NextMemEi
00000000002f64ec	mov	x21, x0
00000000002f64f0	b	0x2f64c4
00000000002f64f4	str	w20, [x19, #0xd8]
00000000002f64f8	add	x0, sp, #0x8
00000000002f64fc	bl	__ZN5ccSetD1Ev
00000000002f6500	ldr	x8, [x19, #0xc0]
00000000002f6504	mov	w9, #0xe0
00000000002f6508	smaddl	x8, w22, w9, x8
00000000002f650c	add	x0, x8, #0x30
00000000002f6510	ldp	x29, x30, [sp, #0x90]
00000000002f6514	ldp	x20, x19, [sp, #0x80]
00000000002f6518	ldp	x22, x21, [sp, #0x70]
00000000002f651c	ldp	x24, x23, [sp, #0x60]
00000000002f6520	add	sp, sp, #0xa0
00000000002f6524	ret
00000000002f6528	b	0x2f652c
00000000002f652c	mov	x19, x0
00000000002f6530	add	x0, sp, #0x8
00000000002f6534	bl	__ZN5ccSetD1Ev
00000000002f6538	mov	x0, x19
00000000002f653c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `GlobOrganizer::GetGlobIndex(int) const`

- **符号原名**：`__ZNK13GlobOrganizer12GetGlobIndexEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
00000000002f6334	stp	x24, x23, [sp, #-0x40]!
00000000002f6338	stp	x22, x21, [sp, #0x10]
00000000002f633c	stp	x20, x19, [sp, #0x20]
00000000002f6340	stp	x29, x30, [sp, #0x30]
00000000002f6344	add	x29, sp, #0x30
00000000002f6348	ldp	x8, x9, [x0, #0xc0]
00000000002f634c	sub	x9, x9, x8
00000000002f6350	lsr	x9, x9, #5
00000000002f6354	mov	w22, #0x6db7
00000000002f6358	movk	w22, #0xb6db, lsl #16
00000000002f635c	mul	w9, w9, w22
00000000002f6360	cmp	w9, #0x1
00000000002f6364	b.lt	0x2f63a8
00000000002f6368	mov	x20, x1
00000000002f636c	mov	x21, x0
00000000002f6370	mov	x19, #0x0
00000000002f6374	mov	w23, #0x30
00000000002f6378	add	x0, x8, x23
00000000002f637c	mov	x1, x20
00000000002f6380	bl	__ZNK5ccSet5IsMemEi
00000000002f6384	tbnz	w0, #0x0, 0x2f63ac
00000000002f6388	add	x19, x19, #0x1
00000000002f638c	ldp	x8, x9, [x21, #0xc0]
00000000002f6390	sub	x9, x9, x8
00000000002f6394	lsr	x9, x9, #5
00000000002f6398	mul	w9, w9, w22
00000000002f639c	add	x23, x23, #0xe0
00000000002f63a0	cmp	x19, w9, sxtw
00000000002f63a4	b.lt	0x2f6378
00000000002f63a8	mov	w19, #-0x1
00000000002f63ac	mov	x0, x19
00000000002f63b0	ldp	x29, x30, [sp, #0x30]
00000000002f63b4	ldp	x20, x19, [sp, #0x20]
00000000002f63b8	ldp	x22, x21, [sp, #0x10]
00000000002f63bc	ldp	x24, x23, [sp], #0x40
00000000002f63c0	ret
```

### `GlobOrganizer::GlobOrganizer()`

- **符号原名**：`__ZN13GlobOrganizerC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
0000000000151fa8	stp	x22, x21, [sp, #-0x30]!
0000000000151fac	stp	x20, x19, [sp, #0x10]
0000000000151fb0	stp	x29, x30, [sp, #0x20]
0000000000151fb4	add	x29, sp, #0x20
0000000000151fb8	mov	x19, x0
0000000000151fbc	adrp	x8, 2160 ; 0x9c1000
0000000000151fc0	add	x8, x8, #0xe80
0000000000151fc4	add	x8, x8, #0x10
0000000000151fc8	mov	x21, x0
0000000000151fcc	str	x8, [x21], #0x60
0000000000151fd0	add	x20, x0, #0x8
0000000000151fd4	mov	x0, x20
0000000000151fd8	mov	w1, #-0x1
0000000000151fdc	bl	__ZN5ccSetC1Ei
0000000000151fe0	mov	x0, x21
0000000000151fe4	mov	w1, #-0x1
0000000000151fe8	bl	__ZN5ccSetC1Ei
0000000000151fec	movi.2d	v0, #0000000000000000
0000000000151ff0	stur	q0, [x19, #0xc8]
0000000000151ff4	stur	q0, [x19, #0xb8]
0000000000151ff8	mov	w8, #0x1
0000000000151ffc	str	w8, [x19, #0xd8]
0000000000152000	mov	x0, x19
0000000000152004	ldp	x29, x30, [sp, #0x20]
0000000000152008	ldp	x20, x19, [sp, #0x10]
000000000015200c	ldp	x22, x21, [sp], #0x30
0000000000152010	ret
0000000000152014	mov	x19, x0
0000000000152018	mov	x0, x20
000000000015201c	bl	__ZN5ccSetD1Ev
0000000000152020	mov	x0, x19
0000000000152024	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `GlobOrganizer::~GlobOrganizer()`

- **符号原名**：`__ZN13GlobOrganizerD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
0000000000152164	sub	sp, sp, #0x30
0000000000152168	stp	x20, x19, [sp, #0x10]
000000000015216c	stp	x29, x30, [sp, #0x20]
0000000000152170	add	x29, sp, #0x20
0000000000152174	mov	x19, x0
0000000000152178	adrp	x8, 2159 ; 0x9c1000
000000000015217c	add	x8, x8, #0xe80
0000000000152180	add	x8, x8, #0x10
0000000000152184	mov	x20, x0
0000000000152188	str	x8, [x20], #0x8
000000000015218c	add	x8, x0, #0xc0
0000000000152190	str	x8, [sp, #0x8]
0000000000152194	add	x0, sp, #0x8
0000000000152198	bl	__ZNSt3__16vectorI10GlobPacketNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000015219c	add	x0, x19, #0x60
00000000001521a0	bl	__ZN5ccSetD1Ev
00000000001521a4	mov	x0, x20
00000000001521a8	bl	__ZN5ccSetD1Ev
00000000001521ac	mov	x0, x19
00000000001521b0	ldp	x29, x30, [sp, #0x20]
00000000001521b4	ldp	x20, x19, [sp, #0x10]
00000000001521b8	add	sp, sp, #0x30
00000000001521bc	ret
```

### `GlobOrganizer::Free()`

- **符号原名**：`__ZN13GlobOrganizer4FreeEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
0000000000151350	stp	x20, x19, [sp, #-0x20]!
0000000000151354	stp	x29, x30, [sp, #0x10]
0000000000151358	add	x29, sp, #0x10
000000000015135c	mov	x19, x0
0000000000151360	add	x0, x0, #0xc0
0000000000151364	mov	x1, #0x0
0000000000151368	bl	__ZNSt3__16vectorI10GlobPacketNS_9allocatorIS1_EEE6resizeEm
000000000015136c	add	x0, x19, #0x8
0000000000151370	bl	__ZN5ccSet5clearEv
0000000000151374	add	x0, x19, #0x60
0000000000151378	ldp	x29, x30, [sp, #0x10]
000000000015137c	ldp	x20, x19, [sp], #0x20
0000000000151380	b	__ZN5ccSet5clearEv
```

### `GlobOrganizer::~GlobOrganizer()`

- **符号原名**：`__ZN13GlobOrganizerD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000152028	stp	x29, x30, [sp, #-0x10]!
000000000015202c	mov	x29, sp
0000000000152030	bl	__ZN13GlobOrganizerD2Ev
0000000000152034	ldp	x29, x30, [sp], #0x10
0000000000152038	b	0x889280 ; symbol stub for: __ZdlPv
```

