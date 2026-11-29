#!/usr/bin/env bash
set -e

PLUGIN_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DIST_DIR="$PLUGIN_DIR/dist"
PKG_NAME="chemdraw_chemscript.cdxpkg"

echo "=== [ChemDraw-RS] Building Standalone Python ChemScript Plugin Package ==="
echo "Target Directory: $PLUGIN_DIR"

mkdir -p "$DIST_DIR"
rm -f "$DIST_DIR/$PKG_NAME"

# Check required files
if [ ! -f "$PLUGIN_DIR/plugin.json" ]; then
    echo "Error: plugin.json not found in $PLUGIN_DIR"
    exit 1
fi

echo "Packaging plugin assets into $PKG_NAME..."
cd "$PLUGIN_DIR"

# Zip plugin.json, README.md, package.json, docs/, and src/ recursively
zip -r "$DIST_DIR/$PKG_NAME" plugin.json package.json README.md docs/ src/ -x "*.DS_Store" "*node_modules*"

echo ""
echo "✓ Successfully built plugin distribution package:"
echo "  Path: $DIST_DIR/$PKG_NAME"
echo "  Size: $(du -h "$DIST_DIR/$PKG_NAME" | cut -f1)"
echo "You can import this .cdxpkg file directly via ChemDraw-RS [插件 -> 插件市场与安装 -> 导入本地插件]!"
