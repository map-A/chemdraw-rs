# 类反汇编规范：`UndoDeleteBandMarker`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoDeleteBandMarker::Perform()` | 42 | Complex |
| `UndoDeleteBandMarker::~UndoDeleteBandMarker()` | 16 | Medium |
| `UndoDeleteBandMarker::~UndoDeleteBandMarker()` | 16 | Medium |
| `UndoDeleteBandMarker::~UndoDeleteBandMarker()` | 17 | Medium |
| `UndoDeleteBandMarker::UndoDeleteBandMarker(BandMarker*)` | 32 | Medium |
| `UndoDeleteBandMarker::UndoDeleteBandMarker(BandMarker*)` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoDeleteBandMarker::Perform()`

- **符号原名**：`__ZN20UndoDeleteBandMarker7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：42 行

```asm
000000000001e7e0	stp	x22, x21, [sp, #-0x30]!
000000000001e7e4	stp	x20, x19, [sp, #0x10]
000000000001e7e8	stp	x29, x30, [sp, #0x20]
000000000001e7ec	add	x29, sp, #0x20
000000000001e7f0	mov	x19, x0
000000000001e7f4	ldr	x0, [x0, #0x18]
000000000001e7f8	mov	w1, #0x0
000000000001e7fc	bl	__ZN8CDObject10SetDeletedEb
000000000001e800	ldr	x20, [x19, #0x18]
000000000001e804	mov	w0, #0x30
000000000001e808	bl	0x5759bc ; symbol stub for: __Znwm
000000000001e80c	mov	x21, x0
000000000001e810	mov	x1, x20
000000000001e814	bl	__ZN16UndoCreateObjectC1EP8CDObject
000000000001e818	ldr	x8, [x20]
000000000001e81c	ldr	x8, [x8, #0x1c8]
000000000001e820	mov	x0, x20
000000000001e824	mov	x1, x21
000000000001e828	mov	w2, #0x1
000000000001e82c	blr	x8
000000000001e830	ldr	x20, [x19, #0x18]
000000000001e834	bl	__Z14GetCurrentToolv
000000000001e838	cmp	w0, #0x6
000000000001e83c	cset	w1, eq
000000000001e840	ldr	x8, [x20]
000000000001e844	ldr	x8, [x8, #0x10]
000000000001e848	mov	x0, x20
000000000001e84c	blr	x8
000000000001e850	ldr	x0, [x19, #0x20]
000000000001e854	ldr	x8, [x0]
000000000001e858	ldr	x8, [x8, #0x348]
000000000001e85c	blr	x8
000000000001e860	str	xzr, [x19, #0x18]
000000000001e864	ldp	x29, x30, [sp, #0x20]
000000000001e868	ldp	x20, x19, [sp, #0x10]
000000000001e86c	ldp	x22, x21, [sp], #0x30
000000000001e870	ret
000000000001e874	mov	x19, x0
000000000001e878	mov	x0, x21
000000000001e87c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001e880	mov	x0, x19
000000000001e884	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoDeleteBandMarker::UndoDeleteBandMarker(BandMarker*)`

- **符号原名**：`__ZN20UndoDeleteBandMarkerC2EP10BandMarker`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
000000000001e94c	stp	x20, x19, [sp, #-0x20]!
000000000001e950	stp	x29, x30, [sp, #0x10]
000000000001e954	add	x29, sp, #0x10
000000000001e958	mov	x20, x1
000000000001e95c	mov	x19, x0
000000000001e960	ldr	x8, [x1, #0x70]
000000000001e964	ldr	x1, [x8, #0x8]
000000000001e968	mov	w2, #0xcf
000000000001e96c	bl	__ZN11UndoCommandC2EP11DocumentMaci
000000000001e970	adrp	x8, 1630 ; 0x67c000
000000000001e974	add	x8, x8, #0x620
000000000001e978	str	x8, [x0]
000000000001e97c	str	x20, [x0, #0x18]
000000000001e980	ldr	x0, [x20, #0x2c0]
000000000001e984	bl	__ZNK13PlateItemBase8GetPlateEv
000000000001e988	cbz	x0, 0x1e9a4
000000000001e98c	adrp	x1, 1664 ; 0x69e000
000000000001e990	add	x1, x1, #0xde8
000000000001e994	adrp	x2, 1664 ; 0x69e000
000000000001e998	add	x2, x2, #0x7a8
000000000001e99c	mov	x3, #0x0
000000000001e9a0	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000001e9a4	str	x0, [x19, #0x20]
000000000001e9a8	mov	x0, x19
000000000001e9ac	ldp	x29, x30, [sp, #0x10]
000000000001e9b0	ldp	x20, x19, [sp], #0x20
000000000001e9b4	ret
000000000001e9b8	mov	x20, x0
000000000001e9bc	mov	x0, x19
000000000001e9c0	bl	__ZN11UndoCommandD2Ev
000000000001e9c4	mov	x0, x20
000000000001e9c8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoDeleteBandMarker::~UndoDeleteBandMarker()`

- **符号原名**：`__ZN20UndoDeleteBandMarkerD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
000000000001e908	stp	x20, x19, [sp, #-0x20]!
000000000001e90c	stp	x29, x30, [sp, #0x10]
000000000001e910	add	x29, sp, #0x10
000000000001e914	mov	x19, x0
000000000001e918	adrp	x8, 1630 ; 0x67c000
000000000001e91c	add	x8, x8, #0x620
000000000001e920	str	x8, [x0]
000000000001e924	ldr	x0, [x0, #0x20]
000000000001e928	cbz	x0, 0x1e938
000000000001e92c	ldr	x8, [x0]
000000000001e930	ldr	x8, [x8, #0x8]
000000000001e934	blr	x8
000000000001e938	mov	x0, x19
000000000001e93c	bl	__ZN11UndoCommandD2Ev
000000000001e940	ldp	x29, x30, [sp, #0x10]
000000000001e944	ldp	x20, x19, [sp], #0x20
000000000001e948	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `UndoDeleteBandMarker::~UndoDeleteBandMarker()`

- **符号原名**：`__ZN20UndoDeleteBandMarkerD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
000000000001e888	stp	x20, x19, [sp, #-0x20]!
000000000001e88c	stp	x29, x30, [sp, #0x10]
000000000001e890	add	x29, sp, #0x10
000000000001e894	mov	x19, x0
000000000001e898	adrp	x8, 1630 ; 0x67c000
000000000001e89c	add	x8, x8, #0x620
000000000001e8a0	str	x8, [x0]
000000000001e8a4	ldr	x0, [x0, #0x20]
000000000001e8a8	cbz	x0, 0x1e8b8
000000000001e8ac	ldr	x8, [x0]
000000000001e8b0	ldr	x8, [x8, #0x8]
000000000001e8b4	blr	x8
000000000001e8b8	mov	x0, x19
000000000001e8bc	ldp	x29, x30, [sp, #0x10]
000000000001e8c0	ldp	x20, x19, [sp], #0x20
000000000001e8c4	b	__ZN11UndoCommandD2Ev
```

### `UndoDeleteBandMarker::~UndoDeleteBandMarker()`

- **符号原名**：`__ZN20UndoDeleteBandMarkerD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
000000000001e8c8	stp	x20, x19, [sp, #-0x20]!
000000000001e8cc	stp	x29, x30, [sp, #0x10]
000000000001e8d0	add	x29, sp, #0x10
000000000001e8d4	mov	x19, x0
000000000001e8d8	adrp	x8, 1630 ; 0x67c000
000000000001e8dc	add	x8, x8, #0x620
000000000001e8e0	str	x8, [x0]
000000000001e8e4	ldr	x0, [x0, #0x20]
000000000001e8e8	cbz	x0, 0x1e8f8
000000000001e8ec	ldr	x8, [x0]
000000000001e8f0	ldr	x8, [x8, #0x8]
000000000001e8f4	blr	x8
000000000001e8f8	mov	x0, x19
000000000001e8fc	ldp	x29, x30, [sp, #0x10]
000000000001e900	ldp	x20, x19, [sp], #0x20
000000000001e904	b	__ZN11UndoCommandD2Ev
```

