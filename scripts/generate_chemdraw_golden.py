#!/usr/bin/env python3
import os
import glob
import subprocess
import time

def main():
    root_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
    samples_dir = os.path.join(root_dir, "samples")
    out_dir = os.path.join(root_dir, "tests", "golden", "chemdraw")
    os.makedirs(out_dir, exist_ok=True)

    cdxml_files = sorted(glob.glob(os.path.join(samples_dir, "*.cdxml")))
    print(f"Found {len(cdxml_files)} sample files to export from ChemDraw.")

    success_count = 0
    failed = []

    for i, cdxml_path in enumerate(cdxml_files, 1):
        base_name = os.path.splitext(os.path.basename(cdxml_path))[0]
        out_png = os.path.join(out_dir, f"{base_name}.png")

        # Skip if already exists and non-empty
        if os.path.exists(out_png) and os.path.getsize(out_png) > 1024:
            print(f"[{i}/{len(cdxml_files)}] Skipped (already exists): {base_name}.png")
            success_count += 1
            continue

        print(f"[{i}/{len(cdxml_files)}] Exporting via ChemDraw: {base_name}...", end="", flush=True)
        start_t = time.time()

        applescript = f'''
tell application "ChemDraw"
    try
        set theDoc to open POSIX file "{cdxml_path}"
        save theDoc in POSIX file "{out_png}" as "PNG"
        close theDoc saving no
    on error errMsg
        try
            close every document saving no
        end try
        error errMsg
    end try
end tell
'''
        proc = subprocess.run(["osascript", "-e", applescript], capture_output=True, text=True)
        dur = time.time() - start_t

        if proc.returncode == 0 and os.path.exists(out_png) and os.path.getsize(out_png) > 0:
            sz_kb = os.path.getsize(out_png) / 1024.0
            print(f" OK ({sz_kb:.1f} KB, {dur:.1f}s)")
            success_count += 1
        else:
            print(f" FAILED! Error: {proc.stderr.strip()}")
            failed.append((base_name, proc.stderr.strip()))

    # Quit ChemDraw
    subprocess.run(["osascript", "-e", 'tell application "ChemDraw" to quit saving no'], capture_output=True)

    print("\n" + "="*50)
    print(f"Summary: {success_count}/{len(cdxml_files)} exported successfully.")
    if failed:
        print(f"Failed {len(failed)} files:")
        for name, err in failed:
            print(f"  - {name}: {err}")

if __name__ == "__main__":
    main()
