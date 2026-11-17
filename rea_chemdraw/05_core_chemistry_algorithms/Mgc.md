# 类反汇编规范：`Mgc`

- **所属子系统**：`05_core_chemistry_algorithms`
- **二进制来源**：`CoreChemistry`
- **方法总数**：87

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `Mgc::OrthogonalLineFit(int, Mgc::Vector3 const*, Mgc::Vector3&, Mgc::Vector3&)` | 113 | Complex |
| `Mgc::OrthogonalLineFit(int, Mgc::Vector3 const*, bool const*, Mgc::Vector3&, Mgc::Vector3&)` | 122 | Complex |
| `Mgc::HeightPlaneFit(int, Mgc::Vector3*, double&, double&, double&)` | 74 | Complex |
| `Mgc::OrthogonalPlaneFit(int, Mgc::Vector3*, Mgc::Vector3&, Mgc::Vector3&)` | 109 | Complex |
| `Mgc::Eigen::Eigen(int)` | 35 | Complex |
| `Mgc::Eigen::Eigen(int)` | 1 | Trivial/Inline |
| `Mgc::Eigen::~Eigen()` | 29 | Medium |
| `Mgc::Eigen::~Eigen()` | 1 | Trivial/Inline |
| `Mgc::Eigen::Tridiagonal2(double**, double*, double*)` | 15 | Medium |
| `Mgc::Eigen::Tridiagonal3(double**, double*, double*)` | 44 | Complex |
| `Mgc::Eigen::Tridiagonal4(double**, double*, double*)` | 209 | Complex |
| `Mgc::Eigen::TridiagonalN(int, double**, double*, double*)` | 183 | Complex |
| `Mgc::Eigen::QLAlgorithm(int, double*, double*, double**)` | 124 | Complex |
| `Mgc::Eigen::DecreasingSort(int, double*, double**)` | 42 | Complex |
| `Mgc::Eigen::IncreasingSort(int, double*, double**)` | 42 | Complex |
| `Mgc::Eigen::SetMatrix(double**)` | 16 | Medium |
| `Mgc::Eigen::EigenStuff2()` | 18 | Medium |
| `Mgc::Eigen::EigenStuff3()` | 13 | Medium |
| `Mgc::Eigen::EigenStuff4()` | 13 | Medium |
| `Mgc::Eigen::EigenStuffN()` | 14 | Medium |
| `Mgc::Eigen::EigenStuff()` | 45 | Complex |
| `Mgc::Eigen::DecrSortEigenStuff2()` | 27 | Medium |
| `Mgc::Eigen::DecrSortEigenStuff3()` | 16 | Medium |
| `Mgc::Eigen::DecrSortEigenStuff4()` | 16 | Medium |
| `Mgc::Eigen::DecrSortEigenStuffN()` | 17 | Medium |
| `Mgc::Eigen::DecrSortEigenStuff()` | 48 | Complex |
| `Mgc::Eigen::IncrSortEigenStuff2()` | 27 | Medium |
| `Mgc::Eigen::IncrSortEigenStuff3()` | 16 | Medium |
| `Mgc::Eigen::IncrSortEigenStuff4()` | 16 | Medium |
| `Mgc::Eigen::IncrSortEigenStuffN()` | 17 | Medium |
| `Mgc::Eigen::IncrSortEigenStuff()` | 48 | Complex |
| `Mgc::LinearSystem::NewMatrix(int)` | 29 | Medium |
| `Mgc::LinearSystem::DeleteMatrix(int, double**)` | 26 | Medium |
| `Mgc::LinearSystem::NewVector(int)` | 11 | Medium |
| `Mgc::LinearSystem::DeleteVector(double*)` | 3 | Trivial/Inline |
| `Mgc::LinearSystem::Solve2(double const (*) [2], double const*, double*)` | 28 | Medium |
| `Mgc::LinearSystem::Solve3(double const (*) [3], double const*, double*)` | 99 | Complex |
| `Mgc::LinearSystem::Inverse(int, double**)` | 141 | Complex |
| `Mgc::LinearSystem::Solve(int, double**, double*)` | 153 | Complex |
| `Mgc::LinearSystem::SolveTri(int, double*, double*, double*, double*, double*)` | 99 | Complex |
| `Mgc::LinearSystem::SolveConstTri(int, double, double, double, double*, double*)` | 82 | Complex |
| `Mgc::LinearSystem::SolveSymmetric(int, double**, double*)` | 148 | Complex |
| `Mgc::LinearSystem::SymmetricInverse(int, double**, double**)` | 189 | Complex |
| `Mgc::Math::UnitRandom(double)` | 13 | Medium |
| `Mgc::Math::SymmetricRandom(double)` | 16 | Medium |
| `Mgc::Math::IntervalRandom(double, double, double)` | 20 | Medium |
| `Mgc::Math::FastSin0(double)` | 12 | Medium |
| `Mgc::Math::FastSin1(double)` | 24 | Medium |
| `Mgc::Math::FastCos0(double)` | 11 | Medium |
| `Mgc::Math::FastCos1(double)` | 22 | Medium |
| `Mgc::Math::FastTan0(double)` | 12 | Medium |
| `Mgc::Math::FastTan1(double)` | 28 | Medium |
| `Mgc::Math::FastInvSin(double)` | 21 | Medium |
| `Mgc::Math::FastInvCos(double)` | 19 | Medium |
| `Mgc::Math::FastInvTan0(double)` | 21 | Medium |
| `Mgc::Math::FastInvTan1(double)` | 36 | Complex |
| `Mgc::Vector3::Vector3(double, double, double)` | 3 | Trivial/Inline |
| `Mgc::Vector3::Vector3(double, double, double)` | 3 | Trivial/Inline |
| `Mgc::Vector3::Vector3(double*)` | 7 | Medium |
| `Mgc::Vector3::Vector3(double*)` | 7 | Medium |
| `Mgc::Vector3::Vector3(Mgc::Vector3 const&)` | 5 | Medium |
| `Mgc::Vector3::Vector3(Mgc::Vector3 const&)` | 5 | Medium |
| `Mgc::Vector3::operator=(Mgc::Vector3 const&)` | 5 | Medium |
| `Mgc::Vector3::operator==(Mgc::Vector3 const&) const` | 33 | Complex |
| `Mgc::Vector3::operator!=(Mgc::Vector3 const&) const` | 33 | Complex |
| `Mgc::Vector3::operator<(Mgc::Vector3 const&) const` | 39 | Complex |
| `Mgc::Vector3::operator<=(Mgc::Vector3 const&) const` | 39 | Complex |
| `Mgc::Vector3::operator>(Mgc::Vector3 const&) const` | 39 | Complex |
| `Mgc::Vector3::operator>=(Mgc::Vector3 const&) const` | 39 | Complex |
| `Mgc::Vector3::operator+(Mgc::Vector3 const&) const` | 9 | Medium |
| `Mgc::Vector3::operator-(Mgc::Vector3 const&) const` | 9 | Medium |
| `Mgc::Vector3::operator*(double) const` | 7 | Medium |
| `Mgc::Vector3::operator/(double) const` | 16 | Medium |
| `Mgc::Vector3::operator-() const` | 7 | Medium |
| `Mgc::operator*(double, Mgc::Vector3 const&)` | 7 | Medium |
| `Mgc::Vector3::operator+=(Mgc::Vector3 const&)` | 9 | Medium |
| `Mgc::Vector3::operator-=(Mgc::Vector3 const&)` | 9 | Medium |
| `Mgc::Vector3::operator*=(double)` | 7 | Medium |
| `Mgc::Vector3::operator/=(double)` | 18 | Medium |
| `Mgc::Vector3::SquaredLength() const` | 6 | Medium |
| `Mgc::Vector3::Length() const` | 7 | Medium |
| `Mgc::Vector3::Dot(Mgc::Vector3 const&) const` | 8 | Medium |
| `Mgc::Vector3::Cross(Mgc::Vector3 const&) const` | 16 | Medium |
| `Mgc::Vector3::UnitCross(Mgc::Vector3 const&) const` | 31 | Medium |
| `Mgc::Vector3::Unitize(double)` | 19 | Medium |
| `Mgc::Vector3::Orthonormalize(Mgc::Vector3*)` | 79 | Complex |
| `Mgc::Vector3::GenerateOrthonormalBasis(Mgc::Vector3&, Mgc::Vector3&, Mgc::Vector3&, bool)` | 62 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `Mgc::Eigen::Tridiagonal4(double**, double*, double*)`

- **符号原名**：`__ZN3Mgc5Eigen12Tridiagonal4EPPdS1_S1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：209 行

```asm
00000000007a3090	ldp	x12, x10, [x0]
00000000007a3094	ldp	d4, d19, [x12]
00000000007a3098	ldp	d18, d17, [x12, #0x10]
00000000007a309c	mov	x11, x10
00000000007a30a0	ldr	d1, [x11, #0x10]!
00000000007a30a4	ldr	d16, [x10, #0x8]
00000000007a30a8	ldr	d3, [x10, #0x18]
00000000007a30ac	ldp	x9, x8, [x0, #0x10]
00000000007a30b0	ldp	d6, d0, [x9, #0x10]
00000000007a30b4	ldr	d2, [x8, #0x18]
00000000007a30b8	str	d4, [x1]
00000000007a30bc	str	xzr, [x2, #0x18]
00000000007a30c0	mov	x13, #0x3ff0000000000000
00000000007a30c4	stp	x13, xzr, [x12]
00000000007a30c8	stp	xzr, xzr, [x12, #0x10]
00000000007a30cc	str	xzr, [x10]
00000000007a30d0	str	xzr, [x9]
00000000007a30d4	fcmp	d18, #0.0
00000000007a30d8	str	xzr, [x8]
00000000007a30dc	b.ne	0x7a3158
00000000007a30e0	fcmp	d17, #0.0
00000000007a30e4	b.ne	0x7a3158
00000000007a30e8	str	d16, [x1, #0x8]
00000000007a30ec	str	d19, [x2]
00000000007a30f0	mov	x12, #0x3ff0000000000000
00000000007a30f4	str	x12, [x10, #0x8]
00000000007a30f8	str	xzr, [x9, #0x8]
00000000007a30fc	fcmp	d3, #0.0
00000000007a3100	str	xzr, [x8, #0x8]
00000000007a3104	b.eq	0x7a3374
00000000007a3108	fmul	d4, d3, d3
00000000007a310c	fmadd	d4, d1, d1, d4
00000000007a3110	fsqrt	d4, d4
00000000007a3114	fmov	d5, #1.00000000
00000000007a3118	fdiv	d5, d5, d4
00000000007a311c	fmul	d7, d1, d5
00000000007a3120	fmul	d22, d3, d5
00000000007a3124	fadd	d3, d7, d7
00000000007a3128	fsub	d16, d2, d6
00000000007a312c	fmul	d16, d22, d16
00000000007a3130	fmadd	d3, d3, d0, d16
00000000007a3134	fmadd	d6, d22, d3, d6
00000000007a3138	fmsub	d2, d22, d3, d2
00000000007a313c	stp	d6, d2, [x1, #0x10]
00000000007a3140	fmsub	d0, d7, d3, d0
00000000007a3144	stp	d4, d0, [x2, #0x8]
00000000007a3148	stp	xzr, xzr, [x11]
00000000007a314c	fnmul	d19, d1, d5
00000000007a3150	stp	d7, d22, [x9, #0x10]
00000000007a3154	b	0x7a33cc
00000000007a3158	fmul	d4, d18, d18
00000000007a315c	fmadd	d4, d19, d19, d4
00000000007a3160	fmadd	d4, d17, d17, d4
00000000007a3164	fsqrt	d21, d4
00000000007a3168	fmov	d20, #1.00000000
00000000007a316c	fdiv	d23, d20, d21
00000000007a3170	fmul	d7, d19, d23
00000000007a3174	fmul	d5, d18, d23
00000000007a3178	fmul	d4, d17, d23
00000000007a317c	str	d21, [x2]
00000000007a3180	fmul	d21, d1, d5
00000000007a3184	fmadd	d21, d16, d7, d21
00000000007a3188	fmadd	d24, d3, d4, d21
00000000007a318c	fmul	d21, d5, d6
00000000007a3190	fmadd	d21, d1, d7, d21
00000000007a3194	fmadd	d25, d0, d4, d21
00000000007a3198	fmul	d21, d5, d0
00000000007a319c	fmadd	d21, d3, d7, d21
00000000007a31a0	fmadd	d22, d2, d4, d21
00000000007a31a4	fmul	d21, d5, d25
00000000007a31a8	fmadd	d21, d7, d24, d21
00000000007a31ac	fmadd	d21, d4, d22, d21
00000000007a31b0	str	d21, [x1, #0x8]
00000000007a31b4	fnmul	d17, d17, d23
00000000007a31b8	fmul	d21, d25, d17
00000000007a31bc	fmadd	d21, d5, d22, d21
00000000007a31c0	fnmul	d19, d19, d23
00000000007a31c4	fmul	d19, d22, d19
00000000007a31c8	fmadd	d22, d4, d24, d19
00000000007a31cc	fnmul	d18, d18, d23
00000000007a31d0	fmul	d19, d24, d18
00000000007a31d4	fmadd	d23, d7, d25, d19
00000000007a31d8	fmul	d19, d22, d22
00000000007a31dc	fmadd	d19, d21, d21, d19
00000000007a31e0	fmadd	d19, d23, d23, d19
00000000007a31e4	fsqrt	d19, d19
00000000007a31e8	fcmp	d19, #0.0
00000000007a31ec	b.le	0x7a32b0
00000000007a31f0	fdiv	d24, d20, d19
00000000007a31f4	fmul	d17, d21, d24
00000000007a31f8	fmul	d20, d22, d24
00000000007a31fc	fmul	d19, d23, d24
00000000007a3200	fnmul	d18, d23, d24
00000000007a3204	fmul	d18, d5, d18
00000000007a3208	fmadd	d18, d20, d4, d18
00000000007a320c	fnmul	d21, d21, d24
00000000007a3210	fmul	d21, d4, d21
00000000007a3214	fmadd	d21, d19, d7, d21
00000000007a3218	fnmul	d22, d22, d24
00000000007a321c	fmul	d22, d7, d22
00000000007a3220	fmadd	d22, d17, d5, d22
00000000007a3224	fmul	d23, d1, d21
00000000007a3228	fmadd	d23, d18, d16, d23
00000000007a322c	fmadd	d23, d22, d3, d23
00000000007a3230	fmul	d24, d6, d21
00000000007a3234	fmadd	d24, d18, d1, d24
00000000007a3238	fmadd	d24, d22, d0, d24
00000000007a323c	fmul	d25, d0, d21
00000000007a3240	fmadd	d25, d18, d3, d25
00000000007a3244	fmadd	d25, d22, d2, d25
00000000007a3248	fmul	d26, d5, d24
00000000007a324c	fmadd	d26, d7, d23, d26
00000000007a3250	fmadd	d26, d4, d25, d26
00000000007a3254	str	d26, [x2, #0x8]
00000000007a3258	fmul	d26, d21, d24
00000000007a325c	fmadd	d26, d18, d23, d26
00000000007a3260	fmadd	d26, d22, d25, d26
00000000007a3264	str	d26, [x1, #0x10]
00000000007a3268	fmul	d24, d20, d24
00000000007a326c	fmadd	d23, d17, d23, d24
00000000007a3270	fmadd	d23, d19, d25, d23
00000000007a3274	str	d23, [x2, #0x10]
00000000007a3278	fmul	d23, d1, d20
00000000007a327c	fmadd	d16, d17, d16, d23
00000000007a3280	fmadd	d16, d19, d3, d16
00000000007a3284	fmul	d6, d6, d20
00000000007a3288	fmadd	d1, d17, d1, d6
00000000007a328c	fmadd	d1, d19, d0, d1
00000000007a3290	fmul	d0, d0, d20
00000000007a3294	fmadd	d0, d17, d3, d0
00000000007a3298	fmadd	d0, d19, d2, d0
00000000007a329c	fmul	d1, d20, d1
00000000007a32a0	fmadd	d1, d17, d16, d1
00000000007a32a4	fmadd	d0, d19, d0, d1
00000000007a32a8	str	d0, [x1, #0x18]
00000000007a32ac	b	0x7a33b8
00000000007a32b0	str	xzr, [x2, #0x8]
00000000007a32b4	fmul	d19, d4, d4
00000000007a32b8	fmadd	d19, d5, d5, d19
00000000007a32bc	fcmp	d19, #0.0
00000000007a32c0	b.le	0x7a3398
00000000007a32c4	fmov	d22, #1.00000000
00000000007a32c8	fdiv	d19, d22, d19
00000000007a32cc	fmov	d20, #-1.00000000
00000000007a32d0	fadd	d23, d7, d20
00000000007a32d4	fmul	d20, d5, d23
00000000007a32d8	fmul	d21, d5, d20
00000000007a32dc	fmadd	d21, d21, d19, d22
00000000007a32e0	fmul	d20, d4, d20
00000000007a32e4	fmul	d20, d20, d19
00000000007a32e8	fmul	d23, d4, d23
00000000007a32ec	fmul	d23, d4, d23
00000000007a32f0	fmadd	d19, d23, d19, d22
00000000007a32f4	fmul	d22, d1, d21
00000000007a32f8	fmadd	d22, d18, d16, d22
00000000007a32fc	fmadd	d22, d20, d3, d22
00000000007a3300	fmul	d23, d6, d21
00000000007a3304	fmadd	d23, d18, d1, d23
00000000007a3308	fmadd	d23, d20, d0, d23
00000000007a330c	fmul	d24, d0, d21
00000000007a3310	fmadd	d24, d18, d3, d24
00000000007a3314	fmadd	d24, d20, d2, d24
00000000007a3318	fmul	d25, d21, d23
00000000007a331c	fmadd	d25, d18, d22, d25
00000000007a3320	fmadd	d25, d20, d24, d25
00000000007a3324	str	d25, [x1, #0x10]
00000000007a3328	fmul	d23, d20, d23
00000000007a332c	fmadd	d22, d17, d22, d23
00000000007a3330	fmadd	d22, d19, d24, d22
00000000007a3334	str	d22, [x2, #0x10]
00000000007a3338	fmul	d22, d1, d20
00000000007a333c	fmadd	d16, d17, d16, d22
00000000007a3340	fmadd	d16, d19, d3, d16
00000000007a3344	fmul	d6, d6, d20
00000000007a3348	fmadd	d1, d17, d1, d6
00000000007a334c	fmadd	d1, d19, d0, d1
00000000007a3350	fmul	d0, d0, d20
00000000007a3354	fmadd	d0, d17, d3, d0
00000000007a3358	fmadd	d0, d19, d2, d0
00000000007a335c	fmul	d1, d20, d1
00000000007a3360	fmadd	d1, d17, d16, d1
00000000007a3364	fmadd	d0, d19, d0, d1
00000000007a3368	str	d0, [x1, #0x18]
00000000007a336c	fmov	d22, d20
00000000007a3370	b	0x7a33b8
00000000007a3374	stp	d6, d2, [x1, #0x10]
00000000007a3378	stp	d1, d0, [x2, #0x8]
00000000007a337c	stp	xzr, xzr, [x11]
00000000007a3380	adrp	x10, 458 ; 0x96d000
00000000007a3384	ldr	q0, [x10, #0x790]
00000000007a3388	str	q0, [x9, #0x10]
00000000007a338c	fmov	d19, #1.00000000
00000000007a3390	movi	d22, #0000000000000000
00000000007a3394	b	0x7a33cc
00000000007a3398	stp	d6, d2, [x1, #0x10]
00000000007a339c	fmov	d21, #1.00000000
00000000007a33a0	movi	d18, #0000000000000000
00000000007a33a4	movi	d17, #0000000000000000
00000000007a33a8	movi	d20, #0000000000000000
00000000007a33ac	str	d0, [x2, #0x10]
00000000007a33b0	movi	d22, #0000000000000000
00000000007a33b4	fmov	d19, #1.00000000
00000000007a33b8	stp	d7, d18, [x10, #0x8]
00000000007a33bc	str	d17, [x10, #0x18]
00000000007a33c0	stp	d5, d21, [x9, #0x8]
00000000007a33c4	str	d20, [x9, #0x18]
00000000007a33c8	str	d4, [x8, #0x8]
00000000007a33cc	stp	d22, d19, [x8, #0x10]
00000000007a33d0	ret
```

### `Mgc::LinearSystem::SymmetricInverse(int, double**, double**)`

- **符号原名**：`__ZN3Mgc12LinearSystem16SymmetricInverseEiPPdS2_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：189 行

```asm
00000000007a4c78	stp	x24, x23, [sp, #-0x40]!
00000000007a4c7c	stp	x22, x21, [sp, #0x10]
00000000007a4c80	stp	x20, x19, [sp, #0x20]
00000000007a4c84	stp	x29, x30, [sp, #0x30]
00000000007a4c88	add	x29, sp, #0x30
00000000007a4c8c	mov	x19, x2
00000000007a4c90	mov	x20, x1
00000000007a4c94	mov	x21, x0
00000000007a4c98	sbfiz	x8, x21, #3, #32
00000000007a4c9c	cmp	w0, #0x0
00000000007a4ca0	csinv	x0, x8, xzr, ge
00000000007a4ca4	bl	0x88928c ; symbol stub for: __Znam
00000000007a4ca8	cmp	w21, #0x1
00000000007a4cac	b.lt	0x7a4f48
00000000007a4cb0	mov	x8, #0x0
00000000007a4cb4	sxtw	x22, w21
00000000007a4cb8	mov	w23, w21
00000000007a4cbc	add	x9, x23, #0x1
00000000007a4cc0	and	x9, x9, #0x1fffffffe
00000000007a4cc4	sub	x10, x23, #0x1
00000000007a4cc8	dup.2d	v0, x10
00000000007a4ccc	adrp	x10, 436 ; 0x958000
00000000007a4cd0	ldr	q1, [x10, #0x5c0]
00000000007a4cd4	movi	d2, #0000000000000000
00000000007a4cd8	fmov	d3, #1.00000000
00000000007a4cdc	mov	w10, #0x2
00000000007a4ce0	dup.2d	v4, x10
00000000007a4ce4	mov	x10, #0x0
00000000007a4ce8	ldr	x12, [x19, x8, lsl #3]
00000000007a4cec	sub	x11, x8, #0x1
00000000007a4cf0	add	x12, x12, #0x8
00000000007a4cf4	mov.16b	v5, v1
00000000007a4cf8	cmhs.2d	v6, v0, v5
00000000007a4cfc	xtn.2s	v6, v6
00000000007a4d00	fmov	w13, s6
00000000007a4d04	tbz	w13, #0x0, 0x7a4d14
00000000007a4d08	cmp	x8, x10
00000000007a4d0c	fcsel	d7, d3, d2, eq
00000000007a4d10	stur	d7, [x12, #-0x8]
00000000007a4d14	mov.s	w13, v6[1]
00000000007a4d18	tbz	w13, #0x0, 0x7a4d28
00000000007a4d1c	cmp	x11, x10
00000000007a4d20	fcsel	d6, d3, d2, eq
00000000007a4d24	str	d6, [x12]
00000000007a4d28	add	x10, x10, #0x2
00000000007a4d2c	add.2d	v5, v5, v4
00000000007a4d30	add	x12, x12, #0x10
00000000007a4d34	cmp	x9, x10
00000000007a4d38	b.ne	0x7a4cf8
00000000007a4d3c	add	x8, x8, #0x1
00000000007a4d40	cmp	x8, x23
00000000007a4d44	b.ne	0x7a4ce4
00000000007a4d48	mov	x9, #0x0
00000000007a4d4c	mov	w8, #0x1
00000000007a4d50	cbz	x9, 0x7a4db0
00000000007a4d54	mov	x10, #0x0
00000000007a4d58	ldr	x11, [x20, x9, lsl #3]
00000000007a4d5c	ldr	d0, [x11, x10, lsl #3]
00000000007a4d60	ldr	x12, [x20, x10, lsl #3]
00000000007a4d64	ldr	d1, [x12, x10, lsl #3]
00000000007a4d68	fmul	d0, d0, d1
00000000007a4d6c	str	d0, [x0, x10, lsl #3]
00000000007a4d70	add	x10, x10, #0x1
00000000007a4d74	cmp	x9, x10
00000000007a4d78	b.ne	0x7a4d5c
00000000007a4d7c	mov	x13, #0x0
00000000007a4d80	add	x12, x11, x9, lsl #3
00000000007a4d84	ldr	d0, [x12]
00000000007a4d88	add	x10, x0, x9, lsl #3
00000000007a4d8c	str	d0, [x10]
00000000007a4d90	ldr	d1, [x11, x13, lsl #3]
00000000007a4d94	ldr	d2, [x0, x13, lsl #3]
00000000007a4d98	fmsub	d0, d1, d2, d0
00000000007a4d9c	str	d0, [x0, x9, lsl #3]
00000000007a4da0	add	x13, x13, #0x1
00000000007a4da4	cmp	x9, x13
00000000007a4da8	b.ne	0x7a4d90
00000000007a4dac	b	0x7a4dc4
00000000007a4db0	ldr	x10, [x20]
00000000007a4db4	add	x12, x10, x9, lsl #3
00000000007a4db8	ldr	d0, [x12]
00000000007a4dbc	add	x10, x0, x9, lsl #3
00000000007a4dc0	str	d0, [x10]
00000000007a4dc4	str	d0, [x12]
00000000007a4dc8	add	x11, x9, #0x1
00000000007a4dcc	cmp	x11, x22
00000000007a4dd0	b.ge	0x7a4e24
00000000007a4dd4	mov	x12, x8
00000000007a4dd8	ldr	x13, [x20, x12, lsl #3]
00000000007a4ddc	cbz	x9, 0x7a4e08
00000000007a4de0	mov	x14, #0x0
00000000007a4de4	ldr	d0, [x13, x9, lsl #3]
00000000007a4de8	ldr	d1, [x13, x14, lsl #3]
00000000007a4dec	ldr	d2, [x0, x14, lsl #3]
00000000007a4df0	fmsub	d0, d1, d2, d0
00000000007a4df4	str	d0, [x13, x9, lsl #3]
00000000007a4df8	add	x14, x14, #0x1
00000000007a4dfc	cmp	x9, x14
00000000007a4e00	b.ne	0x7a4de8
00000000007a4e04	b	0x7a4e0c
00000000007a4e08	ldr	d0, [x13]
00000000007a4e0c	ldr	d1, [x10]
00000000007a4e10	fdiv	d0, d0, d1
00000000007a4e14	str	d0, [x13, x9, lsl #3]
00000000007a4e18	add	x12, x12, #0x1
00000000007a4e1c	cmp	x12, x23
00000000007a4e20	b.ne	0x7a4dd8
00000000007a4e24	add	x8, x8, #0x1
00000000007a4e28	mov	x9, x11
00000000007a4e2c	cmp	x11, x23
00000000007a4e30	b.ne	0x7a4d50
00000000007a4e34	bl	0x889274 ; symbol stub for: __ZdaPv
00000000007a4e38	mov	x8, #0x0
00000000007a4e3c	sub	w9, w21, #0x2
00000000007a4e40	mov	w10, #0x1
00000000007a4e44	adrp	x11, 457 ; 0x96d000
00000000007a4e48	ldr	d0, [x11, #0x7a0]
00000000007a4e4c	add	x11, x20, x22, lsl #3
00000000007a4e50	add	x12, x19, x22, lsl #3
00000000007a4e54	mov	x13, #0x0
00000000007a4e58	cbz	x13, 0x7a4e8c
00000000007a4e5c	mov	x14, #0x0
00000000007a4e60	ldr	x15, [x20, x13, lsl #3]
00000000007a4e64	ldr	x16, [x19, x13, lsl #3]
00000000007a4e68	ldr	d1, [x16, x8, lsl #3]
00000000007a4e6c	ldr	d2, [x15, x14, lsl #3]
00000000007a4e70	ldr	x17, [x19, x14, lsl #3]
00000000007a4e74	ldr	d3, [x17, x8, lsl #3]
00000000007a4e78	fmsub	d1, d2, d3, d1
00000000007a4e7c	str	d1, [x16, x8, lsl #3]
00000000007a4e80	add	x14, x14, #0x1
00000000007a4e84	cmp	x13, x14
00000000007a4e88	b.ne	0x7a4e6c
00000000007a4e8c	add	x13, x13, #0x1
00000000007a4e90	cmp	x13, x23
00000000007a4e94	b.ne	0x7a4e58
00000000007a4e98	mov	x13, #0x0
00000000007a4e9c	ldr	x14, [x20, x13, lsl #3]
00000000007a4ea0	ldr	d1, [x14, x13, lsl #3]
00000000007a4ea4	fabs	d2, d1
00000000007a4ea8	fcmp	d2, d0
00000000007a4eac	b.ls	0x7a4f50
00000000007a4eb0	ldr	x14, [x19, x13, lsl #3]
00000000007a4eb4	ldr	d2, [x14, x8, lsl #3]
00000000007a4eb8	fdiv	d1, d2, d1
00000000007a4ebc	str	d1, [x14, x8, lsl #3]
00000000007a4ec0	add	x13, x13, #0x1
00000000007a4ec4	cmp	x23, x13
00000000007a4ec8	b.ne	0x7a4e9c
00000000007a4ecc	cmp	w21, #0x1
00000000007a4ed0	b.eq	0x7a4f28
00000000007a4ed4	mov	x14, #-0x1
00000000007a4ed8	mov	x15, x9
00000000007a4edc	add	x16, x15, #0x1
00000000007a4ee0	cmp	x16, x22
00000000007a4ee4	b.ge	0x7a4f14
00000000007a4ee8	ldr	x16, [x19, x15, lsl #3]
00000000007a4eec	ldr	d1, [x16, x8, lsl #3]
00000000007a4ef0	mov	x17, x14
00000000007a4ef4	ldr	x0, [x11, x17, lsl #3]
00000000007a4ef8	ldr	d2, [x0, x15, lsl #3]
00000000007a4efc	ldr	x0, [x12, x17, lsl #3]
00000000007a4f00	ldr	d3, [x0, x8, lsl #3]
00000000007a4f04	fmsub	d1, d2, d3, d1
00000000007a4f08	str	d1, [x16, x8, lsl #3]
00000000007a4f0c	add	x17, x17, #0x1
00000000007a4f10	cbnz	w17, 0x7a4ef4
00000000007a4f14	sub	x16, x15, #0x1
00000000007a4f18	sub	x14, x14, #0x1
00000000007a4f1c	cmp	x15, #0x0
00000000007a4f20	mov	x15, x16
00000000007a4f24	b.gt	0x7a4edc
00000000007a4f28	cmp	x13, x22
00000000007a4f2c	b.lt	0x7a4f50
00000000007a4f30	add	x8, x8, #0x1
00000000007a4f34	cmp	x8, x22
00000000007a4f38	cset	w10, lt
00000000007a4f3c	cmp	x8, x23
00000000007a4f40	b.ne	0x7a4e54
00000000007a4f44	b	0x7a4f50
00000000007a4f48	bl	0x889274 ; symbol stub for: __ZdaPv
00000000007a4f4c	mov	w10, #0x0
00000000007a4f50	mov	w8, #0x1
00000000007a4f54	bic	w0, w8, w10
00000000007a4f58	ldp	x29, x30, [sp, #0x30]
00000000007a4f5c	ldp	x20, x19, [sp, #0x20]
00000000007a4f60	ldp	x22, x21, [sp, #0x10]
00000000007a4f64	ldp	x24, x23, [sp], #0x40
00000000007a4f68	ret
```

### `Mgc::Eigen::TridiagonalN(int, double**, double*, double*)`

- **符号原名**：`__ZN3Mgc5Eigen12TridiagonalNEiPPdS1_S1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：183 行

```asm
00000000007a33d4	stp	x20, x19, [sp, #-0x20]!
00000000007a33d8	stp	x29, x30, [sp, #0x10]
00000000007a33dc	add	x29, sp, #0x10
00000000007a33e0	mov	x19, x3
00000000007a33e4	subs	w20, w0, #0x1
00000000007a33e8	b.le	0x7a35b8
00000000007a33ec	sub	w13, w0, #0x2
00000000007a33f0	add	x8, x1, #0x8
00000000007a33f4	fmov	d0, #1.00000000
00000000007a33f8	mov	x9, #0x100000000
00000000007a33fc	fmov	d1, #-0.50000000
00000000007a3400	mov	x10, x20
00000000007a3404	ldr	x12, [x1, x10, lsl #3]
00000000007a3408	subs	x11, x13, #0x1
00000000007a340c	b.lt	0x7a343c
00000000007a3410	mov	x14, #0x0
00000000007a3414	movi	d2, #0000000000000000
00000000007a3418	ldr	d3, [x12, x14, lsl #3]
00000000007a341c	fabs	d3, d3
00000000007a3420	fadd	d2, d2, d3
00000000007a3424	add	x14, x14, #0x1
00000000007a3428	cmp	x10, x14
00000000007a342c	b.ne	0x7a3418
00000000007a3430	fcmp	d2, #0.0
00000000007a3434	b.ne	0x7a344c
00000000007a3438	and	x13, x13, #0xffffffff
00000000007a343c	ldr	d2, [x12, x13, lsl #3]
00000000007a3440	str	d2, [x19, x10, lsl #3]
00000000007a3444	movi	d2, #0000000000000000
00000000007a3448	b	0x7a35a8
00000000007a344c	mov	x14, #0x0
00000000007a3450	movi	d3, #0000000000000000
00000000007a3454	fdiv	d4, d0, d2
00000000007a3458	ldr	d5, [x12, x14, lsl #3]
00000000007a345c	fmul	d5, d4, d5
00000000007a3460	str	d5, [x12, x14, lsl #3]
00000000007a3464	fmadd	d3, d5, d5, d3
00000000007a3468	add	x14, x14, #0x1
00000000007a346c	cmp	x10, x14
00000000007a3470	b.ne	0x7a3458
00000000007a3474	mov	x15, #0x0
00000000007a3478	ldr	d4, [x12, w13, uxtw #3]
00000000007a347c	fsqrt	d5, d3
00000000007a3480	fneg	d6, d5
00000000007a3484	fcmp	d4, #0.0
00000000007a3488	fcsel	d5, d6, d5, gt
00000000007a348c	fmul	d2, d2, d5
00000000007a3490	str	d2, [x19, x10, lsl #3]
00000000007a3494	fmsub	d2, d4, d5, d3
00000000007a3498	fsub	d3, d4, d5
00000000007a349c	str	d3, [x12, w13, uxtw #3]
00000000007a34a0	fdiv	d3, d0, d2
00000000007a34a4	add	x14, x12, #0x8
00000000007a34a8	movi	d4, #0000000000000000
00000000007a34ac	mov	x16, #0x100000000
00000000007a34b0	mov	x17, x8
00000000007a34b4	mov	w3, #0x1
00000000007a34b8	mov	x4, #0x0
00000000007a34bc	ldr	d5, [x12, x15, lsl #3]
00000000007a34c0	fmul	d5, d3, d5
00000000007a34c4	ldr	x5, [x1, x15, lsl #3]
00000000007a34c8	str	d5, [x5, x10, lsl #3]
00000000007a34cc	movi	d5, #0000000000000000
00000000007a34d0	ldr	d6, [x5, x4, lsl #3]
00000000007a34d4	ldr	d7, [x12, x4, lsl #3]
00000000007a34d8	fmadd	d5, d6, d7, d5
00000000007a34dc	add	x4, x4, #0x1
00000000007a34e0	cmp	x3, x4
00000000007a34e4	b.ne	0x7a34d0
00000000007a34e8	cmp	x15, x13
00000000007a34ec	b.ge	0x7a3518
00000000007a34f0	mov	x4, x17
00000000007a34f4	mov	x5, x14
00000000007a34f8	mov	x6, x16
00000000007a34fc	ldr	x7, [x4], #0x8
00000000007a3500	ldr	d6, [x7, x15, lsl #3]
00000000007a3504	ldr	d7, [x5], #0x8
00000000007a3508	fmadd	d5, d6, d7, d5
00000000007a350c	cmp	x13, x6, asr #32
00000000007a3510	add	x6, x6, x9
00000000007a3514	b.gt	0x7a34fc
00000000007a3518	fmul	d5, d3, d5
00000000007a351c	str	d5, [x19, x15, lsl #3]
00000000007a3520	ldr	d6, [x12, x15, lsl #3]
00000000007a3524	add	x4, x15, #0x1
00000000007a3528	add	x3, x3, #0x1
00000000007a352c	add	x16, x16, x9
00000000007a3530	fmadd	d4, d5, d6, d4
00000000007a3534	add	x14, x14, #0x8
00000000007a3538	add	x17, x17, #0x8
00000000007a353c	mov	x15, x4
00000000007a3540	cmp	x4, x10
00000000007a3544	b.ne	0x7a34b8
00000000007a3548	mov	x13, #0x0
00000000007a354c	fmul	d4, d4, d1
00000000007a3550	fmul	d3, d3, d4
00000000007a3554	mov	w14, #0x1
00000000007a3558	mov	x15, #0x0
00000000007a355c	ldr	d4, [x12, x13, lsl #3]
00000000007a3560	ldr	d5, [x19, x13, lsl #3]
00000000007a3564	fmadd	d5, d3, d4, d5
00000000007a3568	str	d5, [x19, x13, lsl #3]
00000000007a356c	ldr	x16, [x1, x13, lsl #3]
00000000007a3570	ldr	d6, [x19, x15, lsl #3]
00000000007a3574	ldr	d7, [x12, x15, lsl #3]
00000000007a3578	fmul	d7, d5, d7
00000000007a357c	ldr	d16, [x16, x15, lsl #3]
00000000007a3580	fmadd	d6, d4, d6, d7
00000000007a3584	fsub	d6, d16, d6
00000000007a3588	str	d6, [x16, x15, lsl #3]
00000000007a358c	add	x15, x15, #0x1
00000000007a3590	cmp	x14, x15
00000000007a3594	b.ne	0x7a3570
00000000007a3598	add	x13, x13, #0x1
00000000007a359c	add	x14, x14, #0x1
00000000007a35a0	cmp	x13, x10
00000000007a35a4	b.ne	0x7a3558
00000000007a35a8	str	d2, [x2, x10, lsl #3]
00000000007a35ac	mov	x13, x11
00000000007a35b0	subs	x10, x10, #0x1
00000000007a35b4	b.gt	0x7a3404
00000000007a35b8	str	xzr, [x2]
00000000007a35bc	str	xzr, [x19]
00000000007a35c0	cmp	w0, #0x1
00000000007a35c4	b.lt	0x7a36a0
00000000007a35c8	mov	x8, #0x0
00000000007a35cc	mov	w9, #-0x1
00000000007a35d0	mov	x10, #0x3ff0000000000000
00000000007a35d4	mov	w11, w0
00000000007a35d8	ldr	d0, [x2, x8, lsl #3]
00000000007a35dc	fcmp	d0, #0.0
00000000007a35e0	b.eq	0x7a3648
00000000007a35e4	tbnz	w9, #0x1f, 0x7a3648
00000000007a35e8	mov	x12, #0x0
00000000007a35ec	ldr	x13, [x1, x8, lsl #3]
00000000007a35f0	mov	x14, #0x0
00000000007a35f4	movi	d0, #0000000000000000
00000000007a35f8	ldr	d1, [x13, x14, lsl #3]
00000000007a35fc	ldr	x15, [x1, x14, lsl #3]
00000000007a3600	ldr	d2, [x15, x12, lsl #3]
00000000007a3604	fmadd	d0, d1, d2, d0
00000000007a3608	add	x14, x14, #0x1
00000000007a360c	cmp	x8, x14
00000000007a3610	b.ne	0x7a35f8
00000000007a3614	mov	x14, #0x0
00000000007a3618	fneg	d0, d0
00000000007a361c	ldr	x15, [x1, x14, lsl #3]
00000000007a3620	ldr	d1, [x15, x8, lsl #3]
00000000007a3624	ldr	d2, [x15, x12, lsl #3]
00000000007a3628	fmadd	d1, d0, d1, d2
00000000007a362c	str	d1, [x15, x12, lsl #3]
00000000007a3630	add	x14, x14, #0x1
00000000007a3634	cmp	x8, x14
00000000007a3638	b.ne	0x7a361c
00000000007a363c	add	x12, x12, #0x1
00000000007a3640	cmp	x12, x8
00000000007a3644	b.ne	0x7a35f0
00000000007a3648	ldr	x12, [x1, x8, lsl #3]
00000000007a364c	ldr	d0, [x12, x8, lsl #3]
00000000007a3650	str	d0, [x2, x8, lsl #3]
00000000007a3654	str	x10, [x12, x8, lsl #3]
00000000007a3658	tbnz	w9, #0x1f, 0x7a3678
00000000007a365c	mov	x13, #0x0
00000000007a3660	ldr	x14, [x1, x13, lsl #3]
00000000007a3664	str	xzr, [x14, x8, lsl #3]
00000000007a3668	str	xzr, [x12, x13, lsl #3]
00000000007a366c	add	x13, x13, #0x1
00000000007a3670	cmp	x8, x13
00000000007a3674	b.ne	0x7a3660
00000000007a3678	add	x8, x8, #0x1
00000000007a367c	add	w9, w9, #0x1
00000000007a3680	cmp	x8, x11
00000000007a3684	b.ne	0x7a35d8
00000000007a3688	cmp	w0, #0x2
00000000007a368c	b.lt	0x7a36a0
00000000007a3690	add	x1, x19, #0x8
00000000007a3694	ubfiz	x2, x20, #3, #32
00000000007a3698	mov	x0, x19
00000000007a369c	bl	0x889694 ; symbol stub for: _memmove
00000000007a36a0	str	xzr, [x19, w20, sxtw #3]
00000000007a36a4	ldp	x29, x30, [sp, #0x10]
00000000007a36a8	ldp	x20, x19, [sp], #0x20
00000000007a36ac	ret
```

### `Mgc::LinearSystem::Solve(int, double**, double*)`

- **符号原名**：`__ZN3Mgc12LinearSystem5SolveEiPPdS1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：153 行

```asm
00000000007a44f0	stp	x26, x25, [sp, #-0x50]!
00000000007a44f4	stp	x24, x23, [sp, #0x10]
00000000007a44f8	stp	x22, x21, [sp, #0x20]
00000000007a44fc	stp	x20, x19, [sp, #0x30]
00000000007a4500	stp	x29, x30, [sp, #0x40]
00000000007a4504	add	x29, sp, #0x40
00000000007a4508	mov	x23, x2
00000000007a450c	mov	x19, x1
00000000007a4510	mov	x25, x0
00000000007a4514	sxtw	x24, w25
00000000007a4518	sbfiz	x8, x25, #2, #32
00000000007a451c	cmp	w0, #0x0
00000000007a4520	csinv	x21, x8, xzr, ge
00000000007a4524	mov	x0, x21
00000000007a4528	bl	0x88928c ; symbol stub for: __Znam
00000000007a452c	mov	x20, x0
00000000007a4530	mov	x0, x21
00000000007a4534	bl	0x88928c ; symbol stub for: __Znam
00000000007a4538	mov	x21, x0
00000000007a453c	mov	x0, x24
00000000007a4540	bl	0x88928c ; symbol stub for: __Znam
00000000007a4544	mov	x22, x0
00000000007a4548	mov	x1, x24
00000000007a454c	bl	0x889454 ; symbol stub for: _bzero
00000000007a4550	cmp	w25, #0x1
00000000007a4554	b.lt	0x7a46a8
00000000007a4558	mov	x8, #0x0
00000000007a455c	mov	w9, #0x1
00000000007a4560	fmov	d0, #1.00000000
00000000007a4564	mov	x10, #0x3ff0000000000000
00000000007a4568	mov	w26, #0x1
00000000007a456c	mov	w25, w25
00000000007a4570	mov	x13, #0x0
00000000007a4574	movi	d1, #0000000000000000
00000000007a4578	ldrb	w14, [x22, x13]
00000000007a457c	cbnz	w14, 0x7a45b4
00000000007a4580	mov	x14, #0x0
00000000007a4584	ldrb	w15, [x22, x14]
00000000007a4588	cbnz	w15, 0x7a45a8
00000000007a458c	ldr	x15, [x19, x13, lsl #3]
00000000007a4590	ldr	d2, [x15, x14, lsl #3]
00000000007a4594	fabs	d2, d2
00000000007a4598	fcmp	d2, d1
00000000007a459c	csel	w12, w13, w12, gt
00000000007a45a0	csel	w11, w14, w11, gt
00000000007a45a4	fcsel	d1, d2, d1, gt
00000000007a45a8	add	x14, x14, #0x1
00000000007a45ac	cmp	x25, x14
00000000007a45b0	b.ne	0x7a4584
00000000007a45b4	add	x13, x13, #0x1
00000000007a45b8	cmp	x13, x25
00000000007a45bc	b.ne	0x7a4578
00000000007a45c0	fcmp	d1, #0.0
00000000007a45c4	b.eq	0x7a46b0
00000000007a45c8	sxtw	x13, w11
00000000007a45cc	strb	w9, [x22, w11, sxtw]
00000000007a45d0	cmp	w12, w11
00000000007a45d4	b.ne	0x7a45e0
00000000007a45d8	ldr	x14, [x19, x13, lsl #3]
00000000007a45dc	b	0x7a4600
00000000007a45e0	ldr	x14, [x19, w12, sxtw #3]
00000000007a45e4	ldr	x15, [x19, x13, lsl #3]
00000000007a45e8	str	x15, [x19, w12, sxtw #3]
00000000007a45ec	str	x14, [x19, x13, lsl #3]
00000000007a45f0	ldr	d1, [x23, w12, sxtw #3]
00000000007a45f4	ldr	d2, [x23, x13, lsl #3]
00000000007a45f8	str	d2, [x23, w12, sxtw #3]
00000000007a45fc	str	d1, [x23, x13, lsl #3]
00000000007a4600	str	w12, [x21, x8, lsl #2]
00000000007a4604	str	w11, [x20, x8, lsl #2]
00000000007a4608	ldr	d1, [x14, x13, lsl #3]
00000000007a460c	str	x10, [x14, x13, lsl #3]
00000000007a4610	mov	x15, x25
00000000007a4614	mov	x16, x14
00000000007a4618	fdiv	d1, d0, d1
00000000007a461c	ldr	d2, [x16]
00000000007a4620	fmul	d2, d1, d2
00000000007a4624	str	d2, [x16], #0x8
00000000007a4628	subs	x15, x15, #0x1
00000000007a462c	b.ne	0x7a461c
00000000007a4630	ldr	d2, [x23, x13, lsl #3]
00000000007a4634	fmul	d1, d1, d2
00000000007a4638	str	d1, [x23, x13, lsl #3]
00000000007a463c	mov	w16, w11
00000000007a4640	cmp	x15, x16
00000000007a4644	b.eq	0x7a4684
00000000007a4648	ldr	x17, [x19, x15, lsl #3]
00000000007a464c	ldr	d1, [x17, x13, lsl #3]
00000000007a4650	str	xzr, [x17, x13, lsl #3]
00000000007a4654	mov	x0, x25
00000000007a4658	mov	x1, x14
00000000007a465c	ldr	d2, [x1], #0x8
00000000007a4660	ldr	d3, [x17]
00000000007a4664	fmsub	d2, d2, d1, d3
00000000007a4668	str	d2, [x17], #0x8
00000000007a466c	subs	x0, x0, #0x1
00000000007a4670	b.ne	0x7a465c
00000000007a4674	ldr	d2, [x23, x13, lsl #3]
00000000007a4678	ldr	d3, [x23, x15, lsl #3]
00000000007a467c	fmsub	d1, d2, d1, d3
00000000007a4680	str	d1, [x23, x15, lsl #3]
00000000007a4684	add	x15, x15, #0x1
00000000007a4688	cmp	x15, x25
00000000007a468c	b.ne	0x7a4640
00000000007a4690	add	x8, x8, #0x1
00000000007a4694	cmp	x8, x24
00000000007a4698	cset	w26, lt
00000000007a469c	cmp	x8, x25
00000000007a46a0	b.ne	0x7a4570
00000000007a46a4	b	0x7a46d8
00000000007a46a8	mov	w26, #0x0
00000000007a46ac	b	0x7a4720
00000000007a46b0	mov	x0, x20
00000000007a46b4	bl	0x889274 ; symbol stub for: __ZdaPv
00000000007a46b8	mov	x0, x21
00000000007a46bc	bl	0x889274 ; symbol stub for: __ZdaPv
00000000007a46c0	mov	x0, x22
00000000007a46c4	bl	0x889274 ; symbol stub for: __ZdaPv
00000000007a46c8	tbz	w26, #0x0, 0x7a46d4
00000000007a46cc	mov	w26, #0x1
00000000007a46d0	b	0x7a4738
00000000007a46d4	mov	w26, #0x0
00000000007a46d8	mov	x8, x25
00000000007a46dc	sub	x9, x8, #0x1
00000000007a46e0	ldrsw	x10, [x21, w9, uxtw #2]
00000000007a46e4	ldrsw	x11, [x20, w9, uxtw #2]
00000000007a46e8	cmp	w10, w11
00000000007a46ec	b.eq	0x7a4714
00000000007a46f0	mov	x12, x25
00000000007a46f4	mov	x13, x19
00000000007a46f8	ldr	x14, [x13], #0x8
00000000007a46fc	ldr	d0, [x14, x10, lsl #3]
00000000007a4700	ldr	d1, [x14, x11, lsl #3]
00000000007a4704	str	d1, [x14, x10, lsl #3]
00000000007a4708	str	d0, [x14, x11, lsl #3]
00000000007a470c	subs	x12, x12, #0x1
00000000007a4710	b.ne	0x7a46f8
00000000007a4714	cmp	x8, #0x1
00000000007a4718	mov	x8, x9
00000000007a471c	b.gt	0x7a46dc
00000000007a4720	mov	x0, x20
00000000007a4724	bl	0x889274 ; symbol stub for: __ZdaPv
00000000007a4728	mov	x0, x21
00000000007a472c	bl	0x889274 ; symbol stub for: __ZdaPv
00000000007a4730	mov	x0, x22
00000000007a4734	bl	0x889274 ; symbol stub for: __ZdaPv
00000000007a4738	eor	w0, w26, #0x1
00000000007a473c	ldp	x29, x30, [sp, #0x40]
00000000007a4740	ldp	x20, x19, [sp, #0x30]
00000000007a4744	ldp	x22, x21, [sp, #0x20]
00000000007a4748	ldp	x24, x23, [sp, #0x10]
00000000007a474c	ldp	x26, x25, [sp], #0x50
00000000007a4750	ret
```

### `Mgc::LinearSystem::SolveSymmetric(int, double**, double*)`

- **符号原名**：`__ZN3Mgc12LinearSystem14SolveSymmetricEiPPdS1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：148 行

```asm
00000000007a4a28	stp	d9, d8, [sp, #-0x50]!
00000000007a4a2c	stp	x24, x23, [sp, #0x10]
00000000007a4a30	stp	x22, x21, [sp, #0x20]
00000000007a4a34	stp	x20, x19, [sp, #0x30]
00000000007a4a38	stp	x29, x30, [sp, #0x40]
00000000007a4a3c	add	x29, sp, #0x40
00000000007a4a40	mov	x19, x2
00000000007a4a44	mov	x20, x1
00000000007a4a48	mov	x21, x0
00000000007a4a4c	sbfiz	x8, x21, #3, #32
00000000007a4a50	cmp	w0, #0x0
00000000007a4a54	csinv	x0, x8, xzr, ge
00000000007a4a58	bl	0x88928c ; symbol stub for: __Znam
00000000007a4a5c	cmp	w21, #0x1
00000000007a4a60	b.lt	0x7a4c48
00000000007a4a64	mov	x8, #0x0
00000000007a4a68	sxtw	x22, w21
00000000007a4a6c	mov	w9, #0x1
00000000007a4a70	adrp	x10, 457 ; 0x96d000
00000000007a4a74	ldr	d8, [x10, #0x7a0]
00000000007a4a78	fmov	d0, #1.00000000
00000000007a4a7c	mov	w23, w21
00000000007a4a80	cbz	x8, 0x7a4ae0
00000000007a4a84	mov	x11, #0x0
00000000007a4a88	ldr	x10, [x20, x8, lsl #3]
00000000007a4a8c	ldr	d1, [x10, x11, lsl #3]
00000000007a4a90	ldr	x12, [x20, x11, lsl #3]
00000000007a4a94	ldr	d2, [x12, x11, lsl #3]
00000000007a4a98	fmul	d1, d1, d2
00000000007a4a9c	str	d1, [x0, x11, lsl #3]
00000000007a4aa0	add	x11, x11, #0x1
00000000007a4aa4	cmp	x8, x11
00000000007a4aa8	b.ne	0x7a4a8c
00000000007a4aac	mov	x13, #0x0
00000000007a4ab0	add	x11, x10, x8, lsl #3
00000000007a4ab4	ldr	d1, [x11]
00000000007a4ab8	add	x12, x0, x8, lsl #3
00000000007a4abc	str	d1, [x12]
00000000007a4ac0	ldr	d2, [x10, x13, lsl #3]
00000000007a4ac4	ldr	d3, [x0, x13, lsl #3]
00000000007a4ac8	fmsub	d1, d2, d3, d1
00000000007a4acc	str	d1, [x0, x8, lsl #3]
00000000007a4ad0	add	x13, x13, #0x1
00000000007a4ad4	cmp	x8, x13
00000000007a4ad8	b.ne	0x7a4ac0
00000000007a4adc	b	0x7a4af4
00000000007a4ae0	ldr	x10, [x20]
00000000007a4ae4	add	x11, x10, x8, lsl #3
00000000007a4ae8	ldr	d1, [x11]
00000000007a4aec	add	x12, x0, x8, lsl #3
00000000007a4af0	str	d1, [x12]
00000000007a4af4	str	d1, [x11]
00000000007a4af8	ldr	d1, [x12]
00000000007a4afc	fabs	d2, d1
00000000007a4b00	fcmp	d2, d8
00000000007a4b04	b.ls	0x7a4c48
00000000007a4b08	add	x10, x8, #0x1
00000000007a4b0c	cmp	x10, x22
00000000007a4b10	b.ge	0x7a4b64
00000000007a4b14	mov	x11, x9
00000000007a4b18	fdiv	d1, d0, d1
00000000007a4b1c	ldr	x12, [x20, x11, lsl #3]
00000000007a4b20	cbz	x8, 0x7a4b4c
00000000007a4b24	mov	x13, #0x0
00000000007a4b28	ldr	d2, [x12, x8, lsl #3]
00000000007a4b2c	ldr	d3, [x12, x13, lsl #3]
00000000007a4b30	ldr	d4, [x0, x13, lsl #3]
00000000007a4b34	fmsub	d2, d3, d4, d2
00000000007a4b38	str	d2, [x12, x8, lsl #3]
00000000007a4b3c	add	x13, x13, #0x1
00000000007a4b40	cmp	x8, x13
00000000007a4b44	b.ne	0x7a4b2c
00000000007a4b48	b	0x7a4b50
00000000007a4b4c	ldr	d2, [x12]
00000000007a4b50	fmul	d2, d1, d2
00000000007a4b54	str	d2, [x12, x8, lsl #3]
00000000007a4b58	add	x11, x11, #0x1
00000000007a4b5c	cmp	x11, x23
00000000007a4b60	b.ne	0x7a4b1c
00000000007a4b64	add	x9, x9, #0x1
00000000007a4b68	mov	x8, x10
00000000007a4b6c	cmp	x10, x23
00000000007a4b70	b.ne	0x7a4a80
00000000007a4b74	bl	0x889274 ; symbol stub for: __ZdaPv
00000000007a4b78	mov	x8, #0x0
00000000007a4b7c	cbz	x8, 0x7a4ba8
00000000007a4b80	mov	x9, #0x0
00000000007a4b84	ldr	x10, [x20, x8, lsl #3]
00000000007a4b88	ldr	d0, [x19, x8, lsl #3]
00000000007a4b8c	ldr	d1, [x10, x9, lsl #3]
00000000007a4b90	ldr	d2, [x19, x9, lsl #3]
00000000007a4b94	fmsub	d0, d1, d2, d0
00000000007a4b98	str	d0, [x19, x8, lsl #3]
00000000007a4b9c	add	x9, x9, #0x1
00000000007a4ba0	cmp	x8, x9
00000000007a4ba4	b.ne	0x7a4b8c
00000000007a4ba8	add	x8, x8, #0x1
00000000007a4bac	cmp	x8, x23
00000000007a4bb0	b.ne	0x7a4b7c
00000000007a4bb4	mov	x8, #0x0
00000000007a4bb8	lsl	x9, x23, #3
00000000007a4bbc	ldr	x10, [x20, x8]
00000000007a4bc0	ldr	d0, [x10, x8]
00000000007a4bc4	fabs	d1, d0
00000000007a4bc8	fcmp	d1, d8
00000000007a4bcc	b.ls	0x7a4c70
00000000007a4bd0	ldr	d1, [x19, x8]
00000000007a4bd4	fdiv	d0, d1, d0
00000000007a4bd8	str	d0, [x19, x8]
00000000007a4bdc	add	x8, x8, #0x8
00000000007a4be0	cmp	x9, x8
00000000007a4be4	b.ne	0x7a4bbc
00000000007a4be8	subs	w8, w21, #0x2
00000000007a4bec	b.lt	0x7a4c40
00000000007a4bf0	add	x9, x20, x22, lsl #3
00000000007a4bf4	mov	x10, #-0x1
00000000007a4bf8	add	x11, x19, x22, lsl #3
00000000007a4bfc	add	x12, x8, #0x1
00000000007a4c00	cmp	x12, x22
00000000007a4c04	b.ge	0x7a4c2c
00000000007a4c08	ldr	d0, [x19, x8, lsl #3]
00000000007a4c0c	mov	x12, x10
00000000007a4c10	ldr	x13, [x9, x12, lsl #3]
00000000007a4c14	ldr	d1, [x13, x8, lsl #3]
00000000007a4c18	ldr	d2, [x11, x12, lsl #3]
00000000007a4c1c	fmsub	d0, d1, d2, d0
00000000007a4c20	str	d0, [x19, x8, lsl #3]
00000000007a4c24	add	x12, x12, #0x1
00000000007a4c28	cbnz	w12, 0x7a4c10
00000000007a4c2c	sub	x12, x8, #0x1
00000000007a4c30	sub	x10, x10, #0x1
00000000007a4c34	cmp	x8, #0x0
00000000007a4c38	mov	x8, x12
00000000007a4c3c	b.gt	0x7a4bfc
00000000007a4c40	mov	w19, #0x1
00000000007a4c44	b	0x7a4c54
00000000007a4c48	cmp	w21, #0x1
00000000007a4c4c	cset	w19, lt
00000000007a4c50	bl	0x889274 ; symbol stub for: __ZdaPv
00000000007a4c54	mov	x0, x19
00000000007a4c58	ldp	x29, x30, [sp, #0x40]
00000000007a4c5c	ldp	x20, x19, [sp, #0x30]
00000000007a4c60	ldp	x22, x21, [sp, #0x20]
00000000007a4c64	ldp	x24, x23, [sp, #0x10]
00000000007a4c68	ldp	d9, d8, [sp], #0x50
00000000007a4c6c	ret
00000000007a4c70	mov	w19, #0x0
00000000007a4c74	b	0x7a4c54
```

### `Mgc::LinearSystem::Inverse(int, double**)`

- **符号原名**：`__ZN3Mgc12LinearSystem7InverseEiPPd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：141 行

```asm
00000000007a42bc	stp	x26, x25, [sp, #-0x50]!
00000000007a42c0	stp	x24, x23, [sp, #0x10]
00000000007a42c4	stp	x22, x21, [sp, #0x20]
00000000007a42c8	stp	x20, x19, [sp, #0x30]
00000000007a42cc	stp	x29, x30, [sp, #0x40]
00000000007a42d0	add	x29, sp, #0x40
00000000007a42d4	mov	x19, x1
00000000007a42d8	mov	x24, x0
00000000007a42dc	sxtw	x23, w24
00000000007a42e0	sbfiz	x8, x24, #2, #32
00000000007a42e4	cmp	w0, #0x0
00000000007a42e8	csinv	x21, x8, xzr, ge
00000000007a42ec	mov	x0, x21
00000000007a42f0	bl	0x88928c ; symbol stub for: __Znam
00000000007a42f4	mov	x20, x0
00000000007a42f8	mov	x0, x21
00000000007a42fc	bl	0x88928c ; symbol stub for: __Znam
00000000007a4300	mov	x21, x0
00000000007a4304	mov	x0, x23
00000000007a4308	bl	0x88928c ; symbol stub for: __Znam
00000000007a430c	mov	x22, x0
00000000007a4310	mov	x1, x23
00000000007a4314	bl	0x889454 ; symbol stub for: _bzero
00000000007a4318	cmp	w24, #0x1
00000000007a431c	b.lt	0x7a4444
00000000007a4320	mov	x8, #0x0
00000000007a4324	mov	w9, #0x1
00000000007a4328	fmov	d0, #1.00000000
00000000007a432c	mov	x10, #0x3ff0000000000000
00000000007a4330	mov	w25, #0x1
00000000007a4334	mov	w24, w24
00000000007a4338	mov	x13, #0x0
00000000007a433c	movi	d1, #0000000000000000
00000000007a4340	ldrb	w14, [x22, x13]
00000000007a4344	cbnz	w14, 0x7a437c
00000000007a4348	mov	x14, #0x0
00000000007a434c	ldrb	w15, [x22, x14]
00000000007a4350	cbnz	w15, 0x7a4370
00000000007a4354	ldr	x15, [x19, x13, lsl #3]
00000000007a4358	ldr	d2, [x15, x14, lsl #3]
00000000007a435c	fabs	d2, d2
00000000007a4360	fcmp	d2, d1
00000000007a4364	csel	w12, w13, w12, gt
00000000007a4368	csel	w11, w14, w11, gt
00000000007a436c	fcsel	d1, d2, d1, gt
00000000007a4370	add	x14, x14, #0x1
00000000007a4374	cmp	x24, x14
00000000007a4378	b.ne	0x7a434c
00000000007a437c	add	x13, x13, #0x1
00000000007a4380	cmp	x13, x24
00000000007a4384	b.ne	0x7a4340
00000000007a4388	fcmp	d1, #0.0
00000000007a438c	b.eq	0x7a444c
00000000007a4390	sxtw	x13, w11
00000000007a4394	strb	w9, [x22, w11, sxtw]
00000000007a4398	cmp	w12, w11
00000000007a439c	b.ne	0x7a43a8
00000000007a43a0	ldr	x14, [x19, x13, lsl #3]
00000000007a43a4	b	0x7a43b8
00000000007a43a8	ldr	x14, [x19, w12, sxtw #3]
00000000007a43ac	ldr	x15, [x19, x13, lsl #3]
00000000007a43b0	str	x15, [x19, w12, sxtw #3]
00000000007a43b4	str	x14, [x19, x13, lsl #3]
00000000007a43b8	str	w12, [x21, x8, lsl #2]
00000000007a43bc	str	w11, [x20, x8, lsl #2]
00000000007a43c0	ldr	d1, [x14, x13, lsl #3]
00000000007a43c4	str	x10, [x14, x13, lsl #3]
00000000007a43c8	mov	x15, x24
00000000007a43cc	mov	x16, x14
00000000007a43d0	fdiv	d1, d0, d1
00000000007a43d4	ldr	d2, [x16]
00000000007a43d8	fmul	d2, d1, d2
00000000007a43dc	str	d2, [x16], #0x8
00000000007a43e0	subs	x15, x15, #0x1
00000000007a43e4	b.ne	0x7a43d4
00000000007a43e8	mov	w16, w11
00000000007a43ec	cmp	x15, x16
00000000007a43f0	b.eq	0x7a4420
00000000007a43f4	ldr	x17, [x19, x15, lsl #3]
00000000007a43f8	ldr	d1, [x17, x13, lsl #3]
00000000007a43fc	str	xzr, [x17, x13, lsl #3]
00000000007a4400	mov	x0, x24
00000000007a4404	mov	x1, x14
00000000007a4408	ldr	d2, [x1], #0x8
00000000007a440c	ldr	d3, [x17]
00000000007a4410	fmsub	d2, d2, d1, d3
00000000007a4414	str	d2, [x17], #0x8
00000000007a4418	subs	x0, x0, #0x1
00000000007a441c	b.ne	0x7a4408
00000000007a4420	add	x15, x15, #0x1
00000000007a4424	cmp	x15, x24
00000000007a4428	b.ne	0x7a43ec
00000000007a442c	add	x8, x8, #0x1
00000000007a4430	cmp	x8, x23
00000000007a4434	cset	w25, lt
00000000007a4438	cmp	x8, x24
00000000007a443c	b.ne	0x7a4338
00000000007a4440	b	0x7a4474
00000000007a4444	mov	w25, #0x0
00000000007a4448	b	0x7a44bc
00000000007a444c	mov	x0, x20
00000000007a4450	bl	0x889274 ; symbol stub for: __ZdaPv
00000000007a4454	mov	x0, x21
00000000007a4458	bl	0x889274 ; symbol stub for: __ZdaPv
00000000007a445c	mov	x0, x22
00000000007a4460	bl	0x889274 ; symbol stub for: __ZdaPv
00000000007a4464	tbz	w25, #0x0, 0x7a4470
00000000007a4468	mov	w25, #0x1
00000000007a446c	b	0x7a44d4
00000000007a4470	mov	w25, #0x0
00000000007a4474	mov	x8, x24
00000000007a4478	sub	x9, x8, #0x1
00000000007a447c	ldrsw	x10, [x21, w9, uxtw #2]
00000000007a4480	ldrsw	x11, [x20, w9, uxtw #2]
00000000007a4484	cmp	w10, w11
00000000007a4488	b.eq	0x7a44b0
00000000007a448c	mov	x12, x24
00000000007a4490	mov	x13, x19
00000000007a4494	ldr	x14, [x13], #0x8
00000000007a4498	ldr	d0, [x14, x10, lsl #3]
00000000007a449c	ldr	d1, [x14, x11, lsl #3]
00000000007a44a0	str	d1, [x14, x10, lsl #3]
00000000007a44a4	str	d0, [x14, x11, lsl #3]
00000000007a44a8	subs	x12, x12, #0x1
00000000007a44ac	b.ne	0x7a4494
00000000007a44b0	cmp	x8, #0x1
00000000007a44b4	mov	x8, x9
00000000007a44b8	b.gt	0x7a4478
00000000007a44bc	mov	x0, x20
00000000007a44c0	bl	0x889274 ; symbol stub for: __ZdaPv
00000000007a44c4	mov	x0, x21
00000000007a44c8	bl	0x889274 ; symbol stub for: __ZdaPv
00000000007a44cc	mov	x0, x22
00000000007a44d0	bl	0x889274 ; symbol stub for: __ZdaPv
00000000007a44d4	eor	w0, w25, #0x1
00000000007a44d8	ldp	x29, x30, [sp, #0x40]
00000000007a44dc	ldp	x20, x19, [sp, #0x30]
00000000007a44e0	ldp	x22, x21, [sp, #0x20]
00000000007a44e4	ldp	x24, x23, [sp, #0x10]
00000000007a44e8	ldp	x26, x25, [sp], #0x50
00000000007a44ec	ret
```

### `Mgc::Eigen::QLAlgorithm(int, double*, double*, double**)`

- **符号原名**：`__ZN3Mgc5Eigen11QLAlgorithmEiPdS1_PS1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：124 行

```asm
00000000007a36b0	cmp	w0, #0x1
00000000007a36b4	b.lt	0x7a3890
00000000007a36b8	mov	x9, #0x0
00000000007a36bc	sub	w8, w0, #0x2
00000000007a36c0	sxtw	x8, w8
00000000007a36c4	mov	w10, w0
00000000007a36c8	mov	w11, #0x1
00000000007a36cc	fmov	d0, #1.00000000
00000000007a36d0	mov	x12, x2
00000000007a36d4	mov	x13, x1
00000000007a36d8	mov	w14, #0x0
00000000007a36dc	mov	x15, x9
00000000007a36e0	add	x9, x9, #0x1
00000000007a36e4	mov	x0, #0x0
00000000007a36e8	mov	x16, x0
00000000007a36ec	add	x17, x15, x0
00000000007a36f0	cmp	x17, x8
00000000007a36f4	b.gt	0x7a3724
00000000007a36f8	add	x0, x13, x16, lsl #3
00000000007a36fc	ldp	d1, d2, [x0]
00000000007a3700	fabs	d1, d1
00000000007a3704	fabs	d2, d2
00000000007a3708	fadd	d1, d1, d2
00000000007a370c	ldr	d2, [x12, x16, lsl #3]
00000000007a3710	fabs	d2, d2
00000000007a3714	fadd	d2, d2, d1
00000000007a3718	add	x0, x16, #0x1
00000000007a371c	fcmp	d2, d1
00000000007a3720	b.ne	0x7a36e8
00000000007a3724	cbz	x16, 0x7a3870
00000000007a3728	ldr	d1, [x1, x9, lsl #3]
00000000007a372c	ldr	d3, [x1, x15, lsl #3]
00000000007a3730	fsub	d1, d1, d3
00000000007a3734	ldr	d2, [x2, x15, lsl #3]
00000000007a3738	fadd	d4, d2, d2
00000000007a373c	fdiv	d1, d1, d4
00000000007a3740	fmadd	d4, d1, d1, d0
00000000007a3744	fsqrt	d4, d4
00000000007a3748	ldr	d5, [x13, x16, lsl #3]
00000000007a374c	fsub	d5, d5, d3
00000000007a3750	fneg	d6, d4
00000000007a3754	fcmp	d1, #0.0
00000000007a3758	fcsel	d4, d6, d4, mi
00000000007a375c	fadd	d1, d1, d4
00000000007a3760	fdiv	d1, d2, d1
00000000007a3764	fadd	d2, d1, d5
00000000007a3768	movi	d1, #0000000000000000
00000000007a376c	cmp	x17, x15
00000000007a3770	b.ls	0x7a3850
00000000007a3774	fmov	d3, #1.00000000
00000000007a3778	movi	d1, #0000000000000000
00000000007a377c	fmov	d4, #1.00000000
00000000007a3780	mov	x0, x17
00000000007a3784	sub	x17, x17, #0x1
00000000007a3788	ldr	d5, [x2, x17, lsl #3]
00000000007a378c	fmul	d4, d4, d5
00000000007a3790	fmul	d5, d3, d5
00000000007a3794	fabs	d3, d4
00000000007a3798	fabs	d6, d2
00000000007a379c	fcmp	d3, d6
00000000007a37a0	fdiv	d3, d4, d2
00000000007a37a4	fmadd	d6, d3, d3, d0
00000000007a37a8	fsqrt	d6, d6
00000000007a37ac	fmul	d7, d2, d6
00000000007a37b0	fdiv	d6, d0, d6
00000000007a37b4	fmul	d3, d3, d6
00000000007a37b8	fdiv	d2, d2, d4
00000000007a37bc	fmadd	d16, d2, d2, d0
00000000007a37c0	fsqrt	d16, d16
00000000007a37c4	fmul	d4, d4, d16
00000000007a37c8	fdiv	d16, d0, d16
00000000007a37cc	fmul	d2, d2, d16
00000000007a37d0	fcsel	d7, d7, d4, lt
00000000007a37d4	fcsel	d4, d3, d16, lt
00000000007a37d8	str	d7, [x2, x0, lsl #3]
00000000007a37dc	fcsel	d3, d6, d2, lt
00000000007a37e0	ldr	d2, [x1, x0, lsl #3]
00000000007a37e4	fsub	d2, d2, d1
00000000007a37e8	ldr	d1, [x1, x17, lsl #3]
00000000007a37ec	fsub	d1, d1, d2
00000000007a37f0	fadd	d6, d5, d5
00000000007a37f4	fmul	d6, d6, d3
00000000007a37f8	fmadd	d6, d1, d4, d6
00000000007a37fc	fmul	d1, d4, d6
00000000007a3800	fadd	d2, d2, d1
00000000007a3804	str	d2, [x1, x0, lsl #3]
00000000007a3808	fnmsub	d2, d3, d6, d5
00000000007a380c	fneg	d5, d4
00000000007a3810	mov	x4, x10
00000000007a3814	mov	x5, x3
00000000007a3818	ldr	x6, [x5], #0x8
00000000007a381c	ldr	d6, [x6, x0, lsl #3]
00000000007a3820	ldr	d7, [x6, x17, lsl #3]
00000000007a3824	fmul	d16, d3, d6
00000000007a3828	fmadd	d16, d4, d7, d16
00000000007a382c	str	d16, [x6, x0, lsl #3]
00000000007a3830	fmul	d6, d6, d5
00000000007a3834	fmadd	d6, d3, d7, d6
00000000007a3838	str	d6, [x6, x17, lsl #3]
00000000007a383c	subs	x4, x4, #0x1
00000000007a3840	b.ne	0x7a3818
00000000007a3844	cmp	x17, x15
00000000007a3848	b.gt	0x7a3780
00000000007a384c	ldr	d3, [x1, x15, lsl #3]
00000000007a3850	fsub	d1, d3, d1
00000000007a3854	str	d1, [x1, x15, lsl #3]
00000000007a3858	str	d2, [x2, x15, lsl #3]
00000000007a385c	str	xzr, [x12, x16, lsl #3]
00000000007a3860	add	w14, w14, #0x1
00000000007a3864	cmp	w14, #0x20
00000000007a3868	b.ne	0x7a36e4
00000000007a386c	b	0x7a3894
00000000007a3870	cmp	w14, #0x20
00000000007a3874	b.eq	0x7a3894
00000000007a3878	add	x13, x13, #0x8
00000000007a387c	add	x12, x12, #0x8
00000000007a3880	cmp	x9, x10
00000000007a3884	cset	w11, lo
00000000007a3888	b.ne	0x7a36d8
00000000007a388c	b	0x7a3894
00000000007a3890	mov	w11, #0x0
00000000007a3894	mov	w8, #0x1
00000000007a3898	bic	w0, w8, w11
00000000007a389c	ret
```

### `Mgc::OrthogonalLineFit(int, Mgc::Vector3 const*, bool const*, Mgc::Vector3&, Mgc::Vector3&)`

- **符号原名**：`__ZN3Mgc17OrthogonalLineFitEiPKNS_7Vector3EPKbRS0_S5_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：122 行

```asm
00000000007a29d8	sub	sp, sp, #0xb0
00000000007a29dc	stp	d13, d12, [sp, #0x20]
00000000007a29e0	stp	d11, d10, [sp, #0x30]
00000000007a29e4	stp	d9, d8, [sp, #0x40]
00000000007a29e8	stp	x28, x27, [sp, #0x50]
00000000007a29ec	stp	x26, x25, [sp, #0x60]
00000000007a29f0	stp	x24, x23, [sp, #0x70]
00000000007a29f4	stp	x22, x21, [sp, #0x80]
00000000007a29f8	stp	x20, x19, [sp, #0x90]
00000000007a29fc	stp	x29, x30, [sp, #0xa0]
00000000007a2a00	add	x29, sp, #0xa0
00000000007a2a04	mov	x19, x4
00000000007a2a08	mov	x20, x3
00000000007a2a0c	mov	x21, x2
00000000007a2a10	mov	x22, x1
00000000007a2a14	mov	x23, x0
00000000007a2a18	adrp	x1, 459 ; 0x96d000
00000000007a2a1c	add	x1, x1, #0x908
00000000007a2a20	mov	x0, x3
00000000007a2a24	bl	__ZN3Mgc7Vector3aSERKS0_
00000000007a2a28	cmp	w23, #0x1
00000000007a2a2c	b.lt	0x7a2b7c
00000000007a2a30	mov	w26, #0x0
00000000007a2a34	mov	w25, w23
00000000007a2a38	mov	x27, x25
00000000007a2a3c	mov	x28, x21
00000000007a2a40	mov	x24, x22
00000000007a2a44	ldrb	w8, [x28]
00000000007a2a48	cbz	w8, 0x7a2a5c
00000000007a2a4c	mov	x0, x20
00000000007a2a50	mov	x1, x24
00000000007a2a54	bl	__ZN3Mgc7Vector3pLERKS0_
00000000007a2a58	add	w26, w26, #0x1
00000000007a2a5c	add	x24, x24, #0x18
00000000007a2a60	add	x28, x28, #0x1
00000000007a2a64	subs	x27, x27, #0x1
00000000007a2a68	b.ne	0x7a2a44
00000000007a2a6c	cbz	w26, 0x7a2b7c
00000000007a2a70	scvtf	s0, w23
00000000007a2a74	fmov	s1, #1.00000000
00000000007a2a78	fdiv	s0, s1, s0
00000000007a2a7c	fcvt	d0, s0
00000000007a2a80	mov	x0, x20
00000000007a2a84	bl	__ZN3Mgc7Vector3mLEd
00000000007a2a88	movi	d9, #0000000000000000
00000000007a2a8c	movi	d11, #0000000000000000
00000000007a2a90	movi	d8, #0000000000000000
00000000007a2a94	movi	d12, #0000000000000000
00000000007a2a98	movi	d13, #0000000000000000
00000000007a2a9c	movi	d10, #0000000000000000
00000000007a2aa0	ldrb	w8, [x21]
00000000007a2aa4	cbz	w8, 0x7a2ad8
00000000007a2aa8	mov	x8, sp
00000000007a2aac	mov	x0, x22
00000000007a2ab0	mov	x1, x20
00000000007a2ab4	bl	__ZNK3Mgc7Vector3miERKS0_
00000000007a2ab8	ldp	d0, d1, [sp]
00000000007a2abc	fmadd	d10, d0, d0, d10
00000000007a2ac0	fmadd	d13, d0, d1, d13
00000000007a2ac4	ldr	d2, [sp, #0x10]
00000000007a2ac8	fmadd	d12, d0, d2, d12
00000000007a2acc	fmadd	d8, d1, d1, d8
00000000007a2ad0	fmadd	d11, d1, d2, d11
00000000007a2ad4	fmadd	d9, d2, d2, d9
00000000007a2ad8	add	x22, x22, #0x18
00000000007a2adc	add	x21, x21, #0x1
00000000007a2ae0	subs	x25, x25, #0x1
00000000007a2ae4	b.ne	0x7a2aa0
00000000007a2ae8	mov	x0, sp
00000000007a2aec	mov	w1, #0x3
00000000007a2af0	bl	__ZN3Mgc5EigenC1Ei
00000000007a2af4	fadd	d0, d8, d9
00000000007a2af8	ldr	x8, [sp, #0x8]
00000000007a2afc	ldr	x9, [x8]
00000000007a2b00	fneg	d1, d13
00000000007a2b04	stp	d0, d1, [x9]
00000000007a2b08	fneg	d0, d12
00000000007a2b0c	str	d0, [x9, #0x10]
00000000007a2b10	ldr	x10, [x8, #0x8]
00000000007a2b14	fadd	d0, d10, d9
00000000007a2b18	stp	d1, d0, [x10]
00000000007a2b1c	fneg	d0, d11
00000000007a2b20	str	d0, [x10, #0x10]
00000000007a2b24	ldr	d0, [x9, #0x10]
00000000007a2b28	ldr	x8, [x8, #0x10]
00000000007a2b2c	str	d0, [x8]
00000000007a2b30	ldr	d0, [x10, #0x10]
00000000007a2b34	fadd	d1, d10, d8
00000000007a2b38	stp	d0, d1, [x8, #0x8]
00000000007a2b3c	mov	x0, sp
00000000007a2b40	bl	__ZN3Mgc5Eigen19DecrSortEigenStuff3Ev
00000000007a2b44	ldr	x8, [sp, #0x8]
00000000007a2b48	ldr	x9, [x8]
00000000007a2b4c	ldr	d0, [x9, #0x10]
00000000007a2b50	str	d0, [x19]
00000000007a2b54	ldr	x9, [x8, #0x8]
00000000007a2b58	ldr	d0, [x9, #0x10]
00000000007a2b5c	str	d0, [x19, #0x8]
00000000007a2b60	ldr	x8, [x8, #0x10]
00000000007a2b64	ldr	d0, [x8, #0x10]
00000000007a2b68	str	d0, [x19, #0x10]
00000000007a2b6c	mov	x0, sp
00000000007a2b70	bl	__ZN3Mgc5EigenD1Ev
00000000007a2b74	mov	w0, #0x1
00000000007a2b78	b	0x7a2b80
00000000007a2b7c	mov	w0, #0x0
00000000007a2b80	ldp	x29, x30, [sp, #0xa0]
00000000007a2b84	ldp	x20, x19, [sp, #0x90]
00000000007a2b88	ldp	x22, x21, [sp, #0x80]
00000000007a2b8c	ldp	x24, x23, [sp, #0x70]
00000000007a2b90	ldp	x26, x25, [sp, #0x60]
00000000007a2b94	ldp	x28, x27, [sp, #0x50]
00000000007a2b98	ldp	d9, d8, [sp, #0x40]
00000000007a2b9c	ldp	d11, d10, [sp, #0x30]
00000000007a2ba0	ldp	d13, d12, [sp, #0x20]
00000000007a2ba4	add	sp, sp, #0xb0
00000000007a2ba8	ret
00000000007a2bac	mov	x19, x0
00000000007a2bb0	mov	x0, sp
00000000007a2bb4	bl	__ZN3Mgc5EigenD1Ev
00000000007a2bb8	mov	x0, x19
00000000007a2bbc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Mgc::OrthogonalLineFit(int, Mgc::Vector3 const*, Mgc::Vector3&, Mgc::Vector3&)`

- **符号原名**：`__ZN3Mgc17OrthogonalLineFitEiPKNS_7Vector3ERS0_S3_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：113 行

```asm
00000000007a2814	sub	sp, sp, #0xa0
00000000007a2818	stp	d13, d12, [sp, #0x20]
00000000007a281c	stp	d11, d10, [sp, #0x30]
00000000007a2820	stp	d9, d8, [sp, #0x40]
00000000007a2824	stp	x26, x25, [sp, #0x50]
00000000007a2828	stp	x24, x23, [sp, #0x60]
00000000007a282c	stp	x22, x21, [sp, #0x70]
00000000007a2830	stp	x20, x19, [sp, #0x80]
00000000007a2834	stp	x29, x30, [sp, #0x90]
00000000007a2838	add	x29, sp, #0x90
00000000007a283c	mov	x19, x3
00000000007a2840	mov	x20, x2
00000000007a2844	mov	x21, x1
00000000007a2848	mov	x22, x0
00000000007a284c	mov	x0, x2
00000000007a2850	bl	__ZN3Mgc7Vector3aSERKS0_
00000000007a2854	mov	w24, w22
00000000007a2858	cmp	w22, #0x1
00000000007a285c	b.le	0x7a2880
00000000007a2860	add	x23, x21, #0x18
00000000007a2864	sub	x25, x24, #0x1
00000000007a2868	mov	x0, x20
00000000007a286c	mov	x1, x23
00000000007a2870	bl	__ZN3Mgc7Vector3pLERKS0_
00000000007a2874	add	x23, x23, #0x18
00000000007a2878	subs	x25, x25, #0x1
00000000007a287c	b.ne	0x7a2868
00000000007a2880	scvtf	s0, w22
00000000007a2884	fmov	s1, #1.00000000
00000000007a2888	fdiv	s0, s1, s0
00000000007a288c	fcvt	d0, s0
00000000007a2890	mov	x0, x20
00000000007a2894	bl	__ZN3Mgc7Vector3mLEd
00000000007a2898	cmp	w22, #0x1
00000000007a289c	b.lt	0x7a28f8
00000000007a28a0	movi	d8, #0000000000000000
00000000007a28a4	movi	d11, #0000000000000000
00000000007a28a8	movi	d10, #0000000000000000
00000000007a28ac	movi	d9, #0000000000000000
00000000007a28b0	movi	d12, #0000000000000000
00000000007a28b4	movi	d13, #0000000000000000
00000000007a28b8	mov	x8, sp
00000000007a28bc	mov	x0, x21
00000000007a28c0	mov	x1, x20
00000000007a28c4	bl	__ZNK3Mgc7Vector3miERKS0_
00000000007a28c8	ldp	d0, d1, [sp]
00000000007a28cc	fmadd	d8, d0, d0, d8
00000000007a28d0	fmadd	d13, d0, d1, d13
00000000007a28d4	ldr	d2, [sp, #0x10]
00000000007a28d8	fmadd	d12, d0, d2, d12
00000000007a28dc	fmadd	d9, d1, d1, d9
00000000007a28e0	fmadd	d10, d1, d2, d10
00000000007a28e4	fmadd	d11, d2, d2, d11
00000000007a28e8	add	x21, x21, #0x18
00000000007a28ec	subs	x24, x24, #0x1
00000000007a28f0	b.ne	0x7a28b8
00000000007a28f4	b	0x7a2910
00000000007a28f8	movi	d13, #0000000000000000
00000000007a28fc	movi	d12, #0000000000000000
00000000007a2900	movi	d9, #0000000000000000
00000000007a2904	movi	d10, #0000000000000000
00000000007a2908	movi	d11, #0000000000000000
00000000007a290c	movi	d8, #0000000000000000
00000000007a2910	mov	x0, sp
00000000007a2914	mov	w1, #0x3
00000000007a2918	bl	__ZN3Mgc5EigenC1Ei
00000000007a291c	fadd	d0, d9, d11
00000000007a2920	ldr	x8, [sp, #0x8]
00000000007a2924	ldr	x9, [x8]
00000000007a2928	fneg	d1, d13
00000000007a292c	stp	d0, d1, [x9]
00000000007a2930	fneg	d0, d12
00000000007a2934	str	d0, [x9, #0x10]
00000000007a2938	ldr	x10, [x8, #0x8]
00000000007a293c	fadd	d0, d11, d8
00000000007a2940	stp	d1, d0, [x10]
00000000007a2944	fneg	d0, d10
00000000007a2948	str	d0, [x10, #0x10]
00000000007a294c	ldr	d0, [x9, #0x10]
00000000007a2950	ldr	x8, [x8, #0x10]
00000000007a2954	str	d0, [x8]
00000000007a2958	ldr	d0, [x10, #0x10]
00000000007a295c	fadd	d1, d9, d8
00000000007a2960	stp	d0, d1, [x8, #0x8]
00000000007a2964	mov	x0, sp
00000000007a2968	bl	__ZN3Mgc5Eigen19DecrSortEigenStuff3Ev
00000000007a296c	ldr	x8, [sp, #0x8]
00000000007a2970	ldr	x9, [x8]
00000000007a2974	ldr	d0, [x9, #0x10]
00000000007a2978	str	d0, [x19]
00000000007a297c	ldr	x9, [x8, #0x8]
00000000007a2980	ldr	d0, [x9, #0x10]
00000000007a2984	str	d0, [x19, #0x8]
00000000007a2988	ldr	x8, [x8, #0x10]
00000000007a298c	ldr	d0, [x8, #0x10]
00000000007a2990	str	d0, [x19, #0x10]
00000000007a2994	mov	x0, sp
00000000007a2998	bl	__ZN3Mgc5EigenD1Ev
00000000007a299c	ldp	x29, x30, [sp, #0x90]
00000000007a29a0	ldp	x20, x19, [sp, #0x80]
00000000007a29a4	ldp	x22, x21, [sp, #0x70]
00000000007a29a8	ldp	x24, x23, [sp, #0x60]
00000000007a29ac	ldp	x26, x25, [sp, #0x50]
00000000007a29b0	ldp	d9, d8, [sp, #0x40]
00000000007a29b4	ldp	d11, d10, [sp, #0x30]
00000000007a29b8	ldp	d13, d12, [sp, #0x20]
00000000007a29bc	add	sp, sp, #0xa0
00000000007a29c0	ret
00000000007a29c4	mov	x19, x0
00000000007a29c8	mov	x0, sp
00000000007a29cc	bl	__ZN3Mgc5EigenD1Ev
00000000007a29d0	mov	x0, x19
00000000007a29d4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Mgc::OrthogonalPlaneFit(int, Mgc::Vector3*, Mgc::Vector3&, Mgc::Vector3&)`

- **符号原名**：`__ZN3Mgc18OrthogonalPlaneFitEiPNS_7Vector3ERS0_S2_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：109 行

```asm
00000000007a2ce8	sub	sp, sp, #0xa0
00000000007a2cec	stp	d13, d12, [sp, #0x20]
00000000007a2cf0	stp	d11, d10, [sp, #0x30]
00000000007a2cf4	stp	d9, d8, [sp, #0x40]
00000000007a2cf8	stp	x26, x25, [sp, #0x50]
00000000007a2cfc	stp	x24, x23, [sp, #0x60]
00000000007a2d00	stp	x22, x21, [sp, #0x70]
00000000007a2d04	stp	x20, x19, [sp, #0x80]
00000000007a2d08	stp	x29, x30, [sp, #0x90]
00000000007a2d0c	add	x29, sp, #0x90
00000000007a2d10	mov	x19, x3
00000000007a2d14	mov	x20, x2
00000000007a2d18	mov	x21, x1
00000000007a2d1c	mov	x22, x0
00000000007a2d20	mov	x0, x2
00000000007a2d24	bl	__ZN3Mgc7Vector3aSERKS0_
00000000007a2d28	mov	w24, w22
00000000007a2d2c	cmp	w22, #0x1
00000000007a2d30	b.le	0x7a2d54
00000000007a2d34	add	x23, x21, #0x18
00000000007a2d38	sub	x25, x24, #0x1
00000000007a2d3c	mov	x0, x20
00000000007a2d40	mov	x1, x23
00000000007a2d44	bl	__ZN3Mgc7Vector3pLERKS0_
00000000007a2d48	add	x23, x23, #0x18
00000000007a2d4c	subs	x25, x25, #0x1
00000000007a2d50	b.ne	0x7a2d3c
00000000007a2d54	scvtf	s0, w22
00000000007a2d58	fmov	s1, #1.00000000
00000000007a2d5c	fdiv	s0, s1, s0
00000000007a2d60	fcvt	d0, s0
00000000007a2d64	mov	x0, x20
00000000007a2d68	bl	__ZN3Mgc7Vector3mLEd
00000000007a2d6c	cmp	w22, #0x1
00000000007a2d70	b.lt	0x7a2dcc
00000000007a2d74	movi	d12, #0000000000000000
00000000007a2d78	movi	d8, #0000000000000000
00000000007a2d7c	movi	d9, #0000000000000000
00000000007a2d80	movi	d11, #0000000000000000
00000000007a2d84	movi	d13, #0000000000000000
00000000007a2d88	movi	d10, #0000000000000000
00000000007a2d8c	mov	x8, sp
00000000007a2d90	mov	x0, x21
00000000007a2d94	mov	x1, x20
00000000007a2d98	bl	__ZNK3Mgc7Vector3miERKS0_
00000000007a2d9c	ldp	d0, d1, [sp]
00000000007a2da0	fmadd	d12, d0, d0, d12
00000000007a2da4	fmadd	d10, d0, d1, d10
00000000007a2da8	ldr	d2, [sp, #0x10]
00000000007a2dac	fmadd	d13, d0, d2, d13
00000000007a2db0	fmadd	d11, d1, d1, d11
00000000007a2db4	fmadd	d9, d1, d2, d9
00000000007a2db8	fmadd	d8, d2, d2, d8
00000000007a2dbc	add	x21, x21, #0x18
00000000007a2dc0	subs	x24, x24, #0x1
00000000007a2dc4	b.ne	0x7a2d8c
00000000007a2dc8	b	0x7a2de4
00000000007a2dcc	movi	d10, #0000000000000000
00000000007a2dd0	movi	d13, #0000000000000000
00000000007a2dd4	movi	d11, #0000000000000000
00000000007a2dd8	movi	d9, #0000000000000000
00000000007a2ddc	movi	d8, #0000000000000000
00000000007a2de0	movi	d12, #0000000000000000
00000000007a2de4	mov	x0, sp
00000000007a2de8	mov	w1, #0x3
00000000007a2dec	bl	__ZN3Mgc5EigenC1Ei
00000000007a2df0	ldr	x8, [sp, #0x8]
00000000007a2df4	ldr	x9, [x8]
00000000007a2df8	stp	d12, d10, [x9]
00000000007a2dfc	str	d13, [x9, #0x10]
00000000007a2e00	ldr	x10, [x8, #0x8]
00000000007a2e04	stp	d10, d11, [x10]
00000000007a2e08	str	d9, [x10, #0x10]
00000000007a2e0c	ldr	d0, [x9, #0x10]
00000000007a2e10	ldr	x8, [x8, #0x10]
00000000007a2e14	str	d0, [x8]
00000000007a2e18	ldr	d0, [x10, #0x10]
00000000007a2e1c	stp	d0, d8, [x8, #0x8]
00000000007a2e20	mov	x0, sp
00000000007a2e24	bl	__ZN3Mgc5Eigen19DecrSortEigenStuff3Ev
00000000007a2e28	ldp	x8, x9, [sp, #0x8]
00000000007a2e2c	ldr	x10, [x8]
00000000007a2e30	ldr	d0, [x10, #0x10]
00000000007a2e34	str	d0, [x19]
00000000007a2e38	ldr	x10, [x8, #0x8]
00000000007a2e3c	ldr	d0, [x10, #0x10]
00000000007a2e40	str	d0, [x19, #0x8]
00000000007a2e44	ldr	x8, [x8, #0x10]
00000000007a2e48	ldr	d0, [x8, #0x10]
00000000007a2e4c	str	d0, [x19, #0x10]
00000000007a2e50	ldr	d8, [x9, #0x10]
00000000007a2e54	mov	x0, sp
00000000007a2e58	bl	__ZN3Mgc5EigenD1Ev
00000000007a2e5c	fmov	d0, d8
00000000007a2e60	ldp	x29, x30, [sp, #0x90]
00000000007a2e64	ldp	x20, x19, [sp, #0x80]
00000000007a2e68	ldp	x22, x21, [sp, #0x70]
00000000007a2e6c	ldp	x24, x23, [sp, #0x60]
00000000007a2e70	ldp	x26, x25, [sp, #0x50]
00000000007a2e74	ldp	d9, d8, [sp, #0x40]
00000000007a2e78	ldp	d11, d10, [sp, #0x30]
00000000007a2e7c	ldp	d13, d12, [sp, #0x20]
00000000007a2e80	add	sp, sp, #0xa0
00000000007a2e84	ret
00000000007a2e88	mov	x19, x0
00000000007a2e8c	mov	x0, sp
00000000007a2e90	bl	__ZN3Mgc5EigenD1Ev
00000000007a2e94	mov	x0, x19
00000000007a2e98	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Mgc::LinearSystem::Solve3(double const (*) [3], double const*, double*)`

- **符号原名**：`__ZN3Mgc12LinearSystem6Solve3EPA3_KdPS1_Pd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：99 行

```asm
00000000007a4130	sub	sp, sp, #0x60
00000000007a4134	stp	x29, x30, [sp, #0x50]
00000000007a4138	add	x29, sp, #0x50
00000000007a413c	adrp	x8, 512 ; 0x9a4000
00000000007a4140	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000007a4144	ldr	x8, [x8]
00000000007a4148	stur	x8, [x29, #-0x8]
00000000007a414c	ldp	d4, d0, [x0, #0x38]
00000000007a4150	ldp	d1, d2, [x0, #0x20]
00000000007a4154	fneg	d3, d2
00000000007a4158	ldr	d5, [x0, #0x30]
00000000007a415c	fmul	d3, d4, d3
00000000007a4160	fmadd	d3, d1, d0, d3
00000000007a4164	ldp	d7, d6, [x0]
00000000007a4168	fneg	d16, d6
00000000007a416c	fmul	d17, d0, d16
00000000007a4170	ldp	d18, d19, [x0, #0x10]
00000000007a4174	fmadd	d17, d18, d4, d17
00000000007a4178	stp	d3, d17, [sp]
00000000007a417c	fneg	d17, d18
00000000007a4180	fmul	d20, d1, d17
00000000007a4184	fmadd	d20, d6, d2, d20
00000000007a4188	fneg	d21, d19
00000000007a418c	fmul	d21, d0, d21
00000000007a4190	fmadd	d21, d2, d5, d21
00000000007a4194	stp	d20, d21, [sp, #0x10]
00000000007a4198	fmul	d17, d5, d17
00000000007a419c	fmadd	d0, d7, d0, d17
00000000007a41a0	fneg	d17, d7
00000000007a41a4	fmul	d2, d2, d17
00000000007a41a8	fmadd	d2, d18, d19, d2
00000000007a41ac	stp	d0, d2, [sp, #0x20]
00000000007a41b0	fneg	d0, d1
00000000007a41b4	fmul	d0, d5, d0
00000000007a41b8	fmadd	d0, d19, d4, d0
00000000007a41bc	fmul	d2, d4, d17
00000000007a41c0	fmadd	d2, d6, d5, d2
00000000007a41c4	stp	d0, d2, [sp, #0x30]
00000000007a41c8	fmul	d2, d19, d16
00000000007a41cc	fmadd	d1, d7, d1, d2
00000000007a41d0	str	d1, [sp, #0x40]
00000000007a41d4	fmul	d1, d6, d21
00000000007a41d8	fmadd	d1, d7, d3, d1
00000000007a41dc	fmadd	d2, d18, d0, d1
00000000007a41e0	fabs	d0, d2
00000000007a41e4	adrp	x8, 581 ; 0x9e9000
00000000007a41e8	ldr	d1, [x8, #0x4a8]
00000000007a41ec	fcmp	d0, d1
00000000007a41f0	b.mi	0x7a428c
00000000007a41f4	mov	x8, #0x0
00000000007a41f8	fmov	d3, #1.00000000
00000000007a41fc	mov	x9, sp
00000000007a4200	fdiv	d2, d3, d2
00000000007a4204	mov	x10, #0x0
00000000007a4208	ldr	d3, [x9, x10]
00000000007a420c	fmul	d3, d2, d3
00000000007a4210	str	d3, [x9, x10]
00000000007a4214	add	x10, x10, #0x8
00000000007a4218	cmp	x10, #0x18
00000000007a421c	b.ne	0x7a4208
00000000007a4220	add	x8, x8, #0x1
00000000007a4224	add	x9, x9, #0x18
00000000007a4228	cmp	x8, #0x3
00000000007a422c	b.ne	0x7a4204
00000000007a4230	ldp	d2, d3, [sp]
00000000007a4234	ldp	d4, d5, [x1]
00000000007a4238	fmul	d3, d3, d5
00000000007a423c	fmadd	d2, d2, d4, d3
00000000007a4240	ldr	d3, [x1, #0x10]
00000000007a4244	ldp	d4, d5, [sp, #0x10]
00000000007a4248	fmadd	d2, d4, d3, d2
00000000007a424c	str	d2, [x2]
00000000007a4250	ldp	d2, d3, [x1]
00000000007a4254	ldp	d4, d6, [sp, #0x20]
00000000007a4258	fmul	d3, d4, d3
00000000007a425c	fmadd	d2, d5, d2, d3
00000000007a4260	ldr	d3, [x1, #0x10]
00000000007a4264	fmadd	d2, d6, d3, d2
00000000007a4268	str	d2, [x2, #0x8]
00000000007a426c	ldp	d2, d3, [sp, #0x30]
00000000007a4270	ldp	d4, d5, [x1]
00000000007a4274	fmul	d3, d3, d5
00000000007a4278	fmadd	d2, d2, d4, d3
00000000007a427c	ldr	d3, [sp, #0x40]
00000000007a4280	ldr	d4, [x1, #0x10]
00000000007a4284	fmadd	d2, d3, d4, d2
00000000007a4288	str	d2, [x2, #0x10]
00000000007a428c	fcmp	d0, d1
00000000007a4290	cset	w0, pl
00000000007a4294	ldur	x8, [x29, #-0x8]
00000000007a4298	adrp	x9, 512 ; 0x9a4000
00000000007a429c	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000007a42a0	ldr	x9, [x9]
00000000007a42a4	cmp	x9, x8
00000000007a42a8	b.ne	0x7a42b8
00000000007a42ac	ldp	x29, x30, [sp, #0x50]
00000000007a42b0	add	sp, sp, #0x60
00000000007a42b4	ret
00000000007a42b8	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
```

### `Mgc::LinearSystem::SolveTri(int, double*, double*, double*, double*, double*)`

- **符号原名**：`__ZN3Mgc12LinearSystem8SolveTriEiPdS1_S1_S1_S1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：99 行

```asm
00000000007a4754	stp	d9, d8, [sp, #-0x60]!
00000000007a4758	stp	x26, x25, [sp, #0x10]
00000000007a475c	stp	x24, x23, [sp, #0x20]
00000000007a4760	stp	x22, x21, [sp, #0x30]
00000000007a4764	stp	x20, x19, [sp, #0x40]
00000000007a4768	stp	x29, x30, [sp, #0x50]
00000000007a476c	add	x29, sp, #0x50
00000000007a4770	ldr	d8, [x2]
00000000007a4774	fcmp	d8, #0.0
00000000007a4778	b.ne	0x7a4784
00000000007a477c	mov	w0, #0x0
00000000007a4780	b	0x7a47fc
00000000007a4784	mov	x19, x5
00000000007a4788	mov	x23, x4
00000000007a478c	mov	x22, x3
00000000007a4790	mov	x24, x2
00000000007a4794	mov	x21, x1
00000000007a4798	mov	x20, x0
00000000007a479c	subs	w25, w0, #0x1
00000000007a47a0	sbfiz	x8, x25, #3, #32
00000000007a47a4	csinv	x0, x8, xzr, ge
00000000007a47a8	bl	0x88928c ; symbol stub for: __Znam
00000000007a47ac	fmov	d0, #1.00000000
00000000007a47b0	fdiv	d0, d0, d8
00000000007a47b4	ldr	d1, [x23]
00000000007a47b8	fmul	d1, d0, d1
00000000007a47bc	str	d1, [x19]
00000000007a47c0	subs	w8, w20, #0x2
00000000007a47c4	b.lt	0x7a47f0
00000000007a47c8	ldr	d1, [x22]
00000000007a47cc	fmul	d0, d0, d1
00000000007a47d0	str	d0, [x0]
00000000007a47d4	ldr	d2, [x24, #0x8]
00000000007a47d8	ldr	d1, [x21]
00000000007a47dc	fmsub	d0, d1, d0, d2
00000000007a47e0	fcmp	d0, #0.0
00000000007a47e4	b.ne	0x7a4818
00000000007a47e8	mov	w20, #0x1
00000000007a47ec	b	0x7a47f4
00000000007a47f0	mov	w20, #0x0
00000000007a47f4	bl	0x889274 ; symbol stub for: __ZdaPv
00000000007a47f8	eor	w0, w20, #0x1
00000000007a47fc	ldp	x29, x30, [sp, #0x50]
00000000007a4800	ldp	x20, x19, [sp, #0x40]
00000000007a4804	ldp	x22, x21, [sp, #0x30]
00000000007a4808	ldp	x24, x23, [sp, #0x20]
00000000007a480c	ldp	x26, x25, [sp, #0x10]
00000000007a4810	ldp	d9, d8, [sp], #0x60
00000000007a4814	ret
00000000007a4818	mov	x9, #0x0
00000000007a481c	add	x10, x24, #0x10
00000000007a4820	fneg	d1, d1
00000000007a4824	add	x11, x23, #0x8
00000000007a4828	add	x12, x19, #0x8
00000000007a482c	add	x13, x22, #0x8
00000000007a4830	fmov	d2, #1.00000000
00000000007a4834	add	x15, x0, #0x8
00000000007a4838	add	x16, x21, #0x8
00000000007a483c	sub	x17, x25, #0x1
00000000007a4840	mov	w14, w20
00000000007a4844	ldr	d3, [x11, x9, lsl #3]
00000000007a4848	fdiv	d0, d2, d0
00000000007a484c	ldur	d4, [x12, #-0x8]
00000000007a4850	fmadd	d1, d1, d4, d3
00000000007a4854	fmul	d1, d0, d1
00000000007a4858	str	d1, [x12]
00000000007a485c	cmp	x17, x9
00000000007a4860	b.eq	0x7a48a0
00000000007a4864	ldr	d1, [x13, x9, lsl #3]
00000000007a4868	fmul	d0, d0, d1
00000000007a486c	str	d0, [x15, x9, lsl #3]
00000000007a4870	ldr	d3, [x10, x9, lsl #3]
00000000007a4874	ldr	d4, [x16, x9, lsl #3]
00000000007a4878	fneg	d1, d4
00000000007a487c	fmsub	d0, d4, d0, d3
00000000007a4880	add	x12, x12, #0x8
00000000007a4884	add	x9, x9, #0x1
00000000007a4888	fcmp	d0, #0.0
00000000007a488c	b.ne	0x7a4844
00000000007a4890	add	x8, x9, #0x1
00000000007a4894	cmp	x8, x14
00000000007a4898	cset	w20, lo
00000000007a489c	b	0x7a47f4
00000000007a48a0	add	x9, x9, #0x2
00000000007a48a4	cmp	x9, x14
00000000007a48a8	cset	w20, lo
00000000007a48ac	lsl	x9, x14, #3
00000000007a48b0	sub	x9, x9, #0x8
00000000007a48b4	ubfiz	x8, x8, #3, #32
00000000007a48b8	ldr	d0, [x0, x8]
00000000007a48bc	ldr	d1, [x19, x9]
00000000007a48c0	ldr	d2, [x19, x8]
00000000007a48c4	fmsub	d0, d0, d1, d2
00000000007a48c8	str	d0, [x19, x8]
00000000007a48cc	sub	x9, x9, #0x8
00000000007a48d0	sub	x8, x8, #0x8
00000000007a48d4	cmn	x8, #0x8
00000000007a48d8	b.ne	0x7a48b8
00000000007a48dc	b	0x7a47f4
```

### `Mgc::LinearSystem::SolveConstTri(int, double, double, double, double*, double*)`

- **符号原名**：`__ZN3Mgc12LinearSystem13SolveConstTriEidddPdS1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：82 行

```asm
00000000007a48e0	fcmp	d1, #0.0
00000000007a48e4	b.ne	0x7a48f0
00000000007a48e8	mov	w0, #0x0
00000000007a48ec	ret
00000000007a48f0	stp	d11, d10, [sp, #-0x50]!
00000000007a48f4	stp	d9, d8, [sp, #0x10]
00000000007a48f8	stp	x22, x21, [sp, #0x20]
00000000007a48fc	stp	x20, x19, [sp, #0x30]
00000000007a4900	stp	x29, x30, [sp, #0x40]
00000000007a4904	add	x29, sp, #0x40
00000000007a4908	mov	x19, x2
00000000007a490c	mov	x20, x1
00000000007a4910	fmov	d8, d2
00000000007a4914	fmov	d9, d1
00000000007a4918	fmov	d10, d0
00000000007a491c	mov	x21, x0
00000000007a4920	subs	w22, w0, #0x1
00000000007a4924	sbfiz	x8, x22, #3, #32
00000000007a4928	csinv	x0, x8, xzr, ge
00000000007a492c	bl	0x88928c ; symbol stub for: __Znam
00000000007a4930	fmov	d0, #1.00000000
00000000007a4934	fdiv	d0, d0, d9
00000000007a4938	ldr	d1, [x20]
00000000007a493c	fmul	d1, d0, d1
00000000007a4940	str	d1, [x19]
00000000007a4944	subs	w8, w21, #0x2
00000000007a4948	b.lt	0x7a4968
00000000007a494c	fmul	d0, d0, d8
00000000007a4950	str	d0, [x0]
00000000007a4954	fmsub	d1, d10, d0, d9
00000000007a4958	fcmp	d1, #0.0
00000000007a495c	b.ne	0x7a498c
00000000007a4960	mov	w20, #0x1
00000000007a4964	b	0x7a496c
00000000007a4968	mov	w20, #0x0
00000000007a496c	bl	0x889274 ; symbol stub for: __ZdaPv
00000000007a4970	eor	w0, w20, #0x1
00000000007a4974	ldp	x29, x30, [sp, #0x40]
00000000007a4978	ldp	x20, x19, [sp, #0x30]
00000000007a497c	ldp	x22, x21, [sp, #0x20]
00000000007a4980	ldp	d9, d8, [sp, #0x10]
00000000007a4984	ldp	d11, d10, [sp], #0x50
00000000007a4988	ret
00000000007a498c	fneg	d0, d10
00000000007a4990	mov	w9, w21
00000000007a4994	add	x11, x19, #0x8
00000000007a4998	mov	w10, #0x1
00000000007a499c	fmov	d2, #1.00000000
00000000007a49a0	ldr	d3, [x20, x10, lsl #3]
00000000007a49a4	fdiv	d1, d2, d1
00000000007a49a8	ldur	d4, [x11, #-0x8]
00000000007a49ac	fmadd	d3, d0, d4, d3
00000000007a49b0	fmul	d3, d1, d3
00000000007a49b4	str	d3, [x11]
00000000007a49b8	cmp	x22, x10
00000000007a49bc	b.eq	0x7a49e8
00000000007a49c0	fmul	d1, d1, d8
00000000007a49c4	str	d1, [x0, x10, lsl #3]
00000000007a49c8	fmadd	d1, d0, d1, d9
00000000007a49cc	add	x11, x11, #0x8
00000000007a49d0	add	x10, x10, #0x1
00000000007a49d4	fcmp	d1, #0.0
00000000007a49d8	b.ne	0x7a49a0
00000000007a49dc	cmp	x10, x9
00000000007a49e0	cset	w20, lo
00000000007a49e4	b	0x7a496c
00000000007a49e8	add	x10, x10, #0x1
00000000007a49ec	cmp	x10, x9
00000000007a49f0	cset	w20, lo
00000000007a49f4	lsl	x9, x9, #3
00000000007a49f8	sub	x9, x9, #0x8
00000000007a49fc	ubfiz	x8, x8, #3, #32
00000000007a4a00	ldr	d0, [x0, x8]
00000000007a4a04	ldr	d1, [x19, x9]
00000000007a4a08	ldr	d2, [x19, x8]
00000000007a4a0c	fmsub	d0, d0, d1, d2
00000000007a4a10	str	d0, [x19, x8]
00000000007a4a14	sub	x9, x9, #0x8
00000000007a4a18	sub	x8, x8, #0x8
00000000007a4a1c	cmn	x8, #0x8
00000000007a4a20	b.ne	0x7a4a00
00000000007a4a24	b	0x7a496c
```

### `Mgc::Vector3::Orthonormalize(Mgc::Vector3*)`

- **符号原名**：`__ZN3Mgc7Vector314OrthonormalizeEPS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：79 行

```asm
00000000007a5a50	ldp	d2, d1, [x0]
00000000007a5a54	fmul	d0, d1, d1
00000000007a5a58	fmadd	d0, d2, d2, d0
00000000007a5a5c	ldr	d3, [x0, #0x10]
00000000007a5a60	fmadd	d0, d3, d3, d0
00000000007a5a64	fsqrt	d4, d0
00000000007a5a68	adrp	x8, 456 ; 0x96d000
00000000007a5a6c	ldr	d0, [x8, #0x7a0]
00000000007a5a70	fcmp	d4, d0
00000000007a5a74	b.le	0x7a5a94
00000000007a5a78	fmov	d5, #1.00000000
00000000007a5a7c	fdiv	d4, d5, d4
00000000007a5a80	fmul	d2, d2, d4
00000000007a5a84	fmul	d1, d1, d4
00000000007a5a88	stp	d2, d1, [x0]
00000000007a5a8c	fmul	d3, d3, d4
00000000007a5a90	str	d3, [x0, #0x10]
00000000007a5a94	ldp	d4, d5, [x0, #0x18]
00000000007a5a98	fmul	d6, d1, d5
00000000007a5a9c	fmadd	d6, d2, d4, d6
00000000007a5aa0	ldr	d7, [x0, #0x28]
00000000007a5aa4	fmadd	d6, d3, d7, d6
00000000007a5aa8	fmul	d16, d2, d6
00000000007a5aac	fmul	d17, d1, d6
00000000007a5ab0	fmul	d6, d3, d6
00000000007a5ab4	fsub	d4, d4, d16
00000000007a5ab8	fsub	d5, d5, d17
00000000007a5abc	stp	d4, d5, [x0, #0x18]
00000000007a5ac0	fsub	d6, d7, d6
00000000007a5ac4	str	d6, [x0, #0x28]
00000000007a5ac8	fmul	d7, d5, d5
00000000007a5acc	fmadd	d7, d4, d4, d7
00000000007a5ad0	fmadd	d7, d6, d6, d7
00000000007a5ad4	fsqrt	d7, d7
00000000007a5ad8	fcmp	d7, d0
00000000007a5adc	b.le	0x7a5afc
00000000007a5ae0	fmov	d16, #1.00000000
00000000007a5ae4	fdiv	d7, d16, d7
00000000007a5ae8	fmul	d4, d4, d7
00000000007a5aec	fmul	d5, d5, d7
00000000007a5af0	stp	d4, d5, [x0, #0x18]
00000000007a5af4	fmul	d6, d6, d7
00000000007a5af8	str	d6, [x0, #0x28]
00000000007a5afc	ldp	d7, d16, [x0, #0x30]
00000000007a5b00	fmul	d17, d5, d16
00000000007a5b04	fmadd	d17, d4, d7, d17
00000000007a5b08	ldr	d18, [x0, #0x40]
00000000007a5b0c	fmadd	d17, d6, d18, d17
00000000007a5b10	fmul	d19, d1, d16
00000000007a5b14	fmadd	d19, d2, d7, d19
00000000007a5b18	fmadd	d19, d3, d18, d19
00000000007a5b1c	fmul	d2, d2, d19
00000000007a5b20	fmul	d1, d1, d19
00000000007a5b24	fmul	d3, d3, d19
00000000007a5b28	fmul	d4, d4, d17
00000000007a5b2c	fmul	d5, d5, d17
00000000007a5b30	fmul	d6, d6, d17
00000000007a5b34	fadd	d2, d2, d4
00000000007a5b38	fadd	d4, d1, d5
00000000007a5b3c	fadd	d3, d3, d6
00000000007a5b40	fsub	d1, d7, d2
00000000007a5b44	fsub	d2, d16, d4
00000000007a5b48	stp	d1, d2, [x0, #0x30]
00000000007a5b4c	fsub	d3, d18, d3
00000000007a5b50	str	d3, [x0, #0x40]
00000000007a5b54	fmul	d4, d2, d2
00000000007a5b58	fmadd	d4, d1, d1, d4
00000000007a5b5c	fmadd	d4, d3, d3, d4
00000000007a5b60	fsqrt	d4, d4
00000000007a5b64	fcmp	d4, d0
00000000007a5b68	b.le	0x7a5b88
00000000007a5b6c	fmov	d0, #1.00000000
00000000007a5b70	fdiv	d0, d0, d4
00000000007a5b74	fmul	d1, d1, d0
00000000007a5b78	fmul	d2, d2, d0
00000000007a5b7c	stp	d1, d2, [x0, #0x30]
00000000007a5b80	fmul	d0, d3, d0
00000000007a5b84	str	d0, [x0, #0x40]
00000000007a5b88	ret
```

### `Mgc::HeightPlaneFit(int, Mgc::Vector3*, double&, double&, double&)`

- **符号原名**：`__ZN3Mgc14HeightPlaneFitEiPNS_7Vector3ERdS2_S2_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：74 行

```asm
00000000007a2bc0	sub	sp, sp, #0xb0
00000000007a2bc4	stp	x22, x21, [sp, #0x80]
00000000007a2bc8	stp	x20, x19, [sp, #0x90]
00000000007a2bcc	stp	x29, x30, [sp, #0xa0]
00000000007a2bd0	add	x29, sp, #0xa0
00000000007a2bd4	adrp	x8, 514 ; 0x9a4000
00000000007a2bd8	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000007a2bdc	ldr	x8, [x8]
00000000007a2be0	stur	x8, [x29, #-0x28]
00000000007a2be4	cmp	w0, #0x3
00000000007a2be8	b.ge	0x7a2bf4
00000000007a2bec	mov	w0, #0x0
00000000007a2bf0	b	0x7a2cb8
00000000007a2bf4	mov	x19, x4
00000000007a2bf8	mov	x20, x3
00000000007a2bfc	mov	x21, x2
00000000007a2c00	movi	d0, #0000000000000000
00000000007a2c04	movi	d3, #0000000000000000
00000000007a2c08	mov	w8, w0
00000000007a2c0c	add	x9, x1, #0x10
00000000007a2c10	movi	d1, #0000000000000000
00000000007a2c14	movi	d5, #0000000000000000
00000000007a2c18	movi	d7, #0000000000000000
00000000007a2c1c	movi	d2, #0000000000000000
00000000007a2c20	movi	d4, #0000000000000000
00000000007a2c24	movi	d6, #0000000000000000
00000000007a2c28	ldp	d16, d17, [x9, #-0x10]
00000000007a2c2c	fadd	d6, d6, d16
00000000007a2c30	fadd	d4, d4, d17
00000000007a2c34	ldr	d18, [x9], #0x18
00000000007a2c38	fadd	d2, d2, d18
00000000007a2c3c	fmadd	d7, d16, d16, d7
00000000007a2c40	fmadd	d5, d16, d17, d5
00000000007a2c44	fmadd	d1, d16, d18, d1
00000000007a2c48	fmadd	d3, d17, d17, d3
00000000007a2c4c	fmadd	d0, d17, d18, d0
00000000007a2c50	subs	x8, x8, #0x1
00000000007a2c54	b.ne	0x7a2c28
00000000007a2c58	stp	d7, d5, [sp, #0x30]
00000000007a2c5c	stp	d6, d5, [sp, #0x40]
00000000007a2c60	stp	d3, d4, [sp, #0x50]
00000000007a2c64	stp	d6, d4, [sp, #0x60]
00000000007a2c68	scvtf	d3, w0
00000000007a2c6c	str	d3, [sp, #0x70]
00000000007a2c70	stp	d1, d0, [sp, #0x18]
00000000007a2c74	str	d2, [sp, #0x28]
00000000007a2c78	add	x0, sp, #0x30
00000000007a2c7c	add	x1, sp, #0x18
00000000007a2c80	mov	x2, sp
00000000007a2c84	bl	__ZN3Mgc12LinearSystem6Solve3EPA3_KdPS1_Pd
00000000007a2c88	tbz	w0, #0x0, 0x7a2ca0
00000000007a2c8c	ldp	d0, d1, [sp]
00000000007a2c90	str	d0, [x21]
00000000007a2c94	str	d1, [x20]
00000000007a2c98	ldr	d0, [sp, #0x10]
00000000007a2c9c	b	0x7a2cb4
00000000007a2ca0	adrp	x8, 459 ; 0x96d000
00000000007a2ca4	add	x8, x8, #0x8d8
00000000007a2ca8	ldr	d0, [x8]
00000000007a2cac	str	d0, [x21]
00000000007a2cb0	str	d0, [x20]
00000000007a2cb4	str	d0, [x19]
00000000007a2cb8	ldur	x8, [x29, #-0x28]
00000000007a2cbc	adrp	x9, 514 ; 0x9a4000
00000000007a2cc0	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000007a2cc4	ldr	x9, [x9]
00000000007a2cc8	cmp	x9, x8
00000000007a2ccc	b.ne	0x7a2ce4
00000000007a2cd0	ldp	x29, x30, [sp, #0xa0]
00000000007a2cd4	ldp	x20, x19, [sp, #0x90]
00000000007a2cd8	ldp	x22, x21, [sp, #0x80]
00000000007a2cdc	add	sp, sp, #0xb0
00000000007a2ce0	ret
00000000007a2ce4	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
```

### `Mgc::Vector3::GenerateOrthonormalBasis(Mgc::Vector3&, Mgc::Vector3&, Mgc::Vector3&, bool)`

- **符号原名**：`__ZN3Mgc7Vector324GenerateOrthonormalBasisERS0_S1_S1_b`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：62 行

```asm
00000000007a5b8c	ldp	d0, d1, [x2]
00000000007a5b90	tbnz	w3, #0x0, 0x7a5bd4
00000000007a5b94	fmul	d2, d1, d1
00000000007a5b98	fmadd	d3, d0, d0, d2
00000000007a5b9c	ldr	d2, [x2, #0x10]
00000000007a5ba0	fmadd	d3, d2, d2, d3
00000000007a5ba4	fsqrt	d3, d3
00000000007a5ba8	adrp	x8, 456 ; 0x96d000
00000000007a5bac	ldr	d4, [x8, #0x7a0]
00000000007a5bb0	fcmp	d3, d4
00000000007a5bb4	b.le	0x7a5bd4
00000000007a5bb8	fmov	d4, #1.00000000
00000000007a5bbc	fdiv	d3, d4, d3
00000000007a5bc0	fmul	d0, d0, d3
00000000007a5bc4	fmul	d1, d1, d3
00000000007a5bc8	stp	d0, d1, [x2]
00000000007a5bcc	fmul	d2, d2, d3
00000000007a5bd0	str	d2, [x2, #0x10]
00000000007a5bd4	fabs	d4, d0
00000000007a5bd8	fabs	d5, d1
00000000007a5bdc	ldr	d2, [x2, #0x10]
00000000007a5be0	fmul	d3, d2, d2
00000000007a5be4	fcmp	d4, d5
00000000007a5be8	b.ge	0x7a5c1c
00000000007a5bec	fmadd	d0, d1, d1, d3
00000000007a5bf0	fsqrt	d0, d0
00000000007a5bf4	fmov	d1, #1.00000000
00000000007a5bf8	fdiv	d0, d1, d0
00000000007a5bfc	str	xzr, [x0]
00000000007a5c00	fmul	d1, d2, d0
00000000007a5c04	str	d1, [x0, #0x8]
00000000007a5c08	ldr	d2, [x2, #0x8]
00000000007a5c0c	fneg	d2, d2
00000000007a5c10	fmul	d2, d0, d2
00000000007a5c14	movi	d0, #0000000000000000
00000000007a5c18	b	0x7a5c48
00000000007a5c1c	fmadd	d0, d0, d0, d3
00000000007a5c20	fsqrt	d0, d0
00000000007a5c24	fmov	d1, #1.00000000
00000000007a5c28	fdiv	d1, d1, d0
00000000007a5c2c	fneg	d0, d2
00000000007a5c30	fmul	d0, d1, d0
00000000007a5c34	str	d0, [x0]
00000000007a5c38	str	xzr, [x0, #0x8]
00000000007a5c3c	ldr	d2, [x2]
00000000007a5c40	fmul	d2, d2, d1
00000000007a5c44	movi	d1, #0000000000000000
00000000007a5c48	str	d2, [x0, #0x10]
00000000007a5c4c	ldp	d5, d3, [x2, #0x8]
00000000007a5c50	fneg	d4, d3
00000000007a5c54	fmul	d4, d1, d4
00000000007a5c58	ldr	d6, [x2]
00000000007a5c5c	fmadd	d4, d5, d2, d4
00000000007a5c60	fneg	d7, d6
00000000007a5c64	fmul	d2, d2, d7
00000000007a5c68	fmadd	d2, d3, d0, d2
00000000007a5c6c	fneg	d3, d5
00000000007a5c70	fmul	d0, d0, d3
00000000007a5c74	fmadd	d0, d6, d1, d0
00000000007a5c78	stp	d4, d2, [x1]
00000000007a5c7c	str	d0, [x1, #0x10]
00000000007a5c80	ret
```

### `Mgc::Eigen::DecrSortEigenStuff()`

- **符号原名**：`__ZN3Mgc5Eigen18DecrSortEigenStuffEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：48 行

```asm
00000000007a3cfc	stp	x20, x19, [sp, #-0x20]!
00000000007a3d00	stp	x29, x30, [sp, #0x10]
00000000007a3d04	add	x29, sp, #0x10
00000000007a3d08	mov	x19, x0
00000000007a3d0c	ldr	w0, [x0]
00000000007a3d10	cmp	w0, #0x4
00000000007a3d14	b.eq	0x7a3d6c
00000000007a3d18	cmp	w0, #0x3
00000000007a3d1c	b.eq	0x7a3d7c
00000000007a3d20	cmp	w0, #0x2
00000000007a3d24	b.ne	0x7a3d8c
00000000007a3d28	ldp	x8, x9, [x19, #0x8]
00000000007a3d2c	ldr	x10, [x19, #0x18]
00000000007a3d30	ldp	x11, x8, [x8]
00000000007a3d34	ldr	d0, [x11]
00000000007a3d38	str	d0, [x9]
00000000007a3d3c	ldr	d0, [x8, #0x8]
00000000007a3d40	str	d0, [x9, #0x8]
00000000007a3d44	ldr	d0, [x11, #0x8]
00000000007a3d48	str	d0, [x10]
00000000007a3d4c	str	xzr, [x10, #0x8]
00000000007a3d50	adrp	x9, 458 ; 0x96d000
00000000007a3d54	ldr	q0, [x9, #0x790]
00000000007a3d58	str	q0, [x11]
00000000007a3d5c	adrp	x9, 444 ; 0x95f000
00000000007a3d60	ldr	q0, [x9, #0x410]
00000000007a3d64	str	q0, [x8]
00000000007a3d68	b	0x7a3d98
00000000007a3d6c	ldp	x0, x1, [x19, #0x8]
00000000007a3d70	ldr	x2, [x19, #0x18]
00000000007a3d74	bl	__ZN3Mgc5Eigen12Tridiagonal4EPPdS1_S1_
00000000007a3d78	b	0x7a3d98
00000000007a3d7c	ldp	x0, x1, [x19, #0x8]
00000000007a3d80	ldr	x2, [x19, #0x18]
00000000007a3d84	bl	__ZN3Mgc5Eigen12Tridiagonal3EPPdS1_S1_
00000000007a3d88	b	0x7a3d98
00000000007a3d8c	ldp	x1, x2, [x19, #0x8]
00000000007a3d90	ldr	x3, [x19, #0x18]
00000000007a3d94	bl	__ZN3Mgc5Eigen12TridiagonalNEiPPdS1_S1_
00000000007a3d98	ldr	w0, [x19]
00000000007a3d9c	ldp	x1, x2, [x19, #0x10]
00000000007a3da0	ldr	x3, [x19, #0x8]
00000000007a3da4	bl	__ZN3Mgc5Eigen11QLAlgorithmEiPdS1_PS1_
00000000007a3da8	ldr	w0, [x19]
00000000007a3dac	ldp	x2, x1, [x19, #0x8]
00000000007a3db0	ldp	x29, x30, [sp, #0x10]
00000000007a3db4	ldp	x20, x19, [sp], #0x20
00000000007a3db8	b	__ZN3Mgc5Eigen14DecreasingSortEiPdPS1_
```

### `Mgc::Eigen::IncrSortEigenStuff()`

- **符号原名**：`__ZN3Mgc5Eigen18IncrSortEigenStuffEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：48 行

```asm
00000000007a3eec	stp	x20, x19, [sp, #-0x20]!
00000000007a3ef0	stp	x29, x30, [sp, #0x10]
00000000007a3ef4	add	x29, sp, #0x10
00000000007a3ef8	mov	x19, x0
00000000007a3efc	ldr	w0, [x0]
00000000007a3f00	cmp	w0, #0x4
00000000007a3f04	b.eq	0x7a3f5c
00000000007a3f08	cmp	w0, #0x3
00000000007a3f0c	b.eq	0x7a3f6c
00000000007a3f10	cmp	w0, #0x2
00000000007a3f14	b.ne	0x7a3f7c
00000000007a3f18	ldp	x8, x9, [x19, #0x8]
00000000007a3f1c	ldr	x10, [x19, #0x18]
00000000007a3f20	ldp	x11, x8, [x8]
00000000007a3f24	ldr	d0, [x11]
00000000007a3f28	str	d0, [x9]
00000000007a3f2c	ldr	d0, [x8, #0x8]
00000000007a3f30	str	d0, [x9, #0x8]
00000000007a3f34	ldr	d0, [x11, #0x8]
00000000007a3f38	str	d0, [x10]
00000000007a3f3c	str	xzr, [x10, #0x8]
00000000007a3f40	adrp	x9, 458 ; 0x96d000
00000000007a3f44	ldr	q0, [x9, #0x790]
00000000007a3f48	str	q0, [x11]
00000000007a3f4c	adrp	x9, 444 ; 0x95f000
00000000007a3f50	ldr	q0, [x9, #0x410]
00000000007a3f54	str	q0, [x8]
00000000007a3f58	b	0x7a3f88
00000000007a3f5c	ldp	x0, x1, [x19, #0x8]
00000000007a3f60	ldr	x2, [x19, #0x18]
00000000007a3f64	bl	__ZN3Mgc5Eigen12Tridiagonal4EPPdS1_S1_
00000000007a3f68	b	0x7a3f88
00000000007a3f6c	ldp	x0, x1, [x19, #0x8]
00000000007a3f70	ldr	x2, [x19, #0x18]
00000000007a3f74	bl	__ZN3Mgc5Eigen12Tridiagonal3EPPdS1_S1_
00000000007a3f78	b	0x7a3f88
00000000007a3f7c	ldp	x1, x2, [x19, #0x8]
00000000007a3f80	ldr	x3, [x19, #0x18]
00000000007a3f84	bl	__ZN3Mgc5Eigen12TridiagonalNEiPPdS1_S1_
00000000007a3f88	ldr	w0, [x19]
00000000007a3f8c	ldp	x1, x2, [x19, #0x10]
00000000007a3f90	ldr	x3, [x19, #0x8]
00000000007a3f94	bl	__ZN3Mgc5Eigen11QLAlgorithmEiPdS1_PS1_
00000000007a3f98	ldr	w0, [x19]
00000000007a3f9c	ldp	x2, x1, [x19, #0x8]
00000000007a3fa0	ldp	x29, x30, [sp, #0x10]
00000000007a3fa4	ldp	x20, x19, [sp], #0x20
00000000007a3fa8	b	__ZN3Mgc5Eigen14IncreasingSortEiPdPS1_
```

### `Mgc::Eigen::EigenStuff()`

- **符号原名**：`__ZN3Mgc5Eigen10EigenStuffEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：45 行

```asm
00000000007a3b18	stp	x20, x19, [sp, #-0x20]!
00000000007a3b1c	stp	x29, x30, [sp, #0x10]
00000000007a3b20	add	x29, sp, #0x10
00000000007a3b24	mov	x19, x0
00000000007a3b28	ldr	w0, [x0]
00000000007a3b2c	cmp	w0, #0x4
00000000007a3b30	b.eq	0x7a3b88
00000000007a3b34	cmp	w0, #0x3
00000000007a3b38	b.eq	0x7a3b98
00000000007a3b3c	cmp	w0, #0x2
00000000007a3b40	b.ne	0x7a3ba8
00000000007a3b44	ldp	x8, x9, [x19, #0x8]
00000000007a3b48	ldr	x10, [x19, #0x18]
00000000007a3b4c	ldp	x11, x8, [x8]
00000000007a3b50	ldr	d0, [x11]
00000000007a3b54	str	d0, [x9]
00000000007a3b58	ldr	d0, [x8, #0x8]
00000000007a3b5c	str	d0, [x9, #0x8]
00000000007a3b60	ldr	d0, [x11, #0x8]
00000000007a3b64	str	d0, [x10]
00000000007a3b68	str	xzr, [x10, #0x8]
00000000007a3b6c	adrp	x9, 458 ; 0x96d000
00000000007a3b70	ldr	q0, [x9, #0x790]
00000000007a3b74	str	q0, [x11]
00000000007a3b78	adrp	x9, 444 ; 0x95f000
00000000007a3b7c	ldr	q0, [x9, #0x410]
00000000007a3b80	str	q0, [x8]
00000000007a3b84	b	0x7a3bb4
00000000007a3b88	ldp	x0, x1, [x19, #0x8]
00000000007a3b8c	ldr	x2, [x19, #0x18]
00000000007a3b90	bl	__ZN3Mgc5Eigen12Tridiagonal4EPPdS1_S1_
00000000007a3b94	b	0x7a3bb4
00000000007a3b98	ldp	x0, x1, [x19, #0x8]
00000000007a3b9c	ldr	x2, [x19, #0x18]
00000000007a3ba0	bl	__ZN3Mgc5Eigen12Tridiagonal3EPPdS1_S1_
00000000007a3ba4	b	0x7a3bb4
00000000007a3ba8	ldp	x1, x2, [x19, #0x8]
00000000007a3bac	ldr	x3, [x19, #0x18]
00000000007a3bb0	bl	__ZN3Mgc5Eigen12TridiagonalNEiPPdS1_S1_
00000000007a3bb4	ldr	w0, [x19]
00000000007a3bb8	ldp	x1, x2, [x19, #0x10]
00000000007a3bbc	ldr	x3, [x19, #0x8]
00000000007a3bc0	ldp	x29, x30, [sp, #0x10]
00000000007a3bc4	ldp	x20, x19, [sp], #0x20
00000000007a3bc8	b	__ZN3Mgc5Eigen11QLAlgorithmEiPdS1_PS1_
```

### `Mgc::Eigen::Tridiagonal3(double**, double*, double*)`

- **符号原名**：`__ZN3Mgc5Eigen12Tridiagonal3EPPdS1_S1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
00000000007a2fe0	ldp	x8, x9, [x0]
00000000007a2fe4	ldr	d3, [x8]
00000000007a2fe8	mov	x11, x8
00000000007a2fec	ldr	d1, [x11, #0x8]!
00000000007a2ff0	ldr	d2, [x8, #0x10]
00000000007a2ff4	ldp	d4, d0, [x9, #0x8]
00000000007a2ff8	ldr	x10, [x0, #0x10]
00000000007a2ffc	ldr	d5, [x10, #0x10]
00000000007a3000	str	d3, [x1]
00000000007a3004	str	xzr, [x2, #0x10]
00000000007a3008	fcmp	d2, #0.0
00000000007a300c	b.eq	0x7a3058
00000000007a3010	fmul	d3, d2, d2
00000000007a3014	fmadd	d3, d1, d1, d3
00000000007a3018	fsqrt	d6, d3
00000000007a301c	fmov	d3, #1.00000000
00000000007a3020	fdiv	d7, d3, d6
00000000007a3024	fmul	d3, d1, d7
00000000007a3028	fmul	d2, d2, d7
00000000007a302c	fadd	d16, d3, d3
00000000007a3030	fsub	d17, d5, d4
00000000007a3034	fmul	d17, d2, d17
00000000007a3038	fmadd	d16, d16, d0, d17
00000000007a303c	fmadd	d4, d2, d16, d4
00000000007a3040	fmsub	d5, d2, d16, d5
00000000007a3044	stp	d4, d5, [x1, #0x8]
00000000007a3048	str	d6, [x2]
00000000007a304c	fnmul	d4, d1, d7
00000000007a3050	fmsub	d0, d3, d16, d0
00000000007a3054	b	0x7a306c
00000000007a3058	stp	d4, d5, [x1, #0x8]
00000000007a305c	movi	d2, #0000000000000000
00000000007a3060	fmov	d3, #1.00000000
00000000007a3064	fmov	d4, #1.00000000
00000000007a3068	str	d1, [x2]
00000000007a306c	str	d0, [x2, #0x8]
00000000007a3070	mov	x12, #0x3ff0000000000000
00000000007a3074	str	x12, [x8]
00000000007a3078	stp	xzr, xzr, [x11]
00000000007a307c	str	xzr, [x9]
00000000007a3080	stp	d3, d2, [x9, #0x8]
00000000007a3084	str	xzr, [x10]
00000000007a3088	stp	d2, d4, [x10, #0x8]
00000000007a308c	ret
```

### `Mgc::Eigen::DecreasingSort(int, double*, double**)`

- **符号原名**：`__ZN3Mgc5Eigen14DecreasingSortEiPdPS1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
00000000007a38a0	cmp	w0, #0x2
00000000007a38a4	b.lt	0x7a3944
00000000007a38a8	mov	x9, #0x0
00000000007a38ac	sub	w8, w0, #0x1
00000000007a38b0	mov	w10, #0x1
00000000007a38b4	mov	w11, w0
00000000007a38b8	ldr	d0, [x1, x9, lsl #3]
00000000007a38bc	add	x12, x9, #0x1
00000000007a38c0	cmp	x12, x11
00000000007a38c4	b.hs	0x7a38f4
00000000007a38c8	mov	x14, x10
00000000007a38cc	fmov	d1, d0
00000000007a38d0	mov	x13, x9
00000000007a38d4	ldr	d2, [x1, x14, lsl #3]
00000000007a38d8	fcmp	d2, d1
00000000007a38dc	csel	w13, w14, w13, gt
00000000007a38e0	fcsel	d1, d2, d1, gt
00000000007a38e4	add	x14, x14, #0x1
00000000007a38e8	cmp	x11, x14
00000000007a38ec	b.ne	0x7a38d4
00000000007a38f0	b	0x7a38fc
00000000007a38f4	mov	x13, x9
00000000007a38f8	fmov	d1, d0
00000000007a38fc	cmp	x9, w13, uxtw
00000000007a3900	b.eq	0x7a3934
00000000007a3904	sxtw	x14, w13
00000000007a3908	str	d0, [x1, w13, sxtw #3]
00000000007a390c	mov	x13, x11
00000000007a3910	mov	x15, x2
00000000007a3914	str	d1, [x1, x9, lsl #3]
00000000007a3918	ldr	x16, [x15], #0x8
00000000007a391c	ldr	d0, [x16, x9, lsl #3]
00000000007a3920	ldr	d1, [x16, x14, lsl #3]
00000000007a3924	str	d1, [x16, x9, lsl #3]
00000000007a3928	str	d0, [x16, x14, lsl #3]
00000000007a392c	subs	x13, x13, #0x1
00000000007a3930	b.ne	0x7a3918
00000000007a3934	add	x10, x10, #0x1
00000000007a3938	mov	x9, x12
00000000007a393c	cmp	x12, x8
00000000007a3940	b.ne	0x7a38b8
00000000007a3944	ret
```

### `Mgc::Eigen::IncreasingSort(int, double*, double**)`

- **符号原名**：`__ZN3Mgc5Eigen14IncreasingSortEiPdPS1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
00000000007a3948	cmp	w0, #0x2
00000000007a394c	b.lt	0x7a39ec
00000000007a3950	mov	x9, #0x0
00000000007a3954	sub	w8, w0, #0x1
00000000007a3958	mov	w10, #0x1
00000000007a395c	mov	w11, w0
00000000007a3960	ldr	d0, [x1, x9, lsl #3]
00000000007a3964	add	x12, x9, #0x1
00000000007a3968	cmp	x12, x11
00000000007a396c	b.hs	0x7a399c
00000000007a3970	mov	x14, x10
00000000007a3974	fmov	d1, d0
00000000007a3978	mov	x13, x9
00000000007a397c	ldr	d2, [x1, x14, lsl #3]
00000000007a3980	fcmp	d2, d1
00000000007a3984	csel	w13, w14, w13, mi
00000000007a3988	fcsel	d1, d2, d1, mi
00000000007a398c	add	x14, x14, #0x1
00000000007a3990	cmp	x11, x14
00000000007a3994	b.ne	0x7a397c
00000000007a3998	b	0x7a39a4
00000000007a399c	mov	x13, x9
00000000007a39a0	fmov	d1, d0
00000000007a39a4	cmp	x9, w13, uxtw
00000000007a39a8	b.eq	0x7a39dc
00000000007a39ac	sxtw	x14, w13
00000000007a39b0	str	d0, [x1, w13, sxtw #3]
00000000007a39b4	mov	x13, x11
00000000007a39b8	mov	x15, x2
00000000007a39bc	str	d1, [x1, x9, lsl #3]
00000000007a39c0	ldr	x16, [x15], #0x8
00000000007a39c4	ldr	d0, [x16, x9, lsl #3]
00000000007a39c8	ldr	d1, [x16, x14, lsl #3]
00000000007a39cc	str	d1, [x16, x9, lsl #3]
00000000007a39d0	str	d0, [x16, x14, lsl #3]
00000000007a39d4	subs	x13, x13, #0x1
00000000007a39d8	b.ne	0x7a39c0
00000000007a39dc	add	x10, x10, #0x1
00000000007a39e0	mov	x9, x12
00000000007a39e4	cmp	x12, x8
00000000007a39e8	b.ne	0x7a3960
00000000007a39ec	ret
```

### `Mgc::Vector3::operator<(Mgc::Vector3 const&) const`

- **符号原名**：`__ZNK3Mgc7Vector3ltERKS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：39 行

```asm
00000000007a54fc	ldp	d0, d1, [x1]
00000000007a5500	ldr	d2, [x1, #0x10]
00000000007a5504	adrp	x8, 593 ; 0x9f6000
00000000007a5508	ldr	d3, [x8, #0x1e0]
00000000007a550c	fcmp	d3, #0.0
00000000007a5510	b.le	0x7a554c
00000000007a5514	ldp	d4, d5, [x0]
00000000007a5518	fabd	d6, d4, d0
00000000007a551c	fcmp	d6, d3
00000000007a5520	fcsel	d0, d0, d4, hi
00000000007a5524	fabd	d4, d5, d1
00000000007a5528	fcmp	d4, d3
00000000007a552c	fcsel	d1, d1, d5, hi
00000000007a5530	ldr	d4, [x0, #0x10]
00000000007a5534	fabd	d5, d4, d2
00000000007a5538	fmov	x8, d4
00000000007a553c	fcmp	d5, d3
00000000007a5540	b.hi	0x7a5550
00000000007a5544	fmov	d2, d4
00000000007a5548	b	0x7a5550
00000000007a554c	ldr	w8, [x0, #0x10]
00000000007a5550	fmov	x9, d2
00000000007a5554	cmp	w8, w9
00000000007a5558	b.lo	0x7a5570
00000000007a555c	b.hi	0x7a557c
00000000007a5560	ldr	w8, [x0, #0x8]
00000000007a5564	fmov	x9, d1
00000000007a5568	cmp	w8, w9
00000000007a556c	b.hs	0x7a5578
00000000007a5570	mov	w0, #0x1
00000000007a5574	ret
00000000007a5578	b.ls	0x7a5584
00000000007a557c	mov	w0, #0x0
00000000007a5580	ret
00000000007a5584	ldr	w8, [x0]
00000000007a5588	fmov	x9, d0
00000000007a558c	cmp	w8, w9
00000000007a5590	cset	w0, lo
00000000007a5594	ret
```

### `Mgc::Vector3::operator<=(Mgc::Vector3 const&) const`

- **符号原名**：`__ZNK3Mgc7Vector3leERKS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：39 行

```asm
00000000007a5598	ldp	d0, d1, [x1]
00000000007a559c	ldr	d2, [x1, #0x10]
00000000007a55a0	adrp	x8, 593 ; 0x9f6000
00000000007a55a4	ldr	d3, [x8, #0x1e0]
00000000007a55a8	fcmp	d3, #0.0
00000000007a55ac	b.le	0x7a55e8
00000000007a55b0	ldp	d4, d5, [x0]
00000000007a55b4	fabd	d6, d4, d0
00000000007a55b8	fcmp	d6, d3
00000000007a55bc	fcsel	d0, d0, d4, hi
00000000007a55c0	fabd	d4, d5, d1
00000000007a55c4	fcmp	d4, d3
00000000007a55c8	fcsel	d1, d1, d5, hi
00000000007a55cc	ldr	d4, [x0, #0x10]
00000000007a55d0	fabd	d5, d4, d2
00000000007a55d4	fmov	x8, d4
00000000007a55d8	fcmp	d5, d3
00000000007a55dc	b.hi	0x7a55ec
00000000007a55e0	fmov	d2, d4
00000000007a55e4	b	0x7a55ec
00000000007a55e8	ldr	w8, [x0, #0x10]
00000000007a55ec	fmov	x9, d2
00000000007a55f0	cmp	w8, w9
00000000007a55f4	b.lo	0x7a560c
00000000007a55f8	b.hi	0x7a5618
00000000007a55fc	ldr	w8, [x0, #0x8]
00000000007a5600	fmov	x9, d1
00000000007a5604	cmp	w8, w9
00000000007a5608	b.hs	0x7a5614
00000000007a560c	mov	w0, #0x1
00000000007a5610	ret
00000000007a5614	b.ls	0x7a5620
00000000007a5618	mov	w0, #0x0
00000000007a561c	ret
00000000007a5620	ldr	w8, [x0]
00000000007a5624	fmov	x9, d0
00000000007a5628	cmp	w8, w9
00000000007a562c	cset	w0, ls
00000000007a5630	ret
```

### `Mgc::Vector3::operator>(Mgc::Vector3 const&) const`

- **符号原名**：`__ZNK3Mgc7Vector3gtERKS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：39 行

```asm
00000000007a5634	ldp	d0, d1, [x1]
00000000007a5638	ldr	d2, [x1, #0x10]
00000000007a563c	adrp	x8, 593 ; 0x9f6000
00000000007a5640	ldr	d3, [x8, #0x1e0]
00000000007a5644	fcmp	d3, #0.0
00000000007a5648	b.le	0x7a5684
00000000007a564c	ldp	d4, d5, [x0]
00000000007a5650	fabd	d6, d4, d0
00000000007a5654	fcmp	d6, d3
00000000007a5658	fcsel	d0, d0, d4, hi
00000000007a565c	fabd	d4, d5, d1
00000000007a5660	fcmp	d4, d3
00000000007a5664	fcsel	d1, d1, d5, hi
00000000007a5668	ldr	d4, [x0, #0x10]
00000000007a566c	fabd	d5, d4, d2
00000000007a5670	fmov	x8, d4
00000000007a5674	fcmp	d5, d3
00000000007a5678	b.hi	0x7a5688
00000000007a567c	fmov	d2, d4
00000000007a5680	b	0x7a5688
00000000007a5684	ldr	w8, [x0, #0x10]
00000000007a5688	fmov	x9, d2
00000000007a568c	cmp	w8, w9
00000000007a5690	b.hi	0x7a56a8
00000000007a5694	b.lo	0x7a56b4
00000000007a5698	ldr	w8, [x0, #0x8]
00000000007a569c	fmov	x9, d1
00000000007a56a0	cmp	w8, w9
00000000007a56a4	b.ls	0x7a56b0
00000000007a56a8	mov	w0, #0x1
00000000007a56ac	ret
00000000007a56b0	b.hs	0x7a56bc
00000000007a56b4	mov	w0, #0x0
00000000007a56b8	ret
00000000007a56bc	ldr	w8, [x0]
00000000007a56c0	fmov	x9, d0
00000000007a56c4	cmp	w8, w9
00000000007a56c8	cset	w0, hi
00000000007a56cc	ret
```

### `Mgc::Vector3::operator>=(Mgc::Vector3 const&) const`

- **符号原名**：`__ZNK3Mgc7Vector3geERKS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：39 行

```asm
00000000007a56d0	ldp	d0, d1, [x1]
00000000007a56d4	ldr	d2, [x1, #0x10]
00000000007a56d8	adrp	x8, 593 ; 0x9f6000
00000000007a56dc	ldr	d3, [x8, #0x1e0]
00000000007a56e0	fcmp	d3, #0.0
00000000007a56e4	b.le	0x7a5720
00000000007a56e8	ldp	d4, d5, [x0]
00000000007a56ec	fabd	d6, d4, d0
00000000007a56f0	fcmp	d6, d3
00000000007a56f4	fcsel	d0, d0, d4, hi
00000000007a56f8	fabd	d4, d5, d1
00000000007a56fc	fcmp	d4, d3
00000000007a5700	fcsel	d1, d1, d5, hi
00000000007a5704	ldr	d4, [x0, #0x10]
00000000007a5708	fabd	d5, d4, d2
00000000007a570c	fmov	x8, d4
00000000007a5710	fcmp	d5, d3
00000000007a5714	b.hi	0x7a5724
00000000007a5718	fmov	d2, d4
00000000007a571c	b	0x7a5724
00000000007a5720	ldr	w8, [x0, #0x10]
00000000007a5724	fmov	x9, d2
00000000007a5728	cmp	w8, w9
00000000007a572c	b.hi	0x7a5744
00000000007a5730	b.lo	0x7a5750
00000000007a5734	ldr	w8, [x0, #0x8]
00000000007a5738	fmov	x9, d1
00000000007a573c	cmp	w8, w9
00000000007a5740	b.ls	0x7a574c
00000000007a5744	mov	w0, #0x1
00000000007a5748	ret
00000000007a574c	b.hs	0x7a5758
00000000007a5750	mov	w0, #0x0
00000000007a5754	ret
00000000007a5758	ldr	w8, [x0]
00000000007a575c	fmov	x9, d0
00000000007a5760	cmp	w8, w9
00000000007a5764	cset	w0, hs
00000000007a5768	ret
```

### `Mgc::Math::FastInvTan1(double)`

- **符号原名**：`__ZN3Mgc4Math11FastInvTan1Ed`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
00000000007a52d8	fmul	d1, d0, d0
00000000007a52dc	adrp	x8, 456 ; 0x96d000
00000000007a52e0	ldr	d2, [x8, #0x898]
00000000007a52e4	fmul	d2, d1, d2
00000000007a52e8	adrp	x8, 456 ; 0x96d000
00000000007a52ec	ldr	d3, [x8, #0x8a0]
00000000007a52f0	fadd	d2, d2, d3
00000000007a52f4	fmul	d2, d1, d2
00000000007a52f8	adrp	x8, 456 ; 0x96d000
00000000007a52fc	ldr	d3, [x8, #0x8a8]
00000000007a5300	fadd	d2, d2, d3
00000000007a5304	fmul	d2, d1, d2
00000000007a5308	adrp	x8, 456 ; 0x96d000
00000000007a530c	ldr	d3, [x8, #0x8b0]
00000000007a5310	fadd	d2, d2, d3
00000000007a5314	fmul	d2, d1, d2
00000000007a5318	adrp	x8, 456 ; 0x96d000
00000000007a531c	ldr	d3, [x8, #0x8b8]
00000000007a5320	fadd	d2, d2, d3
00000000007a5324	fmul	d2, d1, d2
00000000007a5328	adrp	x8, 456 ; 0x96d000
00000000007a532c	ldr	d3, [x8, #0x8c0]
00000000007a5330	fadd	d2, d2, d3
00000000007a5334	fmul	d2, d1, d2
00000000007a5338	adrp	x8, 456 ; 0x96d000
00000000007a533c	ldr	d3, [x8, #0x8c8]
00000000007a5340	fadd	d2, d2, d3
00000000007a5344	fmul	d2, d1, d2
00000000007a5348	adrp	x8, 456 ; 0x96d000
00000000007a534c	ldr	d3, [x8, #0x8d0]
00000000007a5350	fadd	d2, d2, d3
00000000007a5354	fmul	d1, d1, d2
00000000007a5358	fmov	d2, #1.00000000
00000000007a535c	fadd	d1, d1, d2
00000000007a5360	fmul	d0, d1, d0
00000000007a5364	ret
```

### `Mgc::Eigen::Eigen(int)`

- **符号原名**：`__ZN3Mgc5EigenC2Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
00000000007a2e9c	stp	x22, x21, [sp, #-0x30]!
00000000007a2ea0	stp	x20, x19, [sp, #0x10]
00000000007a2ea4	stp	x29, x30, [sp, #0x20]
00000000007a2ea8	add	x29, sp, #0x20
00000000007a2eac	mov	x21, x1
00000000007a2eb0	mov	x19, x0
00000000007a2eb4	str	w1, [x0]
00000000007a2eb8	sbfiz	x8, x21, #3, #32
00000000007a2ebc	cmp	w1, #0x0
00000000007a2ec0	csinv	x20, x8, xzr, ge
00000000007a2ec4	mov	x0, x20
00000000007a2ec8	bl	0x88928c ; symbol stub for: __Znam
00000000007a2ecc	str	x0, [x19, #0x8]
00000000007a2ed0	cmp	w21, #0x1
00000000007a2ed4	b.lt	0x7a2efc
00000000007a2ed8	mov	x22, #0x0
00000000007a2edc	ubfiz	x21, x21, #3, #32
00000000007a2ee0	mov	x0, x20
00000000007a2ee4	bl	0x88928c ; symbol stub for: __Znam
00000000007a2ee8	ldr	x8, [x19, #0x8]
00000000007a2eec	str	x0, [x8, x22]
00000000007a2ef0	add	x22, x22, #0x8
00000000007a2ef4	cmp	x21, x22
00000000007a2ef8	b.ne	0x7a2ee0
00000000007a2efc	mov	x0, x20
00000000007a2f00	bl	0x88928c ; symbol stub for: __Znam
00000000007a2f04	str	x0, [x19, #0x10]
00000000007a2f08	mov	x0, x20
00000000007a2f0c	bl	0x88928c ; symbol stub for: __Znam
00000000007a2f10	str	x0, [x19, #0x18]
00000000007a2f14	mov	x0, x19
00000000007a2f18	ldp	x29, x30, [sp, #0x20]
00000000007a2f1c	ldp	x20, x19, [sp, #0x10]
00000000007a2f20	ldp	x22, x21, [sp], #0x30
00000000007a2f24	ret
```

### `Mgc::Vector3::operator==(Mgc::Vector3 const&) const`

- **符号原名**：`__ZNK3Mgc7Vector3eqERKS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
00000000007a53f4	adrp	x8, 593 ; 0x9f6000
00000000007a53f8	ldr	d0, [x8, #0x1e0]
00000000007a53fc	ldr	d1, [x0]
00000000007a5400	ldr	d2, [x1]
00000000007a5404	fcmp	d0, #0.0
00000000007a5408	b.ne	0x7a5438
00000000007a540c	fcmp	d1, d2
00000000007a5410	b.ne	0x7a5458
00000000007a5414	ldr	d0, [x0, #0x8]
00000000007a5418	ldr	d1, [x1, #0x8]
00000000007a541c	fcmp	d0, d1
00000000007a5420	b.ne	0x7a5458
00000000007a5424	ldr	d0, [x0, #0x10]
00000000007a5428	ldr	d1, [x1, #0x10]
00000000007a542c	fcmp	d0, d1
00000000007a5430	cset	w0, eq
00000000007a5434	ret
00000000007a5438	fabd	d1, d1, d2
00000000007a543c	fcmp	d1, d0
00000000007a5440	b.hi	0x7a5458
00000000007a5444	ldr	d1, [x0, #0x8]
00000000007a5448	ldr	d2, [x1, #0x8]
00000000007a544c	fabd	d1, d1, d2
00000000007a5450	fcmp	d1, d0
00000000007a5454	b.ls	0x7a5460
00000000007a5458	mov	w0, #0x0
00000000007a545c	ret
00000000007a5460	ldr	d1, [x0, #0x10]
00000000007a5464	ldr	d2, [x1, #0x10]
00000000007a5468	fabd	d1, d1, d2
00000000007a546c	fcmp	d1, d0
00000000007a5470	cset	w0, ls
00000000007a5474	ret
```

### `Mgc::Vector3::operator!=(Mgc::Vector3 const&) const`

- **符号原名**：`__ZNK3Mgc7Vector3neERKS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
00000000007a5478	adrp	x8, 593 ; 0x9f6000
00000000007a547c	ldr	d0, [x8, #0x1e0]
00000000007a5480	ldr	d1, [x0]
00000000007a5484	ldr	d2, [x1]
00000000007a5488	fcmp	d0, #0.0
00000000007a548c	b.ne	0x7a54bc
00000000007a5490	fcmp	d1, d2
00000000007a5494	b.ne	0x7a54dc
00000000007a5498	ldr	d0, [x0, #0x8]
00000000007a549c	ldr	d1, [x1, #0x8]
00000000007a54a0	fcmp	d0, d1
00000000007a54a4	b.ne	0x7a54dc
00000000007a54a8	ldr	d0, [x0, #0x10]
00000000007a54ac	ldr	d1, [x1, #0x10]
00000000007a54b0	fcmp	d0, d1
00000000007a54b4	cset	w0, ne
00000000007a54b8	ret
00000000007a54bc	fabd	d1, d1, d2
00000000007a54c0	fcmp	d1, d0
00000000007a54c4	b.gt	0x7a54dc
00000000007a54c8	ldr	d1, [x0, #0x8]
00000000007a54cc	ldr	d2, [x1, #0x8]
00000000007a54d0	fabd	d1, d1, d2
00000000007a54d4	fcmp	d1, d0
00000000007a54d8	b.le	0x7a54e4
00000000007a54dc	mov	w0, #0x1
00000000007a54e0	ret
00000000007a54e4	ldr	d1, [x0, #0x10]
00000000007a54e8	ldr	d2, [x1, #0x10]
00000000007a54ec	fabd	d1, d1, d2
00000000007a54f0	fcmp	d1, d0
00000000007a54f4	cset	w0, gt
00000000007a54f8	ret
```

### `Mgc::Vector3::UnitCross(Mgc::Vector3 const&) const`

- **符号原名**：`__ZNK3Mgc7Vector39UnitCrossERKS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
00000000007a5988	ldp	d3, d1, [x1, #0x8]
00000000007a598c	ldp	d5, d2, [x0, #0x8]
00000000007a5990	fneg	d0, d2
00000000007a5994	ldr	d4, [x1]
00000000007a5998	fmul	d0, d3, d0
00000000007a599c	ldr	d6, [x0]
00000000007a59a0	fmadd	d0, d5, d1, d0
00000000007a59a4	fneg	d7, d6
00000000007a59a8	fmul	d1, d1, d7
00000000007a59ac	fmadd	d1, d2, d4, d1
00000000007a59b0	fneg	d2, d5
00000000007a59b4	fmul	d2, d4, d2
00000000007a59b8	fmadd	d2, d6, d3, d2
00000000007a59bc	stp	d0, d1, [x8]
00000000007a59c0	str	d2, [x8, #0x10]
00000000007a59c4	fmul	d3, d1, d1
00000000007a59c8	fmadd	d3, d0, d0, d3
00000000007a59cc	fmadd	d3, d2, d2, d3
00000000007a59d0	fsqrt	d3, d3
00000000007a59d4	adrp	x9, 456 ; 0x96d000
00000000007a59d8	ldr	d4, [x9, #0x7a0]
00000000007a59dc	fcmp	d3, d4
00000000007a59e0	b.le	0x7a5a00
00000000007a59e4	fmov	d4, #1.00000000
00000000007a59e8	fdiv	d3, d4, d3
00000000007a59ec	fmul	d0, d0, d3
00000000007a59f0	fmul	d1, d1, d3
00000000007a59f4	stp	d0, d1, [x8]
00000000007a59f8	fmul	d0, d2, d3
00000000007a59fc	str	d0, [x8, #0x10]
00000000007a5a00	ret
```

### `Mgc::Eigen::~Eigen()`

- **符号原名**：`__ZN3Mgc5EigenD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
00000000007a2f2c	stp	x20, x19, [sp, #-0x20]!
00000000007a2f30	stp	x29, x30, [sp, #0x10]
00000000007a2f34	add	x29, sp, #0x10
00000000007a2f38	mov	x19, x0
00000000007a2f3c	ldr	x0, [x0, #0x18]
00000000007a2f40	cbz	x0, 0x7a2f48
00000000007a2f44	bl	0x889274 ; symbol stub for: __ZdaPv
00000000007a2f48	ldr	x0, [x19, #0x10]
00000000007a2f4c	cbz	x0, 0x7a2f54
00000000007a2f50	bl	0x889274 ; symbol stub for: __ZdaPv
00000000007a2f54	ldr	w8, [x19]
00000000007a2f58	cmp	w8, #0x1
00000000007a2f5c	b.lt	0x7a2f84
00000000007a2f60	mov	x20, #0x0
00000000007a2f64	ldr	x9, [x19, #0x8]
00000000007a2f68	ldr	x0, [x9, x20, lsl #3]
00000000007a2f6c	cbz	x0, 0x7a2f78
00000000007a2f70	bl	0x889274 ; symbol stub for: __ZdaPv
00000000007a2f74	ldr	w8, [x19]
00000000007a2f78	add	x20, x20, #0x1
00000000007a2f7c	cmp	x20, w8, sxtw
00000000007a2f80	b.lt	0x7a2f64
00000000007a2f84	ldr	x0, [x19, #0x8]
00000000007a2f88	cbz	x0, 0x7a2f90
00000000007a2f8c	bl	0x889274 ; symbol stub for: __ZdaPv
00000000007a2f90	mov	x0, x19
00000000007a2f94	ldp	x29, x30, [sp, #0x10]
00000000007a2f98	ldp	x20, x19, [sp], #0x20
00000000007a2f9c	ret
```

### `Mgc::LinearSystem::NewMatrix(int)`

- **符号原名**：`__ZN3Mgc12LinearSystem9NewMatrixEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
00000000007a3fac	stp	x24, x23, [sp, #-0x40]!
00000000007a3fb0	stp	x22, x21, [sp, #0x10]
00000000007a3fb4	stp	x20, x19, [sp, #0x20]
00000000007a3fb8	stp	x29, x30, [sp, #0x30]
00000000007a3fbc	add	x29, sp, #0x30
00000000007a3fc0	mov	x22, x0
00000000007a3fc4	sbfiz	x19, x22, #3, #32
00000000007a3fc8	cmp	w0, #0x0
00000000007a3fcc	csinv	x20, x19, xzr, ge
00000000007a3fd0	mov	x0, x20
00000000007a3fd4	bl	0x88928c ; symbol stub for: __Znam
00000000007a3fd8	mov	x21, x0
00000000007a3fdc	cmp	w22, #0x1
00000000007a3fe0	b.lt	0x7a4008
00000000007a3fe4	mov	w22, w22
00000000007a3fe8	mov	x23, x21
00000000007a3fec	mov	x0, x20
00000000007a3ff0	bl	0x88928c ; symbol stub for: __Znam
00000000007a3ff4	str	x0, [x23], #0x8
00000000007a3ff8	mov	x1, x19
00000000007a3ffc	bl	0x889454 ; symbol stub for: _bzero
00000000007a4000	subs	x22, x22, #0x1
00000000007a4004	b.ne	0x7a3fec
00000000007a4008	mov	x0, x21
00000000007a400c	ldp	x29, x30, [sp, #0x30]
00000000007a4010	ldp	x20, x19, [sp, #0x20]
00000000007a4014	ldp	x22, x21, [sp, #0x10]
00000000007a4018	ldp	x24, x23, [sp], #0x40
00000000007a401c	ret
```

### `Mgc::LinearSystem::Solve2(double const (*) [2], double const*, double*)`

- **符号原名**：`__ZN3Mgc12LinearSystem6Solve2EPA2_KdPS1_Pd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000007a40c0	ldp	d0, d1, [x0]
00000000007a40c4	ldp	d4, d2, [x0, #0x10]
00000000007a40c8	fneg	d3, d1
00000000007a40cc	fmul	d1, d4, d3
00000000007a40d0	fmadd	d4, d0, d2, d1
00000000007a40d4	fabs	d0, d4
00000000007a40d8	adrp	x8, 581 ; 0x9e9000
00000000007a40dc	ldr	d1, [x8, #0x4a8]
00000000007a40e0	fcmp	d0, d1
00000000007a40e4	b.mi	0x7a4124
00000000007a40e8	fmov	d5, #1.00000000
00000000007a40ec	fdiv	d4, d5, d4
00000000007a40f0	ldp	d5, d6, [x1]
00000000007a40f4	fmul	d3, d6, d3
00000000007a40f8	fmadd	d2, d2, d5, d3
00000000007a40fc	fmul	d2, d4, d2
00000000007a4100	str	d2, [x2]
00000000007a4104	ldr	d2, [x0]
00000000007a4108	ldr	d3, [x0, #0x10]
00000000007a410c	ldp	d6, d5, [x1]
00000000007a4110	fneg	d3, d3
00000000007a4114	fmul	d3, d6, d3
00000000007a4118	fmadd	d2, d2, d5, d3
00000000007a411c	fmul	d2, d4, d2
00000000007a4120	str	d2, [x2, #0x8]
00000000007a4124	fcmp	d0, d1
00000000007a4128	cset	w0, pl
00000000007a412c	ret
```

### `Mgc::Math::FastTan1(double)`

- **符号原名**：`__ZN3Mgc4Math8FastTan1Ed`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000007a5174	fmul	d1, d0, d0
00000000007a5178	adrp	x8, 456 ; 0x96d000
00000000007a517c	ldr	d2, [x8, #0x820]
00000000007a5180	fmul	d2, d1, d2
00000000007a5184	adrp	x8, 456 ; 0x96d000
00000000007a5188	ldr	d3, [x8, #0x828]
00000000007a518c	fadd	d2, d2, d3
00000000007a5190	fmul	d2, d1, d2
00000000007a5194	adrp	x8, 456 ; 0x96d000
00000000007a5198	ldr	d3, [x8, #0x830]
00000000007a519c	fadd	d2, d2, d3
00000000007a51a0	fmul	d2, d1, d2
00000000007a51a4	adrp	x8, 456 ; 0x96d000
00000000007a51a8	ldr	d3, [x8, #0x838]
00000000007a51ac	fadd	d2, d2, d3
00000000007a51b0	fmul	d2, d1, d2
00000000007a51b4	adrp	x8, 456 ; 0x96d000
00000000007a51b8	ldr	d3, [x8, #0x840]
00000000007a51bc	fadd	d2, d2, d3
00000000007a51c0	fmul	d2, d1, d2
00000000007a51c4	adrp	x8, 456 ; 0x96d000
00000000007a51c8	ldr	d3, [x8, #0x848]
00000000007a51cc	fadd	d2, d2, d3
00000000007a51d0	fmul	d1, d1, d2
00000000007a51d4	fmov	d2, #1.00000000
00000000007a51d8	fadd	d1, d1, d2
00000000007a51dc	fmul	d0, d1, d0
00000000007a51e0	ret
```

### `Mgc::Eigen::DecrSortEigenStuff2()`

- **符号原名**：`__ZN3Mgc5Eigen19DecrSortEigenStuff2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
00000000007a3bcc	stp	x20, x19, [sp, #-0x20]!
00000000007a3bd0	stp	x29, x30, [sp, #0x10]
00000000007a3bd4	add	x29, sp, #0x10
00000000007a3bd8	mov	x19, x0
00000000007a3bdc	ldp	x3, x1, [x0, #0x8]
00000000007a3be0	ldr	x2, [x0, #0x18]
00000000007a3be4	ldp	x8, x9, [x3]
00000000007a3be8	ldr	d0, [x8]
00000000007a3bec	str	d0, [x1]
00000000007a3bf0	ldr	d0, [x9, #0x8]
00000000007a3bf4	str	d0, [x1, #0x8]
00000000007a3bf8	ldr	d0, [x8, #0x8]
00000000007a3bfc	str	d0, [x2]
00000000007a3c00	str	xzr, [x2, #0x8]
00000000007a3c04	adrp	x10, 458 ; 0x96d000
00000000007a3c08	ldr	q0, [x10, #0x790]
00000000007a3c0c	str	q0, [x8]
00000000007a3c10	adrp	x8, 444 ; 0x95f000
00000000007a3c14	ldr	q0, [x8, #0x410]
00000000007a3c18	str	q0, [x9]
00000000007a3c1c	ldr	w0, [x0]
00000000007a3c20	bl	__ZN3Mgc5Eigen11QLAlgorithmEiPdS1_PS1_
00000000007a3c24	ldr	w0, [x19]
00000000007a3c28	ldp	x2, x1, [x19, #0x8]
00000000007a3c2c	ldp	x29, x30, [sp, #0x10]
00000000007a3c30	ldp	x20, x19, [sp], #0x20
00000000007a3c34	b	__ZN3Mgc5Eigen14DecreasingSortEiPdPS1_
```

### `Mgc::Eigen::IncrSortEigenStuff2()`

- **符号原名**：`__ZN3Mgc5Eigen19IncrSortEigenStuff2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
00000000007a3dbc	stp	x20, x19, [sp, #-0x20]!
00000000007a3dc0	stp	x29, x30, [sp, #0x10]
00000000007a3dc4	add	x29, sp, #0x10
00000000007a3dc8	mov	x19, x0
00000000007a3dcc	ldp	x3, x1, [x0, #0x8]
00000000007a3dd0	ldr	x2, [x0, #0x18]
00000000007a3dd4	ldp	x8, x9, [x3]
00000000007a3dd8	ldr	d0, [x8]
00000000007a3ddc	str	d0, [x1]
00000000007a3de0	ldr	d0, [x9, #0x8]
00000000007a3de4	str	d0, [x1, #0x8]
00000000007a3de8	ldr	d0, [x8, #0x8]
00000000007a3dec	str	d0, [x2]
00000000007a3df0	str	xzr, [x2, #0x8]
00000000007a3df4	adrp	x10, 458 ; 0x96d000
00000000007a3df8	ldr	q0, [x10, #0x790]
00000000007a3dfc	str	q0, [x8]
00000000007a3e00	adrp	x8, 444 ; 0x95f000
00000000007a3e04	ldr	q0, [x8, #0x410]
00000000007a3e08	str	q0, [x9]
00000000007a3e0c	ldr	w0, [x0]
00000000007a3e10	bl	__ZN3Mgc5Eigen11QLAlgorithmEiPdS1_PS1_
00000000007a3e14	ldr	w0, [x19]
00000000007a3e18	ldp	x2, x1, [x19, #0x8]
00000000007a3e1c	ldp	x29, x30, [sp, #0x10]
00000000007a3e20	ldp	x20, x19, [sp], #0x20
00000000007a3e24	b	__ZN3Mgc5Eigen14IncreasingSortEiPdPS1_
```

### `Mgc::LinearSystem::DeleteMatrix(int, double**)`

- **符号原名**：`__ZN3Mgc12LinearSystem12DeleteMatrixEiPPd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
00000000007a4020	stp	x22, x21, [sp, #-0x30]!
00000000007a4024	stp	x20, x19, [sp, #0x10]
00000000007a4028	stp	x29, x30, [sp, #0x20]
00000000007a402c	add	x29, sp, #0x20
00000000007a4030	mov	x19, x1
00000000007a4034	cmp	w0, #0x1
00000000007a4038	b.lt	0x7a4060
00000000007a403c	mov	w20, w0
00000000007a4040	mov	x21, x19
00000000007a4044	ldr	x0, [x21]
00000000007a4048	cbz	x0, 0x7a4050
00000000007a404c	bl	0x889274 ; symbol stub for: __ZdaPv
00000000007a4050	add	x21, x21, #0x8
00000000007a4054	subs	x20, x20, #0x1
00000000007a4058	b.ne	0x7a4044
00000000007a405c	b	0x7a4064
00000000007a4060	cbz	x19, 0x7a4078
00000000007a4064	mov	x0, x19
00000000007a4068	ldp	x29, x30, [sp, #0x20]
00000000007a406c	ldp	x20, x19, [sp, #0x10]
00000000007a4070	ldp	x22, x21, [sp], #0x30
00000000007a4074	b	0x889274 ; symbol stub for: __ZdaPv
00000000007a4078	ldp	x29, x30, [sp, #0x20]
00000000007a407c	ldp	x20, x19, [sp, #0x10]
00000000007a4080	ldp	x22, x21, [sp], #0x30
00000000007a4084	ret
```

### `Mgc::Math::FastSin1(double)`

- **符号原名**：`__ZN3Mgc4Math8FastSin1Ed`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
00000000007a5060	fmul	d1, d0, d0
00000000007a5064	adrp	x8, 456 ; 0x96d000
00000000007a5068	ldr	d2, [x8, #0x7b8]
00000000007a506c	fmul	d2, d1, d2
00000000007a5070	adrp	x8, 456 ; 0x96d000
00000000007a5074	ldr	d3, [x8, #0x7c0]
00000000007a5078	fadd	d2, d2, d3
00000000007a507c	fmul	d2, d1, d2
00000000007a5080	adrp	x8, 456 ; 0x96d000
00000000007a5084	ldr	d3, [x8, #0x7c8]
00000000007a5088	fadd	d2, d2, d3
00000000007a508c	fmul	d2, d1, d2
00000000007a5090	adrp	x8, 456 ; 0x96d000
00000000007a5094	ldr	d3, [x8, #0x7d0]
00000000007a5098	fadd	d2, d2, d3
00000000007a509c	fmul	d2, d1, d2
00000000007a50a0	adrp	x8, 456 ; 0x96d000
00000000007a50a4	ldr	d3, [x8, #0x7d8]
00000000007a50a8	fadd	d2, d2, d3
00000000007a50ac	fmul	d1, d1, d2
00000000007a50b0	fmov	d2, #1.00000000
00000000007a50b4	fadd	d1, d1, d2
00000000007a50b8	fmul	d0, d1, d0
00000000007a50bc	ret
```

### `Mgc::Math::FastCos1(double)`

- **符号原名**：`__ZN3Mgc4Math8FastCos1Ed`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
00000000007a50ec	fmul	d0, d0, d0
00000000007a50f0	adrp	x8, 456 ; 0x96d000
00000000007a50f4	ldr	d1, [x8, #0x7f0]
00000000007a50f8	fmul	d1, d0, d1
00000000007a50fc	adrp	x8, 456 ; 0x96d000
00000000007a5100	ldr	d2, [x8, #0x7f8]
00000000007a5104	fadd	d1, d1, d2
00000000007a5108	fmul	d1, d0, d1
00000000007a510c	adrp	x8, 456 ; 0x96d000
00000000007a5110	ldr	d2, [x8, #0x800]
00000000007a5114	fadd	d1, d1, d2
00000000007a5118	fmul	d1, d0, d1
00000000007a511c	adrp	x8, 456 ; 0x96d000
00000000007a5120	ldr	d2, [x8, #0x808]
00000000007a5124	fadd	d1, d1, d2
00000000007a5128	fmul	d1, d0, d1
00000000007a512c	fmov	d2, #-0.50000000
00000000007a5130	fadd	d1, d1, d2
00000000007a5134	fmul	d0, d0, d1
00000000007a5138	fmov	d1, #1.00000000
00000000007a513c	fadd	d0, d0, d1
00000000007a5140	ret
```

