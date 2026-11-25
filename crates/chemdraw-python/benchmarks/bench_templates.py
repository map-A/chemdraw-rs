#!/usr/bin/env python3
"""
ChemDraw-RS Native Templates Benchmark Suite.

Benchmarks:
1. Template Registry Lookup Latency (N=2000 iterations)
   Exact ID lookup & Alias resolution (benzene, ferrocene, alanine, etc.).
   Measures: Min, Mean, P50, P95, P99 in microseconds.
2. In-Memory Search Engine Latency & Throughput (N=500 queries)
   Full-text substring search across 868 authentic templates.
3. Dynamic Bridge SVG Generation Latency (N=200 renders per template type)
   Publication-ready vector SVG generation for chemical, organometallic, and CAD shapes.
4. Independent Non-Destructive Stamping Latency (N=500 stamp operations)
   Stamping templates onto populated molecules without modifying base topology.
5. Multi-Template Canvas Stamping Stress Test
   Sequential assembly of 50 distinct templates onto a single canvas.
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

def benchmark_lookup(iterations=2000):
    print("=" * 80)
    print(f"1. BENCHMARK: Template Registry Lookup (N={iterations} iterations)")
    print("=" * 80)
    print(f"{'Query Target':<30} | {'Type':<10} | {'Found ID':<18} | {'Mean (µs)':<10} | {'P50 (µs)':<9} | {'P95 (µs)':<9} | {'P99 (µs)':<9}")
    print("-" * 80)

    test_queries = [
        ("aromatics/1", "Exact ID"),
        ("metallocenes/1", "Exact ID"),
        ("anatomy/1", "Exact ID"),
        ("clipware_part_1/1", "Exact ID"),
        ("solvents/1", "Exact ID"),
        ("benzene", "Alias"),
        ("ferrocene", "Alias"),
        ("alanine", "Alias"),
        ("glycine", "Alias"),
        ("anthracene", "Alias"),
    ]

    all_stats = {}

    for query, qtype in test_queries:
        # Warmup
        for _ in range(50):
            t = chemdraw.get_template(query)
            assert t is not None, f"Query failed for {query}"

        times = []
        found_id = ""
        for _ in range(iterations):
            t0 = time.perf_counter_ns()
            tmpl = chemdraw.get_template(query)
            t1 = time.perf_counter_ns()
            times.append((t1 - t0) / 1000.0)
            found_id = tmpl.id

        times.sort()
        mean_us = statistics.mean(times)
        p50 = times[int(len(times) * 0.50)]
        p95 = times[int(len(times) * 0.95)]
        p99 = times[int(len(times) * 0.99)]
        all_stats[query] = {"mean": mean_us, "p50": p50, "p95": p95, "p99": p99}

        print(f"{query:<30} | {qtype:<10} | {found_id:<18} | {mean_us:<10.2f} | {p50:<9.2f} | {p95:<9.2f} | {p99:<9.2f}")

    return all_stats

def benchmark_search(iterations=500):
    print("\n" + "=" * 80)
    print(f"2. BENCHMARK: Full-Text Template Search Engine (N={iterations} iterations)")
    print("=" * 80)
    print(f"{'Search Query':<20} | {'Matches':<8} | {'Mean (µs)':<10} | {'P50 (µs)':<9} | {'P95 (µs)':<9} | {'P99 (µs)':<9}")
    print("-" * 80)

    queries = ["benzene", "amino", "dna", "ring", "flask", "tube", "acid", "organ"]

    for q in queries:
        # Warmup
        chemdraw.search_templates(q)

        times = []
        match_count = 0
        for _ in range(iterations):
            t0 = time.perf_counter_ns()
            res = chemdraw.search_templates(q)
            t1 = time.perf_counter_ns()
            times.append((t1 - t0) / 1000.0)
            match_count = len(res)

        times.sort()
        mean_us = statistics.mean(times)
        p50 = times[int(len(times) * 0.50)]
        p95 = times[int(len(times) * 0.95)]
        p99 = times[int(len(times) * 0.99)]

        print(f"{q:<20} | {match_count:<8} | {mean_us:<10.2f} | {p50:<9.2f} | {p95:<9.2f} | {p99:<9.2f}")

def benchmark_svg_rendering(iterations=200):
    print("\n" + "=" * 80)
    print(f"3. BENCHMARK: Dynamic Bridge SVG Rendering (N={iterations} renders)")
    print("=" * 80)
    print(f"{'Template Item':<35} | {'Category':<16} | {'SVG Size (B)':<12} | {'Mean (µs)':<10} | {'P50 (µs)':<9} | {'P95 (µs)':<9}")
    print("-" * 80)

    sample_ids = [
        "aromatics/1",
        "metallocenes/1",
        "hexoses/1",
        "amino_acids/1",
        "clipware_part_1/1",
        "anatomy/1",
        "nanotubes/1",
        "polyhedra/1",
    ]

    for tid in sample_ids:
        tmpl = chemdraw.get_template(tid)
        assert tmpl is not None, f"Template not found: {tid}"

        # Warmup
        tmpl.to_svg()

        times = []
        svg_len = 0
        for _ in range(iterations):
            t0 = time.perf_counter_ns()
            svg = tmpl.to_svg()
            t1 = time.perf_counter_ns()
            times.append((t1 - t0) / 1000.0)
            svg_len = len(svg.encode("utf-8"))

        times.sort()
        mean_us = statistics.mean(times)
        p50 = times[int(len(times) * 0.50)]
        p95 = times[int(len(times) * 0.95)]

        print(f"{tmpl.name[:35]:<35} | {tmpl.category[:16]:<16} | {svg_len:<12} | {mean_us:<10.2f} | {p50:<9.2f} | {p95:<9.2f}")

def benchmark_stamping(iterations=500):
    print("\n" + "=" * 80)
    print(f"4. BENCHMARK: Non-Destructive Molecule Stamping (N={iterations} stamps)")
    print("=" * 80)
    print(f"{'Template':<25} | {'Initial Atoms':<14} | {'Result Atoms':<13} | {'Mean (µs)':<10} | {'P50 (µs)':<9} | {'P95 (µs)':<9}")
    print("-" * 80)

    test_cases = [
        ("benzene", "Blank Canvas"),
        ("ferrocene", "Blank Canvas"),
        ("alanine", "Blank Canvas"),
        ("clipware_part_1/1", "Blank Canvas"),
        ("benzene", "Populated Canvas (50 atoms)"),
        ("ferrocene", "Populated Canvas (50 atoms)"),
    ]

    for tid, canvas_type in test_cases:
        tmpl = chemdraw.get_template(tid)

        times = []
        init_atoms = 0
        final_atoms = 0

        for _ in range(iterations):
            mol = chemdraw.Molecule()
            if "Populated" in canvas_type:
                for i in range(10):
                    mol.stamp_template("benzene", at=(float(i * 40), 100.0))
            init_atoms = mol.stamp_template("benzene", at=(-1000.0, -1000.0))["total_atoms"] - 3

            t0 = time.perf_counter_ns()
            res = mol.stamp_template(tid, at=(500.0, 500.0), angle=0.5, scale=1.2)
            t1 = time.perf_counter_ns()

            times.append((t1 - t0) / 1000.0)
            final_atoms = res["total_atoms"]

        times.sort()
        mean_us = statistics.mean(times)
        p50 = times[int(len(times) * 0.50)]
        p95 = times[int(len(times) * 0.95)]

        print(f"{tid:<25} | {init_atoms:<14} | {final_atoms:<13} | {mean_us:<10.2f} | {p50:<9.2f} | {p95:<9.2f}")

def stress_test_multi_stamping(count=50):
    print("\n" + "=" * 80)
    print(f"5. STRESS TEST: Sequential Assembly of {count} Distinct Templates")
    print("=" * 80)

    mol = chemdraw.Molecule()
    templates = chemdraw.list_templates()[:count]

    latencies = []
    t_start = time.perf_counter_ns()
    last_res = {}
    for idx, tmpl in enumerate(templates):
        x = float((idx % 10) * 80 + 100)
        y = float((idx // 10) * 80 + 100)
        tid = tmpl["id"] if isinstance(tmpl, dict) else tmpl.id
        t0 = time.perf_counter_ns()
        last_res = mol.stamp_template(tid, at=(x, y))
        t1 = time.perf_counter_ns()
        latencies.append((t1 - t0) / 1000.0)

    t_total_ms = (time.perf_counter_ns() - t_start) / 1_000_000.0

    print(f"Assembled {count} templates onto single canvas.")
    print(f"Final Counts: {last_res.get('total_atoms', 0)} atoms, {last_res.get('total_bonds', 0)} bonds, {last_res.get('total_shapes', 0)} shapes")
    print(f"Per-Stamp Latency: Mean = {statistics.mean(latencies):.2f} µs | P50 = {sorted(latencies)[int(len(latencies)*0.5)]:.2f} µs | P95 = {sorted(latencies)[int(len(latencies)*0.95)]:.2f} µs")
    print(f"Total Assembly Time: {t_total_ms:.2f} ms")
    print("=" * 80)

def main():
    print("ChemDraw-RS Native Templates Benchmark & Stress Verification")
    cats = chemdraw.list_template_categories()
    total_templates = len(chemdraw.list_templates())
    print(f"Environment: {len(cats)} authentic categories, {total_templates} native templates loaded.")

    benchmark_lookup()
    benchmark_search()
    benchmark_svg_rendering()
    benchmark_stamping()
    stress_test_multi_stamping()

if __name__ == "__main__":
    main()
