# 类反汇编规范：`RasterImage`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `RasterImage::SRecreateIfNeeded(boost::shared_ptr<RasterImage> const&, cs::RectTemplate<int> const&)` | 86 | Complex |
| `RasterImage::SClone(boost::shared_ptr<RasterImage> const&)` | 32 | Medium |
| `RasterImage::~RasterImage()` | 1 | Trivial/Inline |
| `RasterImage::~RasterImage()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `RasterImage::SRecreateIfNeeded(boost::shared_ptr<RasterImage> const&, cs::RectTemplate<int> const&)`

- **符号原名**：`__ZN11RasterImage17SRecreateIfNeededERKN5boost10shared_ptrIS_EERKN2cs12RectTemplateIiEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：86 行

```asm
00000000004284f4	sub	sp, sp, #0x50
00000000004284f8	stp	x22, x21, [sp, #0x20]
00000000004284fc	stp	x20, x19, [sp, #0x30]
0000000000428500	stp	x29, x30, [sp, #0x40]
0000000000428504	add	x29, sp, #0x40
0000000000428508	mov	x21, x1
000000000042850c	mov	x19, x8
0000000000428510	ldr	x8, [x0]
0000000000428514	cbz	x8, 0x4285c4
0000000000428518	mov	x20, x0
000000000042851c	add	x0, x8, #0x8
0000000000428520	mov	x1, x21
0000000000428524	mov	w2, #0x0
0000000000428528	bl	__ZNK2cs12RectTemplateIiE7IsEqualERKS1_i
000000000042852c	tbz	w0, #0x0, 0x4285dc
0000000000428530	ldr	x0, [x20]
0000000000428534	ldr	x8, [x0]
0000000000428538	ldr	x9, [x8, #0x10]
000000000042853c	add	x8, sp, #0x10
0000000000428540	blr	x9
0000000000428544	ldr	x1, [sp, #0x10]
0000000000428548	cbz	x1, 0x42858c
000000000042854c	mov	x0, sp
0000000000428550	bl	__ZN25StCoreGraphicsPortContextC1ERK18CwCoreGraphicsPort
0000000000428554	mov	x0, sp
0000000000428558	movi	d0, #0000000000000000
000000000042855c	mov	w1, #0x1
0000000000428560	mov	w2, #0x0
0000000000428564	mov	w3, #0x0
0000000000428568	bl	__ZNK25StCoreGraphicsPortContext10GetContextEbdbb
000000000042856c	mov	x22, x0
0000000000428570	cbz	x0, 0x428584
0000000000428574	mov	x0, x21
0000000000428578	bl	__ZN17CoreGraphicsUtils15CurRectToCGRectERKN2cs12RectTemplateIiEE
000000000042857c	mov	x0, x22
0000000000428580	bl	0x572a64 ; symbol stub for: _CGContextClearRect
0000000000428584	mov	x0, sp
0000000000428588	bl	__ZN25StCoreGraphicsPortContextD1Ev
000000000042858c	ldp	x9, x8, [x20]
0000000000428590	stp	x9, x8, [x19]
0000000000428594	cbz	x8, 0x4285a4
0000000000428598	add	x8, x8, #0x8
000000000042859c	mov	w9, #0x1
00000000004285a0	ldadd	w9, w8, [x8]
00000000004285a4	add	x8, sp, #0x10
00000000004285a8	add	x0, x8, #0x8
00000000004285ac	bl	__ZN5boost6detail12shared_countD2Ev
00000000004285b0	ldp	x29, x30, [sp, #0x40]
00000000004285b4	ldp	x20, x19, [sp, #0x30]
00000000004285b8	ldp	x22, x21, [sp, #0x20]
00000000004285bc	add	sp, sp, #0x50
00000000004285c0	ret
00000000004285c4	mov	w0, #0x48
00000000004285c8	bl	0x5759bc ; symbol stub for: __Znwm
00000000004285cc	mov	x20, x0
00000000004285d0	mov	x1, x21
00000000004285d4	bl	__ZN14RasterImageMacC2ERKN2cs12RectTemplateIiEE
00000000004285d8	b	0x4285f0
00000000004285dc	mov	w0, #0x48
00000000004285e0	bl	0x5759bc ; symbol stub for: __Znwm
00000000004285e4	mov	x20, x0
00000000004285e8	mov	x1, x21
00000000004285ec	bl	__ZN14RasterImageMacC2ERKN2cs12RectTemplateIiEE
00000000004285f0	mov	x0, x19
00000000004285f4	mov	x1, x20
00000000004285f8	ldp	x29, x30, [sp, #0x40]
00000000004285fc	ldp	x20, x19, [sp, #0x30]
0000000000428600	ldp	x22, x21, [sp, #0x20]
0000000000428604	add	sp, sp, #0x50
0000000000428608	b	__ZN5boost10shared_ptrI11RasterImageEC2I14RasterImageMacEEPT_
000000000042860c	b	0x428618
0000000000428610	mov	x19, x0
0000000000428614	b	0x428624
0000000000428618	mov	x19, x0
000000000042861c	mov	x0, sp
0000000000428620	bl	__ZN25StCoreGraphicsPortContextD1Ev
0000000000428624	add	x8, sp, #0x10
0000000000428628	add	x0, x8, #0x8
000000000042862c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000428630	b	0x428644
0000000000428634	b	0x428638
0000000000428638	mov	x19, x0
000000000042863c	mov	x0, x20
0000000000428640	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000428644	mov	x0, x19
0000000000428648	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `RasterImage::SClone(boost::shared_ptr<RasterImage> const&)`

- **符号原名**：`__ZN11RasterImage6SCloneERKN5boost10shared_ptrIS_EE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
000000000042864c	sub	sp, sp, #0x40
0000000000428650	stp	x20, x19, [sp, #0x20]
0000000000428654	stp	x29, x30, [sp, #0x30]
0000000000428658	add	x29, sp, #0x30
000000000042865c	stp	xzr, xzr, [x8]
0000000000428660	ldr	x0, [x0]
0000000000428664	cbz	x0, 0x4286a8
0000000000428668	mov	x19, x8
000000000042866c	ldr	x8, [x0]
0000000000428670	ldr	x9, [x8, #0x18]
0000000000428674	mov	x20, sp
0000000000428678	mov	x8, sp
000000000042867c	blr	x9
0000000000428680	add	x8, sp, #0x10
0000000000428684	add	x0, x8, #0x8
0000000000428688	add	x20, x20, #0x8
000000000042868c	ldp	x8, x9, [sp]
0000000000428690	stp	xzr, xzr, [sp]
0000000000428694	stp	xzr, xzr, [sp, #0x10]
0000000000428698	stp	x8, x9, [x19]
000000000042869c	bl	__ZN5boost6detail12shared_countD2Ev
00000000004286a0	mov	x0, x20
00000000004286a4	bl	__ZN5boost6detail12shared_countD2Ev
00000000004286a8	ldp	x29, x30, [sp, #0x30]
00000000004286ac	ldp	x20, x19, [sp, #0x20]
00000000004286b0	add	sp, sp, #0x40
00000000004286b4	ret
00000000004286b8	mov	x20, x0
00000000004286bc	add	x0, x19, #0x8
00000000004286c0	bl	__ZN5boost6detail12shared_countD2Ev
00000000004286c4	mov	x0, x20
00000000004286c8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

