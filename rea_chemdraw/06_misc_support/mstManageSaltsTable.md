# 类反汇编规范：`mstManageSaltsTable`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `mstManageSaltsTable::mstManageSaltsTable(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 22 | Medium |
| `mstManageSaltsTable::mstManageSaltsTable(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `mstManageSaltsTable::~mstManageSaltsTable()` | 18 | Medium |
| `mstManageSaltsTable::~mstManageSaltsTable()` | 1 | Trivial/Inline |
| `mstManageSaltsTable::SetDatabase(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccErr**)` | 2 | Trivial/Inline |
| `mstManageSaltsTable::Load(ccIdentifyIncidentalFragments&)` | 2 | Trivial/Inline |
| `mstManageSaltsTable::AddFragment(ccMolecule const&, ccIdentifyIncidentalFragments&)` | 2 | Trivial/Inline |
| `mstManageSaltsTable::RemoveFragment(ccMolecule const&, ccIdentifyIncidentalFragments&)` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `mstManageSaltsTable::mstManageSaltsTable(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN19mstManageSaltsTableC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
0000000000016914	stp	x22, x21, [sp, #-0x30]!
0000000000016918	stp	x20, x19, [sp, #0x10]
000000000001691c	stp	x29, x30, [sp, #0x20]
0000000000016920	add	x29, sp, #0x20
0000000000016924	mov	x21, x1
0000000000016928	mov	x19, x0
000000000001692c	mov	w0, #0xd0
0000000000016930	bl	0x889298 ; symbol stub for: __Znwm
0000000000016934	mov	x20, x0
0000000000016938	mov	x1, x21
000000000001693c	bl	__ZN23mstManageSaltsTable_ImpC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000016940	str	x20, [x19]
0000000000016944	mov	x0, x19
0000000000016948	ldp	x29, x30, [sp, #0x20]
000000000001694c	ldp	x20, x19, [sp, #0x10]
0000000000016950	ldp	x22, x21, [sp], #0x30
0000000000016954	ret
0000000000016958	mov	x19, x0
000000000001695c	mov	x0, x20
0000000000016960	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000016964	mov	x0, x19
0000000000016968	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `mstManageSaltsTable::~mstManageSaltsTable()`

- **符号原名**：`__ZN19mstManageSaltsTableD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
0000000000016974	stp	x20, x19, [sp, #-0x20]!
0000000000016978	stp	x29, x30, [sp, #0x10]
000000000001697c	add	x29, sp, #0x10
0000000000016980	mov	x19, x0
0000000000016984	ldr	x20, [x0]
0000000000016988	cbz	x20, 0x169ac
000000000001698c	add	x0, x20, #0x18
0000000000016990	bl	__ZN9MolDB_MstD1Ev
0000000000016994	ldrsb	w8, [x20, #0x17]
0000000000016998	tbz	w8, #0x1f, 0x169a4
000000000001699c	ldr	x0, [x20]
00000000000169a0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000169a4	mov	x0, x20
00000000000169a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000169ac	mov	x0, x19
00000000000169b0	ldp	x29, x30, [sp, #0x10]
00000000000169b4	ldp	x20, x19, [sp], #0x20
00000000000169b8	ret
```

