# 类反汇编规范：`ComplementaryFragmentArranger`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ComplementaryFragmentArranger::RotateComplements(ComplementaryFragmentNetwork const&) const` | 215 | Complex |
| `ComplementaryFragmentArranger::CleanExpandedBases(ComplementaryFragmentNetwork const&) const` | 87 | Complex |
| `ComplementaryFragmentArranger::Requires180DegreeRotation(CDFragment const&)` | 109 | Complex |
| `ComplementaryFragmentArranger::StoreNetworkPosition(ComplementaryFragmentNetwork const&)` | 31 | Medium |
| `ComplementaryFragmentArranger::RestoreNetworkPosition(ComplementaryFragmentNetwork const&) const` | 108 | Complex |
| `ComplementaryFragmentArranger::ApplyHorizontalAlignmentToComplements(ComplementaryFragmentNetwork const&) const` | 242 | Complex |
| `ComplementaryFragmentArranger::ApplyVerticalOffsetsToComplements(ComplementaryFragmentNetwork const&) const` | 421 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ComplementaryFragmentArranger::ApplyVerticalOffsetsToComplements(ComplementaryFragmentNetwork const&) const`

- **符号原名**：`__ZNK29ComplementaryFragmentArranger33ApplyVerticalOffsetsToComplementsERK28ComplementaryFragmentNetwork`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：421 行

```asm
00000000000ca630	stp	d13, d12, [sp, #-0x90]!
00000000000ca634	stp	d11, d10, [sp, #0x10]
00000000000ca638	stp	d9, d8, [sp, #0x20]
00000000000ca63c	stp	x28, x27, [sp, #0x30]
00000000000ca640	stp	x26, x25, [sp, #0x40]
00000000000ca644	stp	x24, x23, [sp, #0x50]
00000000000ca648	stp	x22, x21, [sp, #0x60]
00000000000ca64c	stp	x20, x19, [sp, #0x70]
00000000000ca650	stp	x29, x30, [sp, #0x80]
00000000000ca654	add	x29, sp, #0x80
00000000000ca658	sub	sp, sp, #0x1b0
00000000000ca65c	ldp	x21, x8, [x1]
00000000000ca660	str	x8, [sp, #0x8]
00000000000ca664	cmp	x21, x8
00000000000ca668	b.eq	0xcac04
00000000000ca66c	add	x23, sp, #0x120
00000000000ca670	add	x8, sp, #0x68
00000000000ca674	add	x24, x8, #0x8
00000000000ca678	add	x8, sp, #0x80
00000000000ca67c	add	x8, x8, #0x20
00000000000ca680	str	x8, [sp]
00000000000ca684	add	x8, sp, #0x108
00000000000ca688	add	x26, x8, #0x8
00000000000ca68c	add	x8, sp, #0xb8
00000000000ca690	add	x8, x8, #0x8
00000000000ca694	str	x8, [sp, #0x10]
00000000000ca698	sub	x8, x29, #0xb0
00000000000ca69c	add	x8, x8, #0x8
00000000000ca6a0	str	x8, [sp, #0x30]
00000000000ca6a4	mov	x22, #0x10000000000000
00000000000ca6a8	mov	x25, #0x7fefffffffffffff
00000000000ca6ac	movi	d8, #0000000000000000
00000000000ca6b0	adrp	x8, 1216 ; 0x58a000
00000000000ca6b4	ldr	q0, [x8, #0xe90]
00000000000ca6b8	str	q0, [sp, #0x20]
00000000000ca6bc	movi.2d	v0, #0000000000000000
00000000000ca6c0	stp	q0, q0, [sp, #0x90]
00000000000ca6c4	str	q0, [sp, #0x80]
00000000000ca6c8	ldr	x1, [x21]
00000000000ca6cc	add	x8, sp, #0xb8
00000000000ca6d0	mov	x0, x21
00000000000ca6d4	bl	__ZNK28ComplementaryFragmentNetwork14ConnectedGroup8GetEdgesERK10CDFragment
00000000000ca6d8	ldp	x20, x19, [sp, #0xb8]
00000000000ca6dc	cmp	x20, x19
00000000000ca6e0	b.eq	0xca708
00000000000ca6e4	ldr	x8, [x20]
00000000000ca6e8	stur	x8, [x29, #-0xb0]
00000000000ca6ec	add	x0, sp, #0x80
00000000000ca6f0	sub	x1, x29, #0xb0
00000000000ca6f4	bl	__ZNSt3__15dequeIPKN28ComplementaryFragmentNetwork4EdgeENS_9allocatorIS4_EEE9push_backERKS4_
00000000000ca6f8	add	x20, x20, #0x8
00000000000ca6fc	cmp	x20, x19
00000000000ca700	b.ne	0xca6e4
00000000000ca704	ldr	x20, [sp, #0xb8]
00000000000ca708	cbz	x20, 0xca718
00000000000ca70c	str	x20, [sp, #0xc0]
00000000000ca710	mov	x0, x20
00000000000ca714	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000ca718	stp	xzr, xzr, [x24]
00000000000ca71c	str	x24, [sp, #0x68]
00000000000ca720	ldr	x8, [x21]
00000000000ca724	str	x8, [sp, #0xb8]
00000000000ca728	add	x0, sp, #0x68
00000000000ca72c	add	x1, sp, #0xb8
00000000000ca730	add	x2, sp, #0xb8
00000000000ca734	bl	__ZNSt3__16__treeIPK10CDFragmentNS_4lessIS3_EENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS3_JS3_EEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000000ca738	ldp	x8, x9, [sp, #0x80]
00000000000ca73c	stp	x8, x9, [sp, #0x38]
00000000000ca740	ldr	q0, [sp, #0x90]
00000000000ca744	stur	q0, [sp, #0x48]
00000000000ca748	movi.2d	v0, #0000000000000000
00000000000ca74c	stp	q0, q0, [sp, #0x80]
00000000000ca750	ldp	x8, x9, [sp, #0xa0]
00000000000ca754	stp	x8, x9, [sp, #0x58]
00000000000ca758	ldr	x8, [sp]
00000000000ca75c	stp	xzr, xzr, [x8]
00000000000ca760	cbz	x9, 0xcabd8
00000000000ca764	str	x21, [sp, #0x18]
00000000000ca768	ldr	x8, [sp, #0x40]
00000000000ca76c	ldr	x9, [sp, #0x58]
00000000000ca770	lsr	x10, x9, #6
00000000000ca774	and	x10, x10, #0x3fffffffffffff8
00000000000ca778	ldr	x8, [x8, x10]
00000000000ca77c	and	x9, x9, #0x1ff
00000000000ca780	ldr	x19, [x8, x9, lsl #3]
00000000000ca784	ldr	x8, [sp, #0x70]
00000000000ca788	cbz	x8, 0xca7b0
00000000000ca78c	ldr	x9, [x19, #0x28]
00000000000ca790	ldr	x10, [x8, #0x20]
00000000000ca794	cmp	x9, x10
00000000000ca798	b.lo	0xca7a8
00000000000ca79c	cmp	x10, x9
00000000000ca7a0	b.hs	0xcaafc
00000000000ca7a4	add	x8, x8, #0x8
00000000000ca7a8	ldr	x8, [x8]
00000000000ca7ac	cbnz	x8, 0xca790
00000000000ca7b0	ldr	x0, [x19, #0x10]
00000000000ca7b4	ldr	x8, [x0]
00000000000ca7b8	ldr	x9, [x8, #0x1f8]
00000000000ca7bc	add	x8, sp, #0xb8
00000000000ca7c0	blr	x9
00000000000ca7c4	ldr	d9, [sp, #0xc0]
00000000000ca7c8	ldr	x0, [x19, #0x8]
00000000000ca7cc	ldr	x8, [x0]
00000000000ca7d0	ldr	x9, [x8, #0x1f8]
00000000000ca7d4	sub	x8, x29, #0xb0
00000000000ca7d8	blr	x9
00000000000ca7dc	ldr	x28, [sp, #0x68]
00000000000ca7e0	cmp	x28, x24
00000000000ca7e4	b.eq	0xcaafc
00000000000ca7e8	mov	w27, #0x0
00000000000ca7ec	ldur	d11, [x29, #-0xa8]
00000000000ca7f0	movi	d10, #0000000000000000
00000000000ca7f4	ldr	x8, [x28, #0x20]
00000000000ca7f8	ldr	x9, [x19, #0x28]
00000000000ca7fc	fcmp	d9, d11
00000000000ca800	csel	x20, x8, x9, gt
00000000000ca804	csel	x21, x9, x8, gt
00000000000ca808	ldr	x8, [x21]
00000000000ca80c	ldr	x9, [x8, #0x1d0]
00000000000ca810	add	x8, sp, #0xb8
00000000000ca814	mov	x0, x21
00000000000ca818	blr	x9
00000000000ca81c	ldr	d0, [sp, #0xc0]
00000000000ca820	ldr	d1, [sp, #0xd0]
00000000000ca824	stur	x22, [x29, #-0xb0]
00000000000ca828	stur	d0, [x29, #-0xa8]
00000000000ca82c	stur	x25, [x29, #-0xa0]
00000000000ca830	stur	d1, [x29, #-0x98]
00000000000ca834	ldr	x8, [x20]
00000000000ca838	ldr	x9, [x8, #0x1d0]
00000000000ca83c	sub	x8, x29, #0xd0
00000000000ca840	mov	x0, x20
00000000000ca844	blr	x9
00000000000ca848	ldur	d0, [x29, #-0xc8]
00000000000ca84c	ldur	d1, [x29, #-0xb8]
00000000000ca850	stur	x22, [x29, #-0xf0]
00000000000ca854	stur	d0, [x29, #-0xe8]
00000000000ca858	stur	x25, [x29, #-0xe0]
00000000000ca85c	stur	d1, [x29, #-0xd8]
00000000000ca860	sub	x0, x29, #0xb0
00000000000ca864	sub	x1, x29, #0xf0
00000000000ca868	bl	__ZNK2cs12RectTemplateIdE8OverlapsERKS1_
00000000000ca86c	cbz	w0, 0xcaa18
00000000000ca870	ldp	q0, q1, [x23, #0x60]
00000000000ca874	ldp	q2, q3, [x23, #0x20]
00000000000ca878	fcmgt.2d	v4, v0, v2
00000000000ca87c	bif.16b	v0, v2, v4
00000000000ca880	fcmgt.2d	v2, v3, v1
00000000000ca884	bif.16b	v1, v3, v2
00000000000ca888	fcmgt.2d	v2, v1, v0
00000000000ca88c	bif.16b	v1, v0, v2
00000000000ca890	stp	q0, q1, [x23]
00000000000ca894	add	x8, sp, #0x108
00000000000ca898	mov	x0, x21
00000000000ca89c	bl	__ZNK16CDGroupLikeThing8GetAtomsEv
00000000000ca8a0	ldr	x21, [sp, #0x108]
00000000000ca8a4	mov	x8, #0x10000000000000
00000000000ca8a8	fmov	d12, x8
00000000000ca8ac	cmp	x21, x26
00000000000ca8b0	b.eq	0xca920
00000000000ca8b4	ldr	x0, [x21, #0x20]
00000000000ca8b8	ldr	x8, [x0]
00000000000ca8bc	ldr	x9, [x8, #0x1d0]
00000000000ca8c0	add	x8, sp, #0xe8
00000000000ca8c4	blr	x9
00000000000ca8c8	add	x0, sp, #0xe8
00000000000ca8cc	add	x1, sp, #0x120
00000000000ca8d0	bl	__ZNK2cs12RectTemplateIdE8OverlapsERKS1_
00000000000ca8d4	ldr	d0, [sp, #0xf8]
00000000000ca8d8	fcmp	d12, d0
00000000000ca8dc	cset	w8, mi
00000000000ca8e0	tst	w0, w8
00000000000ca8e4	fcsel	d12, d0, d12, ne
00000000000ca8e8	ldr	x9, [x21, #0x8]
00000000000ca8ec	cbz	x9, 0xca900
00000000000ca8f0	mov	x8, x9
00000000000ca8f4	ldr	x9, [x9]
00000000000ca8f8	cbnz	x9, 0xca8f0
00000000000ca8fc	b	0xca914
00000000000ca900	ldr	x8, [x21, #0x10]
00000000000ca904	ldr	x9, [x8]
00000000000ca908	cmp	x9, x21
00000000000ca90c	mov	x21, x8
00000000000ca910	b.ne	0xca900
00000000000ca914	mov	x21, x8
00000000000ca918	cmp	x8, x26
00000000000ca91c	b.ne	0xca8b4
00000000000ca920	ldr	x1, [sp, #0x110]
00000000000ca924	add	x0, sp, #0x108
00000000000ca928	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000ca92c	add	x8, sp, #0x108
00000000000ca930	mov	x0, x20
00000000000ca934	bl	__ZNK16CDGroupLikeThing8GetAtomsEv
00000000000ca938	ldr	x20, [sp, #0x108]
00000000000ca93c	mov	x8, #0x7fefffffffffffff
00000000000ca940	fmov	d13, x8
00000000000ca944	cmp	x20, x26
00000000000ca948	b.eq	0xca9b8
00000000000ca94c	ldr	x0, [x20, #0x20]
00000000000ca950	ldr	x8, [x0]
00000000000ca954	ldr	x9, [x8, #0x1d0]
00000000000ca958	add	x8, sp, #0xe8
00000000000ca95c	blr	x9
00000000000ca960	add	x0, sp, #0xe8
00000000000ca964	add	x1, sp, #0x120
00000000000ca968	bl	__ZNK2cs12RectTemplateIdE8OverlapsERKS1_
00000000000ca96c	ldr	d0, [sp, #0xe8]
00000000000ca970	fcmp	d0, d13
00000000000ca974	cset	w8, mi
00000000000ca978	tst	w0, w8
00000000000ca97c	fcsel	d13, d0, d13, ne
00000000000ca980	ldr	x9, [x20, #0x8]
00000000000ca984	cbz	x9, 0xca998
00000000000ca988	mov	x8, x9
00000000000ca98c	ldr	x9, [x9]
00000000000ca990	cbnz	x9, 0xca988
00000000000ca994	b	0xca9ac
00000000000ca998	ldr	x8, [x20, #0x10]
00000000000ca99c	ldr	x9, [x8]
00000000000ca9a0	cmp	x9, x20
00000000000ca9a4	mov	x20, x8
00000000000ca9a8	b.ne	0xca998
00000000000ca9ac	mov	x20, x8
00000000000ca9b0	cmp	x8, x26
00000000000ca9b4	b.ne	0xca94c
00000000000ca9b8	ldr	x1, [sp, #0x110]
00000000000ca9bc	add	x0, sp, #0x108
00000000000ca9c0	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000ca9c4	fsub	d0, d12, d13
00000000000ca9c8	mov	x8, #0x4079000000000000
00000000000ca9cc	fmov	d1, x8
00000000000ca9d0	fadd	d0, d0, d1
00000000000ca9d4	fcmp	d9, d11
00000000000ca9d8	b.le	0xca9f4
00000000000ca9dc	fneg	d0, d0
00000000000ca9e0	cbz	w27, 0xcaa10
00000000000ca9e4	fcmp	d10, d0
00000000000ca9e8	fcsel	d10, d0, d10, gt
00000000000ca9ec	mov	w27, #0x1
00000000000ca9f0	b	0xcaa18
00000000000ca9f4	fcmp	d10, d0
00000000000ca9f8	fcsel	d1, d0, d10, mi
00000000000ca9fc	cmp	w27, #0x0
00000000000caa00	mov	w8, #0x1
00000000000caa04	csel	w27, w8, w8, eq
00000000000caa08	fcsel	d10, d0, d1, eq
00000000000caa0c	b	0xcaa18
00000000000caa10	mov	w27, #0x1
00000000000caa14	fmov	d10, d0
; ... (truncated 171 instructions)
```

### `ComplementaryFragmentArranger::ApplyHorizontalAlignmentToComplements(ComplementaryFragmentNetwork const&) const`

- **符号原名**：`__ZNK29ComplementaryFragmentArranger37ApplyHorizontalAlignmentToComplementsERK28ComplementaryFragmentNetwork`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：242 行

```asm
00000000000ca268	sub	sp, sp, #0x160
00000000000ca26c	stp	d9, d8, [sp, #0xf0]
00000000000ca270	stp	x28, x27, [sp, #0x100]
00000000000ca274	stp	x26, x25, [sp, #0x110]
00000000000ca278	stp	x24, x23, [sp, #0x120]
00000000000ca27c	stp	x22, x21, [sp, #0x130]
00000000000ca280	stp	x20, x19, [sp, #0x140]
00000000000ca284	stp	x29, x30, [sp, #0x150]
00000000000ca288	add	x29, sp, #0x150
00000000000ca28c	ldp	x19, x21, [x1]
00000000000ca290	cmp	x19, x21
00000000000ca294	b.eq	0xca590
00000000000ca298	add	x8, sp, #0x48
00000000000ca29c	add	x22, x8, #0x8
00000000000ca2a0	add	x8, sp, #0x60
00000000000ca2a4	add	x23, x8, #0x20
00000000000ca2a8	add	x8, sp, #0x98
00000000000ca2ac	add	x24, x8, #0x8
00000000000ca2b0	sub	x8, x29, #0x88
00000000000ca2b4	add	x25, x8, #0x8
00000000000ca2b8	fmov	d8, #0.50000000
00000000000ca2bc	movi	d9, #0000000000000000
00000000000ca2c0	adrp	x8, 1216 ; 0x58a000
00000000000ca2c4	ldr	q0, [x8, #0xe90]
00000000000ca2c8	str	q0, [sp]
00000000000ca2cc	mov	x26, #0x3ff0000000000000
00000000000ca2d0	movi.2d	v0, #0000000000000000
00000000000ca2d4	stp	q0, q0, [sp, #0x70]
00000000000ca2d8	str	q0, [sp, #0x60]
00000000000ca2dc	ldr	x1, [x19]
00000000000ca2e0	add	x8, sp, #0x98
00000000000ca2e4	mov	x0, x19
00000000000ca2e8	bl	__ZNK28ComplementaryFragmentNetwork14ConnectedGroup8GetEdgesERK10CDFragment
00000000000ca2ec	ldp	x20, x27, [sp, #0x98]
00000000000ca2f0	cmp	x20, x27
00000000000ca2f4	b.eq	0xca31c
00000000000ca2f8	ldr	x8, [x20]
00000000000ca2fc	stur	x8, [x29, #-0x88]
00000000000ca300	add	x0, sp, #0x60
00000000000ca304	sub	x1, x29, #0x88
00000000000ca308	bl	__ZNSt3__15dequeIPKN28ComplementaryFragmentNetwork4EdgeENS_9allocatorIS4_EEE9push_backERKS4_
00000000000ca30c	add	x20, x20, #0x8
00000000000ca310	cmp	x20, x27
00000000000ca314	b.ne	0xca2f8
00000000000ca318	ldr	x20, [sp, #0x98]
00000000000ca31c	cbz	x20, 0xca32c
00000000000ca320	str	x20, [sp, #0xa0]
00000000000ca324	mov	x0, x20
00000000000ca328	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000ca32c	stp	xzr, xzr, [x22]
00000000000ca330	str	x22, [sp, #0x48]
00000000000ca334	ldr	x8, [x19]
00000000000ca338	str	x8, [sp, #0x98]
00000000000ca33c	add	x0, sp, #0x48
00000000000ca340	add	x1, sp, #0x98
00000000000ca344	add	x2, sp, #0x98
00000000000ca348	bl	__ZNSt3__16__treeIPK10CDFragmentNS_4lessIS3_EENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS3_JS3_EEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000000ca34c	ldp	x8, x9, [sp, #0x60]
00000000000ca350	stp	x8, x9, [sp, #0x18]
00000000000ca354	ldr	q0, [sp, #0x70]
00000000000ca358	stur	q0, [sp, #0x28]
00000000000ca35c	movi.2d	v0, #0000000000000000
00000000000ca360	stp	q0, q0, [sp, #0x60]
00000000000ca364	ldp	x8, x9, [sp, #0x80]
00000000000ca368	stp	x8, x9, [sp, #0x38]
00000000000ca36c	stp	xzr, xzr, [x23]
00000000000ca370	cbz	x9, 0xca568
00000000000ca374	ldr	x8, [sp, #0x20]
00000000000ca378	ldr	x9, [sp, #0x38]
00000000000ca37c	lsr	x10, x9, #6
00000000000ca380	and	x10, x10, #0x3fffffffffffff8
00000000000ca384	ldr	x8, [x8, x10]
00000000000ca388	and	x9, x9, #0x1ff
00000000000ca38c	ldr	x27, [x8, x9, lsl #3]
00000000000ca390	ldr	x9, [sp, #0x50]
00000000000ca394	cbz	x9, 0xca3bc
00000000000ca398	ldr	x8, [x27, #0x28]
00000000000ca39c	ldr	x10, [x9, #0x20]
00000000000ca3a0	cmp	x8, x10
00000000000ca3a4	b.lo	0xca3b4
00000000000ca3a8	cmp	x10, x8
00000000000ca3ac	b.hs	0xca490
00000000000ca3b0	add	x9, x9, #0x8
00000000000ca3b4	ldr	x9, [x9]
00000000000ca3b8	cbnz	x9, 0xca39c
00000000000ca3bc	ldr	x0, [x27, #0x30]
00000000000ca3c0	add	x8, sp, #0x98
00000000000ca3c4	bl	__ZN14SequenceHelper26GetBoundsOfExpandedResidueERK6CDAtom
00000000000ca3c8	ldr	x0, [x27, #0x8]
00000000000ca3cc	sub	x8, x29, #0x88
00000000000ca3d0	bl	__ZN14SequenceHelper26GetBoundsOfExpandedResidueERK6CDAtom
00000000000ca3d4	ldr	d0, [sp, #0xa0]
00000000000ca3d8	ldr	d1, [sp, #0xb0]
00000000000ca3dc	fadd	d0, d0, d1
00000000000ca3e0	fmul	d0, d0, d8
00000000000ca3e4	ldur	d1, [x29, #-0x80]
00000000000ca3e8	ldur	d2, [x29, #-0x70]
00000000000ca3ec	fadd	d1, d1, d2
00000000000ca3f0	fmul	d1, d1, d8
00000000000ca3f4	fsub	d0, d1, d0
00000000000ca3f8	stp	xzr, xzr, [x24]
00000000000ca3fc	str	x26, [sp, #0x98]
00000000000ca400	str	x26, [sp, #0xb0]
00000000000ca404	fadd	d0, d0, d9
00000000000ca408	str	d0, [sp, #0xb8]
00000000000ca40c	str	xzr, [sp, #0xc0]
00000000000ca410	ldr	x0, [x27, #0x28]
00000000000ca414	sub	x8, x29, #0x88
00000000000ca418	bl	__ZNK16CDGroupLikeThing8GetAtomsEv
00000000000ca41c	ldur	x28, [x29, #-0x88]
00000000000ca420	cmp	x28, x25
00000000000ca424	b.eq	0xca480
00000000000ca428	ldr	x20, [x28, #0x20]
00000000000ca42c	ldr	x8, [x20]
00000000000ca430	ldr	x8, [x8, #0x2e0]
00000000000ca434	add	x1, sp, #0x98
00000000000ca438	mov	x0, x20
00000000000ca43c	blr	x8
00000000000ca440	mov	x0, x20
00000000000ca444	bl	__ZN6CDAtom8ModifiedEv
00000000000ca448	ldr	x9, [x28, #0x8]
00000000000ca44c	cbz	x9, 0xca460
00000000000ca450	mov	x8, x9
00000000000ca454	ldr	x9, [x9]
00000000000ca458	cbnz	x9, 0xca450
00000000000ca45c	b	0xca474
00000000000ca460	ldr	x8, [x28, #0x10]
00000000000ca464	ldr	x9, [x8]
00000000000ca468	cmp	x9, x28
00000000000ca46c	mov	x28, x8
00000000000ca470	b.ne	0xca460
00000000000ca474	mov	x28, x8
00000000000ca478	cmp	x8, x25
00000000000ca47c	b.ne	0xca428
00000000000ca480	ldur	x1, [x29, #-0x80]
00000000000ca484	sub	x0, x29, #0x88
00000000000ca488	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000ca48c	ldr	x8, [x27, #0x28]
00000000000ca490	str	x8, [sp, #0x98]
00000000000ca494	add	x0, sp, #0x48
00000000000ca498	add	x1, sp, #0x98
00000000000ca49c	add	x2, sp, #0x98
00000000000ca4a0	bl	__ZNSt3__16__treeIPK10CDFragmentNS_4lessIS3_EENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS3_JS3_EEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000000ca4a4	ldur	q0, [sp, #0x38]
00000000000ca4a8	ldr	q1, [sp]
00000000000ca4ac	add.2d	v0, v0, v1
00000000000ca4b0	stur	q0, [sp, #0x38]
00000000000ca4b4	fmov	x8, d0
00000000000ca4b8	cmp	x8, #0x400
00000000000ca4bc	b.lo	0xca4e4
00000000000ca4c0	ldr	x8, [sp, #0x20]
00000000000ca4c4	ldr	x0, [x8]
00000000000ca4c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000ca4cc	ldr	x8, [sp, #0x20]
00000000000ca4d0	ldr	x9, [sp, #0x38]
00000000000ca4d4	add	x8, x8, #0x8
00000000000ca4d8	sub	x9, x9, #0x200
00000000000ca4dc	str	x8, [sp, #0x20]
00000000000ca4e0	str	x9, [sp, #0x38]
00000000000ca4e4	ldr	x1, [x27, #0x28]
00000000000ca4e8	add	x8, sp, #0x98
00000000000ca4ec	mov	x0, x19
00000000000ca4f0	bl	__ZNK28ComplementaryFragmentNetwork14ConnectedGroup8GetEdgesERK10CDFragment
00000000000ca4f4	ldp	x20, x27, [sp, #0x98]
00000000000ca4f8	cmp	x20, x27
00000000000ca4fc	b.eq	0xca550
00000000000ca500	ldr	x9, [x20]
00000000000ca504	stur	x9, [x29, #-0x88]
00000000000ca508	ldr	x8, [sp, #0x50]
00000000000ca50c	cbz	x8, 0xca534
00000000000ca510	ldr	x9, [x9, #0x28]
00000000000ca514	ldr	x10, [x8, #0x20]
00000000000ca518	cmp	x9, x10
00000000000ca51c	b.lo	0xca52c
00000000000ca520	cmp	x10, x9
00000000000ca524	b.hs	0xca540
00000000000ca528	add	x8, x8, #0x8
00000000000ca52c	ldr	x8, [x8]
00000000000ca530	cbnz	x8, 0xca514
00000000000ca534	add	x0, sp, #0x18
00000000000ca538	sub	x1, x29, #0x88
00000000000ca53c	bl	__ZNSt3__15dequeIPKN28ComplementaryFragmentNetwork4EdgeENS_9allocatorIS4_EEE9push_backERKS4_
00000000000ca540	add	x20, x20, #0x8
00000000000ca544	cmp	x20, x27
00000000000ca548	b.ne	0xca500
00000000000ca54c	ldr	x20, [sp, #0x98]
00000000000ca550	cbz	x20, 0xca560
00000000000ca554	str	x20, [sp, #0xa0]
00000000000ca558	mov	x0, x20
00000000000ca55c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000ca560	ldr	x8, [sp, #0x40]
00000000000ca564	cbnz	x8, 0xca374
00000000000ca568	add	x0, sp, #0x18
00000000000ca56c	bl	__ZNSt3__15dequeIPKN28ComplementaryFragmentNetwork4EdgeENS_9allocatorIS4_EEED2B8ue170006Ev
00000000000ca570	ldr	x1, [sp, #0x50]
00000000000ca574	add	x0, sp, #0x48
00000000000ca578	bl	__ZNSt3__16__treeIPK10CDFragmentNS_4lessIS3_EENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000000ca57c	add	x0, sp, #0x60
00000000000ca580	bl	__ZNSt3__15dequeIPKN28ComplementaryFragmentNetwork4EdgeENS_9allocatorIS4_EEED2B8ue170006Ev
00000000000ca584	add	x19, x19, #0x28
00000000000ca588	cmp	x19, x21
00000000000ca58c	b.ne	0xca2d0
00000000000ca590	ldp	x29, x30, [sp, #0x150]
00000000000ca594	ldp	x20, x19, [sp, #0x140]
00000000000ca598	ldp	x22, x21, [sp, #0x130]
00000000000ca59c	ldp	x24, x23, [sp, #0x120]
00000000000ca5a0	ldp	x26, x25, [sp, #0x110]
00000000000ca5a4	ldp	x28, x27, [sp, #0x100]
00000000000ca5a8	ldp	d9, d8, [sp, #0xf0]
00000000000ca5ac	add	sp, sp, #0x160
00000000000ca5b0	ret
00000000000ca5b4	mov	x19, x0
00000000000ca5b8	b	0xca614
00000000000ca5bc	mov	x19, x0
00000000000ca5c0	b	0xca620
00000000000ca5c4	mov	x19, x0
00000000000ca5c8	ldr	x0, [sp, #0x98]
00000000000ca5cc	cbz	x0, 0xca620
00000000000ca5d0	str	x0, [sp, #0xa0]
00000000000ca5d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000ca5d8	b	0xca620
00000000000ca5dc	mov	x19, x0
00000000000ca5e0	b	0xca60c
00000000000ca5e4	mov	x19, x0
00000000000ca5e8	ldr	x0, [sp, #0x98]
00000000000ca5ec	cbz	x0, 0xca60c
00000000000ca5f0	str	x0, [sp, #0xa0]
00000000000ca5f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000ca5f8	b	0xca60c
00000000000ca5fc	mov	x19, x0
00000000000ca600	ldur	x1, [x29, #-0x80]
00000000000ca604	sub	x0, x29, #0x88
00000000000ca608	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000ca60c	add	x0, sp, #0x18
00000000000ca610	bl	__ZNSt3__15dequeIPKN28ComplementaryFragmentNetwork4EdgeENS_9allocatorIS4_EEED2B8ue170006Ev
00000000000ca614	ldr	x1, [sp, #0x50]
00000000000ca618	add	x0, sp, #0x48
00000000000ca61c	bl	__ZNSt3__16__treeIPK10CDFragmentNS_4lessIS3_EENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000000ca620	add	x0, sp, #0x60
00000000000ca624	bl	__ZNSt3__15dequeIPKN28ComplementaryFragmentNetwork4EdgeENS_9allocatorIS4_EEED2B8ue170006Ev
00000000000ca628	mov	x0, x19
00000000000ca62c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ComplementaryFragmentArranger::RotateComplements(ComplementaryFragmentNetwork const&) const`

- **符号原名**：`__ZNK29ComplementaryFragmentArranger17RotateComplementsERK28ComplementaryFragmentNetwork`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：215 行

```asm
00000000000c9844	sub	sp, sp, #0x130
00000000000c9848	stp	d11, d10, [sp, #0xc0]
00000000000c984c	stp	d9, d8, [sp, #0xd0]
00000000000c9850	stp	x28, x27, [sp, #0xe0]
00000000000c9854	stp	x24, x23, [sp, #0xf0]
00000000000c9858	stp	x22, x21, [sp, #0x100]
00000000000c985c	stp	x20, x19, [sp, #0x110]
00000000000c9860	stp	x29, x30, [sp, #0x120]
00000000000c9864	add	x29, sp, #0x120
00000000000c9868	ldp	x19, x21, [x1]
00000000000c986c	cmp	x19, x21
00000000000c9870	b.eq	0xc9b14
00000000000c9874	add	x8, sp, #0x48
00000000000c9878	add	x22, x8, #0x8
00000000000c987c	add	x8, sp, #0x60
00000000000c9880	add	x23, x8, #0x20
00000000000c9884	adrp	x8, 1217 ; 0x58a000
00000000000c9888	ldr	d8, [x8, #0xa90]
00000000000c988c	adrp	x8, 1217 ; 0x58a000
00000000000c9890	ldr	q0, [x8, #0xe90]
00000000000c9894	str	q0, [sp]
00000000000c9898	movi.2d	v0, #0000000000000000
00000000000c989c	stp	q0, q0, [sp, #0x70]
00000000000c98a0	str	q0, [sp, #0x60]
00000000000c98a4	ldr	x1, [x19]
00000000000c98a8	sub	x8, x29, #0x78
00000000000c98ac	mov	x0, x19
00000000000c98b0	bl	__ZNK28ComplementaryFragmentNetwork14ConnectedGroup8GetEdgesERK10CDFragment
00000000000c98b4	ldp	x20, x24, [x29, #-0x78]
00000000000c98b8	cmp	x20, x24
00000000000c98bc	b.eq	0xc98e4
00000000000c98c0	ldr	x8, [x20]
00000000000c98c4	str	x8, [sp, #0x90]
00000000000c98c8	add	x0, sp, #0x60
00000000000c98cc	add	x1, sp, #0x90
00000000000c98d0	bl	__ZNSt3__15dequeIPKN28ComplementaryFragmentNetwork4EdgeENS_9allocatorIS4_EEE9push_backERKS4_
00000000000c98d4	add	x20, x20, #0x8
00000000000c98d8	cmp	x20, x24
00000000000c98dc	b.ne	0xc98c0
00000000000c98e0	ldur	x20, [x29, #-0x78]
00000000000c98e4	cbz	x20, 0xc98f4
00000000000c98e8	stur	x20, [x29, #-0x70]
00000000000c98ec	mov	x0, x20
00000000000c98f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c98f4	stp	xzr, xzr, [x22]
00000000000c98f8	str	x22, [sp, #0x48]
00000000000c98fc	ldr	x8, [x19]
00000000000c9900	stur	x8, [x29, #-0x78]
00000000000c9904	add	x0, sp, #0x48
00000000000c9908	sub	x1, x29, #0x78
00000000000c990c	sub	x2, x29, #0x78
00000000000c9910	bl	__ZNSt3__16__treeIPK10CDFragmentNS_4lessIS3_EENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS3_JS3_EEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000000c9914	ldp	x8, x9, [sp, #0x60]
00000000000c9918	stp	x8, x9, [sp, #0x18]
00000000000c991c	ldr	q0, [sp, #0x70]
00000000000c9920	stur	q0, [sp, #0x28]
00000000000c9924	movi.2d	v0, #0000000000000000
00000000000c9928	stp	q0, q0, [sp, #0x60]
00000000000c992c	ldp	x8, x9, [sp, #0x80]
00000000000c9930	stp	x8, x9, [sp, #0x38]
00000000000c9934	stp	xzr, xzr, [x23]
00000000000c9938	cbz	x9, 0xc9aec
00000000000c993c	ldr	x8, [sp, #0x20]
00000000000c9940	ldr	x9, [sp, #0x38]
00000000000c9944	lsr	x10, x9, #6
00000000000c9948	and	x10, x10, #0x3fffffffffffff8
00000000000c994c	ldr	x8, [x8, x10]
00000000000c9950	and	x9, x9, #0x1ff
00000000000c9954	ldr	x20, [x8, x9, lsl #3]
00000000000c9958	ldr	x8, [sp, #0x50]
00000000000c995c	cbz	x8, 0xc9984
00000000000c9960	ldr	x9, [x20, #0x28]
00000000000c9964	ldr	x10, [x8, #0x20]
00000000000c9968	cmp	x9, x10
00000000000c996c	b.lo	0xc997c
00000000000c9970	cmp	x10, x9
00000000000c9974	b.hs	0xc9a10
00000000000c9978	add	x8, x8, #0x8
00000000000c997c	ldr	x8, [x8]
00000000000c9980	cbnz	x8, 0xc9964
00000000000c9984	ldr	x0, [x20, #0x10]
00000000000c9988	ldr	x8, [x0]
00000000000c998c	ldr	x9, [x8, #0x1f8]
00000000000c9990	sub	x8, x29, #0x78
00000000000c9994	blr	x9
00000000000c9998	ldur	d9, [x29, #-0x70]
00000000000c999c	ldr	x0, [x20, #0x8]
00000000000c99a0	ldr	x8, [x0]
00000000000c99a4	ldr	x9, [x8, #0x1f8]
00000000000c99a8	add	x8, sp, #0x90
00000000000c99ac	blr	x9
00000000000c99b0	ldr	d10, [sp, #0x98]
00000000000c99b4	ldr	x0, [x20, #0x38]
00000000000c99b8	ldr	x8, [x0]
00000000000c99bc	ldr	x9, [x8, #0x1f8]
00000000000c99c0	sub	x8, x29, #0x78
00000000000c99c4	blr	x9
00000000000c99c8	ldur	d11, [x29, #-0x70]
00000000000c99cc	ldr	x0, [x20, #0x30]
00000000000c99d0	ldr	x8, [x0]
00000000000c99d4	ldr	x9, [x8, #0x1f8]
00000000000c99d8	add	x8, sp, #0x90
00000000000c99dc	blr	x9
00000000000c99e0	fcmp	d9, d10
00000000000c99e4	cset	w8, le
00000000000c99e8	ldr	d0, [sp, #0x98]
00000000000c99ec	fcmp	d11, d0
00000000000c99f0	cset	w9, gt
00000000000c99f4	cmp	w8, w9
00000000000c99f8	b.eq	0xc9a10
00000000000c99fc	ldr	x0, [x20, #0x28]
00000000000c9a00	ldr	x8, [x0]
00000000000c9a04	ldr	x8, [x8, #0x440]
00000000000c9a08	fmov	d0, d8
00000000000c9a0c	blr	x8
00000000000c9a10	ldr	x8, [x20, #0x28]
00000000000c9a14	stur	x8, [x29, #-0x78]
00000000000c9a18	add	x0, sp, #0x48
00000000000c9a1c	sub	x1, x29, #0x78
00000000000c9a20	sub	x2, x29, #0x78
00000000000c9a24	bl	__ZNSt3__16__treeIPK10CDFragmentNS_4lessIS3_EENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS3_JS3_EEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000000c9a28	ldur	q0, [sp, #0x38]
00000000000c9a2c	ldr	q1, [sp]
00000000000c9a30	add.2d	v0, v0, v1
00000000000c9a34	stur	q0, [sp, #0x38]
00000000000c9a38	fmov	x8, d0
00000000000c9a3c	cmp	x8, #0x400
00000000000c9a40	b.lo	0xc9a68
00000000000c9a44	ldr	x8, [sp, #0x20]
00000000000c9a48	ldr	x0, [x8]
00000000000c9a4c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c9a50	ldr	x8, [sp, #0x20]
00000000000c9a54	ldr	x9, [sp, #0x38]
00000000000c9a58	add	x8, x8, #0x8
00000000000c9a5c	sub	x9, x9, #0x200
00000000000c9a60	str	x8, [sp, #0x20]
00000000000c9a64	str	x9, [sp, #0x38]
00000000000c9a68	ldr	x1, [x20, #0x28]
00000000000c9a6c	sub	x8, x29, #0x78
00000000000c9a70	mov	x0, x19
00000000000c9a74	bl	__ZNK28ComplementaryFragmentNetwork14ConnectedGroup8GetEdgesERK10CDFragment
00000000000c9a78	ldp	x20, x24, [x29, #-0x78]
00000000000c9a7c	cmp	x20, x24
00000000000c9a80	b.eq	0xc9ad4
00000000000c9a84	ldr	x9, [x20]
00000000000c9a88	str	x9, [sp, #0x90]
00000000000c9a8c	ldr	x8, [sp, #0x50]
00000000000c9a90	cbz	x8, 0xc9ab8
00000000000c9a94	ldr	x9, [x9, #0x28]
00000000000c9a98	ldr	x10, [x8, #0x20]
00000000000c9a9c	cmp	x9, x10
00000000000c9aa0	b.lo	0xc9ab0
00000000000c9aa4	cmp	x10, x9
00000000000c9aa8	b.hs	0xc9ac4
00000000000c9aac	add	x8, x8, #0x8
00000000000c9ab0	ldr	x8, [x8]
00000000000c9ab4	cbnz	x8, 0xc9a98
00000000000c9ab8	add	x0, sp, #0x18
00000000000c9abc	add	x1, sp, #0x90
00000000000c9ac0	bl	__ZNSt3__15dequeIPKN28ComplementaryFragmentNetwork4EdgeENS_9allocatorIS4_EEE9push_backERKS4_
00000000000c9ac4	add	x20, x20, #0x8
00000000000c9ac8	cmp	x20, x24
00000000000c9acc	b.ne	0xc9a84
00000000000c9ad0	ldur	x20, [x29, #-0x78]
00000000000c9ad4	cbz	x20, 0xc9ae4
00000000000c9ad8	stur	x20, [x29, #-0x70]
00000000000c9adc	mov	x0, x20
00000000000c9ae0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c9ae4	ldr	x8, [sp, #0x40]
00000000000c9ae8	cbnz	x8, 0xc993c
00000000000c9aec	add	x0, sp, #0x18
00000000000c9af0	bl	__ZNSt3__15dequeIPKN28ComplementaryFragmentNetwork4EdgeENS_9allocatorIS4_EEED2B8ue170006Ev
00000000000c9af4	ldr	x1, [sp, #0x50]
00000000000c9af8	add	x0, sp, #0x48
00000000000c9afc	bl	__ZNSt3__16__treeIPK10CDFragmentNS_4lessIS3_EENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000000c9b00	add	x0, sp, #0x60
00000000000c9b04	bl	__ZNSt3__15dequeIPKN28ComplementaryFragmentNetwork4EdgeENS_9allocatorIS4_EEED2B8ue170006Ev
00000000000c9b08	add	x19, x19, #0x28
00000000000c9b0c	cmp	x19, x21
00000000000c9b10	b.ne	0xc9898
00000000000c9b14	ldp	x29, x30, [sp, #0x120]
00000000000c9b18	ldp	x20, x19, [sp, #0x110]
00000000000c9b1c	ldp	x22, x21, [sp, #0x100]
00000000000c9b20	ldp	x24, x23, [sp, #0xf0]
00000000000c9b24	ldp	x28, x27, [sp, #0xe0]
00000000000c9b28	ldp	d9, d8, [sp, #0xd0]
00000000000c9b2c	ldp	d11, d10, [sp, #0xc0]
00000000000c9b30	add	sp, sp, #0x130
00000000000c9b34	ret
00000000000c9b38	mov	x19, x0
00000000000c9b3c	b	0xc9b84
00000000000c9b40	mov	x19, x0
00000000000c9b44	b	0xc9b90
00000000000c9b48	mov	x19, x0
00000000000c9b4c	ldur	x0, [x29, #-0x78]
00000000000c9b50	cbz	x0, 0xc9b90
00000000000c9b54	stur	x0, [x29, #-0x70]
00000000000c9b58	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c9b5c	b	0xc9b90
00000000000c9b60	mov	x19, x0
00000000000c9b64	b	0xc9b7c
00000000000c9b68	mov	x19, x0
00000000000c9b6c	ldur	x0, [x29, #-0x78]
00000000000c9b70	cbz	x0, 0xc9b7c
00000000000c9b74	stur	x0, [x29, #-0x70]
00000000000c9b78	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c9b7c	add	x0, sp, #0x18
00000000000c9b80	bl	__ZNSt3__15dequeIPKN28ComplementaryFragmentNetwork4EdgeENS_9allocatorIS4_EEED2B8ue170006Ev
00000000000c9b84	ldr	x1, [sp, #0x50]
00000000000c9b88	add	x0, sp, #0x48
00000000000c9b8c	bl	__ZNSt3__16__treeIPK10CDFragmentNS_4lessIS3_EENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000000c9b90	add	x0, sp, #0x60
00000000000c9b94	bl	__ZNSt3__15dequeIPKN28ComplementaryFragmentNetwork4EdgeENS_9allocatorIS4_EEED2B8ue170006Ev
00000000000c9b98	mov	x0, x19
00000000000c9b9c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ComplementaryFragmentArranger::Requires180DegreeRotation(CDFragment const&)`

- **符号原名**：`__ZN29ComplementaryFragmentArranger25Requires180DegreeRotationERK10CDFragment`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：109 行

```asm
00000000000c9cfc	sub	sp, sp, #0xc0
00000000000c9d00	stp	x26, x25, [sp, #0x70]
00000000000c9d04	stp	x24, x23, [sp, #0x80]
00000000000c9d08	stp	x22, x21, [sp, #0x90]
00000000000c9d0c	stp	x20, x19, [sp, #0xa0]
00000000000c9d10	stp	x29, x30, [sp, #0xb0]
00000000000c9d14	add	x29, sp, #0xb0
00000000000c9d18	ldrb	w8, [x0, #0x21a]
00000000000c9d1c	cbz	w8, 0xc9e5c
00000000000c9d20	add	x19, sp, #0x40
00000000000c9d24	add	x8, x19, #0x8
00000000000c9d28	stp	x8, xzr, [sp, #0x40]
00000000000c9d2c	add	x8, x19, #0x20
00000000000c9d30	stp	xzr, xzr, [sp, #0x60]
00000000000c9d34	stp	xzr, x8, [sp, #0x50]
00000000000c9d38	add	x20, sp, #0x20
00000000000c9d3c	add	x8, sp, #0x20
00000000000c9d40	bl	__ZNK16CDGroupLikeThing8GetAtomsEv
00000000000c9d44	add	x19, x19, #0x18
00000000000c9d48	ldr	x25, [sp, #0x20]
00000000000c9d4c	add	x21, x20, #0x8
00000000000c9d50	cmp	x25, x21
00000000000c9d54	b.eq	0xc9df0
00000000000c9d58	mov	w22, #0x1
00000000000c9d5c	mov	w23, #0x144
00000000000c9d60	mov	w24, #0x82
00000000000c9d64	ldr	x20, [x25, #0x20]
00000000000c9d68	mov	x0, x20
00000000000c9d6c	bl	__ZN13SequenceGraph18GetNodeTypeForAtomERK6CDAtom
00000000000c9d70	cmp	w0, #0x8
00000000000c9d74	b.hi	0xc9db8
00000000000c9d78	lsl	w8, w22, w0
00000000000c9d7c	tst	w8, w23
00000000000c9d80	b.eq	0xc9d9c
00000000000c9d84	str	x20, [sp]
00000000000c9d88	add	x0, sp, #0x40
00000000000c9d8c	mov	x1, sp
00000000000c9d90	mov	x2, sp
00000000000c9d94	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000c9d98	b	0xc9db8
00000000000c9d9c	tst	w8, w24
00000000000c9da0	b.eq	0xc9db8
00000000000c9da4	str	x20, [sp]
00000000000c9da8	mov	x1, sp
00000000000c9dac	mov	x2, sp
00000000000c9db0	mov	x0, x19
00000000000c9db4	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000c9db8	ldr	x9, [x25, #0x8]
00000000000c9dbc	cbz	x9, 0xc9dd0
00000000000c9dc0	mov	x8, x9
00000000000c9dc4	ldr	x9, [x9]
00000000000c9dc8	cbnz	x9, 0xc9dc0
00000000000c9dcc	b	0xc9de4
00000000000c9dd0	ldr	x8, [x25, #0x10]
00000000000c9dd4	ldr	x9, [x8]
00000000000c9dd8	cmp	x9, x25
00000000000c9ddc	mov	x25, x8
00000000000c9de0	b.ne	0xc9dd0
00000000000c9de4	mov	x25, x8
00000000000c9de8	cmp	x8, x21
00000000000c9dec	b.ne	0xc9d64
00000000000c9df0	ldr	x1, [sp, #0x28]
00000000000c9df4	add	x0, sp, #0x20
00000000000c9df8	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000c9dfc	add	x8, sp, #0x20
00000000000c9e00	add	x0, sp, #0x40
00000000000c9e04	bl	__ZN12_GLOBAL__N_120GetBoundsOfAtomsOnlyERK11CDObjectSetI6CDAtomE
00000000000c9e08	mov	x8, sp
00000000000c9e0c	mov	x0, x19
00000000000c9e10	bl	__ZN12_GLOBAL__N_120GetBoundsOfAtomsOnlyERK11CDObjectSetI6CDAtomE
00000000000c9e14	ldr	d0, [sp, #0x20]
00000000000c9e18	ldr	d1, [sp, #0x30]
00000000000c9e1c	fadd	d0, d0, d1
00000000000c9e20	fmov	d1, #0.50000000
00000000000c9e24	fmul	d0, d0, d1
00000000000c9e28	ldr	d2, [sp]
00000000000c9e2c	ldr	d3, [sp, #0x10]
00000000000c9e30	fadd	d2, d2, d3
00000000000c9e34	fmul	d1, d2, d1
00000000000c9e38	fcmp	d0, d1
00000000000c9e3c	cset	w20, mi
00000000000c9e40	ldr	x1, [sp, #0x60]
00000000000c9e44	mov	x0, x19
00000000000c9e48	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000c9e4c	ldr	x1, [sp, #0x48]
00000000000c9e50	add	x0, sp, #0x40
00000000000c9e54	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000c9e58	b	0xc9e60
00000000000c9e5c	mov	w20, #0x0
00000000000c9e60	mov	x0, x20
00000000000c9e64	ldp	x29, x30, [sp, #0xb0]
00000000000c9e68	ldp	x20, x19, [sp, #0xa0]
00000000000c9e6c	ldp	x22, x21, [sp, #0x90]
00000000000c9e70	ldp	x24, x23, [sp, #0x80]
00000000000c9e74	ldp	x26, x25, [sp, #0x70]
00000000000c9e78	add	sp, sp, #0xc0
00000000000c9e7c	ret
00000000000c9e80	b	0xc9e88
00000000000c9e84	b	0xc9e88
00000000000c9e88	mov	x19, x0
00000000000c9e8c	b	0xc9ea0
00000000000c9e90	mov	x19, x0
00000000000c9e94	ldr	x1, [sp, #0x28]
00000000000c9e98	add	x0, sp, #0x20
00000000000c9e9c	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000c9ea0	add	x0, sp, #0x40
00000000000c9ea4	bl	__ZNSt3__14pairI11CDObjectSetI6CDAtomES3_ED1Ev
00000000000c9ea8	mov	x0, x19
00000000000c9eac	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ComplementaryFragmentArranger::RestoreNetworkPosition(ComplementaryFragmentNetwork const&) const`

- **符号原名**：`__ZNK29ComplementaryFragmentArranger22RestoreNetworkPositionERK28ComplementaryFragmentNetwork`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：108 行

```asm
00000000000ca064	sub	sp, sp, #0xd0
00000000000ca068	stp	d9, d8, [sp, #0x60]
00000000000ca06c	stp	x28, x27, [sp, #0x70]
00000000000ca070	stp	x26, x25, [sp, #0x80]
00000000000ca074	stp	x24, x23, [sp, #0x90]
00000000000ca078	stp	x22, x21, [sp, #0xa0]
00000000000ca07c	stp	x20, x19, [sp, #0xb0]
00000000000ca080	stp	x29, x30, [sp, #0xc0]
00000000000ca084	add	x29, sp, #0xc0
00000000000ca088	ldp	x20, x23, [x1]
00000000000ca08c	cmp	x20, x23
00000000000ca090	b.eq	0xca1c0
00000000000ca094	mov	x19, x0
00000000000ca098	add	x8, sp, #0x30
00000000000ca09c	add	x24, x8, #0x8
00000000000ca0a0	mov	x8, sp
00000000000ca0a4	add	x25, x8, #0x8
00000000000ca0a8	mov	x26, #0x3ff0000000000000
00000000000ca0ac	movi	d8, #0000000000000000
00000000000ca0b0	str	x20, [sp, #0x18]
00000000000ca0b4	add	x1, sp, #0x18
00000000000ca0b8	mov	x0, x19
00000000000ca0bc	bl	__ZNKSt3__13mapIPKN28ComplementaryFragmentNetwork14ConnectedGroupEN2cs15PointTemplate3DIdEENS_4lessIS4_EENS_9allocatorINS_4pairIKS4_S7_EEEEE2atERSC_
00000000000ca0c0	mov	x21, x0
00000000000ca0c4	ldr	x0, [x20, #0x8]
00000000000ca0c8	ldr	x8, [x0]
00000000000ca0cc	ldr	x9, [x8, #0x1f8]
00000000000ca0d0	add	x8, sp, #0x30
00000000000ca0d4	blr	x9
00000000000ca0d8	ldp	d0, d1, [x21]
00000000000ca0dc	ldp	d2, d3, [sp, #0x30]
00000000000ca0e0	fsub	d0, d0, d2
00000000000ca0e4	fsub	d1, d1, d3
00000000000ca0e8	stp	xzr, xzr, [x24]
00000000000ca0ec	str	x26, [sp, #0x30]
00000000000ca0f0	str	x26, [sp, #0x48]
00000000000ca0f4	fadd	d0, d0, d8
00000000000ca0f8	fadd	d1, d1, d8
00000000000ca0fc	stp	d0, d1, [sp, #0x50]
00000000000ca100	add	x8, sp, #0x18
00000000000ca104	mov	x0, x20
00000000000ca108	bl	__ZNK28ComplementaryFragmentNetwork14ConnectedGroup12GetFragmentsEv
00000000000ca10c	ldp	x21, x27, [sp, #0x18]
00000000000ca110	cmp	x21, x27
00000000000ca114	b.eq	0xca1a4
00000000000ca118	ldr	x0, [x21]
00000000000ca11c	mov	x8, sp
00000000000ca120	bl	__ZNK16CDGroupLikeThing8GetAtomsEv
00000000000ca124	ldr	x28, [sp]
00000000000ca128	cmp	x28, x25
00000000000ca12c	b.eq	0xca188
00000000000ca130	ldr	x22, [x28, #0x20]
00000000000ca134	ldr	x8, [x22]
00000000000ca138	ldr	x8, [x8, #0x2e0]
00000000000ca13c	add	x1, sp, #0x30
00000000000ca140	mov	x0, x22
00000000000ca144	blr	x8
00000000000ca148	mov	x0, x22
00000000000ca14c	bl	__ZN6CDAtom8ModifiedEv
00000000000ca150	ldr	x9, [x28, #0x8]
00000000000ca154	cbz	x9, 0xca168
00000000000ca158	mov	x8, x9
00000000000ca15c	ldr	x9, [x9]
00000000000ca160	cbnz	x9, 0xca158
00000000000ca164	b	0xca17c
00000000000ca168	ldr	x8, [x28, #0x10]
00000000000ca16c	ldr	x9, [x8]
00000000000ca170	cmp	x9, x28
00000000000ca174	mov	x28, x8
00000000000ca178	b.ne	0xca168
00000000000ca17c	mov	x28, x8
00000000000ca180	cmp	x8, x25
00000000000ca184	b.ne	0xca130
00000000000ca188	ldr	x1, [sp, #0x8]
00000000000ca18c	mov	x0, sp
00000000000ca190	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000ca194	add	x21, x21, #0x8
00000000000ca198	cmp	x21, x27
00000000000ca19c	b.ne	0xca118
00000000000ca1a0	ldr	x21, [sp, #0x18]
00000000000ca1a4	cbz	x21, 0xca1b4
00000000000ca1a8	str	x21, [sp, #0x20]
00000000000ca1ac	mov	x0, x21
00000000000ca1b0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000ca1b4	add	x20, x20, #0x28
00000000000ca1b8	cmp	x20, x23
00000000000ca1bc	b.ne	0xca0b0
00000000000ca1c0	ldp	x29, x30, [sp, #0xc0]
00000000000ca1c4	ldp	x20, x19, [sp, #0xb0]
00000000000ca1c8	ldp	x22, x21, [sp, #0xa0]
00000000000ca1cc	ldp	x24, x23, [sp, #0x90]
00000000000ca1d0	ldp	x26, x25, [sp, #0x80]
00000000000ca1d4	ldp	x28, x27, [sp, #0x70]
00000000000ca1d8	ldp	d9, d8, [sp, #0x60]
00000000000ca1dc	add	sp, sp, #0xd0
00000000000ca1e0	ret
00000000000ca1e4	mov	x19, x0
00000000000ca1e8	b	0xca1fc
00000000000ca1ec	mov	x19, x0
00000000000ca1f0	ldr	x1, [sp, #0x8]
00000000000ca1f4	mov	x0, sp
00000000000ca1f8	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000ca1fc	ldr	x0, [sp, #0x18]
00000000000ca200	cbz	x0, 0xca20c
00000000000ca204	str	x0, [sp, #0x20]
00000000000ca208	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000ca20c	mov	x0, x19
00000000000ca210	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ComplementaryFragmentArranger::CleanExpandedBases(ComplementaryFragmentNetwork const&) const`

- **符号原名**：`__ZNK29ComplementaryFragmentArranger18CleanExpandedBasesERK28ComplementaryFragmentNetwork`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：87 行

```asm
00000000000c9ba0	sub	sp, sp, #0x70
00000000000c9ba4	stp	x22, x21, [sp, #0x40]
00000000000c9ba8	stp	x20, x19, [sp, #0x50]
00000000000c9bac	stp	x29, x30, [sp, #0x60]
00000000000c9bb0	add	x29, sp, #0x60
00000000000c9bb4	mov	x19, x1
00000000000c9bb8	mov	x0, x1
00000000000c9bbc	bl	__ZNK28ComplementaryFragmentNetwork7IsEmptyEv
00000000000c9bc0	tbz	w0, #0x0, 0xc9bd8
00000000000c9bc4	ldp	x29, x30, [sp, #0x60]
00000000000c9bc8	ldp	x20, x19, [sp, #0x50]
00000000000c9bcc	ldp	x22, x21, [sp, #0x40]
00000000000c9bd0	add	sp, sp, #0x70
00000000000c9bd4	ret
00000000000c9bd8	ldp	x20, x21, [x19, #0x18]
00000000000c9bdc	cmp	x20, x21
00000000000c9be0	b.eq	0xc9bc4
00000000000c9be4	ldr	x22, [x20]
00000000000c9be8	cbz	x22, 0xc9c38
00000000000c9bec	ldr	x19, [x20, #0x8]
00000000000c9bf0	cbz	x19, 0xc9c38
00000000000c9bf4	mov	x0, x19
00000000000c9bf8	bl	__ZNK8CDObject11GetFragmentEv
00000000000c9bfc	ldrb	w8, [x0, #0x21a]
00000000000c9c00	cmp	w8, #0x0
00000000000c9c04	csel	x1, x19, x22, eq
00000000000c9c08	csel	x19, x22, x19, eq
00000000000c9c0c	sub	x0, x29, #0x28
00000000000c9c10	mov	w2, #0x1
00000000000c9c14	mov	w3, #0x1
00000000000c9c18	bl	__ZNK22ExpandedRNABaseCleaner20CleanExpandedRNABaseER6CDAtomNS_15BaseOrientationEb
00000000000c9c1c	sub	x0, x29, #0x28
00000000000c9c20	mov	x1, x19
00000000000c9c24	mov	w2, #0x0
00000000000c9c28	mov	w3, #0x0
00000000000c9c2c	bl	__ZNK22ExpandedRNABaseCleaner20CleanExpandedRNABaseER6CDAtomNS_15BaseOrientationEb
00000000000c9c30	add	x20, x20, #0x10
00000000000c9c34	b	0xc9bdc
00000000000c9c38	mov	w0, #0x20
00000000000c9c3c	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000000c9c40	mov	x19, x0
00000000000c9c44	adrp	x1, 1358 ; 0x617000
00000000000c9c48	add	x1, x1, #0xa67 ; literal pool for: "entry.first && entry.second"
00000000000c9c4c	add	x0, sp, #0x20
00000000000c9c50	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000c9c54	adrp	x1, 1358 ; 0x617000
00000000000c9c58	add	x1, x1, #0xa83 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/ComplementaryFragmentArranger.cpp"
00000000000c9c5c	add	x0, sp, #0x8
00000000000c9c60	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000c9c64	mov	w21, #0x1
00000000000c9c68	add	x1, sp, #0x20
00000000000c9c6c	add	x2, sp, #0x8
00000000000c9c70	mov	x0, x19
00000000000c9c74	mov	w3, #0xbf
00000000000c9c78	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000000c9c7c	mov	w21, #0x0
00000000000c9c80	adrp	x1, 1457 ; 0x67a000
00000000000c9c84	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000000c9c88	adrp	x2, 1456 ; 0x679000
00000000000c9c8c	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000000c9c90	mov	x0, x19
00000000000c9c94	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000000c9c98	brk	#0x1
00000000000c9c9c	mov	x20, x0
00000000000c9ca0	ldrsb	w8, [sp, #0x1f]
00000000000c9ca4	tbz	w8, #0x1f, 0xc9cb0
00000000000c9ca8	ldr	x0, [sp, #0x8]
00000000000c9cac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c9cb0	ldrsb	w8, [sp, #0x37]
00000000000c9cb4	tbz	w8, #0x1f, 0xc9cc8
00000000000c9cb8	ldr	x0, [sp, #0x20]
00000000000c9cbc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c9cc0	tbnz	w21, #0x0, 0xc9cec
00000000000c9cc4	b	0xc9cf4
00000000000c9cc8	cbnz	w21, 0xc9cec
00000000000c9ccc	b	0xc9cf4
00000000000c9cd0	mov	x20, x0
00000000000c9cd4	ldrsb	w8, [sp, #0x37]
00000000000c9cd8	tbz	w8, #0x1f, 0xc9cec
00000000000c9cdc	ldr	x0, [sp, #0x20]
00000000000c9ce0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000c9ce4	b	0xc9cec
00000000000c9ce8	mov	x20, x0
00000000000c9cec	mov	x0, x19
00000000000c9cf0	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000000c9cf4	mov	x0, x20
00000000000c9cf8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ComplementaryFragmentArranger::StoreNetworkPosition(ComplementaryFragmentNetwork const&)`

- **符号原名**：`__ZN29ComplementaryFragmentArranger20StoreNetworkPositionERK28ComplementaryFragmentNetwork`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
00000000000c9fe8	sub	sp, sp, #0x70
00000000000c9fec	stp	x22, x21, [sp, #0x40]
00000000000c9ff0	stp	x20, x19, [sp, #0x50]
00000000000c9ff4	stp	x29, x30, [sp, #0x60]
00000000000c9ff8	add	x29, sp, #0x60
00000000000c9ffc	ldp	x20, x21, [x1]
00000000000ca000	cmp	x20, x21
00000000000ca004	b.eq	0xca050
00000000000ca008	mov	x19, x0
00000000000ca00c	ldr	x0, [x20, #0x8]
00000000000ca010	ldr	x8, [x0]
00000000000ca014	ldr	x9, [x8, #0x1f8]
00000000000ca018	mov	x8, sp
00000000000ca01c	blr	x9
00000000000ca020	str	x20, [sp, #0x20]
00000000000ca024	ldr	q0, [sp]
00000000000ca028	stur	q0, [sp, #0x28]
00000000000ca02c	ldr	d0, [sp, #0x10]
00000000000ca030	str	d0, [sp, #0x38]
00000000000ca034	add	x1, sp, #0x20
00000000000ca038	add	x2, sp, #0x20
00000000000ca03c	mov	x0, x19
00000000000ca040	bl	__ZNSt3__16__treeINS_12__value_typeIPKN28ComplementaryFragmentNetwork14ConnectedGroupEN2cs15PointTemplate3DIdEEEENS_19__map_value_compareIS5_S9_NS_4lessIS5_EELb1EEENS_9allocatorIS9_EEE25__emplace_unique_key_argsIS5_JNS_4pairIKS5_S8_EEEEENSI_INS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
00000000000ca044	add	x20, x20, #0x28
00000000000ca048	cmp	x20, x21
00000000000ca04c	b.ne	0xca00c
00000000000ca050	ldp	x29, x30, [sp, #0x60]
00000000000ca054	ldp	x20, x19, [sp, #0x50]
00000000000ca058	ldp	x22, x21, [sp, #0x40]
00000000000ca05c	add	sp, sp, #0x70
00000000000ca060	ret
```

