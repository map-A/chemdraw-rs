#!/usr/bin/env python3
"""
ChemDraw-RS i18n Guard Script
1. Scans frontend/src and plugins/*/ui for unlocalized Chinese (CJK) strings in executable TS/TSX code.
   Comments (// and /* */) are allowed to contain Chinese.
2. Verifies 1:1 key parity, zero duplicate keys, and matching {placeholder} sets between zhCN.ts and enUS.ts.
"""

import os
import re
import sys

CJK_PATTERN = re.compile(r'[\u4e00-\u9fa5]')
PLACEHOLDER_PATTERN = re.compile(r'\{([A-Za-z0-9_]+)\}')
LOCALE_ENTRY_PATTERN = re.compile(
    r"""^\s*(?:'([^']+)'|"([^"]+)")\s*:\s*(?:'((?:\\.|[^'\\])*)'|"((?:\\.|[^"\\])*)"|`((?:\\.|[^`\\])*)`)\s*,?""",
    re.MULTILINE,
)

EXCLUDE_DIRS = {'node_modules', 'dist', 'locales', '.git', 'standalone_plugins', 'target'}
EXCLUDE_FILES = {'chemicalSamples.ts'}  # Sample molecules can have custom sample descriptions


def strip_comments(text: str) -> str:
    lines = text.splitlines()
    cleaned_lines = []
    in_block = False
    for line in lines:
        if in_block:
            if '*/' in line:
                in_block = False
                cleaned_lines.append(line.split('*/', 1)[1])
            else:
                cleaned_lines.append('')
            continue

        idx_block = line.find('/*')
        idx_line = line.find('//')

        if idx_line != -1 and (idx_block == -1 or idx_line < idx_block):
            cleaned_lines.append(line[:idx_line])
        elif idx_block != -1:
            if '*/' in line[idx_block + 2:]:
                cleaned = line[:idx_block] + line[line.find('*/', idx_block + 2) + 2:]
                cleaned_lines.append(cleaned)
            else:
                in_block = True
                cleaned_lines.append(line[:idx_block])
        else:
            cleaned_lines.append(line)

    return '\n'.join(cleaned_lines)


def parse_locale(path: str):
    with open(path, 'r', encoding='utf-8') as fp:
        content = fp.read()
    entries = {}
    dups = []
    for m in LOCALE_ENTRY_PATTERN.finditer(content):
        k = m.group(1) or m.group(2)
        v = m.group(3) if m.group(3) is not None else (m.group(4) if m.group(4) is not None else m.group(5))
        if k in entries:
            dups.append(k)
        entries[k] = v
    return entries, dups


def scan_dir(scan_root: str, repo_root: str) -> list:
    violations = []
    if not os.path.isdir(scan_root):
        return violations
    for dirpath, dirnames, filenames in os.walk(scan_root):
        dirnames[:] = [d for d in dirnames if d not in EXCLUDE_DIRS]
        for f in filenames:
            if not f.endswith(('.ts', '.tsx')):
                continue
            if f in EXCLUDE_FILES:
                continue
            file_path = os.path.join(dirpath, f)
            rel_path = os.path.relpath(file_path, repo_root)
            with open(file_path, 'r', encoding='utf-8', errors='ignore') as fp:
                raw_code = fp.read()
            code_without_comments = strip_comments(raw_code)
            for idx, line in enumerate(code_without_comments.splitlines(), 1):
                if CJK_PATTERN.search(line):
                    violations.append((rel_path, idx, line.strip()))
    return violations


def main():
    script_dir = os.path.dirname(os.path.abspath(__file__))
    frontend_dir = os.path.abspath(os.path.join(script_dir, '..'))
    repo_root = os.path.abspath(os.path.join(frontend_dir, '..'))
    src_dir = os.path.join(frontend_dir, 'src')
    plugins_dir = os.path.join(repo_root, 'plugins')

    violations = scan_dir(src_dir, repo_root) + scan_dir(plugins_dir, repo_root)

    zh_path = os.path.join(src_dir, 'i18n', 'locales', 'zhCN.ts')
    en_path = os.path.join(src_dir, 'i18n', 'locales', 'enUS.ts')
    zh, zh_dups = parse_locale(zh_path)
    en, en_dups = parse_locale(en_path)

    missing_in_en = sorted(set(zh.keys()) - set(en.keys()))
    missing_in_zh = sorted(set(en.keys()) - set(zh.keys()))
    placeholder_errors = []
    cjk_in_en = []

    for k in sorted(set(zh.keys()) & set(en.keys())):
        zp = set(PLACEHOLDER_PATTERN.findall(zh[k]))
        ep = set(PLACEHOLDER_PATTERN.findall(en[k]))
        if zp != ep:
            placeholder_errors.append((k, sorted(zp), sorted(ep)))
        if k != 'settings.lang_zh' and CJK_PATTERN.search(en[k]):
            cjk_in_en.append(k)

    has_error = False

    if violations:
        has_error = True
        print(f"⚠️  Found {len(violations)} unlocalized Chinese occurrences in frontend/src & plugins:\n")
        current_file = None
        for path, line_no, content in violations[:50]:
            if path != current_file:
                print(f"\n📂 {path}:")
                current_file = path
            print(f"  Line {line_no:4d}: {content[:100]}")
        if len(violations) > 50:
            print(f"\n... and {len(violations) - 50} more.")

    if zh_dups or en_dups:
        has_error = True
        print(f"⚠️  Duplicate locale keys: zhCN={zh_dups[:10]}, enUS={en_dups[:10]}")

    if missing_in_en or missing_in_zh:
        has_error = True
        print(f"⚠️  Locale key mismatch: missing_in_en={len(missing_in_en)}, missing_in_zh={len(missing_in_zh)}")
        if missing_in_en:
            print("  Missing in enUS:", missing_in_en[:15])
        if missing_in_zh:
            print("  Missing in zhCN:", missing_in_zh[:15])

    if placeholder_errors:
        has_error = True
        print(f"⚠️  Placeholder mismatch in {len(placeholder_errors)} keys:")
        for k, zp, ep in placeholder_errors[:15]:
            print(f"  {k}: zh={zp} vs en={ep}")

    if cjk_in_en:
        has_error = True
        print(f"⚠️  Unexpected CJK characters in enUS.ts ({len(cjk_in_en)} keys): {cjk_in_en[:15]}")

    if has_error:
        sys.exit(1)

    print(
        f"✅ i18n Guard PASS: 0 unlocalized CJK strings in frontend/src & plugins, "
        f"{len(zh)} aligned zhCN/enUS keys, 0 placeholder mismatches!"
    )
    sys.exit(0)


if __name__ == '__main__':
    main()
