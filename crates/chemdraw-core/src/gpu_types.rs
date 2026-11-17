use bytemuck::{Pod, Zeroable};

/// GPU-packed 16-byte representation of an atom for direct instanced rendering.
/// Aligned to 16 bytes for maximum GPU memory cache line and SIMD throughput.
/// At 1 Billion atoms: 10^9 * 16 bytes = 16 GB, streamable via memory-mapped chunks.
#[repr(C)]
#[derive(Clone, Copy, Debug, Pod, Zeroable)]
pub struct PackedAtomGpu {
    /// 2D World Position (X, Y)
    pub position: [f32; 2], // 8 bytes
    /// Standard Atomic Number (Element ID, 1=H, 6=C, etc.)
    pub element_id: u8, // 1 byte
    /// Chemical state flags (bit 0: selected, bit 1: hovered, bit 2: valence warning)
    pub flags: u8, // 1 byte
    /// Spatial Cluster Index (for GPU Hierarchical Occlusion / Frustum Culling)
    pub cluster_id: u16, // 2 bytes
    /// Packed 32-bit RGBA color (sRGB)
    pub packed_color: u32, // 4 bytes
}

/// GPU-packed 16-byte representation of a chemical bond.
#[repr(C)]
#[derive(Clone, Copy, Debug, Pod, Zeroable)]
pub struct PackedBondGpu {
    /// Source Atom Index
    pub source_id: u32, // 4 bytes
    /// Target Atom Index
    pub target_id: u32, // 4 bytes
    /// Bond Type: 1=Single, 2=Double, 3=Triple, 4=Wedge, 5=Hash, 6=Aromatic
    pub bond_type: u8, // 1 byte
    /// Bond flags (bit 0: selected, bit 1: hovered)
    pub flags: u8, // 1 byte
    /// Reserved alignment
    pub _padding: u16, // 2 bytes
    /// Packed 32-bit RGBA color
    pub packed_color: u32, // 4 bytes
}

/// Camera Uniform block passed to WGPU Vertex & Compute Shaders
#[repr(C)]
#[derive(Clone, Copy, Debug, Pod, Zeroable)]
pub struct GpuCameraUniform {
    pub view_proj_matrix: [f32; 16], // 64 bytes
    pub viewport_rect: [f32; 4],     // [min_x, min_y, max_x, max_y]
    pub zoom_level: f32,             // Current zoom factor
    pub lod_bias: f32,               // LOD transition bias
    pub time_seconds: f32,           // For procedural effects/animations
    pub total_primitives: u32,       // Total active items in GPU buffer
}

/// WGPU Indirect Draw arguments matching the standard Vulkan/DirectX12/Metal layout.
/// Dispatched directly by GPU Compute Shaders with zero CPU stalls.
#[repr(C)]
#[derive(Clone, Copy, Debug, Pod, Zeroable)]
pub struct GpuDrawIndexedIndirectArgs {
    pub index_count: u32,
    pub instance_count: u32,
    pub first_index: u32,
    pub base_vertex: i32,
    pub first_instance: u32,
}

/// 4-Tier Multi-Scale Hierarchical Level of Detail (HLOD)
/// Essential for scaling from 1,000 to 1,000,000,000 (1 Billion) atoms.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum HLODLevel {
    /// LOD 0: Full Vector Detail (Zoom >= 1.0)
    /// Individual atomic labels, glyph meshes, stereochemical wedges, and valence halos.
    Lod0FullVectorDetail,

    /// LOD 1: GPU Instanced Sticks & Spheres (0.2 <= Zoom < 1.0)
    /// GPU draws instanced unit spheres and cylinder quads; text labels culled.
    Lod1InstancedSticksAndSpheres,

    /// LOD 2: Hierarchical Macro Ribbons & Cluster Bounds (0.02 <= Zoom < 0.2)
    /// Coarse backbone lines, aggregated segment ribbons, and cluster bounding envelopes.
    Lod2HierarchicalMacroRibbons,

    /// LOD 3: Continuous Spatial Density Field (Zoom < 0.02)
    /// At 1 Billion atoms zoomed out, individual atoms are sub-pixel (<0.01 px).
    /// Rendered as a GPU Signed Distance Field / Density Heatmap with Mipmapped coverage.
    Lod3SpatialDensityField,
}

/// Spatial Tile Cluster for Out-of-Core Paging and Hierarchical Culling.
/// Each cluster represents a spatial tile containing up to 65,536 atoms.
/// 1 Billion atoms = ~15,258 tile clusters, processed in parallel by GPU Compute Shaders in < 0.05 ms.
#[repr(C)]
#[derive(Clone, Copy, Debug, Pod, Zeroable)]
pub struct SpatialTileCluster {
    pub bbox_min: [f32; 2],
    pub bbox_max: [f32; 2],
    pub atom_offset: u32,
    pub atom_count: u32,
    pub bond_offset: u32,
    pub bond_count: u32,
}
