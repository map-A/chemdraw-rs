# 类反汇编规范：`SNFGNitrogenAcidHalide`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNFGNitrogenAcidHalide::GetSuffixFirstWord(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 30 | Medium |
| `SNFGNitrogenAcidHalide::~SNFGNitrogenAcidHalide()` | 1 | Trivial/Inline |
| `SNFGNitrogenAcidHalide::~SNFGNitrogenAcidHalide()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNFGNitrogenAcidHalide::GetSuffixFirstWord(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const`

- **符号原名**：`__ZNK22SNFGNitrogenAcidHalide18GetSuffixFirstWordERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
000000000066a69c	stp	x20, x19, [sp, #-0x20]!
000000000066a6a0	stp	x29, x30, [sp, #0x10]
000000000066a6a4	add	x29, sp, #0x10
000000000066a6a8	mov	x20, x2
000000000066a6ac	mov	x0, x1
000000000066a6b0	mov	x19, x8
000000000066a6b4	ldr	x8, [x1]
000000000066a6b8	ldr	x8, [x8, #0x20]
000000000066a6bc	blr	x8
000000000066a6c0	ldr	x8, [x20]
000000000066a6c4	add	x1, x8, #0x8
000000000066a6c8	bl	__Z7ccNatchRK10ccMoleculeRKi
000000000066a6cc	cmp	w0, #0x2
000000000066a6d0	b.eq	0x66a6e8
000000000066a6d4	cmp	w0, #0x3
000000000066a6d8	b.ne	0x66a6f4
000000000066a6dc	adrp	x1, 690 ; 0x91c000
000000000066a6e0	add	x1, x1, #0x24a ; literal pool for: "yl"
000000000066a6e4	b	0x66a704
000000000066a6e8	adrp	x1, 713 ; 0x933000
000000000066a6ec	add	x1, x1, #0xe0e ; literal pool for: "osyl"
000000000066a6f0	b	0x66a704
000000000066a6f4	mov	w0, #0x49f
000000000066a6f8	bl	__Z16ThrowSNExceptioni
000000000066a6fc	adrp	x1, 683 ; 0x915000
000000000066a700	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000066a704	mov	x0, x19
000000000066a708	ldp	x29, x30, [sp, #0x10]
000000000066a70c	ldp	x20, x19, [sp], #0x20
000000000066a710	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
```

