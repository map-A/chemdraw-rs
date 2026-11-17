# 类反汇编规范：`Eigen`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：60

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `Eigen::PlainObjectBase<Eigen::Matrix<double, -1, 1, 0, -1, 1>>::resize(long)` | 31 | Medium |
| `Eigen::PlainObjectBase<Eigen::Matrix<double, -1, 1, 0, -1, 1>>::resize(long, long)` | 40 | Complex |
| `Eigen::DenseStorage<double, -1, -1, -1, 0>::resize(long, long, long)` | 36 | Complex |
| `Eigen::JacobiSVD<Eigen::Matrix<double, -1, -1, 0, -1, -1>, 2>::~JacobiSVD()` | 52 | Complex |
| `Eigen::internal::qr_preconditioner_impl<Eigen::Matrix<double, -1, -1, 0, -1, -1>, 2, 1, true>::~qr_preconditioner_impl()` | 24 | Medium |
| `Eigen::internal::qr_preconditioner_impl<Eigen::Matrix<double, -1, -1, 0, -1, -1>, 2, 0, true>::~qr_preconditioner_impl()` | 26 | Medium |
| `Eigen::SVDBase<Eigen::JacobiSVD<Eigen::Matrix<double, -1, -1, 0, -1, -1>, 2>>::~SVDBase()` | 14 | Medium |
| `Eigen::JacobiSVD<Eigen::Matrix<double, -1, -1, 0, -1, -1>, 2>::JacobiSVD(Eigen::Matrix<double, -1, -1, 0, -1, -1> const&, unsigned int)` | 52 | Complex |
| `Eigen::JacobiSVD<Eigen::Matrix<double, -1, -1, 0, -1, -1>, 2>::compute(Eigen::Matrix<double, -1, -1, 0, -1, -1> const&, unsigned int)` | 776 | Complex |
| `Eigen::JacobiSVD<Eigen::Matrix<double, -1, -1, 0, -1, -1>, 2>::allocate(long, long, unsigned int)` | 126 | Complex |
| `Eigen::internal::qr_preconditioner_impl<Eigen::Matrix<double, -1, -1, 0, -1, -1>, 2, 0, true>::run(Eigen::JacobiSVD<Eigen::Matrix<double, -1, -1, 0, -1, -1>, 2>&, Eigen::Matrix<double, -1, -1, 0, -1, -1> const&)` | 187 | Complex |
| `Eigen::internal::qr_preconditioner_impl<Eigen::Matrix<double, -1, -1, 0, -1, -1>, 2, 1, true>::run(Eigen::JacobiSVD<Eigen::Matrix<double, -1, -1, 0, -1, -1>, 2>&, Eigen::Matrix<double, -1, -1, 0, -1, -1> const&)` | 140 | Complex |
| `Eigen::internal::qr_preconditioner_impl<Eigen::Matrix<double, -1, -1, 0, -1, -1>, 2, 0, true>::allocate(Eigen::JacobiSVD<Eigen::Matrix<double, -1, -1, 0, -1, -1>, 2> const&)` | 61 | Complex |
| `Eigen::internal::qr_preconditioner_impl<Eigen::Matrix<double, -1, -1, 0, -1, -1>, 2, 1, true>::allocate(Eigen::JacobiSVD<Eigen::Matrix<double, -1, -1, 0, -1, -1>, 2> const&)` | 47 | Complex |
| `Eigen::PlainObjectBase<Eigen::Matrix<double, 1, -1, 1, 1, -1>>::resize(long)` | 31 | Medium |
| `Eigen::ColPivHouseholderQR<Eigen::Matrix<double, -1, -1, 0, -1, -1>>::ColPivHouseholderQR(long, long)` | 99 | Complex |
| `Eigen::PlainObjectBase<Eigen::Matrix<int, -1, 1, 0, -1, 1>>::resize(long)` | 31 | Medium |
| `Eigen::PlainObjectBase<Eigen::Matrix<long, 1, -1, 1, 1, -1>>::resize(long)` | 31 | Medium |
| `Eigen::ColPivHouseholderQR<Eigen::Matrix<double, -1, -1, 0, -1, -1>>& Eigen::ColPivHouseholderQR<Eigen::Matrix<double, -1, -1, 0, -1, -1>>::compute<Eigen::Matrix<double, -1, -1, 0, -1, -1>>(Eigen::EigenBase<Eigen::Matrix<double, -1, -1, 0, -1, -1>> const&)` | 60 | Complex |
| `Eigen::ColPivHouseholderQR<Eigen::Matrix<double, -1, -1, 0, -1, -1>>::computeInPlace()` | 366 | Complex |
| `Eigen::MatrixBase<Eigen::Block<Eigen::Block<Eigen::Matrix<double, -1, -1, 0, -1, -1>, -1, 1, true>, -1, 1, false>>::makeHouseholderInPlace(double&, double&)` | 26 | Medium |
| `Eigen::internal::dense_assignment_loop<Eigen::internal::generic_dense_assignment_kernel<Eigen::internal::evaluator<Eigen::Block<Eigen::Matrix<double, -1, -1, 0, -1, -1>, -1, -1, false>>, Eigen::internal::evaluator<Eigen::CwiseNullaryOp<Eigen::internal::scalar_constant_op<double>, Eigen::Matrix<double, -1, -1, 0, -1, -1>>>, Eigen::internal::mul_assign_op<double, double>, 0>, 4, 0>::run(Eigen::internal::generic_dense_assignment_kernel<Eigen::internal::evaluator<Eigen::Block<Eigen::Matrix<double, -1, -1, 0, -1, -1>, -1, -1, false>>, Eigen::internal::evaluator<Eigen::CwiseNullaryOp<Eigen::internal::scalar_constant_op<double>, Eigen::Matrix<double, -1, -1, 0, -1, -1>>>, Eigen::internal::mul_assign_op<double, double>, 0>&)` | 91 | Complex |
| `Eigen::internal::general_matrix_vector_product<long, double, Eigen::internal::const_blas_data_mapper<double, long, 1>, 1, false, double, Eigen::internal::const_blas_data_mapper<double, long, 0>, false, 0>::run(long, long, Eigen::internal::const_blas_data_mapper<double, long, 1> const&, Eigen::internal::const_blas_data_mapper<double, long, 0> const&, double*, long, double)` | 405 | Complex |
| `Eigen::internal::local_nested_eval_wrapper<Eigen::CwiseBinaryOp<Eigen::internal::scalar_product_op<double, double>, Eigen::CwiseNullaryOp<Eigen::internal::scalar_constant_op<double>, Eigen::Matrix<double, -1, 1, 0, -1, 1> const> const, Eigen::Block<Eigen::Block<Eigen::Matrix<double, -1, -1, 0, -1, -1>, -1, 1, true>, -1, 1, false> const>, -1, true>::local_nested_eval_wrapper(Eigen::CwiseBinaryOp<Eigen::internal::scalar_product_op<double, double>, Eigen::CwiseNullaryOp<Eigen::internal::scalar_constant_op<double>, Eigen::Matrix<double, -1, 1, 0, -1, 1> const> const, Eigen::Block<Eigen::Block<Eigen::Matrix<double, -1, -1, 0, -1, -1>, -1, 1, true>, -1, 1, false> const> const&, double*)` | 62 | Complex |
| `Eigen::internal::general_matrix_vector_product<long, double, Eigen::internal::const_blas_data_mapper<double, long, 0>, 0, false, double, Eigen::internal::const_blas_data_mapper<double, long, 1>, false, 0>::run(long, long, Eigen::internal::const_blas_data_mapper<double, long, 0> const&, Eigen::internal::const_blas_data_mapper<double, long, 1> const&, double*, long, double)` | 270 | Complex |
| `Eigen::internal::local_nested_eval_wrapper<Eigen::CwiseBinaryOp<Eigen::internal::scalar_product_op<double, double>, Eigen::CwiseNullaryOp<Eigen::internal::scalar_constant_op<double>, Eigen::Matrix<double, -1, 1, 0, -1, 1> const> const, Eigen::Map<Eigen::Matrix<double, -1, 1, 0, -1, 1>, 0, Eigen::Stride<0, 0>> const>, -1, true>::local_nested_eval_wrapper(Eigen::CwiseBinaryOp<Eigen::internal::scalar_product_op<double, double>, Eigen::CwiseNullaryOp<Eigen::internal::scalar_constant_op<double>, Eigen::Matrix<double, -1, 1, 0, -1, 1> const> const, Eigen::Map<Eigen::Matrix<double, -1, 1, 0, -1, 1>, 0, Eigen::Stride<0, 0>> const> const&, double*)` | 62 | Complex |
| `Eigen::internal::local_nested_eval_wrapper<Eigen::CwiseBinaryOp<Eigen::internal::scalar_product_op<double, double>, Eigen::CwiseNullaryOp<Eigen::internal::scalar_constant_op<double>, Eigen::Matrix<double, -1, 1, 0, -1, 1> const> const, Eigen::Block<Eigen::Matrix<double, -1, -1, 0, -1, -1> const, -1, 1, false> const>, -1, true>::local_nested_eval_wrapper(Eigen::CwiseBinaryOp<Eigen::internal::scalar_product_op<double, double>, Eigen::CwiseNullaryOp<Eigen::internal::scalar_constant_op<double>, Eigen::Matrix<double, -1, 1, 0, -1, 1> const> const, Eigen::Block<Eigen::Matrix<double, -1, -1, 0, -1, -1> const, -1, 1, false> const> const&, double*)` | 62 | Complex |
| `Eigen::DenseStorage<double, -1, -1, -1, 1>::resize(long, long, long)` | 36 | Complex |
| `Eigen::internal::triangular_matrix_vector_product<long, 6, double, false, double, false, 1, 0>::run(long, long, double const*, long, double const*, long, double*, long, double const&)` | 164 | Complex |
| `Eigen::internal::general_matrix_vector_product<long, double, Eigen::internal::const_blas_data_mapper<double, long, 1>, 1, false, double, Eigen::internal::const_blas_data_mapper<double, long, 1>, false, 1>::run(long, long, Eigen::internal::const_blas_data_mapper<double, long, 1> const&, Eigen::internal::const_blas_data_mapper<double, long, 1> const&, double*, long, double)` | 418 | Complex |
| `Eigen::internal::Assignment<Eigen::Matrix<double, -1, -1, 0, -1, -1>, Eigen::Product<Eigen::TriangularView<Eigen::Transpose<Eigen::Block<Eigen::Matrix<double, -1, -1, 0, -1, -1>, -1, -1, false> const> const, 6u>, Eigen::Block<Eigen::Matrix<double, -1, -1, 0, -1, -1>, -1, -1, false>, 0>, Eigen::internal::assign_op<double, double>, Eigen::internal::Dense2Dense, void>::run(Eigen::Matrix<double, -1, -1, 0, -1, -1>&, Eigen::Product<Eigen::TriangularView<Eigen::Transpose<Eigen::Block<Eigen::Matrix<double, -1, -1, 0, -1, -1>, -1, -1, false> const> const, 6u>, Eigen::Block<Eigen::Matrix<double, -1, -1, 0, -1, -1>, -1, -1, false>, 0> const&, Eigen::internal::assign_op<double, double> const&)` | 69 | Complex |
| `Eigen::internal::product_triangular_matrix_matrix<double, long, 6, true, 1, false, 0, false, 0, 1, 0>::run(long, long, long, double const*, long, double const*, long, double*, long, long, double const&, Eigen::internal::level3_blocking<double, double>&)` | 445 | Complex |
| `Eigen::internal::gemm_pack_rhs<double, long, Eigen::internal::const_blas_data_mapper<double, long, 0>, 4, 0, false, false>::operator()(double*, Eigen::internal::const_blas_data_mapper<double, long, 0> const&, long, long, long, long)` | 59 | Complex |
| `Eigen::internal::gemm_pack_lhs<double, long, Eigen::internal::const_blas_data_mapper<double, long, 1>, 6, 2, __simd128_float64_t, 1, false, false>::operator()(double*, Eigen::internal::const_blas_data_mapper<double, long, 1> const&, long, long, long, long)` | 134 | Complex |
| `Eigen::internal::gebp_kernel<double, double, long, Eigen::internal::blas_data_mapper<double, long, 0, 0, 1>, 6, 4, false, false>::operator()(Eigen::internal::blas_data_mapper<double, long, 0, 0, 1> const&, double const*, double const*, long, long, long, double, long, long, long, long)` | 880 | Complex |
| `Eigen::internal::copy_using_evaluator_innervec_CompleteUnrolling<Eigen::internal::generic_dense_assignment_kernel<Eigen::internal::evaluator<Eigen::Matrix<double, 12, 12, 1, 12, 12>>, Eigen::internal::evaluator<Eigen::CwiseNullaryOp<Eigen::internal::scalar_constant_op<double>, Eigen::Matrix<double, 12, 12, 1, 12, 12>>>, Eigen::internal::assign_op<double, double>, 0>, 42, 144>::run(Eigen::internal::generic_dense_assignment_kernel<Eigen::internal::evaluator<Eigen::Matrix<double, 12, 12, 1, 12, 12>>, Eigen::internal::evaluator<Eigen::CwiseNullaryOp<Eigen::internal::scalar_constant_op<double>, Eigen::Matrix<double, 12, 12, 1, 12, 12>>>, Eigen::internal::assign_op<double, double>, 0>&)` | 101 | Complex |
| `Eigen::internal::copy_using_evaluator_innervec_CompleteUnrolling<Eigen::internal::generic_dense_assignment_kernel<Eigen::internal::evaluator<Eigen::Matrix<double, 12, 12, 1, 12, 12>>, Eigen::internal::evaluator<Eigen::CwiseNullaryOp<Eigen::internal::scalar_constant_op<double>, Eigen::Matrix<double, 12, 12, 1, 12, 12>>>, Eigen::internal::assign_op<double, double>, 0>, 92, 144>::run(Eigen::internal::generic_dense_assignment_kernel<Eigen::internal::evaluator<Eigen::Matrix<double, 12, 12, 1, 12, 12>>, Eigen::internal::evaluator<Eigen::CwiseNullaryOp<Eigen::internal::scalar_constant_op<double>, Eigen::Matrix<double, 12, 12, 1, 12, 12>>>, Eigen::internal::assign_op<double, double>, 0>&)` | 105 | Complex |
| `Eigen::internal::lhs_process_one_packet<4, 2l, 1l, double, double, double, __simd128_float64_t, __simd128_float64_t, double, __simd128_float64_t, Eigen::internal::gebp_traits<double, double, false, false, 4, 0>, Eigen::internal::BlasLinearMapper<double, long, 0, 1>, Eigen::internal::blas_data_mapper<double, long, 0, 0, 1>>::operator()(Eigen::internal::blas_data_mapper<double, long, 0, 0, 1> const&, double const*, double const*, double, long, long, long, long, long, long, int, long, long, long, long, long)` | 265 | Complex |
| `Eigen::internal::Assignment<Eigen::Matrix<double, -1, -1, 0, -1, -1>, Eigen::Product<Eigen::TriangularView<Eigen::Matrix<double, -1, -1, 1, -1, -1>, 2u>, Eigen::Matrix<double, -1, -1, 0, -1, -1>, 0>, Eigen::internal::assign_op<double, double>, Eigen::internal::Dense2Dense, void>::run(Eigen::Matrix<double, -1, -1, 0, -1, -1>&, Eigen::Product<Eigen::TriangularView<Eigen::Matrix<double, -1, -1, 1, -1, -1>, 2u>, Eigen::Matrix<double, -1, -1, 0, -1, -1>, 0> const&, Eigen::internal::assign_op<double, double> const&)` | 73 | Complex |
| `Eigen::internal::product_triangular_matrix_matrix<double, long, 2, true, 1, false, 0, false, 0, 1, 0>::run(long, long, long, double const*, long, double const*, long, double*, long, long, double const&, Eigen::internal::level3_blocking<double, double>&)` | 455 | Complex |
| `Eigen::internal::Assignment<Eigen::Matrix<double, -1, -1, 0, -1, -1>, Eigen::Product<Eigen::TriangularView<Eigen::Transpose<Eigen::Matrix<double, -1, -1, 1, -1, -1> const> const, 1u>, Eigen::Matrix<double, -1, -1, 0, -1, -1>, 0>, Eigen::internal::assign_op<double, double>, Eigen::internal::Dense2Dense, void>::run(Eigen::Matrix<double, -1, -1, 0, -1, -1>&, Eigen::Product<Eigen::TriangularView<Eigen::Transpose<Eigen::Matrix<double, -1, -1, 1, -1, -1> const> const, 1u>, Eigen::Matrix<double, -1, -1, 0, -1, -1>, 0> const&, Eigen::internal::assign_op<double, double> const&)` | 73 | Complex |
| `Eigen::internal::product_triangular_matrix_matrix<double, long, 1, true, 0, false, 0, false, 0, 1, 0>::run(long, long, long, double const*, long, double const*, long, double*, long, long, double const&, Eigen::internal::level3_blocking<double, double>&)` | 468 | Complex |
| `Eigen::internal::gemm_pack_lhs<double, long, Eigen::internal::const_blas_data_mapper<double, long, 0>, 6, 2, __simd128_float64_t, 0, false, false>::operator()(double*, Eigen::internal::const_blas_data_mapper<double, long, 0> const&, long, long, long, long)` | 101 | Complex |
| `Eigen::internal::copy_using_evaluator_innervec_CompleteUnrolling<Eigen::internal::generic_dense_assignment_kernel<Eigen::internal::evaluator<Eigen::Matrix<double, 12, 12, 0, 12, 12>>, Eigen::internal::evaluator<Eigen::CwiseNullaryOp<Eigen::internal::scalar_constant_op<double>, Eigen::Matrix<double, 12, 12, 0, 12, 12>>>, Eigen::internal::assign_op<double, double>, 0>, 42, 144>::run(Eigen::internal::generic_dense_assignment_kernel<Eigen::internal::evaluator<Eigen::Matrix<double, 12, 12, 0, 12, 12>>, Eigen::internal::evaluator<Eigen::CwiseNullaryOp<Eigen::internal::scalar_constant_op<double>, Eigen::Matrix<double, 12, 12, 0, 12, 12>>>, Eigen::internal::assign_op<double, double>, 0>&)` | 101 | Complex |
| `Eigen::internal::copy_using_evaluator_innervec_CompleteUnrolling<Eigen::internal::generic_dense_assignment_kernel<Eigen::internal::evaluator<Eigen::Matrix<double, 12, 12, 0, 12, 12>>, Eigen::internal::evaluator<Eigen::CwiseNullaryOp<Eigen::internal::scalar_constant_op<double>, Eigen::Matrix<double, 12, 12, 0, 12, 12>>>, Eigen::internal::assign_op<double, double>, 0>, 92, 144>::run(Eigen::internal::generic_dense_assignment_kernel<Eigen::internal::evaluator<Eigen::Matrix<double, 12, 12, 0, 12, 12>>, Eigen::internal::evaluator<Eigen::CwiseNullaryOp<Eigen::internal::scalar_constant_op<double>, Eigen::Matrix<double, 12, 12, 0, 12, 12>>>, Eigen::internal::assign_op<double, double>, 0>&)` | 105 | Complex |
| `Eigen::internal::product_triangular_matrix_matrix<double, long, 5, true, 0, false, 0, false, 0, 1, 0>::run(long, long, long, double const*, long, double const*, long, double*, long, long, double const&, Eigen::internal::level3_blocking<double, double>&)` | 447 | Complex |
| `Eigen::Matrix<double, -1, -1, 0, -1, -1>& Eigen::PlainObjectBase<Eigen::Matrix<double, -1, -1, 0, -1, -1>>::operator=<Eigen::PermutationMatrix<-1, -1, int>>(Eigen::EigenBase<Eigen::PermutationMatrix<-1, -1, int>> const&)` | 44 | Complex |
| `Eigen::JacobiRotation<double>::makeJacobi(double const&, double const&, double const&)` | 43 | Complex |
| `Eigen::PlainObjectBase<Eigen::Matrix<double, 1, -1, 1, 1, -1>>::resize(long, long)` | 40 | Complex |
| `Eigen::internal::product_evaluator<Eigen::Product<Eigen::Transpose<Eigen::Matrix<double, -1, -1, 0, -1, -1> const>, Eigen::Matrix<double, -1, -1, 0, -1, -1>, 0>, 8, Eigen::DenseShape, Eigen::DenseShape, double, double>::product_evaluator(Eigen::Product<Eigen::Transpose<Eigen::Matrix<double, -1, -1, 0, -1, -1> const>, Eigen::Matrix<double, -1, -1, 0, -1, -1>, 0> const&)` | 50 | Complex |
| `Eigen::internal::gemm_functor<double, long, Eigen::internal::general_matrix_matrix_product<long, double, 1, false, double, 0, false, 0, 1>, Eigen::Transpose<Eigen::Matrix<double, -1, -1, 0, -1, -1> const>, Eigen::Matrix<double, -1, -1, 0, -1, -1>, Eigen::Matrix<double, -1, -1, 0, -1, -1>, Eigen::internal::gemm_blocking_space<0, double, double, -1, -1, -1, 1, false>>::operator()(long, long, long, long, Eigen::internal::GemmParallelInfo<long>*) const` | 34 | Complex |
| `Eigen::internal::general_matrix_matrix_product<long, double, 1, false, double, 0, false, 0, 1>::run(long, long, long, double const*, long, double const*, long, double*, long, long, double, Eigen::internal::level3_blocking<double, double>&, Eigen::internal::GemmParallelInfo<long>*)` | 328 | Complex |
| `Eigen::SelfAdjointEigenSolver<Eigen::Matrix<double, -1, -1, 0, -1, -1>>::SelfAdjointEigenSolver<Eigen::Matrix<double, -1, -1, 0, -1, -1>>(Eigen::EigenBase<Eigen::Matrix<double, -1, -1, 0, -1, -1>> const&, int)` | 67 | Complex |
| `Eigen::SelfAdjointEigenSolver<Eigen::Matrix<double, -1, -1, 0, -1, -1>>& Eigen::SelfAdjointEigenSolver<Eigen::Matrix<double, -1, -1, 0, -1, -1>>::compute<Eigen::Matrix<double, -1, -1, 0, -1, -1>>(Eigen::EigenBase<Eigen::Matrix<double, -1, -1, 0, -1, -1>> const&, int)` | 196 | Complex |
| `Eigen::ComputationInfo Eigen::internal::computeFromTridiagonal_impl<Eigen::Matrix<double, -1, -1, 0, -1, -1>, Eigen::Matrix<double, -1, 1, 0, -1, 1>, Eigen::Matrix<double, -1, 1, 0, -1, 1>>(Eigen::Matrix<double, -1, 1, 0, -1, 1>&, Eigen::Matrix<double, -1, 1, 0, -1, 1>&, long, bool, Eigen::Matrix<double, -1, -1, 0, -1, -1>&)` | 322 | Complex |
| `Eigen::internal::Assignment<Eigen::TriangularView<Eigen::Matrix<double, -1, -1, 0, -1, -1>, 1u>, Eigen::CwiseBinaryOp<Eigen::internal::scalar_quotient_op<double, double>, Eigen::Matrix<double, -1, -1, 0, -1, -1> const, Eigen::CwiseNullaryOp<Eigen::internal::scalar_constant_op<double>, Eigen::Matrix<double, -1, -1, 0, -1, -1> const> const>, Eigen::internal::assign_op<double, double>, Eigen::internal::Dense2Triangular, void>::run(Eigen::TriangularView<Eigen::Matrix<double, -1, -1, 0, -1, -1>, 1u>&, Eigen::CwiseBinaryOp<Eigen::internal::scalar_quotient_op<double, double>, Eigen::Matrix<double, -1, -1, 0, -1, -1> const, Eigen::CwiseNullaryOp<Eigen::internal::scalar_constant_op<double>, Eigen::Matrix<double, -1, -1, 0, -1, -1> const> const> const&, Eigen::internal::assign_op<double, double> const&)` | 40 | Complex |
| `Eigen::internal::selfadjoint_matrix_vector_product<double, long, 0, 1, false, false, 0>::run(long, double const*, long, double const*, double*, double)` | 193 | Complex |
| `Eigen::internal::selfadjoint_rank2_update_selector<double, long, Eigen::Block<Eigen::Block<Eigen::Matrix<double, -1, -1, 0, -1, -1>, -1, 1, true>, -1, 1, false>, Eigen::Block<Eigen::Matrix<double, -1, 1, 0, -1, 1>, -1, 1, false>, 1>::run(double*, long, Eigen::Block<Eigen::Block<Eigen::Matrix<double, -1, -1, 0, -1, -1>, -1, 1, true>, -1, 1, false> const&, Eigen::Block<Eigen::Matrix<double, -1, 1, 0, -1, 1>, -1, 1, false> const&, double const&)` | 93 | Complex |
| `Eigen::Matrix<double, -1, -1, 0, -1, -1>& Eigen::PlainObjectBase<Eigen::Matrix<double, -1, -1, 0, -1, -1>>::operator=<Eigen::HouseholderSequence<Eigen::Matrix<double, -1, -1, 0, -1, -1>, Eigen::Matrix<double, -1, 1, 0, -1, 1>, 1>>(Eigen::EigenBase<Eigen::HouseholderSequence<Eigen::Matrix<double, -1, -1, 0, -1, -1>, Eigen::Matrix<double, -1, 1, 0, -1, 1>, 1>> const&)` | 46 | Complex |
| `Eigen::JacobiRotation<double>::makeGivens(double const&, double const&, double*, Eigen::internal::false_type)` | 63 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `Eigen::internal::gebp_kernel<double, double, long, Eigen::internal::blas_data_mapper<double, long, 0, 0, 1>, 6, 4, false, false>::operator()(Eigen::internal::blas_data_mapper<double, long, 0, 0, 1> const&, double const*, double const*, long, long, long, double, long, long, long, long)`

- **符号原名**：`__ZN5Eigen8internal11gebp_kernelIddlNS0_16blas_data_mapperIdlLi0ELi0ELi1EEELi6ELi4ELb0ELb0EEclERKS3_PKdS8_llldllll`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：880 行

```asm
00000000001659a8	sub	sp, sp, #0x120
00000000001659ac	stp	x28, x27, [sp, #0xc0]
00000000001659b0	stp	x26, x25, [sp, #0xd0]
00000000001659b4	stp	x24, x23, [sp, #0xe0]
00000000001659b8	stp	x22, x21, [sp, #0xf0]
00000000001659bc	stp	x20, x19, [sp, #0x100]
00000000001659c0	stp	x29, x30, [sp, #0x110]
00000000001659c4	add	x29, sp, #0x110
00000000001659c8	mov	x19, x6
00000000001659cc	mov	x20, x5
00000000001659d0	mov	x21, x4
00000000001659d4	mov	x25, x3
00000000001659d8	mov	x22, x2
00000000001659dc	mov	x23, x1
00000000001659e0	ldp	x6, x5, [x29, #0x18]
00000000001659e4	ldr	x8, [x29, #0x10]
00000000001659e8	cmn	x7, #0x1
00000000001659ec	csel	x24, x20, x7, eq
00000000001659f0	cmn	x8, #0x1
00000000001659f4	csel	x26, x20, x8, eq
00000000001659f8	add	x8, x19, #0x3
00000000001659fc	cmp	x19, #0x0
0000000000165a00	csel	x8, x8, x19, lt
0000000000165a04	str	x8, [sp, #0x40]
0000000000165a08	and	x28, x8, #0xfffffffffffffffc
0000000000165a0c	mov	x8, #-0x5555555555555556
0000000000165a10	movk	x8, #0xaaab
0000000000165a14	movk	x8, #0x2aaa, lsl #48
0000000000165a18	smulh	x8, x4, x8
0000000000165a1c	add	x8, x8, x8, lsr #63
0000000000165a20	add	x8, x8, x8, lsl #1
0000000000165a24	lsl	x8, x8, #1
0000000000165a28	sub	w9, w21, w8
0000000000165a2c	sxtb	w10, w9
0000000000165a30	str	w10, [sp, #0x6c]
0000000000165a34	ubfx	w10, w10, #13, #2
0000000000165a38	add	w9, w9, w10
0000000000165a3c	sbfx	w9, w9, #2, #6
0000000000165a40	add	x10, x8, w9, sxtw #2
0000000000165a44	sub	x9, x4, x10
0000000000165a48	cmp	x9, #0x0
0000000000165a4c	cinc	x9, x9, lt
0000000000165a50	and	x9, x9, #0xfffffffffffffffe
0000000000165a54	str	x10, [sp, #0x78]
0000000000165a58	add	x10, x9, x10
0000000000165a5c	sub	x9, x4, x10
0000000000165a60	cmp	x9, #0x0
0000000000165a64	cinc	x9, x9, lt
0000000000165a68	and	x9, x9, #0xfffffffffffffffe
0000000000165a6c	str	x10, [sp, #0x70]
0000000000165a70	add	x9, x9, x10
0000000000165a74	str	x9, [sp, #0x58]
0000000000165a78	sub	x9, x4, x9
0000000000165a7c	cmp	x9, #0x0
0000000000165a80	cinc	x9, x9, lt
0000000000165a84	and	x9, x9, #0xfffffffffffffffe
0000000000165a88	str	x9, [sp, #0x48]
0000000000165a8c	and	x9, x20, #0xfffffffffffffff8
0000000000165a90	lsl	x10, x20, #5
0000000000165a94	str	x10, [sp, #0x60]
0000000000165a98	mov	w10, #0x3f40
0000000000165a9c	sub	x11, x10, x20, lsl #5
0000000000165aa0	add	x10, x20, x20, lsl #1
0000000000165aa4	lsl	x10, x10, #4
0000000000165aa8	str	x11, [sp, #0x50]
0000000000165aac	udiv	x10, x11, x10
0000000000165ab0	cmp	x10, #0x1
0000000000165ab4	csinc	x10, x10, xzr, gt
0000000000165ab8	cmp	x8, #0x1
0000000000165abc	stur	x6, [x29, #-0x80]
0000000000165ac0	str	x5, [sp, #0x88]
0000000000165ac4	b.lt	0x1660c8
0000000000165ac8	mov	x2, #0x0
0000000000165acc	add	x10, x10, x10, lsl #1
0000000000165ad0	lsl	x10, x10, #1
0000000000165ad4	str	x10, [sp, #0x80]
0000000000165ad8	add	x10, x6, x6, lsl #1
0000000000165adc	lsl	x17, x10, #1
0000000000165ae0	sub	x0, x20, x9
0000000000165ae4	lsl	x10, x5, #2
0000000000165ae8	stur	x10, [x29, #-0x70]
0000000000165aec	ldr	x10, [sp, #0x80]
0000000000165af0	add	x10, x2, x10
0000000000165af4	cmp	x8, x10
0000000000165af8	stur	x10, [x29, #-0x78]
0000000000165afc	csel	x3, x8, x10, lt
0000000000165b00	cmp	x19, #0x4
0000000000165b04	b.lt	0x165f08
0000000000165b08	mov	x6, #0x0
0000000000165b0c	cmp	x2, x3
0000000000165b10	b.ge	0x165efc
0000000000165b14	orr	x7, x6, #0x1
0000000000165b18	orr	x30, x6, #0x2
0000000000165b1c	orr	x11, x6, #0x3
0000000000165b20	ldur	x10, [x29, #-0x70]
0000000000165b24	madd	x10, x6, x26, x10
0000000000165b28	add	x10, x25, x10, lsl #3
0000000000165b2c	mov	x16, x2
0000000000165b30	madd	x12, x16, x24, x17
0000000000165b34	add	x4, x22, x12, lsl #3
0000000000165b38	prfm	pldl1keep, [x4]
0000000000165b3c	ldp	x14, x1, [x23]
0000000000165b40	madd	x12, x1, x6, x16
0000000000165b44	add	x15, x14, x12, lsl #3
0000000000165b48	madd	x12, x1, x7, x16
0000000000165b4c	add	x13, x14, x12, lsl #3
0000000000165b50	madd	x12, x1, x30, x16
0000000000165b54	add	x12, x14, x12, lsl #3
0000000000165b58	madd	x1, x1, x11, x16
0000000000165b5c	add	x5, x14, x1, lsl #3
0000000000165b60	prfm	pldl1keep, [x15]
0000000000165b64	prfm	pldl1keep, [x13]
0000000000165b68	prfm	pldl1keep, [x12]
0000000000165b6c	prfm	pldl1keep, [x5]
0000000000165b70	prfm	pldl1keep, [x10]
0000000000165b74	cmp	x9, #0x1
0000000000165b78	b.lt	0x165df0
0000000000165b7c	mov	x1, #0x0
0000000000165b80	movi.2d	v17, #0000000000000000
0000000000165b84	movi.2d	v16, #0000000000000000
0000000000165b88	mov	x14, x10
0000000000165b8c	movi.2d	v5, #0000000000000000
0000000000165b90	movi.2d	v2, #0000000000000000
0000000000165b94	movi.2d	v19, #0000000000000000
0000000000165b98	movi.2d	v7, #0000000000000000
0000000000165b9c	movi.2d	v4, #0000000000000000
0000000000165ba0	movi.2d	v1, #0000000000000000
0000000000165ba4	movi.2d	v18, #0000000000000000
0000000000165ba8	movi.2d	v6, #0000000000000000
0000000000165bac	movi.2d	v3, #0000000000000000
0000000000165bb0	movi.2d	v25, #0000000000000000
0000000000165bb4	prfm	pldl1keep, [x14]
0000000000165bb8	add	x27, x4, #0x100
0000000000165bbc	prfm	pldl1keep, [x27]
0000000000165bc0	ldp	q20, q21, [x4]
0000000000165bc4	ldp	q22, q23, [x14]
0000000000165bc8	fmla.2d	v17, v20, v22[0]
0000000000165bcc	fmla.2d	v19, v21, v22[0]
0000000000165bd0	ldr	q24, [x4, #0x20]
0000000000165bd4	fmla.2d	v18, v24, v22[0]
0000000000165bd8	fmla.2d	v16, v20, v22[1]
0000000000165bdc	fmla.2d	v7, v21, v22[1]
0000000000165be0	fmla.2d	v6, v24, v22[1]
0000000000165be4	fmla.2d	v5, v20, v23[0]
0000000000165be8	fmla.2d	v4, v21, v23[0]
0000000000165bec	fmla.2d	v3, v24, v23[0]
0000000000165bf0	fmla.2d	v2, v20, v23[1]
0000000000165bf4	fmla.2d	v1, v21, v23[1]
0000000000165bf8	fmla.2d	v25, v24, v23[1]
0000000000165bfc	add	x27, x4, #0x130
0000000000165c00	prfm	pldl1keep, [x27]
0000000000165c04	ldp	q20, q21, [x4, #0x30]
0000000000165c08	ldr	q22, [x4, #0x50]
0000000000165c0c	ldp	q23, q24, [x14, #0x20]
0000000000165c10	fmla.2d	v17, v20, v23[0]
0000000000165c14	fmla.2d	v19, v21, v23[0]
0000000000165c18	fmla.2d	v18, v22, v23[0]
0000000000165c1c	fmla.2d	v16, v20, v23[1]
0000000000165c20	fmla.2d	v7, v21, v23[1]
0000000000165c24	fmla.2d	v6, v22, v23[1]
0000000000165c28	fmla.2d	v5, v20, v24[0]
0000000000165c2c	fmla.2d	v4, v21, v24[0]
0000000000165c30	fmla.2d	v3, v22, v24[0]
0000000000165c34	fmla.2d	v2, v20, v24[1]
0000000000165c38	fmla.2d	v1, v21, v24[1]
0000000000165c3c	fmla.2d	v25, v22, v24[1]
0000000000165c40	add	x27, x4, #0x160
0000000000165c44	prfm	pldl1keep, [x27]
0000000000165c48	ldp	q20, q21, [x4, #0x60]
0000000000165c4c	ldr	q22, [x4, #0x80]
0000000000165c50	ldp	q23, q24, [x14, #0x40]
0000000000165c54	fmla.2d	v17, v20, v23[0]
0000000000165c58	fmla.2d	v19, v21, v23[0]
0000000000165c5c	fmla.2d	v18, v22, v23[0]
0000000000165c60	fmla.2d	v16, v20, v23[1]
0000000000165c64	fmla.2d	v7, v21, v23[1]
0000000000165c68	fmla.2d	v6, v22, v23[1]
0000000000165c6c	fmla.2d	v5, v20, v24[0]
0000000000165c70	fmla.2d	v4, v21, v24[0]
0000000000165c74	fmla.2d	v3, v22, v24[0]
0000000000165c78	fmla.2d	v2, v20, v24[1]
0000000000165c7c	fmla.2d	v1, v21, v24[1]
0000000000165c80	fmla.2d	v25, v22, v24[1]
0000000000165c84	add	x27, x4, #0x190
0000000000165c88	prfm	pldl1keep, [x27]
0000000000165c8c	ldp	q20, q21, [x4, #0x90]
0000000000165c90	ldr	q22, [x4, #0xb0]
0000000000165c94	ldp	q23, q24, [x14, #0x60]
0000000000165c98	fmla.2d	v17, v20, v23[0]
0000000000165c9c	fmla.2d	v19, v21, v23[0]
0000000000165ca0	fmla.2d	v18, v22, v23[0]
0000000000165ca4	fmla.2d	v16, v20, v23[1]
0000000000165ca8	fmla.2d	v7, v21, v23[1]
0000000000165cac	fmla.2d	v6, v22, v23[1]
0000000000165cb0	fmla.2d	v5, v20, v24[0]
0000000000165cb4	fmla.2d	v4, v21, v24[0]
0000000000165cb8	fmla.2d	v3, v22, v24[0]
0000000000165cbc	fmla.2d	v2, v20, v24[1]
0000000000165cc0	fmla.2d	v1, v21, v24[1]
0000000000165cc4	fmla.2d	v25, v22, v24[1]
0000000000165cc8	add	x27, x4, #0x1c0
0000000000165ccc	prfm	pldl1keep, [x27]
0000000000165cd0	ldp	q20, q21, [x4, #0xc0]
0000000000165cd4	ldr	q22, [x4, #0xe0]
0000000000165cd8	ldp	q23, q24, [x14, #0x80]
0000000000165cdc	fmla.2d	v17, v20, v23[0]
0000000000165ce0	fmla.2d	v19, v21, v23[0]
0000000000165ce4	fmla.2d	v18, v22, v23[0]
0000000000165ce8	fmla.2d	v16, v20, v23[1]
0000000000165cec	fmla.2d	v7, v21, v23[1]
0000000000165cf0	fmla.2d	v6, v22, v23[1]
0000000000165cf4	fmla.2d	v5, v20, v24[0]
0000000000165cf8	fmla.2d	v4, v21, v24[0]
0000000000165cfc	fmla.2d	v3, v22, v24[0]
0000000000165d00	fmla.2d	v2, v20, v24[1]
0000000000165d04	fmla.2d	v1, v21, v24[1]
0000000000165d08	fmla.2d	v25, v22, v24[1]
0000000000165d0c	add	x27, x4, #0x1f0
0000000000165d10	prfm	pldl1keep, [x27]
0000000000165d14	ldp	q20, q21, [x4, #0xf0]
0000000000165d18	ldr	q22, [x4, #0x110]
0000000000165d1c	ldp	q23, q24, [x14, #0xa0]
0000000000165d20	fmla.2d	v17, v20, v23[0]
0000000000165d24	fmla.2d	v19, v21, v23[0]
0000000000165d28	fmla.2d	v18, v22, v23[0]
0000000000165d2c	fmla.2d	v16, v20, v23[1]
0000000000165d30	fmla.2d	v7, v21, v23[1]
0000000000165d34	fmla.2d	v6, v22, v23[1]
0000000000165d38	fmla.2d	v5, v20, v24[0]
0000000000165d3c	fmla.2d	v4, v21, v24[0]
0000000000165d40	fmla.2d	v3, v22, v24[0]
0000000000165d44	fmla.2d	v2, v20, v24[1]
0000000000165d48	fmla.2d	v1, v21, v24[1]
0000000000165d4c	fmla.2d	v25, v22, v24[1]
0000000000165d50	add	x27, x4, #0x220
0000000000165d54	prfm	pldl1keep, [x27]
0000000000165d58	ldp	q20, q21, [x4, #0x120]
0000000000165d5c	ldr	q22, [x4, #0x140]
0000000000165d60	ldp	q23, q24, [x14, #0xc0]
0000000000165d64	fmla.2d	v17, v20, v23[0]
0000000000165d68	fmla.2d	v19, v21, v23[0]
0000000000165d6c	fmla.2d	v18, v22, v23[0]
0000000000165d70	fmla.2d	v16, v20, v23[1]
0000000000165d74	fmla.2d	v7, v21, v23[1]
0000000000165d78	fmla.2d	v6, v22, v23[1]
0000000000165d7c	fmla.2d	v5, v20, v24[0]
0000000000165d80	fmla.2d	v4, v21, v24[0]
0000000000165d84	fmla.2d	v3, v22, v24[0]
0000000000165d88	fmla.2d	v2, v20, v24[1]
0000000000165d8c	fmla.2d	v1, v21, v24[1]
; ... (truncated 630 instructions)
```

### `Eigen::JacobiSVD<Eigen::Matrix<double, -1, -1, 0, -1, -1>, 2>::compute(Eigen::Matrix<double, -1, -1, 0, -1, -1> const&, unsigned int)`

- **符号原名**：`__ZN5Eigen9JacobiSVDINS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEELi2EE7computeERKS2_j`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：776 行

```asm
000000000015e03c	sub	sp, sp, #0x130
000000000015e040	stp	d9, d8, [sp, #0xd0]
000000000015e044	stp	x28, x27, [sp, #0xe0]
000000000015e048	stp	x24, x23, [sp, #0xf0]
000000000015e04c	stp	x22, x21, [sp, #0x100]
000000000015e050	stp	x20, x19, [sp, #0x110]
000000000015e054	stp	x29, x30, [sp, #0x120]
000000000015e058	add	x29, sp, #0x120
000000000015e05c	mov	x3, x2
000000000015e060	mov	x21, x1
000000000015e064	mov	x19, x0
000000000015e068	ldr	x1, [x1, #0x8]
000000000015e06c	ldr	x2, [x21, #0x10]
000000000015e070	bl	__ZN5Eigen9JacobiSVDINS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEELi2EE8allocateEllj
000000000015e074	stur	x21, [x29, #-0x88]
000000000015e078	ldp	x8, x9, [x21]
000000000015e07c	stp	x8, x9, [sp, #0x40]
000000000015e080	add	x0, sp, #0x40
000000000015e084	add	x1, sp, #0x30
000000000015e088	sub	x2, x29, #0x88
000000000015e08c	bl	__ZN5Eigen8internal10redux_implINS0_13scalar_max_opIddEENS0_15redux_evaluatorINS_12CwiseUnaryOpINS0_13scalar_abs_opIdEEKNS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEEEEEELi3ELi0EE3runISB_EEdRKSC_RKS3_RKT_
000000000015e090	fcmp	d0, #0.0
000000000015e094	fmov	d1, #1.00000000
000000000015e098	fcsel	d2, d1, d0, eq
000000000015e09c	ldp	x8, x9, [x19, #0x58]
000000000015e0a0	adrp	x22, 2042 ; 0x958000
000000000015e0a4	cmp	x8, x9
000000000015e0a8	str	q2, [sp]
000000000015e0ac	b.ne	0x15e45c
000000000015e0b0	add	x8, x19, #0x68
000000000015e0b4	ldp	x9, x10, [x21]
000000000015e0b8	str	x9, [sp, #0x40]
000000000015e0bc	ld1r.2d	{ v0 }, [x8]
000000000015e0c0	stur	q0, [sp, #0x48]
000000000015e0c4	stp	x21, xzr, [sp, #0x58]
000000000015e0c8	stp	xzr, x10, [sp, #0x68]
000000000015e0cc	stur	q0, [sp, #0x78]
000000000015e0d0	str	d2, [sp, #0x88]
000000000015e0d4	add	x0, x19, #0x78
000000000015e0d8	add	x1, sp, #0x40
000000000015e0dc	sub	x2, x29, #0x88
000000000015e0e0	bl	__ZN5Eigen8internal26call_dense_assignment_loopINS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEENS_13CwiseBinaryOpINS0_18scalar_quotient_opIddEEKNS_5BlockIKS3_Lin1ELin1ELb0EEEKNS_14CwiseNullaryOpINS0_18scalar_constant_opIdEES8_EEEENS0_9assign_opIddEEEEvRT_RKT0_RKT1_
000000000015e0e4	ldrb	w8, [x19, #0x43]
000000000015e0e8	cbz	w8, 0x15e1c0
000000000015e0ec	ldr	x2, [x19, #0x58]
000000000015e0f0	cbz	x2, 0x15e104
000000000015e0f4	mov	x8, #0x7fffffffffffffff
000000000015e0f8	sdiv	x8, x8, x2
000000000015e0fc	cmp	x8, x2
000000000015e100	b.lt	0x15ec3c
000000000015e104	mul	x1, x2, x2
000000000015e108	mov	x0, x19
000000000015e10c	mov	x3, x2
000000000015e110	bl	__ZN5Eigen12DenseStorageIdLin1ELin1ELin1ELi0EE6resizeElll
000000000015e114	ldr	x8, [x19, #0x10]
000000000015e118	cmp	x8, #0x1
000000000015e11c	b.lt	0x15e1c0
000000000015e120	mov	x9, #0x0
000000000015e124	ldp	x12, x10, [x19]
000000000015e128	add	x11, x10, #0x1
000000000015e12c	and	x11, x11, #0xfffffffffffffffe
000000000015e130	sub	x13, x10, #0x1
000000000015e134	dup.2d	v0, x13
000000000015e138	add	x12, x12, #0x8
000000000015e13c	lsl	x13, x10, #3
000000000015e140	ldr	q1, [x22, #0x5c0]
000000000015e144	movi	d2, #0000000000000000
000000000015e148	fmov	d3, #1.00000000
000000000015e14c	mov	w14, #0x2
000000000015e150	dup.2d	v4, x14
000000000015e154	cmp	x10, #0x1
000000000015e158	b.lt	0x15e1b0
000000000015e15c	mov	x14, #0x0
000000000015e160	sub	x15, x9, #0x1
000000000015e164	mov	x16, x12
000000000015e168	mov.16b	v5, v1
000000000015e16c	cmhs.2d	v6, v0, v5
000000000015e170	xtn.2s	v6, v6
000000000015e174	fmov	w17, s6
000000000015e178	tbz	w17, #0x0, 0x15e188
000000000015e17c	cmp	x9, x14
000000000015e180	fcsel	d7, d3, d2, eq
000000000015e184	stur	d7, [x16, #-0x8]
000000000015e188	mov.s	w17, v6[1]
000000000015e18c	tbz	w17, #0x0, 0x15e19c
000000000015e190	cmp	x15, x14
000000000015e194	fcsel	d6, d3, d2, eq
000000000015e198	str	d6, [x16]
000000000015e19c	add	x14, x14, #0x2
000000000015e1a0	add.2d	v5, v5, v4
000000000015e1a4	add	x16, x16, #0x10
000000000015e1a8	cmp	x11, x14
000000000015e1ac	b.ne	0x15e16c
000000000015e1b0	add	x9, x9, #0x1
000000000015e1b4	add	x12, x12, x13
000000000015e1b8	cmp	x9, x8
000000000015e1bc	b.ne	0x15e154
000000000015e1c0	ldrb	w8, [x19, #0x44]
000000000015e1c4	cbz	w8, 0x15e2a0
000000000015e1c8	ldr	x2, [x19, #0x58]
000000000015e1cc	ldr	x3, [x19, #0x68]
000000000015e1d0	cbz	x2, 0x15e1e8
000000000015e1d4	cbz	x3, 0x15e1e8
000000000015e1d8	mov	x8, #0x7fffffffffffffff
000000000015e1dc	sdiv	x8, x8, x3
000000000015e1e0	cmp	x8, x2
000000000015e1e4	b.lt	0x15ec3c
000000000015e1e8	mul	x1, x3, x2
000000000015e1ec	mov	x0, x19
000000000015e1f0	bl	__ZN5Eigen12DenseStorageIdLin1ELin1ELin1ELi0EE6resizeElll
000000000015e1f4	ldr	x8, [x19, #0x10]
000000000015e1f8	cmp	x8, #0x1
000000000015e1fc	b.lt	0x15e2a0
000000000015e200	mov	x9, #0x0
000000000015e204	ldp	x12, x10, [x19]
000000000015e208	add	x11, x10, #0x1
000000000015e20c	and	x11, x11, #0xfffffffffffffffe
000000000015e210	sub	x13, x10, #0x1
000000000015e214	dup.2d	v0, x13
000000000015e218	add	x12, x12, #0x8
000000000015e21c	lsl	x13, x10, #3
000000000015e220	ldr	q1, [x22, #0x5c0]
000000000015e224	movi	d2, #0000000000000000
000000000015e228	fmov	d3, #1.00000000
000000000015e22c	mov	w14, #0x2
000000000015e230	dup.2d	v4, x14
000000000015e234	cmp	x10, #0x1
000000000015e238	b.lt	0x15e290
000000000015e23c	mov	x14, #0x0
000000000015e240	sub	x15, x9, #0x1
000000000015e244	mov	x16, x12
000000000015e248	mov.16b	v5, v1
000000000015e24c	cmhs.2d	v6, v0, v5
000000000015e250	xtn.2s	v6, v6
000000000015e254	fmov	w17, s6
000000000015e258	tbz	w17, #0x0, 0x15e268
000000000015e25c	cmp	x9, x14
000000000015e260	fcsel	d7, d3, d2, eq
000000000015e264	stur	d7, [x16, #-0x8]
000000000015e268	mov.s	w17, v6[1]
000000000015e26c	tbz	w17, #0x0, 0x15e27c
000000000015e270	cmp	x15, x14
000000000015e274	fcsel	d6, d3, d2, eq
000000000015e278	str	d6, [x16]
000000000015e27c	add	x14, x14, #0x2
000000000015e280	add.2d	v5, v5, v4
000000000015e284	add	x16, x16, #0x10
000000000015e288	cmp	x11, x14
000000000015e28c	b.ne	0x15e24c
000000000015e290	add	x9, x9, #0x1
000000000015e294	add	x12, x12, x13
000000000015e298	cmp	x9, x8
000000000015e29c	b.ne	0x15e234
000000000015e2a0	ldrb	w8, [x19, #0x45]
000000000015e2a4	cbz	w8, 0x15e37c
000000000015e2a8	ldr	x2, [x19, #0x60]
000000000015e2ac	cbz	x2, 0x15e2c0
000000000015e2b0	mov	x8, #0x7fffffffffffffff
000000000015e2b4	sdiv	x8, x8, x2
000000000015e2b8	cmp	x8, x2
000000000015e2bc	b.lt	0x15ec3c
000000000015e2c0	add	x0, x19, #0x18
000000000015e2c4	mul	x1, x2, x2
000000000015e2c8	mov	x3, x2
000000000015e2cc	bl	__ZN5Eigen12DenseStorageIdLin1ELin1ELin1ELi0EE6resizeElll
000000000015e2d0	ldr	x8, [x19, #0x28]
000000000015e2d4	cmp	x8, #0x1
000000000015e2d8	b.lt	0x15e37c
000000000015e2dc	mov	x9, #0x0
000000000015e2e0	ldp	x12, x10, [x19, #0x18]
000000000015e2e4	add	x11, x10, #0x1
000000000015e2e8	and	x11, x11, #0xfffffffffffffffe
000000000015e2ec	sub	x13, x10, #0x1
000000000015e2f0	dup.2d	v0, x13
000000000015e2f4	add	x12, x12, #0x8
000000000015e2f8	lsl	x13, x10, #3
000000000015e2fc	ldr	q1, [x22, #0x5c0]
000000000015e300	movi	d2, #0000000000000000
000000000015e304	fmov	d3, #1.00000000
000000000015e308	mov	w14, #0x2
000000000015e30c	dup.2d	v4, x14
000000000015e310	cmp	x10, #0x1
000000000015e314	b.lt	0x15e36c
000000000015e318	mov	x14, #0x0
000000000015e31c	sub	x15, x9, #0x1
000000000015e320	mov	x16, x12
000000000015e324	mov.16b	v5, v1
000000000015e328	cmhs.2d	v6, v0, v5
000000000015e32c	xtn.2s	v6, v6
000000000015e330	fmov	w17, s6
000000000015e334	tbz	w17, #0x0, 0x15e344
000000000015e338	cmp	x9, x14
000000000015e33c	fcsel	d7, d3, d2, eq
000000000015e340	stur	d7, [x16, #-0x8]
000000000015e344	mov.s	w17, v6[1]
000000000015e348	tbz	w17, #0x0, 0x15e358
000000000015e34c	cmp	x15, x14
000000000015e350	fcsel	d6, d3, d2, eq
000000000015e354	str	d6, [x16]
000000000015e358	add	x14, x14, #0x2
000000000015e35c	add.2d	v5, v5, v4
000000000015e360	add	x16, x16, #0x10
000000000015e364	cmp	x11, x14
000000000015e368	b.ne	0x15e328
000000000015e36c	add	x9, x9, #0x1
000000000015e370	add	x12, x12, x13
000000000015e374	cmp	x9, x8
000000000015e378	b.ne	0x15e310
000000000015e37c	ldrb	w8, [x19, #0x46]
000000000015e380	cbz	w8, 0x15e540
000000000015e384	ldp	x2, x3, [x19, #0x60]
000000000015e388	cbz	x2, 0x15e3a0
000000000015e38c	cbz	x3, 0x15e3a0
000000000015e390	mov	x8, #0x7fffffffffffffff
000000000015e394	sdiv	x8, x8, x3
000000000015e398	cmp	x8, x2
000000000015e39c	b.lt	0x15ec3c
000000000015e3a0	add	x0, x19, #0x18
000000000015e3a4	mul	x1, x3, x2
000000000015e3a8	bl	__ZN5Eigen12DenseStorageIdLin1ELin1ELin1ELi0EE6resizeElll
000000000015e3ac	ldr	x8, [x19, #0x28]
000000000015e3b0	cmp	x8, #0x1
000000000015e3b4	b.lt	0x15e540
000000000015e3b8	mov	x9, #0x0
000000000015e3bc	ldp	x12, x10, [x19, #0x18]
000000000015e3c0	add	x11, x10, #0x1
000000000015e3c4	and	x11, x11, #0xfffffffffffffffe
000000000015e3c8	sub	x13, x10, #0x1
000000000015e3cc	dup.2d	v0, x13
000000000015e3d0	add	x12, x12, #0x8
000000000015e3d4	lsl	x13, x10, #3
000000000015e3d8	ldr	q1, [x22, #0x5c0]
000000000015e3dc	movi	d2, #0000000000000000
000000000015e3e0	fmov	d3, #1.00000000
000000000015e3e4	mov	w14, #0x2
000000000015e3e8	dup.2d	v4, x14
000000000015e3ec	cmp	x10, #0x1
000000000015e3f0	b.lt	0x15e448
000000000015e3f4	mov	x14, #0x0
000000000015e3f8	sub	x15, x9, #0x1
000000000015e3fc	mov	x16, x12
000000000015e400	mov.16b	v5, v1
000000000015e404	cmhs.2d	v6, v0, v5
000000000015e408	xtn.2s	v6, v6
000000000015e40c	fmov	w17, s6
000000000015e410	tbz	w17, #0x0, 0x15e420
000000000015e414	cmp	x9, x14
000000000015e418	fcsel	d7, d3, d2, eq
000000000015e41c	stur	d7, [x16, #-0x8]
000000000015e420	mov.s	w17, v6[1]
; ... (truncated 526 instructions)
```

### `Eigen::internal::product_triangular_matrix_matrix<double, long, 1, true, 0, false, 0, false, 0, 1, 0>::run(long, long, long, double const*, long, double const*, long, double*, long, long, double const&, Eigen::internal::level3_blocking<double, double>&)`

- **符号原名**：`__ZN5Eigen8internal32product_triangular_matrix_matrixIdlLi1ELb1ELi0ELb0ELi0ELb0ELi0ELi1ELi0EE3runElllPKdlS4_lPdllRS3_RNS0_15level3_blockingIddEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：468 行

```asm
0000000000167c58	stp	x28, x27, [sp, #-0x60]!
0000000000167c5c	stp	x26, x25, [sp, #0x10]
0000000000167c60	stp	x24, x23, [sp, #0x20]
0000000000167c64	stp	x22, x21, [sp, #0x30]
0000000000167c68	stp	x20, x19, [sp, #0x40]
0000000000167c6c	stp	x29, x30, [sp, #0x50]
0000000000167c70	add	x29, sp, #0x50
0000000000167c74	sub	sp, sp, #0x610
0000000000167c78	mov	x19, sp
0000000000167c7c	stp	x5, x6, [x19, #0x40]
0000000000167c80	str	x4, [x19, #0xd0]
0000000000167c84	str	x3, [x19, #0x88]
0000000000167c88	str	x1, [x19, #0x118]
0000000000167c8c	ldr	x20, [x29, #0x28]
0000000000167c90	adrp	x8, 2109 ; 0x9a4000
0000000000167c94	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000167c98	ldr	x8, [x8]
0000000000167c9c	stur	x8, [x29, #-0x68]
0000000000167ca0	cmp	x2, x0
0000000000167ca4	csel	x22, x2, x0, lt
0000000000167ca8	ldr	x24, [x20, #0x20]
0000000000167cac	ldr	x8, [x20, #0x10]
0000000000167cb0	cmp	x8, x0
0000000000167cb4	str	x8, [x19, #0xb0]
0000000000167cb8	csel	x10, x8, x0, lt
0000000000167cbc	cmp	x10, x24
0000000000167cc0	csel	x8, x10, x24, lt
0000000000167cc4	mov	w9, #0xc
0000000000167cc8	cmp	x8, #0xc
0000000000167ccc	csel	x9, x8, x9, lt
0000000000167cd0	str	x10, [x19, #0x98]
0000000000167cd4	mul	x21, x10, x24
0000000000167cd8	lsr	x8, x21, #61
0000000000167cdc	cbnz	x8, 0x1682dc
0000000000167ce0	mov	x28, x7
0000000000167ce4	mov	x23, x0
0000000000167ce8	ldr	x8, [x20]
0000000000167cec	str	x9, [x19, #0xc0]
0000000000167cf0	str	x8, [x19, #0xe0]
0000000000167cf4	cbz	x8, 0x167d00
0000000000167cf8	str	xzr, [x19, #0x10]
0000000000167cfc	b	0x167d54
0000000000167d00	lsl	x0, x21, #3
0000000000167d04	cmp	x21, #0x4, lsl #12
0000000000167d08	b.hi	0x167d44
0000000000167d0c	add	x9, x0, #0xf
0000000000167d10	adrp	x16, 2109 ; 0x9a4000
0000000000167d14	ldr	x16, [x16, #0xb50] ; literal pool symbol address: ___chkstk_darwin
0000000000167d18	blr	x16
0000000000167d1c	mov	x8, sp
0000000000167d20	add	x9, x0, #0x1e
0000000000167d24	and	x9, x9, #0xfffffffffffffff0
0000000000167d28	sub	x8, x8, x9
0000000000167d2c	mov	sp, x8
0000000000167d30	add	x8, x8, #0xf
0000000000167d34	and	x8, x8, #0xfffffffffffffff0
0000000000167d38	str	x8, [x19, #0x10]
0000000000167d3c	str	x8, [x19, #0xe0]
0000000000167d40	b	0x167d54
0000000000167d44	bl	0x889664 ; symbol stub for: _malloc
0000000000167d48	str	x0, [x19, #0xe0]
0000000000167d4c	str	x0, [x19, #0x10]
0000000000167d50	cbz	x0, 0x1682dc
0000000000167d54	ldr	x8, [x19, #0x118]
0000000000167d58	mul	x25, x24, x8
0000000000167d5c	lsr	x8, x25, #61
0000000000167d60	cbnz	x8, 0x1682fc
0000000000167d64	ldr	x8, [x20, #0x8]
0000000000167d68	str	x8, [x19, #0x110]
0000000000167d6c	str	x21, [x19, #0x20]
0000000000167d70	cbz	x8, 0x167d7c
0000000000167d74	str	xzr, [x19, #0x8]
0000000000167d78	b	0x167dd0
0000000000167d7c	lsl	x0, x25, #3
0000000000167d80	cmp	x25, #0x4, lsl #12
0000000000167d84	b.hi	0x167dc0
0000000000167d88	add	x9, x0, #0xf
0000000000167d8c	adrp	x16, 2109 ; 0x9a4000
0000000000167d90	ldr	x16, [x16, #0xb50] ; literal pool symbol address: ___chkstk_darwin
0000000000167d94	blr	x16
0000000000167d98	mov	x8, sp
0000000000167d9c	add	x9, x0, #0x1e
0000000000167da0	and	x9, x9, #0xfffffffffffffff0
0000000000167da4	sub	x8, x8, x9
0000000000167da8	mov	sp, x8
0000000000167dac	add	x8, x8, #0xf
0000000000167db0	and	x8, x8, #0xfffffffffffffff0
0000000000167db4	str	x8, [x19, #0x8]
0000000000167db8	str	x8, [x19, #0x110]
0000000000167dbc	b	0x167dd0
0000000000167dc0	bl	0x889664 ; symbol stub for: _malloc
0000000000167dc4	str	x0, [x19, #0x110]
0000000000167dc8	str	x0, [x19, #0x8]
0000000000167dcc	cbz	x0, 0x168324
0000000000167dd0	str	x25, [x19, #0x18]
0000000000167dd4	add	x8, x19, #0x130
0000000000167dd8	add	x9, x19, #0x130
0000000000167ddc	stp	x9, xzr, [x29, #-0x80]
0000000000167de0	sub	x10, x29, #0x80
0000000000167de4	sub	x11, x29, #0x78
0000000000167de8	stp	x10, x11, [x29, #-0xa0]
0000000000167dec	sub	x10, x29, #0xa8
0000000000167df0	stp	x10, x9, [x29, #-0x90]
0000000000167df4	movi.2d	v0, #0000000000000000
0000000000167df8	stp	q0, q0, [x19, #0x130]
0000000000167dfc	stp	q0, q0, [x19, #0x150]
0000000000167e00	stp	q0, q0, [x19, #0x170]
0000000000167e04	stp	q0, q0, [x19, #0x190]
0000000000167e08	stp	q0, q0, [x8, #0x80]
0000000000167e0c	stp	q0, q0, [x8, #0xa0]
0000000000167e10	stp	q0, q0, [x8, #0xc0]
0000000000167e14	stp	q0, q0, [x8, #0xe0]
0000000000167e18	stp	q0, q0, [x8, #0x100]
0000000000167e1c	stp	q0, q0, [x8, #0x120]
0000000000167e20	str	q0, [x8, #0x140]
0000000000167e24	sub	x0, x29, #0xa0
0000000000167e28	bl	__ZN5Eigen8internal47copy_using_evaluator_innervec_CompleteUnrollingINS0_31generic_dense_assignment_kernelINS0_9evaluatorINS_6MatrixIdLi12ELi12ELi0ELi12ELi12EEEEENS3_INS_14CwiseNullaryOpINS0_18scalar_constant_opIdEES5_EEEENS0_9assign_opIddEELi0EEELi42ELi144EE3runERSE_
0000000000167e2c	mov	x8, #0x3ff0000000000000
0000000000167e30	str	x8, [x19, #0x130]
0000000000167e34	str	x8, [x19, #0x198]
0000000000167e38	str	x8, [x19, #0x200]
0000000000167e3c	str	x8, [x19, #0x268]
0000000000167e40	str	x8, [x19, #0x2d0]
0000000000167e44	str	x8, [x19, #0x338]
0000000000167e48	str	x8, [x19, #0x3a0]
0000000000167e4c	str	x8, [x19, #0x408]
0000000000167e50	str	x8, [x19, #0x470]
0000000000167e54	str	x8, [x19, #0x4d8]
0000000000167e58	str	x8, [x19, #0x540]
0000000000167e5c	str	x8, [x19, #0x5a8]
0000000000167e60	cmp	x22, #0x1
0000000000167e64	ldr	x25, [x19, #0xc0]
0000000000167e68	b.lt	0x16827c
0000000000167e6c	ldr	x10, [x19, #0xd0]
0000000000167e70	add	x8, x10, #0x1
0000000000167e74	mul	x9, x25, x8
0000000000167e78	lsl	x9, x9, #3
0000000000167e7c	str	x9, [x19, #0xa0]
0000000000167e80	lsl	x9, x10, #3
0000000000167e84	str	x9, [x19, #0x50]
0000000000167e88	add	x26, x9, #0x8
0000000000167e8c	lsl	x10, x22, #3
0000000000167e90	ldr	x9, [x19, #0x88]
0000000000167e94	add	x9, x9, x22, lsl #3
0000000000167e98	add	x9, x9, #0x8
0000000000167e9c	stp	x10, x9, [x19, #0x68]
0000000000167ea0	neg	x9, x24, lsl #3
0000000000167ea4	str	x9, [x19, #0x38]
0000000000167ea8	add	x9, x19, #0x130
0000000000167eac	orr	x9, x9, #0x8
0000000000167eb0	str	x9, [x19, #0x80]
0000000000167eb4	lsl	x8, x8, #3
0000000000167eb8	str	x8, [x19, #0x28]
0000000000167ebc	ldr	x8, [x19, #0x98]
0000000000167ec0	add	x9, x8, x22
0000000000167ec4	str	x9, [x19, #0x60]
0000000000167ec8	ldr	x9, [x29, #0x20]
0000000000167ecc	str	x9, [x19, #0x100]
0000000000167ed0	ldr	x9, [x29, #0x18]
0000000000167ed4	str	x9, [x19, #0xf8]
0000000000167ed8	neg	x9, x22
0000000000167edc	str	x9, [x19, #0x58]
0000000000167ee0	lsl	x9, x24, #3
0000000000167ee4	str	x9, [x19, #0x30]
0000000000167ee8	lsl	x8, x8, #3
0000000000167eec	str	x8, [x19, #0x90]
0000000000167ef0	str	x23, [x19, #0xd8]
0000000000167ef4	str	x24, [x19, #0xb8]
0000000000167ef8	str	x28, [x19, #0xa8]
0000000000167efc	cmp	x24, x22
0000000000167f00	csel	x8, x24, x22, lt
0000000000167f04	str	x22, [x19, #0x78]
0000000000167f08	sub	x9, x22, x8
0000000000167f0c	mov	x22, x8
0000000000167f10	ldr	x8, [x19, #0x40]
0000000000167f14	str	x9, [x19, #0xc8]
0000000000167f18	add	x10, x8, x9, lsl #3
0000000000167f1c	ldr	x8, [x19, #0x48]
0000000000167f20	stp	x10, x8, [x29, #-0xa0]
0000000000167f24	sub	x0, x29, #0xa8
0000000000167f28	sub	x2, x29, #0xa0
0000000000167f2c	ldp	x1, x4, [x19, #0x110]
0000000000167f30	mov	x3, x22
0000000000167f34	mov	x5, #0x0
0000000000167f38	mov	x6, #0x0
0000000000167f3c	bl	__ZN5Eigen8internal13gemm_pack_rhsIdlNS0_22const_blas_data_mapperIdlLi0EEELi4ELi0ELb0ELb0EEclEPdRKS3_llll
0000000000167f40	cmp	x22, #0x1
0000000000167f44	str	x22, [x19, #0x108]
0000000000167f48	b.lt	0x168158
0000000000167f4c	mov	x11, #0x0
0000000000167f50	ldr	x8, [x19, #0x50]
0000000000167f54	ldr	x10, [x19, #0xc8]
0000000000167f58	mul	x8, x8, x10
0000000000167f5c	sub	x8, x8, x22, lsl #3
0000000000167f60	ldr	x9, [x19, #0x70]
0000000000167f64	add	x21, x9, x8
0000000000167f68	ldr	x8, [x19, #0x88]
0000000000167f6c	ldr	x9, [x19, #0x28]
0000000000167f70	madd	x27, x9, x10, x8
0000000000167f74	mov	x9, x22
0000000000167f78	ldr	x8, [x19, #0xb0]
0000000000167f7c	cmp	x24, x8
0000000000167f80	csel	x8, x24, x8, lt
0000000000167f84	cmp	x8, x23
0000000000167f88	csel	x8, x8, x23, lt
0000000000167f8c	cmp	x8, x9
0000000000167f90	str	x9, [x19, #0xe8]
0000000000167f94	csel	x8, x8, x9, lt
0000000000167f98	cmp	x8, #0xc
0000000000167f9c	mov	w9, #0xc
0000000000167fa0	csel	x20, x8, x9, lt
0000000000167fa4	str	x11, [x19, #0x120]
0000000000167fa8	sub	x8, x22, x11
0000000000167fac	cmp	x25, x8
0000000000167fb0	str	x8, [x19, #0xf0]
0000000000167fb4	csel	x23, x25, x8, lt
0000000000167fb8	cmp	x23, #0x1
0000000000167fbc	b.lt	0x16800c
0000000000167fc0	mov	x22, #0x0
0000000000167fc4	mov	x28, #0x0
0000000000167fc8	lsl	x8, x20, #3
0000000000167fcc	sub	x25, x8, #0x8
0000000000167fd0	ldr	x24, [x19, #0x80]
0000000000167fd4	ldr	d0, [x27, x22]
0000000000167fd8	stur	d0, [x24, #-0x8]
0000000000167fdc	add	x28, x28, #0x1
0000000000167fe0	cmp	x28, x23
0000000000167fe4	b.ge	0x167ff8
0000000000167fe8	add	x1, x21, x22
0000000000167fec	mov	x0, x24
0000000000167ff0	mov	x2, x25
0000000000167ff4	bl	0x889688 ; symbol stub for: _memcpy
0000000000167ff8	sub	x25, x25, #0x8
0000000000167ffc	add	x22, x22, x26
0000000000168000	add	x24, x24, #0x68
0000000000168004	cmp	x20, x28
0000000000168008	b.ne	0x167fd4
000000000016800c	add	x8, x19, #0x130
0000000000168010	stur	x8, [x29, #-0xa0]
0000000000168014	mov	w8, #0xc
0000000000168018	stur	x8, [x29, #-0x98]
000000000016801c	sub	x0, x29, #0x80
0000000000168020	sub	x2, x29, #0xa0
0000000000168024	ldr	x24, [x19, #0xe0]
0000000000168028	mov	x1, x24
000000000016802c	mov	x3, x23
0000000000168030	mov	x4, x23
0000000000168034	mov	x5, #0x0
0000000000168038	mov	x6, #0x0
000000000016803c	bl	__ZN5Eigen8internal13gemm_pack_lhsIdlNS0_22const_blas_data_mapperIdlLi0EEELi6ELi2E19__simd128_float64_tLi0ELb0ELb0EEclEPdRKS3_llll
; ... (truncated 218 instructions)
```

### `Eigen::internal::product_triangular_matrix_matrix<double, long, 2, true, 1, false, 0, false, 0, 1, 0>::run(long, long, long, double const*, long, double const*, long, double*, long, long, double const&, Eigen::internal::level3_blocking<double, double>&)`

- **符号原名**：`__ZN5Eigen8internal32product_triangular_matrix_matrixIdlLi2ELb1ELi1ELb0ELi0ELb0ELi0ELi1ELi0EE3runElllPKdlS4_lPdllRS3_RNS0_15level3_blockingIddEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：455 行

```asm
0000000000167200	stp	x28, x27, [sp, #-0x60]!
0000000000167204	stp	x26, x25, [sp, #0x10]
0000000000167208	stp	x24, x23, [sp, #0x20]
000000000016720c	stp	x22, x21, [sp, #0x30]
0000000000167210	stp	x20, x19, [sp, #0x40]
0000000000167214	stp	x29, x30, [sp, #0x50]
0000000000167218	add	x29, sp, #0x50
000000000016721c	sub	sp, sp, #0x5f0
0000000000167220	mov	x19, sp
0000000000167224	stp	x6, x7, [x19, #0x48]
0000000000167228	str	x5, [x19, #0x40]
000000000016722c	stp	x3, x4, [x19, #0xc0]
0000000000167230	str	x1, [x19, #0xf8]
0000000000167234	ldr	x21, [x29, #0x28]
0000000000167238	adrp	x8, 2109 ; 0x9a4000
000000000016723c	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000167240	ldr	x8, [x8]
0000000000167244	stur	x8, [x29, #-0x68]
0000000000167248	cmp	x2, x0
000000000016724c	csel	x24, x2, x0, lt
0000000000167250	ldr	x28, [x21, #0x20]
0000000000167254	ldr	x20, [x21, #0x10]
0000000000167258	cmp	x20, x24
000000000016725c	csel	x10, x20, x24, lt
0000000000167260	cmp	x10, x28
0000000000167264	csel	x8, x10, x28, lt
0000000000167268	mov	w9, #0xc
000000000016726c	cmp	x8, #0xc
0000000000167270	csel	x9, x8, x9, lt
0000000000167274	stp	x0, x10, [x19, #0xa0]
0000000000167278	mul	x22, x10, x28
000000000016727c	lsr	x8, x22, #61
0000000000167280	cbnz	x8, 0x167858
0000000000167284	mov	x23, x2
0000000000167288	str	x9, [x19, #0x88]
000000000016728c	ldr	x8, [x21]
0000000000167290	str	x8, [x19, #0xe8]
0000000000167294	cbz	x8, 0x1672a0
0000000000167298	str	xzr, [x19, #0x10]
000000000016729c	b	0x1672f4
00000000001672a0	lsl	x0, x22, #3
00000000001672a4	cmp	x22, #0x4, lsl #12
00000000001672a8	b.hi	0x1672e4
00000000001672ac	add	x9, x0, #0xf
00000000001672b0	adrp	x16, 2109 ; 0x9a4000
00000000001672b4	ldr	x16, [x16, #0xb50] ; literal pool symbol address: ___chkstk_darwin
00000000001672b8	blr	x16
00000000001672bc	mov	x8, sp
00000000001672c0	add	x9, x0, #0x1e
00000000001672c4	and	x9, x9, #0xfffffffffffffff0
00000000001672c8	sub	x8, x8, x9
00000000001672cc	mov	sp, x8
00000000001672d0	add	x8, x8, #0xf
00000000001672d4	and	x8, x8, #0xfffffffffffffff0
00000000001672d8	str	x8, [x19, #0x10]
00000000001672dc	str	x8, [x19, #0xe8]
00000000001672e0	b	0x1672f4
00000000001672e4	bl	0x889664 ; symbol stub for: _malloc
00000000001672e8	str	x0, [x19, #0xe8]
00000000001672ec	str	x0, [x19, #0x10]
00000000001672f0	cbz	x0, 0x167858
00000000001672f4	ldr	x8, [x19, #0xf8]
00000000001672f8	mul	x26, x28, x8
00000000001672fc	lsr	x8, x26, #61
0000000000167300	cbnz	x8, 0x167878
0000000000167304	ldr	x8, [x21, #0x8]
0000000000167308	str	x8, [x19, #0xf0]
000000000016730c	cbz	x8, 0x167318
0000000000167310	str	xzr, [x19, #0x8]
0000000000167314	b	0x16736c
0000000000167318	lsl	x0, x26, #3
000000000016731c	cmp	x26, #0x4, lsl #12
0000000000167320	b.hi	0x16735c
0000000000167324	add	x9, x0, #0xf
0000000000167328	adrp	x16, 2109 ; 0x9a4000
000000000016732c	ldr	x16, [x16, #0xb50] ; literal pool symbol address: ___chkstk_darwin
0000000000167330	blr	x16
0000000000167334	mov	x8, sp
0000000000167338	add	x9, x0, #0x1e
000000000016733c	and	x9, x9, #0xfffffffffffffff0
0000000000167340	sub	x8, x8, x9
0000000000167344	mov	sp, x8
0000000000167348	add	x8, x8, #0xf
000000000016734c	and	x8, x8, #0xfffffffffffffff0
0000000000167350	str	x8, [x19, #0x8]
0000000000167354	str	x8, [x19, #0xf0]
0000000000167358	b	0x16736c
000000000016735c	bl	0x889664 ; symbol stub for: _malloc
0000000000167360	str	x0, [x19, #0xf0]
0000000000167364	str	x0, [x19, #0x8]
0000000000167368	cbz	x0, 0x1678a0
000000000016736c	stp	x26, x22, [x19, #0x18]
0000000000167370	add	x8, x19, #0x110
0000000000167374	add	x9, x19, #0x110
0000000000167378	stp	x9, xzr, [x29, #-0x80]
000000000016737c	sub	x10, x29, #0x80
0000000000167380	sub	x11, x29, #0x78
0000000000167384	stp	x10, x11, [x29, #-0xa0]
0000000000167388	sub	x10, x29, #0xa8
000000000016738c	stp	x10, x9, [x29, #-0x90]
0000000000167390	movi.2d	v0, #0000000000000000
0000000000167394	stp	q0, q0, [x19, #0x110]
0000000000167398	stp	q0, q0, [x19, #0x130]
000000000016739c	stp	q0, q0, [x19, #0x150]
00000000001673a0	stp	q0, q0, [x19, #0x170]
00000000001673a4	stp	q0, q0, [x8, #0x80]
00000000001673a8	stp	q0, q0, [x8, #0xa0]
00000000001673ac	stp	q0, q0, [x8, #0xc0]
00000000001673b0	stp	q0, q0, [x8, #0xe0]
00000000001673b4	stp	q0, q0, [x8, #0x100]
00000000001673b8	stp	q0, q0, [x8, #0x120]
00000000001673bc	str	q0, [x8, #0x140]
00000000001673c0	sub	x0, x29, #0xa0
00000000001673c4	bl	__ZN5Eigen8internal47copy_using_evaluator_innervec_CompleteUnrollingINS0_31generic_dense_assignment_kernelINS0_9evaluatorINS_6MatrixIdLi12ELi12ELi1ELi12ELi12EEEEENS3_INS_14CwiseNullaryOpINS0_18scalar_constant_opIdEES5_EEEENS0_9assign_opIddEELi0EEELi42ELi144EE3runERSE_
00000000001673c8	mov	x8, #0x3ff0000000000000
00000000001673cc	str	x8, [x19, #0x110]
00000000001673d0	str	x8, [x19, #0x178]
00000000001673d4	str	x8, [x19, #0x1e0]
00000000001673d8	str	x8, [x19, #0x248]
00000000001673dc	str	x8, [x19, #0x2b0]
00000000001673e0	str	x8, [x19, #0x318]
00000000001673e4	str	x8, [x19, #0x380]
00000000001673e8	str	x8, [x19, #0x3e8]
00000000001673ec	str	x8, [x19, #0x450]
00000000001673f0	str	x8, [x19, #0x4b8]
00000000001673f4	str	x8, [x19, #0x520]
00000000001673f8	str	x8, [x19, #0x588]
00000000001673fc	cmp	x23, #0x1
0000000000167400	b.lt	0x1677f8
0000000000167404	mov	x12, #0x0
0000000000167408	ldr	x8, [x29, #0x20]
000000000016740c	str	x8, [x19, #0xe0]
0000000000167410	ldr	x8, [x29, #0x18]
0000000000167414	str	x8, [x19, #0xd8]
0000000000167418	sub	x8, x24, x28
000000000016741c	str	x8, [x19, #0x38]
0000000000167420	ldr	x9, [x19, #0xc8]
0000000000167424	add	x11, x9, #0x1
0000000000167428	cmp	x20, x28
000000000016742c	csel	x8, x20, x28, lt
0000000000167430	cmp	x8, x23
0000000000167434	csel	x8, x8, x23, lt
0000000000167438	ldr	x10, [x19, #0xa0]
000000000016743c	cmp	x8, x10
0000000000167440	csel	x8, x8, x10, lt
0000000000167444	stp	x11, x8, [x19, #0x78]
0000000000167448	lsl	x8, x11, #3
000000000016744c	stp	x8, x28, [x19, #0x28]
0000000000167450	ldr	x8, [x19, #0x88]
0000000000167454	mul	x8, x8, x11
0000000000167458	lsl	x8, x8, #3
000000000016745c	str	x8, [x19, #0x70]
0000000000167460	lsl	x27, x9, #3
0000000000167464	ldr	x10, [x19, #0xa8]
0000000000167468	mul	x8, x9, x10
000000000016746c	lsl	x9, x8, #3
0000000000167470	lsl	x8, x10, #3
0000000000167474	stp	x8, x9, [x19, #0x90]
0000000000167478	str	x23, [x19, #0xb8]
000000000016747c	str	x24, [x19, #0x60]
0000000000167480	sub	x8, x23, x12
0000000000167484	cmp	x28, x8
0000000000167488	csel	x8, x28, x8, lt
000000000016748c	subs	x9, x24, x12
0000000000167490	cset	w10, gt
0000000000167494	add	x11, x8, x12
0000000000167498	cmp	x11, x24
000000000016749c	cset	w11, gt
00000000001674a0	tst	w10, w11
00000000001674a4	csel	x3, x9, x8, ne
00000000001674a8	ldr	x8, [x19, #0x38]
00000000001674ac	csel	x8, x8, x12, ne
00000000001674b0	str	x8, [x19, #0x58]
00000000001674b4	ldr	x8, [x19, #0x40]
00000000001674b8	add	x9, x8, x12, lsl #3
00000000001674bc	ldr	x8, [x19, #0x48]
00000000001674c0	stp	x9, x8, [x29, #-0xa0]
00000000001674c4	sub	x0, x29, #0xa8
00000000001674c8	sub	x2, x29, #0xa0
00000000001674cc	ldp	x1, x4, [x19, #0xf0]
00000000001674d0	str	x3, [x19, #0x100]
00000000001674d4	mov	x5, #0x0
00000000001674d8	mov	x6, #0x0
00000000001674dc	mov	x20, x12
00000000001674e0	bl	__ZN5Eigen8internal13gemm_pack_rhsIdlNS0_22const_blas_data_mapperIdlLi0EEELi4ELi0ELb0ELb0EEclEPdRKS3_llll
00000000001674e4	cmp	x24, x20
00000000001674e8	ldr	x25, [x19, #0x50]
00000000001674ec	ldr	x10, [x19, #0x88]
00000000001674f0	ldr	x15, [x19, #0xc0]
00000000001674f4	mov	x11, x20
00000000001674f8	str	x20, [x19, #0xd0]
00000000001674fc	ldr	x26, [x19, #0x100]
0000000000167500	b.le	0x1676e8
0000000000167504	cmp	x26, #0x1
0000000000167508	b.lt	0x1676e8
000000000016750c	mov	x21, #0x0
0000000000167510	ldr	x8, [x19, #0xc8]
0000000000167514	mul	x8, x11, x8
0000000000167518	str	x8, [x19, #0xb0]
000000000016751c	mov	x23, x26
0000000000167520	add	x8, x25, x11, lsl #3
0000000000167524	str	x8, [x19, #0x68]
0000000000167528	ldr	x8, [x19, #0x28]
000000000016752c	madd	x22, x8, x11, x15
0000000000167530	ldp	x0, x8, [x19, #0x78]
0000000000167534	cmp	x8, x23
0000000000167538	csel	x8, x8, x23, lt
000000000016753c	cmp	x8, #0xc
0000000000167540	mov	w9, #0xc
0000000000167544	csel	x8, x8, x9, lt
0000000000167548	sub	x9, x26, x21
000000000016754c	cmp	x10, x9
0000000000167550	csel	x24, x10, x9, lt
0000000000167554	add	x28, x21, x11
0000000000167558	cmp	x24, #0x1
000000000016755c	mov	w16, #0x68
0000000000167560	add	x17, x19, #0x110
0000000000167564	b.lt	0x1675c0
0000000000167568	mov	x9, #0x0
000000000016756c	add	x10, x19, #0x110
0000000000167570	mov	x11, x22
0000000000167574	add	x12, x9, x28
0000000000167578	mul	x12, x12, x0
000000000016757c	ldr	d0, [x15, x12, lsl #3]
0000000000167580	mul	x12, x9, x16
0000000000167584	str	d0, [x17, x12]
0000000000167588	mov	x12, x10
000000000016758c	mov	x13, x11
0000000000167590	mov	x14, x9
0000000000167594	cbz	x9, 0x1675ac
0000000000167598	ldr	d0, [x13]
000000000016759c	str	d0, [x12], #0x60
00000000001675a0	add	x13, x13, x27
00000000001675a4	subs	x14, x14, #0x1
00000000001675a8	b.ne	0x167598
00000000001675ac	add	x9, x9, #0x1
00000000001675b0	add	x11, x11, #0x8
00000000001675b4	add	x10, x10, #0x8
00000000001675b8	cmp	x9, x8
00000000001675bc	b.ne	0x167574
00000000001675c0	mov	w8, #0xc
00000000001675c4	stp	x17, x8, [x29, #-0xa0]
00000000001675c8	sub	x0, x29, #0x80
00000000001675cc	sub	x2, x29, #0xa0
00000000001675d0	ldr	x20, [x19, #0xe8]
00000000001675d4	mov	x1, x20
00000000001675d8	mov	x3, x24
00000000001675dc	mov	x4, x24
00000000001675e0	mov	x5, #0x0
00000000001675e4	mov	x6, #0x0
; ... (truncated 205 instructions)
```

### `Eigen::internal::product_triangular_matrix_matrix<double, long, 5, true, 0, false, 0, false, 0, 1, 0>::run(long, long, long, double const*, long, double const*, long, double*, long, long, double const&, Eigen::internal::level3_blocking<double, double>&)`

- **符号原名**：`__ZN5Eigen8internal32product_triangular_matrix_matrixIdlLi5ELb1ELi0ELb0ELi0ELb0ELi0ELi1ELi0EE3runElllPKdlS4_lPdllRS3_RNS0_15level3_blockingIddEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：447 行

```asm
000000000016896c	stp	x28, x27, [sp, #-0x60]!
0000000000168970	stp	x26, x25, [sp, #0x10]
0000000000168974	stp	x24, x23, [sp, #0x20]
0000000000168978	stp	x22, x21, [sp, #0x30]
000000000016897c	stp	x20, x19, [sp, #0x40]
0000000000168980	stp	x29, x30, [sp, #0x50]
0000000000168984	add	x29, sp, #0x50
0000000000168988	sub	sp, sp, #0x5f0
000000000016898c	mov	x19, sp
0000000000168990	stp	x5, x6, [x19, #0x30]
0000000000168994	str	x4, [x19, #0xb8]
0000000000168998	str	x3, [x19, #0x70]
000000000016899c	str	x1, [x19, #0xf0]
00000000001689a0	ldr	x20, [x29, #0x28]
00000000001689a4	adrp	x8, 2108 ; 0x9a4000
00000000001689a8	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000001689ac	ldr	x8, [x8]
00000000001689b0	stur	x8, [x29, #-0x68]
00000000001689b4	cmp	x2, x0
00000000001689b8	csel	x22, x2, x0, lt
00000000001689bc	ldr	x23, [x20, #0x20]
00000000001689c0	ldr	x8, [x20, #0x10]
00000000001689c4	cmp	x8, x0
00000000001689c8	str	x0, [x19, #0xc8]
00000000001689cc	str	x8, [x19, #0x98]
00000000001689d0	csel	x10, x8, x0, lt
00000000001689d4	cmp	x10, x23
00000000001689d8	csel	x8, x10, x23, lt
00000000001689dc	mov	w9, #0xc
00000000001689e0	cmp	x8, #0xc
00000000001689e4	csel	x25, x8, x9, lt
00000000001689e8	str	x10, [x19, #0x80]
00000000001689ec	mul	x21, x10, x23
00000000001689f0	lsr	x8, x21, #61
00000000001689f4	cbnz	x8, 0x168f9c
00000000001689f8	mov	x27, x7
00000000001689fc	ldr	x8, [x20]
0000000000168a00	cbz	x8, 0x168a10
0000000000168a04	str	x8, [x19, #0xc0]
0000000000168a08	str	xzr, [x19, #0x8]
0000000000168a0c	b	0x168a64
0000000000168a10	lsl	x0, x21, #3
0000000000168a14	cmp	x21, #0x4, lsl #12
0000000000168a18	b.hi	0x168a54
0000000000168a1c	add	x9, x0, #0xf
0000000000168a20	adrp	x16, 2108 ; 0x9a4000
0000000000168a24	ldr	x16, [x16, #0xb50] ; literal pool symbol address: ___chkstk_darwin
0000000000168a28	blr	x16
0000000000168a2c	mov	x8, sp
0000000000168a30	add	x9, x0, #0x1e
0000000000168a34	and	x9, x9, #0xfffffffffffffff0
0000000000168a38	sub	x8, x8, x9
0000000000168a3c	mov	sp, x8
0000000000168a40	add	x8, x8, #0xf
0000000000168a44	and	x8, x8, #0xfffffffffffffff0
0000000000168a48	str	x8, [x19, #0x8]
0000000000168a4c	str	x8, [x19, #0xc0]
0000000000168a50	b	0x168a64
0000000000168a54	bl	0x889664 ; symbol stub for: _malloc
0000000000168a58	str	x0, [x19, #0xc0]
0000000000168a5c	str	x0, [x19, #0x8]
0000000000168a60	cbz	x0, 0x168f9c
0000000000168a64	ldr	x8, [x19, #0xf0]
0000000000168a68	mul	x24, x23, x8
0000000000168a6c	lsr	x8, x24, #61
0000000000168a70	cbnz	x8, 0x168fbc
0000000000168a74	ldr	x8, [x20, #0x8]
0000000000168a78	str	x8, [x19, #0xe8]
0000000000168a7c	str	x21, [x19, #0x18]
0000000000168a80	cbz	x8, 0x168a8c
0000000000168a84	str	xzr, [x19]
0000000000168a88	b	0x168ae0
0000000000168a8c	lsl	x0, x24, #3
0000000000168a90	cmp	x24, #0x4, lsl #12
0000000000168a94	b.hi	0x168ad0
0000000000168a98	add	x9, x0, #0xf
0000000000168a9c	adrp	x16, 2108 ; 0x9a4000
0000000000168aa0	ldr	x16, [x16, #0xb50] ; literal pool symbol address: ___chkstk_darwin
0000000000168aa4	blr	x16
0000000000168aa8	mov	x8, sp
0000000000168aac	add	x9, x0, #0x1e
0000000000168ab0	and	x9, x9, #0xfffffffffffffff0
0000000000168ab4	sub	x8, x8, x9
0000000000168ab8	mov	sp, x8
0000000000168abc	add	x8, x8, #0xf
0000000000168ac0	and	x8, x8, #0xfffffffffffffff0
0000000000168ac4	str	x8, [x19]
0000000000168ac8	str	x8, [x19, #0xe8]
0000000000168acc	b	0x168ae0
0000000000168ad0	bl	0x889664 ; symbol stub for: _malloc
0000000000168ad4	str	x0, [x19, #0xe8]
0000000000168ad8	str	x0, [x19]
0000000000168adc	cbz	x0, 0x168fe4
0000000000168ae0	str	x24, [x19, #0x10]
0000000000168ae4	add	x8, x19, #0x110
0000000000168ae8	add	x9, x19, #0x110
0000000000168aec	stp	x9, xzr, [x29, #-0x80]
0000000000168af0	sub	x10, x29, #0x80
0000000000168af4	sub	x11, x29, #0x78
0000000000168af8	stp	x10, x11, [x29, #-0xa0]
0000000000168afc	sub	x10, x29, #0xa8
0000000000168b00	stp	x10, x9, [x29, #-0x90]
0000000000168b04	movi.2d	v0, #0000000000000000
0000000000168b08	stp	q0, q0, [x19, #0x110]
0000000000168b0c	stp	q0, q0, [x19, #0x130]
0000000000168b10	stp	q0, q0, [x19, #0x150]
0000000000168b14	stp	q0, q0, [x19, #0x170]
0000000000168b18	stp	q0, q0, [x8, #0x80]
0000000000168b1c	stp	q0, q0, [x8, #0xa0]
0000000000168b20	stp	q0, q0, [x8, #0xc0]
0000000000168b24	stp	q0, q0, [x8, #0xe0]
0000000000168b28	stp	q0, q0, [x8, #0x100]
0000000000168b2c	stp	q0, q0, [x8, #0x120]
0000000000168b30	str	q0, [x8, #0x140]
0000000000168b34	sub	x0, x29, #0xa0
0000000000168b38	bl	__ZN5Eigen8internal47copy_using_evaluator_innervec_CompleteUnrollingINS0_31generic_dense_assignment_kernelINS0_9evaluatorINS_6MatrixIdLi12ELi12ELi0ELi12ELi12EEEEENS3_INS_14CwiseNullaryOpINS0_18scalar_constant_opIdEES5_EEEENS0_9assign_opIddEELi0EEELi42ELi144EE3runERSE_
0000000000168b3c	ldr	x21, [x19, #0xc8]
0000000000168b40	mov	x8, #0x3ff0000000000000
0000000000168b44	str	x8, [x19, #0x110]
0000000000168b48	str	x8, [x19, #0x178]
0000000000168b4c	str	x8, [x19, #0x1e0]
0000000000168b50	str	x8, [x19, #0x248]
0000000000168b54	str	x8, [x19, #0x2b0]
0000000000168b58	str	x8, [x19, #0x318]
0000000000168b5c	str	x8, [x19, #0x380]
0000000000168b60	str	x8, [x19, #0x3e8]
0000000000168b64	str	x8, [x19, #0x450]
0000000000168b68	str	x8, [x19, #0x4b8]
0000000000168b6c	str	x8, [x19, #0x520]
0000000000168b70	str	x8, [x19, #0x588]
0000000000168b74	cmp	x22, #0x1
0000000000168b78	b.lt	0x168f3c
0000000000168b7c	ldr	x9, [x19, #0xb8]
0000000000168b80	madd	x8, x25, x9, x25
0000000000168b84	lsl	x8, x8, #3
0000000000168b88	str	x8, [x19, #0x88]
0000000000168b8c	lsl	x8, x9, #3
0000000000168b90	str	x8, [x19, #0x20]
0000000000168b94	add	x28, x8, #0x8
0000000000168b98	ldr	x8, [x29, #0x20]
0000000000168b9c	str	x8, [x19, #0xe0]
0000000000168ba0	ldr	x8, [x29, #0x18]
0000000000168ba4	str	x8, [x19, #0xd8]
0000000000168ba8	add	x10, x22, #0x1
0000000000168bac	add	x8, x19, #0x110
0000000000168bb0	orr	x8, x8, #0x8
0000000000168bb4	str	x8, [x19, #0x68]
0000000000168bb8	ldr	x8, [x19, #0x80]
0000000000168bbc	add	x9, x8, x22
0000000000168bc0	stp	x9, x10, [x19, #0x50]
0000000000168bc4	neg	x9, x22
0000000000168bc8	str	x9, [x19, #0x48]
0000000000168bcc	lsl	x9, x22, #3
0000000000168bd0	str	x9, [x19, #0x40]
0000000000168bd4	lsl	x9, x23, #3
0000000000168bd8	str	x9, [x19, #0x28]
0000000000168bdc	lsl	x8, x8, #3
0000000000168be0	str	x8, [x19, #0x78]
0000000000168be4	stp	x25, x23, [x19, #0xa0]
0000000000168be8	str	x27, [x19, #0x90]
0000000000168bec	cmp	x23, x22
0000000000168bf0	csel	x20, x23, x22, lt
0000000000168bf4	str	x22, [x19, #0x60]
0000000000168bf8	sub	x9, x22, x20
0000000000168bfc	ldr	x8, [x19, #0x30]
0000000000168c00	str	x9, [x19, #0xb0]
0000000000168c04	add	x10, x8, x9, lsl #3
0000000000168c08	ldr	x8, [x19, #0x38]
0000000000168c0c	stp	x10, x8, [x29, #-0xa0]
0000000000168c10	sub	x0, x29, #0xa8
0000000000168c14	sub	x2, x29, #0xa0
0000000000168c18	ldp	x1, x4, [x19, #0xe8]
0000000000168c1c	mov	x3, x20
0000000000168c20	mov	x5, #0x0
0000000000168c24	mov	x6, #0x0
0000000000168c28	bl	__ZN5Eigen8internal13gemm_pack_rhsIdlNS0_22const_blas_data_mapperIdlLi0EEELi4ELi0ELb0ELb0EEclEPdRKS3_llll
0000000000168c2c	cmp	x20, #0x1
0000000000168c30	str	x20, [x19, #0x100]
0000000000168c34	b.lt	0x168e20
0000000000168c38	mov	x26, #0x0
0000000000168c3c	ldp	x10, x8, [x19, #0xb0]
0000000000168c40	ldr	x9, [x19, #0x58]
0000000000168c44	madd	x8, x8, x10, x9
0000000000168c48	sub	x8, x8, x20
0000000000168c4c	ldr	x9, [x19, #0x70]
0000000000168c50	add	x8, x9, x8, lsl #3
0000000000168c54	str	x8, [x19, #0xf8]
0000000000168c58	mov	x22, x20
0000000000168c5c	ldr	x8, [x19, #0x98]
0000000000168c60	cmp	x23, x8
0000000000168c64	csel	x8, x23, x8, lt
0000000000168c68	cmp	x8, x21
0000000000168c6c	csel	x8, x8, x21, lt
0000000000168c70	cmp	x8, x22
0000000000168c74	csel	x8, x8, x22, lt
0000000000168c78	cmp	x8, #0xc
0000000000168c7c	mov	w9, #0xc
0000000000168c80	csel	x27, x8, x9, lt
0000000000168c84	sub	x8, x20, x26
0000000000168c88	cmp	x25, x8
0000000000168c8c	str	x8, [x19, #0xd0]
0000000000168c90	csel	x23, x25, x8, lt
0000000000168c94	cmp	x23, #0x1
0000000000168c98	b.lt	0x168ce0
0000000000168c9c	mov	x20, #0x0
0000000000168ca0	lsl	x8, x27, #3
0000000000168ca4	sub	x25, x8, #0x8
0000000000168ca8	ldr	x24, [x19, #0x68]
0000000000168cac	ldr	x21, [x19, #0xf8]
0000000000168cb0	add	x20, x20, #0x1
0000000000168cb4	cmp	x20, x23
0000000000168cb8	b.ge	0x168ccc
0000000000168cbc	mov	x0, x24
0000000000168cc0	mov	x1, x21
0000000000168cc4	mov	x2, x25
0000000000168cc8	bl	0x889688 ; symbol stub for: _memcpy
0000000000168ccc	sub	x25, x25, #0x8
0000000000168cd0	add	x21, x21, x28
0000000000168cd4	add	x24, x24, #0x68
0000000000168cd8	cmp	x27, x20
0000000000168cdc	b.ne	0x168cb0
0000000000168ce0	add	x8, x19, #0x110
0000000000168ce4	stur	x8, [x29, #-0xa0]
0000000000168ce8	mov	w8, #0xc
0000000000168cec	stur	x8, [x29, #-0x98]
0000000000168cf0	sub	x0, x29, #0x80
0000000000168cf4	sub	x2, x29, #0xa0
0000000000168cf8	ldr	x24, [x19, #0xc0]
0000000000168cfc	mov	x1, x24
0000000000168d00	mov	x3, x23
0000000000168d04	mov	x4, x23
0000000000168d08	mov	x5, #0x0
0000000000168d0c	mov	x6, #0x0
0000000000168d10	bl	__ZN5Eigen8internal13gemm_pack_lhsIdlNS0_22const_blas_data_mapperIdlLi0EEELi6ELi2E19__simd128_float64_tLi0ELb0ELb0EEclEPdRKS3_llll
0000000000168d14	ldr	x8, [x19, #0xb0]
0000000000168d18	add	x20, x26, x8
0000000000168d1c	ldr	x27, [x19, #0x90]
0000000000168d20	add	x9, x27, x20, lsl #3
0000000000168d24	ldr	x8, [x19, #0xd8]
0000000000168d28	stp	x9, x8, [x29, #-0xa0]
0000000000168d2c	ldr	x8, [x19, #0xe0]
0000000000168d30	ldr	d0, [x8]
0000000000168d34	sub	sp, sp, #0x20
0000000000168d38	stp	xzr, x26, [sp, #0x8]
0000000000168d3c	sub	x0, x29, #0x78
0000000000168d40	sub	x1, x29, #0xa0
0000000000168d44	ldr	x8, [x19, #0x100]
0000000000168d48	str	x8, [sp]
0000000000168d4c	mov	x2, x24
0000000000168d50	ldp	x3, x6, [x19, #0xe8]
; ... (truncated 197 instructions)
```

### `Eigen::internal::product_triangular_matrix_matrix<double, long, 6, true, 1, false, 0, false, 0, 1, 0>::run(long, long, long, double const*, long, double const*, long, double*, long, long, double const&, Eigen::internal::level3_blocking<double, double>&)`

- **符号原名**：`__ZN5Eigen8internal32product_triangular_matrix_matrixIdlLi6ELb1ELi1ELb0ELi0ELb0ELi0ELi1ELi0EE3runElllPKdlS4_lPdllRS3_RNS0_15level3_blockingIddEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：445 行

```asm
0000000000164c30	stp	x28, x27, [sp, #-0x60]!
0000000000164c34	stp	x26, x25, [sp, #0x10]
0000000000164c38	stp	x24, x23, [sp, #0x20]
0000000000164c3c	stp	x22, x21, [sp, #0x30]
0000000000164c40	stp	x20, x19, [sp, #0x40]
0000000000164c44	stp	x29, x30, [sp, #0x50]
0000000000164c48	add	x29, sp, #0x50
0000000000164c4c	sub	sp, sp, #0x5e0
0000000000164c50	mov	x19, sp
0000000000164c54	stp	x5, x6, [x19, #0x40]
0000000000164c58	str	x4, [x19, #0xc0]
0000000000164c5c	str	x3, [x19, #0x58]
0000000000164c60	str	x1, [x19, #0xf0]
0000000000164c64	ldr	x20, [x29, #0x28]
0000000000164c68	adrp	x8, 2112 ; 0x9a4000
0000000000164c6c	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000164c70	ldr	x8, [x8]
0000000000164c74	stur	x8, [x29, #-0x68]
0000000000164c78	cmp	x2, x0
0000000000164c7c	csel	x25, x2, x0, lt
0000000000164c80	ldr	x26, [x20, #0x20]
0000000000164c84	ldr	x21, [x20, #0x10]
0000000000164c88	cmp	x21, x25
0000000000164c8c	csel	x10, x21, x25, lt
0000000000164c90	cmp	x10, x26
0000000000164c94	csel	x8, x10, x26, lt
0000000000164c98	mov	w9, #0xc
0000000000164c9c	cmp	x8, #0xc
0000000000164ca0	csel	x8, x8, x9, lt
0000000000164ca4	str	x8, [x19, #0x88]
0000000000164ca8	stp	x0, x10, [x19, #0xa0]
0000000000164cac	mul	x22, x10, x26
0000000000164cb0	lsr	x8, x22, #61
0000000000164cb4	cbnz	x8, 0x165260
0000000000164cb8	mov	x27, x7
0000000000164cbc	mov	x23, x2
0000000000164cc0	ldr	x8, [x20]
0000000000164cc4	str	x8, [x19, #0xe0]
0000000000164cc8	cbz	x8, 0x164cd4
0000000000164ccc	str	xzr, [x19, #0x10]
0000000000164cd0	b	0x164d28
0000000000164cd4	lsl	x0, x22, #3
0000000000164cd8	cmp	x22, #0x4, lsl #12
0000000000164cdc	b.hi	0x164d18
0000000000164ce0	add	x9, x0, #0xf
0000000000164ce4	adrp	x16, 2112 ; 0x9a4000
0000000000164ce8	ldr	x16, [x16, #0xb50] ; literal pool symbol address: ___chkstk_darwin
0000000000164cec	blr	x16
0000000000164cf0	mov	x8, sp
0000000000164cf4	add	x9, x0, #0x1e
0000000000164cf8	and	x9, x9, #0xfffffffffffffff0
0000000000164cfc	sub	x8, x8, x9
0000000000164d00	mov	sp, x8
0000000000164d04	add	x8, x8, #0xf
0000000000164d08	and	x8, x8, #0xfffffffffffffff0
0000000000164d0c	str	x8, [x19, #0x10]
0000000000164d10	str	x8, [x19, #0xe0]
0000000000164d14	b	0x164d28
0000000000164d18	bl	0x889664 ; symbol stub for: _malloc
0000000000164d1c	str	x0, [x19, #0xe0]
0000000000164d20	str	x0, [x19, #0x10]
0000000000164d24	cbz	x0, 0x165260
0000000000164d28	ldr	x8, [x19, #0xf0]
0000000000164d2c	mul	x24, x26, x8
0000000000164d30	lsr	x8, x24, #61
0000000000164d34	cbnz	x8, 0x165280
0000000000164d38	ldr	x8, [x20, #0x8]
0000000000164d3c	str	x8, [x19, #0xe8]
0000000000164d40	cbz	x8, 0x164d50
0000000000164d44	str	xzr, [x19, #0x8]
0000000000164d48	ldr	x20, [x19, #0x88]
0000000000164d4c	b	0x164da8
0000000000164d50	lsl	x0, x24, #3
0000000000164d54	cmp	x24, #0x4, lsl #12
0000000000164d58	ldr	x20, [x19, #0x88]
0000000000164d5c	b.hi	0x164d98
0000000000164d60	add	x9, x0, #0xf
0000000000164d64	adrp	x16, 2112 ; 0x9a4000
0000000000164d68	ldr	x16, [x16, #0xb50] ; literal pool symbol address: ___chkstk_darwin
0000000000164d6c	blr	x16
0000000000164d70	mov	x8, sp
0000000000164d74	add	x9, x0, #0x1e
0000000000164d78	and	x9, x9, #0xfffffffffffffff0
0000000000164d7c	sub	x8, x8, x9
0000000000164d80	mov	sp, x8
0000000000164d84	add	x8, x8, #0xf
0000000000164d88	and	x8, x8, #0xfffffffffffffff0
0000000000164d8c	str	x8, [x19, #0x8]
0000000000164d90	str	x8, [x19, #0xe8]
0000000000164d94	b	0x164da8
0000000000164d98	bl	0x889664 ; symbol stub for: _malloc
0000000000164d9c	str	x0, [x19, #0xe8]
0000000000164da0	str	x0, [x19, #0x8]
0000000000164da4	cbz	x0, 0x1652a8
0000000000164da8	stp	x24, x22, [x19, #0x18]
0000000000164dac	add	x8, x19, #0x100
0000000000164db0	add	x9, x19, #0x100
0000000000164db4	stp	x9, xzr, [x29, #-0x80]
0000000000164db8	sub	x10, x29, #0x80
0000000000164dbc	sub	x11, x29, #0x78
0000000000164dc0	stp	x10, x11, [x29, #-0xa0]
0000000000164dc4	sub	x10, x29, #0xa8
0000000000164dc8	stp	x10, x9, [x29, #-0x90]
0000000000164dcc	movi.2d	v0, #0000000000000000
0000000000164dd0	stp	q0, q0, [x19, #0x100]
0000000000164dd4	stp	q0, q0, [x19, #0x120]
0000000000164dd8	stp	q0, q0, [x19, #0x140]
0000000000164ddc	stp	q0, q0, [x19, #0x160]
0000000000164de0	stp	q0, q0, [x8, #0x80]
0000000000164de4	stp	q0, q0, [x8, #0xa0]
0000000000164de8	stp	q0, q0, [x8, #0xc0]
0000000000164dec	stp	q0, q0, [x8, #0xe0]
0000000000164df0	stp	q0, q0, [x8, #0x100]
0000000000164df4	stp	q0, q0, [x8, #0x120]
0000000000164df8	str	q0, [x8, #0x140]
0000000000164dfc	sub	x0, x29, #0xa0
0000000000164e00	bl	__ZN5Eigen8internal47copy_using_evaluator_innervec_CompleteUnrollingINS0_31generic_dense_assignment_kernelINS0_9evaluatorINS_6MatrixIdLi12ELi12ELi1ELi12ELi12EEEEENS3_INS_14CwiseNullaryOpINS0_18scalar_constant_opIdEES5_EEEENS0_9assign_opIddEELi0EEELi42ELi144EE3runERSE_
0000000000164e04	mov	x8, #0x3ff0000000000000
0000000000164e08	str	x8, [x19, #0x100]
0000000000164e0c	str	x8, [x19, #0x168]
0000000000164e10	str	x8, [x19, #0x1d0]
0000000000164e14	str	x8, [x19, #0x238]
0000000000164e18	str	x8, [x19, #0x2a0]
0000000000164e1c	str	x8, [x19, #0x308]
0000000000164e20	str	x8, [x19, #0x370]
0000000000164e24	str	x8, [x19, #0x3d8]
0000000000164e28	str	x8, [x19, #0x440]
0000000000164e2c	str	x8, [x19, #0x4a8]
0000000000164e30	str	x8, [x19, #0x510]
0000000000164e34	str	x8, [x19, #0x578]
0000000000164e38	cmp	x23, #0x1
0000000000164e3c	ldr	x22, [x19, #0x58]
0000000000164e40	b.lt	0x165200
0000000000164e44	mov	x9, #0x0
0000000000164e48	ldr	x8, [x29, #0x20]
0000000000164e4c	str	x8, [x19, #0xd8]
0000000000164e50	ldr	x8, [x29, #0x18]
0000000000164e54	str	x8, [x19, #0xd0]
0000000000164e58	sub	x8, x25, x26
0000000000164e5c	str	x8, [x19, #0x38]
0000000000164e60	cmp	x21, x26
0000000000164e64	csel	x8, x21, x26, lt
0000000000164e68	mov	x21, x9
0000000000164e6c	cmp	x8, x23
0000000000164e70	csel	x8, x8, x23, lt
0000000000164e74	ldr	x9, [x19, #0xa0]
0000000000164e78	cmp	x8, x9
0000000000164e7c	csel	x11, x8, x9, lt
0000000000164e80	ldr	x9, [x19, #0xc0]
0000000000164e84	add	x8, x9, #0x1
0000000000164e88	lsl	x10, x8, #3
0000000000164e8c	stp	x10, x26, [x19, #0x28]
0000000000164e90	mul	x8, x20, x8
0000000000164e94	lsl	x8, x8, #3
0000000000164e98	stp	x8, x11, [x19, #0x78]
0000000000164e9c	lsl	x24, x9, #3
0000000000164ea0	ldr	x10, [x19, #0xa8]
0000000000164ea4	mul	x8, x9, x10
0000000000164ea8	lsl	x9, x8, #3
0000000000164eac	lsl	x8, x10, #3
0000000000164eb0	stp	x8, x9, [x19, #0x90]
0000000000164eb4	str	x27, [x19, #0x50]
0000000000164eb8	str	x23, [x19, #0xb8]
0000000000164ebc	str	x25, [x19, #0x68]
0000000000164ec0	sub	x8, x23, x21
0000000000164ec4	cmp	x26, x8
0000000000164ec8	csel	x8, x26, x8, lt
0000000000164ecc	subs	x9, x25, x21
0000000000164ed0	cset	w10, gt
0000000000164ed4	add	x11, x8, x21
0000000000164ed8	cmp	x11, x25
0000000000164edc	cset	w11, gt
0000000000164ee0	tst	w10, w11
0000000000164ee4	csel	x28, x9, x8, ne
0000000000164ee8	ldr	x8, [x19, #0x38]
0000000000164eec	csel	x8, x8, x21, ne
0000000000164ef0	str	x8, [x19, #0x60]
0000000000164ef4	ldr	x8, [x19, #0x40]
0000000000164ef8	add	x9, x8, x21, lsl #3
0000000000164efc	ldr	x8, [x19, #0x48]
0000000000164f00	stp	x9, x8, [x29, #-0xa0]
0000000000164f04	sub	x0, x29, #0xa8
0000000000164f08	sub	x2, x29, #0xa0
0000000000164f0c	ldp	x1, x4, [x19, #0xe8]
0000000000164f10	mov	x3, x28
0000000000164f14	mov	x5, #0x0
0000000000164f18	mov	x6, #0x0
0000000000164f1c	bl	__ZN5Eigen8internal13gemm_pack_rhsIdlNS0_22const_blas_data_mapperIdlLi0EEELi4ELi0ELb0ELb0EEclEPdRKS3_llll
0000000000164f20	str	x21, [x19, #0xc8]
0000000000164f24	cmp	x25, x21
0000000000164f28	b.le	0x1650e8
0000000000164f2c	cmp	x28, #0x1
0000000000164f30	b.lt	0x1650e8
0000000000164f34	mov	x25, #0x0
0000000000164f38	ldp	x8, x9, [x19, #0xc0]
0000000000164f3c	mul	x8, x9, x8
0000000000164f40	str	x8, [x19, #0xb0]
0000000000164f44	mov	x23, x28
0000000000164f48	add	x8, x27, x9, lsl #3
0000000000164f4c	str	x8, [x19, #0x70]
0000000000164f50	ldr	x8, [x19, #0x28]
0000000000164f54	madd	x26, x8, x9, x22
0000000000164f58	ldr	x8, [x19, #0x80]
0000000000164f5c	cmp	x8, x23
0000000000164f60	csel	x8, x8, x23, lt
0000000000164f64	cmp	x8, #0xc
0000000000164f68	mov	w9, #0xc
0000000000164f6c	csel	x8, x8, x9, lt
0000000000164f70	sub	x9, x28, x25
0000000000164f74	cmp	x20, x9
0000000000164f78	csel	x21, x20, x9, lt
0000000000164f7c	cmp	x21, #0x1
0000000000164f80	ldr	x20, [x19, #0xe0]
0000000000164f84	b.lt	0x164fcc
0000000000164f88	mov	x9, #0x0
0000000000164f8c	add	x10, x19, #0x100
0000000000164f90	mov	x11, x26
0000000000164f94	mov	x12, x10
0000000000164f98	mov	x13, x11
0000000000164f9c	mov	x14, x9
0000000000164fa0	cbz	x9, 0x164fb8
0000000000164fa4	ldr	d0, [x13]
0000000000164fa8	str	d0, [x12], #0x60
0000000000164fac	add	x13, x13, x24
0000000000164fb0	subs	x14, x14, #0x1
0000000000164fb4	b.ne	0x164fa4
0000000000164fb8	add	x9, x9, #0x1
0000000000164fbc	add	x11, x11, #0x8
0000000000164fc0	add	x10, x10, #0x8
0000000000164fc4	cmp	x9, x8
0000000000164fc8	b.ne	0x164f94
0000000000164fcc	add	x8, x19, #0x100
0000000000164fd0	stur	x8, [x29, #-0xa0]
0000000000164fd4	mov	w8, #0xc
0000000000164fd8	stur	x8, [x29, #-0x98]
0000000000164fdc	sub	x0, x29, #0x80
0000000000164fe0	sub	x2, x29, #0xa0
0000000000164fe4	mov	x1, x20
0000000000164fe8	mov	x3, x21
0000000000164fec	mov	x4, x21
0000000000164ff0	mov	x5, #0x0
0000000000164ff4	mov	x6, #0x0
0000000000164ff8	bl	__ZN5Eigen8internal13gemm_pack_lhsIdlNS0_22const_blas_data_mapperIdlLi1EEELi6ELi2E19__simd128_float64_tLi1ELb0ELb0EEclEPdRKS3_llll
0000000000164ffc	mov	x2, x20
0000000000165000	ldr	x8, [x19, #0xc8]
0000000000165004	add	x20, x25, x8
0000000000165008	add	x9, x27, x20, lsl #3
000000000016500c	ldr	x8, [x19, #0xd0]
0000000000165010	stp	x9, x8, [x29, #-0xa0]
0000000000165014	ldr	x8, [x19, #0xd8]
; ... (truncated 195 instructions)
```

### `Eigen::internal::general_matrix_vector_product<long, double, Eigen::internal::const_blas_data_mapper<double, long, 1>, 1, false, double, Eigen::internal::const_blas_data_mapper<double, long, 1>, false, 1>::run(long, long, Eigen::internal::const_blas_data_mapper<double, long, 1> const&, Eigen::internal::const_blas_data_mapper<double, long, 1> const&, double*, long, double)`

- **符号原名**：`__ZN5Eigen8internal29general_matrix_vector_productIldNS0_22const_blas_data_mapperIdlLi1EEELi1ELb0EdS3_Lb0ELi1EE3runEllRKS3_S6_Pdld`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：418 行

```asm
0000000000164298	sub	sp, sp, #0x80
000000000016429c	stp	x28, x27, [sp, #0x20]
00000000001642a0	stp	x26, x25, [sp, #0x30]
00000000001642a4	stp	x24, x23, [sp, #0x40]
00000000001642a8	stp	x22, x21, [sp, #0x50]
00000000001642ac	stp	x20, x19, [sp, #0x60]
00000000001642b0	stp	x29, x30, [sp, #0x70]
00000000001642b4	mov	x26, x0
00000000001642b8	ldp	x10, x11, [x2]
00000000001642bc	lsl	x8, x11, #3
00000000001642c0	sub	x27, x0, #0x3
00000000001642c4	mov	w9, #0x7d00
00000000001642c8	cmp	x8, x9
00000000001642cc	ccmp	x0, #0x8, #0x8, ls
00000000001642d0	str	x3, [sp]
00000000001642d4	str	x11, [sp, #0x10]
00000000001642d8	mov	x9, #0x0
00000000001642dc	b.lt	0x1645a4
00000000001642e0	sub	x13, x26, #0x7
00000000001642e4	ldr	x12, [x3]
00000000001642e8	str	x12, [sp, #0x18]
00000000001642ec	ldr	x12, [x3, #0x8]
00000000001642f0	lsl	x15, x12, #4
00000000001642f4	lsl	x11, x11, #6
00000000001642f8	lsl	x17, x12, #3
00000000001642fc	mov	w2, #0x5
0000000000164300	mov	x6, x10
0000000000164304	str	x11, [sp, #0x8]
0000000000164308	cmp	x1, #0x2
000000000016430c	b.ge	0x164338
0000000000164310	mov	x20, #0x0
0000000000164314	movi.2d	v1, #0000000000000000
0000000000164318	movi.2d	v2, #0000000000000000
000000000016431c	movi.2d	v17, #0000000000000000
0000000000164320	movi.2d	v4, #0000000000000000
0000000000164324	movi.2d	v5, #0000000000000000
0000000000164328	movi.2d	v6, #0000000000000000
000000000016432c	movi.2d	v7, #0000000000000000
0000000000164330	movi.2d	v3, #0000000000000000
0000000000164334	b	0x1643dc
0000000000164338	mov	x21, #0x0
000000000016433c	movi.2d	v3, #0000000000000000
0000000000164340	movi.2d	v7, #0000000000000000
0000000000164344	mov	x7, x6
0000000000164348	ldr	x19, [sp, #0x18]
000000000016434c	movi.2d	v6, #0000000000000000
0000000000164350	movi.2d	v5, #0000000000000000
0000000000164354	movi.2d	v4, #0000000000000000
0000000000164358	movi.2d	v17, #0000000000000000
000000000016435c	movi.2d	v2, #0000000000000000
0000000000164360	movi.2d	v1, #0000000000000000
0000000000164364	ldr	q16, [x19]
0000000000164368	ldr	q18, [x7]
000000000016436c	fmla.2d	v3, v16, v18
0000000000164370	add	x12, x7, x8
0000000000164374	add	x0, x12, x8
0000000000164378	ldr	q18, [x12]
000000000016437c	fmla.2d	v7, v16, v18
0000000000164380	ldr	q18, [x0]
0000000000164384	fmla.2d	v6, v16, v18
0000000000164388	add	x12, x0, x8
000000000016438c	add	x0, x12, x8
0000000000164390	ldr	q18, [x12]
0000000000164394	fmla.2d	v5, v16, v18
0000000000164398	ldr	q18, [x0]
000000000016439c	fmla.2d	v4, v16, v18
00000000001643a0	add	x12, x0, x8
00000000001643a4	add	x0, x12, x8
00000000001643a8	ldr	q18, [x12]
00000000001643ac	fmla.2d	v17, v16, v18
00000000001643b0	ldr	q18, [x0]
00000000001643b4	fmla.2d	v2, v16, v18
00000000001643b8	ldr	q18, [x0, x8]
00000000001643bc	add	x20, x21, #0x2
00000000001643c0	add	x12, x21, #0x4
00000000001643c4	fmla.2d	v1, v16, v18
00000000001643c8	add	x19, x19, x15
00000000001643cc	add	x7, x7, #0x10
00000000001643d0	mov	x21, x20
00000000001643d4	cmp	x12, x1
00000000001643d8	b.le	0x164364
00000000001643dc	faddp.2d	d16, v3
00000000001643e0	faddp.2d	d7, v7
00000000001643e4	faddp.2d	d6, v6
00000000001643e8	faddp.2d	d5, v5
00000000001643ec	faddp.2d	d4, v4
00000000001643f0	faddp.2d	d3, v17
00000000001643f4	faddp.2d	d2, v2
00000000001643f8	faddp.2d	d1, v1
00000000001643fc	cmp	x20, x1
0000000000164400	b.ge	0x1644f8
0000000000164404	mov	x11, x13
0000000000164408	mov	x16, x27
000000000016440c	mov	x14, x26
0000000000164410	orr	x7, x9, #0x1
0000000000164414	ldp	x12, x13, [sp, #0x10]
0000000000164418	mul	x26, x7, x12
000000000016441c	orr	x19, x9, #0x2
0000000000164420	mul	x27, x19, x12
0000000000164424	orr	x21, x9, #0x3
0000000000164428	mul	x28, x21, x12
000000000016442c	orr	x22, x9, #0x4
0000000000164430	mul	x30, x22, x12
0000000000164434	orr	x23, x9, x2
0000000000164438	mul	x2, x23, x12
000000000016443c	orr	x24, x9, #0x6
0000000000164440	mul	x3, x24, x12
0000000000164444	orr	x25, x9, #0x7
0000000000164448	mul	x12, x25, x12
000000000016444c	madd	x0, x17, x20, x13
0000000000164450	ldr	d17, [x0]
0000000000164454	ldr	d18, [x6, x20, lsl #3]
0000000000164458	fmul	d18, d17, d18
000000000016445c	add	x13, x20, x26
0000000000164460	ldr	d19, [x10, x13, lsl #3]
0000000000164464	fadd	d16, d16, d18
0000000000164468	fmul	d18, d17, d19
000000000016446c	fadd	d7, d7, d18
0000000000164470	add	x13, x20, x27
0000000000164474	ldr	d18, [x10, x13, lsl #3]
0000000000164478	fmul	d18, d17, d18
000000000016447c	fadd	d6, d6, d18
0000000000164480	add	x13, x20, x28
0000000000164484	ldr	d18, [x10, x13, lsl #3]
0000000000164488	fmul	d18, d17, d18
000000000016448c	fadd	d5, d5, d18
0000000000164490	add	x13, x20, x30
0000000000164494	ldr	d18, [x10, x13, lsl #3]
0000000000164498	fmul	d18, d17, d18
000000000016449c	fadd	d4, d4, d18
00000000001644a0	add	x13, x20, x2
00000000001644a4	ldr	d18, [x10, x13, lsl #3]
00000000001644a8	fmul	d18, d17, d18
00000000001644ac	fadd	d3, d3, d18
00000000001644b0	add	x13, x20, x3
00000000001644b4	ldr	d18, [x10, x13, lsl #3]
00000000001644b8	fmul	d18, d17, d18
00000000001644bc	add	x13, x20, x12
00000000001644c0	ldr	d19, [x10, x13, lsl #3]
00000000001644c4	fadd	d2, d2, d18
00000000001644c8	fmul	d17, d17, d19
00000000001644cc	fadd	d1, d1, d17
00000000001644d0	add	x20, x20, #0x1
00000000001644d4	add	x0, x0, x17
00000000001644d8	cmp	x1, x20
00000000001644dc	b.ne	0x164450
00000000001644e0	mov	x26, x14
00000000001644e4	mov	x27, x16
00000000001644e8	mov	x13, x11
00000000001644ec	ldr	x11, [sp, #0x8]
00000000001644f0	mov	w2, #0x5
00000000001644f4	b	0x164514
00000000001644f8	orr	x7, x9, #0x1
00000000001644fc	orr	x19, x9, #0x2
0000000000164500	orr	x21, x9, #0x3
0000000000164504	orr	x22, x9, #0x4
0000000000164508	orr	x23, x9, x2
000000000016450c	orr	x24, x9, #0x6
0000000000164510	orr	x25, x9, #0x7
0000000000164514	mul	x12, x9, x5
0000000000164518	ldr	d17, [x4, x12, lsl #3]
000000000016451c	fmadd	d16, d0, d16, d17
0000000000164520	str	d16, [x4, x12, lsl #3]
0000000000164524	mul	x12, x7, x5
0000000000164528	ldr	d16, [x4, x12, lsl #3]
000000000016452c	fmadd	d7, d0, d7, d16
0000000000164530	str	d7, [x4, x12, lsl #3]
0000000000164534	mul	x12, x19, x5
0000000000164538	ldr	d7, [x4, x12, lsl #3]
000000000016453c	fmadd	d6, d0, d6, d7
0000000000164540	str	d6, [x4, x12, lsl #3]
0000000000164544	mul	x12, x21, x5
0000000000164548	ldr	d6, [x4, x12, lsl #3]
000000000016454c	fmadd	d5, d0, d5, d6
0000000000164550	str	d5, [x4, x12, lsl #3]
0000000000164554	mul	x12, x22, x5
0000000000164558	ldr	d5, [x4, x12, lsl #3]
000000000016455c	fmadd	d4, d0, d4, d5
0000000000164560	str	d4, [x4, x12, lsl #3]
0000000000164564	mul	x12, x23, x5
0000000000164568	ldr	d4, [x4, x12, lsl #3]
000000000016456c	fmadd	d3, d0, d3, d4
0000000000164570	str	d3, [x4, x12, lsl #3]
0000000000164574	mul	x12, x24, x5
0000000000164578	ldr	d3, [x4, x12, lsl #3]
000000000016457c	fmadd	d2, d0, d2, d3
0000000000164580	str	d2, [x4, x12, lsl #3]
0000000000164584	mul	x12, x25, x5
0000000000164588	ldr	d2, [x4, x12, lsl #3]
000000000016458c	fmadd	d1, d0, d1, d2
0000000000164590	str	d1, [x4, x12, lsl #3]
0000000000164594	add	x9, x9, #0x8
0000000000164598	add	x6, x6, x11
000000000016459c	cmp	x13, x9
00000000001645a0	b.gt	0x164308
00000000001645a4	sub	x13, x26, #0x1
00000000001645a8	cmp	x9, x27
00000000001645ac	b.ge	0x16473c
00000000001645b0	ldr	x12, [sp]
00000000001645b4	ldp	x14, x12, [x12]
00000000001645b8	lsl	x15, x12, #4
00000000001645bc	ldr	x11, [sp, #0x10]
00000000001645c0	mul	x0, x9, x11
00000000001645c4	add	x16, x10, x0, lsl #3
00000000001645c8	lsl	x17, x11, #5
00000000001645cc	add	x0, x11, x0
00000000001645d0	add	x2, x10, x0, lsl #3
00000000001645d4	add	x0, x9, #0x2
00000000001645d8	mul	x0, x11, x0
00000000001645dc	add	x6, x10, x0, lsl #3
00000000001645e0	add	x0, x9, #0x3
00000000001645e4	mul	x0, x11, x0
00000000001645e8	add	x7, x10, x0, lsl #3
00000000001645ec	lsl	x19, x12, #3
00000000001645f0	cmp	x1, #0x2
00000000001645f4	b.ge	0x164610
00000000001645f8	mov	x20, #0x0
00000000001645fc	movi.2d	v5, #0000000000000000
0000000000164600	movi.2d	v2, #0000000000000000
0000000000164604	movi.2d	v3, #0000000000000000
0000000000164608	movi.2d	v1, #0000000000000000
000000000016460c	b	0x164674
0000000000164610	mov	x23, #0x0
0000000000164614	movi.2d	v1, #0000000000000000
0000000000164618	mov	x12, x7
000000000016461c	mov	x0, x6
0000000000164620	mov	x3, x2
0000000000164624	movi.2d	v3, #0000000000000000
0000000000164628	mov	x21, x16
000000000016462c	mov	x22, x14
0000000000164630	movi.2d	v2, #0000000000000000
0000000000164634	movi.2d	v5, #0000000000000000
0000000000164638	ldr	q4, [x22]
000000000016463c	ldr	q6, [x21], #0x10
0000000000164640	fmla.2d	v1, v4, v6
0000000000164644	ldr	q6, [x3], #0x10
0000000000164648	fmla.2d	v3, v4, v6
000000000016464c	ldr	q6, [x0], #0x10
0000000000164650	fmla.2d	v2, v4, v6
0000000000164654	ldr	q6, [x12], #0x10
0000000000164658	fmla.2d	v5, v4, v6
000000000016465c	add	x20, x23, #0x2
0000000000164660	add	x24, x23, #0x4
0000000000164664	add	x22, x22, x15
0000000000164668	mov	x23, x20
000000000016466c	cmp	x24, x1
0000000000164670	b.le	0x164638
0000000000164674	faddp.2d	d4, v1
0000000000164678	faddp.2d	d3, v3
000000000016467c	faddp.2d	d2, v2
; ... (truncated 168 instructions)
```

### `Eigen::internal::general_matrix_vector_product<long, double, Eigen::internal::const_blas_data_mapper<double, long, 1>, 1, false, double, Eigen::internal::const_blas_data_mapper<double, long, 0>, false, 0>::run(long, long, Eigen::internal::const_blas_data_mapper<double, long, 1> const&, Eigen::internal::const_blas_data_mapper<double, long, 0> const&, double*, long, double)`

- **符号原名**：`__ZN5Eigen8internal29general_matrix_vector_productIldNS0_22const_blas_data_mapperIdlLi1EEELi1ELb0EdNS2_IdlLi0EEELb0ELi0EE3runEllRKS3_RKS4_Pdld`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：405 行

```asm
00000000001614e0	sub	sp, sp, #0x80
00000000001614e4	stp	x28, x27, [sp, #0x20]
00000000001614e8	stp	x26, x25, [sp, #0x30]
00000000001614ec	stp	x24, x23, [sp, #0x40]
00000000001614f0	stp	x22, x21, [sp, #0x50]
00000000001614f4	stp	x20, x19, [sp, #0x60]
00000000001614f8	stp	x29, x30, [sp, #0x70]
00000000001614fc	ldp	x10, x11, [x2]
0000000000161500	lsl	x8, x11, #3
0000000000161504	sub	x9, x0, #0x3
0000000000161508	stp	x9, x0, [sp, #0x10]
000000000016150c	mov	w9, #0x7d00
0000000000161510	cmp	x8, x9
0000000000161514	ccmp	x0, #0x8, #0x8, ls
0000000000161518	str	x3, [sp, #0x8]
000000000016151c	mov	x9, #0x0
0000000000161520	b.lt	0x1617a4
0000000000161524	sub	x13, x0, #0x7
0000000000161528	ldr	x14, [x3]
000000000016152c	lsl	x15, x11, #6
0000000000161530	mov	w3, #0x5
0000000000161534	mov	x17, x10
0000000000161538	cmp	x1, #0x2
000000000016153c	b.ge	0x161568
0000000000161540	mov	x19, #0x0
0000000000161544	movi.2d	v1, #0000000000000000
0000000000161548	movi.2d	v2, #0000000000000000
000000000016154c	movi.2d	v17, #0000000000000000
0000000000161550	movi.2d	v4, #0000000000000000
0000000000161554	movi.2d	v5, #0000000000000000
0000000000161558	movi.2d	v6, #0000000000000000
000000000016155c	movi.2d	v7, #0000000000000000
0000000000161560	movi.2d	v3, #0000000000000000
0000000000161564	b	0x161608
0000000000161568	mov	x2, #0x0
000000000016156c	movi.2d	v3, #0000000000000000
0000000000161570	movi.2d	v7, #0000000000000000
0000000000161574	mov	x6, x17
0000000000161578	mov	x7, x14
000000000016157c	movi.2d	v6, #0000000000000000
0000000000161580	movi.2d	v5, #0000000000000000
0000000000161584	movi.2d	v4, #0000000000000000
0000000000161588	movi.2d	v17, #0000000000000000
000000000016158c	movi.2d	v2, #0000000000000000
0000000000161590	movi.2d	v1, #0000000000000000
0000000000161594	ldr	q16, [x7], #0x10
0000000000161598	ldr	q18, [x6]
000000000016159c	fmla.2d	v3, v16, v18
00000000001615a0	add	x12, x6, x8
00000000001615a4	add	x16, x12, x8
00000000001615a8	ldr	q18, [x12]
00000000001615ac	fmla.2d	v7, v16, v18
00000000001615b0	ldr	q18, [x16]
00000000001615b4	fmla.2d	v6, v16, v18
00000000001615b8	add	x12, x16, x8
00000000001615bc	add	x16, x12, x8
00000000001615c0	ldr	q18, [x12]
00000000001615c4	fmla.2d	v5, v16, v18
00000000001615c8	ldr	q18, [x16]
00000000001615cc	fmla.2d	v4, v16, v18
00000000001615d0	add	x12, x16, x8
00000000001615d4	add	x16, x12, x8
00000000001615d8	ldr	q18, [x12]
00000000001615dc	fmla.2d	v17, v16, v18
00000000001615e0	ldr	q18, [x16]
00000000001615e4	fmla.2d	v2, v16, v18
00000000001615e8	ldr	q18, [x16, x8]
00000000001615ec	fmla.2d	v1, v16, v18
00000000001615f0	add	x19, x2, #0x2
00000000001615f4	add	x12, x2, #0x4
00000000001615f8	add	x6, x6, #0x10
00000000001615fc	mov	x2, x19
0000000000161600	cmp	x12, x1
0000000000161604	b.le	0x161594
0000000000161608	faddp.2d	d16, v3
000000000016160c	faddp.2d	d7, v7
0000000000161610	faddp.2d	d6, v6
0000000000161614	faddp.2d	d5, v5
0000000000161618	faddp.2d	d4, v4
000000000016161c	faddp.2d	d3, v17
0000000000161620	faddp.2d	d2, v2
0000000000161624	faddp.2d	d1, v1
0000000000161628	orr	x2, x9, #0x1
000000000016162c	cmp	x19, x1
0000000000161630	b.ge	0x1616fc
0000000000161634	mul	x24, x2, x11
0000000000161638	orr	x6, x9, #0x2
000000000016163c	mul	x25, x6, x11
0000000000161640	orr	x7, x9, #0x3
0000000000161644	mul	x26, x7, x11
0000000000161648	orr	x20, x9, #0x4
000000000016164c	mul	x27, x20, x11
0000000000161650	orr	x21, x9, x3
0000000000161654	mul	x28, x21, x11
0000000000161658	orr	x22, x9, #0x6
000000000016165c	mul	x30, x22, x11
0000000000161660	orr	x23, x9, #0x7
0000000000161664	mul	x16, x23, x11
0000000000161668	ldr	d17, [x14, x19, lsl #3]
000000000016166c	ldr	d18, [x17, x19, lsl #3]
0000000000161670	fmul	d18, d17, d18
0000000000161674	fadd	d16, d16, d18
0000000000161678	add	x12, x19, x24
000000000016167c	ldr	d18, [x10, x12, lsl #3]
0000000000161680	fmul	d18, d17, d18
0000000000161684	add	x12, x19, x25
0000000000161688	ldr	d19, [x10, x12, lsl #3]
000000000016168c	fadd	d7, d7, d18
0000000000161690	fmul	d18, d17, d19
0000000000161694	fadd	d6, d6, d18
0000000000161698	add	x12, x19, x26
000000000016169c	ldr	d18, [x10, x12, lsl #3]
00000000001616a0	fmul	d18, d17, d18
00000000001616a4	fadd	d5, d5, d18
00000000001616a8	add	x12, x19, x27
00000000001616ac	ldr	d18, [x10, x12, lsl #3]
00000000001616b0	fmul	d18, d17, d18
00000000001616b4	fadd	d4, d4, d18
00000000001616b8	add	x12, x19, x28
00000000001616bc	ldr	d18, [x10, x12, lsl #3]
00000000001616c0	fmul	d18, d17, d18
00000000001616c4	fadd	d3, d3, d18
00000000001616c8	add	x12, x19, x30
00000000001616cc	ldr	d18, [x10, x12, lsl #3]
00000000001616d0	fmul	d18, d17, d18
00000000001616d4	fadd	d2, d2, d18
00000000001616d8	add	x12, x19, x16
00000000001616dc	ldr	d18, [x10, x12, lsl #3]
00000000001616e0	fmul	d17, d17, d18
00000000001616e4	fadd	d1, d1, d17
00000000001616e8	add	x19, x19, #0x1
00000000001616ec	cmp	x1, x19
00000000001616f0	b.ne	0x161668
00000000001616f4	ldr	x0, [sp, #0x18]
00000000001616f8	b	0x161714
00000000001616fc	orr	x6, x9, #0x2
0000000000161700	orr	x7, x9, #0x3
0000000000161704	orr	x20, x9, #0x4
0000000000161708	orr	x21, x9, x3
000000000016170c	orr	x22, x9, #0x6
0000000000161710	orr	x23, x9, #0x7
0000000000161714	mul	x12, x9, x5
0000000000161718	ldr	d17, [x4, x12, lsl #3]
000000000016171c	fmadd	d16, d0, d16, d17
0000000000161720	str	d16, [x4, x12, lsl #3]
0000000000161724	mul	x12, x2, x5
0000000000161728	ldr	d16, [x4, x12, lsl #3]
000000000016172c	fmadd	d7, d0, d7, d16
0000000000161730	str	d7, [x4, x12, lsl #3]
0000000000161734	mul	x12, x6, x5
0000000000161738	ldr	d7, [x4, x12, lsl #3]
000000000016173c	fmadd	d6, d0, d6, d7
0000000000161740	str	d6, [x4, x12, lsl #3]
0000000000161744	mul	x12, x7, x5
0000000000161748	ldr	d6, [x4, x12, lsl #3]
000000000016174c	fmadd	d5, d0, d5, d6
0000000000161750	str	d5, [x4, x12, lsl #3]
0000000000161754	mul	x12, x20, x5
0000000000161758	ldr	d5, [x4, x12, lsl #3]
000000000016175c	fmadd	d4, d0, d4, d5
0000000000161760	str	d4, [x4, x12, lsl #3]
0000000000161764	mul	x12, x21, x5
0000000000161768	ldr	d4, [x4, x12, lsl #3]
000000000016176c	fmadd	d3, d0, d3, d4
0000000000161770	str	d3, [x4, x12, lsl #3]
0000000000161774	mul	x12, x22, x5
0000000000161778	ldr	d3, [x4, x12, lsl #3]
000000000016177c	fmadd	d2, d0, d2, d3
0000000000161780	str	d2, [x4, x12, lsl #3]
0000000000161784	mul	x12, x23, x5
0000000000161788	ldr	d2, [x4, x12, lsl #3]
000000000016178c	fmadd	d1, d0, d1, d2
0000000000161790	str	d1, [x4, x12, lsl #3]
0000000000161794	add	x9, x9, #0x8
0000000000161798	add	x17, x17, x15
000000000016179c	cmp	x13, x9
00000000001617a0	b.gt	0x161538
00000000001617a4	sub	x12, x0, #0x1
00000000001617a8	str	x12, [sp]
00000000001617ac	ldr	x13, [sp, #0x10]
00000000001617b0	cmp	x9, x13
00000000001617b4	b.ge	0x161980
00000000001617b8	ldr	x12, [sp, #0x8]
00000000001617bc	ldr	x14, [x12]
00000000001617c0	mul	x15, x9, x11
00000000001617c4	add	x16, x10, x15, lsl #3
00000000001617c8	lsl	x17, x11, #5
00000000001617cc	add	x2, x11, x15
00000000001617d0	add	x6, x10, x2, lsl #3
00000000001617d4	add	x12, x9, #0x2
00000000001617d8	mul	x7, x11, x12
00000000001617dc	add	x19, x10, x7, lsl #3
00000000001617e0	add	x12, x9, #0x3
00000000001617e4	mul	x20, x11, x12
00000000001617e8	add	x21, x10, x20, lsl #3
00000000001617ec	lsl	x22, x11, #2
00000000001617f0	cmp	x1, #0x2
00000000001617f4	b.ge	0x161810
00000000001617f8	mov	x26, #0x0
00000000001617fc	movi.2d	v5, #0000000000000000
0000000000161800	movi.2d	v2, #0000000000000000
0000000000161804	movi.2d	v3, #0000000000000000
0000000000161808	movi.2d	v1, #0000000000000000
000000000016180c	b	0x161870
0000000000161810	mov	x28, #0x0
0000000000161814	movi.2d	v1, #0000000000000000
0000000000161818	mov	x23, x21
000000000016181c	mov	x3, x19
0000000000161820	mov	x24, x6
0000000000161824	movi.2d	v3, #0000000000000000
0000000000161828	mov	x25, x16
000000000016182c	mov	x27, x14
0000000000161830	movi.2d	v2, #0000000000000000
0000000000161834	movi.2d	v5, #0000000000000000
0000000000161838	ldr	q4, [x27], #0x10
000000000016183c	ldr	q6, [x25], #0x10
0000000000161840	ldr	q7, [x24], #0x10
0000000000161844	fmla.2d	v1, v4, v6
0000000000161848	fmla.2d	v3, v4, v7
000000000016184c	ldr	q6, [x3], #0x10
0000000000161850	ldr	q7, [x23], #0x10
0000000000161854	fmla.2d	v2, v4, v6
0000000000161858	fmla.2d	v5, v4, v7
000000000016185c	add	x26, x28, #0x2
0000000000161860	add	x12, x28, #0x4
0000000000161864	mov	x28, x26
0000000000161868	cmp	x12, x1
000000000016186c	b.le	0x161838
0000000000161870	faddp.2d	d4, v1
0000000000161874	faddp.2d	d3, v3
0000000000161878	faddp.2d	d2, v2
000000000016187c	faddp.2d	d1, v5
0000000000161880	cmp	x26, x1
0000000000161884	b.ge	0x161908
0000000000161888	mov	x3, #0x0
000000000016188c	add	x27, x14, x26, lsl #3
0000000000161890	add	x24, x9, #0x1
0000000000161894	add	x12, x26, x20
0000000000161898	add	x28, x10, x12, lsl #3
000000000016189c	add	x25, x9, #0x2
00000000001618a0	add	x23, x9, #0x3
00000000001618a4	sub	x30, x1, x26
00000000001618a8	add	x12, x26, x7
00000000001618ac	add	x0, x26, x2
00000000001618b0	add	x12, x10, x12, lsl #3
00000000001618b4	add	x13, x26, x15
00000000001618b8	add	x26, x10, x0, lsl #3
00000000001618bc	add	x0, x10, x13, lsl #3
00000000001618c0	ldr	d5, [x27, x3, lsl #3]
00000000001618c4	ldr	d6, [x0, x3, lsl #3]
; ... (truncated 155 instructions)
```

### `Eigen::ColPivHouseholderQR<Eigen::Matrix<double, -1, -1, 0, -1, -1>>::computeInPlace()`

- **符号原名**：`__ZN5Eigen19ColPivHouseholderQRINS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEEE14computeInPlaceEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：366 行

```asm
00000000001604e0	sub	sp, sp, #0x170
00000000001604e4	stp	d11, d10, [sp, #0xf0]
00000000001604e8	stp	d9, d8, [sp, #0x100]
00000000001604ec	stp	x28, x27, [sp, #0x110]
00000000001604f0	stp	x26, x25, [sp, #0x120]
00000000001604f4	stp	x24, x23, [sp, #0x130]
00000000001604f8	stp	x22, x21, [sp, #0x140]
00000000001604fc	stp	x20, x19, [sp, #0x150]
0000000000160500	stp	x29, x30, [sp, #0x160]
0000000000160504	add	x29, sp, #0x160
0000000000160508	mov	x19, x0
000000000016050c	ldp	x8, x25, [x0, #0x8]
0000000000160510	cmp	x25, x8
0000000000160514	str	x8, [sp, #0x20]
0000000000160518	csel	x26, x25, x8, lt
000000000016051c	add	x0, x0, #0x18
0000000000160520	mov	x1, x26
0000000000160524	bl	__ZN5Eigen15PlainObjectBaseINS_6MatrixIdLin1ELi1ELi0ELin1ELi1EEEE6resizeEl
0000000000160528	add	x0, x19, #0x48
000000000016052c	mov	x1, x25
0000000000160530	bl	__ZN5Eigen15PlainObjectBaseINS_6MatrixIdLi1ELin1ELi1ELi1ELin1EEEE6resizeEl
0000000000160534	add	x0, x19, #0x38
0000000000160538	ldr	x1, [x19, #0x10]
000000000016053c	str	x0, [sp, #0x10]
0000000000160540	bl	__ZN5Eigen15PlainObjectBaseINS_6MatrixIlLi1ELin1ELi1ELi1ELin1EEEE6resizeEl
0000000000160544	add	x23, x19, #0x58
0000000000160548	mov	x0, x23
000000000016054c	mov	x1, x25
0000000000160550	bl	__ZN5Eigen15PlainObjectBaseINS_6MatrixIdLi1ELin1ELi1ELi1ELin1EEEE6resizeEl
0000000000160554	add	x0, x19, #0x68
0000000000160558	str	x0, [sp, #0x28]
000000000016055c	mov	x1, x25
0000000000160560	bl	__ZN5Eigen15PlainObjectBaseINS_6MatrixIdLi1ELin1ELi1ELi1ELin1EEEE6resizeEl
0000000000160564	cmp	x25, #0x0
0000000000160568	b.le	0x1605d4
000000000016056c	mov	x20, #0x0
0000000000160570	ldp	x9, x8, [x19]
0000000000160574	mul	x10, x8, x20
0000000000160578	add	x9, x9, x10, lsl #3
000000000016057c	stp	x9, x8, [sp, #0x70]
0000000000160580	stp	x19, xzr, [sp, #0x88]
0000000000160584	stp	x20, x8, [sp, #0x98]
0000000000160588	cbz	x8, 0x1605a8
000000000016058c	str	x9, [sp, #0x30]
0000000000160590	str	x8, [sp, #0x40]
0000000000160594	add	x0, sp, #0x30
0000000000160598	add	x1, sp, #0x68
000000000016059c	add	x2, sp, #0x70
00000000001605a0	bl	__ZN5Eigen8internal10redux_implINS0_13scalar_sum_opIddEENS0_15redux_evaluatorINS_12CwiseUnaryOpINS0_14scalar_abs2_opIdEEKNS_5BlockINS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEELin1ELi1ELb1EEEEEEELi3ELi0EE3runISD_EEdRKSE_RKS3_RKT_
00000000001605a4	b	0x1605ac
00000000001605a8	movi	d0, #0000000000000000
00000000001605ac	fsqrt	d0, d0
00000000001605b0	ldr	x8, [sp, #0x28]
00000000001605b4	ldr	x8, [x8]
00000000001605b8	str	d0, [x8, x20, lsl #3]
00000000001605bc	ldr	x8, [x23]
00000000001605c0	str	d0, [x8, x20, lsl #3]
00000000001605c4	add	x20, x20, #0x1
00000000001605c8	cmp	x25, x20
00000000001605cc	b.ne	0x160570
00000000001605d0	b	0x1605d8
00000000001605d4	ldr	x8, [x23]
00000000001605d8	str	x8, [sp, #0x70]
00000000001605dc	add	x0, sp, #0x70
00000000001605e0	add	x1, sp, #0x30
00000000001605e4	mov	x2, x23
00000000001605e8	bl	__ZN5Eigen8internal10redux_implINS0_13scalar_max_opIddEENS0_15redux_evaluatorINS_6MatrixIdLi1ELin1ELi1ELi1ELin1EEEEELi3ELi0EE3runIS6_EEdRKS7_RKS3_RKT_
00000000001605ec	stp	xzr, x26, [x19, #0x88]
00000000001605f0	cmp	x26, #0x1
00000000001605f4	b.lt	0x1609e4
00000000001605f8	mov	x27, #0x0
00000000001605fc	str	xzr, [sp, #0x18]
0000000000160600	mov	x21, #0x0
0000000000160604	mov	x8, #0x3cb0000000000000
0000000000160608	fmov	d1, x8
000000000016060c	fmul	d0, d0, d1
0000000000160610	fmul	d0, d0, d0
0000000000160614	ldr	x8, [sp, #0x20]
0000000000160618	scvtf	d1, x8
000000000016061c	fdiv	d8, d0, d1
0000000000160620	neg	x28, x25
0000000000160624	fmov	d9, #1.00000000
0000000000160628	movi	d10, #0000000000000000
000000000016062c	mov	x22, x25
0000000000160630	str	x26, [sp, #0x8]
0000000000160634	ldp	x10, x9, [x19, #0x58]
0000000000160638	sub	x24, x25, x21
000000000016063c	sub	x8, x9, x24
0000000000160640	ldr	d0, [x10, x8, lsl #3]
0000000000160644	cmp	x24, #0x2
0000000000160648	b.lt	0x160684
000000000016064c	mov	x8, #0x0
0000000000160650	add	x9, x9, x28
0000000000160654	add	x9, x10, x9, lsl #3
0000000000160658	fmov	d1, d0
000000000016065c	mov	w10, #0x1
0000000000160660	ldr	d2, [x9, x10, lsl #3]
0000000000160664	fcmp	d2, d1
0000000000160668	fcsel	d0, d2, d0, gt
000000000016066c	csel	x8, x10, x8, gt
0000000000160670	fcsel	d1, d2, d1, gt
0000000000160674	add	x10, x10, #0x1
0000000000160678	cmp	x22, x10
000000000016067c	b.ne	0x160660
0000000000160680	b	0x160688
0000000000160684	mov	x8, #0x0
0000000000160688	ldr	x9, [x19, #0x90]
000000000016068c	cmp	x9, x26
0000000000160690	b.ne	0x1606b4
0000000000160694	fmul	d0, d0, d0
0000000000160698	ldr	x9, [sp, #0x20]
000000000016069c	sub	x9, x9, x21
00000000001606a0	scvtf	d1, x9
00000000001606a4	fmul	d1, d8, d1
00000000001606a8	fcmp	d0, d1
00000000001606ac	b.pl	0x1606b4
00000000001606b0	str	x21, [x19, #0x90]
00000000001606b4	add	x9, x8, x21
00000000001606b8	ldr	x10, [sp, #0x10]
00000000001606bc	ldr	x10, [x10]
00000000001606c0	str	x9, [x10, x21, lsl #3]
00000000001606c4	cbz	x8, 0x1607fc
00000000001606c8	ldp	x10, x11, [x19]
00000000001606cc	mul	x12, x11, x21
00000000001606d0	add	x12, x10, x12, lsl #3
00000000001606d4	ubfx	x13, x12, #3, #1
00000000001606d8	cmp	x13, x11
00000000001606dc	csel	x13, x13, x11, lt
00000000001606e0	tst	x12, #0x7
00000000001606e4	csel	x12, x13, x11, eq
00000000001606e8	sub	x13, x11, x12
00000000001606ec	cmp	x13, #0x0
00000000001606f0	cinc	x14, x13, lt
00000000001606f4	cmp	x12, #0x1
00000000001606f8	b.lt	0x160728
00000000001606fc	add	x15, x8, x21
0000000000160700	mul	x15, x11, x15
0000000000160704	add	x15, x10, x15, lsl #3
0000000000160708	madd	x16, x11, x27, x10
000000000016070c	mov	x17, x12
0000000000160710	ldr	d0, [x16]
0000000000160714	ldr	d1, [x15]
0000000000160718	str	d1, [x16], #0x8
000000000016071c	str	d0, [x15], #0x8
0000000000160720	subs	x17, x17, #0x1
0000000000160724	b.ne	0x160710
0000000000160728	and	x16, x14, #0xfffffffffffffffe
000000000016072c	add	x17, x16, x12
0000000000160730	mul	x15, x11, x27
0000000000160734	cmp	x13, #0x1
0000000000160738	b.le	0x160778
000000000016073c	add	x0, x15, x12, lsl #3
0000000000160740	add	x0, x10, x0
0000000000160744	add	x1, x8, x21
0000000000160748	mul	x1, x11, x1
000000000016074c	lsl	x1, x1, #3
0000000000160750	add	x1, x1, x12, lsl #3
0000000000160754	add	x1, x10, x1
0000000000160758	mov	x2, x12
000000000016075c	ldr	q0, [x1]
0000000000160760	ldr	q1, [x0]
0000000000160764	str	q1, [x1], #0x10
0000000000160768	str	q0, [x0], #0x10
000000000016076c	add	x2, x2, #0x2
0000000000160770	cmp	x2, x17
0000000000160774	b.lt	0x16075c
0000000000160778	cmp	x17, x11
000000000016077c	b.ge	0x1607c4
0000000000160780	asr	x14, x14, #1
0000000000160784	sub	x13, x13, x16
0000000000160788	add	x8, x8, x21
000000000016078c	mul	x8, x11, x8
0000000000160790	lsl	x8, x8, #3
0000000000160794	add	x8, x8, x14, lsl #4
0000000000160798	add	x8, x8, x12, lsl #3
000000000016079c	add	x8, x10, x8
00000000001607a0	add	x11, x15, x14, lsl #4
00000000001607a4	add	x11, x11, x12, lsl #3
00000000001607a8	add	x10, x10, x11
00000000001607ac	ldr	d0, [x10]
00000000001607b0	ldr	d1, [x8]
00000000001607b4	str	d1, [x10], #0x8
00000000001607b8	str	d0, [x8], #0x8
00000000001607bc	subs	x13, x13, #0x1
00000000001607c0	b.ne	0x1607ac
00000000001607c4	ldr	x8, [x23]
00000000001607c8	ldr	d0, [x8, x21, lsl #3]
00000000001607cc	ldr	d1, [x8, x9, lsl #3]
00000000001607d0	str	d1, [x8, x21, lsl #3]
00000000001607d4	str	d0, [x8, x9, lsl #3]
00000000001607d8	ldr	x8, [sp, #0x28]
00000000001607dc	ldr	x8, [x8]
00000000001607e0	ldr	d0, [x8, x21, lsl #3]
00000000001607e4	ldr	d1, [x8, x9, lsl #3]
00000000001607e8	str	d1, [x8, x21, lsl #3]
00000000001607ec	str	d0, [x8, x9, lsl #3]
00000000001607f0	ldr	x8, [sp, #0x18]
00000000001607f4	add	x8, x8, #0x1
00000000001607f8	str	x8, [sp, #0x18]
00000000001607fc	ldp	x8, x9, [x19]
0000000000160800	mul	x10, x9, x21
0000000000160804	add	x8, x8, x10, lsl #3
0000000000160808	ldr	x10, [sp, #0x20]
000000000016080c	sub	x20, x10, x21
0000000000160810	sub	x10, x9, x20
0000000000160814	add	x11, x8, x10, lsl #3
0000000000160818	stp	x11, x20, [sp, #0x70]
000000000016081c	stp	x8, x9, [sp, #0x88]
0000000000160820	stp	x19, xzr, [sp, #0xa0]
0000000000160824	stp	x21, x9, [sp, #0xb0]
0000000000160828	str	x10, [sp, #0xc0]
000000000016082c	str	x9, [sp, #0xd0]
0000000000160830	ldr	x8, [x19, #0x18]
0000000000160834	add	x1, x8, x21, lsl #3
0000000000160838	add	x0, sp, #0x70
000000000016083c	add	x2, sp, #0x68
0000000000160840	bl	__ZN5Eigen10MatrixBaseINS_5BlockINS1_INS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEELin1ELi1ELb1EEELin1ELi1ELb0EEEE22makeHouseholderInPlaceERdS7_
0000000000160844	ldr	d0, [sp, #0x68]
0000000000160848	ldp	x9, x8, [x19]
000000000016084c	mul	x10, x8, x21
0000000000160850	add	x11, x10, x21
0000000000160854	str	d0, [x9, x11, lsl #3]
0000000000160858	ldr	d0, [sp, #0x68]
000000000016085c	fabs	d0, d0
0000000000160860	ldr	d1, [x19, #0x88]
0000000000160864	fcmp	d0, d1
0000000000160868	b.le	0x160870
000000000016086c	str	d0, [x19, #0x88]
0000000000160870	sub	x11, x24, #0x1
0000000000160874	sub	x12, x8, x20
0000000000160878	ldp	x13, x14, [x19, #0x10]
000000000016087c	sub	x13, x13, x11
0000000000160880	add	x15, x9, x12, lsl #3
0000000000160884	mul	x16, x13, x8
0000000000160888	add	x15, x15, x16, lsl #3
000000000016088c	stp	x15, x20, [sp, #0x30]
0000000000160890	stp	x11, x19, [sp, #0x40]
0000000000160894	stp	x12, x13, [sp, #0x50]
0000000000160898	str	x8, [sp, #0x60]
000000000016089c	add	x9, x9, x10, lsl #3
00000000001608a0	sub	x26, x20, #0x1
00000000001608a4	sub	x10, x8, x26
00000000001608a8	add	x11, x9, x10, lsl #3
00000000001608ac	stp	x11, x26, [sp, #0x70]
00000000001608b0	stp	x9, x8, [sp, #0x88]
00000000001608b4	stp	x19, xzr, [sp, #0xa0]
00000000001608b8	stp	x21, x8, [sp, #0xb0]
00000000001608bc	str	x10, [sp, #0xc0]
00000000001608c0	str	x8, [sp, #0xd0]
00000000001608c4	add	x2, x14, x21, lsl #3
; ... (truncated 116 instructions)
```

### `Eigen::internal::general_matrix_matrix_product<long, double, 1, false, double, 0, false, 0, 1>::run(long, long, long, double const*, long, double const*, long, double*, long, long, double, Eigen::internal::level3_blocking<double, double>&, Eigen::internal::GemmParallelInfo<long>*)`

- **符号原名**：`__ZN5Eigen8internal29general_matrix_matrix_productIldLi1ELb0EdLi0ELb0ELi0ELi1EE3runElllPKdlS4_lPdlldRNS0_15level3_blockingIddEEPNS0_16GemmParallelInfoIlEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：328 行

```asm
000000000055ea1c	stp	d9, d8, [sp, #-0x70]!
000000000055ea20	stp	x28, x27, [sp, #0x10]
000000000055ea24	stp	x26, x25, [sp, #0x20]
000000000055ea28	stp	x24, x23, [sp, #0x30]
000000000055ea2c	stp	x22, x21, [sp, #0x40]
000000000055ea30	stp	x20, x19, [sp, #0x50]
000000000055ea34	stp	x29, x30, [sp, #0x60]
000000000055ea38	add	x29, sp, #0x60
000000000055ea3c	sub	sp, sp, #0x110
000000000055ea40	sub	x8, x29, #0x18
000000000055ea44	stur	x7, [x8, #-0x100]
000000000055ea48	stur	x6, [x29, #-0xd0]
000000000055ea4c	sub	x8, x29, #0x40
000000000055ea50	stur	x5, [x8, #-0x100]
000000000055ea54	stur	x4, [x29, #-0xe8]
000000000055ea58	stur	x3, [x29, #-0x100]
000000000055ea5c	ldr	x19, [x29, #0x20]
000000000055ea60	adrp	x8, 1094 ; 0x9a4000
000000000055ea64	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000055ea68	ldr	x8, [x8]
000000000055ea6c	stur	x8, [x29, #-0x70]
000000000055ea70	ldp	x21, x8, [x19, #0x18]
000000000055ea74	ldr	x20, [x19, #0x10]
000000000055ea78	cmp	x20, x0
000000000055ea7c	csel	x9, x20, x0, lt
000000000055ea80	cmp	x21, x1
000000000055ea84	csel	x22, x21, x1, lt
000000000055ea88	stur	x8, [x29, #-0xf8]
000000000055ea8c	sub	x10, x29, #0x28
000000000055ea90	stur	x9, [x10, #-0x100]
000000000055ea94	mul	x23, x9, x8
000000000055ea98	lsr	x8, x23, #61
000000000055ea9c	cbnz	x8, 0x55ee6c
000000000055eaa0	mov	x24, x2
000000000055eaa4	fmov	d8, d0
000000000055eaa8	mov	x26, x1
000000000055eaac	mov	x25, x0
000000000055eab0	ldr	x8, [x19]
000000000055eab4	stur	x8, [x29, #-0xa8]
000000000055eab8	cbz	x8, 0x55eac8
000000000055eabc	sub	x8, x29, #0x60
000000000055eac0	stur	xzr, [x8, #-0x100]
000000000055eac4	b	0x55eb24
000000000055eac8	lsl	x0, x23, #3
000000000055eacc	cmp	x23, #0x4, lsl #12
000000000055ead0	b.hi	0x55eb10
000000000055ead4	add	x9, x0, #0xf
000000000055ead8	adrp	x16, 1094 ; 0x9a4000
000000000055eadc	ldr	x16, [x16, #0xb50] ; literal pool symbol address: ___chkstk_darwin
000000000055eae0	blr	x16
000000000055eae4	mov	x8, sp
000000000055eae8	add	x9, x0, #0x1e
000000000055eaec	and	x9, x9, #0xfffffffffffffff0
000000000055eaf0	sub	x8, x8, x9
000000000055eaf4	mov	sp, x8
000000000055eaf8	add	x8, x8, #0xf
000000000055eafc	and	x8, x8, #0xfffffffffffffff0
000000000055eb00	sub	x9, x29, #0x60
000000000055eb04	stur	x8, [x9, #-0x100]
000000000055eb08	stur	x8, [x29, #-0xa8]
000000000055eb0c	b	0x55eb24
000000000055eb10	bl	0x889664 ; symbol stub for: _malloc
000000000055eb14	stur	x0, [x29, #-0xa8]
000000000055eb18	sub	x8, x29, #0x60
000000000055eb1c	stur	x0, [x8, #-0x100]
000000000055eb20	cbz	x0, 0x55ee6c
000000000055eb24	ldur	x8, [x29, #-0xf8]
000000000055eb28	mul	x9, x22, x8
000000000055eb2c	lsr	x8, x9, #61
000000000055eb30	cbnz	x8, 0x55ee8c
000000000055eb34	ldr	x19, [x19, #0x8]
000000000055eb38	sub	x8, x29, #0x50
000000000055eb3c	stur	x23, [x8, #-0x100]
000000000055eb40	sub	x8, x29, #0x58
000000000055eb44	stur	x9, [x8, #-0x100]
000000000055eb48	cbz	x19, 0x55eb58
000000000055eb4c	sub	x8, x29, #0x68
000000000055eb50	stur	xzr, [x8, #-0x100]
000000000055eb54	b	0x55ebb0
000000000055eb58	lsl	x0, x9, #3
000000000055eb5c	cmp	x9, #0x4, lsl #12
000000000055eb60	b.hi	0x55eb9c
000000000055eb64	add	x9, x0, #0xf
000000000055eb68	adrp	x16, 1094 ; 0x9a4000
000000000055eb6c	ldr	x16, [x16, #0xb50] ; literal pool symbol address: ___chkstk_darwin
000000000055eb70	blr	x16
000000000055eb74	mov	x8, sp
000000000055eb78	add	x9, x0, #0x1e
000000000055eb7c	and	x9, x9, #0xfffffffffffffff0
000000000055eb80	sub	x8, x8, x9
000000000055eb84	mov	sp, x8
000000000055eb88	add	x8, x8, #0xf
000000000055eb8c	and	x19, x8, #0xfffffffffffffff0
000000000055eb90	sub	x8, x29, #0x68
000000000055eb94	stur	x19, [x8, #-0x100]
000000000055eb98	b	0x55ebb0
000000000055eb9c	bl	0x889664 ; symbol stub for: _malloc
000000000055eba0	mov	x19, x0
000000000055eba4	sub	x8, x29, #0x68
000000000055eba8	stur	x0, [x8, #-0x100]
000000000055ebac	cbz	x0, 0x55eeb4
000000000055ebb0	cmp	x20, x25
000000000055ebb4	ldur	x8, [x29, #-0xf8]
000000000055ebb8	ccmp	x8, x24, #0x0, lt
000000000055ebbc	ccmp	x21, x26, #0x8, eq
000000000055ebc0	cset	w8, lt
000000000055ebc4	sub	x9, x29, #0x44
000000000055ebc8	stur	w8, [x9, #-0x100]
000000000055ebcc	cmp	x25, #0x1
000000000055ebd0	b.lt	0x55edf8
000000000055ebd4	mov	x8, #0x0
000000000055ebd8	ldr	x10, [x29, #0x18]
000000000055ebdc	ldur	x9, [x29, #-0xf8]
000000000055ebe0	lsl	x9, x9, #3
000000000055ebe4	sub	x11, x29, #0x10
000000000055ebe8	stur	x9, [x11, #-0x100]
000000000055ebec	ldur	x9, [x29, #-0xd0]
000000000055ebf0	mul	x9, x9, x22
000000000055ebf4	lsl	x9, x9, #3
000000000055ebf8	stur	x9, [x29, #-0xc0]
000000000055ebfc	sub	x9, x29, #0x28
000000000055ec00	ldur	x9, [x9, #-0x100]
000000000055ec04	lsl	x9, x9, #3
000000000055ec08	sub	x11, x29, #0x38
000000000055ec0c	stur	x9, [x11, #-0x100]
000000000055ec10	stur	x10, [x29, #-0xb8]
000000000055ec14	mul	x9, x10, x22
000000000055ec18	lsl	x9, x9, #3
000000000055ec1c	stur	x9, [x29, #-0xc8]
000000000055ec20	sub	x9, x29, #0x8
000000000055ec24	stur	x24, [x9, #-0x100]
000000000055ec28	sub	x9, x29, #0x30
000000000055ec2c	stur	x25, [x9, #-0x100]
000000000055ec30	sub	x9, x29, #0x28
000000000055ec34	ldur	x9, [x9, #-0x100]
000000000055ec38	add	x9, x8, x9
000000000055ec3c	cmp	x9, x25
000000000055ec40	sub	x10, x29, #0x20
000000000055ec44	stur	x9, [x10, #-0x100]
000000000055ec48	csel	x9, x9, x25, lt
000000000055ec4c	cmp	x24, #0x1
000000000055ec50	b.lt	0x55edc0
000000000055ec54	mov	x10, #0x0
000000000055ec58	sub	x9, x9, x8
000000000055ec5c	stur	x9, [x29, #-0xa0]
000000000055ec60	ldur	x9, [x29, #-0xe8]
000000000055ec64	mul	x9, x8, x9
000000000055ec68	stur	x9, [x29, #-0xf0]
000000000055ec6c	cmp	x8, #0x0
000000000055ec70	cset	w8, eq
000000000055ec74	sub	x9, x29, #0x44
000000000055ec78	ldur	w9, [x9, #-0x100]
000000000055ec7c	orr	w8, w9, w8
000000000055ec80	stur	w8, [x29, #-0xac]
000000000055ec84	sub	x8, x29, #0x40
000000000055ec88	ldur	x8, [x8, #-0x100]
000000000055ec8c	stur	x8, [x29, #-0xd8]
000000000055ec90	ldur	x9, [x29, #-0xf8]
000000000055ec94	add	x20, x10, x9
000000000055ec98	cmp	x20, x24
000000000055ec9c	csel	x9, x20, x24, lt
000000000055eca0	sub	x27, x9, x10
000000000055eca4	ldur	x9, [x29, #-0xf0]
000000000055eca8	add	x8, x10, x9
000000000055ecac	ldur	x9, [x29, #-0x100]
000000000055ecb0	add	x11, x9, x8, lsl #3
000000000055ecb4	ldur	x8, [x29, #-0xe8]
000000000055ecb8	stp	x11, x8, [x29, #-0x98]
000000000055ecbc	sub	x0, x29, #0x78
000000000055ecc0	sub	x2, x29, #0x98
000000000055ecc4	ldp	x1, x4, [x29, #-0xa8]
000000000055ecc8	mov	x3, x27
000000000055eccc	mov	x5, #0x0
000000000055ecd0	mov	x6, #0x0
000000000055ecd4	bl	__ZN5Eigen8internal13gemm_pack_lhsIdlNS0_22const_blas_data_mapperIdlLi1EEELi6ELi2E19__simd128_float64_tLi1ELb0ELb0EEclEPdRKS3_llll
000000000055ecd8	stur	x20, [x29, #-0xe0]
000000000055ecdc	cmp	x26, #0x1
000000000055ece0	b.lt	0x55ed9c
000000000055ece4	mov	x24, #0x0
000000000055ece8	mov	x25, #0x0
000000000055ecec	sub	x8, x29, #0x18
000000000055ecf0	ldur	x21, [x8, #-0x100]
000000000055ecf4	ldur	x28, [x29, #-0xd8]
000000000055ecf8	mov	x23, x22
000000000055ecfc	cmp	x26, x23
000000000055ed00	csel	x8, x26, x23, lt
000000000055ed04	add	x20, x8, x24
000000000055ed08	ldur	w8, [x29, #-0xac]
000000000055ed0c	cbz	w8, 0x55ed38
000000000055ed10	ldur	x8, [x29, #-0xd0]
000000000055ed14	stp	x28, x8, [x29, #-0x98]
000000000055ed18	sub	x0, x29, #0x80
000000000055ed1c	sub	x2, x29, #0x98
000000000055ed20	mov	x1, x19
000000000055ed24	mov	x3, x27
000000000055ed28	mov	x4, x20
000000000055ed2c	mov	x5, #0x0
000000000055ed30	mov	x6, #0x0
000000000055ed34	bl	__ZN5Eigen8internal13gemm_pack_rhsIdlNS0_22const_blas_data_mapperIdlLi0EEELi4ELi0ELb0ELb0EEclEPdRKS3_llll
000000000055ed38	ldur	x8, [x29, #-0xb8]
000000000055ed3c	stp	x21, x8, [x29, #-0x98]
000000000055ed40	sub	sp, sp, #0x20
000000000055ed44	stp	xzr, xzr, [sp, #0x8]
000000000055ed48	sub	x0, x29, #0x88
000000000055ed4c	sub	x1, x29, #0x98
000000000055ed50	mov	x8, #-0x1
000000000055ed54	str	x8, [sp]
000000000055ed58	ldp	x2, x4, [x29, #-0xa8]
000000000055ed5c	mov	x3, x19
000000000055ed60	mov	x5, x27
000000000055ed64	mov	x6, x20
000000000055ed68	fmov	d0, d8
000000000055ed6c	mov	x7, #-0x1
000000000055ed70	bl	__ZN5Eigen8internal11gebp_kernelIddlNS0_16blas_data_mapperIdlLi0ELi0ELi1EEELi6ELi4ELb0ELb0EEclERKS3_PKdS8_llldllll
000000000055ed74	add	sp, sp, #0x20
000000000055ed78	add	x23, x23, x22
000000000055ed7c	sub	x24, x24, x22
000000000055ed80	ldur	x8, [x29, #-0xc0]
000000000055ed84	add	x28, x28, x8
000000000055ed88	ldur	x8, [x29, #-0xc8]
000000000055ed8c	add	x21, x21, x8
000000000055ed90	add	x25, x25, x22
000000000055ed94	cmp	x25, x26
000000000055ed98	b.lt	0x55ecfc
000000000055ed9c	sub	x8, x29, #0x10
000000000055eda0	ldur	x8, [x8, #-0x100]
000000000055eda4	ldp	x10, x9, [x29, #-0xe0]
000000000055eda8	add	x9, x9, x8
000000000055edac	stur	x9, [x29, #-0xd8]
000000000055edb0	sub	x8, x29, #0x8
000000000055edb4	ldur	x24, [x8, #-0x100]
000000000055edb8	cmp	x10, x24
000000000055edbc	b.lt	0x55ec90
000000000055edc0	sub	x8, x29, #0x18
000000000055edc4	ldur	x8, [x8, #-0x100]
000000000055edc8	sub	x9, x29, #0x38
000000000055edcc	ldur	x9, [x9, #-0x100]
000000000055edd0	add	x8, x8, x9
000000000055edd4	sub	x9, x29, #0x18
000000000055edd8	stur	x8, [x9, #-0x100]
000000000055eddc	sub	x8, x29, #0x20
000000000055ede0	ldur	x9, [x8, #-0x100]
000000000055ede4	mov	x8, x9
000000000055ede8	sub	x10, x29, #0x30
000000000055edec	ldur	x25, [x10, #-0x100]
000000000055edf0	cmp	x9, x25
000000000055edf4	b.lt	0x55ec30
000000000055edf8	sub	x8, x29, #0x58
000000000055edfc	ldur	x8, [x8, #-0x100]
000000000055ee00	cmp	x8, #0x4, lsl #12
; ... (truncated 78 instructions)
```

### `Eigen::ComputationInfo Eigen::internal::computeFromTridiagonal_impl<Eigen::Matrix<double, -1, -1, 0, -1, -1>, Eigen::Matrix<double, -1, 1, 0, -1, 1>, Eigen::Matrix<double, -1, 1, 0, -1, 1>>(Eigen::Matrix<double, -1, 1, 0, -1, 1>&, Eigen::Matrix<double, -1, 1, 0, -1, 1>&, long, bool, Eigen::Matrix<double, -1, -1, 0, -1, -1>&)`

- **符号原名**：`__ZN5Eigen8internal27computeFromTridiagonal_implINS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEENS2_IdLin1ELi1ELi0ELin1ELi1EEES4_EENS_15ComputationInfoERT0_RT1_lbRT_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：322 行

```asm
000000000055f358	sub	sp, sp, #0xf0
000000000055f35c	stp	d11, d10, [sp, #0x70]
000000000055f360	stp	d9, d8, [sp, #0x80]
000000000055f364	stp	x28, x27, [sp, #0x90]
000000000055f368	stp	x26, x25, [sp, #0xa0]
000000000055f36c	stp	x24, x23, [sp, #0xb0]
000000000055f370	stp	x22, x21, [sp, #0xc0]
000000000055f374	stp	x20, x19, [sp, #0xd0]
000000000055f378	stp	x29, x30, [sp, #0xe0]
000000000055f37c	add	x29, sp, #0xe0
000000000055f380	ldr	x23, [x0, #0x8]
000000000055f384	mul	x11, x23, x2
000000000055f388	cmp	x23, #0x2
000000000055f38c	b.lt	0x55f69c
000000000055f390	mov	x12, #0x0
000000000055f394	mov	x14, #0x0
000000000055f398	sub	x7, x23, #0x1
000000000055f39c	cmp	x11, #0x0
000000000055f3a0	csel	x13, x11, xzr, gt
000000000055f3a4	add	x8, x13, #0x1
000000000055f3a8	str	x8, [sp]
000000000055f3ac	mov	x27, #0x3cc0000000000000
000000000055f3b0	mov	x28, #0x10000000000000
000000000055f3b4	fmov	d8, #0.50000000
000000000055f3b8	fmov	d9, #1.00000000
000000000055f3bc	fmov	d10, #-1.00000000
000000000055f3c0	mov	x24, x7
000000000055f3c4	cmp	x14, x24
000000000055f3c8	b.ge	0x55f428
000000000055f3cc	ldr	x10, [x1]
000000000055f3d0	ldr	x9, [x0]
000000000055f3d4	sub	x8, x24, x14
000000000055f3d8	add	x9, x9, x14, lsl #3
000000000055f3dc	add	x9, x9, #0x8
000000000055f3e0	add	x10, x10, x14, lsl #3
000000000055f3e4	ldr	d0, [x10]
000000000055f3e8	fabs	d0, d0
000000000055f3ec	ldp	d1, d2, [x9, #-0x8]
000000000055f3f0	fabs	d1, d1
000000000055f3f4	fabs	d2, d2
000000000055f3f8	fadd	d1, d1, d2
000000000055f3fc	fmov	d2, x27
000000000055f400	fmul	d1, d1, d2
000000000055f404	fmov	d2, x28
000000000055f408	fcmp	d0, d2
000000000055f40c	fccmp	d0, d1, #0x0, hi
000000000055f410	b.hi	0x55f418
000000000055f414	str	xzr, [x10]
000000000055f418	add	x9, x9, #0x8
000000000055f41c	add	x10, x10, #0x8
000000000055f420	subs	x8, x8, #0x1
000000000055f424	b.ne	0x55f3e4
000000000055f428	ldr	x20, [x1]
000000000055f42c	sub	x8, x20, #0x8
000000000055f430	sub	x10, x24, #0x1
000000000055f434	subs	x22, x24, #0x1
000000000055f438	b.lt	0x55f6ac
000000000055f43c	mov	x9, x10
000000000055f440	ldr	d0, [x8, x24, lsl #3]
000000000055f444	sub	x10, x10, #0x1
000000000055f448	fcmp	d0, #0.0
000000000055f44c	mov	x24, x22
000000000055f450	b.eq	0x55f434
000000000055f454	cmp	x12, x13
000000000055f458	b.eq	0x55f6a8
000000000055f45c	add	x12, x12, #0x1
000000000055f460	add	x24, x22, #0x1
000000000055f464	stp	x11, x7, [sp, #0x20]
000000000055f468	stp	x12, x1, [sp, #0x10]
000000000055f46c	str	x13, [sp, #0x8]
000000000055f470	add	x10, x9, #0x1
000000000055f474	cmp	x10, #0x2
000000000055f478	b.lo	0x55f498
000000000055f47c	ldr	d1, [x8, x9, lsl #3]
000000000055f480	sub	x9, x9, #0x1
000000000055f484	fcmp	d1, #0.0
000000000055f488	b.ne	0x55f470
000000000055f48c	add	x25, x9, #0x2
000000000055f490	add	x9, x9, #0x1
000000000055f494	b	0x55f4a0
000000000055f498	mov	x9, #0x0
000000000055f49c	mov	w25, #0x1
000000000055f4a0	ldr	x21, [x0]
000000000055f4a4	ldr	x8, [x4]
000000000055f4a8	cmp	w3, #0x0
000000000055f4ac	csel	x19, x8, xzr, ne
000000000055f4b0	add	x8, x21, x22, lsl #3
000000000055f4b4	ldp	d2, d1, [x8]
000000000055f4b8	fsub	d2, d2, d1
000000000055f4bc	fmul	d2, d2, d8
000000000055f4c0	fcmp	d2, #0.0
000000000055f4c4	fabs	d4, d0
000000000055f4c8	str	x4, [sp, #0x40]
000000000055f4cc	str	w3, [sp, #0x3c]
000000000055f4d0	str	x0, [sp, #0x30]
000000000055f4d4	b.ne	0x55f4e0
000000000055f4d8	fsub	d0, d1, d4
000000000055f4dc	b	0x55f554
000000000055f4e0	fabs	d6, d2
000000000055f4e4	fcmp	d6, d4
000000000055f4e8	fcsel	d5, d4, d6, mi
000000000055f4ec	movi	d3, #0000000000000000
000000000055f4f0	fcmp	d5, #0.0
000000000055f4f4	b.eq	0x55f510
000000000055f4f8	fcmp	d6, d4
000000000055f4fc	fcsel	d3, d6, d4, mi
000000000055f500	fdiv	d3, d3, d5
000000000055f504	fmadd	d3, d3, d3, d9
000000000055f508	fsqrt	d3, d3
000000000055f50c	fmul	d3, d5, d3
000000000055f510	fmul	d4, d0, d0
000000000055f514	fcmp	d4, #0.0
000000000055f518	b.ne	0x55f53c
000000000055f51c	fcmp	d2, #0.0
000000000055f520	fcsel	d4, d9, d10, gt
000000000055f524	fadd	d2, d2, d4
000000000055f528	fdiv	d3, d0, d3
000000000055f52c	fneg	d0, d0
000000000055f530	fdiv	d0, d0, d2
000000000055f534	fmadd	d0, d0, d3, d1
000000000055f538	b	0x55f554
000000000055f53c	fneg	d0, d3
000000000055f540	fcmp	d2, #0.0
000000000055f544	fcsel	d0, d3, d0, gt
000000000055f548	fadd	d0, d2, d0
000000000055f54c	fdiv	d0, d4, d0
000000000055f550	fsub	d0, d1, d0
000000000055f554	ldr	d1, [x21, x9, lsl #3]
000000000055f558	fsub	d0, d1, d0
000000000055f55c	str	d0, [sp, #0x68]
000000000055f560	str	x9, [sp, #0x48]
000000000055f564	ldr	d0, [x20, x9, lsl #3]
000000000055f568	str	d0, [sp, #0x60]
000000000055f56c	cmp	x25, x24
000000000055f570	b.gt	0x55f684
000000000055f574	ldr	x8, [sp, #0x48]
000000000055f578	mov	x26, x8
000000000055f57c	add	x0, sp, #0x50
000000000055f580	add	x1, sp, #0x68
000000000055f584	add	x2, sp, #0x60
000000000055f588	mov	x3, #0x0
000000000055f58c	bl	__ZN5Eigen14JacobiRotationIdE10makeGivensERKdS3_PdNS_8internal10false_typeE
000000000055f590	ldr	d3, [x21, x26, lsl #3]
000000000055f594	ldp	d1, d0, [sp, #0x50]
000000000055f598	ldr	d4, [x20, x26, lsl #3]
000000000055f59c	fmul	d2, d1, d4
000000000055f5a0	fmadd	d5, d0, d3, d2
000000000055f5a4	add	x8, x26, #0x1
000000000055f5a8	ldr	d6, [x21, x8, lsl #3]
000000000055f5ac	fmul	d2, d1, d6
000000000055f5b0	fmadd	d7, d0, d4, d2
000000000055f5b4	fneg	d2, d0
000000000055f5b8	fmul	d16, d4, d2
000000000055f5bc	fmadd	d3, d1, d3, d16
000000000055f5c0	fmul	d6, d6, d2
000000000055f5c4	fmadd	d4, d1, d4, d6
000000000055f5c8	fmul	d4, d4, d2
000000000055f5cc	fmadd	d3, d1, d3, d4
000000000055f5d0	str	d3, [x21, x26, lsl #3]
000000000055f5d4	fmul	d3, d1, d7
000000000055f5d8	fmadd	d3, d0, d5, d3
000000000055f5dc	str	d3, [x21, x8, lsl #3]
000000000055f5e0	fmul	d3, d7, d2
000000000055f5e4	fmadd	d3, d1, d5, d3
000000000055f5e8	str	d3, [x20, x26, lsl #3]
000000000055f5ec	cmp	x26, x25
000000000055f5f0	b.lt	0x55f60c
000000000055f5f4	add	x9, x20, x26, lsl #3
000000000055f5f8	ldur	d4, [x9, #-0x8]
000000000055f5fc	ldr	d5, [sp, #0x60]
000000000055f600	fmul	d5, d5, d2
000000000055f604	fmadd	d4, d1, d4, d5
000000000055f608	stur	d4, [x9, #-0x8]
000000000055f60c	str	d3, [sp, #0x68]
000000000055f610	cmp	x26, x22
000000000055f614	b.ge	0x55f62c
000000000055f618	ldr	d3, [x20, x8, lsl #3]
000000000055f61c	fmul	d4, d3, d2
000000000055f620	str	d4, [sp, #0x60]
000000000055f624	fmul	d3, d1, d3
000000000055f628	str	d3, [x20, x8, lsl #3]
000000000055f62c	cbz	x19, 0x55f67c
000000000055f630	fcmp	d1, d9
000000000055f634	b.ne	0x55f640
000000000055f638	fcmp	d0, #0.0
000000000055f63c	b.eq	0x55f67c
000000000055f640	mul	x9, x8, x23
000000000055f644	add	x9, x19, x9, lsl #3
000000000055f648	mul	x10, x26, x23
000000000055f64c	add	x10, x19, x10, lsl #3
000000000055f650	mov	x11, x23
000000000055f654	ldr	d3, [x10]
000000000055f658	ldr	d4, [x9]
000000000055f65c	fmul	d5, d4, d2
000000000055f660	fmadd	d5, d1, d3, d5
000000000055f664	str	d5, [x10], #0x8
000000000055f668	fmul	d4, d1, d4
000000000055f66c	fmadd	d3, d0, d3, d4
000000000055f670	str	d3, [x9], #0x8
000000000055f674	subs	x11, x11, #0x1
000000000055f678	b.ne	0x55f654
000000000055f67c	cmp	x24, x8
000000000055f680	b.ne	0x55f578
000000000055f684	ldp	x4, x14, [sp, #0x40]
000000000055f688	ldr	w3, [sp, #0x3c]
000000000055f68c	ldp	x7, x0, [sp, #0x28]
000000000055f690	ldp	x1, x11, [sp, #0x18]
000000000055f694	ldp	x13, x12, [sp, #0x8]
000000000055f698	b	0x55f3c4
000000000055f69c	lsr	x8, x11, #62
000000000055f6a0	and	w0, w8, #0x2
000000000055f6a4	b	0x55f838
000000000055f6a8	ldr	x12, [sp]
000000000055f6ac	cmp	x12, x11
000000000055f6b0	cset	w8, gt
000000000055f6b4	b.le	0x55f6c0
000000000055f6b8	lsl	w0, w8, #1
000000000055f6bc	b	0x55f838
000000000055f6c0	mov	x8, #0x0
000000000055f6c4	mov	x9, #0x0
000000000055f6c8	mov	x10, x23
000000000055f6cc	subs	x11, x23, x9
000000000055f6d0	b.eq	0x55f820
000000000055f6d4	cmp	x11, #0x2
000000000055f6d8	b.lt	0x55f820
000000000055f6dc	mov	x11, #0x0
000000000055f6e0	ldr	x12, [x0]
000000000055f6e4	ldr	d0, [x12, x9, lsl #3]
000000000055f6e8	add	x13, x12, x8
000000000055f6ec	fmov	d1, d0
000000000055f6f0	mov	w14, #0x1
000000000055f6f4	ldr	d2, [x13, x14, lsl #3]
000000000055f6f8	fcmp	d2, d1
000000000055f6fc	csel	x11, x14, x11, mi
000000000055f700	fcsel	d1, d2, d1, mi
000000000055f704	add	x14, x14, #0x1
000000000055f708	cmp	x10, x14
000000000055f70c	b.ne	0x55f6f4
000000000055f710	cmp	x11, #0x1
000000000055f714	b.lt	0x55f820
000000000055f718	add	x13, x11, x9
000000000055f71c	ldr	d1, [x12, x13, lsl #3]
000000000055f720	str	d1, [x12, x9, lsl #3]
000000000055f724	str	d0, [x12, x13, lsl #3]
000000000055f728	cbz	w3, 0x55f820
000000000055f72c	ldp	x12, x13, [x4]
000000000055f730	mul	x14, x13, x9
000000000055f734	add	x14, x12, x14, lsl #3
000000000055f738	ubfx	x15, x14, #3, #1
000000000055f73c	cmp	x15, x13
; ... (truncated 72 instructions)
```

### `Eigen::internal::general_matrix_vector_product<long, double, Eigen::internal::const_blas_data_mapper<double, long, 0>, 0, false, double, Eigen::internal::const_blas_data_mapper<double, long, 1>, false, 0>::run(long, long, Eigen::internal::const_blas_data_mapper<double, long, 0> const&, Eigen::internal::const_blas_data_mapper<double, long, 1> const&, double*, long, double)`

- **符号原名**：`__ZN5Eigen8internal29general_matrix_vector_productIldNS0_22const_blas_data_mapperIdlLi0EEELi0ELb0EdNS2_IdlLi1EEELb0ELi0EE3runEllRKS3_RKS4_Pdld`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：270 行

```asm
000000000016273c	stp	x28, x27, [sp, #-0x60]!
0000000000162740	stp	x26, x25, [sp, #0x10]
0000000000162744	stp	x24, x23, [sp, #0x20]
0000000000162748	stp	x22, x21, [sp, #0x30]
000000000016274c	stp	x20, x19, [sp, #0x40]
0000000000162750	stp	x29, x30, [sp, #0x50]
0000000000162754	ldr	x6, [x2, #0x8]
0000000000162758	ubfx	x8, x6, #5, #56
000000000016275c	mov	w9, #0x4
0000000000162760	mov	w10, #0x10
0000000000162764	cmp	x8, #0x7d
0000000000162768	csel	x8, x10, x9, lo
000000000016276c	cmp	x1, #0x80
0000000000162770	csel	x8, x1, x8, lt
0000000000162774	cmp	x1, #0x1
0000000000162778	b.lt	0x162b58
000000000016277c	mov	x9, #0x0
0000000000162780	mov	x10, #0x0
0000000000162784	mov	x19, #0x0
0000000000162788	ldr	x11, [x2]
000000000016278c	sub	x12, x0, #0xf
0000000000162790	sub	x13, x0, #0x7
0000000000162794	sub	x14, x0, #0x5
0000000000162798	sub	x15, x0, #0x3
000000000016279c	sub	x16, x0, #0x1
00000000001627a0	lsl	x17, x6, #3
00000000001627a4	lsl	x2, x8, #3
00000000001627a8	add	x5, x11, #0x40
00000000001627ac	mul	x6, x8, x6
00000000001627b0	lsl	x7, x6, #3
00000000001627b4	mov	x20, x11
00000000001627b8	add	x21, x19, x8
00000000001627bc	cmp	x21, x1
00000000001627c0	csel	x22, x21, x1, lt
00000000001627c4	cmp	x0, #0x10
00000000001627c8	b.lt	0x1628cc
00000000001627cc	mov	x23, #0x0
00000000001627d0	mov	x24, x5
00000000001627d4	movi.2d	v1, #0000000000000000
00000000001627d8	movi.2d	v2, #0000000000000000
00000000001627dc	movi.2d	v3, #0000000000000000
00000000001627e0	movi.2d	v4, #0000000000000000
00000000001627e4	movi.2d	v5, #0000000000000000
00000000001627e8	movi.2d	v6, #0000000000000000
00000000001627ec	movi.2d	v16, #0000000000000000
00000000001627f0	movi.2d	v7, #0000000000000000
00000000001627f4	cmp	x19, x22
00000000001627f8	b.ge	0x162874
00000000001627fc	ldp	x25, x26, [x3]
0000000000162800	movi.2d	v7, #0000000000000000
0000000000162804	movi.2d	v16, #0000000000000000
0000000000162808	madd	x25, x10, x26, x25
000000000016280c	lsl	x26, x26, #3
0000000000162810	mov	x27, x24
0000000000162814	mov	x28, x19
0000000000162818	movi.2d	v6, #0000000000000000
000000000016281c	movi.2d	v5, #0000000000000000
0000000000162820	movi.2d	v4, #0000000000000000
0000000000162824	movi.2d	v3, #0000000000000000
0000000000162828	movi.2d	v2, #0000000000000000
000000000016282c	movi.2d	v1, #0000000000000000
0000000000162830	ld1r.2d	{ v17 }, [x25], x26
0000000000162834	ldp	q18, q19, [x27, #-0x40]
0000000000162838	fmla.2d	v7, v17, v18
000000000016283c	fmla.2d	v16, v17, v19
0000000000162840	ldp	q18, q19, [x27, #-0x20]
0000000000162844	fmla.2d	v6, v17, v18
0000000000162848	fmla.2d	v5, v17, v19
000000000016284c	ldp	q18, q19, [x27]
0000000000162850	fmla.2d	v4, v17, v18
0000000000162854	fmla.2d	v3, v17, v19
0000000000162858	ldp	q18, q19, [x27, #0x20]
000000000016285c	fmla.2d	v2, v17, v18
0000000000162860	fmla.2d	v1, v17, v19
0000000000162864	add	x28, x28, #0x1
0000000000162868	add	x27, x27, x17
000000000016286c	cmp	x28, x22
0000000000162870	b.lt	0x162830
0000000000162874	add	x25, x4, x23, lsl #3
0000000000162878	ldp	q17, q18, [x25]
000000000016287c	fmla.2d	v17, v7, v0[0]
0000000000162880	fmla.2d	v18, v16, v0[0]
0000000000162884	stp	q17, q18, [x25]
0000000000162888	ldp	q7, q16, [x25, #0x20]
000000000016288c	fmla.2d	v7, v6, v0[0]
0000000000162890	fmla.2d	v16, v5, v0[0]
0000000000162894	stp	q7, q16, [x25, #0x20]
0000000000162898	ldp	q5, q6, [x25, #0x40]
000000000016289c	fmla.2d	v5, v4, v0[0]
00000000001628a0	fmla.2d	v6, v3, v0[0]
00000000001628a4	stp	q5, q6, [x25, #0x40]
00000000001628a8	ldp	q3, q4, [x25, #0x60]
00000000001628ac	fmla.2d	v3, v2, v0[0]
00000000001628b0	fmla.2d	v4, v1, v0[0]
00000000001628b4	stp	q3, q4, [x25, #0x60]
00000000001628b8	add	x23, x23, #0x10
00000000001628bc	add	x24, x24, #0x80
00000000001628c0	cmp	x23, x12
00000000001628c4	b.lt	0x1627d4
00000000001628c8	b	0x1628d0
00000000001628cc	mov	x23, #0x0
00000000001628d0	cmp	x23, x13
00000000001628d4	b.ge	0x16296c
00000000001628d8	movi.2d	v1, #0000000000000000
00000000001628dc	movi.2d	v2, #0000000000000000
00000000001628e0	movi.2d	v4, #0000000000000000
00000000001628e4	movi.2d	v3, #0000000000000000
00000000001628e8	cmp	x19, x22
00000000001628ec	b.ge	0x162944
00000000001628f0	ldp	x24, x25, [x3]
00000000001628f4	madd	x24, x25, x10, x24
00000000001628f8	lsl	x25, x25, #3
00000000001628fc	add	x26, x23, x9
0000000000162900	add	x26, x11, x26, lsl #3
0000000000162904	movi.2d	v3, #0000000000000000
0000000000162908	mov	x27, x19
000000000016290c	movi.2d	v4, #0000000000000000
0000000000162910	movi.2d	v2, #0000000000000000
0000000000162914	movi.2d	v1, #0000000000000000
0000000000162918	ld1r.2d	{ v5 }, [x24], x25
000000000016291c	ldp	q6, q7, [x26]
0000000000162920	fmla.2d	v3, v5, v6
0000000000162924	fmla.2d	v4, v5, v7
0000000000162928	ldp	q6, q7, [x26, #0x20]
000000000016292c	fmla.2d	v2, v5, v6
0000000000162930	fmla.2d	v1, v5, v7
0000000000162934	add	x27, x27, #0x1
0000000000162938	add	x26, x26, x17
000000000016293c	cmp	x27, x22
0000000000162940	b.lt	0x162918
0000000000162944	add	x24, x4, x23, lsl #3
0000000000162948	ldp	q5, q6, [x24]
000000000016294c	fmla.2d	v5, v3, v0[0]
0000000000162950	fmla.2d	v6, v4, v0[0]
0000000000162954	stp	q5, q6, [x24]
0000000000162958	ldp	q3, q4, [x24, #0x20]
000000000016295c	fmla.2d	v3, v2, v0[0]
0000000000162960	fmla.2d	v4, v1, v0[0]
0000000000162964	stp	q3, q4, [x24, #0x20]
0000000000162968	orr	x23, x23, #0x8
000000000016296c	cmp	x23, x14
0000000000162970	b.ge	0x1629f8
0000000000162974	movi.2d	v1, #0000000000000000
0000000000162978	movi.2d	v3, #0000000000000000
000000000016297c	movi.2d	v2, #0000000000000000
0000000000162980	cmp	x19, x22
0000000000162984	b.ge	0x1629d4
0000000000162988	ldp	x25, x26, [x3]
000000000016298c	lsl	x24, x23, #3
0000000000162990	madd	x25, x26, x10, x25
0000000000162994	lsl	x26, x26, #3
0000000000162998	movi.2d	v2, #0000000000000000
000000000016299c	mov	x27, x19
00000000001629a0	movi.2d	v3, #0000000000000000
00000000001629a4	movi.2d	v1, #0000000000000000
00000000001629a8	ld1r.2d	{ v4 }, [x25], x26
00000000001629ac	add	x28, x20, x24
00000000001629b0	ldp	q5, q6, [x28]
00000000001629b4	fmla.2d	v2, v4, v5
00000000001629b8	fmla.2d	v3, v4, v6
00000000001629bc	ldr	q5, [x28, #0x20]
00000000001629c0	fmla.2d	v1, v4, v5
00000000001629c4	add	x27, x27, #0x1
00000000001629c8	add	x24, x24, x17
00000000001629cc	cmp	x27, x22
00000000001629d0	b.lt	0x1629a8
00000000001629d4	add	x24, x4, x23, lsl #3
00000000001629d8	ldp	q4, q5, [x24]
00000000001629dc	fmla.2d	v4, v2, v0[0]
00000000001629e0	fmla.2d	v5, v3, v0[0]
00000000001629e4	stp	q4, q5, [x24]
00000000001629e8	ldr	q2, [x24, #0x20]
00000000001629ec	fmla.2d	v2, v1, v0[0]
00000000001629f0	str	q2, [x24, #0x20]
00000000001629f4	add	x23, x23, #0x6
00000000001629f8	cmp	x23, x15
00000000001629fc	b.ge	0x162a68
0000000000162a00	movi.2d	v2, #0000000000000000
0000000000162a04	movi.2d	v1, #0000000000000000
0000000000162a08	cmp	x19, x22
0000000000162a0c	b.ge	0x162a50
0000000000162a10	ldp	x25, x26, [x3]
0000000000162a14	lsl	x24, x23, #3
0000000000162a18	madd	x25, x26, x10, x25
0000000000162a1c	lsl	x26, x26, #3
0000000000162a20	movi.2d	v1, #0000000000000000
0000000000162a24	mov	x27, x19
0000000000162a28	movi.2d	v2, #0000000000000000
0000000000162a2c	ld1r.2d	{ v3 }, [x25], x26
0000000000162a30	add	x28, x20, x24
0000000000162a34	ldp	q4, q5, [x28]
0000000000162a38	fmla.2d	v2, v3, v4
0000000000162a3c	fmla.2d	v1, v3, v5
0000000000162a40	add	x27, x27, #0x1
0000000000162a44	add	x24, x24, x17
0000000000162a48	cmp	x27, x22
0000000000162a4c	b.lt	0x162a2c
0000000000162a50	add	x24, x4, x23, lsl #3
0000000000162a54	ldp	q3, q4, [x24]
0000000000162a58	fmla.2d	v3, v2, v0[0]
0000000000162a5c	fmla.2d	v4, v1, v0[0]
0000000000162a60	stp	q3, q4, [x24]
0000000000162a64	add	x23, x23, #0x4
0000000000162a68	cmp	x23, x16
0000000000162a6c	b.ge	0x162ac4
0000000000162a70	movi.2d	v1, #0000000000000000
0000000000162a74	lsl	x24, x23, #3
0000000000162a78	cmp	x19, x22
0000000000162a7c	b.ge	0x162ab4
0000000000162a80	ldp	x25, x26, [x3]
0000000000162a84	madd	x25, x26, x10, x25
0000000000162a88	lsl	x26, x26, #3
0000000000162a8c	movi.2d	v1, #0000000000000000
0000000000162a90	mov	x27, x24
0000000000162a94	mov	x28, x19
0000000000162a98	ld1r.2d	{ v2 }, [x25], x26
0000000000162a9c	ldr	q3, [x20, x27]
0000000000162aa0	fmla.2d	v1, v2, v3
0000000000162aa4	add	x28, x28, #0x1
0000000000162aa8	add	x27, x27, x17
0000000000162aac	cmp	x28, x22
0000000000162ab0	b.lt	0x162a98
0000000000162ab4	ldr	q2, [x4, x24]
0000000000162ab8	fmla.2d	v2, v1, v0[0]
0000000000162abc	str	q2, [x4, x24]
0000000000162ac0	add	x23, x23, #0x2
0000000000162ac4	cmp	x23, x0
0000000000162ac8	b.ge	0x162b3c
0000000000162acc	ldp	x25, x26, [x3]
0000000000162ad0	add	x24, x23, x9
0000000000162ad4	add	x24, x11, x24, lsl #3
0000000000162ad8	madd	x25, x26, x10, x25
0000000000162adc	lsl	x26, x26, #3
0000000000162ae0	movi	d1, #0000000000000000
0000000000162ae4	cmp	x19, x22
0000000000162ae8	b.ge	0x162b20
0000000000162aec	movi	d1, #0000000000000000
0000000000162af0	mov	x27, x25
0000000000162af4	mov	x28, x24
0000000000162af8	mov	x30, x19
0000000000162afc	ldr	d2, [x28]
0000000000162b00	ldr	d3, [x27]
0000000000162b04	fmul	d2, d2, d3
0000000000162b08	fadd	d1, d1, d2
0000000000162b0c	add	x30, x30, #0x1
0000000000162b10	add	x28, x28, x17
0000000000162b14	add	x27, x27, x26
0000000000162b18	cmp	x30, x22
0000000000162b1c	b.lt	0x162afc
0000000000162b20	ldr	d2, [x4, x23, lsl #3]
; ... (truncated 20 instructions)
```

### `Eigen::internal::lhs_process_one_packet<4, 2l, 1l, double, double, double, __simd128_float64_t, __simd128_float64_t, double, __simd128_float64_t, Eigen::internal::gebp_traits<double, double, false, false, 4, 0>, Eigen::internal::BlasLinearMapper<double, long, 0, 1>, Eigen::internal::blas_data_mapper<double, long, 0, 0, 1>>::operator()(Eigen::internal::blas_data_mapper<double, long, 0, 0, 1> const&, double const*, double const*, double, long, long, long, long, long, long, int, long, long, long, long, long)`

- **符号原名**：`__ZN5Eigen8internal22lhs_process_one_packetILi4ELl2ELl1Eddd19__simd128_float64_tS2_dS2_NS0_11gebp_traitsIddLb0ELb0ELi4ELi0EEENS0_16BlasLinearMapperIdlLi0ELi1EEENS0_16blas_data_mapperIdlLi0ELi0ELi1EEEEclERKS8_PKdSD_dllllllilllll`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：265 行

```asm
0000000000166aa0	sub	sp, sp, #0xa0
0000000000166aa4	stp	x28, x27, [sp, #0x40]
0000000000166aa8	stp	x26, x25, [sp, #0x50]
0000000000166aac	stp	x24, x23, [sp, #0x60]
0000000000166ab0	stp	x22, x21, [sp, #0x70]
0000000000166ab4	stp	x20, x19, [sp, #0x80]
0000000000166ab8	stp	x29, x30, [sp, #0x90]
0000000000166abc	stp	x6, x2, [sp, #0x28]
0000000000166ac0	str	x5, [sp, #0x20]
0000000000166ac4	cmp	x4, x5
0000000000166ac8	b.ge	0x166ea4
0000000000166acc	ldp	x9, x8, [sp, #0xd0]
0000000000166ad0	ldp	x11, x10, [sp, #0xc0]
0000000000166ad4	ldr	x12, [sp, #0xb8]
0000000000166ad8	ldr	w14, [sp, #0xb0]
0000000000166adc	ldp	x15, x13, [sp, #0xa0]
0000000000166ae0	lsl	x15, x15, #1
0000000000166ae4	str	x15, [sp, #0x18]
0000000000166ae8	sxtw	x15, w14
0000000000166aec	lsl	x16, x13, #2
0000000000166af0	lsl	x17, x11, #1
0000000000166af4	add	x14, x3, x13, lsl #5
0000000000166af8	add	x14, x14, #0x180
0000000000166afc	str	x14, [sp, #0x10]
0000000000166b00	lsl	x19, x7, #5
0000000000166b04	lsl	x20, x11, #5
0000000000166b08	sub	x21, x9, x12
0000000000166b0c	madd	x14, x8, x7, x13
0000000000166b10	add	x14, x3, x14, lsl #3
0000000000166b14	add	x14, x14, #0x20
0000000000166b18	str	x14, [sp, #0x8]
0000000000166b1c	lsl	x23, x7, #3
0000000000166b20	lsl	x24, x11, #3
0000000000166b24	ldr	x14, [sp, #0x28]
0000000000166b28	ldr	x0, [sp, #0x18]
0000000000166b2c	madd	x14, x4, x14, x0
0000000000166b30	str	x14, [sp, #0x38]
0000000000166b34	cmp	x8, #0x1
0000000000166b38	b.lt	0x166d88
0000000000166b3c	mov	x26, #0x0
0000000000166b40	ldp	x14, x0, [sp, #0x30]
0000000000166b44	add	x25, x14, x0, lsl #3
0000000000166b48	ldr	x5, [sp, #0x10]
0000000000166b4c	prfm	pldl1keep, [x25]
0000000000166b50	ldp	x0, x6, [x1]
0000000000166b54	madd	x14, x6, x26, x4
0000000000166b58	add	x22, x0, x14, lsl #3
0000000000166b5c	orr	x14, x26, #0x1
0000000000166b60	madd	x14, x6, x14, x4
0000000000166b64	add	x14, x0, x14, lsl #3
0000000000166b68	orr	x27, x26, #0x2
0000000000166b6c	madd	x27, x6, x27, x4
0000000000166b70	add	x30, x0, x27, lsl #3
0000000000166b74	orr	x27, x26, #0x3
0000000000166b78	madd	x6, x6, x27, x4
0000000000166b7c	add	x0, x0, x6, lsl #3
0000000000166b80	add	x6, x22, x15, lsl #3
0000000000166b84	prfm	pldl1keep, [x6]
0000000000166b88	add	x6, x14, x15, lsl #3
0000000000166b8c	prfm	pldl1keep, [x6]
0000000000166b90	add	x6, x30, x15, lsl #3
0000000000166b94	prfm	pldl1keep, [x6]
0000000000166b98	add	x6, x0, x15, lsl #3
0000000000166b9c	prfm	pldl1keep, [x6]
0000000000166ba0	madd	x6, x26, x7, x16
0000000000166ba4	add	x6, x3, x6, lsl #3
0000000000166ba8	prfm	pldl1keep, [x6]
0000000000166bac	cmp	x12, #0x1
0000000000166bb0	b.lt	0x166d08
0000000000166bb4	mov	x6, #0x0
0000000000166bb8	movi.2d	v1, #0000000000000000
0000000000166bbc	movi.2d	v3, #0000000000000000
0000000000166bc0	mov	x28, x5
0000000000166bc4	mov	x27, x25
0000000000166bc8	movi.2d	v4, #0000000000000000
0000000000166bcc	movi.2d	v2, #0000000000000000
0000000000166bd0	movi.2d	v6, #0000000000000000
0000000000166bd4	movi.2d	v7, #0000000000000000
0000000000166bd8	movi.2d	v16, #0000000000000000
0000000000166bdc	movi.2d	v5, #0000000000000000
0000000000166be0	sub	x2, x28, #0x180
0000000000166be4	prfm	pldl1keep, [x28]
0000000000166be8	ldr	q17, [x27]
0000000000166bec	ldr	q18, [x2]
0000000000166bf0	sub	x2, x28, #0x170
0000000000166bf4	ldr	q19, [x2]
0000000000166bf8	fmla.2d	v1, v17, v18[0]
0000000000166bfc	fmla.2d	v3, v17, v18[1]
0000000000166c00	fmla.2d	v4, v17, v19[0]
0000000000166c04	fmla.2d	v2, v17, v19[1]
0000000000166c08	ldr	q17, [x27, #0x10]
0000000000166c0c	sub	x2, x28, #0x160
0000000000166c10	ldr	q18, [x2]
0000000000166c14	sub	x2, x28, #0x150
0000000000166c18	ldr	q19, [x2]
0000000000166c1c	fmla.2d	v6, v17, v18[0]
0000000000166c20	fmla.2d	v7, v17, v18[1]
0000000000166c24	fmla.2d	v16, v17, v19[0]
0000000000166c28	fmla.2d	v5, v17, v19[1]
0000000000166c2c	ldr	q17, [x27, #0x20]
0000000000166c30	sub	x2, x28, #0x140
0000000000166c34	ldr	q18, [x2]
0000000000166c38	sub	x2, x28, #0x130
0000000000166c3c	ldr	q19, [x2]
0000000000166c40	fmla.2d	v1, v17, v18[0]
0000000000166c44	fmla.2d	v3, v17, v18[1]
0000000000166c48	fmla.2d	v4, v17, v19[0]
0000000000166c4c	fmla.2d	v2, v17, v19[1]
0000000000166c50	ldr	q17, [x27, #0x30]
0000000000166c54	sub	x2, x28, #0x120
0000000000166c58	ldr	q18, [x2]
0000000000166c5c	sub	x2, x28, #0x110
0000000000166c60	ldr	q19, [x2]
0000000000166c64	fmla.2d	v6, v17, v18[0]
0000000000166c68	fmla.2d	v7, v17, v18[1]
0000000000166c6c	fmla.2d	v16, v17, v19[0]
0000000000166c70	fmla.2d	v5, v17, v19[1]
0000000000166c74	add	x2, x28, #0x80
0000000000166c78	prfm	pldl1keep, [x2]
0000000000166c7c	ldr	q17, [x27, #0x40]
0000000000166c80	ldp	q18, q19, [x28, #-0x100]
0000000000166c84	fmla.2d	v1, v17, v18[0]
0000000000166c88	fmla.2d	v3, v17, v18[1]
0000000000166c8c	fmla.2d	v4, v17, v19[0]
0000000000166c90	fmla.2d	v2, v17, v19[1]
0000000000166c94	ldr	q17, [x27, #0x50]
0000000000166c98	ldp	q18, q19, [x28, #-0xe0]
0000000000166c9c	fmla.2d	v6, v17, v18[0]
0000000000166ca0	fmla.2d	v7, v17, v18[1]
0000000000166ca4	fmla.2d	v16, v17, v19[0]
0000000000166ca8	fmla.2d	v5, v17, v19[1]
0000000000166cac	ldr	q17, [x27, #0x60]
0000000000166cb0	ldp	q18, q19, [x28, #-0xc0]
0000000000166cb4	fmla.2d	v1, v17, v18[0]
0000000000166cb8	fmla.2d	v3, v17, v18[1]
0000000000166cbc	fmla.2d	v4, v17, v19[0]
0000000000166cc0	fmla.2d	v2, v17, v19[1]
0000000000166cc4	ldr	q17, [x27, #0x70]
0000000000166cc8	ldp	q18, q19, [x28, #-0xa0]
0000000000166ccc	fmla.2d	v6, v17, v18[0]
0000000000166cd0	fmla.2d	v7, v17, v18[1]
0000000000166cd4	fmla.2d	v16, v17, v19[0]
0000000000166cd8	fmla.2d	v5, v17, v19[1]
0000000000166cdc	add	x27, x27, x17, lsl #3
0000000000166ce0	add	x28, x28, x20
0000000000166ce4	add	x6, x6, x11
0000000000166ce8	cmp	x6, x12
0000000000166cec	b.lt	0x166be0
0000000000166cf0	fadd.2d	v6, v6, v1
0000000000166cf4	fadd.2d	v3, v7, v3
0000000000166cf8	fadd.2d	v1, v16, v4
0000000000166cfc	sub	x6, x28, #0x180
0000000000166d00	fadd.2d	v2, v5, v2
0000000000166d04	b	0x166d1c
0000000000166d08	movi.2d	v6, #0000000000000000
0000000000166d0c	mov	x27, x25
0000000000166d10	movi.2d	v3, #0000000000000000
0000000000166d14	movi.2d	v1, #0000000000000000
0000000000166d18	movi.2d	v2, #0000000000000000
0000000000166d1c	mov	x28, x21
0000000000166d20	cmp	x12, x9
0000000000166d24	b.ge	0x166d48
0000000000166d28	ldr	q4, [x27], #0x10
0000000000166d2c	ldp	q5, q7, [x6], #0x20
0000000000166d30	fmla.2d	v6, v4, v5[0]
0000000000166d34	fmla.2d	v3, v4, v5[1]
0000000000166d38	fmla.2d	v1, v4, v7[0]
0000000000166d3c	fmla.2d	v2, v4, v7[1]
0000000000166d40	subs	x28, x28, #0x1
0000000000166d44	b.ne	0x166d28
0000000000166d48	ldr	q4, [x22]
0000000000166d4c	ldr	q5, [x14]
0000000000166d50	fmla.2d	v4, v6, v0[0]
0000000000166d54	fmla.2d	v5, v3, v0[0]
0000000000166d58	str	q4, [x22]
0000000000166d5c	str	q5, [x14]
0000000000166d60	ldr	q3, [x30]
0000000000166d64	ldr	q4, [x0]
0000000000166d68	fmla.2d	v3, v1, v0[0]
0000000000166d6c	fmla.2d	v4, v2, v0[0]
0000000000166d70	str	q3, [x30]
0000000000166d74	str	q4, [x0]
0000000000166d78	add	x26, x26, #0x4
0000000000166d7c	add	x5, x5, x19
0000000000166d80	cmp	x26, x8
0000000000166d84	b.lt	0x166b4c
0000000000166d88	cmp	x8, x10
0000000000166d8c	b.ge	0x166e94
0000000000166d90	ldp	x14, x0, [sp, #0x30]
0000000000166d94	add	x14, x14, x0, lsl #3
0000000000166d98	ldr	x0, [sp, #0x8]
0000000000166d9c	mov	x2, x8
0000000000166da0	prfm	pldl1keep, [x14]
0000000000166da4	ldp	x5, x6, [x1]
0000000000166da8	cmp	x12, #0x1
0000000000166dac	b.lt	0x166e40
0000000000166db0	mov	x25, #0x0
0000000000166db4	movi.2d	v1, #0000000000000000
0000000000166db8	mov	x27, x0
0000000000166dbc	mov	x22, x14
0000000000166dc0	mov	x26, x0
0000000000166dc4	ldr	q2, [x22]
0000000000166dc8	ldur	d3, [x27, #-0x20]
0000000000166dcc	fmla.2d	v1, v2, v3[0]
0000000000166dd0	ldr	q2, [x22, #0x10]
0000000000166dd4	ldur	d3, [x27, #-0x18]
0000000000166dd8	fmla.2d	v1, v2, v3[0]
0000000000166ddc	ldr	q2, [x22, #0x20]
0000000000166de0	ldur	d3, [x27, #-0x10]
0000000000166de4	fmla.2d	v1, v2, v3[0]
0000000000166de8	ldr	q2, [x22, #0x30]
0000000000166dec	ldur	d3, [x27, #-0x8]
0000000000166df0	fmla.2d	v1, v2, v3[0]
0000000000166df4	ldr	q2, [x22, #0x40]
0000000000166df8	ld1r.2d	{ v3 }, [x26], x24
0000000000166dfc	fmla.2d	v1, v3, v2
0000000000166e00	ldr	q2, [x22, #0x50]
0000000000166e04	ldr	d3, [x27, #0x8]
0000000000166e08	fmla.2d	v1, v2, v3[0]
0000000000166e0c	ldr	q2, [x22, #0x60]
0000000000166e10	ldr	d3, [x27, #0x10]
0000000000166e14	fmla.2d	v1, v2, v3[0]
0000000000166e18	ldr	q2, [x22, #0x70]
0000000000166e1c	ldr	d3, [x27, #0x18]
0000000000166e20	fmla.2d	v1, v2, v3[0]
0000000000166e24	add	x22, x22, x17, lsl #3
0000000000166e28	add	x25, x25, x11
0000000000166e2c	cmp	x25, x12
0000000000166e30	mov	x27, x26
0000000000166e34	b.lt	0x166dc4
0000000000166e38	sub	x25, x26, #0x20
0000000000166e3c	b	0x166e50
0000000000166e40	madd	x22, x2, x7, x13
0000000000166e44	add	x25, x3, x22, lsl #3
0000000000166e48	movi.2d	v1, #0000000000000000
0000000000166e4c	mov	x22, x14
0000000000166e50	mov	x26, x21
0000000000166e54	cmp	x12, x9
0000000000166e58	b.ge	0x166e70
0000000000166e5c	ldr	q2, [x22], #0x10
0000000000166e60	ld1r.2d	{ v3 }, [x25], #8
0000000000166e64	fmla.2d	v1, v3, v2
0000000000166e68	subs	x26, x26, #0x1
0000000000166e6c	b.ne	0x166e5c
0000000000166e70	madd	x6, x6, x2, x4
0000000000166e74	add	x5, x5, x6, lsl #3
0000000000166e78	ldr	q2, [x5]
0000000000166e7c	fmla.2d	v2, v1, v0[0]
0000000000166e80	str	q2, [x5]
0000000000166e84	add	x2, x2, #0x1
; ... (truncated 15 instructions)
```

### `Eigen::SelfAdjointEigenSolver<Eigen::Matrix<double, -1, -1, 0, -1, -1>>& Eigen::SelfAdjointEigenSolver<Eigen::Matrix<double, -1, -1, 0, -1, -1>>::compute<Eigen::Matrix<double, -1, -1, 0, -1, -1>>(Eigen::EigenBase<Eigen::Matrix<double, -1, -1, 0, -1, -1>> const&, int)`

- **符号原名**：`__ZN5Eigen22SelfAdjointEigenSolverINS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEEE7computeIS2_EERS3_RKNS_9EigenBaseIT_EEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：196 行

```asm
000000000055f048	sub	sp, sp, #0x90
000000000055f04c	stp	x24, x23, [sp, #0x50]
000000000055f050	stp	x22, x21, [sp, #0x60]
000000000055f054	stp	x20, x19, [sp, #0x70]
000000000055f058	stp	x29, x30, [sp, #0x80]
000000000055f05c	add	x29, sp, #0x80
000000000055f060	mov	x22, x1
000000000055f064	mov	x19, x0
000000000055f068	and	w24, w2, #0x80
000000000055f06c	ldr	x21, [x1, #0x10]
000000000055f070	add	x20, x0, #0x18
000000000055f074	mov	x0, x20
000000000055f078	mov	x1, x21
000000000055f07c	mov	w2, #0x1
000000000055f080	bl	__ZN5Eigen15PlainObjectBaseINS_6MatrixIdLin1ELi1ELi0ELin1ELi1EEEE6resizeEll
000000000055f084	subs	x21, x21, #0x1
000000000055f088	b.ne	0x55f1d0
000000000055f08c	ldp	x20, x2, [x22]
000000000055f090	ldr	x3, [x22, #0x10]
000000000055f094	ldp	x8, x9, [x19, #0x8]
000000000055f098	cmp	x8, x2
000000000055f09c	ccmp	x9, x3, #0x0, eq
000000000055f0a0	b.eq	0x55f0cc
000000000055f0a4	cbz	x2, 0x55f0bc
000000000055f0a8	cbz	x3, 0x55f0bc
000000000055f0ac	mov	x8, #0x7fffffffffffffff
000000000055f0b0	sdiv	x8, x8, x3
000000000055f0b4	cmp	x8, x2
000000000055f0b8	b.lt	0x55f338
000000000055f0bc	mul	x1, x3, x2
000000000055f0c0	mov	x0, x19
000000000055f0c4	bl	__ZN5Eigen12DenseStorageIdLin1ELin1ELin1ELi0EE6resizeElll
000000000055f0c8	ldp	x2, x3, [x19, #0x8]
000000000055f0cc	ldr	x8, [x19]
000000000055f0d0	mul	x9, x2, x3
000000000055f0d4	cmp	x9, #0x0
000000000055f0d8	cinc	x10, x9, lt
000000000055f0dc	and	x11, x10, #0xfffffffffffffffe
000000000055f0e0	cmp	x9, #0x2
000000000055f0e4	b.lt	0x55f108
000000000055f0e8	mov	x12, #0x0
000000000055f0ec	mov	x13, x8
000000000055f0f0	mov	x14, x20
000000000055f0f4	ldr	q0, [x14], #0x10
000000000055f0f8	str	q0, [x13], #0x10
000000000055f0fc	add	x12, x12, #0x2
000000000055f100	cmp	x12, x11
000000000055f104	b.lt	0x55f0f4
000000000055f108	cmp	x11, x9
000000000055f10c	b.ge	0x55f130
000000000055f110	asr	x12, x10, #1
000000000055f114	sub	x9, x9, x11
000000000055f118	add	x10, x20, x12, lsl #4
000000000055f11c	add	x8, x8, x12, lsl #4
000000000055f120	ldr	d0, [x10], #0x8
000000000055f124	str	d0, [x8], #0x8
000000000055f128	subs	x9, x9, #0x1
000000000055f12c	b.ne	0x55f120
000000000055f130	ldr	x8, [x19]
000000000055f134	ldr	d0, [x8]
000000000055f138	ldr	x8, [x19, #0x18]
000000000055f13c	str	d0, [x8]
000000000055f140	cbz	w24, 0x55f1c8
000000000055f144	mov	x0, x19
000000000055f148	mov	w1, #0x1
000000000055f14c	mov	w2, #0x1
000000000055f150	mov	w3, #0x1
000000000055f154	bl	__ZN5Eigen12DenseStorageIdLin1ELin1ELin1ELi0EE6resizeElll
000000000055f158	ldp	x9, x8, [x19, #0x8]
000000000055f15c	ldr	x20, [x19]
000000000055f160	mul	x21, x8, x9
000000000055f164	cmp	x21, #0x0
000000000055f168	cinc	x22, x21, lt
000000000055f16c	and	x23, x22, #0xfffffffffffffffe
000000000055f170	cmp	x21, #0x2
000000000055f174	b.lt	0x55f1a4
000000000055f178	mov	w8, #0x2
000000000055f17c	cmp	x23, #0x2
000000000055f180	csel	x8, x23, x8, gt
000000000055f184	lsl	x8, x8, #3
000000000055f188	sub	x8, x8, #0x8
000000000055f18c	and	x8, x8, #0xfffffffffffffff0
000000000055f190	add	x2, x8, #0x10
000000000055f194	adrp	x1, 1033 ; 0x968000
000000000055f198	add	x1, x1, #0x530
000000000055f19c	mov	x0, x20
000000000055f1a0	bl	0x8896ac ; symbol stub for: _memset_pattern16
000000000055f1a4	cmp	x23, x21
000000000055f1a8	b.ge	0x55f1c8
000000000055f1ac	asr	x8, x22, #1
000000000055f1b0	add	x0, x20, x8, lsl #4
000000000055f1b4	lsl	x9, x21, #3
000000000055f1b8	sub	x2, x9, x8, lsl #4
000000000055f1bc	adrp	x1, 1033 ; 0x968000
000000000055f1c0	add	x1, x1, #0x530
000000000055f1c4	bl	0x8896ac ; symbol stub for: _memset_pattern16
000000000055f1c8	str	wzr, [x19, #0x38]
000000000055f1cc	b	0x55f30c
000000000055f1d0	str	x22, [sp, #0x20]
000000000055f1d4	ldp	x2, x3, [x22, #0x8]
000000000055f1d8	cmp	x2, #0x0
000000000055f1dc	ccmp	x3, #0x0, #0x4, ne
000000000055f1e0	b.eq	0x55f1f4
000000000055f1e4	mov	x8, #0x7fffffffffffffff
000000000055f1e8	sdiv	x8, x8, x3
000000000055f1ec	cmp	x8, x2
000000000055f1f0	b.lt	0x55f338
000000000055f1f4	cmp	w24, #0x0
000000000055f1f8	cset	w22, ne
000000000055f1fc	mul	x1, x3, x2
000000000055f200	mov	x0, x19
000000000055f204	bl	__ZN5Eigen12DenseStorageIdLin1ELin1ELin1ELi0EE6resizeElll
000000000055f208	add	x1, sp, #0x20
000000000055f20c	add	x2, sp, #0x10
000000000055f210	mov	x0, x19
000000000055f214	bl	__ZN5Eigen8internal31call_triangular_assignment_loopILi1ELb1ENS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEENS_14TriangularViewIKS3_Lj1EEENS0_9assign_opIddEEEEvRT1_RKT2_RKT3_
000000000055f218	str	x19, [sp, #0x10]
000000000055f21c	ldp	x8, x9, [x19]
000000000055f220	stp	x8, x9, [sp, #0x20]
000000000055f224	add	x0, sp, #0x20
000000000055f228	sub	x1, x29, #0x38
000000000055f22c	add	x2, sp, #0x10
000000000055f230	bl	__ZN5Eigen8internal10redux_implINS0_13scalar_max_opIddEENS0_15redux_evaluatorINS_12CwiseUnaryOpINS0_13scalar_abs_opIdEEKNS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEEEEEELi3ELi0EE3runISB_EEdRKSC_RKS3_RKT_
000000000055f234	fcmp	d0, #0.0
000000000055f238	fmov	d1, #1.00000000
000000000055f23c	fcsel	d1, d1, d0, eq
000000000055f240	str	q1, [sp]
000000000055f244	str	x19, [sp, #0x10]
000000000055f248	str	x19, [sp, #0x20]
000000000055f24c	ldur	q0, [x19, #0x8]
000000000055f250	stur	q0, [sp, #0x28]
000000000055f254	str	d1, [sp, #0x38]
000000000055f258	add	x0, sp, #0x10
000000000055f25c	add	x1, sp, #0x20
000000000055f260	sub	x2, x29, #0x38
000000000055f264	bl	__ZN5Eigen8internal10AssignmentINS_14TriangularViewINS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEELj1EEENS_13CwiseBinaryOpINS0_18scalar_quotient_opIddEEKS4_KNS_14CwiseNullaryOpINS0_18scalar_constant_opIdEES9_EEEENS0_9assign_opIddEENS0_16Dense2TriangularEvE3runERS5_RKSF_RKSH_
000000000055f268	add	x23, x19, #0x28
000000000055f26c	mov	x0, x23
000000000055f270	mov	x1, x21
000000000055f274	bl	__ZN5Eigen15PlainObjectBaseINS_6MatrixIdLin1ELi1ELi0ELin1ELi1EEEE6resizeEl
000000000055f278	mov	x0, x19
000000000055f27c	mov	x1, x20
000000000055f280	mov	x2, x23
000000000055f284	mov	x3, x22
000000000055f288	bl	__ZN5Eigen8internal35tridiagonalization_inplace_selectorINS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEELin1ELb0EE3runINS2_IdLin1ELi1ELi0ELin1ELi1EEES6_EEvRS3_RT_RT0_b
000000000055f28c	mov	x0, x20
000000000055f290	mov	x1, x23
000000000055f294	mov	w2, #0x1e
000000000055f298	mov	x3, x22
000000000055f29c	mov	x4, x19
000000000055f2a0	bl	__ZN5Eigen8internal27computeFromTridiagonal_implINS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEENS2_IdLin1ELi1ELi0ELin1ELi1EEES4_EENS_15ComputationInfoERT0_RT1_lbRT_
000000000055f2a4	ldr	q1, [sp]
000000000055f2a8	str	w0, [x19, #0x38]
000000000055f2ac	ldp	x8, x9, [x19, #0x18]
000000000055f2b0	cmp	x9, #0x0
000000000055f2b4	cinc	x10, x9, lt
000000000055f2b8	and	x11, x10, #0xfffffffffffffffe
000000000055f2bc	cmp	x9, #0x2
000000000055f2c0	b.lt	0x55f2e4
000000000055f2c4	mov	x12, #0x0
000000000055f2c8	mov	x13, x8
000000000055f2cc	ldr	q0, [x13]
000000000055f2d0	fmul.2d	v0, v0, v1[0]
000000000055f2d4	str	q0, [x13], #0x10
000000000055f2d8	add	x12, x12, #0x2
000000000055f2dc	cmp	x12, x11
000000000055f2e0	b.lt	0x55f2cc
000000000055f2e4	cmp	x11, x9
000000000055f2e8	b.ge	0x55f30c
000000000055f2ec	asr	x10, x10, #1
000000000055f2f0	sub	x9, x9, x11
000000000055f2f4	add	x8, x8, x10, lsl #4
000000000055f2f8	ldr	d0, [x8]
000000000055f2fc	fmul	d0, d1, d0
000000000055f300	str	d0, [x8], #0x8
000000000055f304	subs	x9, x9, #0x1
000000000055f308	b.ne	0x55f2f8
000000000055f30c	lsr	w8, w24, #7
000000000055f310	mov	w9, #0x1
000000000055f314	strb	w9, [x19, #0x3c]
000000000055f318	strb	w8, [x19, #0x3d]
000000000055f31c	mov	x0, x19
000000000055f320	ldp	x29, x30, [sp, #0x80]
000000000055f324	ldp	x20, x19, [sp, #0x70]
000000000055f328	ldp	x22, x21, [sp, #0x60]
000000000055f32c	ldp	x24, x23, [sp, #0x50]
000000000055f330	add	sp, sp, #0x90
000000000055f334	ret
000000000055f338	mov	w0, #0x8
000000000055f33c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000055f340	bl	0x889208 ; symbol stub for: __ZNSt9bad_allocC1Ev
000000000055f344	adrp	x1, 1093 ; 0x9a4000
000000000055f348	ldr	x1, [x1, #0x9e0] ; literal pool symbol address: __ZTISt9bad_alloc
000000000055f34c	adrp	x2, 1093 ; 0x9a4000
000000000055f350	ldr	x2, [x2, #0x888] ; literal pool symbol address: __ZNSt9bad_allocD1Ev
000000000055f354	bl	0x889334 ; symbol stub for: ___cxa_throw
```

### `Eigen::internal::selfadjoint_matrix_vector_product<double, long, 0, 1, false, false, 0>::run(long, double const*, long, double const*, double*, double)`

- **符号原名**：`__ZN5Eigen8internal33selfadjoint_matrix_vector_productIdlLi0ELi1ELb0ELb0ELi0EE3runElPKdlS4_Pdd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：193 行

```asm
0000000000560284	stp	x24, x23, [sp, #-0x30]!
0000000000560288	stp	x22, x21, [sp, #0x10]
000000000056028c	stp	x20, x19, [sp, #0x20]
0000000000560290	mov	w8, #0x8
0000000000560294	cmp	x0, #0x8
0000000000560298	csel	x8, x0, x8, gt
000000000056029c	mov	w9, #-0x8
00000000005602a0	add	x10, x8, x9
00000000005602a4	lsl	x9, x2, #4
00000000005602a8	ands	x8, x10, #0xfffffffe
00000000005602ac	b.eq	0x5604c0
00000000005602b0	mov	x5, #0x0
00000000005602b4	add	x11, x3, #0x10
00000000005602b8	add	x12, x4, #0x10
00000000005602bc	add	x13, x1, #0x10
00000000005602c0	add	x14, x13, x2, lsl #3
00000000005602c4	add	x15, x9, #0x10
00000000005602c8	mov	x16, x1
00000000005602cc	add	x17, x1, x2, lsl #3
00000000005602d0	mul	x6, x5, x2
00000000005602d4	add	x23, x1, x6, lsl #3
00000000005602d8	orr	x7, x5, #0x1
00000000005602dc	mul	x6, x7, x2
00000000005602e0	add	x24, x1, x6, lsl #3
00000000005602e4	ldr	d1, [x3, x5, lsl #3]
00000000005602e8	fmul	d1, d1, d0
00000000005602ec	ldr	d2, [x3, x7, lsl #3]
00000000005602f0	fmul	d2, d2, d0
00000000005602f4	add	x6, x5, #0x2
00000000005602f8	add	x19, x4, x6, lsl #3
00000000005602fc	ubfx	x20, x19, #3, #1
0000000000560300	sub	x21, x0, x6
0000000000560304	cmp	x20, x21
0000000000560308	csel	x20, x20, x21, lt
000000000056030c	tst	x19, #0x7
0000000000560310	csel	x21, x20, x21, eq
0000000000560314	add	x19, x21, x6
0000000000560318	sub	x22, x0, x19
000000000056031c	cmp	x22, #0x0
0000000000560320	cinc	x20, x22, lt
0000000000560324	ldr	d3, [x23, x5, lsl #3]
0000000000560328	fmul	d3, d1, d3
000000000056032c	ldr	d4, [x4, x5, lsl #3]
0000000000560330	fadd	d3, d4, d3
0000000000560334	str	d3, [x4, x5, lsl #3]
0000000000560338	ldr	d3, [x24, x7, lsl #3]
000000000056033c	ldr	d4, [x4, x7, lsl #3]
0000000000560340	fmul	d3, d2, d3
0000000000560344	fadd	d3, d4, d3
0000000000560348	str	d3, [x4, x7, lsl #3]
000000000056034c	ldr	d4, [x23, x7, lsl #3]
0000000000560350	fmul	d4, d1, d4
0000000000560354	fadd	d3, d3, d4
0000000000560358	str	d3, [x4, x7, lsl #3]
000000000056035c	ldr	d3, [x23, x7, lsl #3]
0000000000560360	ldr	d4, [x3, x7, lsl #3]
0000000000560364	fmul	d4, d3, d4
0000000000560368	movi	d3, #0000000000000000
000000000056036c	fadd	d4, d4, d3
0000000000560370	cmp	x21, #0x1
0000000000560374	b.lt	0x5603d0
0000000000560378	mov	x23, #0x0
000000000056037c	movi	d3, #0000000000000000
0000000000560380	ldr	d5, [x13, x23, lsl #3]
0000000000560384	fmul	d5, d1, d5
0000000000560388	ldr	d6, [x14, x23, lsl #3]
000000000056038c	fmul	d6, d2, d6
0000000000560390	ldr	d7, [x12, x23, lsl #3]
0000000000560394	fadd	d5, d5, d6
0000000000560398	fadd	d5, d7, d5
000000000056039c	str	d5, [x12, x23, lsl #3]
00000000005603a0	ldr	d5, [x13, x23, lsl #3]
00000000005603a4	ldr	d6, [x11, x23, lsl #3]
00000000005603a8	fmul	d5, d5, d6
00000000005603ac	fadd	d4, d4, d5
00000000005603b0	ldr	d5, [x14, x23, lsl #3]
00000000005603b4	fmul	d5, d6, d5
00000000005603b8	fadd	d3, d3, d5
00000000005603bc	add	x23, x23, #0x1
00000000005603c0	add	x24, x5, x23
00000000005603c4	add	x24, x24, #0x2
00000000005603c8	cmp	x24, x19
00000000005603cc	b.lt	0x560380
00000000005603d0	and	x20, x20, #0xfffffffffffffffe
00000000005603d4	add	x20, x20, x19
00000000005603d8	movi.2d	v5, #0000000000000000
00000000005603dc	movi.2d	v6, #0000000000000000
00000000005603e0	cmp	x22, #0x1
00000000005603e4	b.le	0x56046c
00000000005603e8	lsl	x21, x21, #3
00000000005603ec	movi.2d	v6, #0000000000000000
00000000005603f0	movi.2d	v5, #0000000000000000
00000000005603f4	ldr	q7, [x13, x21]
00000000005603f8	ldr	q16, [x14, x21]
00000000005603fc	ldr	q17, [x11, x21]
0000000000560400	ldr	q18, [x12, x21]
0000000000560404	fmla.2d	v18, v16, v2[0]
0000000000560408	fmla.2d	v18, v7, v1[0]
000000000056040c	fmla.2d	v6, v17, v7
0000000000560410	fmla.2d	v5, v17, v16
0000000000560414	str	q18, [x12, x21]
0000000000560418	add	x19, x19, #0x2
000000000056041c	add	x21, x21, #0x10
0000000000560420	cmp	x19, x20
0000000000560424	b.lt	0x5603f4
0000000000560428	b	0x56046c
000000000056042c	ldr	d7, [x16, x20, lsl #3]
0000000000560430	fmul	d7, d1, d7
0000000000560434	ldr	d16, [x17, x20, lsl #3]
0000000000560438	fmul	d16, d2, d16
000000000056043c	fadd	d7, d7, d16
0000000000560440	ldr	d16, [x4, x20, lsl #3]
0000000000560444	fadd	d7, d16, d7
0000000000560448	str	d7, [x4, x20, lsl #3]
000000000056044c	ldr	d7, [x16, x20, lsl #3]
0000000000560450	ldr	d16, [x3, x20, lsl #3]
0000000000560454	fmul	d7, d7, d16
0000000000560458	fadd	d4, d4, d7
000000000056045c	ldr	d7, [x17, x20, lsl #3]
0000000000560460	fmul	d7, d16, d7
0000000000560464	fadd	d3, d3, d7
0000000000560468	add	x20, x20, #0x1
000000000056046c	cmp	x20, x0
0000000000560470	b.lt	0x56042c
0000000000560474	faddp.2d	d1, v6
0000000000560478	fadd	d1, d1, d4
000000000056047c	ldr	d2, [x4, x5, lsl #3]
0000000000560480	fmadd	d1, d0, d1, d2
0000000000560484	str	d1, [x4, x5, lsl #3]
0000000000560488	faddp.2d	d1, v5
000000000056048c	ldr	d2, [x4, x7, lsl #3]
0000000000560490	fadd	d1, d1, d3
0000000000560494	fmadd	d1, d0, d1, d2
0000000000560498	str	d1, [x4, x7, lsl #3]
000000000056049c	add	x11, x11, #0x10
00000000005604a0	add	x12, x12, #0x10
00000000005604a4	add	x14, x14, x15
00000000005604a8	add	x13, x13, x15
00000000005604ac	add	x17, x17, x9
00000000005604b0	add	x16, x16, x9
00000000005604b4	mov	x5, x6
00000000005604b8	cmp	x6, x8
00000000005604bc	b.lo	0x5602d0
00000000005604c0	cmp	x8, x0
00000000005604c4	b.ge	0x560578
00000000005604c8	ubfx	x12, x10, #1, #31
00000000005604cc	add	x10, x3, x12, lsl #4
00000000005604d0	add	x9, x9, #0x10
00000000005604d4	madd	x9, x9, x12, x1
00000000005604d8	lsl	x11, x2, #3
00000000005604dc	add	x11, x11, #0x8
00000000005604e0	add	x12, x4, x12, lsl #4
00000000005604e4	mul	x13, x8, x2
00000000005604e8	add	x13, x1, x13, lsl #3
00000000005604ec	ldr	d1, [x3, x8, lsl #3]
00000000005604f0	fmul	d1, d1, d0
00000000005604f4	ldr	d2, [x13, x8, lsl #3]
00000000005604f8	fmul	d2, d2, d1
00000000005604fc	ldr	d3, [x4, x8, lsl #3]
0000000000560500	fadd	d3, d3, d2
0000000000560504	str	d3, [x4, x8, lsl #3]
0000000000560508	add	x13, x8, #0x1
000000000056050c	movi	d2, #0000000000000000
0000000000560510	cmp	x13, x0
0000000000560514	b.ge	0x560558
0000000000560518	movi	d2, #0000000000000000
000000000056051c	mov	w14, #0x1
0000000000560520	ldr	d3, [x9, x14, lsl #3]
0000000000560524	fmul	d3, d1, d3
0000000000560528	ldr	d4, [x12, x14, lsl #3]
000000000056052c	fadd	d3, d4, d3
0000000000560530	str	d3, [x12, x14, lsl #3]
0000000000560534	ldr	d3, [x9, x14, lsl #3]
0000000000560538	ldr	d4, [x10, x14, lsl #3]
000000000056053c	fmul	d3, d3, d4
0000000000560540	fadd	d2, d2, d3
0000000000560544	add	x14, x14, #0x1
0000000000560548	add	x15, x8, x14
000000000056054c	cmp	x15, x0
0000000000560550	b.lt	0x560520
0000000000560554	ldr	d3, [x4, x8, lsl #3]
0000000000560558	fmadd	d1, d0, d2, d3
000000000056055c	str	d1, [x4, x8, lsl #3]
0000000000560560	add	x10, x10, #0x8
0000000000560564	add	x12, x12, #0x8
0000000000560568	add	x9, x9, x11
000000000056056c	mov	x8, x13
0000000000560570	cmp	x13, x0
0000000000560574	b.ne	0x5604e4
0000000000560578	ldp	x20, x19, [sp, #0x20]
000000000056057c	ldp	x22, x21, [sp, #0x10]
0000000000560580	ldp	x24, x23, [sp], #0x30
0000000000560584	ret
```

### `Eigen::internal::qr_preconditioner_impl<Eigen::Matrix<double, -1, -1, 0, -1, -1>, 2, 0, true>::run(Eigen::JacobiSVD<Eigen::Matrix<double, -1, -1, 0, -1, -1>, 2>&, Eigen::Matrix<double, -1, -1, 0, -1, -1> const&)`

- **符号原名**：`__ZN5Eigen8internal22qr_preconditioner_implINS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEELi2ELi0ELb1EE3runERNS_9JacobiSVDIS3_Li2EEERKS3_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：187 行

```asm
000000000015ee54	sub	sp, sp, #0x90
000000000015ee58	stp	x26, x25, [sp, #0x40]
000000000015ee5c	stp	x24, x23, [sp, #0x50]
000000000015ee60	stp	x22, x21, [sp, #0x60]
000000000015ee64	stp	x20, x19, [sp, #0x70]
000000000015ee68	stp	x29, x30, [sp, #0x80]
000000000015ee6c	add	x29, sp, #0x80
000000000015ee70	ldp	x20, x19, [x2, #0x8]
000000000015ee74	cmp	x19, x20
000000000015ee78	b.le	0x15f0fc
000000000015ee7c	mov	x23, x2
000000000015ee80	mov	x21, x1
000000000015ee84	mov	x22, x0
000000000015ee88	add	x24, x0, #0xa0
000000000015ee8c	ldr	x25, [x2]
000000000015ee90	ldp	x8, x9, [x0, #0xa8]
000000000015ee94	cmp	x8, x19
000000000015ee98	ccmp	x9, x20, #0x0, eq
000000000015ee9c	b.eq	0x15eed8
000000000015eea0	cmp	x19, #0x0
000000000015eea4	ccmp	x20, #0x0, #0x4, ne
000000000015eea8	b.eq	0x15eebc
000000000015eeac	mov	x8, #0x7fffffffffffffff
000000000015eeb0	sdiv	x8, x8, x20
000000000015eeb4	cmp	x8, x19
000000000015eeb8	b.lt	0x15f120
000000000015eebc	mul	x1, x20, x19
000000000015eec0	mov	x0, x24
000000000015eec4	mov	x2, x19
000000000015eec8	mov	x3, x20
000000000015eecc	bl	__ZN5Eigen12DenseStorageIdLin1ELin1ELin1ELi0EE6resizeElll
000000000015eed0	ldp	x9, x8, [x22, #0xa8]
000000000015eed4	b	0x15eee0
000000000015eed8	mov	x9, x19
000000000015eedc	mov	x8, x20
000000000015eee0	cmp	x8, #0x1
000000000015eee4	b.lt	0x15ef34
000000000015eee8	mov	x10, #0x0
000000000015eeec	ldr	x11, [x24]
000000000015eef0	lsl	x12, x20, #3
000000000015eef4	lsl	x13, x9, #3
000000000015eef8	mov	x14, x11
000000000015eefc	mov	x15, x25
000000000015ef00	mov	x16, x9
000000000015ef04	cmp	x9, #0x1
000000000015ef08	b.lt	0x15ef20
000000000015ef0c	ldr	d0, [x15]
000000000015ef10	str	d0, [x14], #0x8
000000000015ef14	add	x15, x15, x12
000000000015ef18	subs	x16, x16, #0x1
000000000015ef1c	b.ne	0x15ef0c
000000000015ef20	add	x10, x10, #0x1
000000000015ef24	add	x25, x25, #0x8
000000000015ef28	add	x11, x11, x13
000000000015ef2c	cmp	x10, x8
000000000015ef30	b.ne	0x15eef8
000000000015ef34	mov	x0, x22
000000000015ef38	mov	x1, x24
000000000015ef3c	bl	__ZN5Eigen19ColPivHouseholderQRINS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEEE7computeIS2_EERS3_RKNS_9EigenBaseIT_EE
000000000015ef40	ldr	x2, [x23, #0x8]
000000000015ef44	ldp	x8, x9, [x22]
000000000015ef48	dup.2d	v0, x2
000000000015ef4c	str	x8, [sp]
000000000015ef50	stur	q0, [sp, #0x8]
000000000015ef54	stp	x22, xzr, [sp, #0x18]
000000000015ef58	stp	xzr, x9, [sp, #0x28]
000000000015ef5c	cbz	x2, 0x15ef70
000000000015ef60	mov	x8, #0x7fffffffffffffff
000000000015ef64	sdiv	x8, x8, x2
000000000015ef68	cmp	x8, x2
000000000015ef6c	b.lt	0x15f120
000000000015ef70	add	x24, x21, #0x78
000000000015ef74	mul	x1, x2, x2
000000000015ef78	mov	x0, x24
000000000015ef7c	mov	x3, x2
000000000015ef80	bl	__ZN5Eigen12DenseStorageIdLin1ELin1ELin1ELi0EE6resizeElll
000000000015ef84	mov	x1, sp
000000000015ef88	add	x2, sp, #0x38
000000000015ef8c	mov	x0, x24
000000000015ef90	bl	__ZN5Eigen8internal31call_triangular_assignment_loopILi1ELb1ENS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEENS_14TriangularViewIKNS_9TransposeIKNS_5BlockIKS3_Lin1ELin1ELb0EEEEELj1EEENS0_9assign_opIddEEEEvRT1_RKT2_RKT3_
000000000015ef94	ldrb	w8, [x21, #0x45]
000000000015ef98	cbz	w8, 0x15efcc
000000000015ef9c	add	x8, x22, #0x18
000000000015efa0	stp	x22, x8, [sp]
000000000015efa4	strb	wzr, [sp, #0x10]
000000000015efa8	ldp	x8, x9, [x22, #0x8]
000000000015efac	cmp	x9, x8
000000000015efb0	csel	x8, x9, x8, lt
000000000015efb4	stp	x8, xzr, [sp, #0x18]
000000000015efb8	add	x1, x21, #0x18
000000000015efbc	add	x2, x22, #0xb8
000000000015efc0	mov	x0, sp
000000000015efc4	bl	__ZNK5Eigen19HouseholderSequenceINS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEENS1_IdLin1ELi1ELi0ELin1ELi1EEELi1EE6evalToIS2_NS1_IdLi1ELin1ELi1ELi1ELin1EEEEEvRT_RT0_
000000000015efc8	b	0x15f0e0
000000000015efcc	ldrb	w8, [x21, #0x46]
000000000015efd0	cbz	w8, 0x15f0e0
000000000015efd4	ldp	x3, x2, [x23, #0x8]
000000000015efd8	cbz	x2, 0x15eff0
000000000015efdc	cbz	x3, 0x15eff0
000000000015efe0	mov	x8, #0x7fffffffffffffff
000000000015efe4	sdiv	x8, x8, x3
000000000015efe8	cmp	x8, x2
000000000015efec	b.lt	0x15f120
000000000015eff0	add	x23, x21, #0x18
000000000015eff4	mul	x1, x3, x2
000000000015eff8	mov	x0, x23
000000000015effc	bl	__ZN5Eigen12DenseStorageIdLin1ELin1ELin1ELi0EE6resizeElll
000000000015f000	ldr	x8, [x21, #0x28]
000000000015f004	cmp	x8, #0x1
000000000015f008	b.lt	0x15f0b0
000000000015f00c	mov	x9, #0x0
000000000015f010	ldp	x12, x10, [x21, #0x18]
000000000015f014	add	x11, x10, #0x1
000000000015f018	and	x11, x11, #0xfffffffffffffffe
000000000015f01c	sub	x13, x10, #0x1
000000000015f020	dup.2d	v0, x13
000000000015f024	add	x12, x12, #0x8
000000000015f028	adrp	x13, 2041 ; 0x958000
000000000015f02c	ldr	q1, [x13, #0x5c0]
000000000015f030	mov	w13, #0x2
000000000015f034	dup.2d	v2, x13
000000000015f038	lsl	x13, x10, #3
000000000015f03c	movi	d3, #0000000000000000
000000000015f040	fmov	d4, #1.00000000
000000000015f044	cmp	x10, #0x1
000000000015f048	b.lt	0x15f0a0
000000000015f04c	mov	x14, #0x0
000000000015f050	sub	x15, x9, #0x1
000000000015f054	mov	x16, x12
000000000015f058	mov.16b	v5, v1
000000000015f05c	cmhs.2d	v6, v0, v5
000000000015f060	xtn.2s	v6, v6
000000000015f064	fmov	w17, s6
000000000015f068	tbz	w17, #0x0, 0x15f078
000000000015f06c	cmp	x9, x14
000000000015f070	fcsel	d7, d4, d3, eq
000000000015f074	stur	d7, [x16, #-0x8]
000000000015f078	mov.s	w17, v6[1]
000000000015f07c	tbz	w17, #0x0, 0x15f08c
000000000015f080	cmp	x15, x14
000000000015f084	fcsel	d6, d4, d3, eq
000000000015f088	str	d6, [x16]
000000000015f08c	add	x14, x14, #0x2
000000000015f090	add.2d	v5, v5, v2
000000000015f094	add	x16, x16, #0x10
000000000015f098	cmp	x11, x14
000000000015f09c	b.ne	0x15f05c
000000000015f0a0	add	x9, x9, #0x1
000000000015f0a4	add	x12, x12, x13
000000000015f0a8	cmp	x9, x8
000000000015f0ac	b.ne	0x15f044
000000000015f0b0	add	x8, x22, #0x18
000000000015f0b4	stp	x22, x8, [sp]
000000000015f0b8	strb	wzr, [sp, #0x10]
000000000015f0bc	ldp	x8, x9, [x22, #0x8]
000000000015f0c0	cmp	x9, x8
000000000015f0c4	csel	x8, x9, x8, lt
000000000015f0c8	stp	x8, xzr, [sp, #0x18]
000000000015f0cc	add	x2, x22, #0xb8
000000000015f0d0	mov	x0, sp
000000000015f0d4	mov	x1, x23
000000000015f0d8	mov	w3, #0x0
000000000015f0dc	bl	__ZNK5Eigen19HouseholderSequenceINS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEENS1_IdLin1ELi1ELi0ELin1ELi1EEELi1EE18applyThisOnTheLeftIS2_NS1_IdLi1ELin1ELi1ELi1ELin1EEEEEvRT_RT0_b
000000000015f0e0	ldrb	w8, [x21, #0x43]
000000000015f0e4	ldrb	w9, [x21, #0x44]
000000000015f0e8	orr	w8, w8, w9
000000000015f0ec	cbz	w8, 0x15f0fc
000000000015f0f0	add	x1, x22, #0x28
000000000015f0f4	mov	x0, x21
000000000015f0f8	bl	__ZN5Eigen15PlainObjectBaseINS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEEEaSINS_17PermutationMatrixILin1ELin1EiEEEERS2_RKNS_9EigenBaseIT_EE
000000000015f0fc	cmp	x19, x20
000000000015f100	cset	w0, gt
000000000015f104	ldp	x29, x30, [sp, #0x80]
000000000015f108	ldp	x20, x19, [sp, #0x70]
000000000015f10c	ldp	x22, x21, [sp, #0x60]
000000000015f110	ldp	x24, x23, [sp, #0x50]
000000000015f114	ldp	x26, x25, [sp, #0x40]
000000000015f118	add	sp, sp, #0x90
000000000015f11c	ret
000000000015f120	mov	w0, #0x8
000000000015f124	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000015f128	bl	0x889208 ; symbol stub for: __ZNSt9bad_allocC1Ev
000000000015f12c	adrp	x1, 2117 ; 0x9a4000
000000000015f130	ldr	x1, [x1, #0x9e0] ; literal pool symbol address: __ZTISt9bad_alloc
000000000015f134	adrp	x2, 2117 ; 0x9a4000
000000000015f138	ldr	x2, [x2, #0x888] ; literal pool symbol address: __ZNSt9bad_allocD1Ev
000000000015f13c	bl	0x889334 ; symbol stub for: ___cxa_throw
```

### `Eigen::internal::triangular_matrix_vector_product<long, 6, double, false, double, false, 1, 0>::run(long, long, double const*, long, double const*, long, double*, long, double const&)`

- **符号原名**：`__ZN5Eigen8internal32triangular_matrix_vector_productIlLi6EdLb0EdLb0ELi1ELi0EE3runEllPKdlS4_lPdlRS3_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：164 行

```asm
0000000000164008	stp	d9, d8, [sp, #-0x70]!
000000000016400c	stp	x28, x27, [sp, #0x10]
0000000000164010	stp	x26, x25, [sp, #0x20]
0000000000164014	stp	x24, x23, [sp, #0x30]
0000000000164018	stp	x22, x21, [sp, #0x40]
000000000016401c	stp	x20, x19, [sp, #0x50]
0000000000164020	stp	x29, x30, [sp, #0x60]
0000000000164024	add	x29, sp, #0x60
0000000000164028	sub	sp, sp, #0x1b0
000000000016402c	str	x5, [sp]
0000000000164030	stp	x3, x4, [sp, #0x58]
0000000000164034	str	x2, [sp, #0x50]
0000000000164038	cmp	x1, x0
000000000016403c	str	x1, [sp, #0x68]
0000000000164040	csel	x12, x1, x0, lt
0000000000164044	cmp	x12, #0x1
0000000000164048	b.lt	0x164274
000000000016404c	mov	x24, x7
0000000000164050	mov	x20, x6
0000000000164054	str	xzr, [sp, #0x40]
0000000000164058	mov	x13, #0x0
000000000016405c	ldr	x25, [x29, #0x10]
0000000000164060	lsl	x11, x7, #3
0000000000164064	ldr	x9, [sp, #0x50]
0000000000164068	add	x8, x9, #0x8
000000000016406c	stp	x9, x8, [sp, #0x30]
0000000000164070	ldp	x8, x23, [sp, #0x58]
0000000000164074	lsl	x10, x8, #6
0000000000164078	stp	x10, x11, [sp, #0x10]
000000000016407c	add	x10, x10, #0x40
0000000000164080	str	x10, [sp, #0x8]
0000000000164084	lsl	x8, x8, #3
0000000000164088	str	x8, [sp, #0x78]
000000000016408c	add	x8, x8, #0x8
0000000000164090	str	x8, [sp, #0x70]
0000000000164094	mov	x8, x12
0000000000164098	str	x12, [sp, #0x48]
000000000016409c	str	x7, [sp, #0x90]
00000000001640a0	subs	x11, x8, #0x8
00000000001640a4	mov	w10, #0x8
00000000001640a8	csel	x9, x8, x10, lt
00000000001640ac	subs	x8, x9, #0x1
00000000001640b0	csinc	x9, x9, xzr, gt
00000000001640b4	str	x9, [sp, #0x80]
00000000001640b8	sub	x9, x12, x13
00000000001640bc	cmp	x9, #0x8
00000000001640c0	csel	x10, x9, x10, lt
00000000001640c4	stp	x10, x11, [sp, #0x20]
00000000001640c8	cmp	x9, #0x1
00000000001640cc	b.lt	0x1641d0
00000000001640d0	mov	x28, #0x0
00000000001640d4	mov	w22, #0x8
00000000001640d8	ldp	x19, x26, [sp, #0x30]
00000000001640dc	ldr	x27, [sp, #0x40]
00000000001640e0	mov	x9, x27
00000000001640e4	subs	x10, x8, #0x1
00000000001640e8	b.lt	0x164194
00000000001640ec	add	x24, x28, x13
00000000001640f0	ldr	d8, [x25]
00000000001640f4	add	x9, x13, x28
00000000001640f8	add	x9, x9, #0x1
00000000001640fc	str	x10, [sp, #0x88]
0000000000164100	add	x10, x23, x22
0000000000164104	str	x26, [sp, #0x98]
0000000000164108	stp	x8, x19, [sp, #0xa8]
000000000016410c	ldr	x14, [sp, #0x68]
0000000000164110	ldr	x11, [sp, #0x50]
0000000000164114	stp	x14, x11, [sp, #0xc0]
0000000000164118	stp	x12, x14, [sp, #0xd0]
000000000016411c	ldr	x11, [sp, #0x58]
0000000000164120	str	x11, [sp, #0xe0]
0000000000164124	stp	x24, xzr, [sp, #0xf0]
0000000000164128	str	x11, [sp, #0x100]
000000000016412c	stp	x9, x11, [sp, #0x110]
0000000000164130	stp	x10, x8, [sp, #0x120]
0000000000164134	ldr	x8, [sp, #0x60]
0000000000164138	stp	x8, x14, [sp, #0x138]
000000000016413c	str	x9, [sp, #0x150]
0000000000164140	str	x14, [sp, #0x160]
0000000000164144	stur	x26, [x29, #-0x98]
0000000000164148	stp	x11, x10, [x29, #-0x88]
000000000016414c	stur	x14, [x29, #-0x70]
0000000000164150	sub	x0, x29, #0x98
0000000000164154	sub	x1, x29, #0xa0
0000000000164158	add	x2, sp, #0x98
000000000016415c	mov	x21, x20
0000000000164160	mov	x20, x25
0000000000164164	mov	x25, x13
0000000000164168	bl	__ZN5Eigen8internal10redux_implINS0_13scalar_sum_opIddEENS0_15redux_evaluatorINS_13CwiseBinaryOpINS0_17scalar_product_opIddEEKNS_5BlockIKNS8_IKNS_3MapIKNS_6MatrixIdLin1ELin1ELi1ELin1ELin1EEELi0ENS_11OuterStrideILin1EEEEELi1ELin1ELb1EEELi1ELin1ELb0EEEKNS_9TransposeIKNS8_IKNS9_IKNSA_IdLin1ELi1ELi0ELin1ELi1EEELi0ENS_6StrideILi0ELi0EEEEELin1ELi1ELb0EEEEEEEEELi3ELi0EE3runISW_EEdRKSX_RKS3_RKT_
000000000016416c	ldp	x10, x8, [sp, #0x88]
0000000000164170	mov	x13, x25
0000000000164174	mov	x25, x20
0000000000164178	mov	x20, x21
000000000016417c	ldr	x12, [sp, #0x48]
0000000000164180	mul	x9, x24, x8
0000000000164184	ldr	x24, [sp, #0x90]
0000000000164188	ldr	d1, [x21, x27, lsl #3]
000000000016418c	fmadd	d0, d8, d0, d1
0000000000164190	str	d0, [x21, x27, lsl #3]
0000000000164194	ldr	d0, [x25]
0000000000164198	ldr	d1, [x23, x28, lsl #3]
000000000016419c	ldr	d2, [x20, x9, lsl #3]
00000000001641a0	fmadd	d0, d0, d1, d2
00000000001641a4	str	d0, [x20, x9, lsl #3]
00000000001641a8	add	x28, x28, #0x1
00000000001641ac	add	x27, x27, x24
00000000001641b0	ldr	x8, [sp, #0x70]
00000000001641b4	add	x26, x26, x8
00000000001641b8	ldp	x8, x9, [sp, #0x78]
00000000001641bc	add	x19, x19, x8
00000000001641c0	add	x22, x22, #0x8
00000000001641c4	mov	x8, x10
00000000001641c8	cmp	x9, x28
00000000001641cc	b.ne	0x1640e0
00000000001641d0	ldr	x0, [sp, #0x20]
00000000001641d4	add	x8, x0, x13
00000000001641d8	ldr	x9, [sp, #0x68]
00000000001641dc	sub	x1, x9, x8
00000000001641e0	cmp	x1, #0x0
00000000001641e4	b.le	0x164230
00000000001641e8	ldp	x11, x10, [sp, #0x50]
00000000001641ec	madd	x9, x13, x10, x8
00000000001641f0	add	x9, x11, x9, lsl #3
00000000001641f4	stp	x9, x10, [sp, #0x98]
00000000001641f8	ldr	x9, [sp, #0x60]
00000000001641fc	add	x11, x9, x8, lsl #3
0000000000164200	ldr	x8, [sp]
0000000000164204	stp	x11, x8, [x29, #-0x98]
0000000000164208	mul	x8, x13, x24
000000000016420c	add	x4, x20, x8, lsl #3
0000000000164210	ldr	d0, [x25]
0000000000164214	add	x2, sp, #0x98
0000000000164218	sub	x3, x29, #0x98
000000000016421c	mov	x5, x24
0000000000164220	mov	x19, x13
0000000000164224	bl	__ZN5Eigen8internal29general_matrix_vector_productIldNS0_22const_blas_data_mapperIdlLi1EEELi1ELb0EdS3_Lb0ELi1EE3runEllRKS3_S6_Pdld
0000000000164228	mov	x13, x19
000000000016422c	ldr	x12, [sp, #0x48]
0000000000164230	add	x13, x13, #0x8
0000000000164234	ldr	x8, [sp, #0x40]
0000000000164238	ldr	x9, [sp, #0x18]
000000000016423c	add	x8, x8, x9
0000000000164240	str	x8, [sp, #0x40]
0000000000164244	add	x23, x23, #0x40
0000000000164248	ldr	x8, [sp, #0x38]
000000000016424c	ldr	x9, [sp, #0x8]
0000000000164250	add	x8, x8, x9
0000000000164254	str	x8, [sp, #0x38]
0000000000164258	ldr	x8, [sp, #0x10]
000000000016425c	ldr	x9, [sp, #0x30]
0000000000164260	add	x9, x9, x8
0000000000164264	str	x9, [sp, #0x30]
0000000000164268	ldr	x8, [sp, #0x28]
000000000016426c	cmp	x12, x13
0000000000164270	b.gt	0x1640a0
0000000000164274	add	sp, sp, #0x1b0
0000000000164278	ldp	x29, x30, [sp, #0x60]
000000000016427c	ldp	x20, x19, [sp, #0x50]
0000000000164280	ldp	x22, x21, [sp, #0x40]
0000000000164284	ldp	x24, x23, [sp, #0x30]
0000000000164288	ldp	x26, x25, [sp, #0x20]
000000000016428c	ldp	x28, x27, [sp, #0x10]
0000000000164290	ldp	d9, d8, [sp], #0x70
0000000000164294	ret
```

### `Eigen::internal::qr_preconditioner_impl<Eigen::Matrix<double, -1, -1, 0, -1, -1>, 2, 1, true>::run(Eigen::JacobiSVD<Eigen::Matrix<double, -1, -1, 0, -1, -1>, 2>&, Eigen::Matrix<double, -1, -1, 0, -1, -1> const&)`

- **符号原名**：`__ZN5Eigen8internal22qr_preconditioner_implINS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEELi2ELi1ELb1EE3runERNS_9JacobiSVDIS3_Li2EEERKS3_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：140 行

```asm
000000000015f140	sub	sp, sp, #0x80
000000000015f144	stp	x24, x23, [sp, #0x40]
000000000015f148	stp	x22, x21, [sp, #0x50]
000000000015f14c	stp	x20, x19, [sp, #0x60]
000000000015f150	stp	x29, x30, [sp, #0x70]
000000000015f154	add	x29, sp, #0x70
000000000015f158	ldp	x23, x24, [x2, #0x8]
000000000015f15c	cmp	x23, x24
000000000015f160	b.le	0x15f330
000000000015f164	mov	x21, x2
000000000015f168	mov	x19, x1
000000000015f16c	mov	x20, x0
000000000015f170	mov	x1, x2
000000000015f174	bl	__ZN5Eigen19ColPivHouseholderQRINS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEEE7computeIS2_EERS3_RKNS_9EigenBaseIT_EE
000000000015f178	ldr	x2, [x21, #0x10]
000000000015f17c	ldp	x8, x9, [x20]
000000000015f180	dup.2d	v0, x2
000000000015f184	str	x8, [sp]
000000000015f188	stur	q0, [sp, #0x8]
000000000015f18c	stp	x20, xzr, [sp, #0x18]
000000000015f190	stp	xzr, x9, [sp, #0x28]
000000000015f194	cbz	x2, 0x15f1a8
000000000015f198	mov	x8, #0x7fffffffffffffff
000000000015f19c	sdiv	x8, x8, x2
000000000015f1a0	cmp	x8, x2
000000000015f1a4	b.lt	0x15f350
000000000015f1a8	add	x22, x19, #0x78
000000000015f1ac	mul	x1, x2, x2
000000000015f1b0	mov	x0, x22
000000000015f1b4	mov	x3, x2
000000000015f1b8	bl	__ZN5Eigen12DenseStorageIdLin1ELin1ELin1ELi0EE6resizeElll
000000000015f1bc	mov	x1, sp
000000000015f1c0	add	x2, sp, #0x38
000000000015f1c4	mov	x0, x22
000000000015f1c8	bl	__ZN5Eigen8internal31call_triangular_assignment_loopILi2ELb1ENS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEENS_14TriangularViewIKNS_5BlockIKS3_Lin1ELin1ELb0EEELj2EEENS0_9assign_opIddEEEEvRT1_RKT2_RKT3_
000000000015f1cc	ldrb	w8, [x19, #0x43]
000000000015f1d0	cbz	w8, 0x15f204
000000000015f1d4	add	x8, x20, #0x18
000000000015f1d8	stp	x20, x8, [sp]
000000000015f1dc	strb	wzr, [sp, #0x10]
000000000015f1e0	ldp	x8, x9, [x20, #0x8]
000000000015f1e4	cmp	x9, x8
000000000015f1e8	csel	x8, x9, x8, lt
000000000015f1ec	stp	x8, xzr, [sp, #0x18]
000000000015f1f0	add	x2, x20, #0xa0
000000000015f1f4	mov	x0, sp
000000000015f1f8	mov	x1, x19
000000000015f1fc	bl	__ZNK5Eigen19HouseholderSequenceINS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEENS1_IdLin1ELi1ELi0ELin1ELi1EEELi1EE6evalToIS2_S3_EEvRT_RT0_
000000000015f200	b	0x15f314
000000000015f204	ldrb	w8, [x19, #0x44]
000000000015f208	cbz	w8, 0x15f314
000000000015f20c	ldp	x2, x3, [x21, #0x8]
000000000015f210	cbz	x2, 0x15f228
000000000015f214	cbz	x3, 0x15f228
000000000015f218	mov	x8, #0x7fffffffffffffff
000000000015f21c	sdiv	x8, x8, x3
000000000015f220	cmp	x8, x2
000000000015f224	b.lt	0x15f350
000000000015f228	mul	x1, x3, x2
000000000015f22c	mov	x0, x19
000000000015f230	bl	__ZN5Eigen12DenseStorageIdLin1ELin1ELin1ELi0EE6resizeElll
000000000015f234	ldr	x8, [x19, #0x10]
000000000015f238	cmp	x8, #0x1
000000000015f23c	b.lt	0x15f2e4
000000000015f240	mov	x9, #0x0
000000000015f244	ldp	x12, x10, [x19]
000000000015f248	add	x11, x10, #0x1
000000000015f24c	and	x11, x11, #0xfffffffffffffffe
000000000015f250	sub	x13, x10, #0x1
000000000015f254	dup.2d	v0, x13
000000000015f258	add	x12, x12, #0x8
000000000015f25c	adrp	x13, 2041 ; 0x958000
000000000015f260	ldr	q1, [x13, #0x5c0]
000000000015f264	mov	w13, #0x2
000000000015f268	dup.2d	v2, x13
000000000015f26c	lsl	x13, x10, #3
000000000015f270	movi	d3, #0000000000000000
000000000015f274	fmov	d4, #1.00000000
000000000015f278	cmp	x10, #0x1
000000000015f27c	b.lt	0x15f2d4
000000000015f280	mov	x14, #0x0
000000000015f284	sub	x15, x9, #0x1
000000000015f288	mov	x16, x12
000000000015f28c	mov.16b	v5, v1
000000000015f290	cmhs.2d	v6, v0, v5
000000000015f294	xtn.2s	v6, v6
000000000015f298	fmov	w17, s6
000000000015f29c	tbz	w17, #0x0, 0x15f2ac
000000000015f2a0	cmp	x9, x14
000000000015f2a4	fcsel	d7, d4, d3, eq
000000000015f2a8	stur	d7, [x16, #-0x8]
000000000015f2ac	mov.s	w17, v6[1]
000000000015f2b0	tbz	w17, #0x0, 0x15f2c0
000000000015f2b4	cmp	x15, x14
000000000015f2b8	fcsel	d6, d4, d3, eq
000000000015f2bc	str	d6, [x16]
000000000015f2c0	add	x14, x14, #0x2
000000000015f2c4	add.2d	v5, v5, v2
000000000015f2c8	add	x16, x16, #0x10
000000000015f2cc	cmp	x11, x14
000000000015f2d0	b.ne	0x15f290
000000000015f2d4	add	x9, x9, #0x1
000000000015f2d8	add	x12, x12, x13
000000000015f2dc	cmp	x9, x8
000000000015f2e0	b.ne	0x15f278
000000000015f2e4	add	x8, x20, #0x18
000000000015f2e8	stp	x20, x8, [sp]
000000000015f2ec	strb	wzr, [sp, #0x10]
000000000015f2f0	ldp	x8, x9, [x20, #0x8]
000000000015f2f4	cmp	x9, x8
000000000015f2f8	csel	x8, x9, x8, lt
000000000015f2fc	stp	x8, xzr, [sp, #0x18]
000000000015f300	add	x2, x20, #0xa0
000000000015f304	mov	x0, sp
000000000015f308	mov	x1, x19
000000000015f30c	mov	w3, #0x0
000000000015f310	bl	__ZNK5Eigen19HouseholderSequenceINS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEENS1_IdLin1ELi1ELi0ELin1ELi1EEELi1EE18applyThisOnTheLeftIS2_S3_EEvRT_RT0_b
000000000015f314	ldrb	w8, [x19, #0x45]
000000000015f318	ldrb	w9, [x19, #0x46]
000000000015f31c	orr	w8, w8, w9
000000000015f320	cbz	w8, 0x15f330
000000000015f324	add	x1, x20, #0x28
000000000015f328	add	x0, x19, #0x18
000000000015f32c	bl	__ZN5Eigen15PlainObjectBaseINS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEEEaSINS_17PermutationMatrixILin1ELin1EiEEEERS2_RKNS_9EigenBaseIT_EE
000000000015f330	cmp	x23, x24
000000000015f334	cset	w0, gt
000000000015f338	ldp	x29, x30, [sp, #0x70]
000000000015f33c	ldp	x20, x19, [sp, #0x60]
000000000015f340	ldp	x22, x21, [sp, #0x50]
000000000015f344	ldp	x24, x23, [sp, #0x40]
000000000015f348	add	sp, sp, #0x80
000000000015f34c	ret
000000000015f350	mov	w0, #0x8
000000000015f354	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000015f358	bl	0x889208 ; symbol stub for: __ZNSt9bad_allocC1Ev
000000000015f35c	adrp	x1, 2117 ; 0x9a4000
000000000015f360	ldr	x1, [x1, #0x9e0] ; literal pool symbol address: __ZTISt9bad_alloc
000000000015f364	adrp	x2, 2117 ; 0x9a4000
000000000015f368	ldr	x2, [x2, #0x888] ; literal pool symbol address: __ZNSt9bad_allocD1Ev
000000000015f36c	bl	0x889334 ; symbol stub for: ___cxa_throw
```

### `Eigen::internal::gemm_pack_lhs<double, long, Eigen::internal::const_blas_data_mapper<double, long, 1>, 6, 2, __simd128_float64_t, 1, false, false>::operator()(double*, Eigen::internal::const_blas_data_mapper<double, long, 1> const&, long, long, long, long)`

- **符号原名**：`__ZN5Eigen8internal13gemm_pack_lhsIdlNS0_22const_blas_data_mapperIdlLi1EEELi6ELi2E19__simd128_float64_tLi1ELb0ELb0EEclEPdRKS3_llll`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：134 行

```asm
0000000000165790	sub	sp, sp, #0x50
0000000000165794	stp	x24, x23, [sp, #0x20]
0000000000165798	stp	x22, x21, [sp, #0x30]
000000000016579c	stp	x20, x19, [sp, #0x40]
00000000001657a0	mov	x17, #0x0
00000000001657a4	mov	x8, #0x0
00000000001657a8	cmp	x3, #0x0
00000000001657ac	cinc	x9, x3, lt
00000000001657b0	and	x9, x9, #0xfffffffffffffffe
00000000001657b4	add	x10, x1, #0x30
00000000001657b8	mov	w11, #0x6
00000000001657bc	mov	w12, #0x60
00000000001657c0	sub	x13, x4, x8
00000000001657c4	neg	x14, x13
00000000001657c8	sdiv	x13, x13, x11
00000000001657cc	madd	x13, x13, x11, x14
00000000001657d0	add	x13, x4, x13
00000000001657d4	cmp	x8, x13
00000000001657d8	b.ge	0x16593c
00000000001657dc	lsl	x14, x11, #1
00000000001657e0	mov	x16, x17
00000000001657e4	cmp	x3, #0x2
00000000001657e8	b.ge	0x1657f4
00000000001657ec	mov	x15, #0x0
00000000001657f0	b	0x165864
00000000001657f4	mov	x15, #0x0
00000000001657f8	add	x17, x1, x16, lsl #3
00000000001657fc	add	x0, x10, x16, lsl #3
0000000000165800	mov	x5, #0x0
0000000000165804	mov	x6, x0
0000000000165808	mov	x7, x17
000000000016580c	add	x19, x8, x5
0000000000165810	ldp	x20, x21, [x2]
0000000000165814	madd	x19, x21, x19, x15
0000000000165818	lsl	x22, x19, #3
000000000016581c	ldr	q0, [x20, x22]
0000000000165820	str	q0, [sp]
0000000000165824	add	x19, x19, x21
0000000000165828	lsl	x19, x19, #3
000000000016582c	ldr	q1, [x20, x19]
0000000000165830	zip1.2d	v2, v0, v1
0000000000165834	zip2.2d	v0, v0, v1
0000000000165838	str	q2, [x7], #0x10
000000000016583c	str	q0, [x6], #0x10
0000000000165840	add	x5, x5, #0x2
0000000000165844	cmp	x5, x11
0000000000165848	b.lo	0x16580c
000000000016584c	add	x16, x16, x14
0000000000165850	add	x15, x15, #0x2
0000000000165854	add	x17, x17, x12
0000000000165858	add	x0, x0, x12
000000000016585c	cmp	x15, x9
0000000000165860	b.lt	0x165800
0000000000165864	cmp	x15, x3
0000000000165868	b.ge	0x165928
000000000016586c	ldp	x0, x5, [x2]
0000000000165870	mul	x6, x5, x8
0000000000165874	add	x7, x5, x6
0000000000165878	add	x17, x8, #0x2
000000000016587c	mul	x19, x5, x17
0000000000165880	add	x17, x8, #0x3
0000000000165884	mul	x20, x5, x17
0000000000165888	lsl	x21, x5, #3
000000000016588c	cmp	x11, #0x4
0000000000165890	b.lo	0x1658d0
0000000000165894	add	x17, x6, x15
0000000000165898	ldr	d0, [x0, x17, lsl #3]
000000000016589c	add	x17, x7, x15
00000000001658a0	ldr	d1, [x0, x17, lsl #3]
00000000001658a4	add	x17, x19, x15
00000000001658a8	ldr	d2, [x0, x17, lsl #3]
00000000001658ac	add	x17, x20, x15
00000000001658b0	ldr	d3, [x0, x17, lsl #3]
00000000001658b4	add	x17, x1, x16, lsl #3
00000000001658b8	stp	d0, d1, [x17]
00000000001658bc	add	x16, x16, #0x4
00000000001658c0	stp	d2, d3, [x17, #0x10]
00000000001658c4	mov	w22, #0x4
00000000001658c8	tbnz	w11, #0x1, 0x1658d8
00000000001658cc	b	0x165910
00000000001658d0	mov	x22, #0x0
00000000001658d4	tbz	w11, #0x1, 0x165910
00000000001658d8	cmp	x22, x11
00000000001658dc	b.hs	0x165910
00000000001658e0	add	x17, x8, x22
00000000001658e4	madd	x17, x5, x17, x15
00000000001658e8	add	x23, x0, x17, lsl #3
00000000001658ec	ldr	d0, [x23]
00000000001658f0	add	x17, x16, #0x1
00000000001658f4	str	d0, [x1, x16, lsl #3]
00000000001658f8	add	x22, x22, #0x1
00000000001658fc	add	x23, x23, x21
0000000000165900	mov	x16, x17
0000000000165904	cmp	x22, x11
0000000000165908	b.lo	0x1658ec
000000000016590c	b	0x165914
0000000000165910	mov	x17, x16
0000000000165914	add	x15, x15, #0x1
0000000000165918	mov	x16, x17
000000000016591c	cmp	x15, x3
0000000000165920	b.ne	0x16588c
0000000000165924	b	0x16592c
0000000000165928	mov	x17, x16
000000000016592c	add	x8, x8, x11
0000000000165930	cmp	x8, x13
0000000000165934	mov	x16, x17
0000000000165938	b.lt	0x1657e4
000000000016593c	sub	x12, x12, #0x20
0000000000165940	sub	x10, x10, #0x10
0000000000165944	sub	x11, x11, #0x2
0000000000165948	cbnz	x11, 0x1657c0
000000000016594c	cmp	x8, x4
0000000000165950	b.ge	0x165994
0000000000165954	ldp	x10, x9, [x2]
0000000000165958	lsl	x9, x9, #3
000000000016595c	madd	x10, x9, x8, x10
0000000000165960	mov	x11, x10
0000000000165964	mov	x12, x3
0000000000165968	cmp	x3, #0x1
000000000016596c	b.lt	0x165984
0000000000165970	ldr	d0, [x11], #0x8
0000000000165974	str	d0, [x1, x17, lsl #3]
0000000000165978	add	x17, x17, #0x1
000000000016597c	subs	x12, x12, #0x1
0000000000165980	b.ne	0x165970
0000000000165984	add	x8, x8, #0x1
0000000000165988	add	x10, x10, x9
000000000016598c	cmp	x8, x4
0000000000165990	b.ne	0x165960
0000000000165994	ldp	x20, x19, [sp, #0x40]
0000000000165998	ldp	x22, x21, [sp, #0x30]
000000000016599c	ldp	x24, x23, [sp, #0x20]
00000000001659a0	add	sp, sp, #0x50
00000000001659a4	ret
```

### `Eigen::JacobiSVD<Eigen::Matrix<double, -1, -1, 0, -1, -1>, 2>::allocate(long, long, unsigned int)`

- **符号原名**：`__ZN5Eigen9JacobiSVDINS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEELi2EE8allocateEllj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：126 行

```asm
000000000015ec5c	stp	x22, x21, [sp, #-0x30]!
000000000015ec60	stp	x20, x19, [sp, #0x10]
000000000015ec64	stp	x29, x30, [sp, #0x20]
000000000015ec68	add	x29, sp, #0x20
000000000015ec6c	mov	x19, x2
000000000015ec70	mov	x20, x1
000000000015ec74	mov	x21, x0
000000000015ec78	ldrb	w8, [x0, #0x41]
000000000015ec7c	cbz	w8, 0x15eca4
000000000015ec80	ldr	x8, [x21, #0x58]
000000000015ec84	cmp	x8, x20
000000000015ec88	b.ne	0x15eca4
000000000015ec8c	ldr	x8, [x21, #0x60]
000000000015ec90	cmp	x8, x19
000000000015ec94	b.ne	0x15eca4
000000000015ec98	ldr	w8, [x21, #0x48]
000000000015ec9c	cmp	w8, w3
000000000015eca0	b.eq	0x15edec
000000000015eca4	stp	x20, x19, [x21, #0x58]
000000000015eca8	mov	w8, #0x100
000000000015ecac	strh	w8, [x21, #0x40]
000000000015ecb0	str	w3, [x21, #0x48]
000000000015ecb4	ubfx	w8, w3, #2, #1
000000000015ecb8	strb	w8, [x21, #0x43]
000000000015ecbc	ubfx	w8, w3, #3, #1
000000000015ecc0	strb	w8, [x21, #0x44]
000000000015ecc4	ubfx	w8, w3, #4, #1
000000000015ecc8	strb	w8, [x21, #0x45]
000000000015eccc	ubfx	w8, w3, #5, #1
000000000015ecd0	strb	w8, [x21, #0x46]
000000000015ecd4	cmp	x19, x20
000000000015ecd8	csel	x1, x19, x20, lt
000000000015ecdc	add	x0, x21, #0x30
000000000015ece0	str	x1, [x21, #0x68]
000000000015ece4	bl	__ZN5Eigen15PlainObjectBaseINS_6MatrixIdLin1ELi1ELi0ELin1ELi1EEEE6resizeEl
000000000015ece8	ldr	x2, [x21, #0x58]
000000000015ecec	ldrb	w8, [x21, #0x43]
000000000015ecf0	mov	x3, x2
000000000015ecf4	cbz	w8, 0x15ed00
000000000015ecf8	cbnz	x2, 0x15ed10
000000000015ecfc	b	0x15ed2c
000000000015ed00	ldrb	w8, [x21, #0x44]
000000000015ed04	cbz	w8, 0x15ed28
000000000015ed08	ldr	x3, [x21, #0x68]
000000000015ed0c	cbz	x2, 0x15ed2c
000000000015ed10	cbz	x3, 0x15ed2c
000000000015ed14	mov	x8, #0x7fffffffffffffff
000000000015ed18	sdiv	x8, x8, x3
000000000015ed1c	cmp	x8, x2
000000000015ed20	b.ge	0x15ed2c
000000000015ed24	b	0x15ee34
000000000015ed28	mov	x3, #0x0
000000000015ed2c	mul	x1, x3, x2
000000000015ed30	mov	x0, x21
000000000015ed34	bl	__ZN5Eigen12DenseStorageIdLin1ELin1ELin1ELi0EE6resizeElll
000000000015ed38	ldr	x2, [x21, #0x60]
000000000015ed3c	ldrb	w8, [x21, #0x45]
000000000015ed40	mov	x3, x2
000000000015ed44	cbz	w8, 0x15ed50
000000000015ed48	cbnz	x2, 0x15ed60
000000000015ed4c	b	0x15ed7c
000000000015ed50	ldrb	w8, [x21, #0x46]
000000000015ed54	cbz	w8, 0x15ed78
000000000015ed58	ldr	x3, [x21, #0x68]
000000000015ed5c	cbz	x2, 0x15ed7c
000000000015ed60	cbz	x3, 0x15ed7c
000000000015ed64	mov	x8, #0x7fffffffffffffff
000000000015ed68	sdiv	x8, x8, x3
000000000015ed6c	cmp	x8, x2
000000000015ed70	b.ge	0x15ed7c
000000000015ed74	b	0x15ee34
000000000015ed78	mov	x3, #0x0
000000000015ed7c	add	x0, x21, #0x18
000000000015ed80	mul	x1, x3, x2
000000000015ed84	bl	__ZN5Eigen12DenseStorageIdLin1ELin1ELin1ELi0EE6resizeElll
000000000015ed88	ldr	x2, [x21, #0x68]
000000000015ed8c	cbz	x2, 0x15eda0
000000000015ed90	mov	x8, #0x7fffffffffffffff
000000000015ed94	sdiv	x8, x8, x2
000000000015ed98	cmp	x8, x2
000000000015ed9c	b.lt	0x15ee34
000000000015eda0	add	x0, x21, #0x78
000000000015eda4	mul	x1, x2, x2
000000000015eda8	mov	x3, x2
000000000015edac	bl	__ZN5Eigen12DenseStorageIdLin1ELin1ELin1ELi0EE6resizeElll
000000000015edb0	ldp	x8, x9, [x21, #0x58]
000000000015edb4	cmp	x9, x8
000000000015edb8	b.le	0x15edcc
000000000015edbc	add	x0, x21, #0x90
000000000015edc0	mov	x1, x21
000000000015edc4	bl	__ZN5Eigen8internal22qr_preconditioner_implINS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEELi2ELi0ELb1EE8allocateERKNS_9JacobiSVDIS3_Li2EEE
000000000015edc8	ldp	x8, x9, [x21, #0x58]
000000000015edcc	cmp	x8, x9
000000000015edd0	b.le	0x15ede4
000000000015edd4	add	x0, x21, #0x158
000000000015edd8	mov	x1, x21
000000000015eddc	bl	__ZN5Eigen8internal22qr_preconditioner_implINS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEELi2ELi1ELb1EE8allocateERKNS_9JacobiSVDIS3_Li2EEE
000000000015ede0	ldp	x8, x9, [x21, #0x58]
000000000015ede4	cmp	x8, x9
000000000015ede8	b.ne	0x15edfc
000000000015edec	ldp	x29, x30, [sp, #0x20]
000000000015edf0	ldp	x20, x19, [sp, #0x10]
000000000015edf4	ldp	x22, x21, [sp], #0x30
000000000015edf8	ret
000000000015edfc	cbz	x20, 0x15ee14
000000000015ee00	cbz	x19, 0x15ee14
000000000015ee04	mov	x8, #0x7fffffffffffffff
000000000015ee08	sdiv	x8, x8, x19
000000000015ee0c	cmp	x8, x20
000000000015ee10	b.lt	0x15ee34
000000000015ee14	add	x0, x21, #0x208
000000000015ee18	mul	x1, x19, x20
000000000015ee1c	mov	x2, x20
000000000015ee20	mov	x3, x19
000000000015ee24	ldp	x29, x30, [sp, #0x20]
000000000015ee28	ldp	x20, x19, [sp, #0x10]
000000000015ee2c	ldp	x22, x21, [sp], #0x30
000000000015ee30	b	__ZN5Eigen12DenseStorageIdLin1ELin1ELin1ELi0EE6resizeElll
000000000015ee34	mov	w0, #0x8
000000000015ee38	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000015ee3c	bl	0x889208 ; symbol stub for: __ZNSt9bad_allocC1Ev
000000000015ee40	adrp	x1, 2118 ; 0x9a4000
000000000015ee44	ldr	x1, [x1, #0x9e0] ; literal pool symbol address: __ZTISt9bad_alloc
000000000015ee48	adrp	x2, 2118 ; 0x9a4000
000000000015ee4c	ldr	x2, [x2, #0x888] ; literal pool symbol address: __ZNSt9bad_allocD1Ev
000000000015ee50	bl	0x889334 ; symbol stub for: ___cxa_throw
```

### `Eigen::internal::copy_using_evaluator_innervec_CompleteUnrolling<Eigen::internal::generic_dense_assignment_kernel<Eigen::internal::evaluator<Eigen::Matrix<double, 12, 12, 1, 12, 12>>, Eigen::internal::evaluator<Eigen::CwiseNullaryOp<Eigen::internal::scalar_constant_op<double>, Eigen::Matrix<double, 12, 12, 1, 12, 12>>>, Eigen::internal::assign_op<double, double>, 0>, 92, 144>::run(Eigen::internal::generic_dense_assignment_kernel<Eigen::internal::evaluator<Eigen::Matrix<double, 12, 12, 1, 12, 12>>, Eigen::internal::evaluator<Eigen::CwiseNullaryOp<Eigen::internal::scalar_constant_op<double>, Eigen::Matrix<double, 12, 12, 1, 12, 12>>>, Eigen::internal::assign_op<double, double>, 0>&)`

- **符号原名**：`__ZN5Eigen8internal47copy_using_evaluator_innervec_CompleteUnrollingINS0_31generic_dense_assignment_kernelINS0_9evaluatorINS_6MatrixIdLi12ELi12ELi1ELi12ELi12EEEEENS3_INS_14CwiseNullaryOpINS0_18scalar_constant_opIdEES5_EEEENS0_9assign_opIddEELi0EEELi92ELi144EE3runERSE_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：105 行

```asm
00000000001668fc	ldp	x8, x9, [x0]
0000000000166900	ldr	x8, [x8]
0000000000166904	ld1r.2d	{ v0 }, [x9]
0000000000166908	str	q0, [x8, #0x2e0]
000000000016690c	ldp	x8, x9, [x0]
0000000000166910	ldr	x8, [x8]
0000000000166914	ld1r.2d	{ v0 }, [x9]
0000000000166918	str	q0, [x8, #0x2f0]
000000000016691c	ldp	x8, x9, [x0]
0000000000166920	ldr	x8, [x8]
0000000000166924	ld1r.2d	{ v0 }, [x9]
0000000000166928	str	q0, [x8, #0x300]
000000000016692c	ldp	x8, x9, [x0]
0000000000166930	ldr	x8, [x8]
0000000000166934	ld1r.2d	{ v0 }, [x9]
0000000000166938	str	q0, [x8, #0x310]
000000000016693c	ldp	x8, x9, [x0]
0000000000166940	ldr	x8, [x8]
0000000000166944	ld1r.2d	{ v0 }, [x9]
0000000000166948	str	q0, [x8, #0x320]
000000000016694c	ldp	x8, x9, [x0]
0000000000166950	ldr	x8, [x8]
0000000000166954	ld1r.2d	{ v0 }, [x9]
0000000000166958	str	q0, [x8, #0x330]
000000000016695c	ldp	x8, x9, [x0]
0000000000166960	ldr	x8, [x8]
0000000000166964	ld1r.2d	{ v0 }, [x9]
0000000000166968	str	q0, [x8, #0x340]
000000000016696c	ldp	x8, x9, [x0]
0000000000166970	ldr	x8, [x8]
0000000000166974	ld1r.2d	{ v0 }, [x9]
0000000000166978	str	q0, [x8, #0x350]
000000000016697c	ldp	x8, x9, [x0]
0000000000166980	ldr	x8, [x8]
0000000000166984	ld1r.2d	{ v0 }, [x9]
0000000000166988	str	q0, [x8, #0x360]
000000000016698c	ldp	x8, x9, [x0]
0000000000166990	ldr	x8, [x8]
0000000000166994	ld1r.2d	{ v0 }, [x9]
0000000000166998	str	q0, [x8, #0x370]
000000000016699c	ldp	x8, x9, [x0]
00000000001669a0	ldr	x8, [x8]
00000000001669a4	ld1r.2d	{ v0 }, [x9]
00000000001669a8	str	q0, [x8, #0x380]
00000000001669ac	ldp	x8, x9, [x0]
00000000001669b0	ldr	x8, [x8]
00000000001669b4	ld1r.2d	{ v0 }, [x9]
00000000001669b8	str	q0, [x8, #0x390]
00000000001669bc	ldp	x8, x9, [x0]
00000000001669c0	ldr	x8, [x8]
00000000001669c4	ld1r.2d	{ v0 }, [x9]
00000000001669c8	str	q0, [x8, #0x3a0]
00000000001669cc	ldp	x8, x9, [x0]
00000000001669d0	ldr	x8, [x8]
00000000001669d4	ld1r.2d	{ v0 }, [x9]
00000000001669d8	str	q0, [x8, #0x3b0]
00000000001669dc	ldp	x8, x9, [x0]
00000000001669e0	ldr	x8, [x8]
00000000001669e4	ld1r.2d	{ v0 }, [x9]
00000000001669e8	str	q0, [x8, #0x3c0]
00000000001669ec	ldp	x8, x9, [x0]
00000000001669f0	ldr	x8, [x8]
00000000001669f4	ld1r.2d	{ v0 }, [x9]
00000000001669f8	str	q0, [x8, #0x3d0]
00000000001669fc	ldp	x8, x9, [x0]
0000000000166a00	ldr	x8, [x8]
0000000000166a04	ld1r.2d	{ v0 }, [x9]
0000000000166a08	str	q0, [x8, #0x3e0]
0000000000166a0c	ldp	x8, x9, [x0]
0000000000166a10	ldr	x8, [x8]
0000000000166a14	ld1r.2d	{ v0 }, [x9]
0000000000166a18	str	q0, [x8, #0x3f0]
0000000000166a1c	ldp	x8, x9, [x0]
0000000000166a20	ldr	x8, [x8]
0000000000166a24	ld1r.2d	{ v0 }, [x9]
0000000000166a28	str	q0, [x8, #0x400]
0000000000166a2c	ldp	x8, x9, [x0]
0000000000166a30	ldr	x8, [x8]
0000000000166a34	ld1r.2d	{ v0 }, [x9]
0000000000166a38	str	q0, [x8, #0x410]
0000000000166a3c	ldp	x8, x9, [x0]
0000000000166a40	ldr	x8, [x8]
0000000000166a44	ld1r.2d	{ v0 }, [x9]
0000000000166a48	str	q0, [x8, #0x420]
0000000000166a4c	ldp	x8, x9, [x0]
0000000000166a50	ldr	x8, [x8]
0000000000166a54	ld1r.2d	{ v0 }, [x9]
0000000000166a58	str	q0, [x8, #0x430]
0000000000166a5c	ldp	x8, x9, [x0]
0000000000166a60	ldr	x8, [x8]
0000000000166a64	ld1r.2d	{ v0 }, [x9]
0000000000166a68	str	q0, [x8, #0x440]
0000000000166a6c	ldp	x8, x9, [x0]
0000000000166a70	ldr	x8, [x8]
0000000000166a74	ld1r.2d	{ v0 }, [x9]
0000000000166a78	str	q0, [x8, #0x450]
0000000000166a7c	ldp	x8, x9, [x0]
0000000000166a80	ldr	x8, [x8]
0000000000166a84	ld1r.2d	{ v0 }, [x9]
0000000000166a88	str	q0, [x8, #0x460]
0000000000166a8c	ldp	x8, x9, [x0]
0000000000166a90	ldr	x8, [x8]
0000000000166a94	ld1r.2d	{ v0 }, [x9]
0000000000166a98	str	q0, [x8, #0x470]
0000000000166a9c	ret
```

### `Eigen::internal::copy_using_evaluator_innervec_CompleteUnrolling<Eigen::internal::generic_dense_assignment_kernel<Eigen::internal::evaluator<Eigen::Matrix<double, 12, 12, 0, 12, 12>>, Eigen::internal::evaluator<Eigen::CwiseNullaryOp<Eigen::internal::scalar_constant_op<double>, Eigen::Matrix<double, 12, 12, 0, 12, 12>>>, Eigen::internal::assign_op<double, double>, 0>, 92, 144>::run(Eigen::internal::generic_dense_assignment_kernel<Eigen::internal::evaluator<Eigen::Matrix<double, 12, 12, 0, 12, 12>>, Eigen::internal::evaluator<Eigen::CwiseNullaryOp<Eigen::internal::scalar_constant_op<double>, Eigen::Matrix<double, 12, 12, 0, 12, 12>>>, Eigen::internal::assign_op<double, double>, 0>&)`

- **符号原名**：`__ZN5Eigen8internal47copy_using_evaluator_innervec_CompleteUnrollingINS0_31generic_dense_assignment_kernelINS0_9evaluatorINS_6MatrixIdLi12ELi12ELi0ELi12ELi12EEEEENS3_INS_14CwiseNullaryOpINS0_18scalar_constant_opIdEES5_EEEENS0_9assign_opIddEELi0EEELi92ELi144EE3runERSE_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：105 行

```asm
00000000001686d0	ldp	x8, x9, [x0]
00000000001686d4	ldr	x8, [x8]
00000000001686d8	ld1r.2d	{ v0 }, [x9]
00000000001686dc	str	q0, [x8, #0x2e0]
00000000001686e0	ldp	x8, x9, [x0]
00000000001686e4	ldr	x8, [x8]
00000000001686e8	ld1r.2d	{ v0 }, [x9]
00000000001686ec	str	q0, [x8, #0x2f0]
00000000001686f0	ldp	x8, x9, [x0]
00000000001686f4	ldr	x8, [x8]
00000000001686f8	ld1r.2d	{ v0 }, [x9]
00000000001686fc	str	q0, [x8, #0x300]
0000000000168700	ldp	x8, x9, [x0]
0000000000168704	ldr	x8, [x8]
0000000000168708	ld1r.2d	{ v0 }, [x9]
000000000016870c	str	q0, [x8, #0x310]
0000000000168710	ldp	x8, x9, [x0]
0000000000168714	ldr	x8, [x8]
0000000000168718	ld1r.2d	{ v0 }, [x9]
000000000016871c	str	q0, [x8, #0x320]
0000000000168720	ldp	x8, x9, [x0]
0000000000168724	ldr	x8, [x8]
0000000000168728	ld1r.2d	{ v0 }, [x9]
000000000016872c	str	q0, [x8, #0x330]
0000000000168730	ldp	x8, x9, [x0]
0000000000168734	ldr	x8, [x8]
0000000000168738	ld1r.2d	{ v0 }, [x9]
000000000016873c	str	q0, [x8, #0x340]
0000000000168740	ldp	x8, x9, [x0]
0000000000168744	ldr	x8, [x8]
0000000000168748	ld1r.2d	{ v0 }, [x9]
000000000016874c	str	q0, [x8, #0x350]
0000000000168750	ldp	x8, x9, [x0]
0000000000168754	ldr	x8, [x8]
0000000000168758	ld1r.2d	{ v0 }, [x9]
000000000016875c	str	q0, [x8, #0x360]
0000000000168760	ldp	x8, x9, [x0]
0000000000168764	ldr	x8, [x8]
0000000000168768	ld1r.2d	{ v0 }, [x9]
000000000016876c	str	q0, [x8, #0x370]
0000000000168770	ldp	x8, x9, [x0]
0000000000168774	ldr	x8, [x8]
0000000000168778	ld1r.2d	{ v0 }, [x9]
000000000016877c	str	q0, [x8, #0x380]
0000000000168780	ldp	x8, x9, [x0]
0000000000168784	ldr	x8, [x8]
0000000000168788	ld1r.2d	{ v0 }, [x9]
000000000016878c	str	q0, [x8, #0x390]
0000000000168790	ldp	x8, x9, [x0]
0000000000168794	ldr	x8, [x8]
0000000000168798	ld1r.2d	{ v0 }, [x9]
000000000016879c	str	q0, [x8, #0x3a0]
00000000001687a0	ldp	x8, x9, [x0]
00000000001687a4	ldr	x8, [x8]
00000000001687a8	ld1r.2d	{ v0 }, [x9]
00000000001687ac	str	q0, [x8, #0x3b0]
00000000001687b0	ldp	x8, x9, [x0]
00000000001687b4	ldr	x8, [x8]
00000000001687b8	ld1r.2d	{ v0 }, [x9]
00000000001687bc	str	q0, [x8, #0x3c0]
00000000001687c0	ldp	x8, x9, [x0]
00000000001687c4	ldr	x8, [x8]
00000000001687c8	ld1r.2d	{ v0 }, [x9]
00000000001687cc	str	q0, [x8, #0x3d0]
00000000001687d0	ldp	x8, x9, [x0]
00000000001687d4	ldr	x8, [x8]
00000000001687d8	ld1r.2d	{ v0 }, [x9]
00000000001687dc	str	q0, [x8, #0x3e0]
00000000001687e0	ldp	x8, x9, [x0]
00000000001687e4	ldr	x8, [x8]
00000000001687e8	ld1r.2d	{ v0 }, [x9]
00000000001687ec	str	q0, [x8, #0x3f0]
00000000001687f0	ldp	x8, x9, [x0]
00000000001687f4	ldr	x8, [x8]
00000000001687f8	ld1r.2d	{ v0 }, [x9]
00000000001687fc	str	q0, [x8, #0x400]
0000000000168800	ldp	x8, x9, [x0]
0000000000168804	ldr	x8, [x8]
0000000000168808	ld1r.2d	{ v0 }, [x9]
000000000016880c	str	q0, [x8, #0x410]
0000000000168810	ldp	x8, x9, [x0]
0000000000168814	ldr	x8, [x8]
0000000000168818	ld1r.2d	{ v0 }, [x9]
000000000016881c	str	q0, [x8, #0x420]
0000000000168820	ldp	x8, x9, [x0]
0000000000168824	ldr	x8, [x8]
0000000000168828	ld1r.2d	{ v0 }, [x9]
000000000016882c	str	q0, [x8, #0x430]
0000000000168830	ldp	x8, x9, [x0]
0000000000168834	ldr	x8, [x8]
0000000000168838	ld1r.2d	{ v0 }, [x9]
000000000016883c	str	q0, [x8, #0x440]
0000000000168840	ldp	x8, x9, [x0]
0000000000168844	ldr	x8, [x8]
0000000000168848	ld1r.2d	{ v0 }, [x9]
000000000016884c	str	q0, [x8, #0x450]
0000000000168850	ldp	x8, x9, [x0]
0000000000168854	ldr	x8, [x8]
0000000000168858	ld1r.2d	{ v0 }, [x9]
000000000016885c	str	q0, [x8, #0x460]
0000000000168860	ldp	x8, x9, [x0]
0000000000168864	ldr	x8, [x8]
0000000000168868	ld1r.2d	{ v0 }, [x9]
000000000016886c	str	q0, [x8, #0x470]
0000000000168870	ret
```

### `Eigen::internal::copy_using_evaluator_innervec_CompleteUnrolling<Eigen::internal::generic_dense_assignment_kernel<Eigen::internal::evaluator<Eigen::Matrix<double, 12, 12, 1, 12, 12>>, Eigen::internal::evaluator<Eigen::CwiseNullaryOp<Eigen::internal::scalar_constant_op<double>, Eigen::Matrix<double, 12, 12, 1, 12, 12>>>, Eigen::internal::assign_op<double, double>, 0>, 42, 144>::run(Eigen::internal::generic_dense_assignment_kernel<Eigen::internal::evaluator<Eigen::Matrix<double, 12, 12, 1, 12, 12>>, Eigen::internal::evaluator<Eigen::CwiseNullaryOp<Eigen::internal::scalar_constant_op<double>, Eigen::Matrix<double, 12, 12, 1, 12, 12>>>, Eigen::internal::assign_op<double, double>, 0>&)`

- **符号原名**：`__ZN5Eigen8internal47copy_using_evaluator_innervec_CompleteUnrollingINS0_31generic_dense_assignment_kernelINS0_9evaluatorINS_6MatrixIdLi12ELi12ELi1ELi12ELi12EEEEENS3_INS_14CwiseNullaryOpINS0_18scalar_constant_opIdEES5_EEEENS0_9assign_opIddEELi0EEELi42ELi144EE3runERSE_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：101 行

```asm
0000000000166768	ldp	x8, x9, [x0]
000000000016676c	ldr	x8, [x8]
0000000000166770	ld1r.2d	{ v0 }, [x9]
0000000000166774	str	q0, [x8, #0x150]
0000000000166778	ldp	x8, x9, [x0]
000000000016677c	ldr	x8, [x8]
0000000000166780	ld1r.2d	{ v0 }, [x9]
0000000000166784	str	q0, [x8, #0x160]
0000000000166788	ldp	x8, x9, [x0]
000000000016678c	ldr	x8, [x8]
0000000000166790	ld1r.2d	{ v0 }, [x9]
0000000000166794	str	q0, [x8, #0x170]
0000000000166798	ldp	x8, x9, [x0]
000000000016679c	ldr	x8, [x8]
00000000001667a0	ld1r.2d	{ v0 }, [x9]
00000000001667a4	str	q0, [x8, #0x180]
00000000001667a8	ldp	x8, x9, [x0]
00000000001667ac	ldr	x8, [x8]
00000000001667b0	ld1r.2d	{ v0 }, [x9]
00000000001667b4	str	q0, [x8, #0x190]
00000000001667b8	ldp	x8, x9, [x0]
00000000001667bc	ldr	x8, [x8]
00000000001667c0	ld1r.2d	{ v0 }, [x9]
00000000001667c4	str	q0, [x8, #0x1a0]
00000000001667c8	ldp	x8, x9, [x0]
00000000001667cc	ldr	x8, [x8]
00000000001667d0	ld1r.2d	{ v0 }, [x9]
00000000001667d4	str	q0, [x8, #0x1b0]
00000000001667d8	ldp	x8, x9, [x0]
00000000001667dc	ldr	x8, [x8]
00000000001667e0	ld1r.2d	{ v0 }, [x9]
00000000001667e4	str	q0, [x8, #0x1c0]
00000000001667e8	ldp	x8, x9, [x0]
00000000001667ec	ldr	x8, [x8]
00000000001667f0	ld1r.2d	{ v0 }, [x9]
00000000001667f4	str	q0, [x8, #0x1d0]
00000000001667f8	ldp	x8, x9, [x0]
00000000001667fc	ldr	x8, [x8]
0000000000166800	ld1r.2d	{ v0 }, [x9]
0000000000166804	str	q0, [x8, #0x1e0]
0000000000166808	ldp	x8, x9, [x0]
000000000016680c	ldr	x8, [x8]
0000000000166810	ld1r.2d	{ v0 }, [x9]
0000000000166814	str	q0, [x8, #0x1f0]
0000000000166818	ldp	x8, x9, [x0]
000000000016681c	ldr	x8, [x8]
0000000000166820	ld1r.2d	{ v0 }, [x9]
0000000000166824	str	q0, [x8, #0x200]
0000000000166828	ldp	x8, x9, [x0]
000000000016682c	ldr	x8, [x8]
0000000000166830	ld1r.2d	{ v0 }, [x9]
0000000000166834	str	q0, [x8, #0x210]
0000000000166838	ldp	x8, x9, [x0]
000000000016683c	ldr	x8, [x8]
0000000000166840	ld1r.2d	{ v0 }, [x9]
0000000000166844	str	q0, [x8, #0x220]
0000000000166848	ldp	x8, x9, [x0]
000000000016684c	ldr	x8, [x8]
0000000000166850	ld1r.2d	{ v0 }, [x9]
0000000000166854	str	q0, [x8, #0x230]
0000000000166858	ldp	x8, x9, [x0]
000000000016685c	ldr	x8, [x8]
0000000000166860	ld1r.2d	{ v0 }, [x9]
0000000000166864	str	q0, [x8, #0x240]
0000000000166868	ldp	x8, x9, [x0]
000000000016686c	ldr	x8, [x8]
0000000000166870	ld1r.2d	{ v0 }, [x9]
0000000000166874	str	q0, [x8, #0x250]
0000000000166878	ldp	x8, x9, [x0]
000000000016687c	ldr	x8, [x8]
0000000000166880	ld1r.2d	{ v0 }, [x9]
0000000000166884	str	q0, [x8, #0x260]
0000000000166888	ldp	x8, x9, [x0]
000000000016688c	ldr	x8, [x8]
0000000000166890	ld1r.2d	{ v0 }, [x9]
0000000000166894	str	q0, [x8, #0x270]
0000000000166898	ldp	x8, x9, [x0]
000000000016689c	ldr	x8, [x8]
00000000001668a0	ld1r.2d	{ v0 }, [x9]
00000000001668a4	str	q0, [x8, #0x280]
00000000001668a8	ldp	x8, x9, [x0]
00000000001668ac	ldr	x8, [x8]
00000000001668b0	ld1r.2d	{ v0 }, [x9]
00000000001668b4	str	q0, [x8, #0x290]
00000000001668b8	ldp	x8, x9, [x0]
00000000001668bc	ldr	x8, [x8]
00000000001668c0	ld1r.2d	{ v0 }, [x9]
00000000001668c4	str	q0, [x8, #0x2a0]
00000000001668c8	ldp	x8, x9, [x0]
00000000001668cc	ldr	x8, [x8]
00000000001668d0	ld1r.2d	{ v0 }, [x9]
00000000001668d4	str	q0, [x8, #0x2b0]
00000000001668d8	ldp	x8, x9, [x0]
00000000001668dc	ldr	x8, [x8]
00000000001668e0	ld1r.2d	{ v0 }, [x9]
00000000001668e4	str	q0, [x8, #0x2c0]
00000000001668e8	ldp	x8, x9, [x0]
00000000001668ec	ldr	x8, [x8]
00000000001668f0	ld1r.2d	{ v0 }, [x9]
00000000001668f4	str	q0, [x8, #0x2d0]
00000000001668f8	b	__ZN5Eigen8internal47copy_using_evaluator_innervec_CompleteUnrollingINS0_31generic_dense_assignment_kernelINS0_9evaluatorINS_6MatrixIdLi12ELi12ELi1ELi12ELi12EEEEENS3_INS_14CwiseNullaryOpINS0_18scalar_constant_opIdEES5_EEEENS0_9assign_opIddEELi0EEELi92ELi144EE3runERSE_
```

### `Eigen::internal::gemm_pack_lhs<double, long, Eigen::internal::const_blas_data_mapper<double, long, 0>, 6, 2, __simd128_float64_t, 0, false, false>::operator()(double*, Eigen::internal::const_blas_data_mapper<double, long, 0> const&, long, long, long, long)`

- **符号原名**：`__ZN5Eigen8internal13gemm_pack_lhsIdlNS0_22const_blas_data_mapperIdlLi0EEELi6ELi2E19__simd128_float64_tLi0ELb0ELb0EEclEPdRKS3_llll`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：101 行

```asm
00000000001683a8	mov	x8, #-0x5555555555555556
00000000001683ac	movk	x8, #0xaaab
00000000001683b0	movk	x8, #0x2aaa, lsl #48
00000000001683b4	smulh	x8, x4, x8
00000000001683b8	add	x8, x8, x8, lsr #63
00000000001683bc	add	x8, x8, x8, lsl #1
00000000001683c0	lsl	x11, x8, #1
00000000001683c4	sub	w8, w4, w11
00000000001683c8	sxtb	w9, w8
00000000001683cc	ubfx	w9, w9, #13, #2
00000000001683d0	add	w8, w8, w9
00000000001683d4	sbfx	w8, w8, #2, #6
00000000001683d8	add	x10, x11, w8, sxtw #2
00000000001683dc	sub	x8, x4, x10
00000000001683e0	cmp	x8, #0x0
00000000001683e4	cinc	x8, x8, lt
00000000001683e8	and	x12, x8, #0xfffffffffffffffe
00000000001683ec	cmp	x11, #0x1
00000000001683f0	b.lt	0x16844c
00000000001683f4	mov	x8, #0x0
00000000001683f8	mov	x9, #0x0
00000000001683fc	add	x13, x1, #0x20
0000000000168400	cmp	x3, #0x1
0000000000168404	b.lt	0x16843c
0000000000168408	mov	x14, #0x0
000000000016840c	add	x15, x13, x9, lsl #3
0000000000168410	ldp	x16, x17, [x2]
0000000000168414	madd	x17, x17, x14, x8
0000000000168418	add	x16, x16, x17, lsl #3
000000000016841c	ldp	q0, q1, [x16]
0000000000168420	ldr	q2, [x16, #0x20]
0000000000168424	stp	q0, q1, [x15, #-0x20]
0000000000168428	str	q2, [x15], #0x30
000000000016842c	add	x9, x9, #0x6
0000000000168430	add	x14, x14, #0x1
0000000000168434	cmp	x3, x14
0000000000168438	b.ne	0x168410
000000000016843c	add	x8, x8, #0x6
0000000000168440	cmp	x8, x11
0000000000168444	b.lt	0x168400
0000000000168448	b	0x168454
000000000016844c	mov	x9, #0x0
0000000000168450	mov	x8, #0x0
0000000000168454	add	x11, x12, x10
0000000000168458	cmp	x8, x10
000000000016845c	b.ge	0x1684e4
0000000000168460	add	x12, x1, #0x10
0000000000168464	cmp	x3, #0x1
0000000000168468	b.lt	0x16849c
000000000016846c	mov	x13, #0x0
0000000000168470	add	x14, x12, x9, lsl #3
0000000000168474	ldp	x15, x16, [x2]
0000000000168478	madd	x16, x16, x13, x8
000000000016847c	add	x15, x15, x16, lsl #3
0000000000168480	ldp	q0, q1, [x15]
0000000000168484	stp	q0, q1, [x14, #-0x10]
0000000000168488	add	x9, x9, #0x4
000000000016848c	add	x13, x13, #0x1
0000000000168490	add	x14, x14, #0x20
0000000000168494	cmp	x3, x13
0000000000168498	b.ne	0x168474
000000000016849c	add	x8, x8, #0x4
00000000001684a0	cmp	x8, x10
00000000001684a4	b.lt	0x168464
00000000001684a8	b	0x1684e4
00000000001684ac	cmp	x3, #0x1
00000000001684b0	b.lt	0x1684e0
00000000001684b4	mov	x10, #0x0
00000000001684b8	add	x12, x1, x9, lsl #3
00000000001684bc	ldp	x13, x14, [x2]
00000000001684c0	madd	x14, x14, x10, x8
00000000001684c4	lsl	x14, x14, #3
00000000001684c8	ldr	q0, [x13, x14]
00000000001684cc	str	q0, [x12, x10, lsl #4]
00000000001684d0	add	x9, x9, #0x2
00000000001684d4	add	x10, x10, #0x1
00000000001684d8	cmp	x3, x10
00000000001684dc	b.ne	0x1684bc
00000000001684e0	add	x8, x8, #0x2
00000000001684e4	cmp	x8, x11
00000000001684e8	b.lt	0x1684ac
00000000001684ec	cmp	x8, x4
00000000001684f0	b.ge	0x168538
00000000001684f4	ldp	x10, x11, [x2]
00000000001684f8	add	x10, x10, x8, lsl #3
00000000001684fc	lsl	x11, x11, #3
0000000000168500	mov	x12, x10
0000000000168504	mov	x13, x3
0000000000168508	cmp	x3, #0x1
000000000016850c	b.lt	0x168528
0000000000168510	ldr	d0, [x12]
0000000000168514	str	d0, [x1, x9, lsl #3]
0000000000168518	add	x9, x9, #0x1
000000000016851c	add	x12, x12, x11
0000000000168520	subs	x13, x13, #0x1
0000000000168524	b.ne	0x168510
0000000000168528	add	x8, x8, #0x1
000000000016852c	add	x10, x10, #0x8
0000000000168530	cmp	x8, x4
0000000000168534	b.ne	0x168500
0000000000168538	ret
```

### `Eigen::internal::copy_using_evaluator_innervec_CompleteUnrolling<Eigen::internal::generic_dense_assignment_kernel<Eigen::internal::evaluator<Eigen::Matrix<double, 12, 12, 0, 12, 12>>, Eigen::internal::evaluator<Eigen::CwiseNullaryOp<Eigen::internal::scalar_constant_op<double>, Eigen::Matrix<double, 12, 12, 0, 12, 12>>>, Eigen::internal::assign_op<double, double>, 0>, 42, 144>::run(Eigen::internal::generic_dense_assignment_kernel<Eigen::internal::evaluator<Eigen::Matrix<double, 12, 12, 0, 12, 12>>, Eigen::internal::evaluator<Eigen::CwiseNullaryOp<Eigen::internal::scalar_constant_op<double>, Eigen::Matrix<double, 12, 12, 0, 12, 12>>>, Eigen::internal::assign_op<double, double>, 0>&)`

- **符号原名**：`__ZN5Eigen8internal47copy_using_evaluator_innervec_CompleteUnrollingINS0_31generic_dense_assignment_kernelINS0_9evaluatorINS_6MatrixIdLi12ELi12ELi0ELi12ELi12EEEEENS3_INS_14CwiseNullaryOpINS0_18scalar_constant_opIdEES5_EEEENS0_9assign_opIddEELi0EEELi42ELi144EE3runERSE_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：101 行

```asm
000000000016853c	ldp	x8, x9, [x0]
0000000000168540	ldr	x8, [x8]
0000000000168544	ld1r.2d	{ v0 }, [x9]
0000000000168548	str	q0, [x8, #0x150]
000000000016854c	ldp	x8, x9, [x0]
0000000000168550	ldr	x8, [x8]
0000000000168554	ld1r.2d	{ v0 }, [x9]
0000000000168558	str	q0, [x8, #0x160]
000000000016855c	ldp	x8, x9, [x0]
0000000000168560	ldr	x8, [x8]
0000000000168564	ld1r.2d	{ v0 }, [x9]
0000000000168568	str	q0, [x8, #0x170]
000000000016856c	ldp	x8, x9, [x0]
0000000000168570	ldr	x8, [x8]
0000000000168574	ld1r.2d	{ v0 }, [x9]
0000000000168578	str	q0, [x8, #0x180]
000000000016857c	ldp	x8, x9, [x0]
0000000000168580	ldr	x8, [x8]
0000000000168584	ld1r.2d	{ v0 }, [x9]
0000000000168588	str	q0, [x8, #0x190]
000000000016858c	ldp	x8, x9, [x0]
0000000000168590	ldr	x8, [x8]
0000000000168594	ld1r.2d	{ v0 }, [x9]
0000000000168598	str	q0, [x8, #0x1a0]
000000000016859c	ldp	x8, x9, [x0]
00000000001685a0	ldr	x8, [x8]
00000000001685a4	ld1r.2d	{ v0 }, [x9]
00000000001685a8	str	q0, [x8, #0x1b0]
00000000001685ac	ldp	x8, x9, [x0]
00000000001685b0	ldr	x8, [x8]
00000000001685b4	ld1r.2d	{ v0 }, [x9]
00000000001685b8	str	q0, [x8, #0x1c0]
00000000001685bc	ldp	x8, x9, [x0]
00000000001685c0	ldr	x8, [x8]
00000000001685c4	ld1r.2d	{ v0 }, [x9]
00000000001685c8	str	q0, [x8, #0x1d0]
00000000001685cc	ldp	x8, x9, [x0]
00000000001685d0	ldr	x8, [x8]
00000000001685d4	ld1r.2d	{ v0 }, [x9]
00000000001685d8	str	q0, [x8, #0x1e0]
00000000001685dc	ldp	x8, x9, [x0]
00000000001685e0	ldr	x8, [x8]
00000000001685e4	ld1r.2d	{ v0 }, [x9]
00000000001685e8	str	q0, [x8, #0x1f0]
00000000001685ec	ldp	x8, x9, [x0]
00000000001685f0	ldr	x8, [x8]
00000000001685f4	ld1r.2d	{ v0 }, [x9]
00000000001685f8	str	q0, [x8, #0x200]
00000000001685fc	ldp	x8, x9, [x0]
0000000000168600	ldr	x8, [x8]
0000000000168604	ld1r.2d	{ v0 }, [x9]
0000000000168608	str	q0, [x8, #0x210]
000000000016860c	ldp	x8, x9, [x0]
0000000000168610	ldr	x8, [x8]
0000000000168614	ld1r.2d	{ v0 }, [x9]
0000000000168618	str	q0, [x8, #0x220]
000000000016861c	ldp	x8, x9, [x0]
0000000000168620	ldr	x8, [x8]
0000000000168624	ld1r.2d	{ v0 }, [x9]
0000000000168628	str	q0, [x8, #0x230]
000000000016862c	ldp	x8, x9, [x0]
0000000000168630	ldr	x8, [x8]
0000000000168634	ld1r.2d	{ v0 }, [x9]
0000000000168638	str	q0, [x8, #0x240]
000000000016863c	ldp	x8, x9, [x0]
0000000000168640	ldr	x8, [x8]
0000000000168644	ld1r.2d	{ v0 }, [x9]
0000000000168648	str	q0, [x8, #0x250]
000000000016864c	ldp	x8, x9, [x0]
0000000000168650	ldr	x8, [x8]
0000000000168654	ld1r.2d	{ v0 }, [x9]
0000000000168658	str	q0, [x8, #0x260]
000000000016865c	ldp	x8, x9, [x0]
0000000000168660	ldr	x8, [x8]
0000000000168664	ld1r.2d	{ v0 }, [x9]
0000000000168668	str	q0, [x8, #0x270]
000000000016866c	ldp	x8, x9, [x0]
0000000000168670	ldr	x8, [x8]
0000000000168674	ld1r.2d	{ v0 }, [x9]
0000000000168678	str	q0, [x8, #0x280]
000000000016867c	ldp	x8, x9, [x0]
0000000000168680	ldr	x8, [x8]
0000000000168684	ld1r.2d	{ v0 }, [x9]
0000000000168688	str	q0, [x8, #0x290]
000000000016868c	ldp	x8, x9, [x0]
0000000000168690	ldr	x8, [x8]
0000000000168694	ld1r.2d	{ v0 }, [x9]
0000000000168698	str	q0, [x8, #0x2a0]
000000000016869c	ldp	x8, x9, [x0]
00000000001686a0	ldr	x8, [x8]
00000000001686a4	ld1r.2d	{ v0 }, [x9]
00000000001686a8	str	q0, [x8, #0x2b0]
00000000001686ac	ldp	x8, x9, [x0]
00000000001686b0	ldr	x8, [x8]
00000000001686b4	ld1r.2d	{ v0 }, [x9]
00000000001686b8	str	q0, [x8, #0x2c0]
00000000001686bc	ldp	x8, x9, [x0]
00000000001686c0	ldr	x8, [x8]
00000000001686c4	ld1r.2d	{ v0 }, [x9]
00000000001686c8	str	q0, [x8, #0x2d0]
00000000001686cc	b	__ZN5Eigen8internal47copy_using_evaluator_innervec_CompleteUnrollingINS0_31generic_dense_assignment_kernelINS0_9evaluatorINS_6MatrixIdLi12ELi12ELi0ELi12ELi12EEEEENS3_INS_14CwiseNullaryOpINS0_18scalar_constant_opIdEES5_EEEENS0_9assign_opIddEELi0EEELi92ELi144EE3runERSE_
```

### `Eigen::ColPivHouseholderQR<Eigen::Matrix<double, -1, -1, 0, -1, -1>>::ColPivHouseholderQR(long, long)`

- **符号原名**：`__ZN5Eigen19ColPivHouseholderQRINS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEEEC2Ell`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：99 行

```asm
000000000015f6b8	stp	x26, x25, [sp, #-0x50]!
000000000015f6bc	stp	x24, x23, [sp, #0x10]
000000000015f6c0	stp	x22, x21, [sp, #0x20]
000000000015f6c4	stp	x20, x19, [sp, #0x30]
000000000015f6c8	stp	x29, x30, [sp, #0x40]
000000000015f6cc	add	x29, sp, #0x40
000000000015f6d0	mov	x22, x2
000000000015f6d4	mov	x21, x1
000000000015f6d8	mov	x19, x0
000000000015f6dc	stp	xzr, xzr, [x0]
000000000015f6e0	str	xzr, [x0, #0x10]
000000000015f6e4	cbz	x1, 0x15f6fc
000000000015f6e8	cbz	x22, 0x15f6fc
000000000015f6ec	mov	x8, #0x7fffffffffffffff
000000000015f6f0	sdiv	x8, x8, x22
000000000015f6f4	cmp	x8, x21
000000000015f6f8	b.lt	0x15f7ac
000000000015f6fc	mul	x1, x22, x21
000000000015f700	mov	x0, x19
000000000015f704	mov	x2, x21
000000000015f708	mov	x3, x22
000000000015f70c	bl	__ZN5Eigen12DenseStorageIdLin1ELin1ELin1ELi0EE6resizeElll
000000000015f710	mov	x20, x19
000000000015f714	stp	xzr, xzr, [x20, #0x18]!
000000000015f718	cmp	x22, x21
000000000015f71c	csel	x1, x22, x21, lt
000000000015f720	mov	x0, x20
000000000015f724	bl	__ZN5Eigen15PlainObjectBaseINS_6MatrixIdLin1ELi1ELi0ELin1ELi1EEEE6resizeEl
000000000015f728	mov	x21, x19
000000000015f72c	stp	xzr, xzr, [x21, #0x28]!
000000000015f730	sxtw	x1, w22
000000000015f734	mov	x0, x21
000000000015f738	bl	__ZN5Eigen15PlainObjectBaseINS_6MatrixIiLin1ELi1ELi0ELin1ELi1EEEE6resizeEl
000000000015f73c	mov	x23, x19
000000000015f740	stp	xzr, xzr, [x23, #0x38]!
000000000015f744	mov	x0, x23
000000000015f748	mov	x1, x22
000000000015f74c	bl	__ZN5Eigen15PlainObjectBaseINS_6MatrixIlLi1ELin1ELi1ELi1ELin1EEEE6resizeEl
000000000015f750	mov	x24, x19
000000000015f754	stp	xzr, xzr, [x24, #0x48]!
000000000015f758	mov	x0, x24
000000000015f75c	mov	x1, x22
000000000015f760	bl	__ZN5Eigen15PlainObjectBaseINS_6MatrixIdLi1ELin1ELi1ELi1ELin1EEEE6resizeEl
000000000015f764	mov	x25, x19
000000000015f768	stp	xzr, xzr, [x25, #0x58]!
000000000015f76c	mov	x0, x25
000000000015f770	mov	x1, x22
000000000015f774	bl	__ZN5Eigen15PlainObjectBaseINS_6MatrixIdLi1ELin1ELi1ELi1ELin1EEEE6resizeEl
000000000015f778	mov	x26, x19
000000000015f77c	stp	xzr, xzr, [x26, #0x68]!
000000000015f780	mov	x0, x26
000000000015f784	mov	x1, x22
000000000015f788	bl	__ZN5Eigen15PlainObjectBaseINS_6MatrixIdLi1ELin1ELi1ELi1ELin1EEEE6resizeEl
000000000015f78c	strh	wzr, [x19, #0x78]
000000000015f790	mov	x0, x19
000000000015f794	ldp	x29, x30, [sp, #0x40]
000000000015f798	ldp	x20, x19, [sp, #0x30]
000000000015f79c	ldp	x22, x21, [sp, #0x20]
000000000015f7a0	ldp	x24, x23, [sp, #0x10]
000000000015f7a4	ldp	x26, x25, [sp], #0x50
000000000015f7a8	ret
000000000015f7ac	mov	w0, #0x8
000000000015f7b0	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000015f7b4	bl	0x889208 ; symbol stub for: __ZNSt9bad_allocC1Ev
000000000015f7b8	adrp	x1, 2117 ; 0x9a4000
000000000015f7bc	ldr	x1, [x1, #0x9e0] ; literal pool symbol address: __ZTISt9bad_alloc
000000000015f7c0	adrp	x2, 2117 ; 0x9a4000
000000000015f7c4	ldr	x2, [x2, #0x888] ; literal pool symbol address: __ZNSt9bad_allocD1Ev
000000000015f7c8	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000015f7cc	brk	#0x1
000000000015f7d0	mov	x22, x0
000000000015f7d4	ldr	x0, [x26]
000000000015f7d8	bl	0x889574 ; symbol stub for: _free
000000000015f7dc	b	0x15f7e4
000000000015f7e0	mov	x22, x0
000000000015f7e4	ldr	x0, [x25]
000000000015f7e8	bl	0x889574 ; symbol stub for: _free
000000000015f7ec	b	0x15f7f4
000000000015f7f0	mov	x22, x0
000000000015f7f4	ldr	x0, [x24]
000000000015f7f8	bl	0x889574 ; symbol stub for: _free
000000000015f7fc	b	0x15f804
000000000015f800	mov	x22, x0
000000000015f804	ldr	x0, [x23]
000000000015f808	bl	0x889574 ; symbol stub for: _free
000000000015f80c	b	0x15f814
000000000015f810	mov	x22, x0
000000000015f814	ldr	x0, [x21]
000000000015f818	bl	0x889574 ; symbol stub for: _free
000000000015f81c	ldr	x0, [x20]
000000000015f820	bl	0x889574 ; symbol stub for: _free
000000000015f824	b	0x15f834
000000000015f828	mov	x22, x0
000000000015f82c	b	0x15f81c
000000000015f830	mov	x22, x0
000000000015f834	ldr	x0, [x19]
000000000015f838	bl	0x889574 ; symbol stub for: _free
000000000015f83c	mov	x0, x22
000000000015f840	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Eigen::internal::selfadjoint_rank2_update_selector<double, long, Eigen::Block<Eigen::Block<Eigen::Matrix<double, -1, -1, 0, -1, -1>, -1, 1, true>, -1, 1, false>, Eigen::Block<Eigen::Matrix<double, -1, 1, 0, -1, 1>, -1, 1, false>, 1>::run(double*, long, Eigen::Block<Eigen::Block<Eigen::Matrix<double, -1, -1, 0, -1, -1>, -1, 1, true>, -1, 1, false> const&, Eigen::Block<Eigen::Matrix<double, -1, 1, 0, -1, 1>, -1, 1, false> const&, double const&)`

- **符号原名**：`__ZN5Eigen8internal33selfadjoint_rank2_update_selectorIdlNS_5BlockINS2_INS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEELin1ELi1ELb1EEELin1ELi1ELb0EEENS2_INS3_IdLin1ELi1ELi0ELin1ELi1EEELin1ELi1ELb0EEELi1EE3runEPdlRKS6_RKS8_RKd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：93 行

```asm
0000000000560684	stp	x22, x21, [sp, #-0x20]!
0000000000560688	stp	x20, x19, [sp, #0x10]
000000000056068c	ldr	x8, [x2, #0x8]
0000000000560690	cmp	x8, #0x1
0000000000560694	b.lt	0x5607ec
0000000000560698	mov	x9, #0x0
000000000056069c	neg	x10, x8
00000000005606a0	lsl	x11, x1, #3
00000000005606a4	add	x11, x11, #0x8
00000000005606a8	mov	x12, x0
00000000005606ac	ldr	d1, [x4]
00000000005606b0	ldp	x13, x16, [x2]
00000000005606b4	ldr	d0, [x13, x9, lsl #3]
00000000005606b8	fmul	d0, d1, d0
00000000005606bc	ldp	x14, x15, [x3]
00000000005606c0	ldr	d2, [x14, x9, lsl #3]
00000000005606c4	fmul	d1, d1, d2
00000000005606c8	mul	x17, x9, x1
00000000005606cc	add	x17, x0, x17, lsl #3
00000000005606d0	add	x5, x17, x9, lsl #3
00000000005606d4	ubfx	x6, x5, #3, #1
00000000005606d8	sub	x17, x8, x9
00000000005606dc	cmp	x6, x17
00000000005606e0	csel	x6, x6, x17, lt
00000000005606e4	tst	x5, #0x7
00000000005606e8	csel	x5, x6, x17, eq
00000000005606ec	sub	x7, x17, x5
00000000005606f0	cmp	x7, #0x0
00000000005606f4	cinc	x6, x7, lt
00000000005606f8	cmp	x5, #0x1
00000000005606fc	b.lt	0x560740
0000000000560700	add	x19, x16, x10
0000000000560704	add	x19, x13, x19, lsl #3
0000000000560708	add	x20, x15, x10
000000000056070c	add	x20, x14, x20, lsl #3
0000000000560710	mov	x21, x12
0000000000560714	mov	x22, x5
0000000000560718	ldr	d2, [x20], #0x8
000000000056071c	fmul	d2, d0, d2
0000000000560720	ldr	d3, [x19], #0x8
0000000000560724	fmul	d3, d1, d3
0000000000560728	fadd	d2, d2, d3
000000000056072c	ldr	d3, [x21]
0000000000560730	fadd	d2, d3, d2
0000000000560734	str	d2, [x21], #0x8
0000000000560738	subs	x22, x22, #0x1
000000000056073c	b.ne	0x560718
0000000000560740	and	x6, x6, #0xfffffffffffffffe
0000000000560744	add	x6, x6, x5
0000000000560748	cmp	x7, #0x1
000000000056074c	b.le	0x560794
0000000000560750	add	x7, x16, x10
0000000000560754	add	x7, x13, x7, lsl #3
0000000000560758	lsl	x19, x5, #3
000000000056075c	add	x20, x15, x10
0000000000560760	add	x20, x14, x20, lsl #3
0000000000560764	ldr	q2, [x20, x19]
0000000000560768	fmul.2d	v2, v2, v0[0]
000000000056076c	ldr	q3, [x7, x19]
0000000000560770	fmul.2d	v3, v3, v1[0]
0000000000560774	fadd.2d	v2, v2, v3
0000000000560778	ldr	q3, [x12, x19]
000000000056077c	fadd.2d	v2, v3, v2
0000000000560780	str	q2, [x12, x19]
0000000000560784	add	x5, x5, #0x2
0000000000560788	add	x19, x19, #0x10
000000000056078c	cmp	x5, x6
0000000000560790	b.lt	0x560764
0000000000560794	cmp	x6, x17
0000000000560798	b.ge	0x5607d8
000000000056079c	add	x16, x16, x10
00000000005607a0	add	x13, x13, x16, lsl #3
00000000005607a4	add	x15, x15, x10
00000000005607a8	add	x14, x14, x15, lsl #3
00000000005607ac	ldr	d2, [x14, x6, lsl #3]
00000000005607b0	fmul	d2, d0, d2
00000000005607b4	ldr	d3, [x13, x6, lsl #3]
00000000005607b8	fmul	d3, d1, d3
00000000005607bc	ldr	d4, [x12, x6, lsl #3]
00000000005607c0	fadd	d2, d2, d3
00000000005607c4	fadd	d2, d4, d2
00000000005607c8	str	d2, [x12, x6, lsl #3]
00000000005607cc	add	x6, x6, #0x1
00000000005607d0	cmn	x10, x6
00000000005607d4	b.ne	0x5607ac
00000000005607d8	add	x9, x9, #0x1
00000000005607dc	add	x10, x10, #0x1
00000000005607e0	add	x12, x12, x11
00000000005607e4	cmp	x9, x8
00000000005607e8	b.ne	0x5606ac
00000000005607ec	ldp	x20, x19, [sp, #0x10]
00000000005607f0	ldp	x22, x21, [sp], #0x20
00000000005607f4	ret
```

### `Eigen::internal::dense_assignment_loop<Eigen::internal::generic_dense_assignment_kernel<Eigen::internal::evaluator<Eigen::Block<Eigen::Matrix<double, -1, -1, 0, -1, -1>, -1, -1, false>>, Eigen::internal::evaluator<Eigen::CwiseNullaryOp<Eigen::internal::scalar_constant_op<double>, Eigen::Matrix<double, -1, -1, 0, -1, -1>>>, Eigen::internal::mul_assign_op<double, double>, 0>, 4, 0>::run(Eigen::internal::generic_dense_assignment_kernel<Eigen::internal::evaluator<Eigen::Block<Eigen::Matrix<double, -1, -1, 0, -1, -1>, -1, -1, false>>, Eigen::internal::evaluator<Eigen::CwiseNullaryOp<Eigen::internal::scalar_constant_op<double>, Eigen::Matrix<double, -1, -1, 0, -1, -1>>>, Eigen::internal::mul_assign_op<double, double>, 0>&)`

- **符号原名**：`__ZN5Eigen8internal21dense_assignment_loopINS0_31generic_dense_assignment_kernelINS0_9evaluatorINS_5BlockINS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEELin1ELin1ELb0EEEEENS3_INS_14CwiseNullaryOpINS0_18scalar_constant_opIdEES6_EEEENS0_13mul_assign_opIddEELi0EEELi4ELi0EE3runERSG_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：91 行

```asm
0000000000161210	ldr	x12, [x0, #0x18]
0000000000161214	ldr	x13, [x12]
0000000000161218	tst	x13, #0x7
000000000016121c	b.eq	0x161280
0000000000161220	ldr	x8, [x12, #0x10]
0000000000161224	cmp	x8, #0x1
0000000000161228	b.lt	0x161378
000000000016122c	mov	x9, #0x0
0000000000161230	mov	x10, #0x0
0000000000161234	ldr	x11, [x12, #0x8]
0000000000161238	ldp	x12, x13, [x0]
000000000016123c	cmp	x11, #0x1
0000000000161240	b.lt	0x16126c
0000000000161244	ldr	x14, [x12]
0000000000161248	ldr	x15, [x12, #0x10]
000000000016124c	madd	x14, x15, x9, x14
0000000000161250	mov	x15, x11
0000000000161254	ldr	d0, [x13]
0000000000161258	ldr	d1, [x14]
000000000016125c	fmul	d0, d0, d1
0000000000161260	str	d0, [x14], #0x8
0000000000161264	subs	x15, x15, #0x1
0000000000161268	b.ne	0x161254
000000000016126c	add	x10, x10, #0x1
0000000000161270	add	x9, x9, #0x8
0000000000161274	cmp	x10, x8
0000000000161278	b.ne	0x16123c
000000000016127c	b	0x161378
0000000000161280	ldr	x8, [x12, #0x10]
0000000000161284	cmp	x8, #0x1
0000000000161288	b.lt	0x161378
000000000016128c	mov	x9, #0x0
0000000000161290	mov	x10, #0x0
0000000000161294	ldr	x11, [x12, #0x8]
0000000000161298	ldr	x12, [x12, #0x30]
000000000016129c	and	x12, x12, #0x1
00000000001612a0	ubfx	x13, x13, #3, #1
00000000001612a4	cmp	x13, x11
00000000001612a8	csel	x13, x13, x11, lt
00000000001612ac	sub	x14, x11, x13
00000000001612b0	cmp	x13, #0x1
00000000001612b4	b.lt	0x1612d8
00000000001612b8	ldp	x15, x16, [x0]
00000000001612bc	ldr	x17, [x15]
00000000001612c0	ldr	x15, [x15, #0x10]
00000000001612c4	mul	x15, x15, x10
00000000001612c8	ldr	d0, [x16]
00000000001612cc	ldr	d1, [x17, x15, lsl #3]
00000000001612d0	fmul	d0, d0, d1
00000000001612d4	str	d0, [x17, x15, lsl #3]
00000000001612d8	and	x16, x14, #0xfffffffffffffffe
00000000001612dc	add	x14, x16, x13
00000000001612e0	mov	x15, x13
00000000001612e4	cmp	x16, #0x1
00000000001612e8	b.lt	0x16131c
00000000001612ec	ldp	x16, x17, [x0]
00000000001612f0	ldr	x1, [x16]
00000000001612f4	ldr	x16, [x16, #0x10]
00000000001612f8	madd	x16, x10, x16, x15
00000000001612fc	lsl	x16, x16, #3
0000000000161300	ldr	q0, [x1, x16]
0000000000161304	ldr	d1, [x17]
0000000000161308	fmul.2d	v0, v0, v1[0]
000000000016130c	str	q0, [x1, x16]
0000000000161310	add	x15, x15, #0x2
0000000000161314	cmp	x15, x14
0000000000161318	b.lt	0x1612ec
000000000016131c	cmp	x14, x11
0000000000161320	b.ge	0x161350
0000000000161324	ldp	x16, x15, [x0]
0000000000161328	ldr	x17, [x16]
000000000016132c	ldr	x16, [x16, #0x10]
0000000000161330	madd	x16, x16, x9, x17
0000000000161334	ldr	d0, [x16, x14, lsl #3]
0000000000161338	ldr	d1, [x15]
000000000016133c	fmul	d0, d1, d0
0000000000161340	str	d0, [x16, x14, lsl #3]
0000000000161344	add	x14, x14, #0x1
0000000000161348	cmp	x14, x11
000000000016134c	b.lt	0x161334
0000000000161350	add	x13, x13, x12
0000000000161354	and	x14, x13, #0x1
0000000000161358	cmp	x13, #0x0
000000000016135c	cneg	x13, x14, lt
0000000000161360	cmp	x11, x13
0000000000161364	csel	x13, x11, x13, lt
0000000000161368	add	x10, x10, #0x1
000000000016136c	add	x9, x9, #0x8
0000000000161370	cmp	x10, x8
0000000000161374	b.ne	0x1612ac
0000000000161378	ret
```

### `Eigen::internal::Assignment<Eigen::Matrix<double, -1, -1, 0, -1, -1>, Eigen::Product<Eigen::TriangularView<Eigen::Matrix<double, -1, -1, 1, -1, -1>, 2u>, Eigen::Matrix<double, -1, -1, 0, -1, -1>, 0>, Eigen::internal::assign_op<double, double>, Eigen::internal::Dense2Dense, void>::run(Eigen::Matrix<double, -1, -1, 0, -1, -1>&, Eigen::Product<Eigen::TriangularView<Eigen::Matrix<double, -1, -1, 1, -1, -1>, 2u>, Eigen::Matrix<double, -1, -1, 0, -1, -1>, 0> const&, Eigen::internal::assign_op<double, double> const&)`

- **符号原名**：`__ZN5Eigen8internal10AssignmentINS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEENS_7ProductINS_14TriangularViewINS2_IdLin1ELin1ELi1ELin1ELin1EEELj2EEES3_Li0EEENS0_9assign_opIddEENS0_11Dense2DenseEvE3runERS3_RKS8_RKSA_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：73 行

```asm
0000000000166fe8	sub	sp, sp, #0x60
0000000000166fec	stp	x26, x25, [sp, #0x10]
0000000000166ff0	stp	x24, x23, [sp, #0x20]
0000000000166ff4	stp	x22, x21, [sp, #0x30]
0000000000166ff8	stp	x20, x19, [sp, #0x40]
0000000000166ffc	stp	x29, x30, [sp, #0x50]
0000000000167000	add	x29, sp, #0x50
0000000000167004	mov	x20, x1
0000000000167008	mov	x19, x0
000000000016700c	ldp	x8, x21, [x1]
0000000000167010	ldr	x2, [x8, #0x8]
0000000000167014	ldr	x3, [x21, #0x10]
0000000000167018	ldp	x8, x9, [x0, #0x8]
000000000016701c	cmp	x8, x2
0000000000167020	ccmp	x9, x3, #0x0, eq
0000000000167024	b.eq	0x167058
0000000000167028	cmp	x2, #0x0
000000000016702c	ccmp	x3, #0x0, #0x4, ne
0000000000167030	b.eq	0x167044
0000000000167034	mov	x8, #0x7fffffffffffffff
0000000000167038	sdiv	x8, x8, x3
000000000016703c	cmp	x8, x2
0000000000167040	b.lt	0x1670ec
0000000000167044	mul	x1, x3, x2
0000000000167048	mov	x0, x19
000000000016704c	bl	__ZN5Eigen12DenseStorageIdLin1ELin1ELin1ELi0EE6resizeElll
0000000000167050	ldr	x21, [x20, #0x8]
0000000000167054	ldp	x2, x3, [x19, #0x8]
0000000000167058	ldr	x22, [x19]
000000000016705c	mul	x23, x3, x2
0000000000167060	cmp	x23, #0x0
0000000000167064	cinc	x24, x23, lt
0000000000167068	and	x25, x24, #0xfffffffffffffffe
000000000016706c	cmp	x23, #0x2
0000000000167070	b.lt	0x167098
0000000000167074	mov	w8, #0x2
0000000000167078	cmp	x25, #0x2
000000000016707c	csel	x8, x25, x8, gt
0000000000167080	lsl	x8, x8, #3
0000000000167084	sub	x8, x8, #0x8
0000000000167088	and	x8, x8, #0xfffffffffffffff0
000000000016708c	add	x1, x8, #0x10
0000000000167090	mov	x0, x22
0000000000167094	bl	0x889454 ; symbol stub for: _bzero
0000000000167098	cmp	x25, x23
000000000016709c	b.ge	0x1670b4
00000000001670a0	asr	x8, x24, #1
00000000001670a4	add	x0, x22, x8, lsl #4
00000000001670a8	lsl	x9, x23, #3
00000000001670ac	sub	x1, x9, x8, lsl #4
00000000001670b0	bl	0x889454 ; symbol stub for: _bzero
00000000001670b4	mov	x8, #0x3ff0000000000000
00000000001670b8	str	x8, [sp, #0x8]
00000000001670bc	ldr	x1, [x20]
00000000001670c0	add	x3, sp, #0x8
00000000001670c4	mov	x0, x19
00000000001670c8	mov	x2, x21
00000000001670cc	bl	__ZN5Eigen8internal23triangular_product_implILi2ELb1ENS_6MatrixIdLin1ELin1ELi1ELin1ELin1EEELb0ENS2_IdLin1ELin1ELi0ELin1ELin1EEELb0EE3runIS4_EEvRT_RKS3_RKS4_RKNS7_6ScalarE
00000000001670d0	ldp	x29, x30, [sp, #0x50]
00000000001670d4	ldp	x20, x19, [sp, #0x40]
00000000001670d8	ldp	x22, x21, [sp, #0x30]
00000000001670dc	ldp	x24, x23, [sp, #0x20]
00000000001670e0	ldp	x26, x25, [sp, #0x10]
00000000001670e4	add	sp, sp, #0x60
00000000001670e8	ret
00000000001670ec	mov	w0, #0x8
00000000001670f0	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000001670f4	bl	0x889208 ; symbol stub for: __ZNSt9bad_allocC1Ev
00000000001670f8	adrp	x1, 2109 ; 0x9a4000
00000000001670fc	ldr	x1, [x1, #0x9e0] ; literal pool symbol address: __ZTISt9bad_alloc
0000000000167100	adrp	x2, 2109 ; 0x9a4000
0000000000167104	ldr	x2, [x2, #0x888] ; literal pool symbol address: __ZNSt9bad_allocD1Ev
0000000000167108	bl	0x889334 ; symbol stub for: ___cxa_throw
```

### `Eigen::internal::Assignment<Eigen::Matrix<double, -1, -1, 0, -1, -1>, Eigen::Product<Eigen::TriangularView<Eigen::Transpose<Eigen::Matrix<double, -1, -1, 1, -1, -1> const> const, 1u>, Eigen::Matrix<double, -1, -1, 0, -1, -1>, 0>, Eigen::internal::assign_op<double, double>, Eigen::internal::Dense2Dense, void>::run(Eigen::Matrix<double, -1, -1, 0, -1, -1>&, Eigen::Product<Eigen::TriangularView<Eigen::Transpose<Eigen::Matrix<double, -1, -1, 1, -1, -1> const> const, 1u>, Eigen::Matrix<double, -1, -1, 0, -1, -1>, 0> const&, Eigen::internal::assign_op<double, double> const&)`

- **符号原名**：`__ZN5Eigen8internal10AssignmentINS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEENS_7ProductINS_14TriangularViewIKNS_9TransposeIKNS2_IdLin1ELin1ELi1ELin1ELin1EEEEELj1EEES3_Li0EEENS0_9assign_opIddEENS0_11Dense2DenseEvE3runERS3_RKSC_RKSE_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：73 行

```asm
0000000000167a40	sub	sp, sp, #0x60
0000000000167a44	stp	x26, x25, [sp, #0x10]
0000000000167a48	stp	x24, x23, [sp, #0x20]
0000000000167a4c	stp	x22, x21, [sp, #0x30]
0000000000167a50	stp	x20, x19, [sp, #0x40]
0000000000167a54	stp	x29, x30, [sp, #0x50]
0000000000167a58	add	x29, sp, #0x50
0000000000167a5c	mov	x19, x1
0000000000167a60	mov	x20, x0
0000000000167a64	ldp	x8, x21, [x1]
0000000000167a68	ldr	x2, [x8, #0x10]
0000000000167a6c	ldr	x3, [x21, #0x10]
0000000000167a70	ldp	x8, x9, [x0, #0x8]
0000000000167a74	cmp	x8, x2
0000000000167a78	ccmp	x9, x3, #0x0, eq
0000000000167a7c	b.eq	0x167ab0
0000000000167a80	cmp	x2, #0x0
0000000000167a84	ccmp	x3, #0x0, #0x4, ne
0000000000167a88	b.eq	0x167a9c
0000000000167a8c	mov	x8, #0x7fffffffffffffff
0000000000167a90	sdiv	x8, x8, x3
0000000000167a94	cmp	x8, x2
0000000000167a98	b.lt	0x167b44
0000000000167a9c	mul	x1, x3, x2
0000000000167aa0	mov	x0, x20
0000000000167aa4	bl	__ZN5Eigen12DenseStorageIdLin1ELin1ELin1ELi0EE6resizeElll
0000000000167aa8	ldr	x21, [x19, #0x8]
0000000000167aac	ldp	x2, x3, [x20, #0x8]
0000000000167ab0	ldr	x22, [x20]
0000000000167ab4	mul	x23, x3, x2
0000000000167ab8	cmp	x23, #0x0
0000000000167abc	cinc	x24, x23, lt
0000000000167ac0	and	x25, x24, #0xfffffffffffffffe
0000000000167ac4	cmp	x23, #0x2
0000000000167ac8	b.lt	0x167af0
0000000000167acc	mov	w8, #0x2
0000000000167ad0	cmp	x25, #0x2
0000000000167ad4	csel	x8, x25, x8, gt
0000000000167ad8	lsl	x8, x8, #3
0000000000167adc	sub	x8, x8, #0x8
0000000000167ae0	and	x8, x8, #0xfffffffffffffff0
0000000000167ae4	add	x1, x8, #0x10
0000000000167ae8	mov	x0, x22
0000000000167aec	bl	0x889454 ; symbol stub for: _bzero
0000000000167af0	cmp	x25, x23
0000000000167af4	b.ge	0x167b0c
0000000000167af8	asr	x8, x24, #1
0000000000167afc	add	x0, x22, x8, lsl #4
0000000000167b00	lsl	x9, x23, #3
0000000000167b04	sub	x1, x9, x8, lsl #4
0000000000167b08	bl	0x889454 ; symbol stub for: _bzero
0000000000167b0c	mov	x8, #0x3ff0000000000000
0000000000167b10	str	x8, [sp, #0x8]
0000000000167b14	add	x3, sp, #0x8
0000000000167b18	mov	x0, x20
0000000000167b1c	mov	x1, x19
0000000000167b20	mov	x2, x21
0000000000167b24	bl	__ZN5Eigen8internal23triangular_product_implILi1ELb1EKNS_9TransposeIKNS_6MatrixIdLin1ELin1ELi1ELin1ELin1EEEEELb0ENS3_IdLin1ELin1ELi0ELin1ELin1EEELb0EE3runIS8_EEvRT_RS7_RKS8_RKNSB_6ScalarE
0000000000167b28	ldp	x29, x30, [sp, #0x50]
0000000000167b2c	ldp	x20, x19, [sp, #0x40]
0000000000167b30	ldp	x22, x21, [sp, #0x30]
0000000000167b34	ldp	x24, x23, [sp, #0x20]
0000000000167b38	ldp	x26, x25, [sp, #0x10]
0000000000167b3c	add	sp, sp, #0x60
0000000000167b40	ret
0000000000167b44	mov	w0, #0x8
0000000000167b48	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000167b4c	bl	0x889208 ; symbol stub for: __ZNSt9bad_allocC1Ev
0000000000167b50	adrp	x1, 2109 ; 0x9a4000
0000000000167b54	ldr	x1, [x1, #0x9e0] ; literal pool symbol address: __ZTISt9bad_alloc
0000000000167b58	adrp	x2, 2109 ; 0x9a4000
0000000000167b5c	ldr	x2, [x2, #0x888] ; literal pool symbol address: __ZNSt9bad_allocD1Ev
0000000000167b60	bl	0x889334 ; symbol stub for: ___cxa_throw
```

### `Eigen::internal::Assignment<Eigen::Matrix<double, -1, -1, 0, -1, -1>, Eigen::Product<Eigen::TriangularView<Eigen::Transpose<Eigen::Block<Eigen::Matrix<double, -1, -1, 0, -1, -1>, -1, -1, false> const> const, 6u>, Eigen::Block<Eigen::Matrix<double, -1, -1, 0, -1, -1>, -1, -1, false>, 0>, Eigen::internal::assign_op<double, double>, Eigen::internal::Dense2Dense, void>::run(Eigen::Matrix<double, -1, -1, 0, -1, -1>&, Eigen::Product<Eigen::TriangularView<Eigen::Transpose<Eigen::Block<Eigen::Matrix<double, -1, -1, 0, -1, -1>, -1, -1, false> const> const, 6u>, Eigen::Block<Eigen::Matrix<double, -1, -1, 0, -1, -1>, -1, -1, false>, 0> const&, Eigen::internal::assign_op<double, double> const&)`

- **符号原名**：`__ZN5Eigen8internal10AssignmentINS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEENS_7ProductINS_14TriangularViewIKNS_9TransposeIKNS_5BlockIS3_Lin1ELin1ELb0EEEEELj6EEES8_Li0EEENS0_9assign_opIddEENS0_11Dense2DenseEvE3runERS3_RKSD_RKSF_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：69 行

```asm
0000000000164a18	sub	sp, sp, #0x50
0000000000164a1c	stp	x24, x23, [sp, #0x10]
0000000000164a20	stp	x22, x21, [sp, #0x20]
0000000000164a24	stp	x20, x19, [sp, #0x30]
0000000000164a28	stp	x29, x30, [sp, #0x40]
0000000000164a2c	add	x29, sp, #0x40
0000000000164a30	mov	x19, x1
0000000000164a34	mov	x20, x0
0000000000164a38	ldr	x2, [x1, #0x10]
0000000000164a3c	ldr	x3, [x1, #0x48]
0000000000164a40	ldp	x8, x9, [x0, #0x8]
0000000000164a44	cmp	x8, x2
0000000000164a48	ccmp	x9, x3, #0x0, eq
0000000000164a4c	b.eq	0x164a7c
0000000000164a50	cmp	x2, #0x0
0000000000164a54	ccmp	x3, #0x0, #0x4, ne
0000000000164a58	b.eq	0x164a6c
0000000000164a5c	mov	x8, #0x7fffffffffffffff
0000000000164a60	sdiv	x8, x8, x3
0000000000164a64	cmp	x8, x2
0000000000164a68	b.lt	0x164b0c
0000000000164a6c	mul	x1, x3, x2
0000000000164a70	mov	x0, x20
0000000000164a74	bl	__ZN5Eigen12DenseStorageIdLin1ELin1ELin1ELi0EE6resizeElll
0000000000164a78	ldp	x2, x3, [x20, #0x8]
0000000000164a7c	ldr	x21, [x20]
0000000000164a80	mul	x22, x3, x2
0000000000164a84	cmp	x22, #0x0
0000000000164a88	cinc	x23, x22, lt
0000000000164a8c	and	x24, x23, #0xfffffffffffffffe
0000000000164a90	cmp	x22, #0x2
0000000000164a94	b.lt	0x164abc
0000000000164a98	mov	w8, #0x2
0000000000164a9c	cmp	x24, #0x2
0000000000164aa0	csel	x8, x24, x8, gt
0000000000164aa4	lsl	x8, x8, #3
0000000000164aa8	sub	x8, x8, #0x8
0000000000164aac	and	x8, x8, #0xfffffffffffffff0
0000000000164ab0	add	x1, x8, #0x10
0000000000164ab4	mov	x0, x21
0000000000164ab8	bl	0x889454 ; symbol stub for: _bzero
0000000000164abc	cmp	x24, x22
0000000000164ac0	b.ge	0x164ad8
0000000000164ac4	asr	x8, x23, #1
0000000000164ac8	add	x0, x21, x8, lsl #4
0000000000164acc	lsl	x9, x22, #3
0000000000164ad0	sub	x1, x9, x8, lsl #4
0000000000164ad4	bl	0x889454 ; symbol stub for: _bzero
0000000000164ad8	add	x2, x19, #0x38
0000000000164adc	mov	x8, #0x3ff0000000000000
0000000000164ae0	str	x8, [sp, #0x8]
0000000000164ae4	add	x3, sp, #0x8
0000000000164ae8	mov	x0, x20
0000000000164aec	mov	x1, x19
0000000000164af0	bl	__ZN5Eigen8internal23triangular_product_implILi6ELb1EKNS_9TransposeIKNS_5BlockINS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEELin1ELin1ELb0EEEEELb0ES6_Lb0EE3runIS5_EEvRT_RS9_RS7_RKNSC_6ScalarE
0000000000164af4	ldp	x29, x30, [sp, #0x40]
0000000000164af8	ldp	x20, x19, [sp, #0x30]
0000000000164afc	ldp	x22, x21, [sp, #0x20]
0000000000164b00	ldp	x24, x23, [sp, #0x10]
0000000000164b04	add	sp, sp, #0x50
0000000000164b08	ret
0000000000164b0c	mov	w0, #0x8
0000000000164b10	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000164b14	bl	0x889208 ; symbol stub for: __ZNSt9bad_allocC1Ev
0000000000164b18	adrp	x1, 2112 ; 0x9a4000
0000000000164b1c	ldr	x1, [x1, #0x9e0] ; literal pool symbol address: __ZTISt9bad_alloc
0000000000164b20	adrp	x2, 2112 ; 0x9a4000
0000000000164b24	ldr	x2, [x2, #0x888] ; literal pool symbol address: __ZNSt9bad_allocD1Ev
0000000000164b28	bl	0x889334 ; symbol stub for: ___cxa_throw
```

### `Eigen::SelfAdjointEigenSolver<Eigen::Matrix<double, -1, -1, 0, -1, -1>>::SelfAdjointEigenSolver<Eigen::Matrix<double, -1, -1, 0, -1, -1>>(Eigen::EigenBase<Eigen::Matrix<double, -1, -1, 0, -1, -1>> const&, int)`

- **符号原名**：`__ZN5Eigen22SelfAdjointEigenSolverINS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEEEC2IS2_EERKNS_9EigenBaseIT_EEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：67 行

```asm
000000000055ef3c	stp	x24, x23, [sp, #-0x40]!
000000000055ef40	stp	x22, x21, [sp, #0x10]
000000000055ef44	stp	x20, x19, [sp, #0x20]
000000000055ef48	stp	x29, x30, [sp, #0x30]
000000000055ef4c	add	x29, sp, #0x30
000000000055ef50	mov	x20, x2
000000000055ef54	mov	x21, x1
000000000055ef58	mov	x19, x0
000000000055ef5c	ldp	x2, x3, [x1, #0x8]
000000000055ef60	stp	xzr, xzr, [x0]
000000000055ef64	str	xzr, [x0, #0x10]
000000000055ef68	cmp	x2, #0x0
000000000055ef6c	ccmp	x3, #0x0, #0x4, ne
000000000055ef70	b.eq	0x55ef84
000000000055ef74	mov	x8, #0x7fffffffffffffff
000000000055ef78	sdiv	x8, x8, x3
000000000055ef7c	cmp	x8, x2
000000000055ef80	b.lt	0x55efec
000000000055ef84	mul	x1, x3, x2
000000000055ef88	mov	x0, x19
000000000055ef8c	bl	__ZN5Eigen12DenseStorageIdLin1ELin1ELin1ELi0EE6resizeElll
000000000055ef90	ldr	x1, [x21, #0x10]
000000000055ef94	mov	x22, x19
000000000055ef98	stp	xzr, xzr, [x22, #0x18]!
000000000055ef9c	mov	x0, x22
000000000055efa0	bl	__ZN5Eigen15PlainObjectBaseINS_6MatrixIdLin1ELi1ELi0ELin1ELi1EEEE6resizeEl
000000000055efa4	ldr	x8, [x21, #0x8]
000000000055efa8	mov	x23, x19
000000000055efac	stp	xzr, xzr, [x23, #0x28]!
000000000055efb0	subs	x8, x8, #0x1
000000000055efb4	csinc	x1, x8, xzr, gt
000000000055efb8	mov	x0, x23
000000000055efbc	bl	__ZN5Eigen15PlainObjectBaseINS_6MatrixIdLin1ELi1ELi0ELin1ELi1EEEE6resizeEl
000000000055efc0	strh	wzr, [x19, #0x3c]
000000000055efc4	mov	x0, x19
000000000055efc8	mov	x1, x21
000000000055efcc	mov	x2, x20
000000000055efd0	bl	__ZN5Eigen22SelfAdjointEigenSolverINS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEEE7computeIS2_EERS3_RKNS_9EigenBaseIT_EEi
000000000055efd4	mov	x0, x19
000000000055efd8	ldp	x29, x30, [sp, #0x30]
000000000055efdc	ldp	x20, x19, [sp, #0x20]
000000000055efe0	ldp	x22, x21, [sp, #0x10]
000000000055efe4	ldp	x24, x23, [sp], #0x40
000000000055efe8	ret
000000000055efec	mov	w0, #0x8
000000000055eff0	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000055eff4	bl	0x889208 ; symbol stub for: __ZNSt9bad_allocC1Ev
000000000055eff8	adrp	x1, 1094 ; 0x9a4000
000000000055effc	ldr	x1, [x1, #0x9e0] ; literal pool symbol address: __ZTISt9bad_alloc
000000000055f000	adrp	x2, 1093 ; 0x9a4000
000000000055f004	ldr	x2, [x2, #0x888] ; literal pool symbol address: __ZNSt9bad_allocD1Ev
000000000055f008	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000055f00c	brk	#0x1
000000000055f010	b	0x55f014
000000000055f014	mov	x20, x0
000000000055f018	ldr	x0, [x23]
000000000055f01c	bl	0x889574 ; symbol stub for: _free
000000000055f020	b	0x55f028
000000000055f024	mov	x20, x0
000000000055f028	ldr	x0, [x22]
000000000055f02c	bl	0x889574 ; symbol stub for: _free
000000000055f030	b	0x55f038
000000000055f034	mov	x20, x0
000000000055f038	ldr	x0, [x19]
000000000055f03c	bl	0x889574 ; symbol stub for: _free
000000000055f040	mov	x0, x20
000000000055f044	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Eigen::JacobiRotation<double>::makeGivens(double const&, double const&, double*, Eigen::internal::false_type)`

- **符号原名**：`__ZN5Eigen14JacobiRotationIdE10makeGivensERKdS3_PdNS_8internal10false_typeE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：63 行

```asm
0000000000560964	ldr	d1, [x2]
0000000000560968	ldr	d0, [x1]
000000000056096c	fcmp	d1, #0.0
0000000000560970	b.ne	0x560998
0000000000560974	fcmp	d0, #0.0
0000000000560978	fmov	d0, #1.00000000
000000000056097c	fmov	d1, #-1.00000000
0000000000560980	fcsel	d0, d1, d0, mi
0000000000560984	str	d0, [x0]
0000000000560988	str	xzr, [x0, #0x8]
000000000056098c	cbz	x3, 0x5609cc
0000000000560990	ldr	d0, [x1]
0000000000560994	b	0x5609c4
0000000000560998	fcmp	d0, #0.0
000000000056099c	b.ne	0x5609d0
00000000005609a0	str	xzr, [x0]
00000000005609a4	ldr	d0, [x2]
00000000005609a8	fcmp	d0, #0.0
00000000005609ac	fmov	d0, #-1.00000000
00000000005609b0	fmov	d1, #1.00000000
00000000005609b4	fcsel	d0, d1, d0, mi
00000000005609b8	str	d0, [x0, #0x8]
00000000005609bc	cbz	x3, 0x5609cc
00000000005609c0	ldr	d0, [x2]
00000000005609c4	fabs	d0, d0
00000000005609c8	str	d0, [x3]
00000000005609cc	ret
00000000005609d0	fabs	d2, d0
00000000005609d4	fabs	d3, d1
00000000005609d8	fcmp	d2, d3
00000000005609dc	b.le	0x560a1c
00000000005609e0	fdiv	d1, d1, d0
00000000005609e4	fmul	d2, d1, d1
00000000005609e8	fmov	d3, #1.00000000
00000000005609ec	fadd	d2, d2, d3
00000000005609f0	fsqrt	d2, d2
00000000005609f4	fneg	d4, d2
00000000005609f8	fcmp	d0, #0.0
00000000005609fc	fcsel	d0, d4, d2, mi
0000000000560a00	fdiv	d2, d3, d0
0000000000560a04	fneg	d1, d1
0000000000560a08	fmul	d1, d2, d1
0000000000560a0c	stp	d2, d1, [x0]
0000000000560a10	cbz	x3, 0x5609cc
0000000000560a14	ldr	d1, [x1]
0000000000560a18	b	0x560a58
0000000000560a1c	fdiv	d2, d0, d1
0000000000560a20	fmul	d0, d2, d2
0000000000560a24	fmov	d3, #1.00000000
0000000000560a28	fadd	d0, d0, d3
0000000000560a2c	fsqrt	d0, d0
0000000000560a30	fneg	d3, d0
0000000000560a34	fcmp	d1, #0.0
0000000000560a38	fcsel	d0, d3, d0, mi
0000000000560a3c	fmov	d1, #-1.00000000
0000000000560a40	fdiv	d1, d1, d0
0000000000560a44	fneg	d2, d2
0000000000560a48	fmul	d2, d1, d2
0000000000560a4c	stp	d2, d1, [x0]
0000000000560a50	cbz	x3, 0x5609cc
0000000000560a54	ldr	d1, [x2]
0000000000560a58	fmul	d0, d0, d1
0000000000560a5c	b	0x5609c8
```

### `Eigen::internal::local_nested_eval_wrapper<Eigen::CwiseBinaryOp<Eigen::internal::scalar_product_op<double, double>, Eigen::CwiseNullaryOp<Eigen::internal::scalar_constant_op<double>, Eigen::Matrix<double, -1, 1, 0, -1, 1> const> const, Eigen::Block<Eigen::Block<Eigen::Matrix<double, -1, -1, 0, -1, -1>, -1, 1, true>, -1, 1, false> const>, -1, true>::local_nested_eval_wrapper(Eigen::CwiseBinaryOp<Eigen::internal::scalar_product_op<double, double>, Eigen::CwiseNullaryOp<Eigen::internal::scalar_constant_op<double>, Eigen::Matrix<double, -1, 1, 0, -1, 1> const> const, Eigen::Block<Eigen::Block<Eigen::Matrix<double, -1, -1, 0, -1, -1>, -1, 1, true>, -1, 1, false> const> const&, double*)`

- **符号原名**：`__ZN5Eigen8internal25local_nested_eval_wrapperINS_13CwiseBinaryOpINS0_17scalar_product_opIddEEKNS_14CwiseNullaryOpINS0_18scalar_constant_opIdEEKNS_6MatrixIdLin1ELi1ELi0ELin1ELi1EEEEEKNS_5BlockINSD_INS8_IdLin1ELin1ELi0ELin1ELin1EEELin1ELi1ELb1EEELin1ELi1ELb0EEEEELin1ELb1EEC2ERKSI_Pd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：62 行

```asm
0000000000161d8c	stp	x24, x23, [sp, #-0x40]!
0000000000161d90	stp	x22, x21, [sp, #0x10]
0000000000161d94	stp	x20, x19, [sp, #0x20]
0000000000161d98	stp	x29, x30, [sp, #0x30]
0000000000161d9c	add	x29, sp, #0x30
0000000000161da0	mov	x21, x2
0000000000161da4	mov	x20, x1
0000000000161da8	mov	x19, x0
0000000000161dac	ldr	x23, [x1, #0x28]
0000000000161db0	mov	x0, x2
0000000000161db4	cbnz	x2, 0x161dd0
0000000000161db8	lsl	x22, x23, #3
0000000000161dbc	mov	x0, x22
0000000000161dc0	bl	0x889664 ; symbol stub for: _malloc
0000000000161dc4	cmp	x22, #0x0
0000000000161dc8	ccmp	x0, #0x0, #0x0, ne
0000000000161dcc	b.eq	0x161e64
0000000000161dd0	cmp	x21, #0x0
0000000000161dd4	cset	w8, eq
0000000000161dd8	stp	x0, x23, [x19]
0000000000161ddc	strb	w8, [x19, #0x18]
0000000000161de0	ldr	d0, [x20, #0x18]
0000000000161de4	ldr	x8, [x20, #0x20]
0000000000161de8	cmp	x23, #0x0
0000000000161dec	cinc	x9, x23, lt
0000000000161df0	and	x10, x9, #0xfffffffffffffffe
0000000000161df4	cmp	x23, #0x2
0000000000161df8	b.lt	0x161e20
0000000000161dfc	mov	x11, #0x0
0000000000161e00	mov	x12, x0
0000000000161e04	mov	x13, x8
0000000000161e08	ldr	q1, [x13], #0x10
0000000000161e0c	fmul.2d	v1, v1, v0[0]
0000000000161e10	str	q1, [x12], #0x10
0000000000161e14	add	x11, x11, #0x2
0000000000161e18	cmp	x11, x10
0000000000161e1c	b.lt	0x161e08
0000000000161e20	cmp	x10, x23
0000000000161e24	b.ge	0x161e4c
0000000000161e28	asr	x11, x9, #1
0000000000161e2c	sub	x9, x23, x10
0000000000161e30	add	x8, x8, x11, lsl #4
0000000000161e34	add	x10, x0, x11, lsl #4
0000000000161e38	ldr	d1, [x8], #0x8
0000000000161e3c	fmul	d1, d0, d1
0000000000161e40	str	d1, [x10], #0x8
0000000000161e44	subs	x9, x9, #0x1
0000000000161e48	b.ne	0x161e38
0000000000161e4c	mov	x0, x19
0000000000161e50	ldp	x29, x30, [sp, #0x30]
0000000000161e54	ldp	x20, x19, [sp, #0x20]
0000000000161e58	ldp	x22, x21, [sp, #0x10]
0000000000161e5c	ldp	x24, x23, [sp], #0x40
0000000000161e60	ret
0000000000161e64	mov	w0, #0x8
0000000000161e68	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000161e6c	bl	0x889208 ; symbol stub for: __ZNSt9bad_allocC1Ev
0000000000161e70	adrp	x1, 2115 ; 0x9a4000
0000000000161e74	ldr	x1, [x1, #0x9e0] ; literal pool symbol address: __ZTISt9bad_alloc
0000000000161e78	adrp	x2, 2115 ; 0x9a4000
0000000000161e7c	ldr	x2, [x2, #0x888] ; literal pool symbol address: __ZNSt9bad_allocD1Ev
0000000000161e80	bl	0x889334 ; symbol stub for: ___cxa_throw
```

### `Eigen::internal::local_nested_eval_wrapper<Eigen::CwiseBinaryOp<Eigen::internal::scalar_product_op<double, double>, Eigen::CwiseNullaryOp<Eigen::internal::scalar_constant_op<double>, Eigen::Matrix<double, -1, 1, 0, -1, 1> const> const, Eigen::Map<Eigen::Matrix<double, -1, 1, 0, -1, 1>, 0, Eigen::Stride<0, 0>> const>, -1, true>::local_nested_eval_wrapper(Eigen::CwiseBinaryOp<Eigen::internal::scalar_product_op<double, double>, Eigen::CwiseNullaryOp<Eigen::internal::scalar_constant_op<double>, Eigen::Matrix<double, -1, 1, 0, -1, 1> const> const, Eigen::Map<Eigen::Matrix<double, -1, 1, 0, -1, 1>, 0, Eigen::Stride<0, 0>> const> const&, double*)`

- **符号原名**：`__ZN5Eigen8internal25local_nested_eval_wrapperINS_13CwiseBinaryOpINS0_17scalar_product_opIddEEKNS_14CwiseNullaryOpINS0_18scalar_constant_opIdEEKNS_6MatrixIdLin1ELi1ELi0ELin1ELi1EEEEEKNS_3MapIS9_Li0ENS_6StrideILi0ELi0EEEEEEELin1ELb1EEC2ERKSI_Pd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：62 行

```asm
0000000000162dcc	stp	x24, x23, [sp, #-0x40]!
0000000000162dd0	stp	x22, x21, [sp, #0x10]
0000000000162dd4	stp	x20, x19, [sp, #0x20]
0000000000162dd8	stp	x29, x30, [sp, #0x30]
0000000000162ddc	add	x29, sp, #0x30
0000000000162de0	mov	x21, x2
0000000000162de4	mov	x20, x1
0000000000162de8	mov	x19, x0
0000000000162dec	ldr	x23, [x1, #0x28]
0000000000162df0	mov	x0, x2
0000000000162df4	cbnz	x2, 0x162e10
0000000000162df8	lsl	x22, x23, #3
0000000000162dfc	mov	x0, x22
0000000000162e00	bl	0x889664 ; symbol stub for: _malloc
0000000000162e04	cmp	x22, #0x0
0000000000162e08	ccmp	x0, #0x0, #0x0, ne
0000000000162e0c	b.eq	0x162ea4
0000000000162e10	cmp	x21, #0x0
0000000000162e14	cset	w8, eq
0000000000162e18	stp	x0, x23, [x19]
0000000000162e1c	strb	w8, [x19, #0x18]
0000000000162e20	ldr	d0, [x20, #0x18]
0000000000162e24	ldr	x8, [x20, #0x20]
0000000000162e28	cmp	x23, #0x0
0000000000162e2c	cinc	x9, x23, lt
0000000000162e30	and	x10, x9, #0xfffffffffffffffe
0000000000162e34	cmp	x23, #0x2
0000000000162e38	b.lt	0x162e60
0000000000162e3c	mov	x11, #0x0
0000000000162e40	mov	x12, x0
0000000000162e44	mov	x13, x8
0000000000162e48	ldr	q1, [x13], #0x10
0000000000162e4c	fmul.2d	v1, v1, v0[0]
0000000000162e50	str	q1, [x12], #0x10
0000000000162e54	add	x11, x11, #0x2
0000000000162e58	cmp	x11, x10
0000000000162e5c	b.lt	0x162e48
0000000000162e60	cmp	x10, x23
0000000000162e64	b.ge	0x162e8c
0000000000162e68	asr	x11, x9, #1
0000000000162e6c	sub	x9, x23, x10
0000000000162e70	add	x8, x8, x11, lsl #4
0000000000162e74	add	x10, x0, x11, lsl #4
0000000000162e78	ldr	d1, [x8], #0x8
0000000000162e7c	fmul	d1, d0, d1
0000000000162e80	str	d1, [x10], #0x8
0000000000162e84	subs	x9, x9, #0x1
0000000000162e88	b.ne	0x162e78
0000000000162e8c	mov	x0, x19
0000000000162e90	ldp	x29, x30, [sp, #0x30]
0000000000162e94	ldp	x20, x19, [sp, #0x20]
0000000000162e98	ldp	x22, x21, [sp, #0x10]
0000000000162e9c	ldp	x24, x23, [sp], #0x40
0000000000162ea0	ret
0000000000162ea4	mov	w0, #0x8
0000000000162ea8	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000162eac	bl	0x889208 ; symbol stub for: __ZNSt9bad_allocC1Ev
0000000000162eb0	adrp	x1, 2114 ; 0x9a4000
0000000000162eb4	ldr	x1, [x1, #0x9e0] ; literal pool symbol address: __ZTISt9bad_alloc
0000000000162eb8	adrp	x2, 2114 ; 0x9a4000
0000000000162ebc	ldr	x2, [x2, #0x888] ; literal pool symbol address: __ZNSt9bad_allocD1Ev
0000000000162ec0	bl	0x889334 ; symbol stub for: ___cxa_throw
```

### `Eigen::internal::local_nested_eval_wrapper<Eigen::CwiseBinaryOp<Eigen::internal::scalar_product_op<double, double>, Eigen::CwiseNullaryOp<Eigen::internal::scalar_constant_op<double>, Eigen::Matrix<double, -1, 1, 0, -1, 1> const> const, Eigen::Block<Eigen::Matrix<double, -1, -1, 0, -1, -1> const, -1, 1, false> const>, -1, true>::local_nested_eval_wrapper(Eigen::CwiseBinaryOp<Eigen::internal::scalar_product_op<double, double>, Eigen::CwiseNullaryOp<Eigen::internal::scalar_constant_op<double>, Eigen::Matrix<double, -1, 1, 0, -1, 1> const> const, Eigen::Block<Eigen::Matrix<double, -1, -1, 0, -1, -1> const, -1, 1, false> const> const&, double*)`

- **符号原名**：`__ZN5Eigen8internal25local_nested_eval_wrapperINS_13CwiseBinaryOpINS0_17scalar_product_opIddEEKNS_14CwiseNullaryOpINS0_18scalar_constant_opIdEEKNS_6MatrixIdLin1ELi1ELi0ELin1ELi1EEEEEKNS_5BlockIKNS8_IdLin1ELin1ELi0ELin1ELin1EEELin1ELi1ELb0EEEEELin1ELb1EEC2ERKSI_Pd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：62 行

```asm
0000000000163280	stp	x24, x23, [sp, #-0x40]!
0000000000163284	stp	x22, x21, [sp, #0x10]
0000000000163288	stp	x20, x19, [sp, #0x20]
000000000016328c	stp	x29, x30, [sp, #0x30]
0000000000163290	add	x29, sp, #0x30
0000000000163294	mov	x21, x2
0000000000163298	mov	x20, x1
000000000016329c	mov	x19, x0
00000000001632a0	ldr	x23, [x1, #0x28]
00000000001632a4	mov	x0, x2
00000000001632a8	cbnz	x2, 0x1632c4
00000000001632ac	lsl	x22, x23, #3
00000000001632b0	mov	x0, x22
00000000001632b4	bl	0x889664 ; symbol stub for: _malloc
00000000001632b8	cmp	x22, #0x0
00000000001632bc	ccmp	x0, #0x0, #0x0, ne
00000000001632c0	b.eq	0x163358
00000000001632c4	cmp	x21, #0x0
00000000001632c8	cset	w8, eq
00000000001632cc	stp	x0, x23, [x19]
00000000001632d0	strb	w8, [x19, #0x18]
00000000001632d4	ldr	d0, [x20, #0x18]
00000000001632d8	ldr	x8, [x20, #0x20]
00000000001632dc	cmp	x23, #0x0
00000000001632e0	cinc	x9, x23, lt
00000000001632e4	and	x10, x9, #0xfffffffffffffffe
00000000001632e8	cmp	x23, #0x2
00000000001632ec	b.lt	0x163314
00000000001632f0	mov	x11, #0x0
00000000001632f4	mov	x12, x0
00000000001632f8	mov	x13, x8
00000000001632fc	ldr	q1, [x13], #0x10
0000000000163300	fmul.2d	v1, v1, v0[0]
0000000000163304	str	q1, [x12], #0x10
0000000000163308	add	x11, x11, #0x2
000000000016330c	cmp	x11, x10
0000000000163310	b.lt	0x1632fc
0000000000163314	cmp	x10, x23
0000000000163318	b.ge	0x163340
000000000016331c	asr	x11, x9, #1
0000000000163320	sub	x9, x23, x10
0000000000163324	add	x8, x8, x11, lsl #4
0000000000163328	add	x10, x0, x11, lsl #4
000000000016332c	ldr	d1, [x8], #0x8
0000000000163330	fmul	d1, d0, d1
0000000000163334	str	d1, [x10], #0x8
0000000000163338	subs	x9, x9, #0x1
000000000016333c	b.ne	0x16332c
0000000000163340	mov	x0, x19
0000000000163344	ldp	x29, x30, [sp, #0x30]
0000000000163348	ldp	x20, x19, [sp, #0x20]
000000000016334c	ldp	x22, x21, [sp, #0x10]
0000000000163350	ldp	x24, x23, [sp], #0x40
0000000000163354	ret
0000000000163358	mov	w0, #0x8
000000000016335c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000163360	bl	0x889208 ; symbol stub for: __ZNSt9bad_allocC1Ev
0000000000163364	adrp	x1, 2113 ; 0x9a4000
0000000000163368	ldr	x1, [x1, #0x9e0] ; literal pool symbol address: __ZTISt9bad_alloc
000000000016336c	adrp	x2, 2113 ; 0x9a4000
0000000000163370	ldr	x2, [x2, #0x888] ; literal pool symbol address: __ZNSt9bad_allocD1Ev
0000000000163374	bl	0x889334 ; symbol stub for: ___cxa_throw
```

### `Eigen::internal::qr_preconditioner_impl<Eigen::Matrix<double, -1, -1, 0, -1, -1>, 2, 0, true>::allocate(Eigen::JacobiSVD<Eigen::Matrix<double, -1, -1, 0, -1, -1>, 2> const&)`

- **符号原名**：`__ZN5Eigen8internal22qr_preconditioner_implINS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEELi2ELi0ELb1EE8allocateERKNS_9JacobiSVDIS3_Li2EEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：61 行

```asm
000000000015f48c	stp	x22, x21, [sp, #-0x30]!
000000000015f490	stp	x20, x19, [sp, #0x10]
000000000015f494	stp	x29, x30, [sp, #0x20]
000000000015f498	add	x29, sp, #0x20
000000000015f49c	mov	x20, x1
000000000015f4a0	mov	x19, x0
000000000015f4a4	mov	x21, x1
000000000015f4a8	ldr	x8, [x21, #0x60]!
000000000015f4ac	ldr	x9, [x0, #0x8]
000000000015f4b0	cmp	x8, x9
000000000015f4b4	b.ne	0x15f4c8
000000000015f4b8	ldr	x8, [x20, #0x58]
000000000015f4bc	ldr	x9, [x19, #0x10]
000000000015f4c0	cmp	x8, x9
000000000015f4c4	b.eq	0x15f50c
000000000015f4c8	ldr	x0, [x19, #0x68]
000000000015f4cc	bl	0x889574 ; symbol stub for: _free
000000000015f4d0	ldr	x0, [x19, #0x58]
000000000015f4d4	bl	0x889574 ; symbol stub for: _free
000000000015f4d8	ldr	x0, [x19, #0x48]
000000000015f4dc	bl	0x889574 ; symbol stub for: _free
000000000015f4e0	ldr	x0, [x19, #0x38]
000000000015f4e4	bl	0x889574 ; symbol stub for: _free
000000000015f4e8	ldr	x0, [x19, #0x28]
000000000015f4ec	bl	0x889574 ; symbol stub for: _free
000000000015f4f0	ldr	x0, [x19, #0x18]
000000000015f4f4	bl	0x889574 ; symbol stub for: _free
000000000015f4f8	ldr	x0, [x19]
000000000015f4fc	bl	0x889574 ; symbol stub for: _free
000000000015f500	ldp	x2, x1, [x20, #0x58]
000000000015f504	mov	x0, x19
000000000015f508	bl	__ZN5Eigen19ColPivHouseholderQRINS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEEEC2Ell
000000000015f50c	ldrb	w8, [x20, #0x45]
000000000015f510	cbnz	w8, 0x15f520
000000000015f514	ldrb	w8, [x20, #0x46]
000000000015f518	cbz	w8, 0x15f52c
000000000015f51c	add	x21, x20, #0x58
000000000015f520	add	x0, x19, #0xb8
000000000015f524	ldr	x1, [x21]
000000000015f528	bl	__ZN5Eigen15PlainObjectBaseINS_6MatrixIdLi1ELin1ELi1ELi1ELin1EEEE6resizeEl
000000000015f52c	ldp	x3, x2, [x20, #0x58]
000000000015f530	cbz	x2, 0x15f548
000000000015f534	cbz	x3, 0x15f548
000000000015f538	mov	x8, #0x7fffffffffffffff
000000000015f53c	sdiv	x8, x8, x3
000000000015f540	cmp	x8, x2
000000000015f544	b.lt	0x15f560
000000000015f548	add	x0, x19, #0xa0
000000000015f54c	mul	x1, x3, x2
000000000015f550	ldp	x29, x30, [sp, #0x20]
000000000015f554	ldp	x20, x19, [sp, #0x10]
000000000015f558	ldp	x22, x21, [sp], #0x30
000000000015f55c	b	__ZN5Eigen12DenseStorageIdLin1ELin1ELin1ELi0EE6resizeElll
000000000015f560	mov	w0, #0x8
000000000015f564	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000015f568	bl	0x889208 ; symbol stub for: __ZNSt9bad_allocC1Ev
000000000015f56c	adrp	x1, 2117 ; 0x9a4000
000000000015f570	ldr	x1, [x1, #0x9e0] ; literal pool symbol address: __ZTISt9bad_alloc
000000000015f574	adrp	x2, 2117 ; 0x9a4000
000000000015f578	ldr	x2, [x2, #0x888] ; literal pool symbol address: __ZNSt9bad_allocD1Ev
000000000015f57c	bl	0x889334 ; symbol stub for: ___cxa_throw
```

### `Eigen::ColPivHouseholderQR<Eigen::Matrix<double, -1, -1, 0, -1, -1>>& Eigen::ColPivHouseholderQR<Eigen::Matrix<double, -1, -1, 0, -1, -1>>::compute<Eigen::Matrix<double, -1, -1, 0, -1, -1>>(Eigen::EigenBase<Eigen::Matrix<double, -1, -1, 0, -1, -1>> const&)`

- **符号原名**：`__ZN5Eigen19ColPivHouseholderQRINS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEEE7computeIS2_EERS3_RKNS_9EigenBaseIT_EE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：60 行

```asm
000000000015fa18	stp	x20, x19, [sp, #-0x20]!
000000000015fa1c	stp	x29, x30, [sp, #0x10]
000000000015fa20	add	x29, sp, #0x10
000000000015fa24	mov	x19, x0
000000000015fa28	ldp	x20, x2, [x1]
000000000015fa2c	ldr	x3, [x1, #0x10]
000000000015fa30	ldp	x8, x9, [x0, #0x8]
000000000015fa34	cmp	x8, x2
000000000015fa38	ccmp	x9, x3, #0x0, eq
000000000015fa3c	b.eq	0x15fa6c
000000000015fa40	cmp	x2, #0x0
000000000015fa44	ccmp	x3, #0x0, #0x4, ne
000000000015fa48	b.eq	0x15fa5c
000000000015fa4c	mov	x8, #0x7fffffffffffffff
000000000015fa50	sdiv	x8, x8, x3
000000000015fa54	cmp	x8, x2
000000000015fa58	b.lt	0x15fae8
000000000015fa5c	mul	x1, x3, x2
000000000015fa60	mov	x0, x19
000000000015fa64	bl	__ZN5Eigen12DenseStorageIdLin1ELin1ELin1ELi0EE6resizeElll
000000000015fa68	ldp	x2, x3, [x19, #0x8]
000000000015fa6c	ldr	x8, [x19]
000000000015fa70	mul	x9, x2, x3
000000000015fa74	cmp	x9, #0x0
000000000015fa78	cinc	x10, x9, lt
000000000015fa7c	and	x11, x10, #0xfffffffffffffffe
000000000015fa80	cmp	x9, #0x2
000000000015fa84	b.lt	0x15faa8
000000000015fa88	mov	x12, #0x0
000000000015fa8c	mov	x13, x8
000000000015fa90	mov	x14, x20
000000000015fa94	ldr	q0, [x14], #0x10
000000000015fa98	str	q0, [x13], #0x10
000000000015fa9c	add	x12, x12, #0x2
000000000015faa0	cmp	x12, x11
000000000015faa4	b.lt	0x15fa94
000000000015faa8	cmp	x11, x9
000000000015faac	b.ge	0x15fad0
000000000015fab0	asr	x12, x10, #1
000000000015fab4	sub	x9, x9, x11
000000000015fab8	add	x10, x20, x12, lsl #4
000000000015fabc	add	x8, x8, x12, lsl #4
000000000015fac0	ldr	d0, [x10], #0x8
000000000015fac4	str	d0, [x8], #0x8
000000000015fac8	subs	x9, x9, #0x1
000000000015facc	b.ne	0x15fac0
000000000015fad0	mov	x0, x19
000000000015fad4	bl	__ZN5Eigen19ColPivHouseholderQRINS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEEE14computeInPlaceEv
000000000015fad8	mov	x0, x19
000000000015fadc	ldp	x29, x30, [sp, #0x10]
000000000015fae0	ldp	x20, x19, [sp], #0x20
000000000015fae4	ret
000000000015fae8	mov	w0, #0x8
000000000015faec	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000015faf0	bl	0x889208 ; symbol stub for: __ZNSt9bad_allocC1Ev
000000000015faf4	adrp	x1, 2117 ; 0x9a4000
000000000015faf8	ldr	x1, [x1, #0x9e0] ; literal pool symbol address: __ZTISt9bad_alloc
000000000015fafc	adrp	x2, 2117 ; 0x9a4000
000000000015fb00	ldr	x2, [x2, #0x888] ; literal pool symbol address: __ZNSt9bad_allocD1Ev
000000000015fb04	bl	0x889334 ; symbol stub for: ___cxa_throw
```

### `Eigen::internal::gemm_pack_rhs<double, long, Eigen::internal::const_blas_data_mapper<double, long, 0>, 4, 0, false, false>::operator()(double*, Eigen::internal::const_blas_data_mapper<double, long, 0> const&, long, long, long, long)`

- **符号原名**：`__ZN5Eigen8internal13gemm_pack_rhsIdlNS0_22const_blas_data_mapperIdlLi0EEELi4ELi0ELb0ELb0EEclEPdRKS3_llll`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：59 行

```asm
00000000001656a4	add	x8, x4, #0x3
00000000001656a8	cmp	x4, #0x0
00000000001656ac	csel	x10, x8, x4, lt
00000000001656b0	and	x8, x10, #0xfffffffffffffffc
00000000001656b4	cmp	x4, #0x4
00000000001656b8	b.lt	0x165738
00000000001656bc	mov	x11, #0x0
00000000001656c0	mov	x9, #0x0
00000000001656c4	ldp	x12, x13, [x2]
00000000001656c8	add	x14, x13, x13, lsl #1
00000000001656cc	lsl	x14, x14, #3
00000000001656d0	lsl	x15, x13, #5
00000000001656d4	lsl	x16, x13, #4
00000000001656d8	add	x17, x1, #0x10
00000000001656dc	cmp	x3, #0x1
00000000001656e0	b.lt	0x165724
00000000001656e4	add	x0, x17, x9, lsl #3
00000000001656e8	mov	x5, x12
00000000001656ec	mov	x6, x3
00000000001656f0	ldr	d0, [x5]
00000000001656f4	stur	d0, [x0, #-0x10]
00000000001656f8	ldr	d0, [x5, x13, lsl #3]
00000000001656fc	stur	d0, [x0, #-0x8]
0000000000165700	ldr	d0, [x5, x16]
0000000000165704	str	d0, [x0]
0000000000165708	ldr	d0, [x5, x14]
000000000016570c	str	d0, [x0, #0x8]
0000000000165710	add	x9, x9, #0x4
0000000000165714	add	x5, x5, #0x8
0000000000165718	add	x0, x0, #0x20
000000000016571c	subs	x6, x6, #0x1
0000000000165720	b.ne	0x1656f0
0000000000165724	add	x11, x11, #0x4
0000000000165728	add	x12, x12, x15
000000000016572c	cmp	x11, x8
0000000000165730	b.lt	0x1656dc
0000000000165734	b	0x16573c
0000000000165738	mov	x9, #0x0
000000000016573c	cmp	x8, x4
0000000000165740	b.ge	0x16578c
0000000000165744	asr	x10, x10, #2
0000000000165748	ldp	x11, x12, [x2]
000000000016574c	mul	x10, x12, x10
0000000000165750	add	x10, x11, x10, lsl #5
0000000000165754	lsl	x11, x12, #3
0000000000165758	mov	x12, x10
000000000016575c	mov	x13, x3
0000000000165760	cmp	x3, #0x1
0000000000165764	b.lt	0x16577c
0000000000165768	ldr	d0, [x12], #0x8
000000000016576c	str	d0, [x1, x9, lsl #3]
0000000000165770	add	x9, x9, #0x1
0000000000165774	subs	x13, x13, #0x1
0000000000165778	b.ne	0x165768
000000000016577c	add	x8, x8, #0x1
0000000000165780	add	x10, x10, x11
0000000000165784	cmp	x8, x4
0000000000165788	b.ne	0x165758
000000000016578c	ret
```

### `Eigen::JacobiSVD<Eigen::Matrix<double, -1, -1, 0, -1, -1>, 2>::~JacobiSVD()`

- **符号原名**：`__ZN5Eigen9JacobiSVDINS_6MatrixIdLin1ELin1ELi0ELin1ELin1EEELi2EED2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：52 行

```asm
000000000015ad50	stp	x20, x19, [sp, #-0x20]!
000000000015ad54	stp	x29, x30, [sp, #0x10]
000000000015ad58	add	x29, sp, #0x10
000000000015ad5c	mov	x19, x0
000000000015ad60	ldr	x0, [x0, #0x208]
000000000015ad64	bl	0x889574 ; symbol stub for: _free
000000000015ad68	ldr	x0, [x19, #0x1f8]
000000000015ad6c	bl	0x889574 ; symbol stub for: _free
000000000015ad70	ldr	x0, [x19, #0x1c0]
000000000015ad74	bl	0x889574 ; symbol stub for: _free
000000000015ad78	ldr	x0, [x19, #0x1b0]
000000000015ad7c	bl	0x889574 ; symbol stub for: _free
000000000015ad80	ldr	x0, [x19, #0x1a0]
000000000015ad84	bl	0x889574 ; symbol stub for: _free
000000000015ad88	ldr	x0, [x19, #0x190]
000000000015ad8c	bl	0x889574 ; symbol stub for: _free
000000000015ad90	ldr	x0, [x19, #0x180]
000000000015ad94	bl	0x889574 ; symbol stub for: _free
000000000015ad98	ldr	x0, [x19, #0x170]
000000000015ad9c	bl	0x889574 ; symbol stub for: _free
000000000015ada0	ldr	x0, [x19, #0x158]
000000000015ada4	bl	0x889574 ; symbol stub for: _free
000000000015ada8	ldr	x0, [x19, #0x148]
000000000015adac	bl	0x889574 ; symbol stub for: _free
000000000015adb0	ldr	x0, [x19, #0x130]
000000000015adb4	bl	0x889574 ; symbol stub for: _free
000000000015adb8	ldr	x0, [x19, #0xf8]
000000000015adbc	bl	0x889574 ; symbol stub for: _free
000000000015adc0	ldr	x0, [x19, #0xe8]
000000000015adc4	bl	0x889574 ; symbol stub for: _free
000000000015adc8	ldr	x0, [x19, #0xd8]
000000000015adcc	bl	0x889574 ; symbol stub for: _free
000000000015add0	ldr	x0, [x19, #0xc8]
000000000015add4	bl	0x889574 ; symbol stub for: _free
000000000015add8	ldr	x0, [x19, #0xb8]
000000000015addc	bl	0x889574 ; symbol stub for: _free
000000000015ade0	ldr	x0, [x19, #0xa8]
000000000015ade4	bl	0x889574 ; symbol stub for: _free
000000000015ade8	ldr	x0, [x19, #0x90]
000000000015adec	bl	0x889574 ; symbol stub for: _free
000000000015adf0	ldr	x0, [x19, #0x78]
000000000015adf4	bl	0x889574 ; symbol stub for: _free
000000000015adf8	ldr	x0, [x19, #0x30]
000000000015adfc	bl	0x889574 ; symbol stub for: _free
000000000015ae00	ldr	x0, [x19, #0x18]
000000000015ae04	bl	0x889574 ; symbol stub for: _free
000000000015ae08	ldr	x0, [x19]
000000000015ae0c	bl	0x889574 ; symbol stub for: _free
000000000015ae10	mov	x0, x19
000000000015ae14	ldp	x29, x30, [sp, #0x10]
000000000015ae18	ldp	x20, x19, [sp], #0x20
000000000015ae1c	ret
```

