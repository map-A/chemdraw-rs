# 类反汇编规范：`CdObjectsIntersectingRect`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CdObjectsIntersectingRect::Contains(CDObject const*) const` | 35 | Complex |
| `CdObjectsIntersectingRect::~CdObjectsIntersectingRect()` | 1 | Trivial/Inline |
| `CdObjectsIntersectingRect::~CdObjectsIntersectingRect()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CdObjectsIntersectingRect::Contains(CDObject const*) const`

- **符号原名**：`__ZNK25CdObjectsIntersectingRect8ContainsEPK8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：35 行

```asm
0000000000084450	sub	sp, sp, #0x60
0000000000084454	stp	x20, x19, [sp, #0x40]
0000000000084458	stp	x29, x30, [sp, #0x50]
000000000008445c	add	x29, sp, #0x50
0000000000084460	cbz	x1, 0x84498
0000000000084464	mov	x19, x1
0000000000084468	mov	x20, x0
000000000008446c	ldr	x8, [x1]
0000000000084470	ldr	x8, [x8, #0xc0]
0000000000084474	mov	x0, x1
0000000000084478	blr	x8
000000000008447c	cbz	w0, 0x844cc
0000000000084480	ldrb	w8, [x20, #0x8]
0000000000084484	cbnz	w8, 0x844a0
0000000000084488	ldr	x8, [x19, #0x70]
000000000008448c	ldr	x9, [x20, #0x10]
0000000000084490	cmp	x8, x9
0000000000084494	b.eq	0x844a0
0000000000084498	mov	w0, #0x0
000000000008449c	b	0x844cc
00000000000844a0	add	x8, sp, #0x20
00000000000844a4	mov	x0, x20
00000000000844a8	bl	__ZNK11CdSelection23GetObjectsLogicalBoundsEv
00000000000844ac	ldr	x8, [x19]
00000000000844b0	ldr	x9, [x8, #0x1d0]
00000000000844b4	mov	x8, sp
00000000000844b8	mov	x0, x19
00000000000844bc	blr	x9
00000000000844c0	add	x0, sp, #0x20
00000000000844c4	mov	x1, sp
00000000000844c8	bl	__ZN2cs12RectTemplateIdE12IntersectionERKS1_
00000000000844cc	ldp	x29, x30, [sp, #0x50]
00000000000844d0	ldp	x20, x19, [sp, #0x40]
00000000000844d4	add	sp, sp, #0x60
00000000000844d8	ret
```

### `CdObjectsIntersectingRect::~CdObjectsIntersectingRect()`

- **符号原名**：`__ZN25CdObjectsIntersectingRectD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000000856fc	stp	x29, x30, [sp, #-0x10]!
0000000000085700	mov	x29, sp
0000000000085704	bl	__ZN11CdSelectionD2Ev
0000000000085708	ldp	x29, x30, [sp], #0x10
000000000008570c	b	0x5759a4 ; symbol stub for: __ZdlPv
```

