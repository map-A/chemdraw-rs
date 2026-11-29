#!/usr/bin/env python3
import os
import glob
import json
import time
from PIL import Image, ImageOps, ImageChops
import numpy as np
import xml.etree.ElementTree as ET

def to_white_bg(im):
    if im.mode in ('RGBA', 'LA') or (im.mode == 'P' and 'transparency' in im.info):
        im_rgba = im.convert('RGBA')
        alpha = im_rgba.split()[-1]
        bg = Image.new('RGB', im.size, (255, 255, 255))
        bg.paste(im_rgba, mask=alpha)
        return bg
    return im.convert('RGB')

def parse_cdxml_summary(cdxml_path):
    try:
        tree = ET.parse(cdxml_path)
        root = tree.getroot()
        # Count elements (top-level / visible)
        parent_map = {c: p for p in root.iter() for c in p}
        def has_ancestor_n(node):
            curr = parent_map.get(node)
            while curr is not None:
                if curr.tag == "n":
                    return True
                curr = parent_map.get(curr)
            return False

        visible_atoms = [n for n in root.iter("n") if not has_ancestor_n(n)]
        atom_ids = set(n.get("id") for n in visible_atoms)
        visible_bonds = [b for b in root.iter("b") if not has_ancestor_n(b) and b.get("B") in atom_ids and b.get("E") in atom_ids]
        texts = [t for t in root.iter("t") if not has_ancestor_n(t) and parent_map.get(t) is not None and parent_map.get(t).tag != "n"]
        arrows = [a for a in root.iter("arrow") if not has_ancestor_n(a)]
        shapes = [g for g in root.iter("graphic") if not has_ancestor_n(g) and not g.get("SupersededBy")]

        return {
            "atoms": len(visible_atoms),
            "bonds": len(visible_bonds),
            "arrows": len(arrows),
            "texts": len(texts),
            "shapes": len(shapes),
        }
    except Exception as e:
        return {"atoms": 0, "bonds": 0, "arrows": 0, "texts": 0, "shapes": 0, "error": str(e)}

def compute_diff(golden_path, rs_path, diff_path):
    im_gold_raw = Image.open(golden_path)
    im_rs_raw = Image.open(rs_path)

    im_gold = to_white_bg(im_gold_raw)
    im_rs = to_white_bg(im_rs_raw)

    gold_w, gold_h = im_gold.size
    rs_w, rs_h = im_rs.size

    # Target comparison width: 1200 px
    comp_w = 1200
    comp_h = max(200, int(round(comp_w * (gold_h / float(gold_w)))))

    im_gold_scaled = im_gold.resize((comp_w, comp_h), Image.Resampling.LANCZOS)
    im_rs_scaled = im_rs.resize((comp_w, comp_h), Image.Resampling.LANCZOS)

    arr_gold = np.array(im_gold_scaled, dtype=np.float32)
    arr_rs = np.array(im_rs_scaled, dtype=np.float32)

    diff = np.abs(arr_gold - arr_rs)
    mean_diff = float(np.mean(diff))
    max_diff = float(np.max(diff))
    similarity = max(0.0, 100.0 - (mean_diff / 255.0) * 100.0)

    # Discrepancy mask where RGB channels differ by more than threshold
    diff_magnitude = np.mean(diff, axis=2)
    diff_mask = diff_magnitude > 20.0
    diff_pixel_ratio = float(np.sum(diff_mask)) / float(diff_mask.size)

    # Create visual diff map:
    # Subdued grayscale background of golden, with differing pixels highlighted in fluorescent crimson
    gray = np.array(ImageOps.grayscale(im_gold_scaled), dtype=np.uint8)
    diff_map = np.stack([gray, gray, gray], axis=2) // 3 + 170

    # Highlight differences in bright coral/red
    diff_map[diff_mask] = [239, 68, 68]

    # Outline of major differences
    diff_img = Image.fromarray(diff_map.astype(np.uint8))
    diff_img.save(diff_path, format="PNG")

    return {
        "similarity": round(similarity, 2),
        "mean_diff": round(mean_diff, 2),
        "diff_pixel_pct": round(diff_pixel_ratio * 100.0, 2),
        "gold_size": [gold_w, gold_h],
        "rs_size": [rs_w, rs_h],
    }

def generate_html_report(results, report_path):
    avg_sim = sum(r["similarity"] for r in results) / max(len(results), 1)
    passed_count = sum(1 for r in results if r["similarity"] >= 80.0)

    cards_html = []
    for idx, r in enumerate(results, 1):
        name = r["name"]
        sim = r["similarity"]
        badge_cls = "badge-pass" if sim >= 85.0 else "badge-warn" if sim >= 70.0 else "badge-fail"
        badge_txt = f"{sim:.1f}% 匹配"
        counts = r["counts"]

        rel_gold = f"chemdraw/{name}.png"
        rel_rs = f"chemdraw_rs/{name}.png"
        rel_diff = f"diff/{name}_diff.png"

        cards_html.append(f"""
        <div class="test-card" id="card-{idx}">
            <div class="card-header">
                <div class="title-row">
                    <span class="index">#{idx:02d}</span>
                    <span class="sample-name">{name}</span>
                    <span class="badge {badge_cls}">{badge_txt}</span>
                </div>
                <div class="meta-row">
                    <span class="meta-tag">原子: {counts.get('atoms', 0)}</span>
                    <span class="meta-tag">化学键: {counts.get('bonds', 0)}</span>
                    <span class="meta-tag">反应箭头: {counts.get('arrows', 0)}</span>
                    <span class="meta-tag">文本标注: {counts.get('texts', 0)}</span>
                    <span class="meta-tag">几何图形: {counts.get('shapes', 0)}</span>
                    <span class="meta-tag size-tag">原版: {r['gold_size'][0]}×{r['gold_size'][1]}</span>
                    <span class="meta-tag size-tag">RS: {r['rs_size'][0]}×{r['rs_size'][1]}</span>
                </div>
            </div>
            <div class="card-body">
                <div class="view-column">
                    <div class="view-title">ChemDraw 官方 Golden</div>
                    <div class="img-wrap" onclick="openModal('{name}', '{rel_gold}', '{rel_rs}', '{rel_diff}')">
                        <img src="{rel_gold}" alt="ChemDraw Golden" loading="lazy" />
                    </div>
                </div>
                <div class="view-column">
                    <div class="view-title">ChemDraw-RS 实际导出</div>
                    <div class="img-wrap" onclick="openModal('{name}', '{rel_gold}', '{rel_rs}', '{rel_diff}')">
                        <img src="{rel_rs}" alt="ChemDraw-RS" loading="lazy" />
                    </div>
                </div>
                <div class="view-column">
                    <div class="view-title">差异热力图 (红色为偏差)</div>
                    <div class="img-wrap" onclick="openModal('{name}', '{rel_gold}', '{rel_rs}', '{rel_diff}')">
                        <img src="{rel_diff}" alt="Diff Overlay" loading="lazy" />
                    </div>
                </div>
            </div>
        </div>
        """)

    html = f"""<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ChemDraw-RS vs ChemDraw 官方 36 款图例 Golden 回归测试报告</title>
    <style>
        :root {{
            --bg-main: #090d16;
            --bg-card: #111827;
            --bg-card-hover: #172033;
            --border-color: #1f293d;
            --text-main: #f1f5f9;
            --text-sub: #94a3b8;
            --accent-blue: #38bdf8;
            --accent-green: #22c55e;
            --accent-amber: #f59e0b;
            --accent-red: #ef4444;
        }}
        * {{ box-sizing: border-box; margin: 0; padding: 0; }}
        body {{
            background: var(--bg-main);
            color: var(--text-main);
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            padding: 32px 24px;
            line-height: 1.5;
        }}
        .header {{
            max-width: 1400px;
            margin: 0 auto 32px;
            display: flex;
            justify-content: space-between;
            align-items: flex-end;
            border-bottom: 1px solid var(--border-color);
            padding-bottom: 24px;
        }}
        .header h1 {{
            font-size: 26px;
            font-weight: 700;
            letter-spacing: -0.5px;
            margin-bottom: 6px;
        }}
        .header p {{
            color: var(--text-sub);
            font-size: 14px;
        }}
        .stats-grid {{
            display: flex;
            gap: 16px;
        }}
        .stat-card {{
            background: var(--bg-card);
            border: 1px solid var(--border-color);
            border-radius: 10px;
            padding: 12px 20px;
            text-align: right;
        }}
        .stat-num {{
            font-size: 24px;
            font-weight: 700;
            color: var(--accent-blue);
        }}
        .stat-label {{
            font-size: 12px;
            color: var(--text-sub);
            text-transform: uppercase;
        }}
        .container {{
            max-width: 1400px;
            margin: 0 auto;
            display: flex;
            flex-direction: column;
            gap: 24px;
        }}
        .test-card {{
            background: var(--bg-card);
            border: 1px solid var(--border-color);
            border-radius: 12px;
            overflow: hidden;
            transition: border-color 0.2s, background 0.2s;
        }}
        .test-card:hover {{
            background: var(--bg-card-hover);
            border-color: #334155;
        }}
        .card-header {{
            padding: 16px 20px;
            border-bottom: 1px solid var(--border-color);
            background: rgba(255, 255, 255, 0.015);
        }}
        .title-row {{
            display: flex;
            align-items: center;
            gap: 12px;
            margin-bottom: 8px;
        }}
        .index {{
            font-family: monospace;
            font-size: 14px;
            color: var(--accent-blue);
            font-weight: 600;
        }}
        .sample-name {{
            font-size: 17px;
            font-weight: 600;
        }}
        .badge {{
            font-size: 12px;
            font-weight: 600;
            padding: 2px 10px;
            border-radius: 9999px;
            margin-left: auto;
        }}
        .badge-pass {{ background: rgba(34, 197, 94, 0.15); color: var(--accent-green); border: 1px solid rgba(34, 197, 94, 0.3); }}
        .badge-warn {{ background: rgba(245, 158, 11, 0.15); color: var(--accent-amber); border: 1px solid rgba(245, 158, 11, 0.3); }}
        .badge-fail {{ background: rgba(239, 68, 68, 0.15); color: var(--accent-red); border: 1px solid rgba(239, 68, 68, 0.3); }}
        .meta-row {{
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
        }}
        .meta-tag {{
            font-size: 11px;
            background: #1e293b;
            color: #cbd5e1;
            padding: 2px 8px;
            border-radius: 4px;
        }}
        .size-tag {{
            color: #94a3b8;
            background: #0f172a;
        }}
        .card-body {{
            display: grid;
            grid-template-columns: 1fr 1fr 1fr;
            gap: 16px;
            padding: 16px;
        }}
        .view-column {{
            display: flex;
            flex-direction: column;
            gap: 8px;
        }}
        .view-title {{
            font-size: 12px;
            color: var(--text-sub);
            font-weight: 500;
            text-align: center;
        }}
        .img-wrap {{
            background: #ffffff;
            border-radius: 8px;
            border: 1px solid #334155;
            height: 280px;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: hidden;
            cursor: pointer;
            position: relative;
        }}
        .img-wrap img {{
            max-width: 96%;
            max-height: 96%;
            object-fit: contain;
            transition: transform 0.2s;
        }}
        .img-wrap:hover img {{
            transform: scale(1.03);
        }}

        /* Modal */
        .modal {{
            display: none;
            position: fixed;
            top: 0; left: 0; width: 100vw; height: 100vh;
            background: rgba(0, 0, 0, 0.85);
            backdrop-filter: blur(8px);
            z-index: 1000;
            flex-direction: column;
            padding: 24px;
        }}
        .modal-header {{
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 16px;
        }}
        .modal-title {{
            font-size: 20px;
            font-weight: 600;
        }}
        .modal-close {{
            background: none;
            border: 1px solid #475569;
            color: #fff;
            padding: 6px 16px;
            border-radius: 6px;
            cursor: pointer;
            font-size: 14px;
        }}
        .modal-close:hover {{ background: #334155; }}
        .modal-grid {{
            display: grid;
            grid-template-columns: 1fr 1fr 1fr;
            gap: 20px;
            flex: 1;
            overflow: hidden;
        }}
        .modal-cell {{
            background: #ffffff;
            border-radius: 8px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            overflow: hidden;
            position: relative;
        }}
        .modal-cell img {{
            max-width: 95%;
            max-height: 95%;
            object-fit: contain;
        }}
        .modal-tag {{
            position: absolute;
            top: 10px;
            left: 10px;
            background: rgba(0,0,0,0.75);
            color: #fff;
            padding: 4px 10px;
            border-radius: 4px;
            font-size: 12px;
        }}
    </style>
</head>
<body>
    <div class="header">
        <div>
            <h1>ChemDraw 官方 36 款图例 Golden 视觉回归测试报告</h1>
            <p>基于原版 ChemDraw 21+ 官方导出作为 Golden 黄金基准，自动度量结构与像素保真度</p>
        </div>
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-num">{len(results)}</div>
                <div class="stat-label">测试样本总数</div>
            </div>
            <div class="stat-card">
                <div class="stat-num">{avg_sim:.1f}%</div>
                <div class="stat-label">平均图像相似度</div>
            </div>
            <div class="stat-card">
                <div class="stat-num">{passed_count} / {len(results)}</div>
                <div class="stat-label">达标数 (&gt;80%)</div>
            </div>
        </div>
    </div>

    <div class="container">
        {"".join(cards_html)}
    </div>

    <div class="modal" id="modal" onclick="closeModal(event)">
        <div class="modal-header">
            <div class="modal-title" id="modal-title">对比详情</div>
            <button class="modal-close" onclick="closeModalDirect()">关闭 (Esc)</button>
        </div>
        <div class="modal-grid" onclick="event.stopPropagation()">
            <div class="modal-cell">
                <span class="modal-tag">ChemDraw 官方 Golden</span>
                <img id="m-gold" src="" />
            </div>
            <div class="modal-cell">
                <span class="modal-tag">ChemDraw-RS 实际导出</span>
                <img id="m-rs" src="" />
            </div>
            <div class="modal-cell">
                <span class="modal-tag">Diff 差异热力图</span>
                <img id="m-diff" src="" />
            </div>
        </div>
    </div>

    <script>
        function openModal(title, gold, rs, diff) {{
            document.getElementById('modal-title').innerText = title;
            document.getElementById('m-gold').src = gold;
            document.getElementById('m-rs').src = rs;
            document.getElementById('m-diff').src = diff;
            document.getElementById('modal').style.display = 'flex';
        }}
        function closeModalDirect() {{
            document.getElementById('modal').style.display = 'none';
        }}
        function closeModal(e) {{
            if (e.target.id === 'modal') {{
                closeModalDirect();
            }}
        }}
        document.addEventListener('keydown', (e) => {{
            if (e.key === 'Escape') closeModalDirect();
        }});
    </script>
</body>
</html>
"""
    with open(report_path, "w", encoding="utf-8") as f:
        f.write(html)

def main():
    import argparse
    parser = argparse.ArgumentParser(description="ChemDraw-RS Golden Visual Regression Suite")
    parser.add_argument("--update-baseline", action="store_true", help="Update the baseline similarity watermark json")
    parser.add_argument("--check-baseline", action="store_true", help="Enforce the ratchet gate: fail if any sample regresses below baseline")
    parser.add_argument("--tolerance", type=float, default=0.2, help="Allowed regression tolerance in percentage points (default: 0.2 percent)")
    args = parser.parse_args()

    root_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
    samples_dir = os.path.join(root_dir, "samples")
    gold_dir = os.path.join(root_dir, "tests", "golden", "chemdraw")
    rs_dir = os.path.join(root_dir, "tests", "golden", "chemdraw_rs")
    diff_dir = os.path.join(root_dir, "tests", "golden", "diff")
    report_path = os.path.join(root_dir, "tests", "golden", "golden_diff_report.html")
    baseline_path = os.path.join(root_dir, "tests", "golden", "baseline.json")

    os.makedirs(diff_dir, exist_ok=True)

    gold_files = sorted(glob.glob(os.path.join(gold_dir, "*.png")))
    print(f"Running Golden visual regression suite across {len(gold_files)} samples...")

    results = []

    for i, gold_path in enumerate(gold_files, 1):
        name = os.path.splitext(os.path.basename(gold_path))[0]
        rs_path = os.path.join(rs_dir, f"{name}.png")
        diff_path = os.path.join(diff_dir, f"{name}_diff.png")
        cdxml_path = os.path.join(samples_dir, f"{name}.cdxml")

        if not os.path.exists(rs_path):
            print(f"[{i:02d}/36] ⚠️ Missing RS export for: {name}")
            continue

        counts = parse_cdxml_summary(cdxml_path) if os.path.exists(cdxml_path) else {}
        diff_metrics = compute_diff(gold_path, rs_path, diff_path)

        res = {
            "name": name,
            "counts": counts,
            **diff_metrics
        }
        results.append(res)
        print(f"[{i:02d}/36] {name:35s}: 匹配度={diff_metrics['similarity']}% (差异像素={diff_metrics['diff_pixel_pct']}%)")

    # Sort results by similarity descending
    generate_html_report(results, report_path)

    print("\n" + "="*60)
    avg = sum(r['similarity'] for r in results) / max(len(results), 1)
    passed = sum(1 for r in results if r['similarity'] >= 80.0)
    print(f"🎉 Regression Test Finished!")
    print(f"📊 平均图像相似度: {avg:.2f}% | 达标 (>=80%): {passed}/{len(results)}")
    print(f"📑 交互式诊断报告已生成: {report_path}")

    current_watermarks = {r['name']: r['similarity'] for r in results}

    # 1. Update Baseline mode
    if args.update_baseline:
        existing_baseline = {}
        if os.path.exists(baseline_path):
            try:
                with open(baseline_path, "r", encoding="utf-8") as f:
                    existing_baseline = json.load(f).get("watermarks", {})
            except Exception:
                pass

        # Force update all samples to current reality when explicitly running --update-baseline
        updated_watermarks = current_watermarks.copy()

        baseline_payload = {
            "version": "1.0.0",
            "updated_at": time.strftime("%Y-%m-%d %H:%M:%S"),
            "average_similarity": avg,
            "sample_count": len(updated_watermarks),
            "watermarks": updated_watermarks
        }
        with open(baseline_path, "w", encoding="utf-8") as f:
            json.dump(baseline_payload, f, indent=2, ensure_ascii=False)
        print(f"✅ Baseline watermark successfully saved to: {baseline_path}")
        return

    # 2. Check Baseline mode (Ratchet Gate)
    if args.check_baseline:
        if not os.path.exists(baseline_path):
            print(f"⚠️ Warning: baseline.json not found at {baseline_path}. Run with --update-baseline first.")
            return

        with open(baseline_path, "r", encoding="utf-8") as f:
            baseline_data = json.load(f)
        baseline_watermarks = baseline_data.get("watermarks", {})

        regressions = []
        improvements = []

        for name, current_sim in current_watermarks.items():
            base_sim = baseline_watermarks.get(name)
            if base_sim is None:
                continue
            delta = current_sim - base_sim
            if delta < -args.tolerance:
                regressions.append((name, base_sim, current_sim, delta))
            elif delta > 0.05:
                improvements.append((name, base_sim, current_sim, delta))

        print("\n" + "="*60)
        print("🛡️  RATCHET GATE / WATERMARK INSPECTION")
        print("="*60)

        if improvements:
            print(f"📈 检测到 {len(improvements)} 项渲染精度显著提升:")
            for name, base_sim, curr_sim, delta in improvements:
                print(f"  ▲ {name:32s}: {base_sim:.2f}% -> {curr_sim:.2f}% (+{delta:.2f}%)")

        if regressions:
            print(f"\n❌ 检测到 {len(regressions)} 项图纸渲染发生倒退 (低于水位线):")
            for name, base_sim, curr_sim, delta in regressions:
                print(f"  ▼ {name:32s}: baseline={base_sim:.2f}% -> 当前={curr_sim:.2f}% (倒退 {delta:.2f}%)")
            print(f"\n❌ 门禁未通过！渲染质量发生倒退，提交被阻断。")
            import sys
            sys.exit(1)
        else:
            print("✅ 门禁通过！无任何样本发生渲染倒退，达标符合“只进不退”水位线。")
if __name__ == "__main__": main()
