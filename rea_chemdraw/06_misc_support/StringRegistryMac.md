# 类反汇编规范：`StringRegistryMac`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `StringRegistryMac::StringRegistryMac()` | 171 | Complex |
| `StringRegistryMac::StringRegistryMac()` | 1 | Trivial/Inline |
| `StringRegistryMac::LocalisedString(char const*) const` | 54 | Complex |
| `StringRegistryMac::GetLocalizedFormattedText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int, __CFString const* const&, __CFString const* const&, __CFString const* const&, __CFString const* const&) const` | 7 | Medium |
| `StringRegistryMac::~StringRegistryMac()` | 17 | Medium |
| `StringRegistryMac::~StringRegistryMac()` | 18 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `StringRegistryMac::StringRegistryMac()`

- **符号原名**：`__ZN17StringRegistryMacC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：171 行

```asm
00000000001a942c	stp	x20, x19, [sp, #-0x20]!
00000000001a9430	stp	x29, x30, [sp, #0x10]
00000000001a9434	add	x29, sp, #0x10
00000000001a9438	mov	x19, x0
00000000001a943c	bl	__ZN14StringRegistryC2Ev
00000000001a9440	adrp	x8, 1249 ; 0x68a000
00000000001a9444	add	x8, x8, #0xc10
00000000001a9448	str	x8, [x0]
00000000001a944c	adrp	x2, 1139 ; 0x61c000
00000000001a9450	add	x2, x2, #0x6b7 ; literal pool for: "CS ChemDraw requires MacOS X 10.1 or later.\001Quit"
00000000001a9454	mov	w1, #0x206
00000000001a9458	bl	__ZN14StringRegistry9AddStringEiPKc
00000000001a945c	adrp	x2, 1139 ; 0x61c000
00000000001a9460	add	x2, x2, #0x6e8 ; literal pool for: "An error occurred during startup: ^0.\001Quit"
00000000001a9464	mov	x0, x19
00000000001a9468	mov	w1, #0x204
00000000001a946c	bl	__ZN14StringRegistry9AddStringEiPKc
00000000001a9470	adrp	x2, 1139 ; 0x61c000
00000000001a9474	add	x2, x2, #0x713 ; literal pool for: "The original file corresponding to the alias \342\200\234^0\342\200\235 could not be found.  The alias has been moved from the ChemDraw Items folder into the \342\200\234^1\342\200\235 folder."
00000000001a9478	mov	x0, x19
00000000001a947c	mov	w1, #0x21a
00000000001a9480	bl	__ZN14StringRegistry9AddStringEiPKc
00000000001a9484	adrp	x2, 1139 ; 0x61c000
00000000001a9488	add	x2, x2, #0x7b0 ; literal pool for: "The Clipboard file is locked or cannot be written.  Structures may not be available for pasting into other applications."
00000000001a948c	mov	x0, x19
00000000001a9490	mov	w1, #0x22a
00000000001a9494	bl	__ZN14StringRegistry9AddStringEiPKc
00000000001a9498	adrp	x2, 1139 ; 0x61c000
00000000001a949c	add	x2, x2, #0x829 ; literal pool for: "That document is locked.  Check the Locked button in its \342\200\234Get Info\342\200\235 box in the Finder."
00000000001a94a0	mov	x0, x19
00000000001a94a4	mov	w1, #0x23f
00000000001a94a8	bl	__ZN14StringRegistry9AddStringEiPKc
00000000001a94ac	adrp	x2, 1139 ; 0x61c000
00000000001a94b0	add	x2, x2, #0x884 ; literal pool for: "That document must be unlocked before it can be modified."
00000000001a94b4	mov	x0, x19
00000000001a94b8	mov	w1, #0x240
00000000001a94bc	bl	__ZN14StringRegistry9AddStringEiPKc
00000000001a94c0	adrp	x2, 1139 ; 0x61c000
00000000001a94c4	add	x2, x2, #0x8be ; literal pool for: "That disk is protected against writing.  Check the write-protect tab and the \342\200\234Locked\342\200\235 button in the disk's \342\200\234Get Info\342\200\235 box in the Finder."
00000000001a94c8	mov	x0, x19
00000000001a94cc	mov	w1, #0x241
00000000001a94d0	bl	__ZN14StringRegistry9AddStringEiPKc
00000000001a94d4	adrp	x2, 1139 ; 0x61c000
00000000001a94d8	add	x2, x2, #0x94f ; literal pool for: "Error opening driver for ^0.  Check to make sure the appropriate printer is selected using the Print & Fax preference pane of the System Preferences application."
00000000001a94dc	mov	x0, x19
00000000001a94e0	mov	w1, #0x24f
00000000001a94e4	bl	__ZN14StringRegistry9AddStringEiPKc
00000000001a94e8	adrp	x2, 1139 ; 0x61c000
00000000001a94ec	add	x2, x2, #0x9f1 ; literal pool for: "No printer has been selected.  Use the Print & Fax preference pane of the System Preferences application to choose a printer."
00000000001a94f0	mov	x0, x19
00000000001a94f4	mov	w1, #0x250
00000000001a94f8	bl	__ZN14StringRegistry9AddStringEiPKc
00000000001a94fc	adrp	x2, 1139 ; 0x61c000
00000000001a9500	add	x2, x2, #0xa6f ; literal pool for: "Please choose a printer using the Print & Fax preference pane of the System Preferences application."
00000000001a9504	mov	x0, x19
00000000001a9508	mov	w1, #0x251
00000000001a950c	bl	__ZN14StringRegistry9AddStringEiPKc
00000000001a9510	adrp	x2, 1139 ; 0x61c000
00000000001a9514	add	x2, x2, #0xad4 ; literal pool for: "LaserWriter not connected.  Make sure the LaserWriter is turned on and connected properly, and check the Print & Fax preference pane of the System Preferences application."
00000000001a9518	mov	x0, x19
00000000001a951c	mov	w1, #0x252
00000000001a9520	bl	__ZN14StringRegistry9AddStringEiPKc
00000000001a9524	adrp	x2, 1139 ; 0x61c000
00000000001a9528	add	x2, x2, #0xb80 ; literal pool for: "That document is not a template document."
00000000001a952c	mov	x0, x19
00000000001a9530	mov	w1, #0x296
00000000001a9534	bl	__ZN14StringRegistry9AddStringEiPKc
00000000001a9538	adrp	x2, 1139 ; 0x61c000
00000000001a953c	add	x2, x2, #0xbaa ; literal pool for: "The Scripts menu cannot be used because AppleScriptLib is not in your Extensions folder."
00000000001a9540	mov	x0, x19
00000000001a9544	mov	w1, #0x2bd
00000000001a9548	bl	__ZN14StringRegistry9AddStringEiPKc
00000000001a954c	adrp	x2, 1139 ; 0x61c000
00000000001a9550	add	x2, x2, #0xc03 ; literal pool for: "AppleEvents are not available because ObjectSupportLib is not in your Extensions folder."
00000000001a9554	mov	x0, x19
00000000001a9558	mov	w1, #0x2be
00000000001a955c	bl	__ZN14StringRegistry9AddStringEiPKc
00000000001a9560	adrp	x2, 1139 ; 0x61c000
00000000001a9564	add	x2, x2, #0xc5c ; literal pool for: "The command could not be performed because the scripting component is invalid, unavailable or not installed."
00000000001a9568	mov	x0, x19
00000000001a956c	mov	w1, #0x2bf
00000000001a9570	bl	__ZN14StringRegistry9AddStringEiPKc
00000000001a9574	adrp	x2, 1139 ; 0x61c000
00000000001a9578	add	x2, x2, #0xcc9 ; literal pool for: "TIFFLib library is missing.  Please reinstall ChemDraw."
00000000001a957c	mov	x0, x19
00000000001a9580	mov	w1, #0x2c0
00000000001a9584	bl	__ZN14StringRegistry9AddStringEiPKc
00000000001a9588	adrp	x2, 1139 ; 0x61c000
00000000001a958c	add	x2, x2, #0xd01 ; literal pool for: "ChemProp cannot analyze the selected structure."
00000000001a9590	mov	x0, x19
00000000001a9594	mov	w1, #0x2c1
00000000001a9598	bl	__ZN14StringRegistry9AddStringEiPKc
00000000001a959c	adrp	x2, 1139 ; 0x61c000
00000000001a95a0	add	x2, x2, #0xd31 ; literal pool for: "That is not modifiable."
00000000001a95a4	mov	x0, x19
00000000001a95a8	mov	w1, #0x2d1
00000000001a95ac	bl	__ZN14StringRegistry9AddStringEiPKc
00000000001a95b0	adrp	x2, 1139 ; 0x61c000
00000000001a95b4	add	x2, x2, #0xd49 ; literal pool for: "That is not handled yet."
00000000001a95b8	mov	x0, x19
00000000001a95bc	mov	w1, #0x2d2
00000000001a95c0	bl	__ZN14StringRegistry9AddStringEiPKc
00000000001a95c4	adrp	x2, 1139 ; 0x61c000
00000000001a95c8	add	x2, x2, #0xd62 ; literal pool for: "There\342\200\231s no such object."
00000000001a95cc	mov	x0, x19
00000000001a95d0	mov	w1, #0x2d3
00000000001a95d4	bl	__ZN14StringRegistry9AddStringEiPKc
00000000001a95d8	adrp	x2, 1139 ; 0x61c000
00000000001a95dc	add	x2, x2, #0xd7c ; literal pool for: "The range is impossible (e.g. first greater than last)."
00000000001a95e0	mov	x0, x19
00000000001a95e4	mov	w1, #0x2d4
00000000001a95e8	bl	__ZN14StringRegistry9AddStringEiPKc
00000000001a95ec	adrp	x2, 1139 ; 0x61c000
00000000001a95f0	add	x2, x2, #0xdb4 ; literal pool for: "Can\342\200\231t convert to the data type which was requested."
00000000001a95f4	mov	x0, x19
00000000001a95f8	mov	w1, #0x2d5
00000000001a95fc	bl	__ZN14StringRegistry9AddStringEiPKc
00000000001a9600	adrp	x2, 1139 ; 0x61c000
00000000001a9604	add	x2, x2, #0xdea ; literal pool for: "No such font: "
00000000001a9608	mov	x0, x19
00000000001a960c	mov	w1, #0x2d6
00000000001a9610	bl	__ZN14StringRegistry9AddStringEiPKc
00000000001a9614	adrp	x2, 1139 ; 0x61c000
00000000001a9618	add	x2, x2, #0xdf9 ; literal pool for: "The specified menu item does not exist or is not available."
00000000001a961c	mov	x0, x19
00000000001a9620	mov	w1, #0x2d7
00000000001a9624	bl	__ZN14StringRegistry9AddStringEiPKc
00000000001a9628	adrp	x2, 1139 ; 0x61c000
00000000001a962c	add	x2, x2, #0xe35 ; literal pool for: "The connection to the parent application has been lost."
00000000001a9630	mov	x0, x19
00000000001a9634	mov	w1, #0x2d8
00000000001a9638	bl	__ZN14StringRegistry9AddStringEiPKc
00000000001a963c	adrp	x2, 1139 ; 0x61c000
00000000001a9640	add	x2, x2, #0xe6d ; literal pool for: "The Image Structure event requires a ChemDraw scrap object."
00000000001a9644	mov	x0, x19
00000000001a9648	mov	w1, #0x2d9
00000000001a964c	bl	__ZN14StringRegistry9AddStringEiPKc
00000000001a9650	adrp	x2, 1139 ; 0x61c000
00000000001a9654	add	x2, x2, #0xea9 ; literal pool for: "This object doesn\342\200\231t recognize that property."
00000000001a9658	mov	x0, x19
00000000001a965c	mov	w1, #0x2da
00000000001a9660	bl	__ZN14StringRegistry9AddStringEiPKc
00000000001a9664	adrp	x2, 1139 ; 0x61c000
00000000001a9668	add	x2, x2, #0xed8 ; literal pool for: "Sorry, script is too new for this scripting system."
00000000001a966c	mov	x0, x19
00000000001a9670	mov	w1, #0x2db
00000000001a9674	bl	__ZN14StringRegistry9AddStringEiPKc
00000000001a9678	adrp	x2, 1139 ; 0x61c000
00000000001a967c	add	x2, x2, #0xf0c ; literal pool for: "Sorry, an error occurred while running the script.  Try running it from Script Editor."
00000000001a9680	mov	x0, x19
00000000001a9684	mov	w1, #0x2dc
00000000001a9688	bl	__ZN14StringRegistry9AddStringEiPKc
00000000001a968c	adrp	x2, 1139 ; 0x61c000
00000000001a9690	add	x2, x2, #0xf63 ; literal pool for: "The application which created that picture is not capable of editing it in place.  Use Copy and Paste to transfer this picture back to the original application for editing."
00000000001a9694	mov	x0, x19
00000000001a9698	mov	w1, #0x2dd
00000000001a969c	bl	__ZN14StringRegistry9AddStringEiPKc
00000000001a96a0	adrp	x2, 1140 ; 0x61d000
00000000001a96a4	add	x2, x2, #0x10 ; literal pool for: "Insufficient memory available.  Increase memory allocation in the Finder\342\200\231s Get Info window for the ChemDraw application by ^0K."
00000000001a96a8	mov	x0, x19
00000000001a96ac	mov	w1, #0x3ae
00000000001a96b0	bl	__ZN14StringRegistry9AddStringEiPKc
00000000001a96b4	mov	x0, x19
00000000001a96b8	ldp	x29, x30, [sp, #0x10]
00000000001a96bc	ldp	x20, x19, [sp], #0x20
00000000001a96c0	ret
00000000001a96c4	mov	x20, x0
00000000001a96c8	mov	x0, x19
00000000001a96cc	bl	__ZN14StringRegistryD2Ev
00000000001a96d0	mov	x0, x20
00000000001a96d4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `StringRegistryMac::LocalisedString(char const*) const`

- **符号原名**：`__ZNK17StringRegistryMac15LocalisedStringEPKc`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：54 行

```asm
00000000001a9720	stp	x22, x21, [sp, #-0x30]!
00000000001a9724	stp	x20, x19, [sp, #0x10]
00000000001a9728	stp	x29, x30, [sp, #0x20]
00000000001a972c	add	x29, sp, #0x20
00000000001a9730	mov	x20, x8
00000000001a9734	adrp	x8, 1311 ; 0x6c8000
00000000001a9738	ldr	x0, [x8, #0x778] ; Objc class ref: bad class ref
00000000001a973c	mov	x2, x1
00000000001a9740	bl	"_objc_msgSend$stringWithUTF8String:"
00000000001a9744	mov	x29, x29
00000000001a9748	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001a974c	mov	x19, x0
00000000001a9750	adrp	x8, 1311 ; 0x6c8000
00000000001a9754	ldr	x0, [x8, #0x808] ; Objc class ref: bad class ref
00000000001a9758	bl	_objc_msgSend$mainBundle
00000000001a975c	mov	x29, x29
00000000001a9760	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001a9764	mov	x22, x0
00000000001a9768	adrp	x3, 1287 ; 0x6b0000
00000000001a976c	add	x3, x3, #0xfb8 ; Objc cfstring ref: @"bad cfstring ref"
00000000001a9770	mov	x2, x19
00000000001a9774	mov	x4, #0x0
00000000001a9778	bl	"_objc_msgSend$localizedStringForKey:value:table:"
00000000001a977c	mov	x29, x29
00000000001a9780	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001a9784	mov	x21, x0
00000000001a9788	mov	x0, x22
00000000001a978c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001a9790	cbz	x21, 0x1a97a4
00000000001a9794	mov	x8, x20
00000000001a9798	mov	x0, x21
00000000001a979c	bl	_objc_msgSend$stdUTF8String
00000000001a97a0	b	0x1a97ac
00000000001a97a4	stp	xzr, xzr, [x20]
00000000001a97a8	str	xzr, [x20, #0x10]
00000000001a97ac	mov	x0, x21
00000000001a97b0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001a97b4	mov	x0, x19
00000000001a97b8	ldp	x29, x30, [sp, #0x20]
00000000001a97bc	ldp	x20, x19, [sp, #0x10]
00000000001a97c0	ldp	x22, x21, [sp], #0x30
00000000001a97c4	b	0x575fd4 ; symbol stub for: _objc_release
00000000001a97c8	mov	x20, x0
00000000001a97cc	mov	x0, x21
00000000001a97d0	b	0x1a97dc
00000000001a97d4	mov	x20, x0
00000000001a97d8	mov	x0, x22
00000000001a97dc	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001a97e0	b	0x1a97e8
00000000001a97e4	mov	x20, x0
00000000001a97e8	mov	x0, x19
00000000001a97ec	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001a97f0	mov	x0, x20
00000000001a97f4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `StringRegistryMac::~StringRegistryMac()`

- **符号原名**：`__ZN17StringRegistryMacD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
00000000001a9858	stp	x20, x19, [sp, #-0x20]!
00000000001a985c	stp	x29, x30, [sp, #0x10]
00000000001a9860	add	x29, sp, #0x10
00000000001a9864	mov	x19, x0
00000000001a9868	adrp	x8, 1283 ; 0x6ac000
00000000001a986c	add	x8, x8, #0x8a8
00000000001a9870	add	x8, x8, #0x10
00000000001a9874	str	x8, [x0], #0x20
00000000001a9878	ldr	x1, [x19, #0x28]
00000000001a987c	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIPKcNS_9allocatorIS4_EEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000001a9880	add	x0, x19, #0x8
00000000001a9884	ldr	x1, [x19, #0x10]
00000000001a9888	bl	__ZNSt3__16__treeINS_12__value_typeIiPKcEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000001a988c	mov	x0, x19
00000000001a9890	bl	__ZN31StringResourceProviderInterfaceD2Ev
00000000001a9894	ldp	x29, x30, [sp, #0x10]
00000000001a9898	ldp	x20, x19, [sp], #0x20
00000000001a989c	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `StringRegistryMac::~StringRegistryMac()`

- **符号原名**：`__ZN17StringRegistryMacD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000001a9814	stp	x20, x19, [sp, #-0x20]!
00000000001a9818	stp	x29, x30, [sp, #0x10]
00000000001a981c	add	x29, sp, #0x10
00000000001a9820	mov	x19, x0
00000000001a9824	adrp	x8, 1283 ; 0x6ac000
00000000001a9828	add	x8, x8, #0x8a8
00000000001a982c	add	x8, x8, #0x10
00000000001a9830	str	x8, [x0], #0x20
00000000001a9834	ldr	x1, [x19, #0x28]
00000000001a9838	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIPKcNS_9allocatorIS4_EEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000001a983c	add	x0, x19, #0x8
00000000001a9840	ldr	x1, [x19, #0x10]
00000000001a9844	bl	__ZNSt3__16__treeINS_12__value_typeIiPKcEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000001a9848	mov	x0, x19
00000000001a984c	ldp	x29, x30, [sp, #0x10]
00000000001a9850	ldp	x20, x19, [sp], #0x20
00000000001a9854	b	__ZN31StringResourceProviderInterfaceD2Ev
```

### `StringRegistryMac::GetLocalizedFormattedText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int, __CFString const* const&, __CFString const* const&, __CFString const* const&, __CFString const* const&) const`

- **符号原名**：`__ZNK17StringRegistryMac25GetLocalizedFormattedTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiRKPK10__CFStringSD_SD_SD_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
00000000001a97f8	mov	x0, x1
00000000001a97fc	mov	x1, x2
00000000001a9800	mov	x2, x3
00000000001a9804	mov	x3, x4
00000000001a9808	mov	x4, x5
00000000001a980c	mov	x5, x6
00000000001a9810	b	__ZN14ToolbarContext7Context26SGetLocalizedFormattedTextERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEiRKPK10__CFStringSE_SE_SE_
```

