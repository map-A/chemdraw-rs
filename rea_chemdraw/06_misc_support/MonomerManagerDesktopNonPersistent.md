# 类反汇编规范：`MonomerManagerDesktopNonPersistent`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MonomerManagerDesktopNonPersistent::SaveState()` | 1 | Trivial/Inline |
| `MonomerManagerDesktopNonPersistent::~MonomerManagerDesktopNonPersistent()` | 32 | Medium |
| `MonomerManagerDesktopNonPersistent::~MonomerManagerDesktopNonPersistent()` | 33 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MonomerManagerDesktopNonPersistent::~MonomerManagerDesktopNonPersistent()`

- **符号原名**：`__ZN34MonomerManagerDesktopNonPersistentD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
0000000000142458	sub	sp, sp, #0x30
000000000014245c	stp	x20, x19, [sp, #0x10]
0000000000142460	stp	x29, x30, [sp, #0x20]
0000000000142464	add	x29, sp, #0x20
0000000000142468	mov	x19, x0
000000000014246c	adrp	x8, 1336 ; 0x67a000
0000000000142470	ldr	x8, [x8, #0xa40] ; literal pool symbol address: __ZTV17cceMonomerManager
0000000000142474	add	x8, x8, #0x10
0000000000142478	str	x8, [x0]
000000000014247c	adrp	x8, 1347 ; 0x685000
0000000000142480	add	x8, x8, #0xd70
0000000000142484	add	x8, x8, #0x10
0000000000142488	str	x8, [x0, #0x48]
000000000014248c	add	x0, x0, #0x58
0000000000142490	bl	__ZN5boost6detail12shared_countD2Ev
0000000000142494	add	x0, x19, #0x40
0000000000142498	bl	__ZN5boost6detail12shared_countD2Ev
000000000014249c	add	x8, x19, #0x20
00000000001424a0	str	x8, [sp, #0x8]
00000000001424a4	add	x0, sp, #0x8
00000000001424a8	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000001424ac	adrp	x8, 1347 ; 0x685000
00000000001424b0	add	x8, x8, #0xde0
00000000001424b4	add	x8, x8, #0x10
00000000001424b8	str	x8, [x19, #0x8]
00000000001424bc	add	x0, x19, #0x18
00000000001424c0	bl	__ZN5boost6detail12shared_countD2Ev
00000000001424c4	mov	x0, x19
00000000001424c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001424cc	ldp	x29, x30, [sp, #0x20]
00000000001424d0	ldp	x20, x19, [sp, #0x10]
00000000001424d4	add	sp, sp, #0x30
00000000001424d8	ret
```

### `MonomerManagerDesktopNonPersistent::~MonomerManagerDesktopNonPersistent()`

- **符号原名**：`__ZN34MonomerManagerDesktopNonPersistentD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
00000000001423d8	sub	sp, sp, #0x30
00000000001423dc	stp	x20, x19, [sp, #0x10]
00000000001423e0	stp	x29, x30, [sp, #0x20]
00000000001423e4	add	x29, sp, #0x20
00000000001423e8	mov	x19, x0
00000000001423ec	adrp	x8, 1336 ; 0x67a000
00000000001423f0	ldr	x8, [x8, #0xa40] ; literal pool symbol address: __ZTV17cceMonomerManager
00000000001423f4	add	x8, x8, #0x10
00000000001423f8	str	x8, [x0]
00000000001423fc	adrp	x8, 1347 ; 0x685000
0000000000142400	add	x8, x8, #0xd70
0000000000142404	add	x8, x8, #0x10
0000000000142408	str	x8, [x0, #0x48]
000000000014240c	add	x0, x0, #0x58
0000000000142410	bl	__ZN5boost6detail12shared_countD2Ev
0000000000142414	add	x0, x19, #0x40
0000000000142418	bl	__ZN5boost6detail12shared_countD2Ev
000000000014241c	add	x8, x19, #0x20
0000000000142420	str	x8, [sp, #0x8]
0000000000142424	add	x0, sp, #0x8
0000000000142428	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000014242c	adrp	x8, 1347 ; 0x685000
0000000000142430	add	x8, x8, #0xde0
0000000000142434	add	x8, x8, #0x10
0000000000142438	str	x8, [x19, #0x8]
000000000014243c	add	x0, x19, #0x18
0000000000142440	bl	__ZN5boost6detail12shared_countD2Ev
0000000000142444	mov	x0, x19
0000000000142448	ldp	x29, x30, [sp, #0x20]
000000000014244c	ldp	x20, x19, [sp, #0x10]
0000000000142450	add	sp, sp, #0x30
0000000000142454	ret
```

