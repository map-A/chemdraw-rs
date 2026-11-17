# 类反汇编规范：`csBinaryStream_OnBuffer`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `csBinaryStream_OnBuffer::~csBinaryStream_OnBuffer()` | 19 | Medium |
| `csBinaryStream_OnBuffer::~csBinaryStream_OnBuffer()` | 19 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `csBinaryStream_OnBuffer::~csBinaryStream_OnBuffer()`

- **符号原名**：`__ZN23csBinaryStream_OnBufferD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
000000000006cad8	stp	x20, x19, [sp, #-0x20]!
000000000006cadc	stp	x29, x30, [sp, #0x10]
000000000006cae0	add	x29, sp, #0x10
000000000006cae4	mov	x19, x0
000000000006cae8	adrp	x8, 2385 ; 0x9bd000
000000000006caec	add	x8, x8, #0x948
000000000006caf0	add	x8, x8, #0x10
000000000006caf4	str	x8, [x0], #0x20
000000000006caf8	bl	__Z13DeleteAndNullINSt3__16vectorIcNS0_9allocatorIcEEEEEvRPT_
000000000006cafc	adrp	x8, 2385 ; 0x9bd000
000000000006cb00	add	x8, x8, #0x9b8
000000000006cb04	add	x8, x8, #0x10
000000000006cb08	mov	x0, x19
000000000006cb0c	str	x8, [x0], #0x8
000000000006cb10	bl	__Z13DeleteAndNullINSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiNS0_4lessIS7_EENS5_INS0_4pairIKS7_iEEEEEEEvRPT_
000000000006cb14	mov	x0, x19
000000000006cb18	ldp	x29, x30, [sp, #0x10]
000000000006cb1c	ldp	x20, x19, [sp], #0x20
000000000006cb20	ret
```

### `csBinaryStream_OnBuffer::~csBinaryStream_OnBuffer()`

- **符号原名**：`__ZN23csBinaryStream_OnBufferD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
000000000007001c	stp	x20, x19, [sp, #-0x20]!
0000000000070020	stp	x29, x30, [sp, #0x10]
0000000000070024	add	x29, sp, #0x10
0000000000070028	mov	x19, x0
000000000007002c	adrp	x8, 2381 ; 0x9bd000
0000000000070030	add	x8, x8, #0x948
0000000000070034	add	x8, x8, #0x10
0000000000070038	str	x8, [x0], #0x20
000000000007003c	bl	__Z13DeleteAndNullINSt3__16vectorIcNS0_9allocatorIcEEEEEvRPT_
0000000000070040	adrp	x8, 2381 ; 0x9bd000
0000000000070044	add	x8, x8, #0x9b8
0000000000070048	add	x8, x8, #0x10
000000000007004c	mov	x0, x19
0000000000070050	str	x8, [x0], #0x8
0000000000070054	bl	__Z13DeleteAndNullINSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiNS0_4lessIS7_EENS5_INS0_4pairIKS7_iEEEEEEEvRPT_
0000000000070058	mov	x0, x19
000000000007005c	ldp	x29, x30, [sp, #0x10]
0000000000070060	ldp	x20, x19, [sp], #0x20
0000000000070064	b	0x889280 ; symbol stub for: __ZdlPv
```

