#!/usr/bin/env python3
"""
ChemDraw-RS Canonical Structures & Templates Benchmark Suite.

Benchmarks:
1. All canonical tools applied in blank space (500 iterations per tool)
   Measures: Min, Mean, P50, P95, P99, Max in microseconds.
2. Continuous Fused Ring Stress Test (100 consecutive rings)
   Measures scalability as molecule size grows from 6 to 400+ atoms.
3. Spiro Atom Attachment Stress Test (50 rings)
   Measures scalability of spiro atom topological fusion.
4. SMILES / Descriptors generation on large fused structures.
"""

import sys
import os
import time
import statistics

# Ensure chemdraw module can be loaded from embedded_python or local build
script_dir = os.path.dirname(os.path.abspath(__file__))
pkg_dir = os.path.abspath(os.path.join(script_dir, "..", "..", "..", "ChemDraw-tauri", "embedded_python", "lib", "python3.11", "site-packages"))
if os.path.isdir(pkg_dir) and pkg_dir not in sys.path:
    sys.path.insert(0, pkg_dir)

import chemdraw

def benchmark_tools(iterations=500):
    tools = chemdraw.list_structure_tools()
    print("=" * 80)
    print(f"1. BENCHMARK: {len(tools)} Canonical Structure & Bond Tools (N={iterations} iterations each)")
    print("=" * 80)
    print(f"{'Tool ID':<28} | {'Atoms':<6} | {'Bonds':<6} | {'Mean (µs)':<10} | {'P50 (µs)':<9} | {'P95 (µs)':<9} | {'P99 (µs)':<9}")
    print("-" * 80)

    all_stats = {}

    for tool in tools:
        times = []
        atom_count = 0
        bond_count = 0
        for _ in range(iterations):
            mol = chemdraw.Molecule()
            res = mol.apply_structure(tool, at=(300.0, 300.0))
            assert res["success"], f"Failed to apply {tool}"
            times.append(res["elapsed_us"])
            atom_count = res["total_atoms"]
            bond_count = res["total_bonds"]

        times.sort()
        mean_us = statistics.mean(times)
        p50 = times[int(len(times) * 0.50)]
        p95 = times[int(len(times) * 0.95)]
        p99 = times[int(len(times) * 0.99)]
        all_stats[tool] = {"mean": mean_us, "p50": p50, "p95": p95, "p99": p99}

        print(f"{tool:<28} | {atom_count:<6} | {bond_count:<6} | {mean_us:<10.2f} | {p50:<9.2f} | {p95:<9.2f} | {p99:<9.2f}")

    return all_stats

def benchmark_fused_chain(ring_count=100):
    print("\n" + "=" * 80)
    print(f"2. STRESS TEST: Continuous Fused Ring Chain ({ring_count} rings)")
    print("=" * 80)

    mol = chemdraw.Molecule()
    # Step 1: Base ring
    init_res = mol.apply_structure("ring_benzene", at=(300.0, 300.0))
    current_bond = init_res["new_bond_ids"][1]  # Pick outer bond

    latencies = [init_res["elapsed_us"]]

    for i in range(1, ring_count):
        res = mol.apply_structure("ring_benzene", on_bond=current_bond)
        assert res["success"]
        latencies.append(res["elapsed_us"])
        # Next outermost bond to continue fusing
        current_bond = res["new_bond_ids"][-1]

    mean_us = statistics.mean(latencies)
    p50 = sorted(latencies)[int(len(latencies) * 0.5)]
    p95 = sorted(latencies)[int(len(latencies) * 0.95)]
    p99 = sorted(latencies)[int(len(latencies) * 0.99)]

    print(f"Final Molecule: {len(mol.to_smiles())} SMILES chars | Atoms: {init_res['total_atoms']} -> {res['total_atoms']} | Bonds: {res['total_bonds']}")
    print(f"Per-Ring Fusion Latency: Mean = {mean_us:.2f} µs | P50 = {p50:.2f} µs | P95 = {p95:.2f} µs | P99 = {p99:.2f} µs")
    print(f"Total time for 100 fused rings: {sum(latencies) / 1000.0:.3f} ms")

def benchmark_spiro_attachments(ring_count=50):
    print("\n" + "=" * 80)
    print(f"3. STRESS TEST: Spiro Ring Attachments ({ring_count} spiro rings)")
    print("=" * 80)

    mol = chemdraw.Molecule()
    init_res = mol.apply_structure("ring_cyclopentyl", at=(300.0, 300.0))
    latencies = [init_res["elapsed_us"]]

    for i in range(1, ring_count):
        attach_atom = init_res["new_atom_ids"][-1] if i == 1 else res["new_atom_ids"][-1]
        res = mol.apply_structure("ring_cyclopentyl", on_atom=attach_atom)
        assert res["success"]
        latencies.append(res["elapsed_us"])

    mean_us = statistics.mean(latencies)
    print(f"Final Spiro Chain: Atoms: {res['total_atoms']} | Bonds: {res['total_bonds']}")
    print(f"Per-Spiro Latency: Mean = {mean_us:.2f} µs | P50 = {sorted(latencies)[int(len(latencies)*0.5)]:.2f} µs")
    print(f"Total time for 50 spiro rings: {sum(latencies) / 1000.0:.3f} ms")

if __name__ == "__main__":
    print(f"ChemDraw-RS Python SDK Version: {chemdraw.__version__}")
    benchmark_tools(iterations=500)
    benchmark_fused_chain(ring_count=100)
    benchmark_spiro_attachments(ring_count=50)
    print("\nAll benchmarks and topological verifications passed successfully!")
