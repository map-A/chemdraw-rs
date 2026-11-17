# 类反汇编规范：`XMLUnknownHandler`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `XMLUnknownHandler::XMLUnknownHandler(XMLParser*, char const**)` | 5 | Medium |
| `XMLUnknownHandler::XMLUnknownHandler(XMLParser*, char const**)` | 5 | Medium |
| `XMLUnknownHandler::~XMLUnknownHandler()` | 1 | Trivial/Inline |
| `XMLUnknownHandler::~XMLUnknownHandler()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `XMLUnknownHandler::XMLUnknownHandler(XMLParser*, char const**)`

- **符号原名**：`__ZN17XMLUnknownHandlerC1EP9XMLParserPPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000004b8b0c	adrp	x8, 1298 ; 0x9ca000
00000000004b8b10	add	x8, x8, #0x1a8
00000000004b8b14	add	x8, x8, #0x10
00000000004b8b18	stp	x8, x1, [x0]
00000000004b8b1c	ret
```

### `XMLUnknownHandler::XMLUnknownHandler(XMLParser*, char const**)`

- **符号原名**：`__ZN17XMLUnknownHandlerC2EP9XMLParserPPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000004b8b20	adrp	x8, 1298 ; 0x9ca000
00000000004b8b24	add	x8, x8, #0x1a8
00000000004b8b28	add	x8, x8, #0x10
00000000004b8b2c	stp	x8, x1, [x0]
00000000004b8b30	ret
```

