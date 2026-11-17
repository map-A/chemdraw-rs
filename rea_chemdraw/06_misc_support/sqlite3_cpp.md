# 类反汇编规范：`sqlite3_cpp`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：138

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `sqlite3_cpp::lsqlException::~lsqlException()` | 1 | Trivial/Inline |
| `sqlite3_cpp::sequence::~sequence()` | 12 | Medium |
| `sqlite3_cpp::lsqlException::~lsqlException()` | 5 | Medium |
| `sqlite3_cpp::geometricMean(std::__1::vector<double, std::__1::allocator<double>> const&)` | 16 | Medium |
| `sqlite3_cpp::filterOutNulls(std::__1::vector<csGenericValue, std::__1::allocator<csGenericValue>> const&, std::__1::vector<double, std::__1::allocator<double>>&)` | 72 | Complex |
| `sqlite3_cpp::logisticalRescale(double, double, double)` | 10 | Medium |
| `sqlite3_cpp::database::database()` | 36 | Complex |
| `sqlite3_cpp::database::database()` | 1 | Trivial/Inline |
| `sqlite3_cpp::database::~database()` | 31 | Medium |
| `sqlite3_cpp::database::~database()` | 1 | Trivial/Inline |
| `sqlite3_cpp::database::~database()` | 5 | Medium |
| `sqlite3_cpp::database::cancel() const` | 2 | Trivial/Inline |
| `sqlite3_cpp::database::connect(char const*, bool, bool) const` | 463 | Complex |
| `sqlite3_cpp::database::set_busy_handler(boost::function<int (int)>) const` | 16 | Medium |
| `sqlite3_cpp::database::disconnect() const` | 11 | Medium |
| `sqlite3_cpp::database::isReadOnly() const` | 9 | Medium |
| `sqlite3_cpp::database::attach(char const*, char const*) const` | 10 | Medium |
| `sqlite3_cpp::database::executef(char const*, ...) const` | 38 | Complex |
| `sqlite3_cpp::database::detach(char const*) const` | 10 | Medium |
| `sqlite3_cpp::database::getFileName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 11 | Medium |
| `sqlite3_cpp::database::createSchema() const` | 45 | Complex |
| `sqlite3_cpp::command::command(sqlite3_cpp::database const&, char const*, int)` | 1 | Trivial/Inline |
| `sqlite3_cpp::command::execute_all()` | 21 | Medium |
| `sqlite3_cpp::reactionDatabase::getMuAndBeta(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, double&, double&)` | 51 | Complex |
| `sqlite3_cpp::reactionDatabase::connect(char const*, bool, bool)` | 189 | Complex |
| `sqlite3_cpp::query::query(sqlite3_cpp::database const&, char const*, int)` | 1 | Trivial/Inline |
| `sqlite3_cpp::query::begin()` | 10 | Medium |
| `sqlite3_cpp::query::column_count() const` | 2 | Trivial/Inline |
| `sqlite3_cpp::query::column_name(int) const` | 3 | Trivial/Inline |
| `sqlite3_cpp::reactionDatabase::disconnect()` | 17 | Medium |
| `sqlite3_cpp::reactionDatabase::getFileName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 103 | Complex |
| `sqlite3_cpp::reactionDatabase::schema() const` | 4 | Trivial/Inline |
| `sqlite3_cpp::reactionDatabase::getReactionCommand(sqlite3_cpp::reactionDatabase::role)` | 75 | Complex |
| `sqlite3_cpp::reactionDatabase::getStatistics(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, double&, double&, long long&)` | 106 | Complex |
| `sqlite3_cpp::statement::bind(int, char const*, bool)` | 20 | Medium |
| `sqlite3_cpp::reactionDatabase::getReactionQuery()` | 45 | Complex |
| `sqlite3_cpp::reactionDatabase::getReactionSubQuery()` | 45 | Complex |
| `sqlite3_cpp::reactionDatabase::getScreens(int, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, csGenericValue, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, csGenericValue>>>&) const` | 187 | Complex |
| `sqlite3_cpp::query::end()` | 3 | Trivial/Inline |
| `sqlite3_cpp::reactionDatabase::clearScreens(int)` | 120 | Complex |
| `sqlite3_cpp::statement::bind(int, int)` | 2 | Trivial/Inline |
| `sqlite3_cpp::command::execute()` | 58 | Complex |
| `sqlite3_cpp::statement::reset()` | 2 | Trivial/Inline |
| `sqlite3_cpp::reactionDatabase::setScreens(int, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const&)` | 254 | Complex |
| `sqlite3_cpp::transaction::transaction(sqlite3_cpp::database const&, bool, bool)` | 22 | Medium |
| `sqlite3_cpp::statement::bind(int, void const*, int, bool)` | 4 | Trivial/Inline |
| `sqlite3_cpp::transaction::commit()` | 60 | Complex |
| `sqlite3_cpp::transaction::~transaction()` | 1 | Trivial/Inline |
| `sqlite3_cpp::reactionDatabase::getAllScreens(std::__1::map<int, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, csGenericValue, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, csGenericValue>>>, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, csGenericValue, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, csGenericValue>>>>>>&) const` | 202 | Complex |
| `sqlite3_cpp::reactionDatabase::getAllKeys() const` | 127 | Complex |
| `sqlite3_cpp::reactionDatabase::getAllIDs(std::__1::vector<int, std::__1::allocator<int>>&) const` | 120 | Complex |
| `sqlite3_cpp::reactionDatabase::getReactionAttributesCommand(sqlite3_cpp::reactionDatabase::role)` | 75 | Complex |
| `sqlite3_cpp::reactionDatabase::mainTableType(int) const` | 75 | Complex |
| `sqlite3_cpp::reactionDatabase::mainTableField(int) const` | 98 | Complex |
| `sqlite3_cpp::reactionDatabase::mainTableFields() const` | 10 | Medium |
| `sqlite3_cpp::reactionDatabase::mainTableFieldCount() const` | 7 | Medium |
| `sqlite3_cpp::reactionDatabase::mainTableIndex(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 137 | Complex |
| `sqlite3_cpp::reactionDatabase::Delete(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, int)` | 61 | Complex |
| `sqlite3_cpp::reactionDatabase::AddOrUpdate(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, int, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, csGenericValue, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, csGenericValue>>> const&)` | 372 | Complex |
| `sqlite3_cpp::statement::bind(int)` | 2 | Trivial/Inline |
| `sqlite3_cpp::statement::bind(int, double)` | 2 | Trivial/Inline |
| `sqlite3_cpp::statement::bind(int, long long)` | 2 | Trivial/Inline |
| `sqlite3_cpp::reactionDatabase::populateRow(int)` | 286 | Complex |
| `sqlite3_cpp::query::rows::getTypeOf(int)` | 7 | Medium |
| `sqlite3_cpp::(anonymous namespace)::busy_handler_impl(void*, int)` | 1 | Trivial/Inline |
| `sqlite3_cpp::database::set_commit_handler(boost::function<int ()>) const` | 17 | Medium |
| `sqlite3_cpp::(anonymous namespace)::commit_hook_impl(void*)` | 1 | Trivial/Inline |
| `sqlite3_cpp::database::set_rollback_handler(boost::function<void ()>) const` | 17 | Medium |
| `sqlite3_cpp::(anonymous namespace)::rollback_hook_impl(void*)` | 1 | Trivial/Inline |
| `sqlite3_cpp::database::set_update_handler(boost::function<void (int, char const*, char const*, long long)>) const` | 17 | Medium |
| `sqlite3_cpp::(anonymous namespace)::update_hook_impl(void*, int, char const*, char const*, long long)` | 1 | Trivial/Inline |
| `sqlite3_cpp::database::last_insert_rowid() const` | 2 | Trivial/Inline |
| `sqlite3_cpp::database::error_code() const` | 2 | Trivial/Inline |
| `sqlite3_cpp::database::error_msg() const` | 2 | Trivial/Inline |
| `sqlite3_cpp::database::execute(char const*) const` | 5 | Medium |
| `sqlite3_cpp::database::set_busy_timeout(int) const` | 5 | Medium |
| `sqlite3_cpp::deadline::deadline(sqlite3_cpp::database const&, int)` | 47 | Complex |
| `sqlite3_cpp::deadline_impl::run()` | 29 | Medium |
| `sqlite3_cpp::deadline::deadline(sqlite3_cpp::database const&, int)` | 1 | Trivial/Inline |
| `sqlite3_cpp::deadline::~deadline()` | 12 | Medium |
| `sqlite3_cpp::deadline::~deadline()` | 1 | Trivial/Inline |
| `sqlite3_cpp::statement::statement(sqlite3_cpp::database const&, char const*, int)` | 27 | Medium |
| `sqlite3_cpp::statement::prepare(char const*)` | 13 | Medium |
| `sqlite3_cpp::statement::statement(sqlite3_cpp::database const&, char const*, int)` | 1 | Trivial/Inline |
| `sqlite3_cpp::statement::~statement()` | 10 | Medium |
| `sqlite3_cpp::statement::finish()` | 61 | Complex |
| `sqlite3_cpp::statement::~statement()` | 1 | Trivial/Inline |
| `sqlite3_cpp::statement::prepare_impl(char const*)` | 87 | Complex |
| `sqlite3_cpp::statement::finish_impl(sqlite3_stmt*)` | 2 | Trivial/Inline |
| `sqlite3_cpp::statement::step()` | 2 | Trivial/Inline |
| `sqlite3_cpp::statement::bind(int, sqlite3_cpp::null_type)` | 2 | Trivial/Inline |
| `sqlite3_cpp::statement::bind(char const*, int)` | 13 | Medium |
| `sqlite3_cpp::statement::bind(char const*, double)` | 15 | Medium |
| `sqlite3_cpp::statement::bind(char const*, long long)` | 13 | Medium |
| `sqlite3_cpp::statement::bind(char const*, char const*, bool)` | 23 | Medium |
| `sqlite3_cpp::statement::bind(char const*, void const*, int, bool)` | 20 | Medium |
| `sqlite3_cpp::statement::bind(char const*)` | 11 | Medium |
| `sqlite3_cpp::statement::bind(char const*, sqlite3_cpp::null_type)` | 11 | Medium |
| `sqlite3_cpp::command::bindstream::bindstream(sqlite3_cpp::command&, int)` | 3 | Trivial/Inline |
| `sqlite3_cpp::command::bindstream::bindstream(sqlite3_cpp::command&, int)` | 3 | Trivial/Inline |
| `sqlite3_cpp::command::command(sqlite3_cpp::database const&, char const*, int)` | 1 | Trivial/Inline |
| `sqlite3_cpp::command::binder(int)` | 2 | Trivial/Inline |
| `sqlite3_cpp::query::inferType(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 222 | Complex |
| `sqlite3_cpp::query::rows::resultstream::resultstream(sqlite3_cpp::query::rows*, int)` | 3 | Trivial/Inline |
| `sqlite3_cpp::query::rows::resultstream::resultstream(sqlite3_cpp::query::rows*, int)` | 3 | Trivial/Inline |
| `sqlite3_cpp::query::rows::rows(sqlite3_stmt*)` | 2 | Trivial/Inline |
| `sqlite3_cpp::query::rows::rows(sqlite3_stmt*)` | 2 | Trivial/Inline |
| `sqlite3_cpp::query::rows::data_count() const` | 2 | Trivial/Inline |
| `sqlite3_cpp::query::rows::value_type(int) const` | 10 | Medium |
| `sqlite3_cpp::query::rows::column_bytes(int) const` | 3 | Trivial/Inline |
| `sqlite3_cpp::query::rows::get(int, int) const` | 3 | Trivial/Inline |
| `sqlite3_cpp::query::rows::get(int, double) const` | 3 | Trivial/Inline |
| `sqlite3_cpp::query::rows::get(int, long long) const` | 3 | Trivial/Inline |
| `sqlite3_cpp::query::rows::get(int, char const*) const` | 3 | Trivial/Inline |
| `sqlite3_cpp::query::rows::get(int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>) const` | 21 | Medium |
| `sqlite3_cpp::query::rows::get(int, sqlite3_cpp::null_type) const` | 1 | Trivial/Inline |
| `sqlite3_cpp::query::rows::getter(int)` | 2 | Trivial/Inline |
| `sqlite3_cpp::query::query_iterator::query_iterator()` | 4 | Trivial/Inline |
| `sqlite3_cpp::query::query_iterator::query_iterator()` | 4 | Trivial/Inline |
| `sqlite3_cpp::query::query_iterator::query_iterator(sqlite3_cpp::query*)` | 63 | Complex |
| `sqlite3_cpp::query::query_iterator::query_iterator(sqlite3_cpp::query*)` | 1 | Trivial/Inline |
| `sqlite3_cpp::query::query_iterator::increment()` | 62 | Complex |
| `sqlite3_cpp::query::query_iterator::equal(sqlite3_cpp::query::query_iterator const&) const` | 5 | Medium |
| `sqlite3_cpp::query::query_iterator::dereference() const` | 3 | Trivial/Inline |
| `sqlite3_cpp::query::query(sqlite3_cpp::database const&, char const*, int)` | 1 | Trivial/Inline |
| `sqlite3_cpp::transaction::transaction(sqlite3_cpp::database const&, bool, bool)` | 22 | Medium |
| `sqlite3_cpp::transaction::~transaction()` | 69 | Complex |
| `sqlite3_cpp::transaction::rollback()` | 60 | Complex |
| `sqlite3_cpp::sequence::sequence(sqlite3_cpp::database&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int)` | 31 | Medium |
| `sqlite3_cpp::sequence::sequence(sqlite3_cpp::database&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int)` | 1 | Trivial/Inline |
| `sqlite3_cpp::sequence::getCurrent() const` | 202 | Complex |
| `sqlite3_cpp::query::rows::resultstream& sqlite3_cpp::query::rows::resultstream::operator>><std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 26 | Medium |
| `sqlite3_cpp::sequence::getNext() const` | 123 | Complex |
| `sqlite3_cpp::reactionDatabase::~reactionDatabase()` | 21 | Medium |
| `sqlite3_cpp::reactionDatabase::~reactionDatabase()` | 22 | Medium |
| `sqlite3_cpp::database::schema() const` | 4 | Trivial/Inline |
| `sqlite3_cpp::deadline_impl::deadline_impl()` | 31 | Medium |
| `sqlite3_cpp::deadline_impl::~deadline_impl()` | 32 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `sqlite3_cpp::database::connect(char const*, bool, bool) const`

- **符号原名**：`__ZNK11sqlite3_cpp8database7connectEPKcbb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：463 行

```asm
00000000002dccfc	stp	x28, x27, [sp, #-0x60]!
00000000002dcd00	stp	x26, x25, [sp, #0x10]
00000000002dcd04	stp	x24, x23, [sp, #0x20]
00000000002dcd08	stp	x22, x21, [sp, #0x30]
00000000002dcd0c	stp	x20, x19, [sp, #0x40]
00000000002dcd10	stp	x29, x30, [sp, #0x50]
00000000002dcd14	add	x29, sp, #0x50
00000000002dcd18	sub	sp, sp, #0x2a0
00000000002dcd1c	mov	x20, x3
00000000002dcd20	mov	x21, x2
00000000002dcd24	mov	x22, x1
00000000002dcd28	mov	x19, x0
00000000002dcd2c	adrp	x8, 1736 ; 0x9a4000
00000000002dcd30	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000002dcd34	ldr	x8, [x8]
00000000002dcd38	stur	x8, [x29, #-0x58]
00000000002dcd3c	adrp	x8, 1605 ; 0x921000
00000000002dcd40	add	x8, x8, #0xdb6 ; literal pool for: ":memory:"
00000000002dcd44	cmp	x1, #0x0
00000000002dcd48	csel	x1, x8, x1, eq
00000000002dcd4c	add	x0, sp, #0x40
00000000002dcd50	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002dcd54	ldr	x8, [x19]
00000000002dcd58	ldr	x8, [x8, #0x18]
00000000002dcd5c	mov	x0, x19
00000000002dcd60	blr	x8
00000000002dcd64	cbz	x22, 0x2dcd94
00000000002dcd68	ldrsb	w8, [sp, #0x57]
00000000002dcd6c	ldr	x9, [sp, #0x40]
00000000002dcd70	cmp	w8, #0x0
00000000002dcd74	add	x8, sp, #0x40
00000000002dcd78	csel	x0, x9, x8, lt
00000000002dcd7c	bl	__Z10FileExistsPKc
00000000002dcd80	mov	x22, x0
00000000002dcd84	ldrsb	w8, [sp, #0x57]
00000000002dcd88	tbnz	w8, #0x1f, 0x2dcdb0
00000000002dcd8c	add	x1, sp, #0x40
00000000002dcd90	b	0x2dcdb8
00000000002dcd94	mov	w8, #0x6
00000000002dcd98	mov	w9, #0x2
00000000002dcd9c	cmp	w20, #0x0
00000000002dcda0	csel	w8, w9, w8, ne
00000000002dcda4	cmp	w21, #0x0
00000000002dcda8	csinc	w21, w8, wzr, eq
00000000002dcdac	b	0x2dcf4c
00000000002dcdb0	ldr	x1, [sp, #0x40]
00000000002dcdb4	cbz	x1, 0x2dce78
00000000002dcdb8	add	x23, sp, #0x58
00000000002dcdbc	add	x0, sp, #0x58
00000000002dcdc0	mov	w2, #0x1e
00000000002dcdc4	bl	__ZNSt3__114basic_ofstreamIcNS_11char_traitsIcEEEC1EPKcj
00000000002dcdc8	add	x23, x23, #0x8
00000000002dcdcc	mov	x0, x23
00000000002dcdd0	bl	0x888ddc ; symbol stub for: __ZNSt3__113basic_filebufIcNS_11char_traitsIcEEE5closeEv
00000000002dcdd4	cbnz	x0, 0x2dcdf4
00000000002dcdd8	ldr	x8, [sp, #0x58]
00000000002dcddc	ldur	x8, [x8, #-0x18]
00000000002dcde0	add	x9, sp, #0x58
00000000002dcde4	add	x0, x9, x8
00000000002dcde8	ldr	w8, [x0, #0x20]
00000000002dcdec	orr	w1, w8, #0x4
00000000002dcdf0	bl	0x8891a8 ; symbol stub for: __ZNSt3__18ios_base5clearEj
00000000002dcdf4	ldr	x8, [sp, #0x58]
00000000002dcdf8	ldur	x8, [x8, #-0x18]
00000000002dcdfc	add	x25, sp, #0x58
00000000002dce00	add	x8, x25, x8
00000000002dce04	ldr	w8, [x8, #0x20]
00000000002dce08	mov	w9, #0x5
00000000002dce0c	tst	w8, w9
00000000002dce10	cset	w24, eq
00000000002dce14	adrp	x26, 1736 ; 0x9a4000
00000000002dce18	ldr	x26, [x26, #0xa00] ; literal pool symbol address: __ZTTNSt3__114basic_ofstreamIcNS_11char_traitsIcEEEE
00000000002dce1c	ldr	x8, [x26]
00000000002dce20	str	x8, [sp, #0x58]
00000000002dce24	ldr	x9, [x26, #0x18]
00000000002dce28	ldur	x8, [x8, #-0x18]
00000000002dce2c	str	x9, [x25, x8]
00000000002dce30	mov	x0, x23
00000000002dce34	bl	0x888df4 ; symbol stub for: __ZNSt3__113basic_filebufIcNS_11char_traitsIcEEED1Ev
00000000002dce38	add	x1, x26, #0x8
00000000002dce3c	add	x0, sp, #0x58
00000000002dce40	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000002dce44	add	x0, x25, #0x1a0
00000000002dce48	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000002dce4c	tbz	w22, #0x0, 0x2dce88
00000000002dce50	tbnz	w24, #0x0, 0x2dce58
00000000002dce54	tbz	w21, #0x0, 0x2dd128
00000000002dce58	mov	w8, #0x6
00000000002dce5c	mov	w9, #0x2
00000000002dce60	cmp	w20, #0x0
00000000002dce64	csel	w8, w9, w8, ne
00000000002dce68	cmp	w21, #0x0
00000000002dce6c	csinc	w21, w8, wzr, eq
00000000002dce70	tbz	w20, #0x0, 0x2dce94
00000000002dce74	b	0x2dcf4c
00000000002dce78	tbz	w22, #0x0, 0x2dce88
00000000002dce7c	mov	w24, #0x0
00000000002dce80	tbz	w24, #0x0, 0x2dce54
00000000002dce84	b	0x2dce58
00000000002dce88	cbnz	w20, 0x2dd1dc
00000000002dce8c	cbnz	w21, 0x2dd290
00000000002dce90	mov	w21, #0x6
00000000002dce94	ldrsb	w8, [sp, #0x57]
00000000002dce98	ldr	x9, [sp, #0x40]
00000000002dce9c	cmp	w8, #0x0
00000000002dcea0	add	x8, sp, #0x40
00000000002dcea4	csel	x1, x9, x8, lt
00000000002dcea8	add	x22, sp, #0x58
00000000002dceac	add	x0, sp, #0x58
00000000002dceb0	mov	w2, #0x8
00000000002dceb4	bl	__ZNSt3__114basic_ifstreamIcNS_11char_traitsIcEEEC1EPKcj
00000000002dceb8	ldr	x8, [sp, #0x58]
00000000002dcebc	ldur	x8, [x8, #-0x18]
00000000002dcec0	add	x8, x22, x8
00000000002dcec4	ldr	w23, [x8, #0x20]
00000000002dcec8	add	x22, x22, #0x10
00000000002dcecc	mov	x0, x22
00000000002dced0	bl	0x888ddc ; symbol stub for: __ZNSt3__113basic_filebufIcNS_11char_traitsIcEEE5closeEv
00000000002dced4	cbnz	x0, 0x2dcef4
00000000002dced8	ldr	x8, [sp, #0x58]
00000000002dcedc	ldur	x8, [x8, #-0x18]
00000000002dcee0	add	x9, sp, #0x58
00000000002dcee4	add	x0, x9, x8
00000000002dcee8	ldr	w8, [x0, #0x20]
00000000002dceec	orr	w1, w8, #0x4
00000000002dcef0	bl	0x8891a8 ; symbol stub for: __ZNSt3__18ios_base5clearEj
00000000002dcef4	cbnz	w23, 0x2dcf10
00000000002dcef8	ldrsb	w8, [sp, #0x57]
00000000002dcefc	ldr	x9, [sp, #0x40]
00000000002dcf00	cmp	w8, #0x0
00000000002dcf04	add	x8, sp, #0x40
00000000002dcf08	csel	x0, x9, x8, lt
00000000002dcf0c	bl	0x8898f8 ; symbol stub for: _remove
00000000002dcf10	adrp	x23, 1736 ; 0x9a4000
00000000002dcf14	ldr	x23, [x23, #0x9f8] ; literal pool symbol address: __ZTTNSt3__114basic_ifstreamIcNS_11char_traitsIcEEEE
00000000002dcf18	ldr	x8, [x23]
00000000002dcf1c	str	x8, [sp, #0x58]
00000000002dcf20	ldr	x9, [x23, #0x18]
00000000002dcf24	ldur	x8, [x8, #-0x18]
00000000002dcf28	add	x24, sp, #0x58
00000000002dcf2c	str	x9, [x24, x8]
00000000002dcf30	mov	x0, x22
00000000002dcf34	bl	0x888df4 ; symbol stub for: __ZNSt3__113basic_filebufIcNS_11char_traitsIcEEED1Ev
00000000002dcf38	add	x1, x23, #0x8
00000000002dcf3c	add	x0, sp, #0x58
00000000002dcf40	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
00000000002dcf44	add	x0, x24, #0x1a8
00000000002dcf48	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000002dcf4c	ldrsb	w8, [sp, #0x57]
00000000002dcf50	ldr	x9, [sp, #0x40]
00000000002dcf54	cmp	w8, #0x0
00000000002dcf58	add	x8, sp, #0x40
00000000002dcf5c	csel	x0, x9, x8, lt
00000000002dcf60	add	x22, x19, #0x8
00000000002dcf64	mov	x1, x22
00000000002dcf68	mov	x2, x21
00000000002dcf6c	mov	x3, #0x0
00000000002dcf70	bl	0x889ab4 ; symbol stub for: _sqlite3_open_v2
00000000002dcf74	mov	x21, x0
00000000002dcf78	cbnz	w0, 0x2dd038
00000000002dcf7c	adrp	x8, 1 ; 0x2dd000
00000000002dcf80	add	x8, x8, #0x478
00000000002dcf84	adrp	x9, 1736 ; 0x9a4000
00000000002dcf88	ldr	x9, [x9, #0xa98] ; literal pool symbol address: __ZZN5boost10function_nIiJiEE9assign_toIPFiiEEEvT_E13stored_vtable
00000000002dcf8c	orr	x9, x9, #0x1
00000000002dcf90	stp	x9, x8, [sp, #0x8]
00000000002dcf94	add	x21, x19, #0x10
00000000002dcf98	add	x1, sp, #0x8
00000000002dcf9c	mov	x0, x21
00000000002dcfa0	bl	__ZN5boost8functionIFiiEEaSERKS2_
00000000002dcfa4	ldr	x0, [x22]
00000000002dcfa8	ldr	x8, [x21]
00000000002dcfac	adrp	x9, 4 ; 0x2e0000
00000000002dcfb0	add	x9, x9, #0x698
00000000002dcfb4	cmp	x8, #0x0
00000000002dcfb8	csel	x1, xzr, x9, eq
00000000002dcfbc	mov	x2, x21
00000000002dcfc0	bl	0x8899ac ; symbol stub for: _sqlite3_busy_handler
00000000002dcfc4	add	x0, sp, #0x8
00000000002dcfc8	bl	__ZN5boost10function_nIiJiEED2Ev
00000000002dcfcc	tbz	w20, #0x0, 0x2dcfd8
00000000002dcfd0	mov	w19, #0x0
00000000002dcfd4	b	0x2dcfec
00000000002dcfd8	ldr	x8, [x19]
00000000002dcfdc	ldr	x8, [x8, #0x30]
00000000002dcfe0	mov	x0, x19
00000000002dcfe4	blr	x8
00000000002dcfe8	mov	x19, x0
00000000002dcfec	ldrsb	w8, [sp, #0x57]
00000000002dcff0	tbz	w8, #0x1f, 0x2dcffc
00000000002dcff4	ldr	x0, [sp, #0x40]
00000000002dcff8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002dcffc	ldur	x8, [x29, #-0x58]
00000000002dd000	adrp	x9, 1735 ; 0x9a4000
00000000002dd004	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000002dd008	ldr	x9, [x9]
00000000002dd00c	cmp	x9, x8
00000000002dd010	b.ne	0x2dd124
00000000002dd014	mov	x0, x19
00000000002dd018	add	sp, sp, #0x2a0
00000000002dd01c	ldp	x29, x30, [sp, #0x50]
00000000002dd020	ldp	x20, x19, [sp, #0x40]
00000000002dd024	ldp	x22, x21, [sp, #0x30]
00000000002dd028	ldp	x24, x23, [sp, #0x20]
00000000002dd02c	ldp	x26, x25, [sp, #0x10]
00000000002dd030	ldp	x28, x27, [sp], #0x60
00000000002dd034	ret
00000000002dd038	add	x0, sp, #0x58
00000000002dd03c	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000002dd040	adrp	x1, 1604 ; 0x921000
00000000002dd044	add	x1, x1, #0xe45 ; literal pool for: "can't connect to database '"
00000000002dd048	add	x0, sp, #0x58
00000000002dd04c	mov	w2, #0x1b
00000000002dd050	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002dd054	ldrb	w8, [sp, #0x57]
00000000002dd058	sxtb	w9, w8
00000000002dd05c	ldp	x10, x11, [sp, #0x40]
00000000002dd060	cmp	w9, #0x0
00000000002dd064	add	x9, sp, #0x40
00000000002dd068	csel	x1, x10, x9, lt
00000000002dd06c	csel	x2, x11, x8, lt
00000000002dd070	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002dd074	adrp	x1, 1592 ; 0x915000
00000000002dd078	add	x1, x1, #0x4b1 ; literal pool for: "'"
00000000002dd07c	mov	w2, #0x1
00000000002dd080	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002dd084	bl	__ZNSt3__14endlB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_
00000000002dd088	adrp	x1, 1604 ; 0x921000
00000000002dd08c	add	x1, x1, #0xe61 ; literal pool for: "reason: "
00000000002dd090	add	x0, sp, #0x58
00000000002dd094	mov	w2, #0x8
00000000002dd098	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002dd09c	mov	x19, x0
00000000002dd0a0	ldr	x0, [x22]
00000000002dd0a4	bl	0x889a78 ; symbol stub for: _sqlite3_errmsg
00000000002dd0a8	mov	x20, x0
00000000002dd0ac	bl	0x889ba4 ; symbol stub for: _strlen
00000000002dd0b0	mov	x2, x0
00000000002dd0b4	mov	x0, x19
00000000002dd0b8	mov	x1, x20
00000000002dd0bc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002dd0c0	bl	__ZNSt3__14endlB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_
00000000002dd0c4	mov	w0, #0x18
00000000002dd0c8	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000002dd0cc	mov	x20, x0
00000000002dd0d0	add	x8, sp, #0x58
00000000002dd0d4	add	x0, x8, #0x8
00000000002dd0d8	add	x8, sp, #0x28
00000000002dd0dc	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000002dd0e0	mov	w22, #0x1
; ... (truncated 213 instructions)
```

### `sqlite3_cpp::reactionDatabase::AddOrUpdate(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, int, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, csGenericValue, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, csGenericValue>>> const&)`

- **符号原名**：`__ZN11sqlite3_cpp16reactionDatabase11AddOrUpdateENSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEiRKNS1_3mapIS7_14csGenericValueNS1_4lessIS7_EENS5_INS1_4pairIKS7_S9_EEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：372 行

```asm
00000000002dfb0c	sub	sp, sp, #0xc0
00000000002dfb10	stp	x28, x27, [sp, #0x60]
00000000002dfb14	stp	x26, x25, [sp, #0x70]
00000000002dfb18	stp	x24, x23, [sp, #0x80]
00000000002dfb1c	stp	x22, x21, [sp, #0x90]
00000000002dfb20	stp	x20, x19, [sp, #0xa0]
00000000002dfb24	stp	x29, x30, [sp, #0xb0]
00000000002dfb28	add	x29, sp, #0xb0
00000000002dfb2c	mov	x20, x3
00000000002dfb30	mov	x22, x2
00000000002dfb34	mov	x19, x1
00000000002dfb38	mov	x21, x0
00000000002dfb3c	str	x0, [sp, #0x50]
00000000002dfb40	mov	w8, #0x1
00000000002dfb44	strb	w8, [sp, #0x58]
00000000002dfb48	ldr	x0, [x0, #0x8]
00000000002dfb4c	adrp	x1, 1603 ; 0x922000
00000000002dfb50	add	x1, x1, #0x888 ; literal pool for: "BEGIN"
00000000002dfb54	mov	x2, #0x0
00000000002dfb58	mov	x3, #0x0
00000000002dfb5c	mov	x4, #0x0
00000000002dfb60	bl	0x889a84 ; symbol stub for: _sqlite3_exec
00000000002dfb64	add	x0, x21, #0xd8
00000000002dfb68	mov	x23, x21
00000000002dfb6c	ldr	x1, [x23, #0xe0]!
00000000002dfb70	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4pairIddEEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
00000000002dfb74	str	x23, [x21, #0xd8]
00000000002dfb78	str	xzr, [x21, #0xe8]
00000000002dfb7c	str	xzr, [x23]
00000000002dfb80	ldr	x8, [x21]
00000000002dfb84	ldr	x9, [x8, #0x48]
00000000002dfb88	add	x8, sp, #0x40
00000000002dfb8c	mov	x0, x21
00000000002dfb90	mov	w1, #0x0
00000000002dfb94	blr	x9
00000000002dfb98	ldr	x8, [x21]
00000000002dfb9c	ldr	x9, [x8, #0x50]
00000000002dfba0	add	x8, sp, #0x30
00000000002dfba4	mov	x0, x21
00000000002dfba8	mov	w1, #0x0
00000000002dfbac	blr	x9
00000000002dfbb0	ldr	x8, [sp, #0x40]
00000000002dfbb4	ldr	x0, [x8, #0x18]
00000000002dfbb8	mov	w1, #0x1
00000000002dfbbc	mov	x2, x22
00000000002dfbc0	bl	0x889970 ; symbol stub for: _sqlite3_bind_int
00000000002dfbc4	ldr	x8, [sp, #0x30]
00000000002dfbc8	ldr	x0, [x8, #0x18]
00000000002dfbcc	mov	w1, #0x1
00000000002dfbd0	mov	x2, x22
00000000002dfbd4	bl	0x889970 ; symbol stub for: _sqlite3_bind_int
00000000002dfbd8	add	x8, sp, #0x18
00000000002dfbdc	add	x25, x8, #0x8
00000000002dfbe0	stp	xzr, xzr, [sp, #0x20]
00000000002dfbe4	str	x25, [sp, #0x18]
00000000002dfbe8	ldr	x27, [x20], #0x8
00000000002dfbec	cmp	x27, x20
00000000002dfbf0	b.eq	0x2dfd84
00000000002dfbf4	mov	x26, sp
00000000002dfbf8	add	x23, x27, #0x20
00000000002dfbfc	ldr	x8, [x21]
00000000002dfc00	ldr	x8, [x8, #0x70]
00000000002dfc04	mov	x0, x21
00000000002dfc08	mov	x1, x23
00000000002dfc0c	blr	x8
00000000002dfc10	mov	x22, x0
00000000002dfc14	mov	x24, x27
00000000002dfc18	ldr	w8, [x24, #0x38]!
00000000002dfc1c	cmp	w0, #0x1
00000000002dfc20	b.lt	0x2dfc44
00000000002dfc24	b.eq	0x2dfd4c
00000000002dfc28	cmp	w8, #0x6
00000000002dfc2c	b.ne	0x2dfc80
00000000002dfc30	ldr	x8, [sp, #0x40]
00000000002dfc34	ldr	x0, [x8, #0x18]
00000000002dfc38	mov	x1, x22
00000000002dfc3c	bl	0x889988 ; symbol stub for: _sqlite3_bind_null
00000000002dfc40	b	0x2dfd4c
00000000002dfc44	cmp	w8, #0x6
00000000002dfc48	b.eq	0x2dfd4c
00000000002dfc4c	cmp	w8, #0x5
00000000002dfc50	b.ne	0x2dfd3c
00000000002dfc54	mov	x8, sp
00000000002dfc58	mov	x0, x24
00000000002dfc5c	bl	__ZNK14csGenericValue11GetAsStringEv
00000000002dfc60	ldrsb	w8, [sp, #0x17]
00000000002dfc64	ldr	x9, [sp, #0x8]
00000000002dfc68	and	x10, x8, #0xff
00000000002dfc6c	cmp	w8, #0x0
00000000002dfc70	csel	x22, x9, x10, lt
00000000002dfc74	tbnz	w8, #0x1f, 0x2dfd30
00000000002dfc78	cbnz	x22, 0x2dfd3c
00000000002dfc7c	b	0x2dfd4c
00000000002dfc80	ldr	x8, [x21]
00000000002dfc84	ldr	x8, [x8, #0x88]
00000000002dfc88	mov	x0, x21
00000000002dfc8c	mov	x1, x22
00000000002dfc90	blr	x8
00000000002dfc94	cmp	w0, #0x5
00000000002dfc98	b.eq	0x2dfcd8
00000000002dfc9c	cmp	w0, #0x3
00000000002dfca0	b.eq	0x2dfcc0
00000000002dfca4	cbnz	w0, 0x2dffbc
00000000002dfca8	ldr	x8, [sp, #0x40]
00000000002dfcac	ldr	d0, [x27, #0x40]
00000000002dfcb0	ldr	x0, [x8, #0x18]
00000000002dfcb4	mov	x1, x22
00000000002dfcb8	bl	0x889964 ; symbol stub for: _sqlite3_bind_double
00000000002dfcbc	b	0x2dfd4c
00000000002dfcc0	ldr	x8, [sp, #0x40]
00000000002dfcc4	ldr	x2, [x27, #0x40]
00000000002dfcc8	ldr	x0, [x8, #0x18]
00000000002dfccc	mov	x1, x22
00000000002dfcd0	bl	0x88997c ; symbol stub for: _sqlite3_bind_int64
00000000002dfcd4	b	0x2dfd4c
00000000002dfcd8	mov	x8, sp
00000000002dfcdc	mov	x0, x24
00000000002dfce0	bl	__ZNK14csGenericValue11GetAsStringEv
00000000002dfce4	ldr	x8, [sp, #0x40]
00000000002dfce8	ldrsb	w9, [sp, #0x17]
00000000002dfcec	ldr	x10, [sp]
00000000002dfcf0	cmp	w9, #0x0
00000000002dfcf4	csel	x23, x10, x26, lt
00000000002dfcf8	ldr	x24, [x8, #0x18]
00000000002dfcfc	mov	x0, x23
00000000002dfd00	bl	0x889ba4 ; symbol stub for: _strlen
00000000002dfd04	mov	x3, x0
00000000002dfd08	mov	x0, x24
00000000002dfd0c	mov	x1, x22
00000000002dfd10	mov	x2, x23
00000000002dfd14	mov	x4, #-0x1
00000000002dfd18	bl	0x8899a0 ; symbol stub for: _sqlite3_bind_text
00000000002dfd1c	ldrsb	w8, [sp, #0x17]
00000000002dfd20	tbz	w8, #0x1f, 0x2dfd4c
00000000002dfd24	ldr	x0, [sp]
00000000002dfd28	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002dfd2c	b	0x2dfd4c
00000000002dfd30	ldr	x0, [sp]
00000000002dfd34	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002dfd38	cbz	x22, 0x2dfd4c
00000000002dfd3c	add	x0, sp, #0x18
00000000002dfd40	mov	x1, x23
00000000002dfd44	mov	x2, x23
00000000002dfd48	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE14csGenericValueEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JRKNS_4pairIKS7_S8_EEEEENSH_INS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
00000000002dfd4c	ldr	x9, [x27, #0x8]
00000000002dfd50	cbz	x9, 0x2dfd64
00000000002dfd54	mov	x8, x9
00000000002dfd58	ldr	x9, [x9]
00000000002dfd5c	cbnz	x9, 0x2dfd54
00000000002dfd60	b	0x2dfd78
00000000002dfd64	ldr	x8, [x27, #0x10]
00000000002dfd68	ldr	x9, [x8]
00000000002dfd6c	cmp	x9, x27
00000000002dfd70	mov	x27, x8
00000000002dfd74	b.ne	0x2dfd64
00000000002dfd78	mov	x27, x8
00000000002dfd7c	cmp	x8, x20
00000000002dfd80	b.ne	0x2dfbf8
00000000002dfd84	ldr	x0, [sp, #0x40]
00000000002dfd88	bl	__ZN11sqlite3_cpp7command7executeEv
00000000002dfd8c	ldr	x8, [sp, #0x40]
00000000002dfd90	ldr	x0, [x8, #0x18]
00000000002dfd94	bl	0x889acc ; symbol stub for: _sqlite3_reset
00000000002dfd98	ldrsb	w8, [x19, #0x17]
00000000002dfd9c	tbnz	w8, #0x1f, 0x2dfdac
00000000002dfda0	and	x8, x8, #0xff
00000000002dfda4	cbnz	x8, 0x2dfdb4
00000000002dfda8	b	0x2dfe1c
00000000002dfdac	ldr	x8, [x19, #0x8]
00000000002dfdb0	cbz	x8, 0x2dfe1c
00000000002dfdb4	ldr	x8, [sp, #0x30]
00000000002dfdb8	ldr	x0, [x8, #0x18]
00000000002dfdbc	adrp	x2, 1603 ; 0x922000
00000000002dfdc0	add	x2, x2, #0x871 ; literal pool for: "userId"
00000000002dfdc4	mov	w1, #0x2
00000000002dfdc8	mov	w3, #0x6
00000000002dfdcc	mov	x4, #-0x1
00000000002dfdd0	bl	0x8899a0 ; symbol stub for: _sqlite3_bind_text
00000000002dfdd4	ldr	x8, [sp, #0x30]
00000000002dfdd8	ldrsb	w9, [x19, #0x17]
00000000002dfddc	tbz	w9, #0x1f, 0x2dfde4
00000000002dfde0	ldr	x19, [x19]
00000000002dfde4	ldr	x20, [x8, #0x18]
00000000002dfde8	mov	x0, x19
00000000002dfdec	bl	0x889ba4 ; symbol stub for: _strlen
00000000002dfdf0	mov	x3, x0
00000000002dfdf4	mov	x0, x20
00000000002dfdf8	mov	w1, #0x3
00000000002dfdfc	mov	x2, x19
00000000002dfe00	mov	x4, #-0x1
00000000002dfe04	bl	0x8899a0 ; symbol stub for: _sqlite3_bind_text
00000000002dfe08	ldr	x0, [sp, #0x30]
00000000002dfe0c	bl	__ZN11sqlite3_cpp7command7executeEv
00000000002dfe10	ldr	x8, [sp, #0x30]
00000000002dfe14	ldr	x0, [x8, #0x18]
00000000002dfe18	bl	0x889acc ; symbol stub for: _sqlite3_reset
00000000002dfe1c	ldr	x23, [sp, #0x18]
00000000002dfe20	cmp	x23, x25
00000000002dfe24	b.eq	0x2dff70
00000000002dfe28	adrp	x21, 1665 ; 0x960000
00000000002dfe2c	add	x21, x21, #0xef8
00000000002dfe30	mov	x22, sp
00000000002dfe34	add	x19, x23, #0x20
00000000002dfe38	ldrsb	w8, [x23, #0x37]
00000000002dfe3c	tbz	w8, #0x1f, 0x2dfe44
00000000002dfe40	ldr	x19, [x19]
00000000002dfe44	ldr	x8, [sp, #0x30]
00000000002dfe48	ldr	x20, [x8, #0x18]
00000000002dfe4c	mov	x0, x19
00000000002dfe50	bl	0x889ba4 ; symbol stub for: _strlen
00000000002dfe54	mov	x3, x0
00000000002dfe58	mov	x0, x20
00000000002dfe5c	mov	w1, #0x2
00000000002dfe60	mov	x2, x19
00000000002dfe64	mov	x4, #-0x1
00000000002dfe68	bl	0x8899a0 ; symbol stub for: _sqlite3_bind_text
00000000002dfe6c	mov	x9, x23
00000000002dfe70	ldr	w8, [x9, #0x38]!
00000000002dfe74	cmp	w8, #0x6
00000000002dfe78	b.hi	0x2dff24
00000000002dfe7c	adr	x10, #16
00000000002dfe80	ldrb	w11, [x21, x8]
00000000002dfe84	add	x10, x10, x11, lsl #2
00000000002dfe88	br	x10
00000000002dfe8c	ldr	x8, [sp, #0x30]
00000000002dfe90	ldr	x2, [x23, #0x40]
00000000002dfe94	ldr	x0, [x8, #0x18]
00000000002dfe98	mov	w1, #0x3
00000000002dfe9c	bl	0x88997c ; symbol stub for: _sqlite3_bind_int64
00000000002dfea0	b	0x2dff24
00000000002dfea4	ldr	x8, [sp, #0x30]
00000000002dfea8	ldr	d0, [x23, #0x40]
00000000002dfeac	ldr	x0, [x8, #0x18]
00000000002dfeb0	mov	w1, #0x3
00000000002dfeb4	bl	0x889964 ; symbol stub for: _sqlite3_bind_double
00000000002dfeb8	b	0x2dff24
00000000002dfebc	mov	x8, sp
00000000002dfec0	mov	x0, x9
00000000002dfec4	bl	__ZNK14csGenericValue11GetAsStringEv
00000000002dfec8	ldr	x8, [sp, #0x30]
00000000002dfecc	ldrsb	w9, [sp, #0x17]
00000000002dfed0	ldr	x10, [sp]
00000000002dfed4	cmp	w9, #0x0
00000000002dfed8	csel	x19, x10, x22, lt
00000000002dfedc	ldr	x20, [x8, #0x18]
00000000002dfee0	mov	x0, x19
00000000002dfee4	bl	0x889ba4 ; symbol stub for: _strlen
00000000002dfee8	mov	x3, x0
00000000002dfeec	mov	x0, x20
00000000002dfef0	mov	w1, #0x3
; ... (truncated 122 instructions)
```

### `sqlite3_cpp::reactionDatabase::populateRow(int)`

- **符号原名**：`__ZN11sqlite3_cpp16reactionDatabase11populateRowEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：286 行

```asm
00000000002e00f4	sub	sp, sp, #0xe0
00000000002e00f8	stp	d9, d8, [sp, #0x70]
00000000002e00fc	stp	x28, x27, [sp, #0x80]
00000000002e0100	stp	x26, x25, [sp, #0x90]
00000000002e0104	stp	x24, x23, [sp, #0xa0]
00000000002e0108	stp	x22, x21, [sp, #0xb0]
00000000002e010c	stp	x20, x19, [sp, #0xc0]
00000000002e0110	stp	x29, x30, [sp, #0xd0]
00000000002e0114	add	x29, sp, #0xd0
00000000002e0118	mov	x21, x1
00000000002e011c	mov	x20, x0
00000000002e0120	mov	x19, x8
00000000002e0124	ldr	x8, [x0]
00000000002e0128	ldr	x9, [x8, #0x58]
00000000002e012c	add	x8, sp, #0x50
00000000002e0130	blr	x9
00000000002e0134	ldr	x8, [x20]
00000000002e0138	ldr	x9, [x8, #0x60]
00000000002e013c	add	x8, sp, #0x40
00000000002e0140	mov	x0, x20
00000000002e0144	blr	x9
00000000002e0148	ldr	x8, [sp, #0x50]
00000000002e014c	ldr	x0, [x8, #0x18]
00000000002e0150	mov	w1, #0x1
00000000002e0154	mov	x2, x21
00000000002e0158	bl	0x889970 ; symbol stub for: _sqlite3_bind_int
00000000002e015c	ldr	x8, [sp, #0x40]
00000000002e0160	ldr	x0, [x8, #0x18]
00000000002e0164	mov	w1, #0x1
00000000002e0168	mov	x2, x21
00000000002e016c	bl	0x889970 ; symbol stub for: _sqlite3_bind_int
00000000002e0170	str	xzr, [x19, #0x10]
00000000002e0174	mov	x8, x19
00000000002e0178	str	xzr, [x8, #0x8]!
00000000002e017c	str	x8, [x19]
00000000002e0180	str	w21, [x19, #0x18]
00000000002e0184	ldr	x1, [sp, #0x50]
00000000002e0188	add	x0, sp, #0x18
00000000002e018c	bl	__ZN11sqlite3_cpp5query14query_iteratorC2EPS0_
00000000002e0190	ldr	w8, [sp, #0x20]
00000000002e0194	cmp	w8, #0x65
00000000002e0198	b.ne	0x2e01d8
00000000002e019c	add	x8, sp, #0x40
00000000002e01a0	add	x0, x8, #0x8
00000000002e01a4	bl	__ZN5boost6detail12shared_countD2Ev
00000000002e01a8	add	x8, sp, #0x50
00000000002e01ac	add	x0, x8, #0x8
00000000002e01b0	bl	__ZN5boost6detail12shared_countD2Ev
00000000002e01b4	ldp	x29, x30, [sp, #0xd0]
00000000002e01b8	ldp	x20, x19, [sp, #0xc0]
00000000002e01bc	ldp	x22, x21, [sp, #0xb0]
00000000002e01c0	ldp	x24, x23, [sp, #0xa0]
00000000002e01c4	ldp	x26, x25, [sp, #0x90]
00000000002e01c8	ldp	x28, x27, [sp, #0x80]
00000000002e01cc	ldp	d9, d8, [sp, #0x70]
00000000002e01d0	add	sp, sp, #0xe0
00000000002e01d4	ret
00000000002e01d8	ldr	x24, [sp, #0x18]
00000000002e01dc	ldr	x1, [sp, #0x40]
00000000002e01e0	add	x0, sp, #0x18
00000000002e01e4	bl	__ZN11sqlite3_cpp5query14query_iteratorC2EPS0_
00000000002e01e8	mov	w21, #0x0
00000000002e01ec	ldp	x8, x9, [sp, #0x18]
00000000002e01f0	stp	x8, x9, [sp, #0x30]
00000000002e01f4	mov	w26, #0x3
00000000002e01f8	add	x27, sp, #0x8
00000000002e01fc	mov	w28, #0x6
00000000002e0200	adrp	x22, 1732 ; 0x9a4000
00000000002e0204	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002e0208	adrp	x25, 1664 ; 0x960000
00000000002e020c	add	x25, x25, #0xf04
00000000002e0210	ldr	x8, [x20]
00000000002e0214	ldr	x8, [x8, #0x90]
00000000002e0218	mov	x0, x20
00000000002e021c	blr	x8
00000000002e0220	add	w23, w21, #0x1
00000000002e0224	cmp	w23, w0
00000000002e0228	b.ge	0x2e0358
00000000002e022c	ldr	x0, [x24, #0x18]
00000000002e0230	mov	x1, x21
00000000002e0234	bl	0x889a3c ; symbol stub for: _sqlite3_column_value
00000000002e0238	bl	0x889afc ; symbol stub for: _sqlite3_value_type
00000000002e023c	cmp	w0, #0x5
00000000002e0240	b.eq	0x2e0350
00000000002e0244	ldr	x0, [x24, #0x18]
00000000002e0248	mov	x1, x21
00000000002e024c	bl	0x889a18 ; symbol stub for: _sqlite3_column_name
00000000002e0250	mov	x1, x0
00000000002e0254	add	x0, sp, #0x18
00000000002e0258	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002e025c	str	w26, [sp, #0x8]
00000000002e0260	str	xzr, [sp, #0x10]
00000000002e0264	ldr	x8, [x20]
00000000002e0268	ldr	x8, [x8, #0x88]
00000000002e026c	mov	x0, x20
00000000002e0270	mov	x1, x23
00000000002e0274	blr	x8
00000000002e0278	mov	x23, x0
00000000002e027c	add	x0, sp, #0x8
00000000002e0280	bl	__ZN14csGenericValue12PurgeCharBufEv
00000000002e0284	str	w28, [sp, #0x8]
00000000002e0288	cmp	w23, #0x6
00000000002e028c	b.hi	0x2e0304
00000000002e0290	mov	w8, w23
00000000002e0294	adr	x9, #16
00000000002e0298	ldrb	w10, [x25, x8]
00000000002e029c	add	x9, x9, x10, lsl #2
00000000002e02a0	br	x9
00000000002e02a4	ldr	x0, [x24, #0x18]
00000000002e02a8	mov	x1, x21
00000000002e02ac	bl	0x889a0c ; symbol stub for: _sqlite3_column_int64
00000000002e02b0	mov	x23, x0
00000000002e02b4	add	x0, sp, #0x8
00000000002e02b8	bl	__ZN14csGenericValue12PurgeCharBufEv
00000000002e02bc	str	w26, [sp, #0x8]
00000000002e02c0	str	x23, [sp, #0x10]
00000000002e02c4	b	0x2e0304
00000000002e02c8	ldr	x0, [x24, #0x18]
00000000002e02cc	mov	x1, x21
00000000002e02d0	bl	0x8899f4 ; symbol stub for: _sqlite3_column_double
00000000002e02d4	fmov	d8, d0
00000000002e02d8	add	x0, sp, #0x8
00000000002e02dc	bl	__ZN14csGenericValue12PurgeCharBufEv
00000000002e02e0	str	wzr, [sp, #0x8]
00000000002e02e4	str	d8, [sp, #0x10]
00000000002e02e8	b	0x2e0304
00000000002e02ec	ldr	x0, [x24, #0x18]
00000000002e02f0	mov	x1, x21
00000000002e02f4	bl	0x889a24 ; symbol stub for: _sqlite3_column_text
00000000002e02f8	mov	x1, x0
00000000002e02fc	add	x0, sp, #0x8
00000000002e0300	bl	__ZN14csGenericValue11SetAsStringEPKc
00000000002e0304	add	x8, sp, #0x18
00000000002e0308	str	x8, [sp, #0x68]
00000000002e030c	add	x1, sp, #0x18
00000000002e0310	add	x3, sp, #0x68
00000000002e0314	add	x4, sp, #0x60
00000000002e0318	mov	x0, x19
00000000002e031c	mov	x2, x22
00000000002e0320	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE14csGenericValueEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
00000000002e0324	add	x0, x0, #0x38
00000000002e0328	cmp	x27, x0
00000000002e032c	b.eq	0x2e0338
00000000002e0330	add	x1, sp, #0x8
00000000002e0334	bl	__ZN14csGenericValue4CopyERKS_
00000000002e0338	add	x0, sp, #0x8
00000000002e033c	bl	__ZN14csGenericValue12PurgeCharBufEv
00000000002e0340	ldrsb	w8, [sp, #0x2f]
00000000002e0344	tbz	w8, #0x1f, 0x2e0350
00000000002e0348	ldr	x0, [sp, #0x18]
00000000002e034c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002e0350	add	w21, w21, #0x1
00000000002e0354	b	0x2e0210
00000000002e0358	add	x22, sp, #0x18
00000000002e035c	adrp	x23, 1813 ; 0x9f5000
00000000002e0360	add	x23, x23, #0x638
00000000002e0364	mov	w24, #0x3
00000000002e0368	add	x25, sp, #0x8
00000000002e036c	mov	w26, #0x6
00000000002e0370	adrp	x20, 1732 ; 0x9a4000
00000000002e0374	ldr	x20, [x20, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002e0378	adrp	x27, 1664 ; 0x960000
00000000002e037c	add	x27, x27, #0xeff
00000000002e0380	ldr	w8, [sp, #0x38]
00000000002e0384	cmp	w8, #0x65
00000000002e0388	b.eq	0x2e019c
00000000002e038c	ldr	x21, [sp, #0x30]
00000000002e0390	ldr	x0, [x21, #0x18]
00000000002e0394	mov	w1, #0x2
00000000002e0398	bl	0x889a24 ; symbol stub for: _sqlite3_column_text
00000000002e039c	mov	x1, x0
00000000002e03a0	add	x0, sp, #0x18
00000000002e03a4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002e03a8	ldrsb	w8, [sp, #0x2f]
00000000002e03ac	ldr	x9, [sp, #0x18]
00000000002e03b0	cmp	w8, #0x0
00000000002e03b4	csel	x0, x9, x22, lt
00000000002e03b8	ldrsb	w8, [x23, #0x17]
00000000002e03bc	ldr	x9, [x23]
00000000002e03c0	cmp	w8, #0x0
00000000002e03c4	csel	x1, x9, x23, lt
00000000002e03c8	mov	w2, #0x1
00000000002e03cc	bl	__ZN2cs14str_startsWithEPKcS1_NS_11csMatchCaseE
00000000002e03d0	tbnz	w0, #0x0, 0x2e04b0
00000000002e03d4	str	w24, [sp, #0x8]
00000000002e03d8	str	xzr, [sp, #0x10]
00000000002e03dc	add	x0, sp, #0x8
00000000002e03e0	bl	__ZN14csGenericValue12PurgeCharBufEv
00000000002e03e4	str	w26, [sp, #0x8]
00000000002e03e8	ldr	x0, [x21, #0x18]
00000000002e03ec	mov	w1, #0x3
00000000002e03f0	bl	0x889a3c ; symbol stub for: _sqlite3_column_value
00000000002e03f4	bl	0x889afc ; symbol stub for: _sqlite3_value_type
00000000002e03f8	sub	w8, w0, #0x1
00000000002e03fc	cmp	w8, #0x4
00000000002e0400	b.hi	0x2e0478
00000000002e0404	adr	x9, #16
00000000002e0408	ldrb	w10, [x27, x8]
00000000002e040c	add	x9, x9, x10, lsl #2
00000000002e0410	br	x9
00000000002e0414	ldr	x0, [x21, #0x18]
00000000002e0418	mov	w1, #0x3
00000000002e041c	bl	0x889a24 ; symbol stub for: _sqlite3_column_text
00000000002e0420	mov	x1, x0
00000000002e0424	add	x0, sp, #0x8
00000000002e0428	bl	__ZN14csGenericValue11SetAsStringEPKc
00000000002e042c	b	0x2e0478
00000000002e0430	ldr	x0, [x21, #0x18]
00000000002e0434	mov	w1, #0x3
00000000002e0438	bl	0x889a00 ; symbol stub for: _sqlite3_column_int
00000000002e043c	mov	x21, x0
00000000002e0440	add	x0, sp, #0x8
00000000002e0444	bl	__ZN14csGenericValue12PurgeCharBufEv
00000000002e0448	str	w24, [sp, #0x8]
00000000002e044c	sxtw	x8, w21
00000000002e0450	str	x8, [sp, #0x10]
00000000002e0454	b	0x2e0478
00000000002e0458	ldr	x0, [x21, #0x18]
00000000002e045c	mov	w1, #0x3
00000000002e0460	bl	0x8899f4 ; symbol stub for: _sqlite3_column_double
00000000002e0464	fmov	d8, d0
00000000002e0468	add	x0, sp, #0x8
00000000002e046c	bl	__ZN14csGenericValue12PurgeCharBufEv
00000000002e0470	str	wzr, [sp, #0x8]
00000000002e0474	str	d8, [sp, #0x10]
00000000002e0478	str	x22, [sp, #0x68]
00000000002e047c	add	x1, sp, #0x18
00000000002e0480	add	x3, sp, #0x68
00000000002e0484	add	x4, sp, #0x60
00000000002e0488	mov	x0, x19
00000000002e048c	mov	x2, x20
00000000002e0490	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE14csGenericValueEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
00000000002e0494	add	x0, x0, #0x38
00000000002e0498	cmp	x25, x0
00000000002e049c	b.eq	0x2e04a8
00000000002e04a0	add	x1, sp, #0x8
00000000002e04a4	bl	__ZN14csGenericValue4CopyERKS_
00000000002e04a8	add	x0, sp, #0x8
00000000002e04ac	bl	__ZN14csGenericValue12PurgeCharBufEv
00000000002e04b0	ldrsb	w8, [sp, #0x2f]
00000000002e04b4	tbz	w8, #0x1f, 0x2e04c0
00000000002e04b8	ldr	x0, [sp, #0x18]
00000000002e04bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002e04c0	add	x0, sp, #0x30
00000000002e04c4	bl	__ZN11sqlite3_cpp5query14query_iterator9incrementEv
00000000002e04c8	b	0x2e0380
00000000002e04cc	b	0x2e053c
00000000002e04d0	b	0x2e053c
00000000002e04d4	mov	x20, x0
00000000002e04d8	b	0x2e0558
; ... (truncated 36 instructions)
```

### `sqlite3_cpp::reactionDatabase::setScreens(int, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const&)`

- **符号原名**：`__ZN11sqlite3_cpp16reactionDatabase10setScreensEiRKNSt3__16vectorINS1_12basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEENS6_IS8_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：254 行

```asm
00000000002de778	sub	sp, sp, #0x1b0
00000000002de77c	stp	x28, x27, [sp, #0x150]
00000000002de780	stp	x26, x25, [sp, #0x160]
00000000002de784	stp	x24, x23, [sp, #0x170]
00000000002de788	stp	x22, x21, [sp, #0x180]
00000000002de78c	stp	x20, x19, [sp, #0x190]
00000000002de790	stp	x29, x30, [sp, #0x1a0]
00000000002de794	add	x29, sp, #0x1a0
00000000002de798	mov	x20, x2
00000000002de79c	mov	x21, x1
00000000002de7a0	mov	x22, x0
00000000002de7a4	add	x0, sp, #0x40
00000000002de7a8	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000002de7ac	adrp	x1, 1604 ; 0x922000
00000000002de7b0	add	x1, x1, #0x675 ; literal pool for: "INSERT INTO ReactionAttributes(reactionId, key, value) VALUES(?,?,?);"
00000000002de7b4	add	x0, sp, #0x40
00000000002de7b8	mov	w2, #0x45
00000000002de7bc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002de7c0	mov	w0, #0x28
00000000002de7c4	bl	0x889298 ; symbol stub for: __Znwm
00000000002de7c8	mov	x23, x0
00000000002de7cc	add	x8, sp, #0x40
00000000002de7d0	add	x19, x8, #0x8
00000000002de7d4	add	x24, sp, #0x18
00000000002de7d8	add	x8, sp, #0x18
00000000002de7dc	mov	x0, x19
00000000002de7e0	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000002de7e4	ldrsb	w8, [sp, #0x2f]
00000000002de7e8	ldr	x9, [sp, #0x18]
00000000002de7ec	cmp	w8, #0x0
00000000002de7f0	csel	x2, x9, x24, lt
00000000002de7f4	mov	w24, #0x1
00000000002de7f8	mov	x0, x23
00000000002de7fc	mov	x1, x22
00000000002de800	mov	w3, #-0x1
00000000002de804	bl	__ZN11sqlite3_cpp9statementC2ERKNS_8databaseEPKci
00000000002de808	mov	w24, #0x0
00000000002de80c	add	x0, sp, #0x30
00000000002de810	mov	x1, x23
00000000002de814	bl	__ZN5boost10shared_ptrIN11sqlite3_cpp7commandEEC2IS2_EEPT_
00000000002de818	ldrsb	w8, [sp, #0x2f]
00000000002de81c	tbz	w8, #0x1f, 0x2de828
00000000002de820	ldr	x0, [sp, #0x18]
00000000002de824	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002de828	ldr	x8, [sp, #0x30]
00000000002de82c	ldr	x0, [x8, #0x18]
00000000002de830	mov	w1, #0x1
00000000002de834	mov	x2, x21
00000000002de838	bl	0x889970 ; symbol stub for: _sqlite3_bind_int
00000000002de83c	ldp	x24, x23, [x20]
00000000002de840	str	x22, [sp, #0x8]
00000000002de844	strb	wzr, [sp, #0x10]
00000000002de848	ldr	x0, [x22, #0x8]
00000000002de84c	adrp	x1, 1604 ; 0x922000
00000000002de850	add	x1, x1, #0x888 ; literal pool for: "BEGIN"
00000000002de854	mov	x2, #0x0
00000000002de858	mov	x3, #0x0
00000000002de85c	mov	x4, #0x0
00000000002de860	bl	0x889a84 ; symbol stub for: _sqlite3_exec
00000000002de864	ldr	x8, [x22]
00000000002de868	ldr	x8, [x8, #0xe0]
00000000002de86c	mov	x0, x22
00000000002de870	mov	x1, x21
00000000002de874	blr	x8
00000000002de878	cmp	x23, x24
00000000002de87c	b.eq	0x2dea24
00000000002de880	mov	x27, #0x0
00000000002de884	mov	x21, #0x0
00000000002de888	sub	x8, x23, x24
00000000002de88c	mov	x9, #-0x5555555555555556
00000000002de890	movk	x9, #0xaaab
00000000002de894	movk	x9, #0x2aaa, lsl #48
00000000002de898	smulh	x8, x8, x9
00000000002de89c	asr	x9, x8, #2
00000000002de8a0	add	x8, x9, x8, lsr #63
00000000002de8a4	add	x9, sp, #0x40
00000000002de8a8	add	x22, x9, #0x48
00000000002de8ac	cmp	x8, #0x1
00000000002de8b0	csinc	x28, x8, xzr, hi
00000000002de8b4	adrp	x23, 1815 ; 0x9f5000
00000000002de8b8	add	x23, x23, #0x638
00000000002de8bc	adrp	x24, 1734 ; 0x9a4000
00000000002de8c0	ldr	x24, [x24, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000002de8c4	add	x0, sp, #0x18
00000000002de8c8	adrp	x1, 1591 ; 0x915000
00000000002de8cc	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000002de8d0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002de8d4	add	x1, sp, #0x18
00000000002de8d8	mov	x0, x22
00000000002de8dc	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002de8e0	mov	x0, x19
00000000002de8e4	bl	__ZNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE15__init_buf_ptrsB8ue170006Ev
00000000002de8e8	ldrsb	w8, [sp, #0x2f]
00000000002de8ec	tbz	w8, #0x1f, 0x2de8f8
00000000002de8f0	ldr	x0, [sp, #0x18]
00000000002de8f4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002de8f8	ldrb	w8, [x23, #0x17]
00000000002de8fc	sxtb	w9, w8
00000000002de900	ldp	x10, x11, [x23]
00000000002de904	cmp	w9, #0x0
00000000002de908	csel	x1, x10, x23, lt
00000000002de90c	csel	x2, x11, x8, lt
00000000002de910	add	x0, sp, #0x40
00000000002de914	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002de918	add	x21, x21, #0x1
00000000002de91c	mov	x1, x21
00000000002de920	bl	0x888fa4 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
00000000002de924	mov	x25, x0
00000000002de928	ldr	x8, [x0]
00000000002de92c	ldur	x8, [x8, #-0x18]
00000000002de930	add	x0, x0, x8
00000000002de934	add	x8, sp, #0x18
00000000002de938	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000002de93c	add	x0, sp, #0x18
00000000002de940	mov	x1, x24
00000000002de944	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000002de948	ldr	x8, [x0]
00000000002de94c	ldr	x8, [x8, #0x38]
00000000002de950	mov	w1, #0xa
00000000002de954	blr	x8
00000000002de958	mov	x26, x0
00000000002de95c	add	x0, sp, #0x18
00000000002de960	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002de964	mov	x0, x25
00000000002de968	mov	x1, x26
00000000002de96c	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000002de970	mov	x0, x25
00000000002de974	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000002de978	add	x8, sp, #0x18
00000000002de97c	mov	x0, x19
00000000002de980	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000002de984	ldr	x8, [sp, #0x30]
00000000002de988	ldrsb	w9, [sp, #0x2f]
00000000002de98c	ldr	x10, [sp, #0x18]
00000000002de990	cmp	w9, #0x0
00000000002de994	add	x9, sp, #0x18
00000000002de998	csel	x25, x10, x9, lt
00000000002de99c	ldr	x26, [x8, #0x18]
00000000002de9a0	mov	x0, x25
00000000002de9a4	bl	0x889ba4 ; symbol stub for: _strlen
00000000002de9a8	mov	x3, x0
00000000002de9ac	mov	x0, x26
00000000002de9b0	mov	w1, #0x2
00000000002de9b4	mov	x2, x25
00000000002de9b8	mov	x4, #-0x1
00000000002de9bc	bl	0x8899a0 ; symbol stub for: _sqlite3_bind_text
00000000002de9c0	ldr	x8, [x20]
00000000002de9c4	add	x8, x8, x27
00000000002de9c8	ldrsb	w9, [x8, #0x17]
00000000002de9cc	tbnz	w9, #0x1f, 0x2de9dc
00000000002de9d0	and	x3, x9, #0xff
00000000002de9d4	mov	x2, x8
00000000002de9d8	b	0x2de9e0
00000000002de9dc	ldp	x2, x3, [x8]
00000000002de9e0	ldr	x8, [sp, #0x30]
00000000002de9e4	ldr	x0, [x8, #0x18]
00000000002de9e8	mov	w1, #0x3
00000000002de9ec	mov	x4, #-0x1
00000000002de9f0	bl	0x889958 ; symbol stub for: _sqlite3_bind_blob
00000000002de9f4	ldr	x0, [sp, #0x30]
00000000002de9f8	bl	__ZN11sqlite3_cpp7command7executeEv
00000000002de9fc	ldr	x8, [sp, #0x30]
00000000002dea00	ldr	x0, [x8, #0x18]
00000000002dea04	bl	0x889acc ; symbol stub for: _sqlite3_reset
00000000002dea08	ldrsb	w8, [sp, #0x2f]
00000000002dea0c	tbz	w8, #0x1f, 0x2dea18
00000000002dea10	ldr	x0, [sp, #0x18]
00000000002dea14	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002dea18	add	x27, x27, #0x18
00000000002dea1c	cmp	x28, x21
00000000002dea20	b.ne	0x2de8c4
00000000002dea24	add	x0, sp, #0x8
00000000002dea28	bl	__ZN11sqlite3_cpp11transaction6commitEv
00000000002dea2c	add	x0, sp, #0x8
00000000002dea30	bl	__ZN11sqlite3_cpp11transactionD2Ev
00000000002dea34	add	x8, sp, #0x30
00000000002dea38	add	x0, x8, #0x8
00000000002dea3c	bl	__ZN5boost6detail12shared_countD2Ev
00000000002dea40	adrp	x20, 1786 ; 0x9d8000
00000000002dea44	add	x20, x20, #0x6c8
00000000002dea48	ldr	x8, [x20]
00000000002dea4c	str	x8, [sp, #0x40]
00000000002dea50	ldr	x9, [x20, #0x18]
00000000002dea54	ldur	x8, [x8, #-0x18]
00000000002dea58	add	x21, sp, #0x40
00000000002dea5c	str	x9, [x21, x8]
00000000002dea60	adrp	x8, 1786 ; 0x9d8000
00000000002dea64	add	x8, x8, #0x750
00000000002dea68	add	x8, x8, #0x10
00000000002dea6c	str	x8, [sp, #0x48]
00000000002dea70	ldrsb	w8, [sp, #0x9f]
00000000002dea74	tbz	w8, #0x1f, 0x2dea80
00000000002dea78	ldr	x0, [sp, #0x88]
00000000002dea7c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002dea80	mov	x0, x19
00000000002dea84	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000002dea88	add	x1, x20, #0x8
00000000002dea8c	add	x0, sp, #0x40
00000000002dea90	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000002dea94	add	x0, x21, #0x70
00000000002dea98	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000002dea9c	ldp	x29, x30, [sp, #0x1a0]
00000000002deaa0	ldp	x20, x19, [sp, #0x190]
00000000002deaa4	ldp	x22, x21, [sp, #0x180]
00000000002deaa8	ldp	x24, x23, [sp, #0x170]
00000000002deaac	ldp	x26, x25, [sp, #0x160]
00000000002deab0	ldp	x28, x27, [sp, #0x150]
00000000002deab4	add	sp, sp, #0x1b0
00000000002deab8	ret
00000000002deabc	b	0x2dead4
00000000002deac0	mov	x19, x0
00000000002deac4	b	0x2deb00
00000000002deac8	b	0x2deacc
00000000002deacc	mov	x19, x0
00000000002dead0	b	0x2deb5c
00000000002dead4	mov	x19, x0
00000000002dead8	b	0x2deb50
00000000002deadc	b	0x2deb44
00000000002deae0	mov	x19, x0
00000000002deae4	ldrsb	w8, [sp, #0x2f]
00000000002deae8	tbz	w8, #0x1f, 0x2deafc
00000000002deaec	ldr	x0, [sp, #0x18]
00000000002deaf0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002deaf4	tbnz	w24, #0x0, 0x2deb00
00000000002deaf8	b	0x2deb5c
00000000002deafc	cbz	w24, 0x2deb5c
00000000002deb00	mov	x0, x23
00000000002deb04	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002deb08	b	0x2deb5c
00000000002deb0c	b	0x2deb2c
00000000002deb10	b	0x2deb44
00000000002deb14	b	0x2deb44
00000000002deb18	mov	x19, x0
00000000002deb1c	add	x0, sp, #0x18
00000000002deb20	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002deb24	b	0x2deb48
00000000002deb28	b	0x2deb2c
00000000002deb2c	mov	x19, x0
00000000002deb30	ldrsb	w8, [sp, #0x2f]
00000000002deb34	tbz	w8, #0x1f, 0x2deb48
00000000002deb38	ldr	x0, [sp, #0x18]
00000000002deb3c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002deb40	b	0x2deb48
00000000002deb44	mov	x19, x0
00000000002deb48	add	x0, sp, #0x8
00000000002deb4c	bl	__ZN11sqlite3_cpp11transactionD2Ev
00000000002deb50	add	x8, sp, #0x30
00000000002deb54	add	x0, x8, #0x8
00000000002deb58	bl	__ZN5boost6detail12shared_countD2Ev
00000000002deb5c	add	x0, sp, #0x40
; ... (truncated 4 instructions)
```

### `sqlite3_cpp::query::inferType(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN11sqlite3_cpp5query9inferTypeERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：222 行

```asm
00000000002e10bc	sub	sp, sp, #0x180
00000000002e10c0	stp	x28, x27, [sp, #0x120]
00000000002e10c4	stp	x26, x25, [sp, #0x130]
00000000002e10c8	stp	x24, x23, [sp, #0x140]
00000000002e10cc	stp	x22, x21, [sp, #0x150]
00000000002e10d0	stp	x20, x19, [sp, #0x160]
00000000002e10d4	stp	x29, x30, [sp, #0x170]
00000000002e10d8	add	x29, sp, #0x170
00000000002e10dc	mov	x19, x0
00000000002e10e0	ldrsb	w8, [x0, #0x17]
00000000002e10e4	tbnz	w8, #0x1f, 0x2e1194
00000000002e10e8	cbz	w8, 0x2e119c
00000000002e10ec	add	x0, sp, #0x10
00000000002e10f0	mov	x1, x19
00000000002e10f4	mov	w2, #0x8
00000000002e10f8	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000002e10fc	add	x0, sp, #0x10
00000000002e1100	add	x1, sp, #0xc
00000000002e1104	bl	0x888eb4 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERi
00000000002e1108	ldr	x8, [x0]
00000000002e110c	ldur	x8, [x8, #-0x18]
00000000002e1110	add	x8, x0, x8
00000000002e1114	ldrb	w8, [x8, #0x20]
00000000002e1118	mov	w9, #0x5
00000000002e111c	tst	w8, w9
00000000002e1120	b.eq	0x2e1254
00000000002e1124	mov	w25, #0x0
00000000002e1128	adrp	x21, 1731 ; 0x9a4000
00000000002e112c	ldr	x21, [x21, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000002e1130	ldr	x24, [x21]
00000000002e1134	str	x24, [sp, #0x10]
00000000002e1138	ldr	x22, [x21, #0x18]
00000000002e113c	ldur	x8, [x24, #-0x18]
00000000002e1140	add	x26, sp, #0x10
00000000002e1144	str	x22, [x26, x8]
00000000002e1148	add	x20, x26, #0x10
00000000002e114c	adrp	x23, 1783 ; 0x9d8000
00000000002e1150	add	x23, x23, #0x750
00000000002e1154	add	x8, x23, #0x10
00000000002e1158	str	x8, [sp, #0x20]
00000000002e115c	ldrsb	w8, [sp, #0x77]
00000000002e1160	tbz	w8, #0x1f, 0x2e116c
00000000002e1164	ldr	x0, [sp, #0x60]
00000000002e1168	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002e116c	mov	x0, x20
00000000002e1170	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000002e1174	add	x1, x21, #0x8
00000000002e1178	add	x0, sp, #0x10
00000000002e117c	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
00000000002e1180	add	x0, x26, #0x78
00000000002e1184	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000002e1188	tbz	w25, #0x0, 0x2e11a4
00000000002e118c	mov	w0, #0x1
00000000002e1190	b	0x2e1234
00000000002e1194	ldr	x8, [x19, #0x8]
00000000002e1198	cbnz	x8, 0x2e10ec
00000000002e119c	mov	w0, #0x5
00000000002e11a0	b	0x2e1234
00000000002e11a4	add	x0, sp, #0x10
00000000002e11a8	mov	x1, x19
00000000002e11ac	mov	w2, #0x8
00000000002e11b0	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000002e11b4	add	x0, sp, #0x10
00000000002e11b8	mov	x1, sp
00000000002e11bc	bl	0x888e9c ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERd
00000000002e11c0	ldr	x8, [x0]
00000000002e11c4	ldur	x8, [x8, #-0x18]
00000000002e11c8	add	x8, x0, x8
00000000002e11cc	ldrb	w8, [x8, #0x20]
00000000002e11d0	mov	w9, #0x5
00000000002e11d4	tst	w8, w9
00000000002e11d8	b.eq	0x2e12e0
00000000002e11dc	mov	w20, #0x0
00000000002e11e0	str	x24, [sp, #0x10]
00000000002e11e4	ldur	x8, [x24, #-0x18]
00000000002e11e8	add	x24, sp, #0x10
00000000002e11ec	str	x22, [x24, x8]
00000000002e11f0	add	x19, x24, #0x10
00000000002e11f4	add	x8, x23, #0x10
00000000002e11f8	str	x8, [sp, #0x20]
00000000002e11fc	ldrsb	w8, [sp, #0x77]
00000000002e1200	tbz	w8, #0x1f, 0x2e120c
00000000002e1204	ldr	x0, [sp, #0x60]
00000000002e1208	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002e120c	mov	x0, x19
00000000002e1210	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000002e1214	add	x1, x21, #0x8
00000000002e1218	add	x0, sp, #0x10
00000000002e121c	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
00000000002e1220	add	x0, x24, #0x78
00000000002e1224	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000002e1228	cmp	w20, #0x0
00000000002e122c	mov	w8, #0x2
00000000002e1230	cinc	w0, w8, eq
00000000002e1234	ldp	x29, x30, [sp, #0x170]
00000000002e1238	ldp	x20, x19, [sp, #0x160]
00000000002e123c	ldp	x22, x21, [sp, #0x150]
00000000002e1240	ldp	x24, x23, [sp, #0x140]
00000000002e1244	ldp	x26, x25, [sp, #0x130]
00000000002e1248	ldp	x28, x27, [sp, #0x120]
00000000002e124c	add	sp, sp, #0x180
00000000002e1250	ret
00000000002e1254	add	x20, sp, #0x10
00000000002e1258	add	x0, sp, #0x10
00000000002e125c	bl	0x888e00 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE3getEv
00000000002e1260	ldr	x8, [sp, #0x10]
00000000002e1264	ldur	x8, [x8, #-0x18]
00000000002e1268	add	x8, x20, x8
00000000002e126c	ldr	w8, [x8, #0x20]
00000000002e1270	cmp	w8, #0x0
00000000002e1274	cset	w25, ne
00000000002e1278	cbnz	w8, 0x2e1128
00000000002e127c	sxtb	w22, w0
00000000002e1280	tbnz	w22, #0x1f, 0x2e1128
00000000002e1284	adrp	x20, 1731 ; 0x9a4000
00000000002e1288	ldr	x20, [x20, #0xf8] ; literal pool symbol address: __DefaultRuneLocale
00000000002e128c	add	x8, x20, w22, uxtb #2
00000000002e1290	ldr	w8, [x8, #0x3c]
00000000002e1294	tbz	w8, #0xe, 0x2e1124
00000000002e1298	add	x21, sp, #0x10
00000000002e129c	add	x0, sp, #0x10
00000000002e12a0	bl	0x888e00 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE3getEv
00000000002e12a4	cmn	w0, #0x1
00000000002e12a8	csel	w8, w22, w0, eq
00000000002e12ac	ldr	x9, [sp, #0x10]
00000000002e12b0	ldur	x9, [x9, #-0x18]
00000000002e12b4	add	x9, x21, x9
00000000002e12b8	ldr	w9, [x9, #0x20]
00000000002e12bc	cmp	w9, #0x0
00000000002e12c0	cset	w25, ne
00000000002e12c4	cbnz	w9, 0x2e1128
00000000002e12c8	sxtb	w22, w8
00000000002e12cc	tbnz	w22, #0x1f, 0x2e1128
00000000002e12d0	add	x8, x20, w22, uxtb #2
00000000002e12d4	ldr	w8, [x8, #0x3c]
00000000002e12d8	tbnz	w8, #0xe, 0x2e129c
00000000002e12dc	b	0x2e1124
00000000002e12e0	add	x19, sp, #0x10
00000000002e12e4	add	x0, sp, #0x10
00000000002e12e8	bl	0x888e00 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE3getEv
00000000002e12ec	ldr	x8, [sp, #0x10]
00000000002e12f0	ldur	x8, [x8, #-0x18]
00000000002e12f4	add	x8, x19, x8
00000000002e12f8	ldr	w8, [x8, #0x20]
00000000002e12fc	cmp	w8, #0x0
00000000002e1300	cset	w20, ne
00000000002e1304	cbnz	w8, 0x2e11e0
00000000002e1308	sxtb	w26, w0
00000000002e130c	tbnz	w26, #0x1f, 0x2e11e0
00000000002e1310	adrp	x19, 1731 ; 0x9a4000
00000000002e1314	ldr	x19, [x19, #0xf8] ; literal pool symbol address: __DefaultRuneLocale
00000000002e1318	add	x8, x19, w26, uxtb #2
00000000002e131c	ldr	w8, [x8, #0x3c]
00000000002e1320	tbz	w8, #0xe, 0x2e11dc
00000000002e1324	add	x25, sp, #0x10
00000000002e1328	add	x0, sp, #0x10
00000000002e132c	bl	0x888e00 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE3getEv
00000000002e1330	cmn	w0, #0x1
00000000002e1334	csel	w8, w26, w0, eq
00000000002e1338	ldr	x9, [sp, #0x10]
00000000002e133c	ldur	x9, [x9, #-0x18]
00000000002e1340	add	x9, x25, x9
00000000002e1344	ldr	w9, [x9, #0x20]
00000000002e1348	cmp	w9, #0x0
00000000002e134c	cset	w20, ne
00000000002e1350	cbnz	w9, 0x2e11e0
00000000002e1354	sxtb	w26, w8
00000000002e1358	tbnz	w26, #0x1f, 0x2e11e0
00000000002e135c	add	x8, x19, w26, uxtb #2
00000000002e1360	ldr	w8, [x8, #0x3c]
00000000002e1364	tbnz	w8, #0xe, 0x2e1328
00000000002e1368	b	0x2e11dc
00000000002e136c	b	0x2e1378
00000000002e1370	b	0x2e13c8
00000000002e1374	b	0x2e1378
00000000002e1378	mov	x19, x0
00000000002e137c	str	x24, [sp, #0x10]
00000000002e1380	ldur	x8, [x24, #-0x18]
00000000002e1384	add	x24, sp, #0x10
00000000002e1388	str	x22, [x24, x8]
00000000002e138c	add	x20, x24, #0x10
00000000002e1390	add	x8, x23, #0x10
00000000002e1394	str	x8, [sp, #0x20]
00000000002e1398	ldrsb	w8, [sp, #0x77]
00000000002e139c	tbz	w8, #0x1f, 0x2e13a8
00000000002e13a0	ldr	x0, [sp, #0x60]
00000000002e13a4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002e13a8	mov	x0, x20
00000000002e13ac	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000002e13b0	add	x1, x21, #0x8
00000000002e13b4	add	x0, sp, #0x10
00000000002e13b8	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
00000000002e13bc	add	x0, x24, #0x78
00000000002e13c0	b	0x2e1428
00000000002e13c4	b	0x2e13c8
00000000002e13c8	mov	x19, x0
00000000002e13cc	adrp	x21, 1731 ; 0x9a4000
00000000002e13d0	ldr	x21, [x21, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000002e13d4	ldr	x8, [x21]
00000000002e13d8	str	x8, [sp, #0x10]
00000000002e13dc	ldr	x9, [x21, #0x18]
00000000002e13e0	ldur	x8, [x8, #-0x18]
00000000002e13e4	add	x22, sp, #0x10
00000000002e13e8	str	x9, [x22, x8]
00000000002e13ec	add	x20, x22, #0x10
00000000002e13f0	adrp	x8, 1783 ; 0x9d8000
00000000002e13f4	add	x8, x8, #0x750
00000000002e13f8	add	x8, x8, #0x10
00000000002e13fc	str	x8, [sp, #0x20]
00000000002e1400	ldrsb	w8, [sp, #0x77]
00000000002e1404	tbz	w8, #0x1f, 0x2e1410
00000000002e1408	ldr	x0, [sp, #0x60]
00000000002e140c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002e1410	mov	x0, x20
00000000002e1414	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000002e1418	add	x1, x21, #0x8
00000000002e141c	add	x0, sp, #0x10
00000000002e1420	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
00000000002e1424	add	x0, x22, #0x78
00000000002e1428	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000002e142c	mov	x0, x19
00000000002e1430	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `sqlite3_cpp::reactionDatabase::getAllScreens(std::__1::map<int, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, csGenericValue, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, csGenericValue>>>, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, csGenericValue, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, csGenericValue>>>>>>&) const`

- **符号原名**：`__ZNK11sqlite3_cpp16reactionDatabase13getAllScreensERNSt3__13mapIiNS2_INS1_12basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE14csGenericValueNS1_4lessIS8_EENS6_INS1_4pairIKS8_S9_EEEEEENSA_IiEENS6_INSC_IKiSG_EEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：202 行

```asm
00000000002deccc	stp	x28, x27, [sp, #-0x60]!
00000000002decd0	stp	x26, x25, [sp, #0x10]
00000000002decd4	stp	x24, x23, [sp, #0x20]
00000000002decd8	stp	x22, x21, [sp, #0x30]
00000000002decdc	stp	x20, x19, [sp, #0x40]
00000000002dece0	stp	x29, x30, [sp, #0x50]
00000000002dece4	add	x29, sp, #0x50
00000000002dece8	sub	sp, sp, #0x1a0
00000000002decec	mov	x19, x1
00000000002decf0	mov	x21, x0
00000000002decf4	mov	x20, x1
00000000002decf8	ldr	x1, [x20, #0x8]!
00000000002decfc	mov	x0, x19
00000000002ded00	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE14csGenericValueNS_4lessIS8_EENS6_INS_4pairIKS8_S9_EEEEEEEENS_19__map_value_compareIiSH_NSA_IiEELb1EEENS6_ISH_EEE7destroyEPNS_11__tree_nodeISH_PvEE
00000000002ded04	str	x20, [x19]
00000000002ded08	str	xzr, [x19, #0x10]
00000000002ded0c	str	xzr, [x20]
00000000002ded10	add	x0, sp, #0x88
00000000002ded14	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000002ded18	adrp	x1, 1604 ; 0x922000
00000000002ded1c	add	x1, x1, #0x6bb ; literal pool for: "SELECT * FROM ReactionAttributes where key LIKE \""
00000000002ded20	add	x0, sp, #0x88
00000000002ded24	mov	w2, #0x31
00000000002ded28	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002ded2c	adrp	x8, 1815 ; 0x9f5000
00000000002ded30	add	x8, x8, #0x638
00000000002ded34	ldrb	w9, [x8, #0x17]
00000000002ded38	sxtb	w10, w9
00000000002ded3c	ldp	x11, x12, [x8]
00000000002ded40	cmp	w10, #0x0
00000000002ded44	csel	x1, x11, x8, lt
00000000002ded48	csel	x2, x12, x9, lt
00000000002ded4c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002ded50	adrp	x1, 1604 ; 0x922000
00000000002ded54	add	x1, x1, #0x630 ; literal pool for: "%\";"
00000000002ded58	mov	w2, #0x3
00000000002ded5c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002ded60	add	x8, sp, #0x88
00000000002ded64	add	x20, x8, #0x8
00000000002ded68	add	x8, sp, #0x70
00000000002ded6c	mov	x0, x20
00000000002ded70	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000002ded74	mov	w0, #0x28
00000000002ded78	bl	0x889298 ; symbol stub for: __Znwm
00000000002ded7c	mov	x22, x0
00000000002ded80	ldrsb	w8, [sp, #0x87]
00000000002ded84	ldr	x9, [sp, #0x70]
00000000002ded88	cmp	w8, #0x0
00000000002ded8c	add	x8, sp, #0x70
00000000002ded90	csel	x2, x9, x8, lt
00000000002ded94	mov	x1, x21
00000000002ded98	mov	w3, #-0x1
00000000002ded9c	bl	__ZN11sqlite3_cpp9statementC2ERKNS_8databaseEPKci
00000000002deda0	add	x0, sp, #0x60
00000000002deda4	mov	x1, x22
00000000002deda8	bl	__ZN5boost10shared_ptrIN11sqlite3_cpp5queryEEC2IS2_EEPT_
00000000002dedac	ldr	x1, [sp, #0x60]
00000000002dedb0	add	x22, sp, #0x30
00000000002dedb4	add	x0, sp, #0x30
00000000002dedb8	bl	__ZN11sqlite3_cpp5query14query_iteratorC2EPS0_
00000000002dedbc	ldp	x8, x9, [sp, #0x30]
00000000002dedc0	stp	x8, x9, [sp, #0x50]
00000000002dedc4	add	x23, sp, #0x8
00000000002dedc8	mov	w24, #0x3
00000000002dedcc	add	x25, sp, #0x4c
00000000002dedd0	adrp	x21, 1734 ; 0x9a4000
00000000002dedd4	ldr	x21, [x21, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002dedd8	ldr	w8, [sp, #0x58]
00000000002deddc	cmp	w8, #0x65
00000000002dede0	b.eq	0x2deebc
00000000002dede4	ldr	x26, [sp, #0x50]
00000000002dede8	ldr	x0, [x26, #0x18]
00000000002dedec	mov	w1, #0x1
00000000002dedf0	bl	0x889a00 ; symbol stub for: _sqlite3_column_int
00000000002dedf4	str	w0, [sp, #0x4c]
00000000002dedf8	ldr	x0, [x26, #0x18]
00000000002dedfc	mov	w1, #0x2
00000000002dee00	bl	0x889a24 ; symbol stub for: _sqlite3_column_text
00000000002dee04	mov	x1, x0
00000000002dee08	add	x0, sp, #0x30
00000000002dee0c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002dee10	ldr	x8, [x26, #0x18]
00000000002dee14	str	x8, [sp, #0x8]
00000000002dee18	add	x8, sp, #0x18
00000000002dee1c	add	x0, sp, #0x8
00000000002dee20	mov	w1, #0x4
00000000002dee24	bl	__ZNK11sqlite3_cpp5query4rows3getEiNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
00000000002dee28	str	w24, [sp, #0x8]
00000000002dee2c	str	xzr, [sp, #0x10]
00000000002dee30	add	x0, sp, #0x8
00000000002dee34	add	x1, sp, #0x18
00000000002dee38	bl	__ZN14csGenericValue11SetAsStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002dee3c	stur	x25, [x29, #-0x58]
00000000002dee40	add	x1, sp, #0x4c
00000000002dee44	sub	x3, x29, #0x58
00000000002dee48	sub	x4, x29, #0x60
00000000002dee4c	mov	x0, x19
00000000002dee50	mov	x2, x21
00000000002dee54	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE14csGenericValueNS_4lessIS8_EENS6_INS_4pairIKS8_S9_EEEEEEEENS_19__map_value_compareIiSH_NSA_IiEELb1EEENS6_ISH_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSR_IJEEEEEENSC_INS_15__tree_iteratorISH_PNS_11__tree_nodeISH_PvEElEEbEERKT_DpOT0_
00000000002dee58	add	x0, x0, #0x28
00000000002dee5c	stur	x22, [x29, #-0x58]
00000000002dee60	add	x1, sp, #0x30
00000000002dee64	sub	x3, x29, #0x58
00000000002dee68	sub	x4, x29, #0x60
00000000002dee6c	mov	x2, x21
00000000002dee70	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE14csGenericValueEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
00000000002dee74	add	x0, x0, #0x38
00000000002dee78	cmp	x23, x0
00000000002dee7c	b.eq	0x2dee88
00000000002dee80	add	x1, sp, #0x8
00000000002dee84	bl	__ZN14csGenericValue4CopyERKS_
00000000002dee88	add	x0, sp, #0x8
00000000002dee8c	bl	__ZN14csGenericValue12PurgeCharBufEv
00000000002dee90	ldrsb	w8, [sp, #0x2f]
00000000002dee94	tbz	w8, #0x1f, 0x2deea0
00000000002dee98	ldr	x0, [sp, #0x18]
00000000002dee9c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002deea0	ldrsb	w8, [sp, #0x47]
00000000002deea4	tbz	w8, #0x1f, 0x2deeb0
00000000002deea8	ldr	x0, [sp, #0x30]
00000000002deeac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002deeb0	add	x0, sp, #0x50
00000000002deeb4	bl	__ZN11sqlite3_cpp5query14query_iterator9incrementEv
00000000002deeb8	b	0x2dedd8
00000000002deebc	add	x8, sp, #0x60
00000000002deec0	add	x0, x8, #0x8
00000000002deec4	bl	__ZN5boost6detail12shared_countD2Ev
00000000002deec8	ldrsb	w8, [sp, #0x87]
00000000002deecc	tbz	w8, #0x1f, 0x2deed8
00000000002deed0	ldr	x0, [sp, #0x70]
00000000002deed4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002deed8	adrp	x19, 1786 ; 0x9d8000
00000000002deedc	add	x19, x19, #0x6c8
00000000002deee0	ldr	x8, [x19]
00000000002deee4	str	x8, [sp, #0x88]
00000000002deee8	ldr	x9, [x19, #0x18]
00000000002deeec	ldur	x8, [x8, #-0x18]
00000000002deef0	add	x21, sp, #0x88
00000000002deef4	str	x9, [x21, x8]
00000000002deef8	adrp	x8, 1786 ; 0x9d8000
00000000002deefc	add	x8, x8, #0x750
00000000002def00	add	x8, x8, #0x10
00000000002def04	str	x8, [sp, #0x90]
00000000002def08	ldrsb	w8, [sp, #0xe7]
00000000002def0c	tbz	w8, #0x1f, 0x2def18
00000000002def10	ldr	x0, [sp, #0xd0]
00000000002def14	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002def18	mov	x0, x20
00000000002def1c	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000002def20	add	x1, x19, #0x8
00000000002def24	add	x0, sp, #0x88
00000000002def28	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000002def2c	add	x0, x21, #0x70
00000000002def30	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000002def34	add	sp, sp, #0x1a0
00000000002def38	ldp	x29, x30, [sp, #0x50]
00000000002def3c	ldp	x20, x19, [sp, #0x40]
00000000002def40	ldp	x22, x21, [sp, #0x30]
00000000002def44	ldp	x24, x23, [sp, #0x20]
00000000002def48	ldp	x26, x25, [sp, #0x10]
00000000002def4c	ldp	x28, x27, [sp], #0x60
00000000002def50	ret
00000000002def54	b	0x2def94
00000000002def58	mov	x19, x0
00000000002def5c	mov	x0, x22
00000000002def60	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002def64	b	0x2defd4
00000000002def68	b	0x2def74
00000000002def6c	mov	x19, x0
00000000002def70	b	0x2defd4
00000000002def74	mov	x19, x0
00000000002def78	b	0x2defe4
00000000002def7c	b	0x2def94
00000000002def80	mov	x19, x0
00000000002def84	b	0x2defa8
00000000002def88	mov	x19, x0
00000000002def8c	b	0x2defb8
00000000002def90	b	0x2def94
00000000002def94	mov	x19, x0
00000000002def98	b	0x2defc8
00000000002def9c	mov	x19, x0
00000000002defa0	add	x0, sp, #0x8
00000000002defa4	bl	__ZN14csGenericValue12PurgeCharBufEv
00000000002defa8	ldrsb	w8, [sp, #0x2f]
00000000002defac	tbz	w8, #0x1f, 0x2defb8
00000000002defb0	ldr	x0, [sp, #0x18]
00000000002defb4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002defb8	ldrsb	w8, [sp, #0x47]
00000000002defbc	tbz	w8, #0x1f, 0x2defc8
00000000002defc0	ldr	x0, [sp, #0x30]
00000000002defc4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002defc8	add	x8, sp, #0x60
00000000002defcc	add	x0, x8, #0x8
00000000002defd0	bl	__ZN5boost6detail12shared_countD2Ev
00000000002defd4	ldrsb	w8, [sp, #0x87]
00000000002defd8	tbz	w8, #0x1f, 0x2defe4
00000000002defdc	ldr	x0, [sp, #0x70]
00000000002defe0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002defe4	add	x0, sp, #0x88
00000000002defe8	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000002defec	mov	x0, x19
00000000002deff0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `sqlite3_cpp::sequence::getCurrent() const`

- **符号原名**：`__ZNK11sqlite3_cpp8sequence10getCurrentEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：202 行

```asm
00000000002e1a40	sub	sp, sp, #0x1a0
00000000002e1a44	stp	x28, x27, [sp, #0x160]
00000000002e1a48	stp	x22, x21, [sp, #0x170]
00000000002e1a4c	stp	x20, x19, [sp, #0x180]
00000000002e1a50	stp	x29, x30, [sp, #0x190]
00000000002e1a54	add	x29, sp, #0x190
00000000002e1a58	mov	x20, x0
00000000002e1a5c	add	x19, sp, #0x58
00000000002e1a60	add	x0, sp, #0x58
00000000002e1a64	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000002e1a68	adrp	x1, 1601 ; 0x922000
00000000002e1a6c	add	x1, x1, #0x89e ; literal pool for: "SELECT name,seq FROM sqlite_sequence WHERE name=? LIMIT 1;"
00000000002e1a70	add	x0, sp, #0x58
00000000002e1a74	mov	w2, #0x3a
00000000002e1a78	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002e1a7c	ldr	x8, [x20, #0x10]
00000000002e1a80	strb	wzr, [sp, #0x30]
00000000002e1a84	stp	xzr, x8, [sp, #0x38]
00000000002e1a88	stp	xzr, xzr, [sp, #0x48]
00000000002e1a8c	add	x19, x19, #0x8
00000000002e1a90	add	x8, sp, #0x18
00000000002e1a94	mov	x0, x19
00000000002e1a98	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000002e1a9c	ldrsb	w22, [sp, #0x2f]
00000000002e1aa0	ldr	x21, [sp, #0x18]
00000000002e1aa4	add	x0, sp, #0x30
00000000002e1aa8	bl	__ZN11sqlite3_cpp9statement6finishEv
00000000002e1aac	cmp	w22, #0x0
00000000002e1ab0	add	x8, sp, #0x18
00000000002e1ab4	csel	x1, x21, x8, lt
00000000002e1ab8	add	x0, sp, #0x30
00000000002e1abc	bl	__ZN11sqlite3_cpp9statement12prepare_implEPKc
00000000002e1ac0	ldrsb	w8, [sp, #0x2f]
00000000002e1ac4	tbz	w8, #0x1f, 0x2e1ad0
00000000002e1ac8	ldr	x0, [sp, #0x18]
00000000002e1acc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002e1ad0	add	x21, x20, #0x28
00000000002e1ad4	ldrsb	w8, [x20, #0x3f]
00000000002e1ad8	tbz	w8, #0x1f, 0x2e1ae0
00000000002e1adc	ldr	x21, [x21]
00000000002e1ae0	ldr	x22, [sp, #0x48]
00000000002e1ae4	mov	x0, x21
00000000002e1ae8	bl	0x889ba4 ; symbol stub for: _strlen
00000000002e1aec	mov	x3, x0
00000000002e1af0	mov	x0, x22
00000000002e1af4	mov	w1, #0x1
00000000002e1af8	mov	x2, x21
00000000002e1afc	mov	x4, #-0x1
00000000002e1b00	bl	0x8899a0 ; symbol stub for: _sqlite3_bind_text
00000000002e1b04	cbnz	w0, 0x2e1c0c
00000000002e1b08	ldr	x0, [sp, #0x48]
00000000002e1b0c	bl	0x889ae4 ; symbol stub for: _sqlite3_step
00000000002e1b10	cbnz	w0, 0x2e1c78
00000000002e1b14	add	x0, sp, #0x18
00000000002e1b18	add	x1, sp, #0x30
00000000002e1b1c	bl	__ZN11sqlite3_cpp5query14query_iteratorC2EPS0_
00000000002e1b20	ldr	w8, [sp, #0x20]
00000000002e1b24	cmp	w8, #0x65
00000000002e1b28	b.eq	0x2e1b8c
00000000002e1b2c	ldr	x8, [sp, #0x18]
00000000002e1b30	stp	xzr, xzr, [sp, #0x18]
00000000002e1b34	str	xzr, [sp, #0x28]
00000000002e1b38	ldr	x10, [x8, #0x18]
00000000002e1b3c	mov	x8, sp
00000000002e1b40	mov	w9, #0x1
00000000002e1b44	stp	x10, x8, [sp]
00000000002e1b48	str	x9, [sp, #0x10]
00000000002e1b4c	add	x0, sp, #0x8
00000000002e1b50	add	x1, sp, #0x18
00000000002e1b54	bl	__ZN11sqlite3_cpp5query4rows12resultstreamrsINSt3__112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEEEERS2_RT_
00000000002e1b58	mov	x20, x0
00000000002e1b5c	ldr	x8, [x0]
00000000002e1b60	ldr	w9, [x0, #0x8]
00000000002e1b64	ldr	x0, [x8]
00000000002e1b68	sub	w1, w9, #0x1
00000000002e1b6c	bl	0x889a0c ; symbol stub for: _sqlite3_column_int64
00000000002e1b70	ldr	w8, [x20, #0x8]
00000000002e1b74	add	w8, w8, #0x1
00000000002e1b78	str	w8, [x20, #0x8]
00000000002e1b7c	ldrsb	w8, [sp, #0x2f]
00000000002e1b80	tbz	w8, #0x1f, 0x2e1b8c
00000000002e1b84	ldr	x0, [sp, #0x18]
00000000002e1b88	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002e1b8c	add	x0, sp, #0x30
00000000002e1b90	bl	__ZN11sqlite3_cpp9statementD2Ev
00000000002e1b94	adrp	x20, 1783 ; 0x9d8000
00000000002e1b98	add	x20, x20, #0x6c8
00000000002e1b9c	ldr	x8, [x20]
00000000002e1ba0	str	x8, [sp, #0x58]
00000000002e1ba4	ldr	x9, [x20, #0x18]
00000000002e1ba8	ldur	x8, [x8, #-0x18]
00000000002e1bac	add	x21, sp, #0x58
00000000002e1bb0	str	x9, [x21, x8]
00000000002e1bb4	adrp	x8, 1783 ; 0x9d8000
00000000002e1bb8	add	x8, x8, #0x750
00000000002e1bbc	add	x8, x8, #0x10
00000000002e1bc0	str	x8, [sp, #0x60]
00000000002e1bc4	ldrsb	w8, [sp, #0xb7]
00000000002e1bc8	tbz	w8, #0x1f, 0x2e1bd4
00000000002e1bcc	ldr	x0, [sp, #0xa0]
00000000002e1bd0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002e1bd4	mov	x0, x19
00000000002e1bd8	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000002e1bdc	add	x1, x20, #0x8
00000000002e1be0	add	x0, sp, #0x58
00000000002e1be4	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000002e1be8	add	x0, x21, #0x70
00000000002e1bec	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000002e1bf0	mov	x0, #0x0
00000000002e1bf4	ldp	x29, x30, [sp, #0x190]
00000000002e1bf8	ldp	x20, x19, [sp, #0x180]
00000000002e1bfc	ldp	x22, x21, [sp, #0x170]
00000000002e1c00	ldp	x28, x27, [sp, #0x160]
00000000002e1c04	add	sp, sp, #0x1a0
00000000002e1c08	ret
00000000002e1c0c	mov	x19, x0
00000000002e1c10	mov	w0, #0x18
00000000002e1c14	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000002e1c18	mov	x21, x0
00000000002e1c1c	ldr	x8, [x20, #0x10]
00000000002e1c20	ldr	x0, [x8, #0x8]
00000000002e1c24	bl	0x889a78 ; symbol stub for: _sqlite3_errmsg
00000000002e1c28	mov	x1, x0
00000000002e1c2c	add	x0, sp, #0x18
00000000002e1c30	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002e1c34	mov	w20, #0x1
00000000002e1c38	add	x1, sp, #0x18
00000000002e1c3c	mov	x0, x21
00000000002e1c40	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002e1c44	adrp	x8, 1733 ; 0x9a6000
00000000002e1c48	add	x8, x8, #0x3c0
00000000002e1c4c	add	x8, x8, #0x10
00000000002e1c50	str	x8, [x21]
00000000002e1c54	str	w19, [x21, #0x10]
00000000002e1c58	mov	w20, #0x0
00000000002e1c5c	adrp	x1, 1733 ; 0x9a6000
00000000002e1c60	add	x1, x1, #0x3a8
00000000002e1c64	adrp	x2, -657 ; 0x50000
00000000002e1c68	add	x2, x2, #0xd64
00000000002e1c6c	mov	x0, x21
00000000002e1c70	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000002e1c74	b	0x2e1ce0
00000000002e1c78	mov	x19, x0
00000000002e1c7c	mov	w0, #0x18
00000000002e1c80	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000002e1c84	mov	x21, x0
00000000002e1c88	ldr	x8, [x20, #0x10]
00000000002e1c8c	ldr	x0, [x8, #0x8]
00000000002e1c90	bl	0x889a78 ; symbol stub for: _sqlite3_errmsg
00000000002e1c94	mov	x1, x0
00000000002e1c98	add	x0, sp, #0x18
00000000002e1c9c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002e1ca0	mov	w20, #0x1
00000000002e1ca4	add	x1, sp, #0x18
00000000002e1ca8	mov	x0, x21
00000000002e1cac	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002e1cb0	adrp	x8, 1733 ; 0x9a6000
00000000002e1cb4	add	x8, x8, #0x3c0
00000000002e1cb8	add	x8, x8, #0x10
00000000002e1cbc	str	x8, [x21]
00000000002e1cc0	str	w19, [x21, #0x10]
00000000002e1cc4	mov	w20, #0x0
00000000002e1cc8	adrp	x1, 1733 ; 0x9a6000
00000000002e1ccc	add	x1, x1, #0x3a8
00000000002e1cd0	adrp	x2, -657 ; 0x50000
00000000002e1cd4	add	x2, x2, #0xd64
00000000002e1cd8	mov	x0, x21
00000000002e1cdc	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000002e1ce0	brk	#0x1
00000000002e1ce4	b	0x2e1ce8
00000000002e1ce8	mov	x19, x0
00000000002e1cec	ldrsb	w8, [sp, #0x2f]
00000000002e1cf0	tbz	w8, #0x1f, 0x2e1d04
00000000002e1cf4	ldr	x0, [sp, #0x18]
00000000002e1cf8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002e1cfc	tbnz	w20, #0x0, 0x2e1d14
00000000002e1d00	b	0x2e1d50
00000000002e1d04	cbnz	w20, 0x2e1d14
00000000002e1d08	b	0x2e1d50
00000000002e1d0c	b	0x2e1d10
00000000002e1d10	mov	x19, x0
00000000002e1d14	mov	x0, x21
00000000002e1d18	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000002e1d1c	b	0x2e1d50
00000000002e1d20	b	0x2e1d3c
00000000002e1d24	b	0x2e1d34
00000000002e1d28	b	0x2e1d34
00000000002e1d2c	mov	x19, x0
00000000002e1d30	b	0x2e1d58
00000000002e1d34	mov	x19, x0
00000000002e1d38	b	0x2e1d50
00000000002e1d3c	mov	x19, x0
00000000002e1d40	ldrsb	w8, [sp, #0x2f]
00000000002e1d44	tbz	w8, #0x1f, 0x2e1d50
00000000002e1d48	ldr	x0, [sp, #0x18]
00000000002e1d4c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002e1d50	add	x0, sp, #0x30
00000000002e1d54	bl	__ZN11sqlite3_cpp9statementD2Ev
00000000002e1d58	add	x0, sp, #0x58
00000000002e1d5c	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000002e1d60	mov	x0, x19
00000000002e1d64	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `sqlite3_cpp::reactionDatabase::connect(char const*, bool, bool)`

- **符号原名**：`__ZN11sqlite3_cpp16reactionDatabase7connectEPKcbb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：189 行

```asm
00000000002dd7f8	sub	sp, sp, #0x110
00000000002dd7fc	stp	x28, x27, [sp, #0xb0]
00000000002dd800	stp	x26, x25, [sp, #0xc0]
00000000002dd804	stp	x24, x23, [sp, #0xd0]
00000000002dd808	stp	x22, x21, [sp, #0xe0]
00000000002dd80c	stp	x20, x19, [sp, #0xf0]
00000000002dd810	stp	x29, x30, [sp, #0x100]
00000000002dd814	add	x29, sp, #0x100
00000000002dd818	mov	x20, x3
00000000002dd81c	mov	x21, x2
00000000002dd820	mov	x22, x1
00000000002dd824	mov	x19, x0
00000000002dd828	ldr	x8, [x0]
00000000002dd82c	ldr	x8, [x8, #0x40]
00000000002dd830	blr	x8
00000000002dd834	adrp	x8, 1604 ; 0x921000
00000000002dd838	add	x8, x8, #0xdb6 ; literal pool for: ":memory:"
00000000002dd83c	cmp	x22, #0x0
00000000002dd840	csel	x1, x8, x22, eq
00000000002dd844	add	x0, sp, #0x68
00000000002dd848	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002dd84c	cbz	x22, 0x2dd86c
00000000002dd850	ldr	x8, [x19]
00000000002dd854	ldr	x9, [x8, #0x20]
00000000002dd858	add	x8, sp, #0x50
00000000002dd85c	add	x1, sp, #0x68
00000000002dd860	mov	x0, x19
00000000002dd864	blr	x9
00000000002dd868	b	0x2dd894
00000000002dd86c	ldrsb	w8, [sp, #0x7f]
00000000002dd870	tbnz	w8, #0x1f, 0x2dd888
00000000002dd874	ldur	q0, [sp, #0x68]
00000000002dd878	str	q0, [sp, #0x50]
00000000002dd87c	ldr	x8, [sp, #0x78]
00000000002dd880	str	x8, [sp, #0x60]
00000000002dd884	b	0x2dd894
00000000002dd888	ldp	x1, x2, [sp, #0x68]
00000000002dd88c	add	x0, sp, #0x50
00000000002dd890	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002dd894	ldrsb	w8, [sp, #0x67]
00000000002dd898	ldr	x9, [sp, #0x50]
00000000002dd89c	cmp	w8, #0x0
00000000002dd8a0	add	x8, sp, #0x50
00000000002dd8a4	csel	x1, x9, x8, lt
00000000002dd8a8	mov	x0, x19
00000000002dd8ac	mov	x2, x21
00000000002dd8b0	mov	x3, x20
00000000002dd8b4	bl	__ZNK11sqlite3_cpp8database7connectEPKcbb
00000000002dd8b8	mov	x20, x0
00000000002dd8bc	adrp	x2, 1604 ; 0x921000
00000000002dd8c0	add	x2, x2, #0xe8a ; literal pool for: "SELECT * FROM Reactions;"
00000000002dd8c4	add	x0, sp, #0x28
00000000002dd8c8	mov	x1, x19
00000000002dd8cc	mov	w3, #-0x1
00000000002dd8d0	bl	__ZN11sqlite3_cpp9statementC2ERKNS_8databaseEPKci
00000000002dd8d4	str	w20, [sp, #0xc]
00000000002dd8d8	add	x0, sp, #0x80
00000000002dd8dc	add	x1, sp, #0x28
00000000002dd8e0	bl	__ZN11sqlite3_cpp5query14query_iteratorC2EPS0_
00000000002dd8e4	mov	x24, #-0x5555555555555556
00000000002dd8e8	movk	x24, #0xaaa, lsl #48
00000000002dd8ec	ldr	x25, [sp, #0x80]
00000000002dd8f0	add	x21, x19, #0xf0
00000000002dd8f4	mov	x0, x21
00000000002dd8f8	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE7__clearB8ue170006Ev
00000000002dd8fc	mov	w22, #0x0
00000000002dd900	add	x23, x19, #0x100
00000000002dd904	mov	x26, #-0x5555555555555556
00000000002dd908	movk	x26, #0xaaab
00000000002dd90c	mov	x27, #0x5555555555555555
00000000002dd910	movk	x27, #0x555, lsl #48
00000000002dd914	mov	w28, #0x18
00000000002dd918	ldr	x0, [x25, #0x18]
00000000002dd91c	bl	0x8899e8 ; symbol stub for: _sqlite3_column_count
00000000002dd920	cmp	w22, w0
00000000002dd924	b.ge	0x2dda14
00000000002dd928	ldr	x0, [x25, #0x18]
00000000002dd92c	mov	x1, x22
00000000002dd930	bl	0x889a18 ; symbol stub for: _sqlite3_column_name
00000000002dd934	mov	x1, x0
00000000002dd938	add	x0, sp, #0x10
00000000002dd93c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002dd940	ldp	x9, x8, [x19, #0xf8]
00000000002dd944	cmp	x9, x8
00000000002dd948	b.hs	0x2dd968
00000000002dd94c	ldr	q0, [sp, #0x10]
00000000002dd950	ldr	x8, [sp, #0x20]
00000000002dd954	str	x8, [x9, #0x10]
00000000002dd958	str	q0, [x9]
00000000002dd95c	add	x8, x9, #0x18
00000000002dd960	str	x8, [x19, #0xf8]
00000000002dd964	b	0x2dda0c
00000000002dd968	ldr	x10, [x21]
00000000002dd96c	sub	x9, x9, x10
00000000002dd970	asr	x9, x9, #3
00000000002dd974	mul	x20, x9, x26
00000000002dd978	add	x9, x20, #0x1
00000000002dd97c	cmp	x9, x24
00000000002dd980	b.hi	0x2dda64
00000000002dd984	sub	x8, x8, x10
00000000002dd988	asr	x8, x8, #3
00000000002dd98c	mul	x8, x8, x26
00000000002dd990	lsl	x10, x8, #1
00000000002dd994	cmp	x10, x9
00000000002dd998	csel	x9, x10, x9, hi
00000000002dd99c	cmp	x8, x27
00000000002dd9a0	csel	x1, x9, x24, lo
00000000002dd9a4	str	x23, [sp, #0xa0]
00000000002dd9a8	cbz	x1, 0x2dd9b8
00000000002dd9ac	mov	x0, x23
00000000002dd9b0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
00000000002dd9b4	b	0x2dd9bc
00000000002dd9b8	mov	x0, #0x0
00000000002dd9bc	madd	x8, x20, x28, x0
00000000002dd9c0	stp	x0, x8, [sp, #0x80]
00000000002dd9c4	madd	x9, x1, x28, x0
00000000002dd9c8	str	x9, [sp, #0x98]
00000000002dd9cc	ldr	q0, [sp, #0x10]
00000000002dd9d0	ldr	x9, [sp, #0x20]
00000000002dd9d4	str	x9, [x8, #0x10]
00000000002dd9d8	str	q0, [x8], #0x18
00000000002dd9dc	stp	xzr, xzr, [sp, #0x18]
00000000002dd9e0	str	xzr, [sp, #0x10]
00000000002dd9e4	str	x8, [sp, #0x90]
00000000002dd9e8	add	x1, sp, #0x80
00000000002dd9ec	mov	x0, x21
00000000002dd9f0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS6_RS7_EE
00000000002dd9f4	add	x0, sp, #0x80
00000000002dd9f8	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
00000000002dd9fc	ldrsb	w8, [sp, #0x27]
00000000002dda00	tbz	w8, #0x1f, 0x2dda0c
00000000002dda04	ldr	x0, [sp, #0x10]
00000000002dda08	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002dda0c	add	w22, w22, #0x1
00000000002dda10	b	0x2dd918
00000000002dda14	add	x0, sp, #0x28
00000000002dda18	bl	__ZN11sqlite3_cpp9statementD2Ev
00000000002dda1c	ldrsb	w8, [sp, #0x67]
00000000002dda20	tbz	w8, #0x1f, 0x2dda2c
00000000002dda24	ldr	x0, [sp, #0x50]
00000000002dda28	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002dda2c	ldrsb	w8, [sp, #0x7f]
00000000002dda30	ldr	w19, [sp, #0xc]
00000000002dda34	tbz	w8, #0x1f, 0x2dda40
00000000002dda38	ldr	x0, [sp, #0x68]
00000000002dda3c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002dda40	mov	x0, x19
00000000002dda44	ldp	x29, x30, [sp, #0x100]
00000000002dda48	ldp	x20, x19, [sp, #0xf0]
00000000002dda4c	ldp	x22, x21, [sp, #0xe0]
00000000002dda50	ldp	x24, x23, [sp, #0xd0]
00000000002dda54	ldp	x26, x25, [sp, #0xc0]
00000000002dda58	ldp	x28, x27, [sp, #0xb0]
00000000002dda5c	add	sp, sp, #0x110
00000000002dda60	ret
00000000002dda64	mov	x0, x21
00000000002dda68	bl	__ZNKSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE20__throw_length_errorB8ue170006Ev
00000000002dda6c	brk	#0x1
00000000002dda70	mov	x19, x0
00000000002dda74	b	0x2ddad4
00000000002dda78	b	0x2ddab8
00000000002dda7c	b	0x2dda80
00000000002dda80	mov	x19, x0
00000000002dda84	b	0x2ddac4
00000000002dda88	b	0x2dda8c
00000000002dda8c	mov	x19, x0
00000000002dda90	b	0x2ddaa0
00000000002dda94	mov	x19, x0
00000000002dda98	add	x0, sp, #0x80
00000000002dda9c	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
00000000002ddaa0	ldrsb	w8, [sp, #0x27]
00000000002ddaa4	tbz	w8, #0x1f, 0x2ddabc
00000000002ddaa8	ldr	x0, [sp, #0x10]
00000000002ddaac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ddab0	b	0x2ddabc
00000000002ddab4	b	0x2ddab8
00000000002ddab8	mov	x19, x0
00000000002ddabc	add	x0, sp, #0x28
00000000002ddac0	bl	__ZN11sqlite3_cpp9statementD2Ev
00000000002ddac4	ldrsb	w8, [sp, #0x67]
00000000002ddac8	tbz	w8, #0x1f, 0x2ddad4
00000000002ddacc	ldr	x0, [sp, #0x50]
00000000002ddad0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ddad4	ldrsb	w8, [sp, #0x7f]
00000000002ddad8	tbz	w8, #0x1f, 0x2ddae4
00000000002ddadc	ldr	x0, [sp, #0x68]
00000000002ddae0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ddae4	mov	x0, x19
00000000002ddae8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `sqlite3_cpp::reactionDatabase::getScreens(int, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, csGenericValue, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, csGenericValue>>>&) const`

- **符号原名**：`__ZNK11sqlite3_cpp16reactionDatabase10getScreensEiRNSt3__13mapINS1_12basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE14csGenericValueNS1_4lessIS8_EENS6_INS1_4pairIKS8_S9_EEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：187 行

```asm
00000000002de1a8	sub	sp, sp, #0x1e0
00000000002de1ac	stp	x26, x25, [sp, #0x190]
00000000002de1b0	stp	x24, x23, [sp, #0x1a0]
00000000002de1b4	stp	x22, x21, [sp, #0x1b0]
00000000002de1b8	stp	x20, x19, [sp, #0x1c0]
00000000002de1bc	stp	x29, x30, [sp, #0x1d0]
00000000002de1c0	add	x29, sp, #0x1d0
00000000002de1c4	mov	x19, x2
00000000002de1c8	mov	x21, x0
00000000002de1cc	mov	x20, x2
00000000002de1d0	ldr	x1, [x20, #0x8]!
00000000002de1d4	mov	x0, x2
00000000002de1d8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE14csGenericValueEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
00000000002de1dc	str	x20, [x19]
00000000002de1e0	str	xzr, [x19, #0x10]
00000000002de1e4	str	xzr, [x20]
00000000002de1e8	add	x0, sp, #0x78
00000000002de1ec	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000002de1f0	adrp	x1, 1604 ; 0x922000
00000000002de1f4	add	x1, x1, #0x5ed ; literal pool for: "SELECT * FROM ReactionAttributes where reactionId=? and key LIKE \""
00000000002de1f8	add	x0, sp, #0x78
00000000002de1fc	mov	w2, #0x42
00000000002de200	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002de204	adrp	x8, 1815 ; 0x9f5000
00000000002de208	add	x8, x8, #0x638
00000000002de20c	ldrb	w9, [x8, #0x17]
00000000002de210	sxtb	w10, w9
00000000002de214	ldp	x11, x12, [x8]
00000000002de218	cmp	w10, #0x0
00000000002de21c	csel	x1, x11, x8, lt
00000000002de220	csel	x2, x12, x9, lt
00000000002de224	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002de228	adrp	x1, 1604 ; 0x922000
00000000002de22c	add	x1, x1, #0x630 ; literal pool for: "%\";"
00000000002de230	mov	w2, #0x3
00000000002de234	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002de238	add	x8, sp, #0x78
00000000002de23c	add	x20, x8, #0x8
00000000002de240	add	x8, sp, #0x60
00000000002de244	mov	x0, x20
00000000002de248	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000002de24c	mov	w0, #0x28
00000000002de250	bl	0x889298 ; symbol stub for: __Znwm
00000000002de254	mov	x22, x0
00000000002de258	ldrsb	w8, [sp, #0x77]
00000000002de25c	ldr	x9, [sp, #0x60]
00000000002de260	cmp	w8, #0x0
00000000002de264	add	x8, sp, #0x60
00000000002de268	csel	x2, x9, x8, lt
00000000002de26c	mov	x1, x21
00000000002de270	mov	w3, #-0x1
00000000002de274	bl	__ZN11sqlite3_cpp9statementC2ERKNS_8databaseEPKci
00000000002de278	add	x0, sp, #0x50
00000000002de27c	mov	x1, x22
00000000002de280	bl	__ZN5boost10shared_ptrIN11sqlite3_cpp5queryEEC2IS2_EEPT_
00000000002de284	ldr	x1, [sp, #0x50]
00000000002de288	add	x22, sp, #0x28
00000000002de28c	add	x0, sp, #0x28
00000000002de290	bl	__ZN11sqlite3_cpp5query14query_iteratorC2EPS0_
00000000002de294	ldp	x8, x9, [sp, #0x28]
00000000002de298	stp	x8, x9, [sp, #0x40]
00000000002de29c	mov	x23, sp
00000000002de2a0	mov	w24, #0x3
00000000002de2a4	adrp	x21, 1734 ; 0x9a4000
00000000002de2a8	ldr	x21, [x21, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002de2ac	ldr	w8, [sp, #0x48]
00000000002de2b0	cmp	w8, #0x65
00000000002de2b4	b.eq	0x2de364
00000000002de2b8	ldr	x25, [sp, #0x40]
00000000002de2bc	ldr	x0, [x25, #0x18]
00000000002de2c0	mov	w1, #0x2
00000000002de2c4	bl	0x889a24 ; symbol stub for: _sqlite3_column_text
00000000002de2c8	mov	x1, x0
00000000002de2cc	add	x0, sp, #0x28
00000000002de2d0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002de2d4	ldr	x8, [x25, #0x18]
00000000002de2d8	str	x8, [sp]
00000000002de2dc	add	x8, sp, #0x10
00000000002de2e0	mov	x0, sp
00000000002de2e4	mov	w1, #0x4
00000000002de2e8	bl	__ZNK11sqlite3_cpp5query4rows3getEiNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
00000000002de2ec	str	w24, [sp]
00000000002de2f0	str	xzr, [sp, #0x8]
00000000002de2f4	mov	x0, sp
00000000002de2f8	add	x1, sp, #0x10
00000000002de2fc	bl	__ZN14csGenericValue11SetAsStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002de300	stur	x22, [x29, #-0x48]
00000000002de304	add	x1, sp, #0x28
00000000002de308	sub	x3, x29, #0x48
00000000002de30c	sub	x4, x29, #0x50
00000000002de310	mov	x0, x19
00000000002de314	mov	x2, x21
00000000002de318	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE14csGenericValueEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
00000000002de31c	add	x0, x0, #0x38
00000000002de320	cmp	x23, x0
00000000002de324	b.eq	0x2de330
00000000002de328	mov	x1, sp
00000000002de32c	bl	__ZN14csGenericValue4CopyERKS_
00000000002de330	mov	x0, sp
00000000002de334	bl	__ZN14csGenericValue12PurgeCharBufEv
00000000002de338	ldrsb	w8, [sp, #0x27]
00000000002de33c	tbz	w8, #0x1f, 0x2de348
00000000002de340	ldr	x0, [sp, #0x10]
00000000002de344	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002de348	ldrsb	w8, [sp, #0x3f]
00000000002de34c	tbz	w8, #0x1f, 0x2de358
00000000002de350	ldr	x0, [sp, #0x28]
00000000002de354	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002de358	add	x0, sp, #0x40
00000000002de35c	bl	__ZN11sqlite3_cpp5query14query_iterator9incrementEv
00000000002de360	b	0x2de2ac
00000000002de364	add	x8, sp, #0x50
00000000002de368	add	x0, x8, #0x8
00000000002de36c	bl	__ZN5boost6detail12shared_countD2Ev
00000000002de370	ldrsb	w8, [sp, #0x77]
00000000002de374	tbz	w8, #0x1f, 0x2de380
00000000002de378	ldr	x0, [sp, #0x60]
00000000002de37c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002de380	adrp	x19, 1786 ; 0x9d8000
00000000002de384	add	x19, x19, #0x6c8
00000000002de388	ldr	x8, [x19]
00000000002de38c	str	x8, [sp, #0x78]
00000000002de390	ldr	x9, [x19, #0x18]
00000000002de394	ldur	x8, [x8, #-0x18]
00000000002de398	add	x21, sp, #0x78
00000000002de39c	str	x9, [x21, x8]
00000000002de3a0	adrp	x8, 1786 ; 0x9d8000
00000000002de3a4	add	x8, x8, #0x750
00000000002de3a8	add	x8, x8, #0x10
00000000002de3ac	str	x8, [sp, #0x80]
00000000002de3b0	ldrsb	w8, [sp, #0xd7]
00000000002de3b4	tbz	w8, #0x1f, 0x2de3c0
00000000002de3b8	ldr	x0, [sp, #0xc0]
00000000002de3bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002de3c0	mov	x0, x20
00000000002de3c4	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000002de3c8	add	x1, x19, #0x8
00000000002de3cc	add	x0, sp, #0x78
00000000002de3d0	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000002de3d4	add	x0, x21, #0x70
00000000002de3d8	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000002de3dc	ldp	x29, x30, [sp, #0x1d0]
00000000002de3e0	ldp	x20, x19, [sp, #0x1c0]
00000000002de3e4	ldp	x22, x21, [sp, #0x1b0]
00000000002de3e8	ldp	x24, x23, [sp, #0x1a0]
00000000002de3ec	ldp	x26, x25, [sp, #0x190]
00000000002de3f0	add	sp, sp, #0x1e0
00000000002de3f4	ret
00000000002de3f8	b	0x2de464
00000000002de3fc	mov	x19, x0
00000000002de400	mov	x0, x22
00000000002de404	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002de408	b	0x2de474
00000000002de40c	b	0x2de418
00000000002de410	mov	x19, x0
00000000002de414	b	0x2de474
00000000002de418	mov	x19, x0
00000000002de41c	b	0x2de484
00000000002de420	b	0x2de464
00000000002de424	mov	x19, x0
00000000002de428	b	0x2de440
00000000002de42c	mov	x19, x0
00000000002de430	b	0x2de450
00000000002de434	mov	x19, x0
00000000002de438	mov	x0, sp
00000000002de43c	bl	__ZN14csGenericValue12PurgeCharBufEv
00000000002de440	ldrsb	w8, [sp, #0x27]
00000000002de444	tbz	w8, #0x1f, 0x2de450
00000000002de448	ldr	x0, [sp, #0x10]
00000000002de44c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002de450	ldrsb	w8, [sp, #0x3f]
00000000002de454	tbz	w8, #0x1f, 0x2de468
00000000002de458	ldr	x0, [sp, #0x28]
00000000002de45c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002de460	b	0x2de468
00000000002de464	mov	x19, x0
00000000002de468	add	x8, sp, #0x50
00000000002de46c	add	x0, x8, #0x8
00000000002de470	bl	__ZN5boost6detail12shared_countD2Ev
00000000002de474	ldrsb	w8, [sp, #0x77]
00000000002de478	tbz	w8, #0x1f, 0x2de484
00000000002de47c	ldr	x0, [sp, #0x60]
00000000002de480	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002de484	add	x0, sp, #0x78
00000000002de488	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000002de48c	mov	x0, x19
00000000002de490	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `sqlite3_cpp::reactionDatabase::mainTableIndex(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK11sqlite3_cpp16reactionDatabase14mainTableIndexERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：137 行

```asm
00000000002df7f4	sub	sp, sp, #0x90
00000000002df7f8	stp	x24, x23, [sp, #0x50]
00000000002df7fc	stp	x22, x21, [sp, #0x60]
00000000002df800	stp	x20, x19, [sp, #0x70]
00000000002df804	stp	x29, x30, [sp, #0x80]
00000000002df808	add	x29, sp, #0x80
00000000002df80c	mov	x19, x0
00000000002df810	ldrsb	w8, [x1, #0x17]
00000000002df814	tbnz	w8, #0x1f, 0x2df82c
00000000002df818	ldr	q0, [x1]
00000000002df81c	str	q0, [sp, #0x20]
00000000002df820	ldr	x8, [x1, #0x10]
00000000002df824	str	x8, [sp, #0x30]
00000000002df828	b	0x2df83c
00000000002df82c	ldp	x8, x2, [x1]
00000000002df830	add	x0, sp, #0x20
00000000002df834	mov	x1, x8
00000000002df838	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002df83c	add	x0, sp, #0x40
00000000002df840	bl	0x88913c ; symbol stub for: __ZNSt3__16localeC1Ev
00000000002df844	ldrb	w8, [sp, #0x37]
00000000002df848	sxtb	w9, w8
00000000002df84c	cmp	w9, #0x0
00000000002df850	add	x9, sp, #0x20
00000000002df854	ldp	x10, x11, [sp, #0x20]
00000000002df858	csel	x9, x10, x9, lt
00000000002df85c	csel	x8, x11, x8, lt
00000000002df860	add	x8, x9, x8
00000000002df864	stp	x9, x8, [sp, #0x8]
00000000002df868	add	x22, sp, #0x8
00000000002df86c	add	x0, sp, #0x8
00000000002df870	add	x1, sp, #0x40
00000000002df874	bl	__ZN5boost9algorithm6detail15transform_rangeINS_14iterator_rangeINSt3__111__wrap_iterIPcEEEENS1_9to_lowerFIcEEEEvRKT_T0_
00000000002df878	add	x0, sp, #0x40
00000000002df87c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002df880	mov	w21, #0x0
00000000002df884	ldr	x8, [x19]
00000000002df888	ldr	x8, [x8, #0x90]
00000000002df88c	mov	x0, x19
00000000002df890	blr	x8
00000000002df894	cmp	w21, w0
00000000002df898	b.ge	0x2df998
00000000002df89c	add	w21, w21, #0x1
00000000002df8a0	ldr	x8, [x19]
00000000002df8a4	ldr	x9, [x8, #0x78]
00000000002df8a8	add	x8, sp, #0x8
00000000002df8ac	mov	x0, x19
00000000002df8b0	mov	x1, x21
00000000002df8b4	blr	x9
00000000002df8b8	mov	x0, sp
00000000002df8bc	bl	0x88913c ; symbol stub for: __ZNSt3__16localeC1Ev
00000000002df8c0	ldrb	w8, [sp, #0x1f]
00000000002df8c4	sxtb	w9, w8
00000000002df8c8	cmp	w9, #0x0
00000000002df8cc	ldp	x9, x10, [sp, #0x8]
00000000002df8d0	csel	x9, x9, x22, lt
00000000002df8d4	csel	x8, x10, x8, lt
00000000002df8d8	add	x8, x9, x8
00000000002df8dc	stp	x9, x8, [sp, #0x40]
00000000002df8e0	add	x0, sp, #0x40
00000000002df8e4	mov	x1, sp
00000000002df8e8	bl	__ZN5boost9algorithm6detail15transform_rangeINS_14iterator_rangeINSt3__111__wrap_iterIPcEEEENS1_9to_lowerFIcEEEEvRKT_T0_
00000000002df8ec	mov	x0, sp
00000000002df8f0	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002df8f4	ldrb	w8, [sp, #0x37]
00000000002df8f8	sxtb	w9, w8
00000000002df8fc	ldr	x10, [sp, #0x28]
00000000002df900	cmp	w9, #0x0
00000000002df904	csel	x2, x10, x8, lt
00000000002df908	ldrb	w9, [sp, #0x1f]
00000000002df90c	sxtb	w23, w9
00000000002df910	ldr	x10, [sp, #0x10]
00000000002df914	cmp	w23, #0x0
00000000002df918	csel	x9, x10, x9, lt
00000000002df91c	cmp	x2, x9
00000000002df920	b.ne	0x2df96c
00000000002df924	ldr	x9, [sp, #0x8]
00000000002df928	cmp	w23, #0x0
00000000002df92c	csel	x1, x9, x22, lt
00000000002df930	tbnz	w8, #0x7, 0x2df960
00000000002df934	cbz	x2, 0x2df97c
00000000002df938	add	x9, sp, #0x20
00000000002df93c	ldrb	w10, [x9]
00000000002df940	ldrb	w11, [x1]
00000000002df944	cmp	w10, w11
00000000002df948	b.ne	0x2df96c
00000000002df94c	add	x9, x9, #0x1
00000000002df950	add	x1, x1, #0x1
00000000002df954	subs	x8, x8, #0x1
00000000002df958	b.ne	0x2df93c
00000000002df95c	b	0x2df97c
00000000002df960	ldr	x0, [sp, #0x20]
00000000002df964	bl	0x88967c ; symbol stub for: _memcmp
00000000002df968	cbz	w0, 0x2df97c
00000000002df96c	mov	w24, #0x0
00000000002df970	tbnz	w23, #0x1f, 0x2df988
00000000002df974	tbz	w24, #0x0, 0x2df884
00000000002df978	b	0x2df99c
00000000002df97c	mov	w24, #0x1
00000000002df980	mov	x20, x21
00000000002df984	tbz	w23, #0x1f, 0x2df974
00000000002df988	ldr	x0, [sp, #0x8]
00000000002df98c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002df990	tbz	w24, #0x0, 0x2df884
00000000002df994	b	0x2df99c
00000000002df998	mov	w20, #0x0
00000000002df99c	ldrsb	w8, [sp, #0x37]
00000000002df9a0	tbz	w8, #0x1f, 0x2df9ac
00000000002df9a4	ldr	x0, [sp, #0x20]
00000000002df9a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002df9ac	mov	x0, x20
00000000002df9b0	ldp	x29, x30, [sp, #0x80]
00000000002df9b4	ldp	x20, x19, [sp, #0x70]
00000000002df9b8	ldp	x22, x21, [sp, #0x60]
00000000002df9bc	ldp	x24, x23, [sp, #0x50]
00000000002df9c0	add	sp, sp, #0x90
00000000002df9c4	ret
00000000002df9c8	mov	x19, x0
00000000002df9cc	add	x0, sp, #0x40
00000000002df9d0	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002df9d4	b	0x2dfa00
00000000002df9d8	mov	x19, x0
00000000002df9dc	mov	x0, sp
00000000002df9e0	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002df9e4	ldrsb	w8, [sp, #0x1f]
00000000002df9e8	tbz	w8, #0x1f, 0x2dfa00
00000000002df9ec	ldr	x0, [sp, #0x8]
00000000002df9f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002df9f4	b	0x2dfa00
00000000002df9f8	b	0x2df9fc
00000000002df9fc	mov	x19, x0
00000000002dfa00	ldrsb	w8, [sp, #0x37]
00000000002dfa04	tbz	w8, #0x1f, 0x2dfa10
00000000002dfa08	ldr	x0, [sp, #0x20]
00000000002dfa0c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002dfa10	mov	x0, x19
00000000002dfa14	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `sqlite3_cpp::reactionDatabase::getAllKeys() const`

- **符号原名**：`__ZNK11sqlite3_cpp16reactionDatabase10getAllKeysEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：127 行

```asm
00000000002deff4	sub	sp, sp, #0x80
00000000002deff8	stp	x22, x21, [sp, #0x50]
00000000002deffc	stp	x20, x19, [sp, #0x60]
00000000002df000	stp	x29, x30, [sp, #0x70]
00000000002df004	add	x29, sp, #0x70
00000000002df008	mov	x20, x0
00000000002df00c	mov	x19, x8
00000000002df010	stp	xzr, xzr, [x8]
00000000002df014	str	xzr, [x8, #0x10]
00000000002df018	adrp	x1, 1603 ; 0x922000
00000000002df01c	add	x1, x1, #0x6ed ; literal pool for: "SELECT DISTINCT key FROM ReactionAttributes;"
00000000002df020	add	x0, sp, #0x38
00000000002df024	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002df028	mov	w0, #0x28
00000000002df02c	bl	0x889298 ; symbol stub for: __Znwm
00000000002df030	mov	x21, x0
00000000002df034	ldrsb	w8, [sp, #0x4f]
00000000002df038	ldr	x9, [sp, #0x38]
00000000002df03c	cmp	w8, #0x0
00000000002df040	add	x8, sp, #0x38
00000000002df044	csel	x2, x9, x8, lt
00000000002df048	mov	x1, x20
00000000002df04c	mov	w3, #-0x1
00000000002df050	bl	__ZN11sqlite3_cpp9statementC2ERKNS_8databaseEPKci
00000000002df054	add	x0, sp, #0x28
00000000002df058	mov	x1, x21
00000000002df05c	bl	__ZN5boost10shared_ptrIN11sqlite3_cpp5queryEEC2IS2_EEPT_
00000000002df060	ldr	x1, [sp, #0x28]
00000000002df064	mov	x0, sp
00000000002df068	bl	__ZN11sqlite3_cpp5query14query_iteratorC2EPS0_
00000000002df06c	ldp	x8, x9, [sp]
00000000002df070	stp	x8, x9, [sp, #0x18]
00000000002df074	ldr	w8, [sp, #0x20]
00000000002df078	cmp	w8, #0x65
00000000002df07c	b.eq	0x2df104
00000000002df080	ldr	x8, [sp, #0x18]
00000000002df084	ldr	x0, [x8, #0x18]
00000000002df088	mov	w1, #0x0
00000000002df08c	bl	0x889a24 ; symbol stub for: _sqlite3_column_text
00000000002df090	mov	x1, x0
00000000002df094	mov	x0, sp
00000000002df098	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002df09c	ldp	x20, x8, [x19, #0x8]
00000000002df0a0	cmp	x20, x8
00000000002df0a4	b.eq	0x2df0c4
00000000002df0a8	ldrsb	w8, [sp, #0x17]
00000000002df0ac	tbnz	w8, #0x1f, 0x2df0d4
00000000002df0b0	ldr	q0, [sp]
00000000002df0b4	ldr	x8, [sp, #0x10]
00000000002df0b8	str	x8, [x20, #0x10]
00000000002df0bc	str	q0, [x20]
00000000002df0c0	b	0x2df0e0
00000000002df0c4	mov	x1, sp
00000000002df0c8	mov	x0, x19
00000000002df0cc	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_
00000000002df0d0	b	0x2df0e8
00000000002df0d4	ldp	x1, x2, [sp]
00000000002df0d8	mov	x0, x20
00000000002df0dc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002df0e0	add	x8, x20, #0x18
00000000002df0e4	str	x8, [x19, #0x8]
00000000002df0e8	ldrsb	w8, [sp, #0x17]
00000000002df0ec	tbz	w8, #0x1f, 0x2df0f8
00000000002df0f0	ldr	x0, [sp]
00000000002df0f4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002df0f8	add	x0, sp, #0x18
00000000002df0fc	bl	__ZN11sqlite3_cpp5query14query_iterator9incrementEv
00000000002df100	b	0x2df074
00000000002df104	ldp	x0, x1, [x19]
00000000002df108	subs	x8, x1, x0
00000000002df10c	asr	x8, x8, #3
00000000002df110	mov	x9, #-0x5555555555555556
00000000002df114	movk	x9, #0xaaab
00000000002df118	mul	x8, x8, x9
00000000002df11c	clz	x8, x8
00000000002df120	mov	w9, #0x7e
00000000002df124	sub	x8, x9, x8, lsl #1
00000000002df128	cmp	x1, x0
00000000002df12c	csel	x3, xzr, x8, eq
00000000002df130	mov	x2, sp
00000000002df134	mov	w4, #0x1
00000000002df138	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERNS_6__lessIvvEEPNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEELb0EEEvT1_SC_T0_NS_15iterator_traitsISC_E15difference_typeEb
00000000002df13c	add	x8, sp, #0x28
00000000002df140	add	x0, x8, #0x8
00000000002df144	bl	__ZN5boost6detail12shared_countD2Ev
00000000002df148	ldrsb	w8, [sp, #0x4f]
00000000002df14c	tbz	w8, #0x1f, 0x2df158
00000000002df150	ldr	x0, [sp, #0x38]
00000000002df154	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002df158	ldp	x29, x30, [sp, #0x70]
00000000002df15c	ldp	x20, x19, [sp, #0x60]
00000000002df160	ldp	x22, x21, [sp, #0x50]
00000000002df164	add	sp, sp, #0x80
00000000002df168	ret
00000000002df16c	mov	x20, x0
00000000002df170	mov	x0, x21
00000000002df174	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002df178	b	0x2df1cc
00000000002df17c	mov	x20, x0
00000000002df180	b	0x2df1dc
00000000002df184	b	0x2df1bc
00000000002df188	mov	x20, x0
00000000002df18c	b	0x2df1cc
00000000002df190	mov	x8, x20
00000000002df194	mov	x20, x0
00000000002df198	str	x8, [x19, #0x8]
00000000002df19c	b	0x2df1a4
00000000002df1a0	mov	x20, x0
00000000002df1a4	ldrsb	w8, [sp, #0x17]
00000000002df1a8	tbz	w8, #0x1f, 0x2df1c0
00000000002df1ac	ldr	x0, [sp]
00000000002df1b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002df1b4	b	0x2df1c0
00000000002df1b8	b	0x2df1bc
00000000002df1bc	mov	x20, x0
00000000002df1c0	add	x8, sp, #0x28
00000000002df1c4	add	x0, x8, #0x8
00000000002df1c8	bl	__ZN5boost6detail12shared_countD2Ev
00000000002df1cc	ldrsb	w8, [sp, #0x4f]
00000000002df1d0	tbz	w8, #0x1f, 0x2df1dc
00000000002df1d4	ldr	x0, [sp, #0x38]
00000000002df1d8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002df1dc	str	x19, [sp, #0x38]
00000000002df1e0	add	x0, sp, #0x38
00000000002df1e4	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000002df1e8	mov	x0, x20
00000000002df1ec	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `sqlite3_cpp::sequence::getNext() const`

- **符号原名**：`__ZNK11sqlite3_cpp8sequence7getNextEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：123 行

```asm
00000000002e1dd0	sub	sp, sp, #0x190
00000000002e1dd4	stp	x28, x27, [sp, #0x150]
00000000002e1dd8	stp	x22, x21, [sp, #0x160]
00000000002e1ddc	stp	x20, x19, [sp, #0x170]
00000000002e1de0	stp	x29, x30, [sp, #0x180]
00000000002e1de4	add	x29, sp, #0x180
00000000002e1de8	mov	x20, x0
00000000002e1dec	bl	__ZNK11sqlite3_cpp8sequence10getCurrentEv
00000000002e1df0	add	x19, sp, #0x48
00000000002e1df4	add	x0, sp, #0x48
00000000002e1df8	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000002e1dfc	adrp	x1, 1601 ; 0x922000
00000000002e1e00	add	x1, x1, #0x8d9 ; literal pool for: "INSERT INTO sqlite_sequence (seq,name) values (?,?);"
00000000002e1e04	add	x0, sp, #0x48
00000000002e1e08	mov	w2, #0x34
00000000002e1e0c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002e1e10	ldr	x21, [x20, #0x10]
00000000002e1e14	add	x19, x19, #0x8
00000000002e1e18	add	x22, sp, #0x8
00000000002e1e1c	add	x8, sp, #0x8
00000000002e1e20	mov	x0, x19
00000000002e1e24	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000002e1e28	ldrsb	w8, [sp, #0x1f]
00000000002e1e2c	ldr	x9, [sp, #0x8]
00000000002e1e30	cmp	w8, #0x0
00000000002e1e34	csel	x2, x9, x22, lt
00000000002e1e38	add	x0, sp, #0x20
00000000002e1e3c	mov	x1, x21
00000000002e1e40	mov	w3, #-0x1
00000000002e1e44	bl	__ZN11sqlite3_cpp9statementC2ERKNS_8databaseEPKci
00000000002e1e48	ldrsb	w8, [sp, #0x1f]
00000000002e1e4c	tbz	w8, #0x1f, 0x2e1e58
00000000002e1e50	ldr	x0, [sp, #0x8]
00000000002e1e54	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002e1e58	ldr	x0, [sp, #0x38]
00000000002e1e5c	mov	w1, #0x1
00000000002e1e60	mov	w2, #0x1
00000000002e1e64	bl	0x88997c ; symbol stub for: _sqlite3_bind_int64
00000000002e1e68	add	x21, x20, #0x28
00000000002e1e6c	ldrsb	w8, [x20, #0x3f]
00000000002e1e70	tbz	w8, #0x1f, 0x2e1e78
00000000002e1e74	ldr	x21, [x21]
00000000002e1e78	ldr	x22, [sp, #0x38]
00000000002e1e7c	mov	x0, x21
00000000002e1e80	bl	0x889ba4 ; symbol stub for: _strlen
00000000002e1e84	mov	x3, x0
00000000002e1e88	mov	x0, x22
00000000002e1e8c	mov	w1, #0x2
00000000002e1e90	mov	x2, x21
00000000002e1e94	mov	x4, #-0x1
00000000002e1e98	bl	0x8899a0 ; symbol stub for: _sqlite3_bind_text
00000000002e1e9c	ldr	x8, [x20, #0x10]
00000000002e1ea0	str	x8, [sp, #0x8]
00000000002e1ea4	mov	w9, #0x1
00000000002e1ea8	strb	w9, [sp, #0x10]
00000000002e1eac	ldr	x0, [x8, #0x8]
00000000002e1eb0	adrp	x1, 1601 ; 0x922000
00000000002e1eb4	add	x1, x1, #0x888 ; literal pool for: "BEGIN"
00000000002e1eb8	mov	x2, #0x0
00000000002e1ebc	mov	x3, #0x0
00000000002e1ec0	mov	x4, #0x0
00000000002e1ec4	bl	0x889a84 ; symbol stub for: _sqlite3_exec
00000000002e1ec8	add	x0, sp, #0x20
00000000002e1ecc	bl	__ZN11sqlite3_cpp7command7executeEv
00000000002e1ed0	add	x0, sp, #0x8
00000000002e1ed4	bl	__ZN11sqlite3_cpp11transaction6commitEv
00000000002e1ed8	add	x0, sp, #0x8
00000000002e1edc	bl	__ZN11sqlite3_cpp11transactionD2Ev
00000000002e1ee0	add	x0, sp, #0x20
00000000002e1ee4	bl	__ZN11sqlite3_cpp9statementD2Ev
00000000002e1ee8	adrp	x20, 1783 ; 0x9d8000
00000000002e1eec	add	x20, x20, #0x6c8
00000000002e1ef0	ldr	x8, [x20]
00000000002e1ef4	str	x8, [sp, #0x48]
00000000002e1ef8	ldr	x9, [x20, #0x18]
00000000002e1efc	ldur	x8, [x8, #-0x18]
00000000002e1f00	add	x21, sp, #0x48
00000000002e1f04	str	x9, [x21, x8]
00000000002e1f08	adrp	x8, 1783 ; 0x9d8000
00000000002e1f0c	add	x8, x8, #0x750
00000000002e1f10	add	x8, x8, #0x10
00000000002e1f14	str	x8, [sp, #0x50]
00000000002e1f18	ldrsb	w8, [sp, #0xa7]
00000000002e1f1c	tbz	w8, #0x1f, 0x2e1f28
00000000002e1f20	ldr	x0, [sp, #0x90]
00000000002e1f24	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002e1f28	mov	x0, x19
00000000002e1f2c	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000002e1f30	add	x1, x20, #0x8
00000000002e1f34	add	x0, sp, #0x48
00000000002e1f38	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000002e1f3c	add	x0, x21, #0x70
00000000002e1f40	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000002e1f44	mov	w0, #0x1
00000000002e1f48	ldp	x29, x30, [sp, #0x180]
00000000002e1f4c	ldp	x20, x19, [sp, #0x170]
00000000002e1f50	ldp	x22, x21, [sp, #0x160]
00000000002e1f54	ldp	x28, x27, [sp, #0x150]
00000000002e1f58	add	sp, sp, #0x190
00000000002e1f5c	ret
00000000002e1f60	b	0x2e1f64
00000000002e1f64	mov	x19, x0
00000000002e1f68	add	x0, sp, #0x8
00000000002e1f6c	bl	__ZN11sqlite3_cpp11transactionD2Ev
00000000002e1f70	b	0x2e1fa4
00000000002e1f74	bl	___clang_call_terminate
00000000002e1f78	mov	x19, x0
00000000002e1f7c	ldrsb	w8, [sp, #0x1f]
00000000002e1f80	tbz	w8, #0x1f, 0x2e1fac
00000000002e1f84	ldr	x0, [sp, #0x8]
00000000002e1f88	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002e1f8c	b	0x2e1fac
00000000002e1f90	b	0x2e1f94
00000000002e1f94	mov	x19, x0
00000000002e1f98	b	0x2e1fac
00000000002e1f9c	b	0x2e1fa0
00000000002e1fa0	mov	x19, x0
00000000002e1fa4	add	x0, sp, #0x20
00000000002e1fa8	bl	__ZN11sqlite3_cpp9statementD2Ev
00000000002e1fac	add	x0, sp, #0x48
00000000002e1fb0	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000002e1fb4	mov	x0, x19
00000000002e1fb8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `sqlite3_cpp::reactionDatabase::clearScreens(int)`

- **符号原名**：`__ZN11sqlite3_cpp16reactionDatabase12clearScreensEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：120 行

```asm
00000000002de4a0	sub	sp, sp, #0x170
00000000002de4a4	stp	x24, x23, [sp, #0x130]
00000000002de4a8	stp	x22, x21, [sp, #0x140]
00000000002de4ac	stp	x20, x19, [sp, #0x150]
00000000002de4b0	stp	x29, x30, [sp, #0x160]
00000000002de4b4	add	x29, sp, #0x160
00000000002de4b8	mov	x19, x1
00000000002de4bc	mov	x21, x0
00000000002de4c0	add	x0, sp, #0x28
00000000002de4c4	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000002de4c8	adrp	x1, 1604 ; 0x922000
00000000002de4cc	add	x1, x1, #0x634 ; literal pool for: "DELETE FROM ReactionAttributes WHERE reactionId=? and key LIKE \""
00000000002de4d0	add	x0, sp, #0x28
00000000002de4d4	mov	w2, #0x40
00000000002de4d8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002de4dc	adrp	x8, 1815 ; 0x9f5000
00000000002de4e0	add	x8, x8, #0x638
00000000002de4e4	ldrb	w9, [x8, #0x17]
00000000002de4e8	sxtb	w10, w9
00000000002de4ec	ldp	x11, x12, [x8]
00000000002de4f0	cmp	w10, #0x0
00000000002de4f4	csel	x1, x11, x8, lt
00000000002de4f8	csel	x2, x12, x9, lt
00000000002de4fc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002de500	adrp	x1, 1604 ; 0x922000
00000000002de504	add	x1, x1, #0x630 ; literal pool for: "%\";"
00000000002de508	mov	w2, #0x3
00000000002de50c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002de510	mov	w0, #0x28
00000000002de514	bl	0x889298 ; symbol stub for: __Znwm
00000000002de518	mov	x22, x0
00000000002de51c	add	x8, sp, #0x28
00000000002de520	add	x20, x8, #0x8
00000000002de524	mov	x23, sp
00000000002de528	mov	x8, sp
00000000002de52c	mov	x0, x20
00000000002de530	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000002de534	ldrsb	w8, [sp, #0x17]
00000000002de538	ldr	x9, [sp]
00000000002de53c	cmp	w8, #0x0
00000000002de540	csel	x2, x9, x23, lt
00000000002de544	mov	w23, #0x1
00000000002de548	mov	x0, x22
00000000002de54c	mov	x1, x21
00000000002de550	mov	w3, #-0x1
00000000002de554	bl	__ZN11sqlite3_cpp9statementC2ERKNS_8databaseEPKci
00000000002de558	mov	w23, #0x0
00000000002de55c	add	x0, sp, #0x18
00000000002de560	mov	x1, x22
00000000002de564	bl	__ZN5boost10shared_ptrIN11sqlite3_cpp7commandEEC2IS2_EEPT_
00000000002de568	ldrsb	w8, [sp, #0x17]
00000000002de56c	tbz	w8, #0x1f, 0x2de578
00000000002de570	ldr	x0, [sp]
00000000002de574	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002de578	ldr	x8, [sp, #0x18]
00000000002de57c	ldr	x0, [x8, #0x18]
00000000002de580	mov	w1, #0x1
00000000002de584	mov	x2, x19
00000000002de588	bl	0x889970 ; symbol stub for: _sqlite3_bind_int
00000000002de58c	ldr	x0, [sp, #0x18]
00000000002de590	bl	__ZN11sqlite3_cpp7command7executeEv
00000000002de594	ldr	x8, [sp, #0x18]
00000000002de598	ldr	x0, [x8, #0x18]
00000000002de59c	bl	0x889acc ; symbol stub for: _sqlite3_reset
00000000002de5a0	add	x8, sp, #0x18
00000000002de5a4	add	x0, x8, #0x8
00000000002de5a8	bl	__ZN5boost6detail12shared_countD2Ev
00000000002de5ac	adrp	x19, 1786 ; 0x9d8000
00000000002de5b0	add	x19, x19, #0x6c8
00000000002de5b4	ldr	x8, [x19]
00000000002de5b8	str	x8, [sp, #0x28]
00000000002de5bc	ldr	x9, [x19, #0x18]
00000000002de5c0	ldur	x8, [x8, #-0x18]
00000000002de5c4	add	x21, sp, #0x28
00000000002de5c8	str	x9, [x21, x8]
00000000002de5cc	adrp	x8, 1786 ; 0x9d8000
00000000002de5d0	add	x8, x8, #0x750
00000000002de5d4	add	x8, x8, #0x10
00000000002de5d8	str	x8, [sp, #0x30]
00000000002de5dc	ldrsb	w8, [sp, #0x87]
00000000002de5e0	tbz	w8, #0x1f, 0x2de5ec
00000000002de5e4	ldr	x0, [sp, #0x70]
00000000002de5e8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002de5ec	mov	x0, x20
00000000002de5f0	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000002de5f4	add	x1, x19, #0x8
00000000002de5f8	add	x0, sp, #0x28
00000000002de5fc	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000002de600	add	x0, x21, #0x70
00000000002de604	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000002de608	ldp	x29, x30, [sp, #0x160]
00000000002de60c	ldp	x20, x19, [sp, #0x150]
00000000002de610	ldp	x22, x21, [sp, #0x140]
00000000002de614	ldp	x24, x23, [sp, #0x130]
00000000002de618	add	sp, sp, #0x170
00000000002de61c	ret
00000000002de620	mov	x19, x0
00000000002de624	b	0x2de64c
00000000002de628	b	0x2de66c
00000000002de62c	mov	x19, x0
00000000002de630	ldrsb	w8, [sp, #0x17]
00000000002de634	tbz	w8, #0x1f, 0x2de648
00000000002de638	ldr	x0, [sp]
00000000002de63c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002de640	tbnz	w23, #0x0, 0x2de64c
00000000002de644	b	0x2de670
00000000002de648	cbz	w23, 0x2de670
00000000002de64c	mov	x0, x22
00000000002de650	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002de654	b	0x2de670
00000000002de658	mov	x19, x0
00000000002de65c	add	x8, sp, #0x18
00000000002de660	add	x0, x8, #0x8
00000000002de664	bl	__ZN5boost6detail12shared_countD2Ev
00000000002de668	b	0x2de670
00000000002de66c	mov	x19, x0
00000000002de670	add	x0, sp, #0x28
00000000002de674	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000002de678	mov	x0, x19
00000000002de67c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `sqlite3_cpp::reactionDatabase::getAllIDs(std::__1::vector<int, std::__1::allocator<int>>&) const`

- **符号原名**：`__ZNK11sqlite3_cpp16reactionDatabase9getAllIDsERNSt3__16vectorIiNS1_9allocatorIiEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：120 行

```asm
00000000002df1f0	sub	sp, sp, #0x90
00000000002df1f4	stp	x24, x23, [sp, #0x50]
00000000002df1f8	stp	x22, x21, [sp, #0x60]
00000000002df1fc	stp	x20, x19, [sp, #0x70]
00000000002df200	stp	x29, x30, [sp, #0x80]
00000000002df204	add	x29, sp, #0x80
00000000002df208	mov	x19, x1
00000000002df20c	mov	x21, x0
00000000002df210	ldr	x8, [x1]
00000000002df214	str	x8, [x1, #0x8]
00000000002df218	adrp	x1, 1603 ; 0x922000
00000000002df21c	add	x1, x1, #0x71a ; literal pool for: "SELECT r.reactionId FROM reactions r, reactionAttributes ra WHERE r.reactionid = ra.reactionid AND ra.key='omit' AND ra.value = 0 ORDER BY 1;"
00000000002df220	add	x22, sp, #0x28
00000000002df224	add	x0, sp, #0x28
00000000002df228	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002df22c	mov	w0, #0x28
00000000002df230	bl	0x889298 ; symbol stub for: __Znwm
00000000002df234	mov	x20, x0
00000000002df238	ldrsb	w8, [sp, #0x3f]
00000000002df23c	ldr	x9, [sp, #0x28]
00000000002df240	cmp	w8, #0x0
00000000002df244	csel	x2, x9, x22, lt
00000000002df248	mov	x1, x21
00000000002df24c	mov	w3, #-0x1
00000000002df250	bl	__ZN11sqlite3_cpp9statementC2ERKNS_8databaseEPKci
00000000002df254	add	x0, sp, #0x18
00000000002df258	mov	x1, x20
00000000002df25c	bl	__ZN5boost10shared_ptrIN11sqlite3_cpp5queryEEC2IS2_EEPT_
00000000002df260	ldr	x1, [sp, #0x18]
00000000002df264	add	x0, sp, #0x40
00000000002df268	bl	__ZN11sqlite3_cpp5query14query_iteratorC2EPS0_
00000000002df26c	ldp	x8, x9, [sp, #0x40]
00000000002df270	stp	x8, x9, [sp, #0x8]
00000000002df274	add	x20, x19, #0x10
00000000002df278	mov	x22, #0x7ffffffffffffffc
00000000002df27c	mov	x23, #0x3fffffffffffffff
00000000002df280	ldr	w8, [sp, #0x10]
00000000002df284	cmp	w8, #0x65
00000000002df288	b.eq	0x2df344
00000000002df28c	ldr	x8, [sp, #0x8]
00000000002df290	ldr	x0, [x8, #0x18]
00000000002df294	mov	w1, #0x0
00000000002df298	bl	0x889a00 ; symbol stub for: _sqlite3_column_int
00000000002df29c	mov	x21, x0
00000000002df2a0	ldp	x9, x8, [x19, #0x8]
00000000002df2a4	cmp	x9, x8
00000000002df2a8	b.hs	0x2df2b8
00000000002df2ac	str	w21, [x9], #0x4
00000000002df2b0	str	x9, [x19, #0x8]
00000000002df2b4	b	0x2df338
00000000002df2b8	ldr	x0, [x19]
00000000002df2bc	sub	x10, x9, x0
00000000002df2c0	asr	x24, x10, #2
00000000002df2c4	add	x10, x24, #0x1
00000000002df2c8	lsr	x11, x10, #62
00000000002df2cc	cbnz	x11, 0x2df378
00000000002df2d0	sub	x8, x8, x0
00000000002df2d4	asr	x11, x8, #1
00000000002df2d8	cmp	x11, x10
00000000002df2dc	csel	x10, x11, x10, hi
00000000002df2e0	cmp	x8, x22
00000000002df2e4	csel	x1, x10, x23, lo
00000000002df2e8	cbz	x1, 0x2df300
00000000002df2ec	mov	x0, x20
00000000002df2f0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000002df2f4	mov	x8, x0
00000000002df2f8	ldp	x0, x9, [x19]
00000000002df2fc	b	0x2df304
00000000002df300	mov	x8, #0x0
00000000002df304	add	x10, x8, x24, lsl #2
00000000002df308	mov	x11, x10
00000000002df30c	str	w21, [x11], #0x4
00000000002df310	cmp	x9, x0
00000000002df314	b.eq	0x2df324
00000000002df318	ldr	w12, [x9, #-0x4]!
00000000002df31c	str	w12, [x10, #-0x4]!
00000000002df320	b	0x2df310
00000000002df324	add	x8, x8, x1, lsl #2
00000000002df328	stp	x10, x11, [x19]
00000000002df32c	str	x8, [x19, #0x10]
00000000002df330	cbz	x0, 0x2df338
00000000002df334	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002df338	add	x0, sp, #0x8
00000000002df33c	bl	__ZN11sqlite3_cpp5query14query_iterator9incrementEv
00000000002df340	b	0x2df280
00000000002df344	add	x8, sp, #0x18
00000000002df348	add	x0, x8, #0x8
00000000002df34c	bl	__ZN5boost6detail12shared_countD2Ev
00000000002df350	ldrsb	w8, [sp, #0x3f]
00000000002df354	tbz	w8, #0x1f, 0x2df360
00000000002df358	ldr	x0, [sp, #0x28]
00000000002df35c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002df360	ldp	x29, x30, [sp, #0x80]
00000000002df364	ldp	x20, x19, [sp, #0x70]
00000000002df368	ldp	x22, x21, [sp, #0x60]
00000000002df36c	ldp	x24, x23, [sp, #0x50]
00000000002df370	add	sp, sp, #0x90
00000000002df374	ret
00000000002df378	mov	x0, x19
00000000002df37c	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
00000000002df380	brk	#0x1
00000000002df384	b	0x2df3a8
00000000002df388	mov	x19, x0
00000000002df38c	mov	x0, x20
00000000002df390	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002df394	b	0x2df3b8
00000000002df398	mov	x19, x0
00000000002df39c	b	0x2df3b8
00000000002df3a0	b	0x2df3a8
00000000002df3a4	b	0x2df3a8
00000000002df3a8	mov	x19, x0
00000000002df3ac	add	x8, sp, #0x18
00000000002df3b0	add	x0, x8, #0x8
00000000002df3b4	bl	__ZN5boost6detail12shared_countD2Ev
00000000002df3b8	ldrsb	w8, [sp, #0x3f]
00000000002df3bc	tbz	w8, #0x1f, 0x2df3c8
00000000002df3c0	ldr	x0, [sp, #0x28]
00000000002df3c4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002df3c8	mov	x0, x19
00000000002df3cc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `sqlite3_cpp::reactionDatabase::getStatistics(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, double&, double&, long long&)`

- **符号原名**：`__ZN11sqlite3_cpp16reactionDatabase13getStatisticsERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERdSA_Rx`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：106 行

```asm
00000000002dde48	sub	sp, sp, #0x90
00000000002dde4c	stp	x24, x23, [sp, #0x50]
00000000002dde50	stp	x22, x21, [sp, #0x60]
00000000002dde54	stp	x20, x19, [sp, #0x70]
00000000002dde58	stp	x29, x30, [sp, #0x80]
00000000002dde5c	add	x29, sp, #0x80
00000000002dde60	mov	x19, x4
00000000002dde64	mov	x20, x3
00000000002dde68	mov	x21, x2
00000000002dde6c	mov	x22, x1
00000000002dde70	mov	x23, x0
00000000002dde74	str	xzr, [x3]
00000000002dde78	str	xzr, [x2]
00000000002dde7c	str	xzr, [x4]
00000000002dde80	adrp	x1, 1605 ; 0x922000
00000000002dde84	add	x1, x1, #0x4bb ; literal pool for: "SELECT (SUM((t.?1 - sub1.a) * (t.?1 - sub1.a))) /(sub2.b-1) as variance from ?2,(SELECT AVG(?1) AS a FROM ?2) AS sub1,(SELECT count(*) as b from ?2) as sub2;"
00000000002dde88	add	x24, sp, #0x28
00000000002dde8c	add	x0, sp, #0x28
00000000002dde90	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002dde94	ldrsb	w8, [sp, #0x3f]
00000000002dde98	ldr	x9, [sp, #0x28]
00000000002dde9c	cmp	w8, #0x0
00000000002ddea0	csel	x2, x9, x24, lt
00000000002ddea4	mov	x0, sp
00000000002ddea8	mov	x1, x23
00000000002ddeac	mov	w3, #-0x1
00000000002ddeb0	bl	__ZN11sqlite3_cpp9statementC2ERKNS_8databaseEPKci
00000000002ddeb4	ldr	x8, [x23]
00000000002ddeb8	ldr	x8, [x8, #0x70]
00000000002ddebc	mov	x0, x23
00000000002ddec0	mov	x1, x22
00000000002ddec4	blr	x8
00000000002ddec8	mov	x23, x0
00000000002ddecc	ldrsb	w8, [x22, #0x17]
00000000002dded0	ldr	x9, [x22]
00000000002dded4	cmp	w8, #0x0
00000000002dded8	csel	x8, x9, x22, lt
00000000002ddedc	adrp	x9, 1605 ; 0x922000
00000000002ddee0	add	x9, x9, #0x559 ; literal pool for: "value"
00000000002ddee4	cmp	w0, #0x0
00000000002ddee8	csel	x22, x8, x9, gt
00000000002ddeec	ldr	x24, [sp, #0x18]
00000000002ddef0	mov	x0, x22
00000000002ddef4	bl	0x889ba4 ; symbol stub for: _strlen
00000000002ddef8	mov	x3, x0
00000000002ddefc	mov	x0, x24
00000000002ddf00	mov	w1, #0x1
00000000002ddf04	mov	x2, x22
00000000002ddf08	mov	x4, #-0x1
00000000002ddf0c	bl	0x8899a0 ; symbol stub for: _sqlite3_bind_text
00000000002ddf10	adrp	x8, 1605 ; 0x922000
00000000002ddf14	add	x8, x8, #0x569 ; literal pool for: "ReactionAttributes"
00000000002ddf18	adrp	x9, 1605 ; 0x922000
00000000002ddf1c	add	x9, x9, #0x55f ; literal pool for: "Reactions"
00000000002ddf20	mov	w10, #0x12
00000000002ddf24	mov	w11, #0x9
00000000002ddf28	cmp	w23, #0x0
00000000002ddf2c	csel	w3, w11, w10, gt
00000000002ddf30	csel	x2, x9, x8, gt
00000000002ddf34	ldr	x0, [sp, #0x18]
00000000002ddf38	mov	w1, #0x2
00000000002ddf3c	mov	x4, #-0x1
00000000002ddf40	bl	0x8899a0 ; symbol stub for: _sqlite3_bind_text
00000000002ddf44	add	x0, sp, #0x40
00000000002ddf48	mov	x1, sp
00000000002ddf4c	bl	__ZN11sqlite3_cpp5query14query_iteratorC2EPS0_
00000000002ddf50	ldr	x22, [sp, #0x40]
00000000002ddf54	ldr	x0, [x22, #0x18]
00000000002ddf58	mov	w1, #0x0
00000000002ddf5c	bl	0x8899f4 ; symbol stub for: _sqlite3_column_double
00000000002ddf60	str	d0, [x21]
00000000002ddf64	ldr	x0, [x22, #0x18]
00000000002ddf68	mov	w1, #0x1
00000000002ddf6c	bl	0x8899f4 ; symbol stub for: _sqlite3_column_double
00000000002ddf70	str	d0, [x20]
00000000002ddf74	ldr	x0, [x22, #0x18]
00000000002ddf78	mov	w1, #0x2
00000000002ddf7c	bl	0x889a0c ; symbol stub for: _sqlite3_column_int64
00000000002ddf80	str	x0, [x19]
00000000002ddf84	mov	x0, sp
00000000002ddf88	bl	__ZN11sqlite3_cpp9statementD2Ev
00000000002ddf8c	ldrsb	w8, [sp, #0x3f]
00000000002ddf90	tbz	w8, #0x1f, 0x2ddf9c
00000000002ddf94	ldr	x0, [sp, #0x28]
00000000002ddf98	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ddf9c	ldp	x29, x30, [sp, #0x80]
00000000002ddfa0	ldp	x20, x19, [sp, #0x70]
00000000002ddfa4	ldp	x22, x21, [sp, #0x60]
00000000002ddfa8	ldp	x24, x23, [sp, #0x50]
00000000002ddfac	add	sp, sp, #0x90
00000000002ddfb0	ret
00000000002ddfb4	b	0x2ddfcc
00000000002ddfb8	b	0x2ddfcc
00000000002ddfbc	b	0x2ddfcc
00000000002ddfc0	b	0x2ddfcc
00000000002ddfc4	mov	x19, x0
00000000002ddfc8	b	0x2ddfd8
00000000002ddfcc	mov	x19, x0
00000000002ddfd0	mov	x0, sp
00000000002ddfd4	bl	__ZN11sqlite3_cpp9statementD2Ev
00000000002ddfd8	ldrsb	w8, [sp, #0x3f]
00000000002ddfdc	tbz	w8, #0x1f, 0x2ddfe8
00000000002ddfe0	ldr	x0, [sp, #0x28]
00000000002ddfe4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ddfe8	mov	x0, x19
00000000002ddfec	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `sqlite3_cpp::reactionDatabase::getFileName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK11sqlite3_cpp16reactionDatabase11getFileNameERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：103 行

```asm
00000000002ddb70	sub	sp, sp, #0x50
00000000002ddb74	stp	x22, x21, [sp, #0x20]
00000000002ddb78	stp	x20, x19, [sp, #0x30]
00000000002ddb7c	stp	x29, x30, [sp, #0x40]
00000000002ddb80	add	x29, sp, #0x40
00000000002ddb84	mov	x20, x1
00000000002ddb88	mov	x19, x8
00000000002ddb8c	adrp	x1, 1596 ; 0x919000
00000000002ddb90	add	x1, x1, #0xe9 ; literal pool for: ".sqlite"
00000000002ddb94	add	x21, sp, #0x8
00000000002ddb98	add	x0, sp, #0x8
00000000002ddb9c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002ddba0	ldrb	w8, [x20, #0x17]
00000000002ddba4	sxtb	w9, w8
00000000002ddba8	ldp	x10, x11, [x20]
00000000002ddbac	cmp	w9, #0x0
00000000002ddbb0	csel	x10, x10, x20, lt
00000000002ddbb4	csel	x9, x11, x8, lt
00000000002ddbb8	ldrb	w11, [sp, #0x1f]
00000000002ddbbc	sxtb	w8, w11
00000000002ddbc0	ldp	x0, x12, [sp, #0x8]
00000000002ddbc4	cmp	w8, #0x0
00000000002ddbc8	csel	x13, x0, x21, lt
00000000002ddbcc	csel	x11, x12, x11, lt
00000000002ddbd0	add	x12, x10, x9
00000000002ddbd4	cmp	x9, #0x0
00000000002ddbd8	ccmp	x11, #0x0, #0x4, ne
00000000002ddbdc	b.ne	0x2ddc04
00000000002ddbe0	mov	x14, x12
00000000002ddbe4	sub	x10, x14, x10
00000000002ddbe8	cmp	x14, x12
00000000002ddbec	ccmp	x11, #0x0, #0x4, eq
00000000002ddbf0	ccmn	x10, #0x1, #0x4, eq
00000000002ddbf4	b.ne	0x2ddc64
00000000002ddbf8	mov	w21, #0x0
00000000002ddbfc	tbz	w8, #0x1f, 0x2ddc74
00000000002ddc00	b	0x2ddc94
00000000002ddc04	ldrb	w15, [x13]
00000000002ddc08	mov	x16, x10
00000000002ddc0c	mov	x14, x12
00000000002ddc10	ldrb	w17, [x16]
00000000002ddc14	cmp	w17, w15
00000000002ddc18	b.eq	0x2ddc2c
00000000002ddc1c	add	x16, x16, #0x1
00000000002ddc20	cmp	x16, x12
00000000002ddc24	b.ne	0x2ddc10
00000000002ddc28	b	0x2ddbe4
00000000002ddc2c	mov	w17, #0x1
00000000002ddc30	cmp	x11, x17
00000000002ddc34	b.eq	0x2ddc5c
00000000002ddc38	add	x1, x16, x17
00000000002ddc3c	cmp	x1, x12
00000000002ddc40	b.eq	0x2ddbe4
00000000002ddc44	ldrb	w1, [x1]
00000000002ddc48	ldrb	w2, [x13, x17]
00000000002ddc4c	add	x17, x17, #0x1
00000000002ddc50	cmp	w1, w2
00000000002ddc54	b.eq	0x2ddc30
00000000002ddc58	b	0x2ddc1c
00000000002ddc5c	mov	x14, x16
00000000002ddc60	b	0x2ddc1c
00000000002ddc64	sub	x9, x9, x11
00000000002ddc68	cmp	x10, x9
00000000002ddc6c	cset	w21, eq
00000000002ddc70	tbnz	w8, #0x1f, 0x2ddc94
00000000002ddc74	cbz	w21, 0x2ddc9c
00000000002ddc78	ldrsb	w8, [x20, #0x17]
00000000002ddc7c	tbnz	w8, #0x1f, 0x2ddcd0
00000000002ddc80	ldr	q0, [x20]
00000000002ddc84	str	q0, [x19]
00000000002ddc88	ldr	x8, [x20, #0x10]
00000000002ddc8c	str	x8, [x19, #0x10]
00000000002ddc90	b	0x2ddcdc
00000000002ddc94	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ddc98	cbnz	w21, 0x2ddc78
00000000002ddc9c	adrp	x1, 1596 ; 0x919000
00000000002ddca0	add	x1, x1, #0xe9 ; literal pool for: ".sqlite"
00000000002ddca4	add	x0, sp, #0x8
00000000002ddca8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002ddcac	add	x1, sp, #0x8
00000000002ddcb0	mov	x8, x19
00000000002ddcb4	mov	x0, x20
00000000002ddcb8	bl	__ZNSt3__1plB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EERKS9_SB_
00000000002ddcbc	ldrsb	w8, [sp, #0x1f]
00000000002ddcc0	tbz	w8, #0x1f, 0x2ddcdc
00000000002ddcc4	ldr	x0, [sp, #0x8]
00000000002ddcc8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ddccc	b	0x2ddcdc
00000000002ddcd0	ldp	x1, x2, [x20]
00000000002ddcd4	mov	x0, x19
00000000002ddcd8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002ddcdc	ldp	x29, x30, [sp, #0x40]
00000000002ddce0	ldp	x20, x19, [sp, #0x30]
00000000002ddce4	ldp	x22, x21, [sp, #0x20]
00000000002ddce8	add	sp, sp, #0x50
00000000002ddcec	ret
00000000002ddcf0	mov	x19, x0
00000000002ddcf4	ldrsb	w8, [sp, #0x1f]
00000000002ddcf8	tbz	w8, #0x1f, 0x2ddd04
00000000002ddcfc	ldr	x0, [sp, #0x8]
00000000002ddd00	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ddd04	mov	x0, x19
00000000002ddd08	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `sqlite3_cpp::reactionDatabase::mainTableField(int) const`

- **符号原名**：`__ZNK11sqlite3_cpp16reactionDatabase14mainTableFieldEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：98 行

```asm
00000000002df628	sub	sp, sp, #0x160
00000000002df62c	stp	x28, x27, [sp, #0x120]
00000000002df630	stp	x22, x21, [sp, #0x130]
00000000002df634	stp	x20, x19, [sp, #0x140]
00000000002df638	stp	x29, x30, [sp, #0x150]
00000000002df63c	add	x29, sp, #0x150
00000000002df640	mov	x19, x0
00000000002df644	subs	w22, w1, #0x1
00000000002df648	b.lt	0x2df6c8
00000000002df64c	mov	x21, x1
00000000002df650	mov	x20, x8
00000000002df654	ldr	x8, [x19]
00000000002df658	ldr	x8, [x8, #0x90]
00000000002df65c	mov	x0, x19
00000000002df660	blr	x8
00000000002df664	cmp	w0, w21
00000000002df668	b.lt	0x2df6c8
00000000002df66c	ldr	x8, [x19, #0xf0]
00000000002df670	mov	w9, #0x18
00000000002df674	umaddl	x8, w22, w9, x8
00000000002df678	ldrsb	w9, [x8, #0x17]
00000000002df67c	tbnz	w9, #0x1f, 0x2df6a8
00000000002df680	ldr	q0, [x8]
00000000002df684	ldr	x8, [x8, #0x10]
00000000002df688	str	x8, [x20, #0x10]
00000000002df68c	str	q0, [x20]
00000000002df690	ldp	x29, x30, [sp, #0x150]
00000000002df694	ldp	x20, x19, [sp, #0x140]
00000000002df698	ldp	x22, x21, [sp, #0x130]
00000000002df69c	ldp	x28, x27, [sp, #0x120]
00000000002df6a0	add	sp, sp, #0x160
00000000002df6a4	ret
00000000002df6a8	ldp	x1, x2, [x8]
00000000002df6ac	mov	x0, x20
00000000002df6b0	ldp	x29, x30, [sp, #0x150]
00000000002df6b4	ldp	x20, x19, [sp, #0x140]
00000000002df6b8	ldp	x22, x21, [sp, #0x130]
00000000002df6bc	ldp	x28, x27, [sp, #0x120]
00000000002df6c0	add	sp, sp, #0x160
00000000002df6c4	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002df6c8	add	x0, sp, #0x18
00000000002df6cc	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000002df6d0	adrp	x1, 1603 ; 0x922000
00000000002df6d4	add	x1, x1, #0x81e ; literal pool for: "out of bounds error: valid indices are between 1 and "
00000000002df6d8	add	x0, sp, #0x18
00000000002df6dc	mov	w2, #0x35
00000000002df6e0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002df6e4	mov	x20, x0
00000000002df6e8	ldr	x8, [x19]
00000000002df6ec	ldr	x8, [x8, #0x90]
00000000002df6f0	mov	x0, x19
00000000002df6f4	blr	x8
00000000002df6f8	mov	x1, x0
00000000002df6fc	mov	x0, x20
00000000002df700	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000002df704	mov	w0, #0x18
00000000002df708	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000002df70c	mov	x19, x0
00000000002df710	add	x8, sp, #0x18
00000000002df714	add	x0, x8, #0x8
00000000002df718	mov	x8, sp
00000000002df71c	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000002df720	mov	w21, #0x1
00000000002df724	mov	x1, sp
00000000002df728	mov	x0, x19
00000000002df72c	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002df730	adrp	x8, 1735 ; 0x9a6000
00000000002df734	add	x8, x8, #0x3c0
00000000002df738	add	x8, x8, #0x10
00000000002df73c	str	x8, [x19]
00000000002df740	mov	w8, #-0x1
00000000002df744	str	w8, [x19, #0x10]
00000000002df748	mov	w21, #0x0
00000000002df74c	adrp	x1, 1735 ; 0x9a6000
00000000002df750	add	x1, x1, #0x3a8
00000000002df754	adrp	x2, -655 ; 0x50000
00000000002df758	add	x2, x2, #0xd64
00000000002df75c	mov	x0, x19
00000000002df760	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000002df764	brk	#0x1
00000000002df768	mov	x20, x0
00000000002df76c	ldrsb	w8, [sp, #0x17]
00000000002df770	tbz	w8, #0x1f, 0x2df784
00000000002df774	ldr	x0, [sp]
00000000002df778	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002df77c	tbnz	w21, #0x0, 0x2df790
00000000002df780	b	0x2df7a0
00000000002df784	cbnz	w21, 0x2df790
00000000002df788	b	0x2df7a0
00000000002df78c	mov	x20, x0
00000000002df790	mov	x0, x19
00000000002df794	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000002df798	b	0x2df7a0
00000000002df79c	mov	x20, x0
00000000002df7a0	add	x0, sp, #0x18
00000000002df7a4	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000002df7a8	mov	x0, x20
00000000002df7ac	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `sqlite3_cpp::statement::prepare_impl(char const*)`

- **符号原名**：`__ZN11sqlite3_cpp9statement12prepare_implEPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：87 行

```asm
00000000002e0d7c	sub	sp, sp, #0x50
00000000002e0d80	stp	x22, x21, [sp, #0x20]
00000000002e0d84	stp	x20, x19, [sp, #0x30]
00000000002e0d88	stp	x29, x30, [sp, #0x40]
00000000002e0d8c	add	x29, sp, #0x40
00000000002e0d90	mov	x21, x1
00000000002e0d94	mov	x20, x0
00000000002e0d98	ldr	x8, [x0, #0x10]
00000000002e0d9c	ldr	x22, [x8, #0x8]
00000000002e0da0	mov	x0, x1
00000000002e0da4	bl	0x889ba4 ; symbol stub for: _strlen
00000000002e0da8	mov	x2, x0
00000000002e0dac	add	x3, x20, #0x18
00000000002e0db0	add	x19, x20, #0x20
00000000002e0db4	mov	x0, x22
00000000002e0db8	mov	x1, x21
00000000002e0dbc	mov	x4, x19
00000000002e0dc0	bl	0x889ac0 ; symbol stub for: _sqlite3_prepare_v2
00000000002e0dc4	cbnz	w0, 0x2e0e34
00000000002e0dc8	ldr	x20, [x19]
00000000002e0dcc	ldrb	w8, [x20]
00000000002e0dd0	cbz	w8, 0x2e0e1c
00000000002e0dd4	adrp	x21, 1732 ; 0x9a4000
00000000002e0dd8	ldr	x21, [x21, #0xf8] ; literal pool symbol address: __DefaultRuneLocale
00000000002e0ddc	sxtb	w0, w8
00000000002e0de0	tbnz	w8, #0x7, 0x2e0df8
00000000002e0de4	add	x8, x21, w0, uxtw #2
00000000002e0de8	ldr	w8, [x8, #0x3c]
00000000002e0dec	and	w0, w8, #0x4000
00000000002e0df0	cbnz	w0, 0x2e0e04
00000000002e0df4	b	0x2e0e1c
00000000002e0df8	mov	w1, #0x4000
00000000002e0dfc	bl	0x889364 ; symbol stub for: ___maskrune
00000000002e0e00	cbz	w0, 0x2e0e1c
00000000002e0e04	ldrb	w8, [x20, #0x1]!
00000000002e0e08	cbnz	w8, 0x2e0ddc
00000000002e0e0c	ldr	x8, [x19]
00000000002e0e10	cmp	x20, x8
00000000002e0e14	b.eq	0x2e0e1c
00000000002e0e18	str	x20, [x19]
00000000002e0e1c	mov	w0, #0x0
00000000002e0e20	ldp	x29, x30, [sp, #0x40]
00000000002e0e24	ldp	x20, x19, [sp, #0x30]
00000000002e0e28	ldp	x22, x21, [sp, #0x20]
00000000002e0e2c	add	sp, sp, #0x50
00000000002e0e30	ret
00000000002e0e34	mov	x21, x0
00000000002e0e38	mov	w0, #0x18
00000000002e0e3c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000002e0e40	mov	x19, x0
00000000002e0e44	ldr	x8, [x20, #0x10]
00000000002e0e48	ldr	x0, [x8, #0x8]
00000000002e0e4c	bl	0x889a78 ; symbol stub for: _sqlite3_errmsg
00000000002e0e50	mov	x1, x0
00000000002e0e54	add	x0, sp, #0x8
00000000002e0e58	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002e0e5c	mov	w22, #0x1
00000000002e0e60	add	x1, sp, #0x8
00000000002e0e64	mov	x0, x19
00000000002e0e68	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002e0e6c	adrp	x8, 1734 ; 0x9a6000
00000000002e0e70	add	x8, x8, #0x3c0
00000000002e0e74	add	x8, x8, #0x10
00000000002e0e78	str	x8, [x19]
00000000002e0e7c	str	w21, [x19, #0x10]
00000000002e0e80	mov	w22, #0x0
00000000002e0e84	adrp	x1, 1734 ; 0x9a6000
00000000002e0e88	add	x1, x1, #0x3a8
00000000002e0e8c	adrp	x2, -656 ; 0x50000
00000000002e0e90	add	x2, x2, #0xd64
00000000002e0e94	mov	x0, x19
00000000002e0e98	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000002e0e9c	brk	#0x1
00000000002e0ea0	mov	x20, x0
00000000002e0ea4	ldrsb	w8, [sp, #0x1f]
00000000002e0ea8	tbz	w8, #0x1f, 0x2e0ebc
00000000002e0eac	ldr	x0, [sp, #0x8]
00000000002e0eb0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002e0eb4	tbnz	w22, #0x0, 0x2e0ec8
00000000002e0eb8	b	0x2e0ed0
00000000002e0ebc	cbnz	w22, 0x2e0ec8
00000000002e0ec0	b	0x2e0ed0
00000000002e0ec4	mov	x20, x0
00000000002e0ec8	mov	x0, x19
00000000002e0ecc	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000002e0ed0	mov	x0, x20
00000000002e0ed4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `sqlite3_cpp::reactionDatabase::getReactionCommand(sqlite3_cpp::reactionDatabase::role)`

- **符号原名**：`__ZN11sqlite3_cpp16reactionDatabase18getReactionCommandENS0_4roleE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：75 行

```asm
00000000002ddd1c	sub	sp, sp, #0x60
00000000002ddd20	stp	x22, x21, [sp, #0x30]
00000000002ddd24	stp	x20, x19, [sp, #0x40]
00000000002ddd28	stp	x29, x30, [sp, #0x50]
00000000002ddd2c	add	x29, sp, #0x50
00000000002ddd30	mov	x21, x1
00000000002ddd34	mov	x20, x0
00000000002ddd38	mov	x19, x8
00000000002ddd3c	adrp	x1, 1605 ; 0x922000
00000000002ddd40	add	x1, x1, #0x3af ; literal pool for: "REPLACE INTO Reactions(reactionId,parentReactionId,title,description,reagents,conditions,solvents,yield, purity,netBondGain,reactionCost,greenScore,atomEfficiency,approximateReagentCount) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?); "
00000000002ddd44	add	x0, sp, #0x18
00000000002ddd48	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002ddd4c	adrp	x1, 1605 ; 0x922000
00000000002ddd50	add	x1, x1, #0x491 ; literal pool for: "DELETE FROM Reactions where reactionId=? "
00000000002ddd54	mov	x0, sp
00000000002ddd58	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002ddd5c	cmp	w21, #0x2
00000000002ddd60	b.ne	0x2ddd94
00000000002ddd64	mov	w0, #0x28
00000000002ddd68	bl	0x889298 ; symbol stub for: __Znwm
00000000002ddd6c	mov	x21, x0
00000000002ddd70	ldrsb	w8, [sp, #0x17]
00000000002ddd74	ldr	x9, [sp]
00000000002ddd78	cmp	w8, #0x0
00000000002ddd7c	mov	x8, sp
00000000002ddd80	csel	x2, x9, x8, lt
00000000002ddd84	mov	x1, x20
00000000002ddd88	mov	w3, #-0x1
00000000002ddd8c	bl	__ZN11sqlite3_cpp9statementC2ERKNS_8databaseEPKci
00000000002ddd90	b	0x2dddc0
00000000002ddd94	mov	w0, #0x28
00000000002ddd98	bl	0x889298 ; symbol stub for: __Znwm
00000000002ddd9c	mov	x21, x0
00000000002ddda0	ldrsb	w8, [sp, #0x2f]
00000000002ddda4	ldr	x9, [sp, #0x18]
00000000002ddda8	cmp	w8, #0x0
00000000002dddac	add	x8, sp, #0x18
00000000002dddb0	csel	x2, x9, x8, lt
00000000002dddb4	mov	x1, x20
00000000002dddb8	mov	w3, #-0x1
00000000002dddbc	bl	__ZN11sqlite3_cpp9statementC2ERKNS_8databaseEPKci
00000000002dddc0	mov	x0, x19
00000000002dddc4	mov	x1, x21
00000000002dddc8	bl	__ZN5boost10shared_ptrIN11sqlite3_cpp7commandEEC2IS2_EEPT_
00000000002dddcc	ldrsb	w8, [sp, #0x17]
00000000002dddd0	tbz	w8, #0x1f, 0x2ddddc
00000000002dddd4	ldr	x0, [sp]
00000000002dddd8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ddddc	ldrsb	w8, [sp, #0x2f]
00000000002ddde0	tbz	w8, #0x1f, 0x2dddec
00000000002ddde4	ldr	x0, [sp, #0x18]
00000000002ddde8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002dddec	ldp	x29, x30, [sp, #0x50]
00000000002dddf0	ldp	x20, x19, [sp, #0x40]
00000000002dddf4	ldp	x22, x21, [sp, #0x30]
00000000002dddf8	add	sp, sp, #0x60
00000000002dddfc	ret
00000000002dde00	b	0x2dde04
00000000002dde04	mov	x19, x0
00000000002dde08	mov	x0, x21
00000000002dde0c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002dde10	b	0x2dde20
00000000002dde14	mov	x19, x0
00000000002dde18	b	0x2dde30
00000000002dde1c	mov	x19, x0
00000000002dde20	ldrsb	w8, [sp, #0x17]
00000000002dde24	tbz	w8, #0x1f, 0x2dde30
00000000002dde28	ldr	x0, [sp]
00000000002dde2c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002dde30	ldrsb	w8, [sp, #0x2f]
00000000002dde34	tbz	w8, #0x1f, 0x2dde40
00000000002dde38	ldr	x0, [sp, #0x18]
00000000002dde3c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002dde40	mov	x0, x19
00000000002dde44	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `sqlite3_cpp::reactionDatabase::getReactionAttributesCommand(sqlite3_cpp::reactionDatabase::role)`

- **符号原名**：`__ZN11sqlite3_cpp16reactionDatabase28getReactionAttributesCommandENS0_4roleE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：75 行

```asm
00000000002df3d0	sub	sp, sp, #0x60
00000000002df3d4	stp	x22, x21, [sp, #0x30]
00000000002df3d8	stp	x20, x19, [sp, #0x40]
00000000002df3dc	stp	x29, x30, [sp, #0x50]
00000000002df3e0	add	x29, sp, #0x50
00000000002df3e4	mov	x21, x1
00000000002df3e8	mov	x20, x0
00000000002df3ec	mov	x19, x8
00000000002df3f0	adrp	x1, 1603 ; 0x922000
00000000002df3f4	add	x1, x1, #0x7a8 ; literal pool for: "REPLACE INTO ReactionAttributes(reactionId,key,value) VALUES(?,?,?);"
00000000002df3f8	add	x0, sp, #0x18
00000000002df3fc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002df400	adrp	x1, 1603 ; 0x922000
00000000002df404	add	x1, x1, #0x7ed ; literal pool for: "DELETE FROM ReactionAttributes where reaction=?;"
00000000002df408	mov	x0, sp
00000000002df40c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002df410	cmp	w21, #0x2
00000000002df414	b.ne	0x2df448
00000000002df418	mov	w0, #0x28
00000000002df41c	bl	0x889298 ; symbol stub for: __Znwm
00000000002df420	mov	x21, x0
00000000002df424	ldrsb	w8, [sp, #0x17]
00000000002df428	ldr	x9, [sp]
00000000002df42c	cmp	w8, #0x0
00000000002df430	mov	x8, sp
00000000002df434	csel	x2, x9, x8, lt
00000000002df438	mov	x1, x20
00000000002df43c	mov	w3, #-0x1
00000000002df440	bl	__ZN11sqlite3_cpp9statementC2ERKNS_8databaseEPKci
00000000002df444	b	0x2df474
00000000002df448	mov	w0, #0x28
00000000002df44c	bl	0x889298 ; symbol stub for: __Znwm
00000000002df450	mov	x21, x0
00000000002df454	ldrsb	w8, [sp, #0x2f]
00000000002df458	ldr	x9, [sp, #0x18]
00000000002df45c	cmp	w8, #0x0
00000000002df460	add	x8, sp, #0x18
00000000002df464	csel	x2, x9, x8, lt
00000000002df468	mov	x1, x20
00000000002df46c	mov	w3, #-0x1
00000000002df470	bl	__ZN11sqlite3_cpp9statementC2ERKNS_8databaseEPKci
00000000002df474	mov	x0, x19
00000000002df478	mov	x1, x21
00000000002df47c	bl	__ZN5boost10shared_ptrIN11sqlite3_cpp7commandEEC2IS2_EEPT_
00000000002df480	ldrsb	w8, [sp, #0x17]
00000000002df484	tbz	w8, #0x1f, 0x2df490
00000000002df488	ldr	x0, [sp]
00000000002df48c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002df490	ldrsb	w8, [sp, #0x2f]
00000000002df494	tbz	w8, #0x1f, 0x2df4a0
00000000002df498	ldr	x0, [sp, #0x18]
00000000002df49c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002df4a0	ldp	x29, x30, [sp, #0x50]
00000000002df4a4	ldp	x20, x19, [sp, #0x40]
00000000002df4a8	ldp	x22, x21, [sp, #0x30]
00000000002df4ac	add	sp, sp, #0x60
00000000002df4b0	ret
00000000002df4b4	b	0x2df4b8
00000000002df4b8	mov	x19, x0
00000000002df4bc	mov	x0, x21
00000000002df4c0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002df4c4	b	0x2df4d4
00000000002df4c8	mov	x19, x0
00000000002df4cc	b	0x2df4e4
00000000002df4d0	mov	x19, x0
00000000002df4d4	ldrsb	w8, [sp, #0x17]
00000000002df4d8	tbz	w8, #0x1f, 0x2df4e4
00000000002df4dc	ldr	x0, [sp]
00000000002df4e0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002df4e4	ldrsb	w8, [sp, #0x2f]
00000000002df4e8	tbz	w8, #0x1f, 0x2df4f4
00000000002df4ec	ldr	x0, [sp, #0x18]
00000000002df4f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002df4f4	mov	x0, x19
00000000002df4f8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `sqlite3_cpp::reactionDatabase::mainTableType(int) const`

- **符号原名**：`__ZNK11sqlite3_cpp16reactionDatabase13mainTableTypeEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：75 行

```asm
00000000002df4fc	sub	sp, sp, #0x150
00000000002df500	stp	x22, x21, [sp, #0x120]
00000000002df504	stp	x20, x19, [sp, #0x130]
00000000002df508	stp	x29, x30, [sp, #0x140]
00000000002df50c	add	x29, sp, #0x140
00000000002df510	sub	w8, w1, #0x1
00000000002df514	cmp	w8, #0xe
00000000002df518	b.hs	0x2df53c
00000000002df51c	adrp	x9, 1666 ; 0x961000
00000000002df520	add	x9, x9, #0xcc4
00000000002df524	ldr	w0, [x9, w8, sxtw #2]
00000000002df528	ldp	x29, x30, [sp, #0x140]
00000000002df52c	ldp	x20, x19, [sp, #0x130]
00000000002df530	ldp	x22, x21, [sp, #0x120]
00000000002df534	add	sp, sp, #0x150
00000000002df538	ret
00000000002df53c	mov	x19, x0
00000000002df540	add	x0, sp, #0x18
00000000002df544	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000002df548	adrp	x1, 1603 ; 0x922000
00000000002df54c	add	x1, x1, #0x81e ; literal pool for: "out of bounds error: valid indices are between 1 and "
00000000002df550	add	x0, sp, #0x18
00000000002df554	mov	w2, #0x35
00000000002df558	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002df55c	mov	x20, x0
00000000002df560	ldr	x8, [x19]
00000000002df564	ldr	x8, [x8, #0x90]
00000000002df568	mov	x0, x19
00000000002df56c	blr	x8
00000000002df570	mov	x1, x0
00000000002df574	mov	x0, x20
00000000002df578	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000002df57c	mov	w0, #0x18
00000000002df580	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000002df584	mov	x19, x0
00000000002df588	add	x8, sp, #0x18
00000000002df58c	add	x0, x8, #0x8
00000000002df590	mov	x8, sp
00000000002df594	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000002df598	mov	w21, #0x1
00000000002df59c	mov	x1, sp
00000000002df5a0	mov	x0, x19
00000000002df5a4	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002df5a8	adrp	x8, 1735 ; 0x9a6000
00000000002df5ac	add	x8, x8, #0x3c0
00000000002df5b0	add	x8, x8, #0x10
00000000002df5b4	str	x8, [x19]
00000000002df5b8	mov	w8, #-0x1
00000000002df5bc	str	w8, [x19, #0x10]
00000000002df5c0	mov	w21, #0x0
00000000002df5c4	adrp	x1, 1735 ; 0x9a6000
00000000002df5c8	add	x1, x1, #0x3a8
00000000002df5cc	adrp	x2, -655 ; 0x50000
00000000002df5d0	add	x2, x2, #0xd64
00000000002df5d4	mov	x0, x19
00000000002df5d8	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000002df5dc	brk	#0x1
00000000002df5e0	mov	x20, x0
00000000002df5e4	ldrsb	w8, [sp, #0x17]
00000000002df5e8	tbz	w8, #0x1f, 0x2df5fc
00000000002df5ec	ldr	x0, [sp]
00000000002df5f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002df5f4	tbnz	w21, #0x0, 0x2df608
00000000002df5f8	b	0x2df618
00000000002df5fc	cbnz	w21, 0x2df608
00000000002df600	b	0x2df618
00000000002df604	mov	x20, x0
00000000002df608	mov	x0, x19
00000000002df60c	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000002df610	b	0x2df618
00000000002df614	mov	x20, x0
00000000002df618	add	x0, sp, #0x18
00000000002df61c	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000002df620	mov	x0, x20
00000000002df624	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `sqlite3_cpp::filterOutNulls(std::__1::vector<csGenericValue, std::__1::allocator<csGenericValue>> const&, std::__1::vector<double, std::__1::allocator<double>>&)`

- **符号原名**：`__ZN11sqlite3_cpp14filterOutNullsERKNSt3__16vectorI14csGenericValueNS0_9allocatorIS2_EEEERNS1_IdNS3_IdEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：72 行

```asm
00000000002dca84	stp	d9, d8, [sp, #-0x60]!
00000000002dca88	stp	x26, x25, [sp, #0x10]
00000000002dca8c	stp	x24, x23, [sp, #0x20]
00000000002dca90	stp	x22, x21, [sp, #0x30]
00000000002dca94	stp	x20, x19, [sp, #0x40]
00000000002dca98	stp	x29, x30, [sp, #0x50]
00000000002dca9c	add	x29, sp, #0x50
00000000002dcaa0	ldr	x8, [x1]
00000000002dcaa4	str	x8, [x1, #0x8]
00000000002dcaa8	ldp	x22, x8, [x0]
00000000002dcaac	cmp	x22, x8
00000000002dcab0	b.eq	0x2dcb80
00000000002dcab4	mov	x19, x1
00000000002dcab8	mov	x20, x0
00000000002dcabc	add	x21, x1, #0x10
00000000002dcac0	mov	x23, #0x7ffffffffffffff8
00000000002dcac4	mov	x24, #0x1fffffffffffffff
00000000002dcac8	ldr	w8, [x22]
00000000002dcacc	cmp	w8, #0x6
00000000002dcad0	b.eq	0x2dcb70
00000000002dcad4	ldr	d8, [x22, #0x8]
00000000002dcad8	ldp	x9, x8, [x19, #0x8]
00000000002dcadc	cmp	x9, x8
00000000002dcae0	b.hs	0x2dcaf0
00000000002dcae4	str	d8, [x9], #0x8
00000000002dcae8	str	x9, [x19, #0x8]
00000000002dcaec	b	0x2dcb70
00000000002dcaf0	ldr	x0, [x19]
00000000002dcaf4	sub	x10, x9, x0
00000000002dcaf8	asr	x25, x10, #3
00000000002dcafc	add	x10, x25, #0x1
00000000002dcb00	lsr	x11, x10, #61
00000000002dcb04	cbnz	x11, 0x2dcb9c
00000000002dcb08	sub	x8, x8, x0
00000000002dcb0c	asr	x11, x8, #2
00000000002dcb10	cmp	x11, x10
00000000002dcb14	csel	x10, x11, x10, hi
00000000002dcb18	cmp	x8, x23
00000000002dcb1c	csel	x1, x10, x24, lo
00000000002dcb20	cbz	x1, 0x2dcb38
00000000002dcb24	mov	x0, x21
00000000002dcb28	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIdEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000002dcb2c	mov	x8, x0
00000000002dcb30	ldp	x0, x9, [x19]
00000000002dcb34	b	0x2dcb3c
00000000002dcb38	mov	x8, #0x0
00000000002dcb3c	add	x10, x8, x25, lsl #3
00000000002dcb40	mov	x11, x10
00000000002dcb44	str	d8, [x11], #0x8
00000000002dcb48	cmp	x9, x0
00000000002dcb4c	b.eq	0x2dcb5c
00000000002dcb50	ldr	d0, [x9, #-0x8]!
00000000002dcb54	str	d0, [x10, #-0x8]!
00000000002dcb58	b	0x2dcb48
00000000002dcb5c	add	x8, x8, x1, lsl #3
00000000002dcb60	stp	x10, x11, [x19]
00000000002dcb64	str	x8, [x19, #0x10]
00000000002dcb68	cbz	x0, 0x2dcb70
00000000002dcb6c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002dcb70	add	x22, x22, #0x10
00000000002dcb74	ldr	x8, [x20, #0x8]
00000000002dcb78	cmp	x22, x8
00000000002dcb7c	b.ne	0x2dcac8
00000000002dcb80	ldp	x29, x30, [sp, #0x50]
00000000002dcb84	ldp	x20, x19, [sp, #0x40]
00000000002dcb88	ldp	x22, x21, [sp, #0x30]
00000000002dcb8c	ldp	x24, x23, [sp, #0x20]
00000000002dcb90	ldp	x26, x25, [sp, #0x10]
00000000002dcb94	ldp	d9, d8, [sp], #0x60
00000000002dcb98	ret
00000000002dcb9c	mov	x0, x19
00000000002dcba0	bl	__ZNKSt3__16vectorIdNS_9allocatorIdEEE20__throw_length_errorB8ue170006Ev
```

### `sqlite3_cpp::transaction::~transaction()`

- **符号原名**：`__ZN11sqlite3_cpp11transactionD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：69 行

```asm
00000000002e17bc	sub	sp, sp, #0x50
00000000002e17c0	stp	x22, x21, [sp, #0x20]
00000000002e17c4	stp	x20, x19, [sp, #0x30]
00000000002e17c8	stp	x29, x30, [sp, #0x40]
00000000002e17cc	add	x29, sp, #0x40
00000000002e17d0	mov	x19, x0
00000000002e17d4	ldr	x8, [x0]
00000000002e17d8	cbz	x8, 0x2e1810
00000000002e17dc	adrp	x9, 1601 ; 0x922000
00000000002e17e0	add	x9, x9, #0x88e ; literal pool for: "COMMIT"
00000000002e17e4	ldrb	w10, [x19, #0x8]
00000000002e17e8	adrp	x11, 1601 ; 0x922000
00000000002e17ec	add	x11, x11, #0x895 ; literal pool for: "ROLLBACK"
00000000002e17f0	cmp	w10, #0x0
00000000002e17f4	csel	x1, x11, x9, eq
00000000002e17f8	ldr	x0, [x8, #0x8]
00000000002e17fc	mov	x2, #0x0
00000000002e1800	mov	x3, #0x0
00000000002e1804	mov	x4, #0x0
00000000002e1808	bl	0x889a84 ; symbol stub for: _sqlite3_exec
00000000002e180c	cbnz	w0, 0x2e1828
00000000002e1810	mov	x0, x19
00000000002e1814	ldp	x29, x30, [sp, #0x40]
00000000002e1818	ldp	x20, x19, [sp, #0x30]
00000000002e181c	ldp	x22, x21, [sp, #0x20]
00000000002e1820	add	sp, sp, #0x50
00000000002e1824	ret
00000000002e1828	mov	x20, x0
00000000002e182c	mov	w0, #0x18
00000000002e1830	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000002e1834	mov	x8, x19
00000000002e1838	mov	x19, x0
00000000002e183c	ldr	x8, [x8]
00000000002e1840	ldr	x0, [x8, #0x8]
00000000002e1844	bl	0x889a78 ; symbol stub for: _sqlite3_errmsg
00000000002e1848	mov	x1, x0
00000000002e184c	add	x0, sp, #0x8
00000000002e1850	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002e1854	mov	w21, #0x1
00000000002e1858	add	x1, sp, #0x8
00000000002e185c	mov	x0, x19
00000000002e1860	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002e1864	adrp	x8, 1733 ; 0x9a6000
00000000002e1868	add	x8, x8, #0x3c0
00000000002e186c	add	x8, x8, #0x10
00000000002e1870	str	x8, [x19]
00000000002e1874	str	w20, [x19, #0x10]
00000000002e1878	mov	w21, #0x0
00000000002e187c	adrp	x1, 1733 ; 0x9a6000
00000000002e1880	add	x1, x1, #0x3a8
00000000002e1884	adrp	x2, -657 ; 0x50000
00000000002e1888	add	x2, x2, #0xd64
00000000002e188c	mov	x0, x19
00000000002e1890	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000002e1894	brk	#0x1
00000000002e1898	mov	x20, x0
00000000002e189c	ldrsb	w8, [sp, #0x1f]
00000000002e18a0	tbz	w8, #0x1f, 0x2e18b4
00000000002e18a4	ldr	x0, [sp, #0x8]
00000000002e18a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002e18ac	tbnz	w21, #0x0, 0x2e18c0
00000000002e18b0	b	0x2e18c8
00000000002e18b4	cbnz	w21, 0x2e18c0
00000000002e18b8	b	0x2e18c8
00000000002e18bc	mov	x20, x0
00000000002e18c0	mov	x0, x19
00000000002e18c4	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000002e18c8	mov	x0, x20
00000000002e18cc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `sqlite3_cpp::query::query_iterator::query_iterator(sqlite3_cpp::query*)`

- **符号原名**：`__ZN11sqlite3_cpp5query14query_iteratorC2EPS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：63 行

```asm
00000000002e1548	sub	sp, sp, #0x50
00000000002e154c	stp	x22, x21, [sp, #0x20]
00000000002e1550	stp	x20, x19, [sp, #0x30]
00000000002e1554	stp	x29, x30, [sp, #0x40]
00000000002e1558	add	x29, sp, #0x40
00000000002e155c	mov	x19, x0
00000000002e1560	str	x1, [x0]
00000000002e1564	ldr	x0, [x1, #0x18]
00000000002e1568	bl	0x889ae4 ; symbol stub for: _sqlite3_step
00000000002e156c	str	w0, [x19, #0x8]
00000000002e1570	and	w8, w0, #0xfffffffe
00000000002e1574	cmp	w8, #0x64
00000000002e1578	b.ne	0x2e1594
00000000002e157c	mov	x0, x19
00000000002e1580	ldp	x29, x30, [sp, #0x40]
00000000002e1584	ldp	x20, x19, [sp, #0x30]
00000000002e1588	ldp	x22, x21, [sp, #0x20]
00000000002e158c	add	sp, sp, #0x50
00000000002e1590	ret
00000000002e1594	mov	w0, #0x18
00000000002e1598	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000002e159c	mov	x8, x19
00000000002e15a0	mov	x19, x0
00000000002e15a4	mov	x20, x8
00000000002e15a8	ldr	x8, [x8]
00000000002e15ac	ldr	x8, [x8, #0x10]
00000000002e15b0	ldr	x0, [x8, #0x8]
00000000002e15b4	bl	0x889a78 ; symbol stub for: _sqlite3_errmsg
00000000002e15b8	mov	x1, x0
00000000002e15bc	add	x0, sp, #0x8
00000000002e15c0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002e15c4	ldr	w20, [x20, #0x8]
00000000002e15c8	mov	w21, #0x1
00000000002e15cc	add	x1, sp, #0x8
00000000002e15d0	mov	x0, x19
00000000002e15d4	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002e15d8	adrp	x8, 1733 ; 0x9a6000
00000000002e15dc	add	x8, x8, #0x3c0
00000000002e15e0	add	x8, x8, #0x10
00000000002e15e4	str	x8, [x19]
00000000002e15e8	str	w20, [x19, #0x10]
00000000002e15ec	mov	w21, #0x0
00000000002e15f0	adrp	x1, 1733 ; 0x9a6000
00000000002e15f4	add	x1, x1, #0x3a8
00000000002e15f8	adrp	x2, -657 ; 0x50000
00000000002e15fc	add	x2, x2, #0xd64
00000000002e1600	mov	x0, x19
00000000002e1604	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000002e1608	brk	#0x1
00000000002e160c	mov	x20, x0
00000000002e1610	ldrsb	w8, [sp, #0x1f]
00000000002e1614	tbz	w8, #0x1f, 0x2e1628
00000000002e1618	ldr	x0, [sp, #0x8]
00000000002e161c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002e1620	tbnz	w21, #0x0, 0x2e1634
00000000002e1624	b	0x2e163c
00000000002e1628	cbnz	w21, 0x2e1634
00000000002e162c	b	0x2e163c
00000000002e1630	mov	x20, x0
00000000002e1634	mov	x0, x19
00000000002e1638	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000002e163c	mov	x0, x20
00000000002e1640	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `sqlite3_cpp::query::query_iterator::increment()`

- **符号原名**：`__ZN11sqlite3_cpp5query14query_iterator9incrementEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：62 行

```asm
00000000002e1648	sub	sp, sp, #0x50
00000000002e164c	stp	x22, x21, [sp, #0x20]
00000000002e1650	stp	x20, x19, [sp, #0x30]
00000000002e1654	stp	x29, x30, [sp, #0x40]
00000000002e1658	add	x29, sp, #0x40
00000000002e165c	mov	x19, x0
00000000002e1660	ldr	x8, [x0]
00000000002e1664	ldr	x0, [x8, #0x18]
00000000002e1668	bl	0x889ae4 ; symbol stub for: _sqlite3_step
00000000002e166c	str	w0, [x19, #0x8]
00000000002e1670	and	w8, w0, #0xfffffffe
00000000002e1674	cmp	w8, #0x64
00000000002e1678	b.ne	0x2e1690
00000000002e167c	ldp	x29, x30, [sp, #0x40]
00000000002e1680	ldp	x20, x19, [sp, #0x30]
00000000002e1684	ldp	x22, x21, [sp, #0x20]
00000000002e1688	add	sp, sp, #0x50
00000000002e168c	ret
00000000002e1690	mov	w0, #0x18
00000000002e1694	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000002e1698	mov	x8, x19
00000000002e169c	mov	x19, x0
00000000002e16a0	mov	x20, x8
00000000002e16a4	ldr	x8, [x8]
00000000002e16a8	ldr	x8, [x8, #0x10]
00000000002e16ac	ldr	x0, [x8, #0x8]
00000000002e16b0	bl	0x889a78 ; symbol stub for: _sqlite3_errmsg
00000000002e16b4	mov	x1, x0
00000000002e16b8	add	x0, sp, #0x8
00000000002e16bc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002e16c0	ldr	w20, [x20, #0x8]
00000000002e16c4	mov	w21, #0x1
00000000002e16c8	add	x1, sp, #0x8
00000000002e16cc	mov	x0, x19
00000000002e16d0	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002e16d4	adrp	x8, 1733 ; 0x9a6000
00000000002e16d8	add	x8, x8, #0x3c0
00000000002e16dc	add	x8, x8, #0x10
00000000002e16e0	str	x8, [x19]
00000000002e16e4	str	w20, [x19, #0x10]
00000000002e16e8	mov	w21, #0x0
00000000002e16ec	adrp	x1, 1733 ; 0x9a6000
00000000002e16f0	add	x1, x1, #0x3a8
00000000002e16f4	adrp	x2, -657 ; 0x50000
00000000002e16f8	add	x2, x2, #0xd64
00000000002e16fc	mov	x0, x19
00000000002e1700	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000002e1704	brk	#0x1
00000000002e1708	mov	x20, x0
00000000002e170c	ldrsb	w8, [sp, #0x1f]
00000000002e1710	tbz	w8, #0x1f, 0x2e1724
00000000002e1714	ldr	x0, [sp, #0x8]
00000000002e1718	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002e171c	tbnz	w21, #0x0, 0x2e1730
00000000002e1720	b	0x2e1738
00000000002e1724	cbnz	w21, 0x2e1730
00000000002e1728	b	0x2e1738
00000000002e172c	mov	x20, x0
00000000002e1730	mov	x0, x19
00000000002e1734	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000002e1738	mov	x0, x20
00000000002e173c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `sqlite3_cpp::reactionDatabase::Delete(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, int)`

- **符号原名**：`__ZN11sqlite3_cpp16reactionDatabase6DeleteENSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：61 行

```asm
00000000002dfa18	sub	sp, sp, #0x50
00000000002dfa1c	stp	x22, x21, [sp, #0x20]
00000000002dfa20	stp	x20, x19, [sp, #0x30]
00000000002dfa24	stp	x29, x30, [sp, #0x40]
00000000002dfa28	add	x29, sp, #0x40
00000000002dfa2c	mov	x19, x2
00000000002dfa30	mov	x20, x0
00000000002dfa34	str	x0, [sp, #0x10]
00000000002dfa38	mov	w8, #0x1
00000000002dfa3c	strb	w8, [sp, #0x18]
00000000002dfa40	ldr	x0, [x0, #0x8]
00000000002dfa44	adrp	x1, 1603 ; 0x922000
00000000002dfa48	add	x1, x1, #0x888 ; literal pool for: "BEGIN"
00000000002dfa4c	mov	x2, #0x0
00000000002dfa50	mov	x3, #0x0
00000000002dfa54	mov	x4, #0x0
00000000002dfa58	bl	0x889a84 ; symbol stub for: _sqlite3_exec
00000000002dfa5c	add	x0, x20, #0xd8
00000000002dfa60	mov	x21, x20
00000000002dfa64	ldr	x1, [x21, #0xe0]!
00000000002dfa68	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4pairIddEEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
00000000002dfa6c	str	x21, [x20, #0xd8]
00000000002dfa70	str	xzr, [x20, #0xe8]
00000000002dfa74	str	xzr, [x21]
00000000002dfa78	ldr	x8, [x20]
00000000002dfa7c	ldr	x9, [x8, #0x48]
00000000002dfa80	mov	x8, sp
00000000002dfa84	mov	x0, x20
00000000002dfa88	mov	w1, #0x2
00000000002dfa8c	blr	x9
00000000002dfa90	ldr	x8, [sp]
00000000002dfa94	ldr	x0, [x8, #0x18]
00000000002dfa98	mov	w1, #0x1
00000000002dfa9c	mov	x2, x19
00000000002dfaa0	bl	0x889970 ; symbol stub for: _sqlite3_bind_int
00000000002dfaa4	ldr	x0, [sp]
00000000002dfaa8	bl	__ZN11sqlite3_cpp7command7executeEv
00000000002dfaac	ldr	x8, [sp]
00000000002dfab0	ldr	x0, [x8, #0x18]
00000000002dfab4	bl	0x889acc ; symbol stub for: _sqlite3_reset
00000000002dfab8	mov	x8, sp
00000000002dfabc	add	x0, x8, #0x8
00000000002dfac0	bl	__ZN5boost6detail12shared_countD2Ev
00000000002dfac4	add	x0, sp, #0x10
00000000002dfac8	bl	__ZN11sqlite3_cpp11transactionD2Ev
00000000002dfacc	ldp	x29, x30, [sp, #0x40]
00000000002dfad0	ldp	x20, x19, [sp, #0x30]
00000000002dfad4	ldp	x22, x21, [sp, #0x20]
00000000002dfad8	add	sp, sp, #0x50
00000000002dfadc	ret
00000000002dfae0	mov	x19, x0
00000000002dfae4	b	0x2dfaf8
00000000002dfae8	mov	x19, x0
00000000002dfaec	mov	x8, sp
00000000002dfaf0	add	x0, x8, #0x8
00000000002dfaf4	bl	__ZN5boost6detail12shared_countD2Ev
00000000002dfaf8	add	x0, sp, #0x10
00000000002dfafc	bl	__ZN11sqlite3_cpp11transactionD2Ev
00000000002dfb00	mov	x0, x19
00000000002dfb04	bl	0x888b00 ; symbol stub for: __Unwind_Resume
00000000002dfb08	bl	___clang_call_terminate
```

### `sqlite3_cpp::statement::finish()`

- **符号原名**：`__ZN11sqlite3_cpp9statement6finishEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：61 行

```asm
00000000002e0c84	sub	sp, sp, #0x50
00000000002e0c88	stp	x22, x21, [sp, #0x20]
00000000002e0c8c	stp	x20, x19, [sp, #0x30]
00000000002e0c90	stp	x29, x30, [sp, #0x40]
00000000002e0c94	add	x29, sp, #0x40
00000000002e0c98	mov	x20, x0
00000000002e0c9c	mov	x19, x0
00000000002e0ca0	ldr	x0, [x19, #0x18]!
00000000002e0ca4	cbz	x0, 0x2e0d24
00000000002e0ca8	bl	0x889a90 ; symbol stub for: _sqlite3_finalize
00000000002e0cac	stp	xzr, xzr, [x19]
00000000002e0cb0	cbz	w0, 0x2e0d28
00000000002e0cb4	str	w0, [sp, #0x4]
00000000002e0cb8	mov	w0, #0x18
00000000002e0cbc	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000002e0cc0	mov	x19, x0
00000000002e0cc4	ldr	x8, [x20, #0x10]
00000000002e0cc8	ldr	x0, [x8, #0x8]
00000000002e0ccc	bl	0x889a78 ; symbol stub for: _sqlite3_errmsg
00000000002e0cd0	mov	x1, x0
00000000002e0cd4	add	x0, sp, #0x8
00000000002e0cd8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002e0cdc	mov	w21, #0x1
00000000002e0ce0	add	x1, sp, #0x8
00000000002e0ce4	mov	x0, x19
00000000002e0ce8	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002e0cec	adrp	x8, 1734 ; 0x9a6000
00000000002e0cf0	add	x8, x8, #0x3c0
00000000002e0cf4	add	x8, x8, #0x10
00000000002e0cf8	str	x8, [x19]
00000000002e0cfc	ldr	w8, [sp, #0x4]
00000000002e0d00	str	w8, [x19, #0x10]
00000000002e0d04	mov	w21, #0x0
00000000002e0d08	adrp	x1, 1734 ; 0x9a6000
00000000002e0d0c	add	x1, x1, #0x3a8
00000000002e0d10	adrp	x2, -656 ; 0x50000
00000000002e0d14	add	x2, x2, #0xd64
00000000002e0d18	mov	x0, x19
00000000002e0d1c	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000002e0d20	brk	#0x1
00000000002e0d24	str	xzr, [x20, #0x20]
00000000002e0d28	mov	w0, #0x0
00000000002e0d2c	ldp	x29, x30, [sp, #0x40]
00000000002e0d30	ldp	x20, x19, [sp, #0x30]
00000000002e0d34	ldp	x22, x21, [sp, #0x20]
00000000002e0d38	add	sp, sp, #0x50
00000000002e0d3c	ret
00000000002e0d40	mov	x20, x0
00000000002e0d44	ldrsb	w8, [sp, #0x1f]
00000000002e0d48	tbz	w8, #0x1f, 0x2e0d5c
00000000002e0d4c	ldr	x0, [sp, #0x8]
00000000002e0d50	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002e0d54	tbnz	w21, #0x0, 0x2e0d68
00000000002e0d58	b	0x2e0d70
00000000002e0d5c	cbnz	w21, 0x2e0d68
00000000002e0d60	b	0x2e0d70
00000000002e0d64	mov	x20, x0
00000000002e0d68	mov	x0, x19
00000000002e0d6c	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000002e0d70	mov	x0, x20
00000000002e0d74	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `sqlite3_cpp::transaction::commit()`

- **符号原名**：`__ZN11sqlite3_cpp11transaction6commitEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：60 行

```asm
00000000002debd8	sub	sp, sp, #0x50
00000000002debdc	stp	x22, x21, [sp, #0x20]
00000000002debe0	stp	x20, x19, [sp, #0x30]
00000000002debe4	stp	x29, x30, [sp, #0x40]
00000000002debe8	add	x29, sp, #0x40
00000000002debec	ldr	x21, [x0]
00000000002debf0	str	xzr, [x0]
00000000002debf4	ldr	x0, [x21, #0x8]
00000000002debf8	adrp	x1, 1604 ; 0x922000
00000000002debfc	add	x1, x1, #0x88e ; literal pool for: "COMMIT"
00000000002dec00	mov	x2, #0x0
00000000002dec04	mov	x3, #0x0
00000000002dec08	mov	x4, #0x0
00000000002dec0c	bl	0x889a84 ; symbol stub for: _sqlite3_exec
00000000002dec10	cbnz	w0, 0x2dec28
00000000002dec14	ldp	x29, x30, [sp, #0x40]
00000000002dec18	ldp	x20, x19, [sp, #0x30]
00000000002dec1c	ldp	x22, x21, [sp, #0x20]
00000000002dec20	add	sp, sp, #0x50
00000000002dec24	ret
00000000002dec28	mov	x20, x0
00000000002dec2c	mov	w0, #0x18
00000000002dec30	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000002dec34	mov	x19, x0
00000000002dec38	ldr	x0, [x21, #0x8]
00000000002dec3c	bl	0x889a78 ; symbol stub for: _sqlite3_errmsg
00000000002dec40	mov	x1, x0
00000000002dec44	add	x0, sp, #0x8
00000000002dec48	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002dec4c	mov	w21, #0x1
00000000002dec50	add	x1, sp, #0x8
00000000002dec54	mov	x0, x19
00000000002dec58	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002dec5c	adrp	x8, 1736 ; 0x9a6000
00000000002dec60	add	x8, x8, #0x3c0
00000000002dec64	add	x8, x8, #0x10
00000000002dec68	str	x8, [x19]
00000000002dec6c	str	w20, [x19, #0x10]
00000000002dec70	mov	w21, #0x0
00000000002dec74	adrp	x1, 1736 ; 0x9a6000
00000000002dec78	add	x1, x1, #0x3a8
00000000002dec7c	adrp	x2, -654 ; 0x50000
00000000002dec80	add	x2, x2, #0xd64
00000000002dec84	mov	x0, x19
00000000002dec88	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000002dec8c	brk	#0x1
00000000002dec90	mov	x20, x0
00000000002dec94	ldrsb	w8, [sp, #0x1f]
00000000002dec98	tbz	w8, #0x1f, 0x2decac
00000000002dec9c	ldr	x0, [sp, #0x8]
00000000002deca0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002deca4	tbnz	w21, #0x0, 0x2decb8
00000000002deca8	b	0x2decc0
00000000002decac	cbnz	w21, 0x2decb8
00000000002decb0	b	0x2decc0
00000000002decb4	mov	x20, x0
00000000002decb8	mov	x0, x19
00000000002decbc	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000002decc0	mov	x0, x20
00000000002decc4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `sqlite3_cpp::transaction::rollback()`

- **符号原名**：`__ZN11sqlite3_cpp11transaction8rollbackEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：60 行

```asm
00000000002e18d0	sub	sp, sp, #0x50
00000000002e18d4	stp	x22, x21, [sp, #0x20]
00000000002e18d8	stp	x20, x19, [sp, #0x30]
00000000002e18dc	stp	x29, x30, [sp, #0x40]
00000000002e18e0	add	x29, sp, #0x40
00000000002e18e4	ldr	x21, [x0]
00000000002e18e8	str	xzr, [x0]
00000000002e18ec	ldr	x0, [x21, #0x8]
00000000002e18f0	adrp	x1, 1601 ; 0x922000
00000000002e18f4	add	x1, x1, #0x895 ; literal pool for: "ROLLBACK"
00000000002e18f8	mov	x2, #0x0
00000000002e18fc	mov	x3, #0x0
00000000002e1900	mov	x4, #0x0
00000000002e1904	bl	0x889a84 ; symbol stub for: _sqlite3_exec
00000000002e1908	cbnz	w0, 0x2e1920
00000000002e190c	ldp	x29, x30, [sp, #0x40]
00000000002e1910	ldp	x20, x19, [sp, #0x30]
00000000002e1914	ldp	x22, x21, [sp, #0x20]
00000000002e1918	add	sp, sp, #0x50
00000000002e191c	ret
00000000002e1920	mov	x20, x0
00000000002e1924	mov	w0, #0x18
00000000002e1928	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000002e192c	mov	x19, x0
00000000002e1930	ldr	x0, [x21, #0x8]
00000000002e1934	bl	0x889a78 ; symbol stub for: _sqlite3_errmsg
00000000002e1938	mov	x1, x0
00000000002e193c	add	x0, sp, #0x8
00000000002e1940	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002e1944	mov	w21, #0x1
00000000002e1948	add	x1, sp, #0x8
00000000002e194c	mov	x0, x19
00000000002e1950	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002e1954	adrp	x8, 1733 ; 0x9a6000
00000000002e1958	add	x8, x8, #0x3c0
00000000002e195c	add	x8, x8, #0x10
00000000002e1960	str	x8, [x19]
00000000002e1964	str	w20, [x19, #0x10]
00000000002e1968	mov	w21, #0x0
00000000002e196c	adrp	x1, 1733 ; 0x9a6000
00000000002e1970	add	x1, x1, #0x3a8
00000000002e1974	adrp	x2, -657 ; 0x50000
00000000002e1978	add	x2, x2, #0xd64
00000000002e197c	mov	x0, x19
00000000002e1980	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000002e1984	brk	#0x1
00000000002e1988	mov	x20, x0
00000000002e198c	ldrsb	w8, [sp, #0x1f]
00000000002e1990	tbz	w8, #0x1f, 0x2e19a4
00000000002e1994	ldr	x0, [sp, #0x8]
00000000002e1998	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002e199c	tbnz	w21, #0x0, 0x2e19b0
00000000002e19a0	b	0x2e19b8
00000000002e19a4	cbnz	w21, 0x2e19b0
00000000002e19a8	b	0x2e19b8
00000000002e19ac	mov	x20, x0
00000000002e19b0	mov	x0, x19
00000000002e19b4	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000002e19b8	mov	x0, x20
00000000002e19bc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `sqlite3_cpp::command::execute()`

- **符号原名**：`__ZN11sqlite3_cpp7command7executeEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：58 行

```asm
00000000002de688	sub	sp, sp, #0x50
00000000002de68c	stp	x22, x21, [sp, #0x20]
00000000002de690	stp	x20, x19, [sp, #0x30]
00000000002de694	stp	x29, x30, [sp, #0x40]
00000000002de698	add	x29, sp, #0x40
00000000002de69c	mov	x20, x0
00000000002de6a0	ldr	x0, [x0, #0x18]
00000000002de6a4	bl	0x889ae4 ; symbol stub for: _sqlite3_step
00000000002de6a8	cmp	w0, #0x65
00000000002de6ac	b.ne	0x2de6c8
00000000002de6b0	mov	w0, #0x0
00000000002de6b4	ldp	x29, x30, [sp, #0x40]
00000000002de6b8	ldp	x20, x19, [sp, #0x30]
00000000002de6bc	ldp	x22, x21, [sp, #0x20]
00000000002de6c0	add	sp, sp, #0x50
00000000002de6c4	ret
00000000002de6c8	str	w0, [sp, #0x4]
00000000002de6cc	mov	w0, #0x18
00000000002de6d0	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000002de6d4	mov	x19, x0
00000000002de6d8	ldr	x8, [x20, #0x10]
00000000002de6dc	ldr	x0, [x8, #0x8]
00000000002de6e0	bl	0x889a78 ; symbol stub for: _sqlite3_errmsg
00000000002de6e4	mov	x1, x0
00000000002de6e8	add	x0, sp, #0x8
00000000002de6ec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002de6f0	mov	w21, #0x1
00000000002de6f4	add	x1, sp, #0x8
00000000002de6f8	mov	x0, x19
00000000002de6fc	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002de700	adrp	x8, 1736 ; 0x9a6000
00000000002de704	add	x8, x8, #0x3c0
00000000002de708	add	x8, x8, #0x10
00000000002de70c	str	x8, [x19]
00000000002de710	ldr	w8, [sp, #0x4]
00000000002de714	str	w8, [x19, #0x10]
00000000002de718	mov	w21, #0x0
00000000002de71c	adrp	x1, 1736 ; 0x9a6000
00000000002de720	add	x1, x1, #0x3a8
00000000002de724	adrp	x2, -654 ; 0x50000
00000000002de728	add	x2, x2, #0xd64
00000000002de72c	mov	x0, x19
00000000002de730	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000002de734	brk	#0x1
00000000002de738	mov	x20, x0
00000000002de73c	ldrsb	w8, [sp, #0x1f]
00000000002de740	tbz	w8, #0x1f, 0x2de754
00000000002de744	ldr	x0, [sp, #0x8]
00000000002de748	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002de74c	tbnz	w21, #0x0, 0x2de760
00000000002de750	b	0x2de768
00000000002de754	cbnz	w21, 0x2de760
00000000002de758	b	0x2de768
00000000002de75c	mov	x20, x0
00000000002de760	mov	x0, x19
00000000002de764	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000002de768	mov	x0, x20
00000000002de76c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `sqlite3_cpp::reactionDatabase::getMuAndBeta(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, double&, double&)`

- **符号原名**：`__ZN11sqlite3_cpp16reactionDatabase12getMuAndBetaERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERdSA_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：51 行

```asm
00000000002dd72c	sub	sp, sp, #0x80
00000000002dd730	stp	d9, d8, [sp, #0x30]
00000000002dd734	stp	x24, x23, [sp, #0x40]
00000000002dd738	stp	x22, x21, [sp, #0x50]
00000000002dd73c	stp	x20, x19, [sp, #0x60]
00000000002dd740	stp	x29, x30, [sp, #0x70]
00000000002dd744	add	x29, sp, #0x70
00000000002dd748	mov	x22, x3
00000000002dd74c	mov	x23, x2
00000000002dd750	mov	x19, x1
00000000002dd754	mov	x21, x0
00000000002dd758	add	x20, x0, #0xd8
00000000002dd75c	mov	x0, x20
00000000002dd760	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4pairIddEEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE4findIS7_EENS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEERKT_
00000000002dd764	add	x8, x21, #0xe0
00000000002dd768	cmp	x8, x0
00000000002dd76c	b.eq	0x2dd784
00000000002dd770	ldr	d0, [x0, #0x38]
00000000002dd774	str	d0, [x23]
00000000002dd778	ldr	d0, [x0, #0x40]
00000000002dd77c	str	d0, [x22]
00000000002dd780	b	0x2dd7dc
00000000002dd784	ldr	x8, [x21]
00000000002dd788	ldr	x8, [x8, #0xb8]
00000000002dd78c	add	x2, sp, #0x10
00000000002dd790	add	x3, sp, #0x18
00000000002dd794	add	x4, sp, #0x8
00000000002dd798	mov	x0, x21
00000000002dd79c	mov	x1, x19
00000000002dd7a0	blr	x8
00000000002dd7a4	ldp	d0, d9, [sp, #0x10]
00000000002dd7a8	fsqrt	d0, d0
00000000002dd7ac	adrp	x8, 1667 ; 0x960000
00000000002dd7b0	ldr	d1, [x8, #0xea0]
00000000002dd7b4	fmul	d8, d0, d1
00000000002dd7b8	str	x19, [sp, #0x28]
00000000002dd7bc	adrp	x2, 1735 ; 0x9a4000
00000000002dd7c0	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002dd7c4	add	x3, sp, #0x28
00000000002dd7c8	add	x4, sp, #0x20
00000000002dd7cc	mov	x0, x20
00000000002dd7d0	mov	x1, x19
00000000002dd7d4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4pairIddEEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSL_IJEEEEEENS8_INS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
00000000002dd7d8	stp	d9, d8, [x0, #0x38]
00000000002dd7dc	ldp	x29, x30, [sp, #0x70]
00000000002dd7e0	ldp	x20, x19, [sp, #0x60]
00000000002dd7e4	ldp	x22, x21, [sp, #0x50]
00000000002dd7e8	ldp	x24, x23, [sp, #0x40]
00000000002dd7ec	ldp	d9, d8, [sp, #0x30]
00000000002dd7f0	add	sp, sp, #0x80
00000000002dd7f4	ret
```

### `sqlite3_cpp::deadline::deadline(sqlite3_cpp::database const&, int)`

- **符号原名**：`__ZN11sqlite3_cpp8deadlineC2ERKNS_8databaseEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：47 行

```asm
00000000002e0970	sub	sp, sp, #0x50
00000000002e0974	stp	x22, x21, [sp, #0x20]
00000000002e0978	stp	x20, x19, [sp, #0x30]
00000000002e097c	stp	x29, x30, [sp, #0x40]
00000000002e0980	add	x29, sp, #0x40
00000000002e0984	mov	x19, x0
00000000002e0988	strb	wzr, [x0]
00000000002e098c	str	xzr, [x0, #0x8]
00000000002e0990	cmp	w2, #0x1
00000000002e0994	b.lt	0x2e0a00
00000000002e0998	mov	x21, x2
00000000002e099c	mov	x20, x1
00000000002e09a0	mov	w0, #0x18
00000000002e09a4	bl	0x889298 ; symbol stub for: __Znwm
00000000002e09a8	mov	x22, x0
00000000002e09ac	bl	__ZN11sqlite3_cpp13deadline_implC2Ev
00000000002e09b0	str	x22, [x19, #0x8]
00000000002e09b4	ldr	x0, [x22, #0x8]
00000000002e09b8	mov	w8, #0x4240
00000000002e09bc	movk	w8, #0xf, lsl #16
00000000002e09c0	umull	x8, w21, w8
00000000002e09c4	str	x8, [sp, #0x8]
00000000002e09c8	add	x1, sp, #0x8
00000000002e09cc	bl	__ZN5boost4asio20basic_deadline_timerINS_10posix_time5ptimeENS0_11time_traitsIS3_EENS0_15any_io_executorEE16expires_from_nowERKNS2_13time_durationE
00000000002e09d0	ldr	x8, [x19, #0x8]
00000000002e09d4	ldr	x3, [x8, #0x8]
00000000002e09d8	adrp	x8, 0 ; 0x2e0000
00000000002e09dc	add	x8, x8, #0xad8
00000000002e09e0	stp	x8, x20, [sp, #0x8]
00000000002e09e4	str	x19, [sp, #0x18]
00000000002e09e8	add	x1, x3, #0x8
00000000002e09ec	ldr	x0, [x3], #0x40
00000000002e09f0	add	x2, sp, #0x8
00000000002e09f4	bl	__ZN5boost4asio6detail22deadline_timer_serviceINS0_11time_traitsINS_10posix_time5ptimeEEEE10async_waitINS_3_bi6bind_tIvPFvRKNS_6system10error_codeEPKN11sqlite3_cpp8databaseEPNSF_8deadlineEENS9_4listIJNS_3argILi1EEENS9_5valueISI_EENSQ_ISK_EEEEEEENS0_15any_io_executorEEEvRNS7_19implementation_typeERT_RKT0_
00000000002e09f8	ldr	x0, [x19, #0x8]
00000000002e09fc	bl	__ZN11sqlite3_cpp13deadline_impl3runEv
00000000002e0a00	mov	x0, x19
00000000002e0a04	ldp	x29, x30, [sp, #0x40]
00000000002e0a08	ldp	x20, x19, [sp, #0x30]
00000000002e0a0c	ldp	x22, x21, [sp, #0x20]
00000000002e0a10	add	sp, sp, #0x50
00000000002e0a14	ret
00000000002e0a18	mov	x19, x0
00000000002e0a1c	mov	x0, x22
00000000002e0a20	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002e0a24	mov	x0, x19
00000000002e0a28	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `sqlite3_cpp::database::createSchema() const`

- **符号原名**：`__ZNK11sqlite3_cpp8database12createSchemaEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：45 行

```asm
00000000002dd620	sub	sp, sp, #0x60
00000000002dd624	stp	x20, x19, [sp, #0x40]
00000000002dd628	stp	x29, x30, [sp, #0x50]
00000000002dd62c	add	x29, sp, #0x50
00000000002dd630	mov	x19, x0
00000000002dd634	ldr	x8, [x0]
00000000002dd638	ldr	x9, [x8, #0x28]
00000000002dd63c	add	x8, sp, #0x28
00000000002dd640	blr	x9
00000000002dd644	ldrsb	w8, [sp, #0x3f]
00000000002dd648	tbnz	w8, #0x1f, 0x2dd658
00000000002dd64c	cbz	w8, 0x2dd694
00000000002dd650	add	x2, sp, #0x28
00000000002dd654	b	0x2dd664
00000000002dd658	ldr	x8, [sp, #0x30]
00000000002dd65c	cbz	x8, 0x2dd68c
00000000002dd660	ldr	x2, [sp, #0x28]
00000000002dd664	mov	x0, sp
00000000002dd668	mov	x1, x19
00000000002dd66c	mov	w3, #-0x1
00000000002dd670	bl	__ZN11sqlite3_cpp9statementC2ERKNS_8databaseEPKci
00000000002dd674	mov	x0, sp
00000000002dd678	bl	__ZN11sqlite3_cpp7command11execute_allEv
00000000002dd67c	mov	x0, sp
00000000002dd680	bl	__ZN11sqlite3_cpp9statementD2Ev
00000000002dd684	ldrsb	w8, [sp, #0x3f]
00000000002dd688	tbz	w8, #0x1f, 0x2dd694
00000000002dd68c	ldr	x0, [sp, #0x28]
00000000002dd690	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002dd694	mov	w0, #0x0
00000000002dd698	ldp	x29, x30, [sp, #0x50]
00000000002dd69c	ldp	x20, x19, [sp, #0x40]
00000000002dd6a0	add	sp, sp, #0x60
00000000002dd6a4	ret
00000000002dd6a8	mov	x19, x0
00000000002dd6ac	mov	x0, sp
00000000002dd6b0	bl	__ZN11sqlite3_cpp9statementD2Ev
00000000002dd6b4	b	0x2dd6bc
00000000002dd6b8	mov	x19, x0
00000000002dd6bc	ldrsb	w8, [sp, #0x3f]
00000000002dd6c0	tbz	w8, #0x1f, 0x2dd6cc
00000000002dd6c4	ldr	x0, [sp, #0x28]
00000000002dd6c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002dd6cc	mov	x0, x19
00000000002dd6d0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `sqlite3_cpp::reactionDatabase::getReactionQuery()`

- **符号原名**：`__ZN11sqlite3_cpp16reactionDatabase16getReactionQueryEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：45 行

```asm
00000000002de040	sub	sp, sp, #0x50
00000000002de044	stp	x22, x21, [sp, #0x20]
00000000002de048	stp	x20, x19, [sp, #0x30]
00000000002de04c	stp	x29, x30, [sp, #0x40]
00000000002de050	add	x29, sp, #0x40
00000000002de054	mov	x21, x0
00000000002de058	mov	x19, x8
00000000002de05c	adrp	x1, 1604 ; 0x922000
00000000002de060	add	x1, x1, #0x57c ; literal pool for: "SELECT * from Reactions r WHERE r.reactionId=?;"
00000000002de064	add	x22, sp, #0x8
00000000002de068	add	x0, sp, #0x8
00000000002de06c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002de070	mov	w0, #0x28
00000000002de074	bl	0x889298 ; symbol stub for: __Znwm
00000000002de078	mov	x20, x0
00000000002de07c	ldrsb	w8, [sp, #0x1f]
00000000002de080	ldr	x9, [sp, #0x8]
00000000002de084	cmp	w8, #0x0
00000000002de088	csel	x2, x9, x22, lt
00000000002de08c	mov	x1, x21
00000000002de090	mov	w3, #-0x1
00000000002de094	bl	__ZN11sqlite3_cpp9statementC2ERKNS_8databaseEPKci
00000000002de098	mov	x0, x19
00000000002de09c	mov	x1, x20
00000000002de0a0	bl	__ZN5boost10shared_ptrIN11sqlite3_cpp5queryEEC2IS2_EEPT_
00000000002de0a4	ldrsb	w8, [sp, #0x1f]
00000000002de0a8	tbz	w8, #0x1f, 0x2de0b4
00000000002de0ac	ldr	x0, [sp, #0x8]
00000000002de0b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002de0b4	ldp	x29, x30, [sp, #0x40]
00000000002de0b8	ldp	x20, x19, [sp, #0x30]
00000000002de0bc	ldp	x22, x21, [sp, #0x20]
00000000002de0c0	add	sp, sp, #0x50
00000000002de0c4	ret
00000000002de0c8	mov	x19, x0
00000000002de0cc	mov	x0, x20
00000000002de0d0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002de0d4	b	0x2de0dc
00000000002de0d8	mov	x19, x0
00000000002de0dc	ldrsb	w8, [sp, #0x1f]
00000000002de0e0	tbz	w8, #0x1f, 0x2de0ec
00000000002de0e4	ldr	x0, [sp, #0x8]
00000000002de0e8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002de0ec	mov	x0, x19
00000000002de0f0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `sqlite3_cpp::reactionDatabase::getReactionSubQuery()`

- **符号原名**：`__ZN11sqlite3_cpp16reactionDatabase19getReactionSubQueryEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：45 行

```asm
00000000002de0f4	sub	sp, sp, #0x50
00000000002de0f8	stp	x22, x21, [sp, #0x20]
00000000002de0fc	stp	x20, x19, [sp, #0x30]
00000000002de100	stp	x29, x30, [sp, #0x40]
00000000002de104	add	x29, sp, #0x40
00000000002de108	mov	x21, x0
00000000002de10c	mov	x19, x8
00000000002de110	adrp	x1, 1604 ; 0x922000
00000000002de114	add	x1, x1, #0x5ac ; literal pool for: "SELECT * from ReactionAttributes a WHERE a.reactionId=?;"
00000000002de118	add	x22, sp, #0x8
00000000002de11c	add	x0, sp, #0x8
00000000002de120	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002de124	mov	w0, #0x28
00000000002de128	bl	0x889298 ; symbol stub for: __Znwm
00000000002de12c	mov	x20, x0
00000000002de130	ldrsb	w8, [sp, #0x1f]
00000000002de134	ldr	x9, [sp, #0x8]
00000000002de138	cmp	w8, #0x0
00000000002de13c	csel	x2, x9, x22, lt
00000000002de140	mov	x1, x21
00000000002de144	mov	w3, #-0x1
00000000002de148	bl	__ZN11sqlite3_cpp9statementC2ERKNS_8databaseEPKci
00000000002de14c	mov	x0, x19
00000000002de150	mov	x1, x20
00000000002de154	bl	__ZN5boost10shared_ptrIN11sqlite3_cpp5queryEEC2IS2_EEPT_
00000000002de158	ldrsb	w8, [sp, #0x1f]
00000000002de15c	tbz	w8, #0x1f, 0x2de168
00000000002de160	ldr	x0, [sp, #0x8]
00000000002de164	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002de168	ldp	x29, x30, [sp, #0x40]
00000000002de16c	ldp	x20, x19, [sp, #0x30]
00000000002de170	ldp	x22, x21, [sp, #0x20]
00000000002de174	add	sp, sp, #0x50
00000000002de178	ret
00000000002de17c	mov	x19, x0
00000000002de180	mov	x0, x20
00000000002de184	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002de188	b	0x2de190
00000000002de18c	mov	x19, x0
00000000002de190	ldrsb	w8, [sp, #0x1f]
00000000002de194	tbz	w8, #0x1f, 0x2de1a0
00000000002de198	ldr	x0, [sp, #0x8]
00000000002de19c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002de1a0	mov	x0, x19
00000000002de1a4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `sqlite3_cpp::database::executef(char const*, ...) const`

- **符号原名**：`__ZNK11sqlite3_cpp8database8executefEPKcz`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：38 行

```asm
00000000002dd534	sub	sp, sp, #0x40
00000000002dd538	stp	x20, x19, [sp, #0x20]
00000000002dd53c	stp	x29, x30, [sp, #0x30]
00000000002dd540	add	x29, sp, #0x30
00000000002dd544	mov	x8, x1
00000000002dd548	mov	x20, x0
00000000002dd54c	add	x9, x29, #0x10
00000000002dd550	str	x9, [sp, #0x18]
00000000002dd554	add	x1, x29, #0x10
00000000002dd558	mov	x0, x8
00000000002dd55c	bl	0x889b08 ; symbol stub for: _sqlite3_vmprintf
00000000002dd560	mov	x1, x0
00000000002dd564	str	x0, [sp, #0x8]
00000000002dd568	add	x8, sp, #0x8
00000000002dd56c	add	x19, x8, #0x8
00000000002dd570	adrp	x2, 1736 ; 0x9a5000
00000000002dd574	ldr	x2, [x2, #0x150] ; literal pool symbol address: _sqlite3_free
00000000002dd578	mov	x0, x19
00000000002dd57c	bl	__ZN5boost6detail12shared_countC2IPcPFvPvEEET_T0_
00000000002dd580	ldr	x1, [sp, #0x8]
00000000002dd584	ldr	x0, [x20, #0x8]
00000000002dd588	mov	x2, #0x0
00000000002dd58c	mov	x3, #0x0
00000000002dd590	mov	x4, #0x0
00000000002dd594	bl	0x889a84 ; symbol stub for: _sqlite3_exec
00000000002dd598	mov	x20, x0
00000000002dd59c	mov	x0, x19
00000000002dd5a0	bl	__ZN5boost6detail12shared_countD2Ev
00000000002dd5a4	mov	x0, x20
00000000002dd5a8	ldp	x29, x30, [sp, #0x30]
00000000002dd5ac	ldp	x20, x19, [sp, #0x20]
00000000002dd5b0	add	sp, sp, #0x40
00000000002dd5b4	ret
00000000002dd5b8	mov	x20, x0
00000000002dd5bc	mov	x0, x19
00000000002dd5c0	bl	__ZN5boost6detail12shared_countD2Ev
00000000002dd5c4	mov	x0, x20
00000000002dd5c8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `sqlite3_cpp::database::database()`

- **符号原名**：`__ZN11sqlite3_cpp8databaseC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
00000000002dcbcc	stp	x24, x23, [sp, #-0x40]!
00000000002dcbd0	stp	x22, x21, [sp, #0x10]
00000000002dcbd4	stp	x20, x19, [sp, #0x20]
00000000002dcbd8	stp	x29, x30, [sp, #0x30]
00000000002dcbdc	add	x29, sp, #0x30
00000000002dcbe0	mov	x20, x0
00000000002dcbe4	mov	x19, x0
00000000002dcbe8	str	xzr, [x19, #0x30]!
00000000002dcbec	mov	x21, x0
00000000002dcbf0	str	xzr, [x21, #0x50]!
00000000002dcbf4	mov	x22, x0
00000000002dcbf8	str	xzr, [x22, #0x70]!
00000000002dcbfc	str	xzr, [x0, #0x10]
00000000002dcc00	adrp	x8, 1768 ; 0x9c4000
00000000002dcc04	add	x8, x8, #0xb8
00000000002dcc08	add	x0, x0, #0x90
00000000002dcc0c	stp	x8, xzr, [x20]
00000000002dcc10	bl	__ZN2cs14SingleThreadedC2Ev
00000000002dcc14	mov	x0, x20
00000000002dcc18	ldp	x29, x30, [sp, #0x30]
00000000002dcc1c	ldp	x20, x19, [sp, #0x20]
00000000002dcc20	ldp	x22, x21, [sp, #0x10]
00000000002dcc24	ldp	x24, x23, [sp], #0x40
00000000002dcc28	ret
00000000002dcc2c	mov	x23, x0
00000000002dcc30	add	x20, x20, #0x10
00000000002dcc34	mov	x0, x22
00000000002dcc38	bl	__ZN5boost10function_nIvJiPKcS2_xEED2Ev
00000000002dcc3c	mov	x0, x21
00000000002dcc40	bl	__ZN5boost10function_nIvJEED2Ev
00000000002dcc44	mov	x0, x19
00000000002dcc48	bl	__ZN5boost10function_nIiJEED2Ev
00000000002dcc4c	mov	x0, x20
00000000002dcc50	bl	__ZN5boost10function_nIiJiEED2Ev
00000000002dcc54	mov	x0, x23
00000000002dcc58	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `sqlite3_cpp::deadline_impl::~deadline_impl()`

- **符号原名**：`__ZN11sqlite3_cpp13deadline_implD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
00000000002ea5c4	stp	x20, x19, [sp, #-0x20]!
00000000002ea5c8	stp	x29, x30, [sp, #0x10]
00000000002ea5cc	add	x29, sp, #0x10
00000000002ea5d0	mov	x19, x0
00000000002ea5d4	ldr	x20, [x0, #0x8]
00000000002ea5d8	ldrb	w8, [x20, #0x10]
00000000002ea5dc	cbz	w8, 0x2ea604
00000000002ea5e0	mov	x2, x20
00000000002ea5e4	ldr	x8, [x2], #0x18
00000000002ea5e8	ldr	x0, [x8, #0x68]
00000000002ea5ec	add	x1, x8, #0x28
00000000002ea5f0	mov	x3, #-0x1
00000000002ea5f4	bl	__ZN5boost4asio6detail14kqueue_reactor12cancel_timerINS0_11time_traitsINS_10posix_time5ptimeEEEEEmRNS1_11timer_queueIT_EERNSA_14per_timer_dataEm
00000000002ea5f8	strb	wzr, [x20, #0x10]
00000000002ea5fc	ldr	x20, [x19, #0x8]
00000000002ea600	cbz	x20, 0x2ea610
00000000002ea604	mov	x0, x20
00000000002ea608	bl	__ZN5boost4asio6detail14io_object_implINS1_22deadline_timer_serviceINS0_11time_traitsINS_10posix_time5ptimeEEEEENS0_15any_io_executorEED2Ev
00000000002ea60c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ea610	ldr	x0, [x19]
00000000002ea614	cbz	x0, 0x2ea620
00000000002ea618	bl	__ZN5boost4asio10io_contextD2Ev
00000000002ea61c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ea620	ldr	x0, [x19, #0x10]
00000000002ea624	cbz	x0, 0x2ea630
00000000002ea628	bl	__ZN5boost6threadD2Ev
00000000002ea62c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ea630	mov	x0, x19
00000000002ea634	ldp	x29, x30, [sp, #0x10]
00000000002ea638	ldp	x20, x19, [sp], #0x20
00000000002ea63c	ret
00000000002ea640	bl	___clang_call_terminate
```

### `sqlite3_cpp::database::~database()`

- **符号原名**：`__ZN11sqlite3_cpp8databaseD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
00000000002dcc60	stp	x20, x19, [sp, #-0x20]!
00000000002dcc64	stp	x29, x30, [sp, #0x10]
00000000002dcc68	add	x29, sp, #0x10
00000000002dcc6c	mov	x19, x0
00000000002dcc70	adrp	x8, 1768 ; 0x9c4000
00000000002dcc74	add	x8, x8, #0xb8
00000000002dcc78	str	x8, [x0]
00000000002dcc7c	ldr	x0, [x0, #0x8]
00000000002dcc80	cbz	x0, 0x2dcc8c
00000000002dcc84	bl	0x8899c4 ; symbol stub for: _sqlite3_close
00000000002dcc88	str	xzr, [x19, #0x8]
00000000002dcc8c	ldr	x0, [x19, #0xd0]
00000000002dcc90	cbz	x0, 0x2dcc98
00000000002dcc94	bl	0x889844 ; symbol stub for: _pthread_mutex_unlock
00000000002dcc98	add	x0, x19, #0x90
00000000002dcc9c	bl	0x889820 ; symbol stub for: _pthread_mutex_destroy
00000000002dcca0	add	x0, x19, #0x70
00000000002dcca4	bl	__ZN5boost10function_nIvJiPKcS2_xEED2Ev
00000000002dcca8	add	x0, x19, #0x50
00000000002dccac	bl	__ZN5boost10function_nIvJEED2Ev
00000000002dccb0	add	x0, x19, #0x30
00000000002dccb4	bl	__ZN5boost10function_nIiJEED2Ev
00000000002dccb8	add	x0, x19, #0x10
00000000002dccbc	bl	__ZN5boost10function_nIiJiEED2Ev
00000000002dccc0	mov	x0, x19
00000000002dccc4	ldp	x29, x30, [sp, #0x10]
00000000002dccc8	ldp	x20, x19, [sp], #0x20
00000000002dcccc	ret
00000000002dccd0	bl	___clang_call_terminate
00000000002dccd4	bl	___clang_call_terminate
00000000002dccd8	bl	___clang_call_terminate
```

### `sqlite3_cpp::sequence::sequence(sqlite3_cpp::database&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int)`

- **符号原名**：`__ZN11sqlite3_cpp8sequenceC2ERNS_8databaseERKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
00000000002e19c0	stp	x22, x21, [sp, #-0x30]!
00000000002e19c4	stp	x20, x19, [sp, #0x10]
00000000002e19c8	stp	x29, x30, [sp, #0x20]
00000000002e19cc	add	x29, sp, #0x20
00000000002e19d0	mov	x20, x2
00000000002e19d4	mov	x21, x1
00000000002e19d8	mov	x19, x0
00000000002e19dc	mov	x2, x3
00000000002e19e0	bl	__ZN11sqlite3_cpp8deadlineC2ERKNS_8databaseEi
00000000002e19e4	stp	xzr, xzr, [x0, #0x18]
00000000002e19e8	str	x21, [x0, #0x10]
00000000002e19ec	add	x0, x0, #0x28
00000000002e19f0	ldrsb	w8, [x20, #0x17]
00000000002e19f4	tbnz	w8, #0x1f, 0x2e1a0c
00000000002e19f8	ldr	q0, [x20]
00000000002e19fc	ldr	x8, [x20, #0x10]
00000000002e1a00	str	x8, [x0, #0x10]
00000000002e1a04	str	q0, [x0]
00000000002e1a08	b	0x2e1a14
00000000002e1a0c	ldp	x1, x2, [x20]
00000000002e1a10	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002e1a14	mov	x0, x19
00000000002e1a18	ldp	x29, x30, [sp, #0x20]
00000000002e1a1c	ldp	x20, x19, [sp, #0x10]
00000000002e1a20	ldp	x22, x21, [sp], #0x30
00000000002e1a24	ret
00000000002e1a28	mov	x20, x0
00000000002e1a2c	mov	x0, x19
00000000002e1a30	bl	__ZN11sqlite3_cpp9statementD2Ev
00000000002e1a34	mov	x0, x20
00000000002e1a38	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

