#!/bin/bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "${SCRIPT_DIR}/.." && pwd)"
OUT_DIR="${ROOT_DIR}/frontend/src/canvas/wgpu/wasm"

echo "=== Building crates/chem-render WebGPU engine to Wasm ==="
cargo build --manifest-path "${ROOT_DIR}/crates/chem-render/Cargo.toml" --target wasm32-unknown-unknown --release

echo "=== Running wasm-bindgen ==="
mkdir -p "${OUT_DIR}"
wasm-bindgen --target web \
  --out-dir "${OUT_DIR}" \
  "${ROOT_DIR}/crates/chem-render/target/wasm32-unknown-unknown/release/chem_render.wasm"

echo "=== Build complete! Output placed in: ${OUT_DIR} ==="
