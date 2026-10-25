use bytemuck::{Pod, Zeroable};
use serde::{Deserialize, Serialize};

/// Uniforms buffer passed to the GPU shaders (32 bytes, 16-byte aligned).
#[repr(C)]
#[derive(Copy, Clone, Debug, Pod, Zeroable, Serialize, Deserialize)]
pub struct GpuUniforms {
    pub pan: [f32; 2],
    pub zoom: f32,
    pub aspect: f32,
    pub resolution: [f32; 2],
    pub grid_spacing: f32,
    pub _pad: f32,
}

impl Default for GpuUniforms {
    fn default() -> Self {
        Self {
            pan: [0.0, 0.0],
            zoom: 1.0,
            aspect: 1.0,
            resolution: [800.0, 600.0],
            grid_spacing: 30.0,
            _pad: 0.0,
        }
    }
}

/// Generic Node instance data sent to GPU (32 bytes, 16-byte aligned).
/// Used for billboard discs, atoms, beads, and control vertices.
#[repr(C)]
#[derive(Copy, Clone, Debug, Pod, Zeroable, Serialize, Deserialize)]
pub struct GpuAtom {
    pub pos: [f32; 2],     // World position (x, y)
    pub radius: f32,       // Pixel radius
    pub flags: u32,        // Bit 0: selected, Bit 1: hovered, Bit 2: custom/highlight
    pub color: [f32; 4],    // RGBA in [0.0, 1.0]
}

/// Generic Edge instance data sent to GPU (48 bytes, 16-byte aligned).
/// Used for stroked line segments, chemical bonds, biopolymer links, and vectors.
#[repr(C)]
#[derive(Copy, Clone, Debug, Pod, Zeroable, Serialize, Deserialize)]
pub struct GpuBond {
    pub p1: [f32; 2],       // Start node position (x, y)
    pub p2: [f32; 2],       // End node position (x, y)
    pub width: f32,        // Line stroke thickness (px)
    pub bond_type: u32,    // 1: single/solid, 2: double, 3: triple, 4: wedge/arrow, 5: hash/dashed, 6: aromatic
    pub flags: u32,        // Bit 0: selected, Bit 1: hovered
    pub _pad: f32,         // Padding to 16 bytes
    pub color: [f32; 4],    // RGBA
}

/// Generic CAD graph aliases
pub type GpuNode = GpuAtom;
pub type GpuEdge = GpuBond;

/// Unit vertex for instanced billboarding
#[repr(C)]
#[derive(Copy, Clone, Debug, Pod, Zeroable)]
pub struct Vertex {
    pub pos: [f32; 2],
}
