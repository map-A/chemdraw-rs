#!/usr/bin/env python3
"""
ChemDraw-RS i18n Guard Script
Scans frontend/src for unlocalized Chinese (CJK) strings in executable code / TSX literals.
Comments (// and /* */) are allowed to contain Chinese.
"""

import os
import re
import sys

CJK_PATTERN = re.compile(r'[\u4e00-\u9fa5]')

EXCLUDE_DIRS = {'node_modules', 'dist', 'locales', '.git', 'standalone_plugins'}
EXCLUDE_FILES = {'chemicalSamples.ts'}  # Sample molecules can have custom sample descriptions

def strip_comments(text: str) -> str:
    # Preserve newlines while stripping block comments
    def replacer(match):
        s = match.group(0)
        if s.startswith('/'):
            return '\n' * s.count('\n')
        return s
    
    pattern = re.compile(
        r'//.*?$|/\*[\s\S]*?\*/|\'(?:\\.|[^\\\'])*\'|"(?:\\.|[^\\"])*"',
        re.DOTALL | re.MULTILINE
    )
    # We want to remove comments but inspect string literals
    # So simple approach: remove block comments and single line comments first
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
        
        # Check single line comment
        idx_block = line.find('/*')
        idx_line = line.find('//')
        
        # Handle simple comment cases
        if idx_line != -1 and (idx_block == -1 or idx_line < idx_block):
            cleaned_lines.append(line[:idx_line])
        elif idx_block != -1:
            if '*/' in line[idx_block+2:]:
                # Single-line block comment
                cleaned = line[:idx_block] + line[line.find('*/', idx_block+2)+2:]
                cleaned_lines.append(cleaned)
            else:
                in_block = True
                cleaned_lines.append(line[:idx_block])
        else:
            cleaned_lines.append(line)
            
    return '\n'.join(cleaned_lines)

def main():
    root_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'src'))
    violations = []

    for dirpath, dirnames, filenames in os.walk(root_dir):
        dirnames[:] = [d for d in dirnames if d not in EXCLUDE_DIRS]
        for f in filenames:
            if not f.endswith(('.ts', '.tsx')):
                continue
            if f in EXCLUDE_FILES:
                continue
            
            file_path = os.path.join(dirpath, f)
            rel_path = os.path.relpath(file_path, root_dir)
            
            with open(file_path, 'r', encoding='utf-8', errors='ignore') as fp:
                raw_code = fp.read()
                
            code_without_comments = strip_comments(raw_code)
            for idx, line in enumerate(code_without_comments.splitlines(), 1):
                if CJK_PATTERN.search(line):
                    violations.append((rel_path, idx, line.strip()))

    if violations:
        print(f"⚠️  Found {len(violations)} unlocalized Chinese code occurrences in frontend/src:\n")
        current_file = None
        for path, line_no, content in violations[:50]:
            if path != current_file:
                print(f"\n📂 {path}:")
                current_file = path
            print(f"  Line {line_no:4d}: {content[:100]}")
        
        if len(violations) > 50:
            print(f"\n... and {len(violations) - 50} more. Run 'pnpm lint:i18n' to inspect all.")
        sys.exit(1)
    else:
        print("✅ i18n Guard: No unlocalized Chinese strings found in frontend/src code (comments allowed)!")
        sys.exit(0)

if __name__ == '__main__':
    main()
