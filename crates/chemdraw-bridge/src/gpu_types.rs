use bytemuck::{Pod, Zeroable};

/// GPU-packed 16-byte representation of an atom for direct instanced rendering.
#[repr(C)]
#[derive(Clone, Copy, Debug, Pod, Zeroable)]
pub struct PackedAtomGpu {
    /// 2D World Position (X, Y)
    pub position: [f32; 2],
    /// Standard Atomic Number (Element ID, 1=H, 6=C, etc.)
    pub element_id: u8,
    /// Chemical state flags (bit 0: selected, bit 1: hovered, bit 2: valence warning)
    pub flags: u8,
    /// Spatial Cluster Index (for GPU Hierarchical Occlusion / Frustum Culling)
    pub cluster_id: u16,
    /// Packed 32-bit RGBA color (sRGB)
    pub packed_color: u32,
}

/// GPU-packed 16-byte representation of a chemical bond.
#[repr(C)]
#[derive(Clone, Copy, Debug, Pod, Zeroable)]
pub struct PackedBondGpu {
    /// Source Atom Index
    pub source_id: u32,
    /// Target Atom Index
    pub target_id: u32,
    /// Bond Type: 1=Single, 2=Double, 3=Triple, 4=Wedge, 5=Hash, 6=Aromatic
    pub bond_type: u8,
    /// Bond flags (bit 0: selected, bit 1: hovered)
    pub flags: u8,
    /// Reserved alignment
    pub _padding: u16,
    /// Packed 32-bit RGBA color
    pub packed_color: u32,
}

/// Camera Uniform block passed to WGPU Vertex & Compute Shaders
#[repr(C)]
#[derive(Clone, Copy, Debug, Pod, Zeroable)]
pub struct GpuCameraUniform {
    pub view_proj_matrix: [f32; 16],
    pub viewport_rect: [f32; 4],
    pub zoom_level: f32,
    pub lod_bias: f32,
    pub time_seconds: f32,
    pub total_primitives: u32,
}

/// WGPU Indirect Draw arguments matching the standard Vulkan/DirectX12/Metal layout.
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
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum HLODLevel {
    Lod0FullVectorDetail,
    Lod1InstancedSticksAndSpheres,
    Lod2HierarchicalMacroRibbons,
    Lod3SpatialDensityField,
}

/// Spatial Tile Cluster for Out-of-Core Paging and Hierarchical Culling.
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
