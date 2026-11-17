# 类反汇编规范：`rapidjson`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：64

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `rapidjson::GenericValue<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>>::AddMember(rapidjson::GenericValue<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>>&, rapidjson::GenericValue<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>>&, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>&)` | 54 | Complex |
| `rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>::Malloc(unsigned long)` | 30 | Medium |
| `rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>::Realloc(void*, unsigned long, unsigned long)` | 44 | Complex |
| `rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>::AddChunk(unsigned long)` | 22 | Medium |
| `rapidjson::internal::DisableIf<rapidjson::internal::RemoveSfinaeTag<rapidjson::internal::SfinaeTag& (*)(rapidjson::internal::OrExpr<rapidjson::internal::IsPointer<long long>, rapidjson::internal::IsGenericValue<long long>>)>::Type, rapidjson::GenericValue<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>>&>::Type rapidjson::GenericValue<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>>::AddMember<long long>(rapidjson::GenericValue<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>>&, long long, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>&)` | 39 | Complex |
| `rapidjson::GenericValue<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>>::FindMember(char const*) const` | 45 | Complex |
| `rapidjson::GenericValue<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>>& rapidjson::GenericValue<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>>::operator[]<rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>>(rapidjson::GenericValue<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>> const&)` | 40 | Complex |
| `rapidjson::GenericValue<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>>::PushBack(rapidjson::GenericValue<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>>&, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>&)` | 42 | Complex |
| `rapidjson::GenericValue<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>>::GetDouble() const` | 18 | Medium |
| `rapidjson::internal::DisableIf<rapidjson::internal::RemoveSfinaeTag<rapidjson::internal::SfinaeTag& (*)(rapidjson::internal::OrExpr<rapidjson::internal::IsPointer<unsigned long long>, rapidjson::internal::IsGenericValue<unsigned long long>>)>::Type, rapidjson::GenericValue<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>>&>::Type rapidjson::GenericValue<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>>::AddMember<unsigned long long>(rapidjson::GenericValue<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>>&, unsigned long long, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>&)` | 34 | Complex |
| `rapidjson::internal::Stack<rapidjson::CrtAllocator>::Destroy()` | 14 | Medium |
| `rapidjson::GenericDocument<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>, rapidjson::CrtAllocator>::GenericDocument(rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>*, unsigned long, rapidjson::CrtAllocator*)` | 32 | Medium |
| `rapidjson::GenericDocument<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>, rapidjson::CrtAllocator>::~GenericDocument()` | 12 | Medium |
| `rapidjson::GenericDocument<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>, rapidjson::CrtAllocator>::Destroy()` | 9 | Medium |
| `rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>::~MemoryPoolAllocator()` | 13 | Medium |
| `rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>::Clear()` | 19 | Medium |
| `rapidjson::GenericDocument<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>, rapidjson::CrtAllocator>& rapidjson::GenericDocument<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>, rapidjson::CrtAllocator>::ParseStream<0u, rapidjson::UTF8<char>, rapidjson::BasicIStreamWrapper<std::__1::basic_istream<char, std::__1::char_traits<char>>>>(rapidjson::BasicIStreamWrapper<std::__1::basic_istream<char, std::__1::char_traits<char>>>&)` | 46 | Complex |
| `rapidjson::ParseResult rapidjson::GenericReader<rapidjson::UTF8<char>, rapidjson::UTF8<char>, rapidjson::CrtAllocator>::Parse<0u, rapidjson::BasicIStreamWrapper<std::__1::basic_istream<char, std::__1::char_traits<char>>>, rapidjson::GenericDocument<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>, rapidjson::CrtAllocator>>(rapidjson::BasicIStreamWrapper<std::__1::basic_istream<char, std::__1::char_traits<char>>>&, rapidjson::GenericDocument<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>, rapidjson::CrtAllocator>&)` | 52 | Complex |
| `rapidjson::internal::Stack<rapidjson::CrtAllocator>::Resize(unsigned long)` | 23 | Medium |
| `rapidjson::GenericDocument<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>, rapidjson::CrtAllocator>::String(char const*, unsigned int, bool)` | 48 | Complex |
| `rapidjson::GenericValue<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>>::SetStringRaw(rapidjson::GenericStringRef<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>&)` | 34 | Complex |
| `rapidjson::GenericDocument<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>, rapidjson::CrtAllocator>::EndObject(unsigned int)` | 30 | Medium |
| `rapidjson::GenericDocument<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>, rapidjson::CrtAllocator>::EndArray(unsigned int)` | 30 | Medium |
| `rapidjson::GenericDocument<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>, rapidjson::CrtAllocator>::Int64(long long)` | 40 | Complex |
| `rapidjson::GenericDocument<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>, rapidjson::CrtAllocator>::Uint64(unsigned long long)` | 35 | Complex |
| `rapidjson::GenericDocument<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>, rapidjson::CrtAllocator>::Int(int)` | 28 | Medium |
| `rapidjson::GenericDocument<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>, rapidjson::CrtAllocator>::Uint(unsigned int)` | 28 | Medium |
| `rapidjson::GenericDocument<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>, rapidjson::CrtAllocator>::ClearStackOnExit::~ClearStackOnExit()` | 14 | Medium |
| `rapidjson::internal::Stack<rapidjson::CrtAllocator>::ShrinkToFit()` | 18 | Medium |
| `rapidjson::GenericDocument<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>, rapidjson::CrtAllocator>::GenericDocument(rapidjson::Type, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>*, unsigned long, rapidjson::CrtAllocator*)` | 41 | Complex |
| `rapidjson::PrettyWriter<rapidjson::BasicOStreamWrapper<std::__1::basic_ostream<char, std::__1::char_traits<char>>>, rapidjson::UTF8<char>, rapidjson::UTF8<char>, rapidjson::CrtAllocator, 0u>::StartObject()` | 27 | Medium |
| `rapidjson::PrettyWriter<rapidjson::BasicOStreamWrapper<std::__1::basic_ostream<char, std::__1::char_traits<char>>>, rapidjson::UTF8<char>, rapidjson::UTF8<char>, rapidjson::CrtAllocator, 0u>::EndObject(unsigned int)` | 28 | Medium |
| `rapidjson::PrettyWriter<rapidjson::BasicOStreamWrapper<std::__1::basic_ostream<char, std::__1::char_traits<char>>>, rapidjson::UTF8<char>, rapidjson::UTF8<char>, rapidjson::CrtAllocator, 0u>::StartArray()` | 28 | Medium |
| `rapidjson::PrettyWriter<rapidjson::BasicOStreamWrapper<std::__1::basic_ostream<char, std::__1::char_traits<char>>>, rapidjson::UTF8<char>, rapidjson::UTF8<char>, rapidjson::CrtAllocator, 0u>::EndArray(unsigned int)` | 30 | Medium |
| `rapidjson::PrettyWriter<rapidjson::BasicOStreamWrapper<std::__1::basic_ostream<char, std::__1::char_traits<char>>>, rapidjson::UTF8<char>, rapidjson::UTF8<char>, rapidjson::CrtAllocator, 0u>::PrettyPrefix(rapidjson::Type)` | 58 | Complex |
| `rapidjson::Writer<rapidjson::BasicOStreamWrapper<std::__1::basic_ostream<char, std::__1::char_traits<char>>>, rapidjson::UTF8<char>, rapidjson::UTF8<char>, rapidjson::CrtAllocator, 0u>::WriteNull()` | 24 | Medium |
| `rapidjson::PrettyWriter<rapidjson::BasicOStreamWrapper<std::__1::basic_ostream<char, std::__1::char_traits<char>>>, rapidjson::UTF8<char>, rapidjson::UTF8<char>, rapidjson::CrtAllocator, 0u>::WriteIndent()` | 22 | Medium |
| `rapidjson::Writer<rapidjson::BasicOStreamWrapper<std::__1::basic_ostream<char, std::__1::char_traits<char>>>, rapidjson::UTF8<char>, rapidjson::UTF8<char>, rapidjson::CrtAllocator, 0u>::WriteBool(bool)` | 35 | Complex |
| `rapidjson::Writer<rapidjson::BasicOStreamWrapper<std::__1::basic_ostream<char, std::__1::char_traits<char>>>, rapidjson::UTF8<char>, rapidjson::UTF8<char>, rapidjson::CrtAllocator, 0u>::WriteString(char const*, unsigned int)` | 68 | Complex |
| `rapidjson::Writer<rapidjson::BasicOStreamWrapper<std::__1::basic_ostream<char, std::__1::char_traits<char>>>, rapidjson::UTF8<char>, rapidjson::UTF8<char>, rapidjson::CrtAllocator, 0u>::WriteDouble(double)` | 45 | Complex |
| `rapidjson::internal::dtoa(double, char*, int)` | 120 | Complex |
| `rapidjson::internal::Prettify(char*, int, int, int)` | 163 | Complex |
| `rapidjson::internal::DiyFp::operator*(rapidjson::internal::DiyFp const&) const` | 24 | Medium |
| `rapidjson::internal::DigitGen(rapidjson::internal::DiyFp const&, rapidjson::internal::DiyFp const&, unsigned long long, char*, int*, int*)` | 228 | Complex |
| `rapidjson::internal::DiyFp::NormalizeBoundary() const` | 16 | Medium |
| `rapidjson::Writer<rapidjson::BasicOStreamWrapper<std::__1::basic_ostream<char, std::__1::char_traits<char>>>, rapidjson::UTF8<char>, rapidjson::UTF8<char>, rapidjson::CrtAllocator, 0u>::WriteInt(int)` | 44 | Complex |
| `rapidjson::internal::u32toa(unsigned int, char*)` | 178 | Complex |
| `rapidjson::Writer<rapidjson::BasicOStreamWrapper<std::__1::basic_ostream<char, std::__1::char_traits<char>>>, rapidjson::UTF8<char>, rapidjson::UTF8<char>, rapidjson::CrtAllocator, 0u>::WriteUint(unsigned int)` | 38 | Complex |
| `rapidjson::Writer<rapidjson::BasicOStreamWrapper<std::__1::basic_ostream<char, std::__1::char_traits<char>>>, rapidjson::UTF8<char>, rapidjson::UTF8<char>, rapidjson::CrtAllocator, 0u>::WriteInt64(long long)` | 44 | Complex |
| `rapidjson::internal::u64toa(unsigned long long, char*)` | 393 | Complex |
| `rapidjson::Writer<rapidjson::BasicOStreamWrapper<std::__1::basic_ostream<char, std::__1::char_traits<char>>>, rapidjson::UTF8<char>, rapidjson::UTF8<char>, rapidjson::CrtAllocator, 0u>::WriteUint64(unsigned long long)` | 38 | Complex |
| `rapidjson::Writer<rapidjson::BasicOStreamWrapper<std::__1::basic_ostream<char, std::__1::char_traits<char>>>, rapidjson::UTF8<char>, rapidjson::UTF8<char>, rapidjson::CrtAllocator, 0u>::Null()` | 20 | Medium |
| `rapidjson::Writer<rapidjson::BasicOStreamWrapper<std::__1::basic_ostream<char, std::__1::char_traits<char>>>, rapidjson::UTF8<char>, rapidjson::UTF8<char>, rapidjson::CrtAllocator, 0u>::Bool(bool)` | 24 | Medium |
| `rapidjson::Writer<rapidjson::BasicOStreamWrapper<std::__1::basic_ostream<char, std::__1::char_traits<char>>>, rapidjson::UTF8<char>, rapidjson::UTF8<char>, rapidjson::CrtAllocator, 0u>::StartObject()` | 27 | Medium |
| `rapidjson::Writer<rapidjson::BasicOStreamWrapper<std::__1::basic_ostream<char, std::__1::char_traits<char>>>, rapidjson::UTF8<char>, rapidjson::UTF8<char>, rapidjson::CrtAllocator, 0u>::EndObject(unsigned int)` | 22 | Medium |
| `rapidjson::Writer<rapidjson::BasicOStreamWrapper<std::__1::basic_ostream<char, std::__1::char_traits<char>>>, rapidjson::UTF8<char>, rapidjson::UTF8<char>, rapidjson::CrtAllocator, 0u>::StartArray()` | 28 | Medium |
| `rapidjson::Writer<rapidjson::BasicOStreamWrapper<std::__1::basic_ostream<char, std::__1::char_traits<char>>>, rapidjson::UTF8<char>, rapidjson::UTF8<char>, rapidjson::CrtAllocator, 0u>::EndArray(unsigned int)` | 22 | Medium |
| `rapidjson::Writer<rapidjson::BasicOStreamWrapper<std::__1::basic_ostream<char, std::__1::char_traits<char>>>, rapidjson::UTF8<char>, rapidjson::UTF8<char>, rapidjson::CrtAllocator, 0u>::String(char const*, unsigned int, bool)` | 26 | Medium |
| `rapidjson::Writer<rapidjson::BasicOStreamWrapper<std::__1::basic_ostream<char, std::__1::char_traits<char>>>, rapidjson::UTF8<char>, rapidjson::UTF8<char>, rapidjson::CrtAllocator, 0u>::Double(double)` | 24 | Medium |
| `rapidjson::Writer<rapidjson::BasicOStreamWrapper<std::__1::basic_ostream<char, std::__1::char_traits<char>>>, rapidjson::UTF8<char>, rapidjson::UTF8<char>, rapidjson::CrtAllocator, 0u>::Int(int)` | 22 | Medium |
| `rapidjson::Writer<rapidjson::BasicOStreamWrapper<std::__1::basic_ostream<char, std::__1::char_traits<char>>>, rapidjson::UTF8<char>, rapidjson::UTF8<char>, rapidjson::CrtAllocator, 0u>::Uint(unsigned int)` | 22 | Medium |
| `rapidjson::Writer<rapidjson::BasicOStreamWrapper<std::__1::basic_ostream<char, std::__1::char_traits<char>>>, rapidjson::UTF8<char>, rapidjson::UTF8<char>, rapidjson::CrtAllocator, 0u>::Int64(long long)` | 22 | Medium |
| `rapidjson::Writer<rapidjson::BasicOStreamWrapper<std::__1::basic_ostream<char, std::__1::char_traits<char>>>, rapidjson::UTF8<char>, rapidjson::UTF8<char>, rapidjson::CrtAllocator, 0u>::Uint64(unsigned long long)` | 22 | Medium |
| `rapidjson::Writer<rapidjson::BasicOStreamWrapper<std::__1::basic_ostream<char, std::__1::char_traits<char>>>, rapidjson::UTF8<char>, rapidjson::UTF8<char>, rapidjson::CrtAllocator, 0u>::Prefix(rapidjson::Type)` | 27 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `rapidjson::internal::u64toa(unsigned long long, char*)`

- **符号原名**：`__ZN9rapidjson8internal6u64toaEyPc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：393 行

```asm
00000000003d653c	mov	w9, #0xe100
00000000003d6540	movk	w9, #0x5f5, lsl #16
00000000003d6544	cmp	x0, x9
00000000003d6548	b.hs	0x3d6598
00000000003d654c	ubfx	x8, x0, #4, #28
00000000003d6550	cmp	w8, #0x270
00000000003d6554	b.hi	0x3d6694
00000000003d6558	ubfx	w8, w0, #2, #14
00000000003d655c	mov	w9, #0x147b
00000000003d6560	mul	w8, w8, w9
00000000003d6564	lsr	w8, w8, #17
00000000003d6568	ubfiz	x9, x8, #1, #32
00000000003d656c	mov	w10, #0x64
00000000003d6570	msub	w8, w8, w10, w0
00000000003d6574	and	x8, x8, #0xffff
00000000003d6578	lsl	x8, x8, #1
00000000003d657c	cmp	w0, #0x3e8
00000000003d6580	b.lo	0x3d6748
00000000003d6584	adrp	x10, 1423 ; 0x965000
00000000003d6588	add	x10, x10, #0x6e0
00000000003d658c	ldrb	w10, [x10, x9]
00000000003d6590	strb	w10, [x1], #0x1
00000000003d6594	b	0x3d6750
00000000003d6598	mov	x8, #0x6fc10000
00000000003d659c	movk	x8, #0x86f2, lsl #32
00000000003d65a0	movk	x8, #0x23, lsl #48
00000000003d65a4	cmp	x0, x8
00000000003d65a8	b.hs	0x3d6720
00000000003d65ac	udiv	x8, x0, x9
00000000003d65b0	msub	w9, w8, w9, w0
00000000003d65b4	and	x10, x8, #0xffffffff
00000000003d65b8	mov	w11, #0x1759
00000000003d65bc	movk	w11, #0xd1b7, lsl #16
00000000003d65c0	mul	x12, x10, x11
00000000003d65c4	lsr	x12, x12, #45
00000000003d65c8	mov	w16, #0x2710
00000000003d65cc	msub	w8, w12, w16, w8
00000000003d65d0	mov	w17, #0xde83
00000000003d65d4	movk	w17, #0x431b, lsl #16
00000000003d65d8	mul	x10, x10, x17
00000000003d65dc	lsr	x10, x10, #49
00000000003d65e0	and	x15, x10, #0x3ffe
00000000003d65e4	ubfx	w10, w12, #2, #14
00000000003d65e8	mov	w2, #0x147b
00000000003d65ec	mul	w10, w10, w2
00000000003d65f0	lsr	w10, w10, #17
00000000003d65f4	mov	w3, #0x64
00000000003d65f8	msub	w10, w10, w3, w12
00000000003d65fc	and	x10, x10, #0xffff
00000000003d6600	lsl	x14, x10, #1
00000000003d6604	ubfx	w10, w8, #2, #14
00000000003d6608	mul	w10, w10, w2
00000000003d660c	lsr	w10, w10, #17
00000000003d6610	ubfiz	x13, x10, #1, #32
00000000003d6614	msub	w8, w10, w3, w8
00000000003d6618	and	x8, x8, #0xffff
00000000003d661c	lsl	x8, x8, #1
00000000003d6620	umull	x10, w9, w11
00000000003d6624	lsr	x10, x10, #45
00000000003d6628	msub	w16, w10, w16, w9
00000000003d662c	umull	x9, w9, w17
00000000003d6630	lsr	x9, x9, #49
00000000003d6634	and	x9, x9, #0x3ffe
00000000003d6638	ubfx	w11, w10, #2, #14
00000000003d663c	mul	w11, w11, w2
00000000003d6640	lsr	w11, w11, #17
00000000003d6644	msub	w10, w11, w3, w10
00000000003d6648	and	x10, x10, #0xffff
00000000003d664c	lsl	x11, x10, #1
00000000003d6650	ubfx	w10, w16, #2, #14
00000000003d6654	mul	w10, w10, w2
00000000003d6658	lsr	w10, w10, #17
00000000003d665c	ubfiz	x12, x10, #1, #32
00000000003d6660	msub	w10, w10, w3, w16
00000000003d6664	and	x10, x10, #0xffff
00000000003d6668	lsl	x10, x10, #1
00000000003d666c	mov	x16, #0x3ffffffff8000
00000000003d6670	movk	x16, #0xa4c6, lsl #16
00000000003d6674	movk	x16, #0x8d7e, lsl #32
00000000003d6678	cmp	x0, x16
00000000003d667c	b.lo	0x3d6794
00000000003d6680	adrp	x16, 1423 ; 0x965000
00000000003d6684	add	x16, x16, #0x6e0
00000000003d6688	ldrb	w16, [x16, x15]
00000000003d668c	strb	w16, [x1], #0x1
00000000003d6690	b	0x3d67a8
00000000003d6694	mov	w8, #0x1759
00000000003d6698	movk	w8, #0xd1b7, lsl #16
00000000003d669c	umull	x8, w0, w8
00000000003d66a0	lsr	x8, x8, #45
00000000003d66a4	mov	w9, #0x2710
00000000003d66a8	msub	w12, w8, w9, w0
00000000003d66ac	mov	w9, #0xde83
00000000003d66b0	movk	w9, #0x431b, lsl #16
00000000003d66b4	umull	x9, w0, w9
00000000003d66b8	lsr	x9, x9, #49
00000000003d66bc	and	x11, x9, #0x3ffe
00000000003d66c0	ubfx	w9, w8, #2, #14
00000000003d66c4	mov	w13, #0x147b
00000000003d66c8	mul	w9, w9, w13
00000000003d66cc	lsr	w9, w9, #17
00000000003d66d0	mov	w14, #0x64
00000000003d66d4	msub	w8, w9, w14, w8
00000000003d66d8	and	x8, x8, #0xffff
00000000003d66dc	lsl	x10, x8, #1
00000000003d66e0	ubfx	w8, w12, #2, #14
00000000003d66e4	mul	w8, w8, w13
00000000003d66e8	lsr	w8, w8, #17
00000000003d66ec	ubfiz	x9, x8, #1, #32
00000000003d66f0	msub	w8, w8, w14, w12
00000000003d66f4	and	x8, x8, #0xffff
00000000003d66f8	lsl	x8, x8, #1
00000000003d66fc	mov	w12, #0x9680
00000000003d6700	movk	w12, #0x98, lsl #16
00000000003d6704	cmp	x0, x12
00000000003d6708	b.lo	0x3d68a0
00000000003d670c	adrp	x12, 1423 ; 0x965000
00000000003d6710	add	x12, x12, #0x6e0
00000000003d6714	ldrb	w12, [x12, x11]
00000000003d6718	strb	w12, [x1], #0x1
00000000003d671c	b	0x3d68b0
00000000003d6720	udiv	x10, x0, x8
00000000003d6724	msub	x11, x10, x8, x0
00000000003d6728	adrp	x8, 1423 ; 0x965000
00000000003d672c	add	x8, x8, #0x6e0
00000000003d6730	cmp	w10, #0x9
00000000003d6734	b.hi	0x3d6928
00000000003d6738	add	w10, w10, #0x30
00000000003d673c	strb	w10, [x1], #0x1
00000000003d6740	mov	x10, x1
00000000003d6744	b	0x3d6a44
00000000003d6748	cmp	w0, #0x64
00000000003d674c	b.lo	0x3d6954
00000000003d6750	mov	w9, w9
00000000003d6754	orr	x9, x9, #0x1
00000000003d6758	adrp	x10, 1423 ; 0x965000
00000000003d675c	add	x10, x10, #0x6e0
00000000003d6760	ldrb	w9, [x10, x9]
00000000003d6764	strb	w9, [x1], #0x1
00000000003d6768	adrp	x9, 1423 ; 0x965000
00000000003d676c	add	x9, x9, #0x6e0
00000000003d6770	ldrb	w9, [x9, x8]
00000000003d6774	strb	w9, [x1], #0x1
00000000003d6778	orr	w8, w8, #0x1
00000000003d677c	and	x8, x8, #0xffff
00000000003d6780	adrp	x9, 1423 ; 0x965000
00000000003d6784	add	x9, x9, #0x6e0
00000000003d6788	ldrb	w8, [x9, x8]
00000000003d678c	strb	w8, [x1], #0x1
00000000003d6790	b	0x3d6b58
00000000003d6794	mov	x16, #0x4000
00000000003d6798	movk	x16, #0x107a, lsl #16
00000000003d679c	movk	x16, #0x5af3, lsl #32
00000000003d67a0	cmp	x0, x16
00000000003d67a4	b.lo	0x3d6960
00000000003d67a8	mov	w15, w15
00000000003d67ac	orr	x15, x15, #0x1
00000000003d67b0	adrp	x16, 1423 ; 0x965000
00000000003d67b4	add	x16, x16, #0x6e0
00000000003d67b8	ldrb	w15, [x16, x15]
00000000003d67bc	strb	w15, [x1], #0x1
00000000003d67c0	adrp	x15, 1423 ; 0x965000
00000000003d67c4	add	x15, x15, #0x6e0
00000000003d67c8	ldrb	w15, [x15, x14]
00000000003d67cc	strb	w15, [x1], #0x1
00000000003d67d0	orr	w14, w14, #0x1
00000000003d67d4	and	x14, x14, #0xffff
00000000003d67d8	adrp	x15, 1423 ; 0x965000
00000000003d67dc	add	x15, x15, #0x6e0
00000000003d67e0	ldrb	w14, [x15, x14]
00000000003d67e4	strb	w14, [x1], #0x1
00000000003d67e8	adrp	x14, 1423 ; 0x965000
00000000003d67ec	add	x14, x14, #0x6e0
00000000003d67f0	ldrb	w14, [x14, x13]
00000000003d67f4	strb	w14, [x1], #0x1
00000000003d67f8	mov	w13, w13
00000000003d67fc	orr	x13, x13, #0x1
00000000003d6800	adrp	x14, 1423 ; 0x965000
00000000003d6804	add	x14, x14, #0x6e0
00000000003d6808	ldrb	w13, [x14, x13]
00000000003d680c	strb	w13, [x1], #0x1
00000000003d6810	adrp	x13, 1423 ; 0x965000
00000000003d6814	add	x13, x13, #0x6e0
00000000003d6818	ldrb	w13, [x13, x8]
00000000003d681c	strb	w13, [x1], #0x1
00000000003d6820	orr	w8, w8, #0x1
00000000003d6824	adrp	x13, 1423 ; 0x965000
00000000003d6828	add	x13, x13, #0x6e0
00000000003d682c	and	x8, x8, #0xffff
00000000003d6830	ldrb	w8, [x13, x8]
00000000003d6834	strb	w8, [x1]
00000000003d6838	ldrb	w8, [x13, x9]
00000000003d683c	strb	w8, [x1, #0x1]
00000000003d6840	mov	w8, w9
00000000003d6844	orr	x8, x8, #0x1
00000000003d6848	ldrb	w8, [x13, x8]
00000000003d684c	strb	w8, [x1, #0x2]
00000000003d6850	ldrb	w8, [x13, x11]
00000000003d6854	strb	w8, [x1, #0x3]
00000000003d6858	orr	w8, w11, #0x1
00000000003d685c	and	x8, x8, #0xffff
00000000003d6860	ldrb	w8, [x13, x8]
00000000003d6864	strb	w8, [x1, #0x4]
00000000003d6868	ldrb	w8, [x13, x12]
00000000003d686c	strb	w8, [x1, #0x5]
00000000003d6870	mov	w8, w12
00000000003d6874	orr	x8, x8, #0x1
00000000003d6878	ldrb	w8, [x13, x8]
00000000003d687c	strb	w8, [x1, #0x6]
00000000003d6880	ldrb	w8, [x13, x10]
00000000003d6884	strb	w8, [x1, #0x7]
00000000003d6888	orr	w8, w10, #0x1
00000000003d688c	and	x8, x8, #0xffff
00000000003d6890	ldrb	w8, [x13, x8]
00000000003d6894	strb	w8, [x1, #0x8]
00000000003d6898	add	x1, x1, #0x9
00000000003d689c	b	0x3d6b58
00000000003d68a0	mov	w12, #0x4240
00000000003d68a4	movk	w12, #0xf, lsl #16
00000000003d68a8	cmp	x0, x12
00000000003d68ac	b.lo	0x3d69c4
00000000003d68b0	mov	w11, w11
00000000003d68b4	orr	x11, x11, #0x1
00000000003d68b8	adrp	x12, 1423 ; 0x965000
00000000003d68bc	add	x12, x12, #0x6e0
00000000003d68c0	ldrb	w11, [x12, x11]
00000000003d68c4	strb	w11, [x1], #0x1
00000000003d68c8	adrp	x11, 1423 ; 0x965000
00000000003d68cc	add	x11, x11, #0x6e0
00000000003d68d0	ldrb	w11, [x11, x10]
00000000003d68d4	strb	w11, [x1], #0x1
00000000003d68d8	orr	w10, w10, #0x1
00000000003d68dc	adrp	x11, 1423 ; 0x965000
00000000003d68e0	add	x11, x11, #0x6e0
00000000003d68e4	and	x10, x10, #0xffff
00000000003d68e8	ldrb	w10, [x11, x10]
00000000003d68ec	strb	w10, [x1]
00000000003d68f0	ldrb	w10, [x11, x9]
00000000003d68f4	strb	w10, [x1, #0x1]
00000000003d68f8	mov	w9, w9
00000000003d68fc	orr	x9, x9, #0x1
00000000003d6900	ldrb	w9, [x11, x9]
00000000003d6904	strb	w9, [x1, #0x2]
00000000003d6908	ldrb	w9, [x11, x8]
00000000003d690c	strb	w9, [x1, #0x3]
00000000003d6910	orr	w8, w8, #0x1
00000000003d6914	and	x8, x8, #0xffff
00000000003d6918	ldrb	w8, [x11, x8]
00000000003d691c	strb	w8, [x1, #0x4]
00000000003d6920	add	x1, x1, #0x5
; ... (truncated 143 instructions)
```

### `rapidjson::internal::DigitGen(rapidjson::internal::DiyFp const&, rapidjson::internal::DiyFp const&, unsigned long long, char*, int*, int*)`

- **符号原名**：`__ZN9rapidjson8internal8DigitGenERKNS0_5DiyFpES3_yPcPiS5_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：228 行

```asm
00000000003d5cac	stp	x28, x27, [sp, #-0x60]!
00000000003d5cb0	stp	x26, x25, [sp, #0x10]
00000000003d5cb4	stp	x24, x23, [sp, #0x20]
00000000003d5cb8	stp	x22, x21, [sp, #0x30]
00000000003d5cbc	stp	x20, x19, [sp, #0x40]
00000000003d5cc0	stp	x29, x30, [sp, #0x50]
00000000003d5cc4	mov	w15, #0xe100
00000000003d5cc8	movk	w15, #0x5f5, lsl #16
00000000003d5ccc	mov	w16, #0x9680
00000000003d5cd0	movk	w16, #0x98, lsl #16
00000000003d5cd4	mov	w17, #0x4240
00000000003d5cd8	movk	w17, #0xf, lsl #16
00000000003d5cdc	mov	w6, #0x86a0
00000000003d5ce0	movk	w6, #0x1, lsl #16
00000000003d5ce4	ldr	w8, [x1, #0x8]
00000000003d5ce8	neg	w11, w8
00000000003d5cec	mov	w7, #0x1
00000000003d5cf0	lsl	x9, x7, x11
00000000003d5cf4	ldr	x13, [x1]
00000000003d5cf8	ldr	x14, [x0]
00000000003d5cfc	sub	x8, x13, x14
00000000003d5d00	lsr	x26, x13, x11
00000000003d5d04	sub	x12, x9, #0x1
00000000003d5d08	and	x10, x12, x13
00000000003d5d0c	mov	w0, #0x2
00000000003d5d10	mov	w1, #0x3
00000000003d5d14	mov	w19, #0x4
00000000003d5d18	lsr	w20, w26, #4
00000000003d5d1c	mov	w21, #0x5
00000000003d5d20	mov	w22, #0x6
00000000003d5d24	mov	w23, #0x7
00000000003d5d28	cmp	w26, w15
00000000003d5d2c	mov	w24, #0x8
00000000003d5d30	cinc	w24, w24, hs
00000000003d5d34	cmp	w26, w16
00000000003d5d38	csel	w23, w23, w24, lo
00000000003d5d3c	cmp	w26, w17
00000000003d5d40	csel	w22, w22, w23, lo
00000000003d5d44	cmp	w26, w6
00000000003d5d48	csel	w21, w21, w22, lo
00000000003d5d4c	cmp	w20, #0x271
00000000003d5d50	csel	w19, w19, w21, lo
00000000003d5d54	cmp	w26, #0x3e8
00000000003d5d58	csel	w1, w1, w19, lo
00000000003d5d5c	cmp	w26, #0x64
00000000003d5d60	csel	w0, w0, w1, lo
00000000003d5d64	cmp	w26, #0xa
00000000003d5d68	csel	w0, w7, w0, lo
00000000003d5d6c	str	wzr, [x4]
00000000003d5d70	adrp	x1, 1423 ; 0x964000
00000000003d5d74	add	x1, x1, #0x8e
00000000003d5d78	mov	w7, #0xcccd
00000000003d5d7c	movk	w7, #0xcccc, lsl #16
00000000003d5d80	mov	w19, #0xa
00000000003d5d84	mov	w20, #0x851f
00000000003d5d88	movk	w20, #0x51eb, lsl #16
00000000003d5d8c	mov	w21, #0x64
00000000003d5d90	mov	w22, #0x4dd3
00000000003d5d94	movk	w22, #0x1062, lsl #16
00000000003d5d98	mov	w23, #0x3e8
00000000003d5d9c	mov	w24, #0x1759
00000000003d5da0	movk	w24, #0xd1b7, lsl #16
00000000003d5da4	mov	w25, #0x2710
00000000003d5da8	cmp	w0, #0x0
00000000003d5dac	b.le	0x3d5e98
00000000003d5db0	sub	w0, w0, #0x1
00000000003d5db4	cmp	w0, #0x8
00000000003d5db8	b.hi	0x3d5de0
00000000003d5dbc	mov	w27, #0x0
00000000003d5dc0	adr	x28, #16
00000000003d5dc4	ldrb	w30, [x1, x0]
00000000003d5dc8	add	x28, x28, x30, lsl #2
00000000003d5dcc	br	x28
00000000003d5dd0	umull	x27, w26, w7
00000000003d5dd4	lsr	x28, x27, #35
00000000003d5dd8	msub	w27, w28, w19, w26
00000000003d5ddc	b	0x3d5e14
00000000003d5de0	mov	x27, x26
00000000003d5de4	b	0x3d5e1c
00000000003d5de8	umull	x27, w26, w20
00000000003d5dec	lsr	x28, x27, #37
00000000003d5df0	msub	w27, w28, w21, w26
00000000003d5df4	b	0x3d5e14
00000000003d5df8	umull	x27, w26, w22
00000000003d5dfc	lsr	x28, x27, #38
00000000003d5e00	msub	w27, w28, w23, w26
00000000003d5e04	b	0x3d5e14
00000000003d5e08	umull	x27, w26, w24
00000000003d5e0c	lsr	x28, x27, #45
00000000003d5e10	msub	w27, w28, w25, w26
00000000003d5e14	mov	x26, x28
00000000003d5e18	cbnz	w26, 0x3d5e54
00000000003d5e1c	ldr	w28, [x4]
00000000003d5e20	cbz	w28, 0x3d5e68
00000000003d5e24	mov	w26, #0x0
00000000003d5e28	b	0x3d5e58
00000000003d5e2c	udiv	w28, w26, w6
00000000003d5e30	msub	w27, w28, w6, w26
00000000003d5e34	b	0x3d5e8c
00000000003d5e38	udiv	w28, w26, w17
00000000003d5e3c	msub	w27, w28, w17, w26
00000000003d5e40	b	0x3d5e8c
00000000003d5e44	udiv	w28, w26, w16
00000000003d5e48	msub	w27, w28, w16, w26
00000000003d5e4c	mov	x26, x28
00000000003d5e50	cbz	w26, 0x3d5e1c
00000000003d5e54	ldr	w28, [x4]
00000000003d5e58	add	w26, w26, #0x30
00000000003d5e5c	add	w30, w28, #0x1
00000000003d5e60	str	w30, [x4]
00000000003d5e64	strb	w26, [x3, w28, sxtw]
00000000003d5e68	mov	w26, w27
00000000003d5e6c	lsl	x28, x26, x11
00000000003d5e70	add	x30, x28, x10
00000000003d5e74	cmp	x30, x2
00000000003d5e78	mov	x26, x27
00000000003d5e7c	b.hi	0x3d5da8
00000000003d5e80	b	0x3d5f10
00000000003d5e84	udiv	w28, w26, w15
00000000003d5e88	msub	w27, w28, w15, w26
00000000003d5e8c	mov	x26, x28
00000000003d5e90	cbnz	w26, 0x3d5e54
00000000003d5e94	b	0x3d5e1c
00000000003d5e98	mov	w14, #0x0
00000000003d5e9c	mov	x13, x2
00000000003d5ea0	add	x10, x10, x10, lsl #2
00000000003d5ea4	lsl	x10, x10, #1
00000000003d5ea8	lsr	x15, x10, x11
00000000003d5eac	and	w17, w15, #0xff
00000000003d5eb0	ldr	w16, [x4]
00000000003d5eb4	cmp	w17, #0x0
00000000003d5eb8	ccmp	w16, #0x0, #0x0, eq
00000000003d5ebc	b.eq	0x3d5ed4
00000000003d5ec0	sxtw	x16, w16
00000000003d5ec4	add	w15, w15, #0x30
00000000003d5ec8	add	w17, w16, #0x1
00000000003d5ecc	str	w17, [x4]
00000000003d5ed0	strb	w15, [x3, x16]
00000000003d5ed4	add	x15, x13, x13, lsl #2
00000000003d5ed8	lsl	x2, x15, #1
00000000003d5edc	and	x10, x10, x12
00000000003d5ee0	add	w14, w14, #0x1
00000000003d5ee4	subs	x16, x2, x10
00000000003d5ee8	b.ls	0x3d5e9c
00000000003d5eec	ldr	w11, [x5]
00000000003d5ef0	sub	w11, w11, w14
00000000003d5ef4	str	w11, [x5]
00000000003d5ef8	cmp	w14, #0x8
00000000003d5efc	b.gt	0x3d5fa8
00000000003d5f00	adrp	x11, 1424 ; 0x965000
00000000003d5f04	add	x11, x11, #0x6b8
00000000003d5f08	ldr	w15, [x11, w14, sxtw #2]
00000000003d5f0c	b	0x3d5fac
00000000003d5f10	ldr	w9, [x5]
00000000003d5f14	add	w9, w9, w0
00000000003d5f18	str	w9, [x5]
00000000003d5f1c	cmp	x30, x8
00000000003d5f20	b.hs	0x3d6020
00000000003d5f24	adrp	x9, 1424 ; 0x965000
00000000003d5f28	add	x9, x9, #0x6b8
00000000003d5f2c	ldr	w9, [x9, w0, uxtw #2]
00000000003d5f30	lsl	x9, x9, x11
00000000003d5f34	sub	x11, x2, x30
00000000003d5f38	cmp	x11, x9
00000000003d5f3c	b.lo	0x3d6020
00000000003d5f40	ldrsw	x11, [x4]
00000000003d5f44	sub	x11, x11, #0x1
00000000003d5f48	sub	x12, x8, x10
00000000003d5f4c	neg	x15, x28
00000000003d5f50	sub	x16, x2, x10
00000000003d5f54	sub	x16, x16, x9
00000000003d5f58	add	x10, x10, x9
00000000003d5f5c	add	x10, x10, x28
00000000003d5f60	sub	x13, x14, x13
00000000003d5f64	cmp	x10, x8
00000000003d5f68	b.lo	0x3d5f7c
00000000003d5f6c	add	x14, x12, x15
00000000003d5f70	add	x17, x13, x10
00000000003d5f74	cmp	x14, x17
00000000003d5f78	b.ls	0x3d6020
00000000003d5f7c	ldrb	w14, [x3, x11]
00000000003d5f80	sub	w14, w14, #0x1
00000000003d5f84	strb	w14, [x3, x11]
00000000003d5f88	cmp	x10, x8
00000000003d5f8c	b.hs	0x3d6020
00000000003d5f90	add	x14, x16, x15
00000000003d5f94	sub	x15, x15, x9
00000000003d5f98	add	x10, x10, x9
00000000003d5f9c	cmp	x14, x9
00000000003d5fa0	b.hs	0x3d5f64
00000000003d5fa4	b	0x3d6020
00000000003d5fa8	mov	x15, #0x0
00000000003d5fac	cmp	x16, x9
00000000003d5fb0	b.lo	0x3d6020
00000000003d5fb4	mul	x11, x15, x8
00000000003d5fb8	cmp	x10, x11
00000000003d5fbc	b.hs	0x3d6020
00000000003d5fc0	ldrsw	x12, [x4]
00000000003d5fc4	sub	x12, x12, #0x1
00000000003d5fc8	neg	x14, x10
00000000003d5fcc	mov	w16, #0xa
00000000003d5fd0	neg	x17, x9
00000000003d5fd4	madd	x13, x13, x16, x17
00000000003d5fd8	add	x10, x9, x10
00000000003d5fdc	mneg	x8, x15, x8
00000000003d5fe0	cmp	x10, x11
00000000003d5fe4	b.lo	0x3d5ff8
00000000003d5fe8	add	x15, x11, x14
00000000003d5fec	add	x16, x8, x10
00000000003d5ff0	cmp	x15, x16
00000000003d5ff4	b.ls	0x3d6020
00000000003d5ff8	ldrb	w15, [x3, x12]
00000000003d5ffc	sub	w15, w15, #0x1
00000000003d6000	strb	w15, [x3, x12]
00000000003d6004	cmp	x10, x11
00000000003d6008	b.hs	0x3d6020
00000000003d600c	add	x15, x13, x14
00000000003d6010	sub	x14, x14, x9
00000000003d6014	add	x10, x10, x9
00000000003d6018	cmp	x15, x9
00000000003d601c	b.hs	0x3d5fe0
00000000003d6020	ldp	x29, x30, [sp, #0x50]
00000000003d6024	ldp	x20, x19, [sp, #0x40]
00000000003d6028	ldp	x22, x21, [sp, #0x30]
00000000003d602c	ldp	x24, x23, [sp, #0x20]
00000000003d6030	ldp	x26, x25, [sp, #0x10]
00000000003d6034	ldp	x28, x27, [sp], #0x60
00000000003d6038	ret
```

### `rapidjson::internal::u32toa(unsigned int, char*)`

- **符号原名**：`__ZN9rapidjson8internal6u32toaEjPc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：178 行

```asm
00000000003d612c	lsr	w8, w0, #4
00000000003d6130	cmp	w8, #0x270
00000000003d6134	b.hi	0x3d6178
00000000003d6138	ubfx	w8, w0, #2, #14
00000000003d613c	mov	w9, #0x147b
00000000003d6140	mul	w8, w8, w9
00000000003d6144	lsr	w8, w8, #17
00000000003d6148	ubfiz	x9, x8, #1, #32
00000000003d614c	mov	w10, #0x64
00000000003d6150	msub	w8, w8, w10, w0
00000000003d6154	and	x8, x8, #0xffff
00000000003d6158	lsl	x8, x8, #1
00000000003d615c	cmp	w0, #0x3e8
00000000003d6160	b.lo	0x3d6214
00000000003d6164	adrp	x10, 1423 ; 0x965000
00000000003d6168	add	x10, x10, #0x6e0
00000000003d616c	ldrb	w10, [x10, x9]
00000000003d6170	strb	w10, [x1], #0x1
00000000003d6174	b	0x3d621c
00000000003d6178	mov	w8, #0xe100
00000000003d617c	movk	w8, #0x5f5, lsl #16
00000000003d6180	cmp	w0, w8
00000000003d6184	b.hs	0x3d6260
00000000003d6188	mov	w8, #0x1759
00000000003d618c	movk	w8, #0xd1b7, lsl #16
00000000003d6190	umull	x8, w0, w8
00000000003d6194	lsr	x8, x8, #45
00000000003d6198	mov	w9, #0x2710
00000000003d619c	msub	w12, w8, w9, w0
00000000003d61a0	mov	w9, #0xde83
00000000003d61a4	movk	w9, #0x431b, lsl #16
00000000003d61a8	umull	x9, w0, w9
00000000003d61ac	lsr	x9, x9, #49
00000000003d61b0	and	x11, x9, #0x3ffe
00000000003d61b4	ubfx	w9, w8, #2, #14
00000000003d61b8	mov	w13, #0x147b
00000000003d61bc	mul	w9, w9, w13
00000000003d61c0	lsr	w9, w9, #17
00000000003d61c4	mov	w14, #0x64
00000000003d61c8	msub	w8, w9, w14, w8
00000000003d61cc	and	x8, x8, #0xffff
00000000003d61d0	lsl	x10, x8, #1
00000000003d61d4	ubfx	w8, w12, #2, #14
00000000003d61d8	mul	w8, w8, w13
00000000003d61dc	lsr	w8, w8, #17
00000000003d61e0	ubfiz	x9, x8, #1, #32
00000000003d61e4	msub	w8, w8, w14, w12
00000000003d61e8	and	x8, x8, #0xffff
00000000003d61ec	lsl	x8, x8, #1
00000000003d61f0	mov	w12, #0x9680
00000000003d61f4	movk	w12, #0x98, lsl #16
00000000003d61f8	cmp	w0, w12
00000000003d61fc	b.lo	0x3d62a4
00000000003d6200	adrp	x12, 1423 ; 0x965000
00000000003d6204	add	x12, x12, #0x6e0
00000000003d6208	ldrb	w12, [x12, x11]
00000000003d620c	strb	w12, [x1], #0x1
00000000003d6210	b	0x3d62b8
00000000003d6214	cmp	w0, #0x64
00000000003d6218	b.lo	0x3d6330
00000000003d621c	mov	w9, w9
00000000003d6220	orr	x9, x9, #0x1
00000000003d6224	adrp	x10, 1423 ; 0x965000
00000000003d6228	add	x10, x10, #0x6e0
00000000003d622c	ldrb	w9, [x10, x9]
00000000003d6230	strb	w9, [x1], #0x1
00000000003d6234	adrp	x9, 1423 ; 0x965000
00000000003d6238	add	x9, x9, #0x6e0
00000000003d623c	ldrb	w9, [x9, x8]
00000000003d6240	strb	w9, [x1], #0x1
00000000003d6244	orr	w8, w8, #0x1
00000000003d6248	and	x8, x8, #0xffff
00000000003d624c	adrp	x9, 1423 ; 0x965000
00000000003d6250	add	x9, x9, #0x6e0
00000000003d6254	ldrb	w8, [x9, x8]
00000000003d6258	strb	w8, [x1], #0x1
00000000003d625c	b	0x3d63dc
00000000003d6260	udiv	w9, w0, w8
00000000003d6264	msub	w10, w9, w8, w0
00000000003d6268	mov	w11, #0xca00
00000000003d626c	movk	w11, #0x3b9a, lsl #16
00000000003d6270	adrp	x8, 1423 ; 0x965000
00000000003d6274	add	x8, x8, #0x6e0
00000000003d6278	cmp	w0, w11
00000000003d627c	b.lo	0x3d633c
00000000003d6280	ubfiz	x9, x9, #1, #32
00000000003d6284	ldrb	w11, [x8, x9]
00000000003d6288	strb	w11, [x1]
00000000003d628c	and	x9, x9, #0xfffffffe
00000000003d6290	add	x9, x8, x9
00000000003d6294	ldrb	w11, [x9, #0x1]
00000000003d6298	add	x9, x1, #0x2
00000000003d629c	strb	w11, [x1, #0x1]
00000000003d62a0	b	0x3d6348
00000000003d62a4	mov	w12, #0x4240
00000000003d62a8	movk	w12, #0xf, lsl #16
00000000003d62ac	sub	w12, w12, #0x1
00000000003d62b0	cmp	w0, w12
00000000003d62b4	b.ls	0x3d63e4
00000000003d62b8	mov	w11, w11
00000000003d62bc	orr	x11, x11, #0x1
00000000003d62c0	adrp	x12, 1423 ; 0x965000
00000000003d62c4	add	x12, x12, #0x6e0
00000000003d62c8	ldrb	w11, [x12, x11]
00000000003d62cc	strb	w11, [x1], #0x1
00000000003d62d0	adrp	x11, 1423 ; 0x965000
00000000003d62d4	add	x11, x11, #0x6e0
00000000003d62d8	ldrb	w11, [x11, x10]
00000000003d62dc	strb	w11, [x1], #0x1
00000000003d62e0	orr	w10, w10, #0x1
00000000003d62e4	adrp	x11, 1423 ; 0x965000
00000000003d62e8	add	x11, x11, #0x6e0
00000000003d62ec	and	x10, x10, #0xffff
00000000003d62f0	ldrb	w10, [x11, x10]
00000000003d62f4	strb	w10, [x1]
00000000003d62f8	ldrb	w10, [x11, x9]
00000000003d62fc	strb	w10, [x1, #0x1]
00000000003d6300	mov	w9, w9
00000000003d6304	orr	x9, x9, #0x1
00000000003d6308	ldrb	w9, [x11, x9]
00000000003d630c	strb	w9, [x1, #0x2]
00000000003d6310	ldrb	w9, [x11, x8]
00000000003d6314	strb	w9, [x1, #0x3]
00000000003d6318	orr	w8, w8, #0x1
00000000003d631c	and	x8, x8, #0xffff
00000000003d6320	ldrb	w8, [x11, x8]
00000000003d6324	strb	w8, [x1, #0x4]
00000000003d6328	add	x1, x1, #0x5
00000000003d632c	b	0x3d63dc
00000000003d6330	cmp	w0, #0xa
00000000003d6334	b.hs	0x3d6234
00000000003d6338	b	0x3d6244
00000000003d633c	add	w9, w9, #0x30
00000000003d6340	strb	w9, [x1], #0x1
00000000003d6344	mov	x9, x1
00000000003d6348	mov	w11, #0x1759
00000000003d634c	movk	w11, #0xd1b7, lsl #16
00000000003d6350	umull	x11, w10, w11
00000000003d6354	lsr	x11, x11, #45
00000000003d6358	mov	w12, #0x2710
00000000003d635c	msub	w12, w11, w12, w10
00000000003d6360	mov	w13, #0xde83
00000000003d6364	movk	w13, #0x431b, lsl #16
00000000003d6368	umull	x10, w10, w13
00000000003d636c	lsr	x10, x10, #49
00000000003d6370	and	x10, x10, #0x3ffe
00000000003d6374	ubfx	w13, w11, #2, #14
00000000003d6378	mov	w14, #0x147b
00000000003d637c	mul	w13, w13, w14
00000000003d6380	lsr	w13, w13, #17
00000000003d6384	mov	w15, #0x64
00000000003d6388	msub	w11, w13, w15, w11
00000000003d638c	and	x11, x11, #0xffff
00000000003d6390	ubfx	w13, w12, #2, #14
00000000003d6394	mul	w13, w13, w14
00000000003d6398	lsr	w13, w13, #17
00000000003d639c	msub	w12, w13, w15, w12
00000000003d63a0	and	x12, x12, #0xffff
00000000003d63a4	lsl	x12, x12, #1
00000000003d63a8	ldrh	w10, [x8, x10]
00000000003d63ac	strh	w10, [x9]
00000000003d63b0	ldrh	w10, [x8, x11, lsl #1]
00000000003d63b4	strh	w10, [x9, #0x2]
00000000003d63b8	ldrh	w10, [x8, w13, uxtw #1]
00000000003d63bc	strh	w10, [x9, #0x4]
00000000003d63c0	ldrb	w10, [x8, x12]
00000000003d63c4	strb	w10, [x9, #0x6]
00000000003d63c8	and	x10, x12, #0xfffe
00000000003d63cc	add	x8, x8, x10
00000000003d63d0	ldrb	w8, [x8, #0x1]
00000000003d63d4	add	x1, x9, #0x8
00000000003d63d8	strb	w8, [x9, #0x7]
00000000003d63dc	mov	x0, x1
00000000003d63e0	ret
00000000003d63e4	lsr	w11, w0, #5
00000000003d63e8	cmp	w11, #0xc35
00000000003d63ec	b.hs	0x3d62d0
00000000003d63f0	b	0x3d62e0
```

### `rapidjson::internal::Prettify(char*, int, int, int)`

- **符号原名**：`__ZN9rapidjson8internal8PrettifyEPciii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：163 行

```asm
00000000003d59c0	stp	x26, x25, [sp, #-0x50]!
00000000003d59c4	stp	x24, x23, [sp, #0x10]
00000000003d59c8	stp	x22, x21, [sp, #0x20]
00000000003d59cc	stp	x20, x19, [sp, #0x30]
00000000003d59d0	stp	x29, x30, [sp, #0x40]
00000000003d59d4	add	x29, sp, #0x40
00000000003d59d8	mov	x21, x3
00000000003d59dc	mov	x22, x2
00000000003d59e0	mov	x20, x1
00000000003d59e4	mov	x19, x0
00000000003d59e8	add	w24, w2, w1
00000000003d59ec	tbnz	w2, #0x1f, 0x3d5a30
00000000003d59f0	cmp	w24, #0x15
00000000003d59f4	b.gt	0x3d5a30
00000000003d59f8	cbz	w22, 0x3d5a20
00000000003d59fc	add	x0, x19, w20, sxtw
00000000003d5a00	add	w8, w20, #0x1
00000000003d5a04	cmp	w24, w8
00000000003d5a08	csinc	w8, w24, w20, gt
00000000003d5a0c	mvn	w9, w20
00000000003d5a10	add	w8, w8, w9
00000000003d5a14	add	x2, x8, #0x1
00000000003d5a18	mov	w1, #0x30
00000000003d5a1c	bl	0x8896a0 ; symbol stub for: _memset
00000000003d5a20	add	x0, x19, w24, sxtw
00000000003d5a24	mov	w8, #0x302e
00000000003d5a28	strh	w8, [x0], #0x2
00000000003d5a2c	b	0x3d5b50
00000000003d5a30	sub	w23, w24, #0x1
00000000003d5a34	cmp	w23, #0x14
00000000003d5a38	b.hi	0x3d5a74
00000000003d5a3c	add	w25, w24, #0x1
00000000003d5a40	add	x0, x19, x25
00000000003d5a44	add	x23, x19, w24, uxtw
00000000003d5a48	neg	w8, w22
00000000003d5a4c	sxtw	x2, w8
00000000003d5a50	mov	x1, x23
00000000003d5a54	bl	0x889694 ; symbol stub for: _memmove
00000000003d5a58	mov	w8, #0x2e
00000000003d5a5c	strb	w8, [x23]
00000000003d5a60	cmn	w21, w22
00000000003d5a64	b.mi	0x3d5b1c
00000000003d5a68	add	x8, x19, w20, sxtw
00000000003d5a6c	add	x0, x8, #0x1
00000000003d5a70	b	0x3d5b50
00000000003d5a74	add	w8, w24, #0x5
00000000003d5a78	cmp	w8, #0x5
00000000003d5a7c	b.hi	0x3d5af8
00000000003d5a80	mov	w8, #0x2
00000000003d5a84	sub	x23, x8, w24, sxtw
00000000003d5a88	add	x0, x19, w23, uxtw
00000000003d5a8c	sxtw	x2, w20
00000000003d5a90	mov	x1, x19
00000000003d5a94	bl	0x889694 ; symbol stub for: _memmove
00000000003d5a98	mov	w8, #0x2e30
00000000003d5a9c	strh	w8, [x19]
00000000003d5aa0	tbz	w24, #0x1f, 0x3d5ac0
00000000003d5aa4	add	x0, x19, #0x2
00000000003d5aa8	mov	w8, #0x3
00000000003d5aac	cmp	w23, #0x3
00000000003d5ab0	csel	w8, w23, w8, gt
00000000003d5ab4	sub	w2, w8, #0x2
00000000003d5ab8	mov	w1, #0x30
00000000003d5abc	bl	0x8896a0 ; symbol stub for: _memset
00000000003d5ac0	neg	w8, w22
00000000003d5ac4	cmp	w8, w21
00000000003d5ac8	b.le	0x3d5b48
00000000003d5acc	cmp	w21, #0x2
00000000003d5ad0	b.lt	0x3d5b14
00000000003d5ad4	add	w8, w21, #0x2
00000000003d5ad8	sub	w9, w8, #0x1
00000000003d5adc	ldrb	w10, [x19, w9, uxtw]
00000000003d5ae0	cmp	w10, #0x30
00000000003d5ae4	b.ne	0x3d5bcc
00000000003d5ae8	mov	x8, x9
00000000003d5aec	cmp	w9, #0x3
00000000003d5af0	b.gt	0x3d5ad8
00000000003d5af4	b	0x3d5b14
00000000003d5af8	neg	w8, w21
00000000003d5afc	cmp	w24, w8
00000000003d5b00	b.ge	0x3d5b68
00000000003d5b04	mov	w8, #0x2e30
00000000003d5b08	strh	w8, [x19]
00000000003d5b0c	mov	w8, #0x30
00000000003d5b10	strb	w8, [x19, #0x2]
00000000003d5b14	add	x0, x19, #0x3
00000000003d5b18	b	0x3d5b50
00000000003d5b1c	cmp	w21, #0x2
00000000003d5b20	b.lt	0x3d5b40
00000000003d5b24	add	w8, w24, w21
00000000003d5b28	ldrb	w9, [x19, w8, uxtw]
00000000003d5b2c	cmp	w9, #0x30
00000000003d5b30	b.ne	0x3d5bc0
00000000003d5b34	sub	w8, w8, #0x1
00000000003d5b38	cmp	w8, w25
00000000003d5b3c	b.gt	0x3d5b28
00000000003d5b40	add	w8, w24, #0x2
00000000003d5b44	b	0x3d5b4c
00000000003d5b48	add	x8, x23, w20, sxtw
00000000003d5b4c	add	x0, x19, x8
00000000003d5b50	ldp	x29, x30, [sp, #0x40]
00000000003d5b54	ldp	x20, x19, [sp, #0x30]
00000000003d5b58	ldp	x22, x21, [sp, #0x20]
00000000003d5b5c	ldp	x24, x23, [sp, #0x10]
00000000003d5b60	ldp	x26, x25, [sp], #0x50
00000000003d5b64	ret
00000000003d5b68	subs	w8, w20, #0x1
00000000003d5b6c	b.ne	0x3d5b84
00000000003d5b70	mov	w8, #0x65
00000000003d5b74	strb	w8, [x19, #0x1]
00000000003d5b78	tbnz	w23, #0x1f, 0x3d5bd4
00000000003d5b7c	add	x0, x19, #0x2
00000000003d5b80	b	0x3d5be8
00000000003d5b84	add	x21, x19, #0x2
00000000003d5b88	add	x1, x19, #0x1
00000000003d5b8c	sxtw	x2, w8
00000000003d5b90	mov	x0, x21
00000000003d5b94	bl	0x889694 ; symbol stub for: _memmove
00000000003d5b98	mov	w8, #0x2e
00000000003d5b9c	strb	w8, [x19, #0x1]
00000000003d5ba0	add	x8, x19, w20, sxtw
00000000003d5ba4	mov	w9, #0x65
00000000003d5ba8	strb	w9, [x8, #0x1]
00000000003d5bac	add	x0, x21, w20, sxtw
00000000003d5bb0	tbz	w23, #0x1f, 0x3d5be8
00000000003d5bb4	mov	w8, #0x2d
00000000003d5bb8	strb	w8, [x0], #0x1
00000000003d5bbc	b	0x3d5be0
00000000003d5bc0	add	w8, w8, #0x1
00000000003d5bc4	add	x0, x19, w8, sxtw
00000000003d5bc8	b	0x3d5b50
00000000003d5bcc	add	x0, x19, w8, uxtw
00000000003d5bd0	b	0x3d5b50
00000000003d5bd4	add	x0, x19, #0x3
00000000003d5bd8	mov	w8, #0x2d
00000000003d5bdc	strb	w8, [x19, #0x2]
00000000003d5be0	mov	w8, #0x1
00000000003d5be4	sub	w23, w8, w24
00000000003d5be8	cmp	w23, #0x64
00000000003d5bec	b.lo	0x3d5c28
00000000003d5bf0	mov	w8, #0x851f
00000000003d5bf4	movk	w8, #0x51eb, lsl #16
00000000003d5bf8	umull	x8, w23, w8
00000000003d5bfc	lsr	x8, x8, #37
00000000003d5c00	add	w9, w8, #0x30
00000000003d5c04	strb	w9, [x0]
00000000003d5c08	mov	w9, #0x64
00000000003d5c0c	msub	w8, w8, w9, w23
00000000003d5c10	adrp	x9, 1424 ; 0x965000
00000000003d5c14	add	x9, x9, #0x6e0
00000000003d5c18	ldrh	w8, [x9, w8, uxtw #1]
00000000003d5c1c	sturh	w8, [x0, #0x1]
00000000003d5c20	add	x0, x0, #0x3
00000000003d5c24	b	0x3d5b50
00000000003d5c28	cmp	w23, #0xa
00000000003d5c2c	b.lo	0x3d5c40
00000000003d5c30	adrp	x8, 1424 ; 0x965000
00000000003d5c34	add	x8, x8, #0x6e0
00000000003d5c38	ldrh	w8, [x8, w23, uxtw #1]
00000000003d5c3c	b	0x3d5a28
00000000003d5c40	add	w8, w23, #0x30
00000000003d5c44	strb	w8, [x0], #0x1
00000000003d5c48	b	0x3d5b50
```

### `rapidjson::internal::dtoa(double, char*, int)`

- **符号原名**：`__ZN9rapidjson8internal4dtoaEdPci`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：120 行

```asm
00000000003d57e0	sub	sp, sp, #0xa0
00000000003d57e4	stp	x24, x23, [sp, #0x60]
00000000003d57e8	stp	x22, x21, [sp, #0x70]
00000000003d57ec	stp	x20, x19, [sp, #0x80]
00000000003d57f0	stp	x29, x30, [sp, #0x90]
00000000003d57f4	add	x29, sp, #0x90
00000000003d57f8	mov	x19, x0
00000000003d57fc	fmov	x8, d0
00000000003d5800	tst	x8, #0x7fffffffffffffff
00000000003d5804	b.eq	0x3d5988
00000000003d5808	mov	x20, x1
00000000003d580c	fcmp	d0, #0.0
00000000003d5810	b.pl	0x3d5824
00000000003d5814	mov	w8, #0x2d
00000000003d5818	strb	w8, [x19], #0x1
00000000003d581c	fmov	x8, d0
00000000003d5820	eor	x8, x8, #0x8000000000000000
00000000003d5824	lsr	x9, x8, #52
00000000003d5828	ands	w10, w9, #0x7ff
00000000003d582c	sub	w10, w10, #0x433
00000000003d5830	tst	w9, #0x7ff
00000000003d5834	and	x9, x8, #0xfffffffffffff
00000000003d5838	mov	x23, #0x10000000000000
00000000003d583c	mov	x11, #0x10000000000000
00000000003d5840	bfxil	x11, x8, #0, #52
00000000003d5844	csel	x21, x9, x11, eq
00000000003d5848	mov	w8, #-0x432
00000000003d584c	csel	w22, w8, w10, eq
00000000003d5850	lsl	x24, x21, #1
00000000003d5854	mov	w8, #0x1
00000000003d5858	bfi	x8, x21, #1, #53
00000000003d585c	sub	w9, w22, #0x1
00000000003d5860	stur	x8, [x29, #-0x40]
00000000003d5864	stur	w9, [x29, #-0x38]
00000000003d5868	sub	x0, x29, #0x40
00000000003d586c	bl	__ZNK9rapidjson8internal5DiyFp17NormalizeBoundaryEv
00000000003d5870	sub	x8, x24, #0x1
00000000003d5874	mov	w9, #-0x2
00000000003d5878	mov	x10, #0x3fffffffffffff
00000000003d587c	cmp	x21, x23
00000000003d5880	csel	x8, x10, x8, eq
00000000003d5884	cinc	w9, w9, ne
00000000003d5888	add	w9, w9, w22
00000000003d588c	sub	w9, w9, w1
00000000003d5890	lsl	x8, x8, x9
00000000003d5894	str	x0, [sp, #0x40]
00000000003d5898	str	w1, [sp, #0x48]
00000000003d589c	stur	x8, [x29, #-0x40]
00000000003d58a0	stur	w1, [x29, #-0x38]
00000000003d58a4	mov	w8, #-0x3d
00000000003d58a8	sub	w8, w8, w1
00000000003d58ac	scvtf	d0, w8
00000000003d58b0	adrp	x8, 1423 ; 0x964000
00000000003d58b4	ldr	d1, [x8, #0x60]
00000000003d58b8	adrp	x8, 1423 ; 0x964000
00000000003d58bc	ldr	d2, [x8, #0x68]
00000000003d58c0	fmadd	d0, d0, d2, d1
00000000003d58c4	fcvtzs	w8, d0
00000000003d58c8	scvtf	d1, w8
00000000003d58cc	fsub	d0, d0, d1
00000000003d58d0	fcmp	d0, #0.0
00000000003d58d4	cinc	w8, w8, gt
00000000003d58d8	asr	w8, w8, #3
00000000003d58dc	add	w8, w8, #0x1
00000000003d58e0	mov	w9, #0x15c
00000000003d58e4	sub	w9, w9, w8, lsl #3
00000000003d58e8	str	w9, [sp, #0x8]
00000000003d58ec	adrp	x9, 1424 ; 0x965000
00000000003d58f0	add	x9, x9, #0x350
00000000003d58f4	ldr	x9, [x9, w8, uxtw #3]
00000000003d58f8	adrp	x10, 1424 ; 0x965000
00000000003d58fc	add	x10, x10, #0x608
00000000003d5900	ldrsh	x8, [x10, w8, uxtw #1]
00000000003d5904	and	x8, x8, #0xffffffff
00000000003d5908	stp	x9, x8, [sp, #0x30]
00000000003d590c	clz	x8, x21
00000000003d5910	lsl	x9, x21, x8
00000000003d5914	sub	w8, w22, w8
00000000003d5918	stp	x9, x8, [sp, #0x10]
00000000003d591c	add	x0, sp, #0x10
00000000003d5920	add	x1, sp, #0x30
00000000003d5924	bl	__ZNK9rapidjson8internal5DiyFpmlERKS1_
00000000003d5928	stp	x0, x1, [sp, #0x20]
00000000003d592c	add	x0, sp, #0x40
00000000003d5930	add	x1, sp, #0x30
00000000003d5934	bl	__ZNK9rapidjson8internal5DiyFpmlERKS1_
00000000003d5938	mov	x21, x0
00000000003d593c	str	x1, [sp, #0x18]
00000000003d5940	sub	x0, x29, #0x40
00000000003d5944	add	x1, sp, #0x30
00000000003d5948	bl	__ZNK9rapidjson8internal5DiyFpmlERKS1_
00000000003d594c	mvn	x8, x0
00000000003d5950	sub	x9, x21, #0x1
00000000003d5954	str	x9, [sp, #0x10]
00000000003d5958	add	x2, x9, x8
00000000003d595c	add	x0, sp, #0x20
00000000003d5960	add	x1, sp, #0x10
00000000003d5964	add	x4, sp, #0xc
00000000003d5968	add	x5, sp, #0x8
00000000003d596c	mov	x3, x19
00000000003d5970	bl	__ZN9rapidjson8internal8DigitGenERKNS0_5DiyFpES3_yPcPiS5_
00000000003d5974	ldp	w2, w1, [sp, #0x8]
00000000003d5978	mov	x0, x19
00000000003d597c	mov	x3, x20
00000000003d5980	bl	__ZN9rapidjson8internal8PrettifyEPciii
00000000003d5984	b	0x3d59a8
00000000003d5988	tbz	x8, #0x3f, 0x3d5994
00000000003d598c	mov	w8, #0x2d
00000000003d5990	strb	w8, [x19], #0x1
00000000003d5994	mov	w8, #0x2e30
00000000003d5998	strh	w8, [x19]
00000000003d599c	mov	w8, #0x30
00000000003d59a0	strb	w8, [x19, #0x2]
00000000003d59a4	add	x0, x19, #0x3
00000000003d59a8	ldp	x29, x30, [sp, #0x90]
00000000003d59ac	ldp	x20, x19, [sp, #0x80]
00000000003d59b0	ldp	x22, x21, [sp, #0x70]
00000000003d59b4	ldp	x24, x23, [sp, #0x60]
00000000003d59b8	add	sp, sp, #0xa0
00000000003d59bc	ret
```

### `rapidjson::Writer<rapidjson::BasicOStreamWrapper<std::__1::basic_ostream<char, std::__1::char_traits<char>>>, rapidjson::UTF8<char>, rapidjson::UTF8<char>, rapidjson::CrtAllocator, 0u>::WriteString(char const*, unsigned int)`

- **符号原名**：`__ZN9rapidjson6WriterINS_19BasicOStreamWrapperINSt3__113basic_ostreamIcNS2_11char_traitsIcEEEEEENS_4UTF8IcEES9_NS_12CrtAllocatorELj0EE11WriteStringEPKcj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：68 行

```asm
00000000003d561c	stp	x26, x25, [sp, #-0x50]!
00000000003d5620	stp	x24, x23, [sp, #0x10]
00000000003d5624	stp	x22, x21, [sp, #0x20]
00000000003d5628	stp	x20, x19, [sp, #0x30]
00000000003d562c	stp	x29, x30, [sp, #0x40]
00000000003d5630	add	x29, sp, #0x40
00000000003d5634	mov	x21, x2
00000000003d5638	mov	x20, x1
00000000003d563c	mov	x19, x0
00000000003d5640	ldr	x8, [x0]
00000000003d5644	ldr	x0, [x8]
00000000003d5648	mov	w1, #0x22
00000000003d564c	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003d5650	cbz	w21, 0x3d5700
00000000003d5654	mov	x22, #0x0
00000000003d5658	adrp	x23, 1424 ; 0x965000
00000000003d565c	add	x23, x23, #0x249
00000000003d5660	adrp	x24, 1424 ; 0x965000
00000000003d5664	add	x24, x24, #0x239
00000000003d5668	mov	w21, w21
00000000003d566c	ldrb	w25, [x20, x22]
00000000003d5670	ldrb	w26, [x23, w25, uxtw]
00000000003d5674	ldr	x8, [x19]
00000000003d5678	ldr	x0, [x8]
00000000003d567c	cbnz	w26, 0x3d5698
00000000003d5680	sxtb	w1, w25
00000000003d5684	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003d5688	add	x22, x22, #0x1
00000000003d568c	cmp	x22, x21
00000000003d5690	b.lo	0x3d566c
00000000003d5694	b	0x3d5700
00000000003d5698	mov	w1, #0x5c
00000000003d569c	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003d56a0	ldr	x8, [x19]
00000000003d56a4	ldr	x0, [x8]
00000000003d56a8	sxtb	w1, w26
00000000003d56ac	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003d56b0	cmp	w26, #0x75
00000000003d56b4	b.ne	0x3d5688
00000000003d56b8	ldr	x8, [x19]
00000000003d56bc	ldr	x0, [x8]
00000000003d56c0	mov	w1, #0x30
00000000003d56c4	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003d56c8	ldr	x8, [x19]
00000000003d56cc	ldr	x0, [x8]
00000000003d56d0	mov	w1, #0x30
00000000003d56d4	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003d56d8	ldr	x8, [x19]
00000000003d56dc	lsr	x9, x25, #4
00000000003d56e0	ldrsb	w1, [x24, x9]
00000000003d56e4	ldr	x0, [x8]
00000000003d56e8	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003d56ec	ldr	x8, [x19]
00000000003d56f0	and	x9, x25, #0xf
00000000003d56f4	ldrsb	w1, [x24, x9]
00000000003d56f8	ldr	x0, [x8]
00000000003d56fc	b	0x3d5684
00000000003d5700	ldr	x8, [x19]
00000000003d5704	ldr	x0, [x8]
00000000003d5708	mov	w1, #0x22
00000000003d570c	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003d5710	mov	w0, #0x1
00000000003d5714	ldp	x29, x30, [sp, #0x40]
00000000003d5718	ldp	x20, x19, [sp, #0x30]
00000000003d571c	ldp	x22, x21, [sp, #0x20]
00000000003d5720	ldp	x24, x23, [sp, #0x10]
00000000003d5724	ldp	x26, x25, [sp], #0x50
00000000003d5728	ret
```

### `rapidjson::PrettyWriter<rapidjson::BasicOStreamWrapper<std::__1::basic_ostream<char, std::__1::char_traits<char>>>, rapidjson::UTF8<char>, rapidjson::UTF8<char>, rapidjson::CrtAllocator, 0u>::PrettyPrefix(rapidjson::Type)`

- **符号原名**：`__ZN9rapidjson12PrettyWriterINS_19BasicOStreamWrapperINSt3__113basic_ostreamIcNS2_11char_traitsIcEEEEEENS_4UTF8IcEES9_NS_12CrtAllocatorELj0EE12PrettyPrefixENS_4TypeE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：58 行

```asm
00000000003d537c	stp	x22, x21, [sp, #-0x30]!
00000000003d5380	stp	x20, x19, [sp, #0x10]
00000000003d5384	stp	x29, x30, [sp, #0x20]
00000000003d5388	add	x29, sp, #0x20
00000000003d538c	mov	x19, x0
00000000003d5390	ldp	x8, x21, [x0, #0x18]
00000000003d5394	cmp	x21, x8
00000000003d5398	b.eq	0x3d53f0
00000000003d539c	ldurb	w9, [x21, #-0x8]
00000000003d53a0	ldur	x8, [x21, #-0x10]
00000000003d53a4	cbz	w9, 0x3d53fc
00000000003d53a8	cbz	x8, 0x3d53d4
00000000003d53ac	ldr	x8, [x19]
00000000003d53b0	ldr	x0, [x8]
00000000003d53b4	mov	w1, #0x2c
00000000003d53b8	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003d53bc	ldrb	w8, [x19, #0x44]
00000000003d53c0	tbz	w8, #0x0, 0x3d53d4
00000000003d53c4	ldr	x8, [x19]
00000000003d53c8	ldr	x0, [x8]
00000000003d53cc	mov	w1, #0x20
00000000003d53d0	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003d53d4	ldrb	w8, [x19, #0x44]
00000000003d53d8	tbnz	w8, #0x0, 0x3d5448
00000000003d53dc	ldr	x8, [x19]
00000000003d53e0	ldr	x0, [x8]
00000000003d53e4	mov	w1, #0xa
00000000003d53e8	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003d53ec	b	0x3d5440
00000000003d53f0	mov	w8, #0x1
00000000003d53f4	strb	w8, [x19, #0x3c]
00000000003d53f8	b	0x3d5454
00000000003d53fc	mov	w20, #0xa
00000000003d5400	cbz	x8, 0x3d5428
00000000003d5404	ldr	x9, [x19]
00000000003d5408	ldr	x0, [x9]
00000000003d540c	tst	x8, #0x1
00000000003d5410	mov	w8, #0x20
00000000003d5414	csel	w20, w20, w8, eq
00000000003d5418	mov	w8, #0x3a
00000000003d541c	mov	w9, #0x2c
00000000003d5420	csel	w1, w9, w8, eq
00000000003d5424	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003d5428	ldr	x8, [x19]
00000000003d542c	ldr	x0, [x8]
00000000003d5430	mov	x1, x20
00000000003d5434	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003d5438	ldurb	w8, [x21, #-0x10]
00000000003d543c	tbnz	w8, #0x0, 0x3d5448
00000000003d5440	mov	x0, x19
00000000003d5444	bl	__ZN9rapidjson12PrettyWriterINS_19BasicOStreamWrapperINSt3__113basic_ostreamIcNS2_11char_traitsIcEEEEEENS_4UTF8IcEES9_NS_12CrtAllocatorELj0EE11WriteIndentEv
00000000003d5448	ldur	x8, [x21, #-0x10]
00000000003d544c	add	x8, x8, #0x1
00000000003d5450	stur	x8, [x21, #-0x10]
00000000003d5454	ldp	x29, x30, [sp, #0x20]
00000000003d5458	ldp	x20, x19, [sp, #0x10]
00000000003d545c	ldp	x22, x21, [sp], #0x30
00000000003d5460	ret
```

### `rapidjson::GenericValue<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>>::AddMember(rapidjson::GenericValue<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>>&, rapidjson::GenericValue<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>>&, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>&)`

- **符号原名**：`__ZN9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEE9AddMemberERS6_S7_RS5_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：54 行

```asm
0000000000018f70	stp	x22, x21, [sp, #-0x30]!
0000000000018f74	stp	x20, x19, [sp, #0x10]
0000000000018f78	stp	x29, x30, [sp, #0x20]
0000000000018f7c	add	x29, sp, #0x20
0000000000018f80	mov	x20, x2
0000000000018f84	mov	x21, x1
0000000000018f88	mov	x19, x0
0000000000018f8c	ldp	w9, w8, [x0]
0000000000018f90	cmp	w9, w8
0000000000018f94	b.hs	0x18fa0
0000000000018f98	ldr	x0, [x19, #0x8]
0000000000018f9c	b	0x18fec
0000000000018fa0	cbz	w8, 0x18fd4
0000000000018fa4	add	w9, w8, #0x1
0000000000018fa8	add	w9, w8, w9, lsr #1
0000000000018fac	str	w9, [x19, #0x4]
0000000000018fb0	ldr	x1, [x19, #0x8]
0000000000018fb4	add	x8, x8, x8, lsl #1
0000000000018fb8	lsl	x2, x8, #4
0000000000018fbc	mov	w8, #0x30
0000000000018fc0	umull	x8, w9, w8
0000000000018fc4	mov	x0, x3
0000000000018fc8	mov	x3, x8
0000000000018fcc	bl	__ZN9rapidjson19MemoryPoolAllocatorINS_12CrtAllocatorEE7ReallocEPvmm
0000000000018fd0	b	0x18fe8
0000000000018fd4	mov	w8, #0x10
0000000000018fd8	str	w8, [x19, #0x4]
0000000000018fdc	mov	x0, x3
0000000000018fe0	mov	w1, #0x300
0000000000018fe4	bl	__ZN9rapidjson19MemoryPoolAllocatorINS_12CrtAllocatorEE6MallocEm
0000000000018fe8	str	x0, [x19, #0x8]
0000000000018fec	ldr	w8, [x19]
0000000000018ff0	mov	w9, #0x30
0000000000018ff4	madd	x8, x8, x9, x0
0000000000018ff8	ldr	q0, [x21]
0000000000018ffc	ldr	x10, [x21, #0x10]
0000000000019000	str	x10, [x8, #0x10]
0000000000019004	str	q0, [x8]
0000000000019008	strh	wzr, [x21, #0x16]
000000000001900c	ldr	w8, [x19]
0000000000019010	madd	x8, x8, x9, x0
0000000000019014	ldr	q0, [x20]
0000000000019018	ldr	x9, [x20, #0x10]
000000000001901c	str	x9, [x8, #0x28]
0000000000019020	stur	q0, [x8, #0x18]
0000000000019024	strh	wzr, [x20, #0x16]
0000000000019028	ldr	w8, [x19]
000000000001902c	add	w8, w8, #0x1
0000000000019030	str	w8, [x19]
0000000000019034	mov	x0, x19
0000000000019038	ldp	x29, x30, [sp, #0x20]
000000000001903c	ldp	x20, x19, [sp, #0x10]
0000000000019040	ldp	x22, x21, [sp], #0x30
0000000000019044	ret
```

### `rapidjson::ParseResult rapidjson::GenericReader<rapidjson::UTF8<char>, rapidjson::UTF8<char>, rapidjson::CrtAllocator>::Parse<0u, rapidjson::BasicIStreamWrapper<std::__1::basic_istream<char, std::__1::char_traits<char>>>, rapidjson::GenericDocument<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>, rapidjson::CrtAllocator>>(rapidjson::BasicIStreamWrapper<std::__1::basic_istream<char, std::__1::char_traits<char>>>&, rapidjson::GenericDocument<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>, rapidjson::CrtAllocator>&)`

- **符号原名**：`__ZN9rapidjson13GenericReaderINS_4UTF8IcEES2_NS_12CrtAllocatorEE5ParseILj0ENS_19BasicIStreamWrapperINSt3__113basic_istreamIcNS7_11char_traitsIcEEEEEENS_15GenericDocumentIS2_NS_19MemoryPoolAllocatorIS3_EES3_EEEENS_11ParseResultERT0_RT1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：52 行

```asm
00000000003d2cac	stp	x22, x21, [sp, #-0x30]!
00000000003d2cb0	stp	x20, x19, [sp, #0x10]
00000000003d2cb4	stp	x29, x30, [sp, #0x20]
00000000003d2cb8	add	x29, sp, #0x20
00000000003d2cbc	mov	x21, x2
00000000003d2cc0	mov	x20, x1
00000000003d2cc4	mov	x19, x0
00000000003d2cc8	str	wzr, [x0, #0x30]
00000000003d2ccc	str	xzr, [x0, #0x38]
00000000003d2cd0	mov	x0, x1
00000000003d2cd4	bl	__ZN9rapidjson14SkipWhitespaceINS_19BasicIStreamWrapperINSt3__113basic_istreamIcNS2_11char_traitsIcEEEEEEEEvRT_
00000000003d2cd8	ldr	w8, [x19, #0x30]
00000000003d2cdc	cbnz	w8, 0x3d2d38
00000000003d2ce0	ldr	x0, [x20]
00000000003d2ce4	bl	0x888e0c ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE4peekEv
00000000003d2ce8	and	w8, w0, #0xff
00000000003d2cec	cmn	w0, #0x1
00000000003d2cf0	ccmp	w8, #0x0, #0x4, ne
00000000003d2cf4	b.eq	0x3d2d54
00000000003d2cf8	mov	x0, x19
00000000003d2cfc	mov	x1, x20
00000000003d2d00	mov	x2, x21
00000000003d2d04	bl	__ZN9rapidjson13GenericReaderINS_4UTF8IcEES2_NS_12CrtAllocatorEE10ParseValueILj0ENS_19BasicIStreamWrapperINSt3__113basic_istreamIcNS7_11char_traitsIcEEEEEENS_15GenericDocumentIS2_NS_19MemoryPoolAllocatorIS3_EES3_EEEEvRT0_RT1_
00000000003d2d08	ldr	w8, [x19, #0x30]
00000000003d2d0c	cbnz	w8, 0x3d2d38
00000000003d2d10	mov	x0, x20
00000000003d2d14	bl	__ZN9rapidjson14SkipWhitespaceINS_19BasicIStreamWrapperINSt3__113basic_istreamIcNS2_11char_traitsIcEEEEEEEEvRT_
00000000003d2d18	ldr	w8, [x19, #0x30]
00000000003d2d1c	cbnz	w8, 0x3d2d38
00000000003d2d20	ldr	x0, [x20]
00000000003d2d24	bl	0x888e0c ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE4peekEv
00000000003d2d28	cmn	w0, #0x1
00000000003d2d2c	b.eq	0x3d2d38
00000000003d2d30	and	w8, w0, #0xff
00000000003d2d34	cbnz	w8, 0x3d2d5c
00000000003d2d38	ldp	x0, x1, [x19, #0x30]
00000000003d2d3c	ldr	x8, [x19, #0x10]
00000000003d2d40	str	x8, [x19, #0x18]
00000000003d2d44	ldp	x29, x30, [sp, #0x20]
00000000003d2d48	ldp	x20, x19, [sp, #0x10]
00000000003d2d4c	ldp	x22, x21, [sp], #0x30
00000000003d2d50	ret
00000000003d2d54	mov	w8, #0x1
00000000003d2d58	b	0x3d2d60
00000000003d2d5c	mov	w8, #0x2
00000000003d2d60	ldr	x9, [x20, #0x8]
00000000003d2d64	str	w8, [x19, #0x30]
00000000003d2d68	str	x9, [x19, #0x38]
00000000003d2d6c	b	0x3d2d38
00000000003d2d70	ldr	x8, [x19, #0x10]
00000000003d2d74	str	x8, [x19, #0x18]
00000000003d2d78	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `rapidjson::GenericDocument<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>, rapidjson::CrtAllocator>::String(char const*, unsigned int, bool)`

- **符号原名**：`__ZN9rapidjson15GenericDocumentINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEES4_E6StringEPKcjb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：48 行

```asm
00000000003d47b0	sub	sp, sp, #0x40
00000000003d47b4	stp	x22, x21, [sp, #0x10]
00000000003d47b8	stp	x20, x19, [sp, #0x20]
00000000003d47bc	stp	x29, x30, [sp, #0x30]
00000000003d47c0	add	x29, sp, #0x30
00000000003d47c4	mov	x19, x2
00000000003d47c8	mov	x20, x1
00000000003d47cc	mov	x21, x0
00000000003d47d0	ldr	x0, [x0, #0x40]
00000000003d47d4	ldr	x8, [x21, #0x48]
00000000003d47d8	add	x9, x0, #0x18
00000000003d47dc	cmp	x9, x8
00000000003d47e0	cbz	w3, 0x3d4810
00000000003d47e4	b.hi	0x3d4848
00000000003d47e8	add	x8, x0, #0x18
00000000003d47ec	str	x8, [x21, #0x40]
00000000003d47f0	ldr	x2, [x21, #0x18]
00000000003d47f4	stp	xzr, xzr, [x0]
00000000003d47f8	str	xzr, [x0, #0x10]
00000000003d47fc	str	x20, [sp]
00000000003d4800	str	w19, [sp, #0x8]
00000000003d4804	mov	x1, sp
00000000003d4808	bl	__ZN9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEE12SetStringRawENS_16GenericStringRefIcEERS5_
00000000003d480c	b	0x3d4830
00000000003d4810	b.hi	0x3d485c
00000000003d4814	add	x8, x0, #0x18
00000000003d4818	str	x8, [x21, #0x40]
00000000003d481c	stp	x20, xzr, [x0, #0x8]
00000000003d4820	mov	w8, #0x405
00000000003d4824	strh	w8, [x0, #0x16]
00000000003d4828	str	xzr, [x0]
00000000003d482c	str	w19, [x0]
00000000003d4830	mov	w0, #0x1
00000000003d4834	ldp	x29, x30, [sp, #0x30]
00000000003d4838	ldp	x20, x19, [sp, #0x20]
00000000003d483c	ldp	x22, x21, [sp, #0x10]
00000000003d4840	add	sp, sp, #0x40
00000000003d4844	ret
00000000003d4848	add	x0, x21, #0x28
00000000003d484c	mov	w1, #0x1
00000000003d4850	bl	__ZN9rapidjson8internal5StackINS_12CrtAllocatorEE6ExpandINS_12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorIS2_EEEEEEvm
00000000003d4854	ldr	x0, [x21, #0x40]
00000000003d4858	b	0x3d47e8
00000000003d485c	add	x0, x21, #0x28
00000000003d4860	mov	w1, #0x1
00000000003d4864	bl	__ZN9rapidjson8internal5StackINS_12CrtAllocatorEE6ExpandINS_12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorIS2_EEEEEEvm
00000000003d4868	ldr	x0, [x21, #0x40]
00000000003d486c	b	0x3d4814
```

### `rapidjson::GenericDocument<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>, rapidjson::CrtAllocator>& rapidjson::GenericDocument<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>, rapidjson::CrtAllocator>::ParseStream<0u, rapidjson::UTF8<char>, rapidjson::BasicIStreamWrapper<std::__1::basic_istream<char, std::__1::char_traits<char>>>>(rapidjson::BasicIStreamWrapper<std::__1::basic_istream<char, std::__1::char_traits<char>>>&)`

- **符号原名**：`__ZN9rapidjson15GenericDocumentINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEES4_E11ParseStreamILj0ES2_NS_19BasicIStreamWrapperINSt3__113basic_istreamIcNS9_11char_traitsIcEEEEEEEERS6_RT1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：46 行

```asm
00000000003d2bf4	sub	sp, sp, #0x70
00000000003d2bf8	stp	x20, x19, [sp, #0x50]
00000000003d2bfc	stp	x29, x30, [sp, #0x60]
00000000003d2c00	add	x29, sp, #0x60
00000000003d2c04	mov	x19, x0
00000000003d2c08	ldr	x8, [x0, #0x28]
00000000003d2c0c	stp	x0, x8, [sp]
00000000003d2c10	movi.2d	v0, #0000000000000000
00000000003d2c14	stp	q0, q0, [sp, #0x10]
00000000003d2c18	mov	w8, #0x100
00000000003d2c1c	str	x8, [sp, #0x30]
00000000003d2c20	str	wzr, [sp, #0x38]
00000000003d2c24	str	xzr, [sp, #0x40]
00000000003d2c28	add	x0, sp, #0x8
00000000003d2c2c	mov	x2, x19
00000000003d2c30	bl	__ZN9rapidjson13GenericReaderINS_4UTF8IcEES2_NS_12CrtAllocatorEE5ParseILj0ENS_19BasicIStreamWrapperINSt3__113basic_istreamIcNS7_11char_traitsIcEEEEEENS_15GenericDocumentIS2_NS_19MemoryPoolAllocatorIS3_EES3_EEEENS_11ParseResultERT0_RT1_
00000000003d2c34	stp	x0, x1, [x19, #0x58]
00000000003d2c38	cbnz	w0, 0x3d2c5c
00000000003d2c3c	ldr	x8, [x19, #0x40]
00000000003d2c40	sub	x9, x8, #0x18
00000000003d2c44	str	x9, [x19, #0x40]
00000000003d2c48	ldur	q0, [x8, #-0x18]
00000000003d2c4c	ldur	x9, [x8, #-0x8]
00000000003d2c50	str	x9, [x19, #0x10]
00000000003d2c54	str	q0, [x19]
00000000003d2c58	sturh	wzr, [x8, #-0x2]
00000000003d2c5c	mov	x0, sp
00000000003d2c60	bl	__ZN9rapidjson15GenericDocumentINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEES4_E16ClearStackOnExitD2Ev
00000000003d2c64	ldr	x0, [sp, #0x18]
00000000003d2c68	bl	0x889574 ; symbol stub for: _free
00000000003d2c6c	ldr	x0, [sp, #0x10]
00000000003d2c70	cbz	x0, 0x3d2c78
00000000003d2c74	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003d2c78	mov	x0, x19
00000000003d2c7c	ldp	x29, x30, [sp, #0x60]
00000000003d2c80	ldp	x20, x19, [sp, #0x50]
00000000003d2c84	add	sp, sp, #0x70
00000000003d2c88	ret
00000000003d2c8c	mov	x19, x0
00000000003d2c90	mov	x0, sp
00000000003d2c94	bl	__ZN9rapidjson15GenericDocumentINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEES4_E16ClearStackOnExitD2Ev
00000000003d2c98	add	x0, sp, #0x8
00000000003d2c9c	bl	__ZN9rapidjson8internal5StackINS_12CrtAllocatorEE7DestroyEv
00000000003d2ca0	mov	x0, x19
00000000003d2ca4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
00000000003d2ca8	bl	___clang_call_terminate
```

### `rapidjson::GenericValue<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>>::FindMember(char const*) const`

- **符号原名**：`__ZNK9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEE10FindMemberEPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：45 行

```asm
0000000000019264	sub	sp, sp, #0x50
0000000000019268	stp	x22, x21, [sp, #0x20]
000000000001926c	stp	x20, x19, [sp, #0x30]
0000000000019270	stp	x29, x30, [sp, #0x40]
0000000000019274	add	x29, sp, #0x40
0000000000019278	mov	x20, x1
000000000001927c	mov	x19, x0
0000000000019280	adrp	x8, 2443 ; 0x9a4000
0000000000019284	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000019288	ldr	x8, [x8]
000000000001928c	str	x8, [sp, #0x18]
0000000000019290	mov	x0, x1
0000000000019294	bl	0x889ba4 ; symbol stub for: _strlen
0000000000019298	stp	x20, xzr, [sp, #0x8]
000000000001929c	mov	w8, #0x405
00000000000192a0	strh	w8, [sp, #0x16]
00000000000192a4	str	xzr, [sp]
00000000000192a8	str	w0, [sp]
00000000000192ac	ldr	x20, [x19, #0x8]
00000000000192b0	ldr	w8, [x19]
00000000000192b4	cbz	w8, 0x192e4
00000000000192b8	mov	w21, #0x30
00000000000192bc	mov	x0, sp
00000000000192c0	mov	x1, x20
00000000000192c4	bl	__ZNK9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEE11StringEqualIS5_EEbRKNS0_IS2_T_EE
00000000000192c8	cbnz	w0, 0x192e4
00000000000192cc	add	x20, x20, #0x30
00000000000192d0	ldr	x8, [x19, #0x8]
00000000000192d4	ldr	w9, [x19]
00000000000192d8	madd	x8, x9, x21, x8
00000000000192dc	cmp	x20, x8
00000000000192e0	b.ne	0x192bc
00000000000192e4	ldr	x8, [sp, #0x18]
00000000000192e8	adrp	x9, 2443 ; 0x9a4000
00000000000192ec	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000000192f0	ldr	x9, [x9]
00000000000192f4	cmp	x9, x8
00000000000192f8	b.ne	0x19314
00000000000192fc	mov	x0, x20
0000000000019300	ldp	x29, x30, [sp, #0x40]
0000000000019304	ldp	x20, x19, [sp, #0x30]
0000000000019308	ldp	x22, x21, [sp, #0x20]
000000000001930c	add	sp, sp, #0x50
0000000000019310	ret
0000000000019314	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
```

### `rapidjson::Writer<rapidjson::BasicOStreamWrapper<std::__1::basic_ostream<char, std::__1::char_traits<char>>>, rapidjson::UTF8<char>, rapidjson::UTF8<char>, rapidjson::CrtAllocator, 0u>::WriteDouble(double)`

- **符号原名**：`__ZN9rapidjson6WriterINS_19BasicOStreamWrapperINSt3__113basic_ostreamIcNS2_11char_traitsIcEEEEEENS_4UTF8IcEES9_NS_12CrtAllocatorELj0EE11WriteDoubleEd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：45 行

```asm
00000000003d572c	sub	sp, sp, #0x70
00000000003d5730	stp	x24, x23, [sp, #0x30]
00000000003d5734	stp	x22, x21, [sp, #0x40]
00000000003d5738	stp	x20, x19, [sp, #0x50]
00000000003d573c	stp	x29, x30, [sp, #0x60]
00000000003d5740	add	x29, sp, #0x60
00000000003d5744	adrp	x8, 1487 ; 0x9a4000
00000000003d5748	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003d574c	ldr	x8, [x8]
00000000003d5750	str	x8, [sp, #0x28]
00000000003d5754	fmov	x8, d0
00000000003d5758	and	x21, x8, #0x7ff0000000000000
00000000003d575c	mov	x22, #0x7ff0000000000000
00000000003d5760	cmp	x21, x22
00000000003d5764	b.eq	0x3d57a4
00000000003d5768	mov	x19, x0
00000000003d576c	ldr	w1, [x0, #0x38]
00000000003d5770	add	x23, sp, #0xf
00000000003d5774	add	x0, sp, #0xf
00000000003d5778	bl	__ZN9rapidjson8internal4dtoaEdPci
00000000003d577c	cmp	x23, x0
00000000003d5780	b.eq	0x3d57a4
00000000003d5784	mov	x20, x0
00000000003d5788	add	x23, sp, #0xf
00000000003d578c	ldr	x8, [x19]
00000000003d5790	ldrsb	w1, [x23], #0x1
00000000003d5794	ldr	x0, [x8]
00000000003d5798	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003d579c	cmp	x23, x20
00000000003d57a0	b.ne	0x3d578c
00000000003d57a4	cmp	x21, x22
00000000003d57a8	cset	w0, ne
00000000003d57ac	ldr	x8, [sp, #0x28]
00000000003d57b0	adrp	x9, 1487 ; 0x9a4000
00000000003d57b4	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003d57b8	ldr	x9, [x9]
00000000003d57bc	cmp	x9, x8
00000000003d57c0	b.ne	0x3d57dc
00000000003d57c4	ldp	x29, x30, [sp, #0x60]
00000000003d57c8	ldp	x20, x19, [sp, #0x50]
00000000003d57cc	ldp	x22, x21, [sp, #0x40]
00000000003d57d0	ldp	x24, x23, [sp, #0x30]
00000000003d57d4	add	sp, sp, #0x70
00000000003d57d8	ret
00000000003d57dc	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
```

### `rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>::Realloc(void*, unsigned long, unsigned long)`

- **符号原名**：`__ZN9rapidjson19MemoryPoolAllocatorINS_12CrtAllocatorEE7ReallocEPvmm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
00000000000190c0	cbz	x1, 0x19148
00000000000190c4	stp	x22, x21, [sp, #-0x30]!
00000000000190c8	stp	x20, x19, [sp, #0x10]
00000000000190cc	stp	x29, x30, [sp, #0x20]
00000000000190d0	add	x29, sp, #0x20
00000000000190d4	cbz	x3, 0x19150
00000000000190d8	mov	x19, x1
00000000000190dc	add	x8, x2, #0x7
00000000000190e0	and	x20, x8, #0xfffffffffffffff8
00000000000190e4	add	x8, x3, #0x7
00000000000190e8	and	x1, x8, #0xfffffffffffffff8
00000000000190ec	subs	x9, x1, x20
00000000000190f0	b.ls	0x19154
00000000000190f4	ldr	x8, [x0]
00000000000190f8	ldr	x10, [x8, #0x8]
00000000000190fc	add	x11, x8, x10
0000000000019100	sub	x11, x11, x20
0000000000019104	add	x11, x11, #0x18
0000000000019108	cmp	x11, x19
000000000001910c	b.ne	0x19120
0000000000019110	ldr	x11, [x8]
0000000000019114	add	x9, x10, x9
0000000000019118	cmp	x9, x11
000000000001911c	b.ls	0x19168
0000000000019120	bl	__ZN9rapidjson19MemoryPoolAllocatorINS_12CrtAllocatorEE6MallocEm
0000000000019124	cbz	x0, 0x19150
0000000000019128	mov	x21, x0
000000000001912c	cbz	x20, 0x19140
0000000000019130	mov	x0, x21
0000000000019134	mov	x1, x19
0000000000019138	mov	x2, x20
000000000001913c	bl	0x889688 ; symbol stub for: _memcpy
0000000000019140	mov	x19, x21
0000000000019144	b	0x19154
0000000000019148	mov	x1, x3
000000000001914c	b	__ZN9rapidjson19MemoryPoolAllocatorINS_12CrtAllocatorEE6MallocEm
0000000000019150	mov	x19, #0x0
0000000000019154	mov	x0, x19
0000000000019158	ldp	x29, x30, [sp, #0x20]
000000000001915c	ldp	x20, x19, [sp, #0x10]
0000000000019160	ldp	x22, x21, [sp], #0x30
0000000000019164	ret
0000000000019168	str	x9, [x8, #0x8]
000000000001916c	b	0x19154
```

### `rapidjson::Writer<rapidjson::BasicOStreamWrapper<std::__1::basic_ostream<char, std::__1::char_traits<char>>>, rapidjson::UTF8<char>, rapidjson::UTF8<char>, rapidjson::CrtAllocator, 0u>::WriteInt(int)`

- **符号原名**：`__ZN9rapidjson6WriterINS_19BasicOStreamWrapperINSt3__113basic_ostreamIcNS2_11char_traitsIcEEEEEENS_4UTF8IcEES9_NS_12CrtAllocatorELj0EE8WriteIntEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
00000000003d607c	sub	sp, sp, #0x50
00000000003d6080	stp	x22, x21, [sp, #0x20]
00000000003d6084	stp	x20, x19, [sp, #0x30]
00000000003d6088	stp	x29, x30, [sp, #0x40]
00000000003d608c	add	x29, sp, #0x40
00000000003d6090	mov	x8, x1
00000000003d6094	mov	x19, x0
00000000003d6098	adrp	x9, 1486 ; 0x9a4000
00000000003d609c	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003d60a0	ldr	x9, [x9]
00000000003d60a4	str	x9, [sp, #0x18]
00000000003d60a8	add	x21, sp, #0xd
00000000003d60ac	tbnz	w1, #0x1f, 0x3d60b8
00000000003d60b0	add	x1, sp, #0xd
00000000003d60b4	b	0x3d60c8
00000000003d60b8	add	x1, x21, #0x1
00000000003d60bc	mov	w9, #0x2d
00000000003d60c0	strb	w9, [sp, #0xd]
00000000003d60c4	neg	w8, w8
00000000003d60c8	mov	x0, x8
00000000003d60cc	bl	__ZN9rapidjson8internal6u32toaEjPc
00000000003d60d0	cmp	x21, x0
00000000003d60d4	b.eq	0x3d60f8
00000000003d60d8	mov	x20, x0
00000000003d60dc	add	x21, sp, #0xd
00000000003d60e0	ldr	x8, [x19]
00000000003d60e4	ldrsb	w1, [x21], #0x1
00000000003d60e8	ldr	x0, [x8]
00000000003d60ec	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003d60f0	cmp	x21, x20
00000000003d60f4	b.ne	0x3d60e0
00000000003d60f8	ldr	x8, [sp, #0x18]
00000000003d60fc	adrp	x9, 1486 ; 0x9a4000
00000000003d6100	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003d6104	ldr	x9, [x9]
00000000003d6108	cmp	x9, x8
00000000003d610c	b.ne	0x3d6128
00000000003d6110	mov	w0, #0x1
00000000003d6114	ldp	x29, x30, [sp, #0x40]
00000000003d6118	ldp	x20, x19, [sp, #0x30]
00000000003d611c	ldp	x22, x21, [sp, #0x20]
00000000003d6120	add	sp, sp, #0x50
00000000003d6124	ret
00000000003d6128	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
```

### `rapidjson::Writer<rapidjson::BasicOStreamWrapper<std::__1::basic_ostream<char, std::__1::char_traits<char>>>, rapidjson::UTF8<char>, rapidjson::UTF8<char>, rapidjson::CrtAllocator, 0u>::WriteInt64(long long)`

- **符号原名**：`__ZN9rapidjson6WriterINS_19BasicOStreamWrapperINSt3__113basic_ostreamIcNS2_11char_traitsIcEEEEEENS_4UTF8IcEES9_NS_12CrtAllocatorELj0EE10WriteInt64Ex`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
00000000003d648c	sub	sp, sp, #0x50
00000000003d6490	stp	x22, x21, [sp, #0x20]
00000000003d6494	stp	x20, x19, [sp, #0x30]
00000000003d6498	stp	x29, x30, [sp, #0x40]
00000000003d649c	add	x29, sp, #0x40
00000000003d64a0	mov	x8, x1
00000000003d64a4	mov	x19, x0
00000000003d64a8	adrp	x9, 1486 ; 0x9a4000
00000000003d64ac	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003d64b0	ldr	x9, [x9]
00000000003d64b4	str	x9, [sp, #0x18]
00000000003d64b8	add	x21, sp, #0x3
00000000003d64bc	tbnz	x1, #0x3f, 0x3d64c8
00000000003d64c0	add	x1, sp, #0x3
00000000003d64c4	b	0x3d64d8
00000000003d64c8	add	x1, x21, #0x1
00000000003d64cc	mov	w9, #0x2d
00000000003d64d0	strb	w9, [sp, #0x3]
00000000003d64d4	neg	x8, x8
00000000003d64d8	mov	x0, x8
00000000003d64dc	bl	__ZN9rapidjson8internal6u64toaEyPc
00000000003d64e0	cmp	x21, x0
00000000003d64e4	b.eq	0x3d6508
00000000003d64e8	mov	x20, x0
00000000003d64ec	add	x21, sp, #0x3
00000000003d64f0	ldr	x8, [x19]
00000000003d64f4	ldrsb	w1, [x21], #0x1
00000000003d64f8	ldr	x0, [x8]
00000000003d64fc	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003d6500	cmp	x21, x20
00000000003d6504	b.ne	0x3d64f0
00000000003d6508	ldr	x8, [sp, #0x18]
00000000003d650c	adrp	x9, 1486 ; 0x9a4000
00000000003d6510	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003d6514	ldr	x9, [x9]
00000000003d6518	cmp	x9, x8
00000000003d651c	b.ne	0x3d6538
00000000003d6520	mov	w0, #0x1
00000000003d6524	ldp	x29, x30, [sp, #0x40]
00000000003d6528	ldp	x20, x19, [sp, #0x30]
00000000003d652c	ldp	x22, x21, [sp, #0x20]
00000000003d6530	add	sp, sp, #0x50
00000000003d6534	ret
00000000003d6538	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
```

### `rapidjson::GenericValue<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>>::PushBack(rapidjson::GenericValue<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>>&, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>&)`

- **符号原名**：`__ZN9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEE8PushBackERS6_RS5_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
00000000002aeff8	stp	x22, x21, [sp, #-0x30]!
00000000002aeffc	stp	x20, x19, [sp, #0x10]
00000000002af000	stp	x29, x30, [sp, #0x20]
00000000002af004	add	x29, sp, #0x20
00000000002af008	mov	x20, x1
00000000002af00c	mov	x19, x0
00000000002af010	ldp	w8, w9, [x0]
00000000002af014	cmp	w8, w9
00000000002af018	b.lo	0x2af064
00000000002af01c	add	w10, w9, #0x1
00000000002af020	add	w10, w9, w10, lsr #1
00000000002af024	mov	w11, #0x10
00000000002af028	cmp	w9, #0x0
00000000002af02c	csel	w21, w11, w10, eq
00000000002af030	cmp	w9, w21
00000000002af034	b.hs	0x2af064
00000000002af038	ldr	x1, [x19, #0x8]
00000000002af03c	add	x8, x9, x9, lsl #1
00000000002af040	lsl	x8, x8, #3
00000000002af044	mov	w9, #0x18
00000000002af048	umull	x3, w21, w9
00000000002af04c	mov	x0, x2
00000000002af050	mov	x2, x8
00000000002af054	bl	__ZN9rapidjson19MemoryPoolAllocatorINS_12CrtAllocatorEE7ReallocEPvmm
00000000002af058	str	x0, [x19, #0x8]
00000000002af05c	str	w21, [x19, #0x4]
00000000002af060	ldr	w8, [x19]
00000000002af064	ldr	x9, [x19, #0x8]
00000000002af068	add	w10, w8, #0x1
00000000002af06c	str	w10, [x19]
00000000002af070	mov	w10, #0x18
00000000002af074	umaddl	x8, w8, w10, x9
00000000002af078	ldr	q0, [x20]
00000000002af07c	ldr	x9, [x20, #0x10]
00000000002af080	str	x9, [x8, #0x10]
00000000002af084	str	q0, [x8]
00000000002af088	strh	wzr, [x20, #0x16]
00000000002af08c	mov	x0, x19
00000000002af090	ldp	x29, x30, [sp, #0x20]
00000000002af094	ldp	x20, x19, [sp, #0x10]
00000000002af098	ldp	x22, x21, [sp], #0x30
00000000002af09c	ret
```

### `rapidjson::GenericDocument<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>, rapidjson::CrtAllocator>::GenericDocument(rapidjson::Type, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>*, unsigned long, rapidjson::CrtAllocator*)`

- **符号原名**：`__ZN9rapidjson15GenericDocumentINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEES4_EC2ENS_4TypeEPS5_mPS4_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
00000000003d5114	stp	x20, x19, [sp, #-0x20]!
00000000003d5118	stp	x29, x30, [sp, #0x10]
00000000003d511c	add	x29, sp, #0x10
00000000003d5120	mov	x19, x0
00000000003d5124	stp	xzr, xzr, [x0, #0x8]
00000000003d5128	str	xzr, [x0]
00000000003d512c	adrp	x8, 1423 ; 0x964000
00000000003d5130	add	x8, x8, #0x844
00000000003d5134	ldrh	w8, [x8, w1, uxtw #1]
00000000003d5138	strh	w8, [x0, #0x16]
00000000003d513c	cmp	w1, #0x5
00000000003d5140	b.ne	0x3d514c
00000000003d5144	mov	w8, #0x15
00000000003d5148	strb	w8, [x19, #0x15]
00000000003d514c	mov	x20, x19
00000000003d5150	str	x4, [x20, #0x28]!
00000000003d5154	stp	x2, xzr, [x20, #-0x10]
00000000003d5158	movi.2d	v0, #0000000000000000
00000000003d515c	stur	q0, [x20, #0x8]
00000000003d5160	stur	q0, [x20, #0x18]
00000000003d5164	str	x3, [x20, #0x28]
00000000003d5168	str	wzr, [x20, #0x30]
00000000003d516c	str	xzr, [x20, #0x38]
00000000003d5170	cbnz	x2, 0x3d5190
00000000003d5174	mov	w0, #0x28
00000000003d5178	bl	0x889298 ; symbol stub for: __Znwm
00000000003d517c	mov	w8, #0x10000
00000000003d5180	stp	xzr, x8, [x0]
00000000003d5184	stp	xzr, xzr, [x0, #0x18]
00000000003d5188	str	xzr, [x0, #0x10]
00000000003d518c	stp	x0, x0, [x19, #0x18]
00000000003d5190	mov	x0, x19
00000000003d5194	ldp	x29, x30, [sp, #0x10]
00000000003d5198	ldp	x20, x19, [sp], #0x20
00000000003d519c	ret
00000000003d51a0	mov	x19, x0
00000000003d51a4	mov	x0, x20
00000000003d51a8	bl	__ZN9rapidjson8internal5StackINS_12CrtAllocatorEE7DestroyEv
00000000003d51ac	mov	x0, x19
00000000003d51b0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
00000000003d51b4	bl	___clang_call_terminate
```

### `rapidjson::GenericValue<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>>& rapidjson::GenericValue<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>>::operator[]<rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>>(rapidjson::GenericValue<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>> const&)`

- **符号原名**：`__ZN9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEEixIS5_EERS6_RKNS0_IS2_T_EE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：40 行

```asm
00000000000193a4	stp	x22, x21, [sp, #-0x30]!
00000000000193a8	stp	x20, x19, [sp, #0x10]
00000000000193ac	stp	x29, x30, [sp, #0x20]
00000000000193b0	add	x29, sp, #0x20
00000000000193b4	ldr	x8, [x0, #0x8]
00000000000193b8	ldr	w9, [x0]
00000000000193bc	cbz	w9, 0x193fc
00000000000193c0	mov	x21, x1
00000000000193c4	mov	x20, x0
00000000000193c8	mov	w22, #0x30
00000000000193cc	mov	x19, x8
00000000000193d0	mov	x0, x21
00000000000193d4	mov	x1, x19
00000000000193d8	bl	__ZNK9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEE11StringEqualIS5_EEbRKNS0_IS2_T_EE
00000000000193dc	cbnz	w0, 0x19404
00000000000193e0	add	x19, x19, #0x30
00000000000193e4	ldr	x8, [x20, #0x8]
00000000000193e8	ldr	w9, [x20]
00000000000193ec	madd	x10, x9, x22, x8
00000000000193f0	cmp	x19, x10
00000000000193f4	b.ne	0x193d0
00000000000193f8	b	0x1940c
00000000000193fc	mov	x19, x8
0000000000019400	b	0x1940c
0000000000019404	ldr	x8, [x20, #0x8]
0000000000019408	ldr	w9, [x20]
000000000001940c	mov	w10, #0x30
0000000000019410	umaddl	x8, w9, w10, x8
0000000000019414	cmp	x19, x8
0000000000019418	b.eq	0x19424
000000000001941c	add	x0, x19, #0x18
0000000000019420	b	0x19434
0000000000019424	adrp	x0, 2443 ; 0x9a4000
0000000000019428	ldr	x0, [x0, #0xb00] ; literal pool symbol address: __ZZN9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEEixIS5_EERS6_RKNS0_IS2_T_EEE6buffer
000000000001942c	stp	xzr, xzr, [x0]
0000000000019430	str	xzr, [x0, #0x10]
0000000000019434	ldp	x29, x30, [sp, #0x20]
0000000000019438	ldp	x20, x19, [sp, #0x10]
000000000001943c	ldp	x22, x21, [sp], #0x30
0000000000019440	ret
```

### `rapidjson::GenericDocument<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>, rapidjson::CrtAllocator>::Int64(long long)`

- **符号原名**：`__ZN9rapidjson15GenericDocumentINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEES4_E5Int64Ex`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：40 行

```asm
00000000003d4e20	stp	x20, x19, [sp, #-0x20]!
00000000003d4e24	stp	x29, x30, [sp, #0x10]
00000000003d4e28	add	x29, sp, #0x10
00000000003d4e2c	mov	x19, x1
00000000003d4e30	mov	x20, x0
00000000003d4e34	ldp	x8, x9, [x0, #0x40]
00000000003d4e38	add	x10, x8, #0x18
00000000003d4e3c	cmp	x10, x9
00000000003d4e40	b.hi	0x3d4eac
00000000003d4e44	add	x9, x8, #0x18
00000000003d4e48	str	x9, [x20, #0x40]
00000000003d4e4c	stp	xzr, xzr, [x8, #0x8]
00000000003d4e50	str	x19, [x8]
00000000003d4e54	mov	w9, #0x96
00000000003d4e58	strh	w9, [x8, #0x16]
00000000003d4e5c	tbnz	x19, #0x3f, 0x3d4e88
00000000003d4e60	lsr	x9, x19, #32
00000000003d4e64	cmp	x9, #0x0
00000000003d4e68	mov	w9, #0x196
00000000003d4e6c	mov	w10, #0x1d6
00000000003d4e70	csel	w9, w10, w9, eq
00000000003d4e74	strh	w9, [x8, #0x16]
00000000003d4e78	lsr	x10, x19, #31
00000000003d4e7c	cbnz	x10, 0x3d4e9c
00000000003d4e80	orr	w9, w9, #0x20
00000000003d4e84	b	0x3d4e98
00000000003d4e88	mov	x9, #-0x80000000
00000000003d4e8c	cmp	x19, x9
00000000003d4e90	b.lo	0x3d4e9c
00000000003d4e94	mov	w9, #0xb6
00000000003d4e98	strh	w9, [x8, #0x16]
00000000003d4e9c	mov	w0, #0x1
00000000003d4ea0	ldp	x29, x30, [sp, #0x10]
00000000003d4ea4	ldp	x20, x19, [sp], #0x20
00000000003d4ea8	ret
00000000003d4eac	add	x0, x20, #0x28
00000000003d4eb0	mov	w1, #0x1
00000000003d4eb4	bl	__ZN9rapidjson8internal5StackINS_12CrtAllocatorEE6ExpandINS_12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorIS2_EEEEEEvm
00000000003d4eb8	ldr	x8, [x20, #0x40]
00000000003d4ebc	b	0x3d4e44
```

### `rapidjson::internal::DisableIf<rapidjson::internal::RemoveSfinaeTag<rapidjson::internal::SfinaeTag& (*)(rapidjson::internal::OrExpr<rapidjson::internal::IsPointer<long long>, rapidjson::internal::IsGenericValue<long long>>)>::Type, rapidjson::GenericValue<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>>&>::Type rapidjson::GenericValue<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>>::AddMember<long long>(rapidjson::GenericValue<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>>&, long long, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>&)`

- **符号原名**：`__ZN9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEE9AddMemberIxEENS_8internal9DisableIfINS8_15RemoveSfinaeTagIPFRNS8_9SfinaeTagENS8_6OrExprINS8_9IsPointerIT_EENS8_14IsGenericValueISF_EEEEEE4TypeERS6_E4TypeESO_SF_RS5_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：39 行

```asm
00000000000191c8	sub	sp, sp, #0x30
00000000000191cc	stp	x29, x30, [sp, #0x20]
00000000000191d0	add	x29, sp, #0x20
00000000000191d4	adrp	x8, 2443 ; 0x9a4000
00000000000191d8	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000000191dc	ldr	x8, [x8]
00000000000191e0	stur	x8, [x29, #-0x8]
00000000000191e4	stp	xzr, xzr, [sp, #0x8]
00000000000191e8	str	x2, [sp]
00000000000191ec	mov	w8, #0x96
00000000000191f0	strh	w8, [sp, #0x16]
00000000000191f4	tbnz	x2, #0x3f, 0x19220
00000000000191f8	lsr	x8, x2, #32
00000000000191fc	cmp	x8, #0x0
0000000000019200	mov	w8, #0x196
0000000000019204	mov	w9, #0x1d6
0000000000019208	csel	w8, w9, w8, eq
000000000001920c	strh	w8, [sp, #0x16]
0000000000019210	lsr	x9, x2, #31
0000000000019214	cbnz	x9, 0x19234
0000000000019218	orr	w8, w8, #0x20
000000000001921c	b	0x19230
0000000000019220	mov	x8, #-0x80000000
0000000000019224	cmp	x2, x8
0000000000019228	b.lo	0x19234
000000000001922c	mov	w8, #0xb6
0000000000019230	strh	w8, [sp, #0x16]
0000000000019234	mov	x2, sp
0000000000019238	bl	__ZN9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEE9AddMemberERS6_S7_RS5_
000000000001923c	ldur	x8, [x29, #-0x8]
0000000000019240	adrp	x9, 2443 ; 0x9a4000
0000000000019244	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000019248	ldr	x9, [x9]
000000000001924c	cmp	x9, x8
0000000000019250	b.ne	0x19260
0000000000019254	ldp	x29, x30, [sp, #0x20]
0000000000019258	add	sp, sp, #0x30
000000000001925c	ret
0000000000019260	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
```

### `rapidjson::Writer<rapidjson::BasicOStreamWrapper<std::__1::basic_ostream<char, std::__1::char_traits<char>>>, rapidjson::UTF8<char>, rapidjson::UTF8<char>, rapidjson::CrtAllocator, 0u>::WriteUint(unsigned int)`

- **符号原名**：`__ZN9rapidjson6WriterINS_19BasicOStreamWrapperINSt3__113basic_ostreamIcNS2_11char_traitsIcEEEEEENS_4UTF8IcEES9_NS_12CrtAllocatorELj0EE9WriteUintEj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：38 行

```asm
00000000003d63f4	sub	sp, sp, #0x50
00000000003d63f8	stp	x22, x21, [sp, #0x20]
00000000003d63fc	stp	x20, x19, [sp, #0x30]
00000000003d6400	stp	x29, x30, [sp, #0x40]
00000000003d6404	add	x29, sp, #0x40
00000000003d6408	mov	x8, x1
00000000003d640c	mov	x19, x0
00000000003d6410	adrp	x9, 1486 ; 0x9a4000
00000000003d6414	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003d6418	ldr	x9, [x9]
00000000003d641c	str	x9, [sp, #0x18]
00000000003d6420	add	x21, sp, #0xe
00000000003d6424	add	x1, sp, #0xe
00000000003d6428	mov	x0, x8
00000000003d642c	bl	__ZN9rapidjson8internal6u32toaEjPc
00000000003d6430	cmp	x21, x0
00000000003d6434	b.eq	0x3d6458
00000000003d6438	mov	x20, x0
00000000003d643c	add	x21, sp, #0xe
00000000003d6440	ldr	x8, [x19]
00000000003d6444	ldrsb	w1, [x21], #0x1
00000000003d6448	ldr	x0, [x8]
00000000003d644c	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003d6450	cmp	x21, x20
00000000003d6454	b.ne	0x3d6440
00000000003d6458	ldr	x8, [sp, #0x18]
00000000003d645c	adrp	x9, 1486 ; 0x9a4000
00000000003d6460	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003d6464	ldr	x9, [x9]
00000000003d6468	cmp	x9, x8
00000000003d646c	b.ne	0x3d6488
00000000003d6470	mov	w0, #0x1
00000000003d6474	ldp	x29, x30, [sp, #0x40]
00000000003d6478	ldp	x20, x19, [sp, #0x30]
00000000003d647c	ldp	x22, x21, [sp, #0x20]
00000000003d6480	add	sp, sp, #0x50
00000000003d6484	ret
00000000003d6488	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
```

### `rapidjson::Writer<rapidjson::BasicOStreamWrapper<std::__1::basic_ostream<char, std::__1::char_traits<char>>>, rapidjson::UTF8<char>, rapidjson::UTF8<char>, rapidjson::CrtAllocator, 0u>::WriteUint64(unsigned long long)`

- **符号原名**：`__ZN9rapidjson6WriterINS_19BasicOStreamWrapperINSt3__113basic_ostreamIcNS2_11char_traitsIcEEEEEENS_4UTF8IcEES9_NS_12CrtAllocatorELj0EE11WriteUint64Ey`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：38 行

```asm
00000000003d6b60	sub	sp, sp, #0x50
00000000003d6b64	stp	x22, x21, [sp, #0x20]
00000000003d6b68	stp	x20, x19, [sp, #0x30]
00000000003d6b6c	stp	x29, x30, [sp, #0x40]
00000000003d6b70	add	x29, sp, #0x40
00000000003d6b74	mov	x8, x1
00000000003d6b78	mov	x19, x0
00000000003d6b7c	adrp	x9, 1486 ; 0x9a4000
00000000003d6b80	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003d6b84	ldr	x9, [x9]
00000000003d6b88	str	x9, [sp, #0x18]
00000000003d6b8c	add	x21, sp, #0x4
00000000003d6b90	add	x1, sp, #0x4
00000000003d6b94	mov	x0, x8
00000000003d6b98	bl	__ZN9rapidjson8internal6u64toaEyPc
00000000003d6b9c	cmp	x21, x0
00000000003d6ba0	b.eq	0x3d6bc4
00000000003d6ba4	mov	x20, x0
00000000003d6ba8	add	x21, sp, #0x4
00000000003d6bac	ldr	x8, [x19]
00000000003d6bb0	ldrsb	w1, [x21], #0x1
00000000003d6bb4	ldr	x0, [x8]
00000000003d6bb8	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003d6bbc	cmp	x21, x20
00000000003d6bc0	b.ne	0x3d6bac
00000000003d6bc4	ldr	x8, [sp, #0x18]
00000000003d6bc8	adrp	x9, 1486 ; 0x9a4000
00000000003d6bcc	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003d6bd0	ldr	x9, [x9]
00000000003d6bd4	cmp	x9, x8
00000000003d6bd8	b.ne	0x3d6bf4
00000000003d6bdc	mov	w0, #0x1
00000000003d6be0	ldp	x29, x30, [sp, #0x40]
00000000003d6be4	ldp	x20, x19, [sp, #0x30]
00000000003d6be8	ldp	x22, x21, [sp, #0x20]
00000000003d6bec	add	sp, sp, #0x50
00000000003d6bf0	ret
00000000003d6bf4	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
```

### `rapidjson::GenericDocument<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>, rapidjson::CrtAllocator>::Uint64(unsigned long long)`

- **符号原名**：`__ZN9rapidjson15GenericDocumentINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEES4_E6Uint64Ey`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
00000000003d4ec0	stp	x20, x19, [sp, #-0x20]!
00000000003d4ec4	stp	x29, x30, [sp, #0x10]
00000000003d4ec8	add	x29, sp, #0x10
00000000003d4ecc	mov	x19, x1
00000000003d4ed0	mov	x20, x0
00000000003d4ed4	ldp	x8, x9, [x0, #0x40]
00000000003d4ed8	add	x10, x8, #0x18
00000000003d4edc	cmp	x10, x9
00000000003d4ee0	b.hi	0x3d4f38
00000000003d4ee4	add	x9, x8, #0x18
00000000003d4ee8	str	x9, [x20, #0x40]
00000000003d4eec	stp	xzr, xzr, [x8, #0x8]
00000000003d4ef0	str	x19, [x8]
00000000003d4ef4	cmp	x19, #0x0
00000000003d4ef8	mov	w9, #0x116
00000000003d4efc	mov	w10, #0x196
00000000003d4f00	csel	w9, w10, w9, ge
00000000003d4f04	strh	w9, [x8, #0x16]
00000000003d4f08	lsr	x10, x19, #32
00000000003d4f0c	cbnz	x10, 0x3d4f28
00000000003d4f10	orr	w10, w9, #0x40
00000000003d4f14	strh	w10, [x8, #0x16]
00000000003d4f18	lsr	x10, x19, #31
00000000003d4f1c	cbnz	x10, 0x3d4f28
00000000003d4f20	orr	w9, w9, #0x60
00000000003d4f24	strh	w9, [x8, #0x16]
00000000003d4f28	mov	w0, #0x1
00000000003d4f2c	ldp	x29, x30, [sp, #0x10]
00000000003d4f30	ldp	x20, x19, [sp], #0x20
00000000003d4f34	ret
00000000003d4f38	add	x0, x20, #0x28
00000000003d4f3c	mov	w1, #0x1
00000000003d4f40	bl	__ZN9rapidjson8internal5StackINS_12CrtAllocatorEE6ExpandINS_12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorIS2_EEEEEEvm
00000000003d4f44	ldr	x8, [x20, #0x40]
00000000003d4f48	b	0x3d4ee4
```

### `rapidjson::Writer<rapidjson::BasicOStreamWrapper<std::__1::basic_ostream<char, std::__1::char_traits<char>>>, rapidjson::UTF8<char>, rapidjson::UTF8<char>, rapidjson::CrtAllocator, 0u>::WriteBool(bool)`

- **符号原名**：`__ZN9rapidjson6WriterINS_19BasicOStreamWrapperINSt3__113basic_ostreamIcNS2_11char_traitsIcEEEEEENS_4UTF8IcEES9_NS_12CrtAllocatorELj0EE9WriteBoolEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
00000000003d551c	stp	x20, x19, [sp, #-0x20]!
00000000003d5520	stp	x29, x30, [sp, #0x10]
00000000003d5524	add	x29, sp, #0x10
00000000003d5528	mov	x19, x0
00000000003d552c	ldr	x8, [x0]
00000000003d5530	ldr	x0, [x8]
00000000003d5534	cbz	w1, 0x3d554c
00000000003d5538	mov	w1, #0x74
00000000003d553c	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003d5540	mov	w20, #0x75
00000000003d5544	mov	w1, #0x72
00000000003d5548	b	0x3d556c
00000000003d554c	mov	w1, #0x66
00000000003d5550	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003d5554	ldr	x8, [x19]
00000000003d5558	ldr	x0, [x8]
00000000003d555c	mov	w1, #0x61
00000000003d5560	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003d5564	mov	w20, #0x73
00000000003d5568	mov	w1, #0x6c
00000000003d556c	ldr	x8, [x19]
00000000003d5570	ldr	x0, [x8]
00000000003d5574	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003d5578	ldr	x8, [x19]
00000000003d557c	ldr	x0, [x8]
00000000003d5580	mov	x1, x20
00000000003d5584	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003d5588	ldr	x8, [x19]
00000000003d558c	ldr	x0, [x8]
00000000003d5590	mov	w1, #0x65
00000000003d5594	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003d5598	mov	w0, #0x1
00000000003d559c	ldp	x29, x30, [sp, #0x10]
00000000003d55a0	ldp	x20, x19, [sp], #0x20
00000000003d55a4	ret
```

### `rapidjson::internal::DisableIf<rapidjson::internal::RemoveSfinaeTag<rapidjson::internal::SfinaeTag& (*)(rapidjson::internal::OrExpr<rapidjson::internal::IsPointer<unsigned long long>, rapidjson::internal::IsGenericValue<unsigned long long>>)>::Type, rapidjson::GenericValue<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>>&>::Type rapidjson::GenericValue<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>>::AddMember<unsigned long long>(rapidjson::GenericValue<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>>&, unsigned long long, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>&)`

- **符号原名**：`__ZN9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEE9AddMemberIyEENS_8internal9DisableIfINS8_15RemoveSfinaeTagIPFRNS8_9SfinaeTagENS8_6OrExprINS8_9IsPointerIT_EENS8_14IsGenericValueISF_EEEEEE4TypeERS6_E4TypeESO_SF_RS5_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：34 行

```asm
00000000002b5bd4	sub	sp, sp, #0x30
00000000002b5bd8	stp	x29, x30, [sp, #0x20]
00000000002b5bdc	add	x29, sp, #0x20
00000000002b5be0	adrp	x8, 1775 ; 0x9a4000
00000000002b5be4	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000002b5be8	ldr	x8, [x8]
00000000002b5bec	stur	x8, [x29, #-0x8]
00000000002b5bf0	stp	xzr, xzr, [sp, #0x8]
00000000002b5bf4	str	x2, [sp]
00000000002b5bf8	cmp	x2, #0x0
00000000002b5bfc	mov	w8, #0x116
00000000002b5c00	mov	w9, #0x196
00000000002b5c04	csel	w8, w9, w8, ge
00000000002b5c08	strh	w8, [sp, #0x16]
00000000002b5c0c	lsr	x9, x2, #32
00000000002b5c10	cbnz	x9, 0x2b5c2c
00000000002b5c14	orr	w9, w8, #0x40
00000000002b5c18	strh	w9, [sp, #0x16]
00000000002b5c1c	lsr	x9, x2, #31
00000000002b5c20	cbnz	x9, 0x2b5c2c
00000000002b5c24	orr	w8, w8, #0x60
00000000002b5c28	strh	w8, [sp, #0x16]
00000000002b5c2c	mov	x2, sp
00000000002b5c30	bl	__ZN9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEE9AddMemberERS6_S7_RS5_
00000000002b5c34	ldur	x8, [x29, #-0x8]
00000000002b5c38	adrp	x9, 1775 ; 0x9a4000
00000000002b5c3c	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000002b5c40	ldr	x9, [x9]
00000000002b5c44	cmp	x9, x8
00000000002b5c48	b.ne	0x2b5c58
00000000002b5c4c	ldp	x29, x30, [sp, #0x20]
00000000002b5c50	add	sp, sp, #0x30
00000000002b5c54	ret
00000000002b5c58	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
```

### `rapidjson::GenericValue<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>>::SetStringRaw(rapidjson::GenericStringRef<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>&)`

- **符号原名**：`__ZN9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEE12SetStringRawENS_16GenericStringRefIcEERS5_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：34 行

```asm
00000000003d4ca8	stp	x20, x19, [sp, #-0x20]!
00000000003d4cac	stp	x29, x30, [sp, #0x10]
00000000003d4cb0	add	x29, sp, #0x10
00000000003d4cb4	mov	x20, x1
00000000003d4cb8	mov	x19, x0
00000000003d4cbc	ldr	w8, [x1, #0x8]
00000000003d4cc0	cmp	w8, #0x15
00000000003d4cc4	b.hi	0x3d4ce4
00000000003d4cc8	mov	w8, #0x1c05
00000000003d4ccc	strh	w8, [x19, #0x16]
00000000003d4cd0	ldrb	w8, [x20, #0x8]
00000000003d4cd4	mov	w9, #0x15
00000000003d4cd8	sub	w8, w9, w8
00000000003d4cdc	strb	w8, [x19, #0x15]
00000000003d4ce0	b	0x3d4d0c
00000000003d4ce4	mov	w8, #0xc05
00000000003d4ce8	strh	w8, [x19, #0x16]
00000000003d4cec	ldr	w8, [x20, #0x8]
00000000003d4cf0	str	w8, [x19]
00000000003d4cf4	ldr	w8, [x20, #0x8]
00000000003d4cf8	add	w1, w8, #0x1
00000000003d4cfc	mov	x0, x2
00000000003d4d00	bl	__ZN9rapidjson19MemoryPoolAllocatorINS_12CrtAllocatorEE6MallocEm
00000000003d4d04	str	x0, [x19, #0x8]
00000000003d4d08	mov	x19, x0
00000000003d4d0c	ldr	x1, [x20]
00000000003d4d10	ldr	w2, [x20, #0x8]
00000000003d4d14	mov	x0, x19
00000000003d4d18	bl	0x889688 ; symbol stub for: _memcpy
00000000003d4d1c	ldr	w8, [x20, #0x8]
00000000003d4d20	strb	wzr, [x19, x8]
00000000003d4d24	ldp	x29, x30, [sp, #0x10]
00000000003d4d28	ldp	x20, x19, [sp], #0x20
00000000003d4d2c	ret
```

### `rapidjson::GenericDocument<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>, rapidjson::CrtAllocator>::GenericDocument(rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>*, unsigned long, rapidjson::CrtAllocator*)`

- **符号原名**：`__ZN9rapidjson15GenericDocumentINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEES4_EC2EPS5_mPS4_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
00000000003d2aa0	stp	x20, x19, [sp, #-0x20]!
00000000003d2aa4	stp	x29, x30, [sp, #0x10]
00000000003d2aa8	add	x29, sp, #0x10
00000000003d2aac	mov	x19, x0
00000000003d2ab0	stp	xzr, xzr, [x0]
00000000003d2ab4	stp	xzr, x1, [x0, #0x10]
00000000003d2ab8	str	xzr, [x0, #0x20]
00000000003d2abc	mov	x20, x0
00000000003d2ac0	str	x3, [x20, #0x28]!
00000000003d2ac4	movi.2d	v0, #0000000000000000
00000000003d2ac8	stp	q0, q0, [x0, #0x30]
00000000003d2acc	str	x2, [x0, #0x50]
00000000003d2ad0	str	wzr, [x0, #0x58]
00000000003d2ad4	str	xzr, [x0, #0x60]
00000000003d2ad8	cbnz	x1, 0x3d2af8
00000000003d2adc	mov	w0, #0x28
00000000003d2ae0	bl	0x889298 ; symbol stub for: __Znwm
00000000003d2ae4	mov	w8, #0x10000
00000000003d2ae8	stp	xzr, x8, [x0]
00000000003d2aec	stp	xzr, xzr, [x0, #0x18]
00000000003d2af0	str	xzr, [x0, #0x10]
00000000003d2af4	stp	x0, x0, [x19, #0x18]
00000000003d2af8	mov	x0, x19
00000000003d2afc	ldp	x29, x30, [sp, #0x10]
00000000003d2b00	ldp	x20, x19, [sp], #0x20
00000000003d2b04	ret
00000000003d2b08	mov	x19, x0
00000000003d2b0c	mov	x0, x20
00000000003d2b10	bl	__ZN9rapidjson8internal5StackINS_12CrtAllocatorEE7DestroyEv
00000000003d2b14	mov	x0, x19
00000000003d2b18	bl	0x888b00 ; symbol stub for: __Unwind_Resume
00000000003d2b1c	bl	___clang_call_terminate
```

### `rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>::Malloc(unsigned long)`

- **符号原名**：`__ZN9rapidjson19MemoryPoolAllocatorINS_12CrtAllocatorEE6MallocEm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
0000000000019048	stp	x20, x19, [sp, #-0x20]!
000000000001904c	stp	x29, x30, [sp, #0x10]
0000000000019050	add	x29, sp, #0x10
0000000000019054	cbz	x1, 0x190b0
0000000000019058	mov	x19, x0
000000000001905c	add	x8, x1, #0x7
0000000000019060	and	x20, x8, #0xfffffffffffffff8
0000000000019064	ldr	x8, [x0]
0000000000019068	cbz	x8, 0x1907c
000000000001906c	ldp	x11, x9, [x8]
0000000000019070	add	x10, x9, x20
0000000000019074	cmp	x10, x11
0000000000019078	b.ls	0x190a0
000000000001907c	ldr	x8, [x19, #0x8]
0000000000019080	cmp	x8, x20
0000000000019084	csel	x1, x8, x20, hi
0000000000019088	mov	x0, x19
000000000001908c	bl	__ZN9rapidjson19MemoryPoolAllocatorINS_12CrtAllocatorEE8AddChunkEm
0000000000019090	cbz	w0, 0x190b0
0000000000019094	ldr	x8, [x19]
0000000000019098	ldr	x9, [x8, #0x8]
000000000001909c	add	x10, x9, x20
00000000000190a0	add	x9, x8, x9
00000000000190a4	add	x0, x9, #0x18
00000000000190a8	str	x10, [x8, #0x8]
00000000000190ac	b	0x190b4
00000000000190b0	mov	x0, #0x0
00000000000190b4	ldp	x29, x30, [sp, #0x10]
00000000000190b8	ldp	x20, x19, [sp], #0x20
00000000000190bc	ret
```

### `rapidjson::GenericDocument<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>, rapidjson::CrtAllocator>::EndObject(unsigned int)`

- **符号原名**：`__ZN9rapidjson15GenericDocumentINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEES4_E9EndObjectEj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
00000000003d4d30	stp	x22, x21, [sp, #-0x30]!
00000000003d4d34	stp	x20, x19, [sp, #0x10]
00000000003d4d38	stp	x29, x30, [sp, #0x20]
00000000003d4d3c	add	x29, sp, #0x20
00000000003d4d40	mov	x19, x1
00000000003d4d44	mov	w8, w1
00000000003d4d48	mov	x9, #-0x30
00000000003d4d4c	ldr	x10, [x0, #0x40]
00000000003d4d50	madd	x20, x8, x9, x10
00000000003d4d54	str	x20, [x0, #0x40]
00000000003d4d58	ldr	x0, [x0, #0x18]
00000000003d4d5c	mov	w9, #0x3
00000000003d4d60	sturh	w9, [x20, #-0x2]
00000000003d4d64	cbz	w1, 0x3d4d8c
00000000003d4d68	add	x8, x8, x8, lsl #1
00000000003d4d6c	lsl	x21, x8, #4
00000000003d4d70	mov	x1, x21
00000000003d4d74	bl	__ZN9rapidjson19MemoryPoolAllocatorINS_12CrtAllocatorEE6MallocEm
00000000003d4d78	stur	x0, [x20, #-0x10]
00000000003d4d7c	mov	x1, x20
00000000003d4d80	mov	x2, x21
00000000003d4d84	bl	0x889688 ; symbol stub for: _memcpy
00000000003d4d88	b	0x3d4d90
00000000003d4d8c	stur	xzr, [x20, #-0x10]
00000000003d4d90	stp	w19, w19, [x20, #-0x18]
00000000003d4d94	mov	w0, #0x1
00000000003d4d98	ldp	x29, x30, [sp, #0x20]
00000000003d4d9c	ldp	x20, x19, [sp, #0x10]
00000000003d4da0	ldp	x22, x21, [sp], #0x30
00000000003d4da4	ret
```

### `rapidjson::GenericDocument<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>, rapidjson::CrtAllocator>::EndArray(unsigned int)`

- **符号原名**：`__ZN9rapidjson15GenericDocumentINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEES4_E8EndArrayEj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
00000000003d4da8	stp	x22, x21, [sp, #-0x30]!
00000000003d4dac	stp	x20, x19, [sp, #0x10]
00000000003d4db0	stp	x29, x30, [sp, #0x20]
00000000003d4db4	add	x29, sp, #0x20
00000000003d4db8	mov	x19, x1
00000000003d4dbc	mov	w8, w1
00000000003d4dc0	mov	x9, #-0x18
00000000003d4dc4	ldr	x10, [x0, #0x40]
00000000003d4dc8	madd	x20, x8, x9, x10
00000000003d4dcc	str	x20, [x0, #0x40]
00000000003d4dd0	ldr	x0, [x0, #0x18]
00000000003d4dd4	mov	w9, #0x4
00000000003d4dd8	sturh	w9, [x20, #-0x2]
00000000003d4ddc	cbz	w1, 0x3d4e04
00000000003d4de0	add	x8, x8, x8, lsl #1
00000000003d4de4	lsl	x21, x8, #3
00000000003d4de8	mov	x1, x21
00000000003d4dec	bl	__ZN9rapidjson19MemoryPoolAllocatorINS_12CrtAllocatorEE6MallocEm
00000000003d4df0	stur	x0, [x20, #-0x10]
00000000003d4df4	mov	x1, x20
00000000003d4df8	mov	x2, x21
00000000003d4dfc	bl	0x889688 ; symbol stub for: _memcpy
00000000003d4e00	b	0x3d4e08
00000000003d4e04	stur	xzr, [x20, #-0x10]
00000000003d4e08	stp	w19, w19, [x20, #-0x18]
00000000003d4e0c	mov	w0, #0x1
00000000003d4e10	ldp	x29, x30, [sp, #0x20]
00000000003d4e14	ldp	x20, x19, [sp, #0x10]
00000000003d4e18	ldp	x22, x21, [sp], #0x30
00000000003d4e1c	ret
```

### `rapidjson::PrettyWriter<rapidjson::BasicOStreamWrapper<std::__1::basic_ostream<char, std::__1::char_traits<char>>>, rapidjson::UTF8<char>, rapidjson::UTF8<char>, rapidjson::CrtAllocator, 0u>::EndArray(unsigned int)`

- **符号原名**：`__ZN9rapidjson12PrettyWriterINS_19BasicOStreamWrapperINSt3__113basic_ostreamIcNS2_11char_traitsIcEEEEEENS_4UTF8IcEES9_NS_12CrtAllocatorELj0EE8EndArrayEj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
00000000003d5304	stp	x20, x19, [sp, #-0x20]!
00000000003d5308	stp	x29, x30, [sp, #0x10]
00000000003d530c	add	x29, sp, #0x10
00000000003d5310	mov	x19, x0
00000000003d5314	ldr	x8, [x0, #0x20]
00000000003d5318	ldr	x9, [x8, #-0x10]!
00000000003d531c	str	x8, [x0, #0x20]
00000000003d5320	cbz	x9, 0x3d5344
00000000003d5324	ldrb	w8, [x19, #0x44]
00000000003d5328	tbnz	w8, #0x0, 0x3d5344
00000000003d532c	ldr	x8, [x19]
00000000003d5330	ldr	x0, [x8]
00000000003d5334	mov	w1, #0xa
00000000003d5338	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003d533c	mov	x0, x19
00000000003d5340	bl	__ZN9rapidjson12PrettyWriterINS_19BasicOStreamWrapperINSt3__113basic_ostreamIcNS2_11char_traitsIcEEEEEENS_4UTF8IcEES9_NS_12CrtAllocatorELj0EE11WriteIndentEv
00000000003d5344	ldr	x8, [x19]
00000000003d5348	ldr	x0, [x8]
00000000003d534c	mov	w1, #0x5d
00000000003d5350	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003d5354	ldp	x9, x8, [x19, #0x18]
00000000003d5358	cmp	x8, x9
00000000003d535c	b.ne	0x3d536c
00000000003d5360	ldr	x8, [x19]
00000000003d5364	ldr	x0, [x8]
00000000003d5368	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000003d536c	mov	w0, #0x1
00000000003d5370	ldp	x29, x30, [sp, #0x10]
00000000003d5374	ldp	x20, x19, [sp], #0x20
00000000003d5378	ret
```

### `rapidjson::GenericDocument<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>, rapidjson::CrtAllocator>::Int(int)`

- **符号原名**：`__ZN9rapidjson15GenericDocumentINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEES4_E3IntEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000003d4f4c	stp	x20, x19, [sp, #-0x20]!
00000000003d4f50	stp	x29, x30, [sp, #0x10]
00000000003d4f54	add	x29, sp, #0x10
00000000003d4f58	mov	x19, x1
00000000003d4f5c	mov	x20, x0
00000000003d4f60	ldp	x8, x9, [x0, #0x40]
00000000003d4f64	add	x10, x8, #0x18
00000000003d4f68	cmp	x10, x9
00000000003d4f6c	b.hi	0x3d4fa8
00000000003d4f70	add	x9, x8, #0x18
00000000003d4f74	str	x9, [x20, #0x40]
00000000003d4f78	stp	xzr, xzr, [x8, #0x8]
00000000003d4f7c	sxtw	x9, w19
00000000003d4f80	str	x9, [x8]
00000000003d4f84	mov	w9, #0xb6
00000000003d4f88	mov	w10, #0x1f6
00000000003d4f8c	cmp	w19, #0x0
00000000003d4f90	csel	w9, w10, w9, ge
00000000003d4f94	strh	w9, [x8, #0x16]
00000000003d4f98	mov	w0, #0x1
00000000003d4f9c	ldp	x29, x30, [sp, #0x10]
00000000003d4fa0	ldp	x20, x19, [sp], #0x20
00000000003d4fa4	ret
00000000003d4fa8	add	x0, x20, #0x28
00000000003d4fac	mov	w1, #0x1
00000000003d4fb0	bl	__ZN9rapidjson8internal5StackINS_12CrtAllocatorEE6ExpandINS_12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorIS2_EEEEEEvm
00000000003d4fb4	ldr	x8, [x20, #0x40]
00000000003d4fb8	b	0x3d4f70
```

### `rapidjson::GenericDocument<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>, rapidjson::CrtAllocator>::Uint(unsigned int)`

- **符号原名**：`__ZN9rapidjson15GenericDocumentINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEES4_E4UintEj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000003d4fbc	stp	x20, x19, [sp, #-0x20]!
00000000003d4fc0	stp	x29, x30, [sp, #0x10]
00000000003d4fc4	add	x29, sp, #0x10
00000000003d4fc8	mov	x19, x1
00000000003d4fcc	mov	x20, x0
00000000003d4fd0	ldp	x8, x9, [x0, #0x40]
00000000003d4fd4	add	x10, x8, #0x18
00000000003d4fd8	cmp	x10, x9
00000000003d4fdc	b.hi	0x3d5018
00000000003d4fe0	add	x9, x8, #0x18
00000000003d4fe4	str	x9, [x20, #0x40]
00000000003d4fe8	stp	xzr, xzr, [x8, #0x8]
00000000003d4fec	mov	w9, w19
00000000003d4ff0	str	x9, [x8]
00000000003d4ff4	mov	w9, #0x1d6
00000000003d4ff8	mov	w10, #0x1f6
00000000003d4ffc	cmp	w19, #0x0
00000000003d5000	csel	w9, w10, w9, ge
00000000003d5004	strh	w9, [x8, #0x16]
00000000003d5008	mov	w0, #0x1
00000000003d500c	ldp	x29, x30, [sp, #0x10]
00000000003d5010	ldp	x20, x19, [sp], #0x20
00000000003d5014	ret
00000000003d5018	add	x0, x20, #0x28
00000000003d501c	mov	w1, #0x1
00000000003d5020	bl	__ZN9rapidjson8internal5StackINS_12CrtAllocatorEE6ExpandINS_12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorIS2_EEEEEEvm
00000000003d5024	ldr	x8, [x20, #0x40]
00000000003d5028	b	0x3d4fe0
```

### `rapidjson::PrettyWriter<rapidjson::BasicOStreamWrapper<std::__1::basic_ostream<char, std::__1::char_traits<char>>>, rapidjson::UTF8<char>, rapidjson::UTF8<char>, rapidjson::CrtAllocator, 0u>::EndObject(unsigned int)`

- **符号原名**：`__ZN9rapidjson12PrettyWriterINS_19BasicOStreamWrapperINSt3__113basic_ostreamIcNS2_11char_traitsIcEEEEEENS_4UTF8IcEES9_NS_12CrtAllocatorELj0EE9EndObjectEj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000003d5224	stp	x20, x19, [sp, #-0x20]!
00000000003d5228	stp	x29, x30, [sp, #0x10]
00000000003d522c	add	x29, sp, #0x10
00000000003d5230	mov	x19, x0
00000000003d5234	ldr	x8, [x0, #0x20]
00000000003d5238	ldr	x9, [x8, #-0x10]!
00000000003d523c	str	x8, [x0, #0x20]
00000000003d5240	cbz	x9, 0x3d525c
00000000003d5244	ldr	x8, [x19]
00000000003d5248	ldr	x0, [x8]
00000000003d524c	mov	w1, #0xa
00000000003d5250	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003d5254	mov	x0, x19
00000000003d5258	bl	__ZN9rapidjson12PrettyWriterINS_19BasicOStreamWrapperINSt3__113basic_ostreamIcNS2_11char_traitsIcEEEEEENS_4UTF8IcEES9_NS_12CrtAllocatorELj0EE11WriteIndentEv
00000000003d525c	ldr	x8, [x19]
00000000003d5260	ldr	x0, [x8]
00000000003d5264	mov	w1, #0x7d
00000000003d5268	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003d526c	ldp	x9, x8, [x19, #0x18]
00000000003d5270	cmp	x8, x9
00000000003d5274	b.ne	0x3d5284
00000000003d5278	ldr	x8, [x19]
00000000003d527c	ldr	x0, [x8]
00000000003d5280	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000003d5284	mov	w0, #0x1
00000000003d5288	ldp	x29, x30, [sp, #0x10]
00000000003d528c	ldp	x20, x19, [sp], #0x20
00000000003d5290	ret
```

### `rapidjson::PrettyWriter<rapidjson::BasicOStreamWrapper<std::__1::basic_ostream<char, std::__1::char_traits<char>>>, rapidjson::UTF8<char>, rapidjson::UTF8<char>, rapidjson::CrtAllocator, 0u>::StartArray()`

- **符号原名**：`__ZN9rapidjson12PrettyWriterINS_19BasicOStreamWrapperINSt3__113basic_ostreamIcNS2_11char_traitsIcEEEEEENS_4UTF8IcEES9_NS_12CrtAllocatorELj0EE10StartArrayEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000003d5294	stp	x20, x19, [sp, #-0x20]!
00000000003d5298	stp	x29, x30, [sp, #0x10]
00000000003d529c	add	x29, sp, #0x10
00000000003d52a0	mov	x19, x0
00000000003d52a4	mov	w1, #0x4
00000000003d52a8	bl	__ZN9rapidjson12PrettyWriterINS_19BasicOStreamWrapperINSt3__113basic_ostreamIcNS2_11char_traitsIcEEEEEENS_4UTF8IcEES9_NS_12CrtAllocatorELj0EE12PrettyPrefixENS_4TypeE
00000000003d52ac	ldp	x8, x9, [x19, #0x20]
00000000003d52b0	add	x10, x8, #0x10
00000000003d52b4	cmp	x10, x9
00000000003d52b8	b.hi	0x3d52f0
00000000003d52bc	add	x9, x8, #0x10
00000000003d52c0	str	x9, [x19, #0x20]
00000000003d52c4	str	xzr, [x8]
00000000003d52c8	mov	w9, #0x1
00000000003d52cc	strb	w9, [x8, #0x8]
00000000003d52d0	ldr	x8, [x19]
00000000003d52d4	ldr	x0, [x8]
00000000003d52d8	mov	w1, #0x5b
00000000003d52dc	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003d52e0	mov	w0, #0x1
00000000003d52e4	ldp	x29, x30, [sp, #0x10]
00000000003d52e8	ldp	x20, x19, [sp], #0x20
00000000003d52ec	ret
00000000003d52f0	add	x0, x19, #0x8
00000000003d52f4	mov	w1, #0x1
00000000003d52f8	bl	__ZN9rapidjson8internal5StackINS_12CrtAllocatorEE6ExpandINS_6WriterINS_19BasicOStreamWrapperINSt3__113basic_ostreamIcNS7_11char_traitsIcEEEEEENS_4UTF8IcEESE_S2_Lj0EE5LevelEEEvm
00000000003d52fc	ldr	x8, [x19, #0x20]
00000000003d5300	b	0x3d52bc
```

### `rapidjson::Writer<rapidjson::BasicOStreamWrapper<std::__1::basic_ostream<char, std::__1::char_traits<char>>>, rapidjson::UTF8<char>, rapidjson::UTF8<char>, rapidjson::CrtAllocator, 0u>::StartArray()`

- **符号原名**：`__ZN9rapidjson6WriterINS_19BasicOStreamWrapperINSt3__113basic_ostreamIcNS2_11char_traitsIcEEEEEENS_4UTF8IcEES9_NS_12CrtAllocatorELj0EE10StartArrayEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000003d6d6c	stp	x20, x19, [sp, #-0x20]!
00000000003d6d70	stp	x29, x30, [sp, #0x10]
00000000003d6d74	add	x29, sp, #0x10
00000000003d6d78	mov	x19, x0
00000000003d6d7c	mov	w1, #0x4
00000000003d6d80	bl	__ZN9rapidjson6WriterINS_19BasicOStreamWrapperINSt3__113basic_ostreamIcNS2_11char_traitsIcEEEEEENS_4UTF8IcEES9_NS_12CrtAllocatorELj0EE6PrefixENS_4TypeE
00000000003d6d84	ldp	x8, x9, [x19, #0x20]
00000000003d6d88	add	x10, x8, #0x10
00000000003d6d8c	cmp	x10, x9
00000000003d6d90	b.hi	0x3d6dc8
00000000003d6d94	add	x9, x8, #0x10
00000000003d6d98	str	x9, [x19, #0x20]
00000000003d6d9c	str	xzr, [x8]
00000000003d6da0	mov	w9, #0x1
00000000003d6da4	strb	w9, [x8, #0x8]
00000000003d6da8	ldr	x8, [x19]
00000000003d6dac	ldr	x0, [x8]
00000000003d6db0	mov	w1, #0x5b
00000000003d6db4	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003d6db8	mov	w0, #0x1
00000000003d6dbc	ldp	x29, x30, [sp, #0x10]
00000000003d6dc0	ldp	x20, x19, [sp], #0x20
00000000003d6dc4	ret
00000000003d6dc8	add	x0, x19, #0x8
00000000003d6dcc	mov	w1, #0x1
00000000003d6dd0	bl	__ZN9rapidjson8internal5StackINS_12CrtAllocatorEE6ExpandINS_6WriterINS_19BasicOStreamWrapperINSt3__113basic_ostreamIcNS7_11char_traitsIcEEEEEENS_4UTF8IcEESE_S2_Lj0EE5LevelEEEvm
00000000003d6dd4	ldr	x8, [x19, #0x20]
00000000003d6dd8	b	0x3d6d94
```

### `rapidjson::PrettyWriter<rapidjson::BasicOStreamWrapper<std::__1::basic_ostream<char, std::__1::char_traits<char>>>, rapidjson::UTF8<char>, rapidjson::UTF8<char>, rapidjson::CrtAllocator, 0u>::StartObject()`

- **符号原名**：`__ZN9rapidjson12PrettyWriterINS_19BasicOStreamWrapperINSt3__113basic_ostreamIcNS2_11char_traitsIcEEEEEENS_4UTF8IcEES9_NS_12CrtAllocatorELj0EE11StartObjectEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
00000000003d51b8	stp	x20, x19, [sp, #-0x20]!
00000000003d51bc	stp	x29, x30, [sp, #0x10]
00000000003d51c0	add	x29, sp, #0x10
00000000003d51c4	mov	x19, x0
00000000003d51c8	mov	w1, #0x3
00000000003d51cc	bl	__ZN9rapidjson12PrettyWriterINS_19BasicOStreamWrapperINSt3__113basic_ostreamIcNS2_11char_traitsIcEEEEEENS_4UTF8IcEES9_NS_12CrtAllocatorELj0EE12PrettyPrefixENS_4TypeE
00000000003d51d0	ldp	x8, x9, [x19, #0x20]
00000000003d51d4	add	x10, x8, #0x10
00000000003d51d8	cmp	x10, x9
00000000003d51dc	b.hi	0x3d5210
00000000003d51e0	add	x9, x8, #0x10
00000000003d51e4	str	x9, [x19, #0x20]
00000000003d51e8	str	xzr, [x8]
00000000003d51ec	strb	wzr, [x8, #0x8]
00000000003d51f0	ldr	x8, [x19]
00000000003d51f4	ldr	x0, [x8]
00000000003d51f8	mov	w1, #0x7b
00000000003d51fc	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003d5200	mov	w0, #0x1
00000000003d5204	ldp	x29, x30, [sp, #0x10]
00000000003d5208	ldp	x20, x19, [sp], #0x20
00000000003d520c	ret
00000000003d5210	add	x0, x19, #0x8
00000000003d5214	mov	w1, #0x1
00000000003d5218	bl	__ZN9rapidjson8internal5StackINS_12CrtAllocatorEE6ExpandINS_6WriterINS_19BasicOStreamWrapperINSt3__113basic_ostreamIcNS7_11char_traitsIcEEEEEENS_4UTF8IcEESE_S2_Lj0EE5LevelEEEvm
00000000003d521c	ldr	x8, [x19, #0x20]
00000000003d5220	b	0x3d51e0
```

### `rapidjson::Writer<rapidjson::BasicOStreamWrapper<std::__1::basic_ostream<char, std::__1::char_traits<char>>>, rapidjson::UTF8<char>, rapidjson::UTF8<char>, rapidjson::CrtAllocator, 0u>::StartObject()`

- **符号原名**：`__ZN9rapidjson6WriterINS_19BasicOStreamWrapperINSt3__113basic_ostreamIcNS2_11char_traitsIcEEEEEENS_4UTF8IcEES9_NS_12CrtAllocatorELj0EE11StartObjectEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
00000000003d6ca8	stp	x20, x19, [sp, #-0x20]!
00000000003d6cac	stp	x29, x30, [sp, #0x10]
00000000003d6cb0	add	x29, sp, #0x10
00000000003d6cb4	mov	x19, x0
00000000003d6cb8	mov	w1, #0x3
00000000003d6cbc	bl	__ZN9rapidjson6WriterINS_19BasicOStreamWrapperINSt3__113basic_ostreamIcNS2_11char_traitsIcEEEEEENS_4UTF8IcEES9_NS_12CrtAllocatorELj0EE6PrefixENS_4TypeE
00000000003d6cc0	ldp	x8, x9, [x19, #0x20]
00000000003d6cc4	add	x10, x8, #0x10
00000000003d6cc8	cmp	x10, x9
00000000003d6ccc	b.hi	0x3d6d00
00000000003d6cd0	add	x9, x8, #0x10
00000000003d6cd4	str	x9, [x19, #0x20]
00000000003d6cd8	str	xzr, [x8]
00000000003d6cdc	strb	wzr, [x8, #0x8]
00000000003d6ce0	ldr	x8, [x19]
00000000003d6ce4	ldr	x0, [x8]
00000000003d6ce8	mov	w1, #0x7b
00000000003d6cec	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003d6cf0	mov	w0, #0x1
00000000003d6cf4	ldp	x29, x30, [sp, #0x10]
00000000003d6cf8	ldp	x20, x19, [sp], #0x20
00000000003d6cfc	ret
00000000003d6d00	add	x0, x19, #0x8
00000000003d6d04	mov	w1, #0x1
00000000003d6d08	bl	__ZN9rapidjson8internal5StackINS_12CrtAllocatorEE6ExpandINS_6WriterINS_19BasicOStreamWrapperINSt3__113basic_ostreamIcNS7_11char_traitsIcEEEEEENS_4UTF8IcEESE_S2_Lj0EE5LevelEEEvm
00000000003d6d0c	ldr	x8, [x19, #0x20]
00000000003d6d10	b	0x3d6cd0
```

### `rapidjson::Writer<rapidjson::BasicOStreamWrapper<std::__1::basic_ostream<char, std::__1::char_traits<char>>>, rapidjson::UTF8<char>, rapidjson::UTF8<char>, rapidjson::CrtAllocator, 0u>::Prefix(rapidjson::Type)`

- **符号原名**：`__ZN9rapidjson6WriterINS_19BasicOStreamWrapperINSt3__113basic_ostreamIcNS2_11char_traitsIcEEEEEENS_4UTF8IcEES9_NS_12CrtAllocatorELj0EE6PrefixENS_4TypeE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
00000000003d705c	stp	x20, x19, [sp, #-0x20]!
00000000003d7060	stp	x29, x30, [sp, #0x10]
00000000003d7064	add	x29, sp, #0x10
00000000003d7068	ldp	x8, x19, [x0, #0x18]
00000000003d706c	cmp	x19, x8
00000000003d7070	b.eq	0x3d70bc
00000000003d7074	ldur	x8, [x19, #-0x10]
00000000003d7078	cbz	x8, 0x3d70a4
00000000003d707c	ldurb	w9, [x19, #-0x8]
00000000003d7080	ldr	x10, [x0]
00000000003d7084	tst	x8, #0x1
00000000003d7088	mov	w8, #0x3a
00000000003d708c	mov	w11, #0x2c
00000000003d7090	csel	w8, w11, w8, eq
00000000003d7094	cmp	w9, #0x0
00000000003d7098	csel	w1, w8, w11, eq
00000000003d709c	ldr	x0, [x10]
00000000003d70a0	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003d70a4	ldur	x8, [x19, #-0x10]
00000000003d70a8	add	x8, x8, #0x1
00000000003d70ac	stur	x8, [x19, #-0x10]
00000000003d70b0	ldp	x29, x30, [sp, #0x10]
00000000003d70b4	ldp	x20, x19, [sp], #0x20
00000000003d70b8	ret
00000000003d70bc	mov	w8, #0x1
00000000003d70c0	strb	w8, [x0, #0x3c]
00000000003d70c4	b	0x3d70b0
```

