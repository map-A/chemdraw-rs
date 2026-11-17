# 类反汇编规范：`CdObjectsWithinRect`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CdObjectsWithinRect::Contains(CDObject const*) const` | 23 | Medium |
| `CdObjectsWithinRect::~CdObjectsWithinRect()` | 1 | Trivial/Inline |
| `CdObjectsWithinRect::~CdObjectsWithinRect()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CdObjectsWithinRect::Contains(CDObject const*) const`

- **符号原名**：`__ZNK19CdObjectsWithinRect8ContainsEPK8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
00000000000843f4	cbz	x1, 0x84448
00000000000843f8	sub	sp, sp, #0x60
00000000000843fc	stp	x20, x19, [sp, #0x40]
0000000000084400	stp	x29, x30, [sp, #0x50]
0000000000084404	add	x29, sp, #0x50
0000000000084408	mov	x19, x0
000000000008440c	ldr	x8, [x1]
0000000000084410	ldr	x9, [x8, #0x1d0]
0000000000084414	add	x8, sp, #0x20
0000000000084418	mov	x0, x1
000000000008441c	blr	x9
0000000000084420	mov	x8, sp
0000000000084424	mov	x0, x19
0000000000084428	bl	__ZNK11CdSelection23GetObjectsLogicalBoundsEv
000000000008442c	add	x0, sp, #0x20
0000000000084430	mov	x1, sp
0000000000084434	bl	__ZNK2cs12RectTemplateIdE8IsWithinES1_
0000000000084438	ldp	x29, x30, [sp, #0x50]
000000000008443c	ldp	x20, x19, [sp, #0x40]
0000000000084440	add	sp, sp, #0x60
0000000000084444	ret
0000000000084448	mov	w0, #0x0
000000000008444c	ret
```

### `CdObjectsWithinRect::~CdObjectsWithinRect()`

- **符号原名**：`__ZN19CdObjectsWithinRectD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000000856b4	stp	x29, x30, [sp, #-0x10]!
00000000000856b8	mov	x29, sp
00000000000856bc	bl	__ZN11CdSelectionD2Ev
00000000000856c0	ldp	x29, x30, [sp], #0x10
00000000000856c4	b	0x5759a4 ; symbol stub for: __ZdlPv
```

