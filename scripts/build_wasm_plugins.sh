#!/bin/bash
set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(dirname "$SCRIPT_DIR")"
PLUGINS_SRC="$ROOT_DIR/plugins"
PLUGINS_OUT="$ROOT_DIR/plugins_wasm"

mkdir -p "$PLUGINS_OUT"

echo "=========================================="
echo "自动发现并编译 ChemDraw-RS 全部垂直特性插件 (Wasm 沙箱微内核)"
echo "=========================================="

for cargo_path in "$PLUGINS_SRC"/*/Cargo.toml; do
    [ -f "$cargo_path" ] || continue
    PLUGIN_DIR="$(dirname "$cargo_path")"
    PLUGIN_NAME="$(basename "$PLUGIN_DIR")"
    
    if [ "$PLUGIN_NAME" = "_template" ]; then
        continue
    fi
    
    echo "--> 正在编译特性插件 [$PLUGIN_NAME]..."
    cargo build --manifest-path "$cargo_path" --target wasm32-unknown-unknown --release
    
    find "$PLUGIN_DIR/target/wasm32-unknown-unknown/release" -maxdepth 1 -name "*.wasm" -exec cp {} "$PLUGINS_OUT/" \;
done

echo "=========================================="
echo "✅ 全部 Wasm 插件已同步至 $PLUGINS_OUT/:"
ls -lh "$PLUGINS_OUT"/*.wasm
