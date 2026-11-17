pub const UNIFORMS_WGSL: &str = r#"
struct Uniforms {
    pan: vec2<f32>,
    zoom: f32,
    aspect: f32,
    resolution: vec2<f32>,
    grid_spacing: f32,
    _pad: f32,
};

@group(0) @binding(0) var<uniform> uniforms: Uniforms;

fn world_to_ndc(world_pos: vec2<f32>) -> vec4<f32> {
    let screen = world_pos * uniforms.zoom + uniforms.pan;
    let ndc_x = (screen.x / uniforms.resolution.x) * 2.0 - 1.0;
    let ndc_y = 1.0 - (screen.y / uniforms.resolution.y) * 2.0;
    return vec4<f32>(ndc_x, ndc_y, 0.0, 1.0);
}
"#;

pub const GRID_WGSL: &str = r#"
struct Uniforms {
    pan: vec2<f32>,
    zoom: f32,
    aspect: f32,
    resolution: vec2<f32>,
    grid_spacing: f32,
    _pad: f32,
};

@group(0) @binding(0) var<uniform> uniforms: Uniforms;

struct VertexOutput {
    @builtin(position) position: vec4<f32>,
    @location(0) uv: vec2<f32>,
};

@vertex
fn vs_main(@builtin(vertex_index) in_vertex_index: u32) -> VertexOutput {
    var pos = array<vec2<f32>, 6>(
        vec2<f32>(-1.0, -1.0),
        vec2<f32>( 1.0, -1.0),
        vec2<f32>(-1.0,  1.0),
        vec2<f32>(-1.0,  1.0),
        vec2<f32>( 1.0, -1.0),
        vec2<f32>( 1.0,  1.0)
    );

    var out: VertexOutput;
    out.position = vec4<f32>(pos[in_vertex_index], 0.0, 1.0);
    out.uv = (pos[in_vertex_index] + 1.0) * 0.5;
    return out;
}

@fragment
fn fs_main(in: VertexOutput) -> @location(0) vec4<f32> {
    let pixel_coord = in.uv * uniforms.resolution;
    let world_x = (pixel_coord.x - uniforms.pan.x) / uniforms.zoom;
    let world_y = (pixel_coord.y - uniforms.pan.y) / uniforms.zoom;

    let spacing = uniforms.grid_spacing;
    let gx = abs(fract(world_x / spacing + 0.5) - 0.5) * spacing * uniforms.zoom;
    let gy = abs(fract(world_y / spacing + 0.5) - 0.5) * spacing * uniforms.zoom;
    let dist = sqrt(gx * gx + gy * gy);

    let bg_color = vec4<f32>(1.0, 1.0, 1.0, 1.0);
    let dot_color = vec4<f32>(0.80, 0.84, 0.90, 1.0);

    let dot_radius = 1.1;
    let alpha = smoothstep(dot_radius + 0.5, dot_radius - 0.5, dist);

    return mix(bg_color, dot_color, alpha * 0.85);
}
"#;

pub const BOND_WGSL: &str = r#"
struct Uniforms {
    pan: vec2<f32>,
    zoom: f32,
    aspect: f32,
    resolution: vec2<f32>,
    grid_spacing: f32,
    _pad: f32,
};

@group(0) @binding(0) var<uniform> uniforms: Uniforms;

fn world_to_ndc(world_pos: vec2<f32>) -> vec4<f32> {
    let screen = world_pos * uniforms.zoom + uniforms.pan;
    let ndc_x = (screen.x / uniforms.resolution.x) * 2.0 - 1.0;
    let ndc_y = 1.0 - (screen.y / uniforms.resolution.y) * 2.0;
    return vec4<f32>(ndc_x, ndc_y, 0.0, 1.0);
}

struct BondInstance {
    @location(0) p1: vec2<f32>,
    @location(1) p2: vec2<f32>,
    @location(2) width: f32,
    @location(3) bond_type: u32,
    @location(4) flags: u32,
    @location(5) _pad: f32,
    @location(6) color: vec4<f32>,
};

struct VertexOutput {
    @builtin(position) position: vec4<f32>,
    @location(0) uv: vec2<f32>,
    @location(1) color: vec4<f32>,
    @location(2) @interpolate(flat) bond_type: u32,
    @location(3) @interpolate(flat) flags: u32,
    @location(4) line_len: f32,
};

@vertex
fn vs_main(
    @builtin(vertex_index) v_idx: u32,
    instance: BondInstance
) -> VertexOutput {
    var quad = array<vec2<f32>, 6>(
        vec2<f32>(0.0, -1.0),
        vec2<f32>(1.0, -1.0),
        vec2<f32>(0.0,  1.0),
        vec2<f32>(0.0,  1.0),
        vec2<f32>(1.0, -1.0),
        vec2<f32>(1.0,  1.0)
    );

    let q = quad[v_idx];
    let d = instance.p2 - instance.p1;
    let len = max(length(d), 0.001);
    let dir = d / len;
    let norm = vec2<f32>(-dir.y, dir.x);

    // Default bond thickness
    var half_w = max(instance.width * 0.5, 1.2);
    if ((instance.flags & 1u) != 0u) {
        half_w = half_w + 1.5; // Thicker if selected
    }

    // Double bond offset width
    if (instance.bond_type == 2u) {
        half_w = half_w * 2.4;
    } else if (instance.bond_type == 3u) {
        half_w = half_w * 3.2;
    } else if (instance.bond_type == 4u) { // Wedge bond
        half_w = mix(1.0, 5.0, q.x);
    }

    // World position of this quad vertex
    let world_pos = instance.p1 + dir * (q.x * len) + norm * (q.y * half_w);

    var out: VertexOutput;
    out.position = world_to_ndc(world_pos);
    out.uv = q; // x in [0, 1] along line, y in [-1, 1] across line
    out.color = instance.color;
    out.bond_type = instance.bond_type;
    out.flags = instance.flags;
    out.line_len = len;

    if ((instance.flags & 1u) != 0u) {
        out.color = vec4<f32>(0.01, 0.52, 0.78, 1.0); // Cyan selection
    }

    return out;
}

@fragment
fn fs_main(in: VertexOutput) -> @location(0) vec4<f32> {
    let y = abs(in.uv.y);
    var alpha = 1.0;

    if (in.bond_type == 1u) {
        // Single bond with smooth anti-aliased edge
        alpha = smoothstep(1.0, 0.75, y);
    } else if (in.bond_type == 2u) {
        // Double bond: two parallel lines at y in [0.35, 0.85]
        let line1 = smoothstep(0.9, 0.7, y) * smoothstep(0.3, 0.45, y);
        alpha = line1;
    } else if (in.bond_type == 3u) {
        // Triple bond: center line + two outer lines
        let center = smoothstep(0.3, 0.15, y);
        let outer = smoothstep(0.95, 0.75, y) * smoothstep(0.45, 0.6, y);
        alpha = max(center, outer);
    } else if (in.bond_type == 4u) {
        // Wedge stereobond: solid filled triangle
        alpha = smoothstep(1.0, 0.8, y);
    } else if (in.bond_type == 5u) {
        // Hash stereobond: dashed rungs along x
        let seg = fract(in.uv.x * in.line_len / 5.0);
        let dash = step(0.35, seg);
        alpha = dash * smoothstep(1.0, 0.75, y);
    } else if (in.bond_type == 6u) {
        // Aromatic bond: one solid line + one dashed line
        let is_dashed = step(0.0, in.uv.y);
        let seg = fract(in.uv.x * in.line_len / 6.0);
        let dash = step(0.4, seg);
        let line_solid = smoothstep(0.9, 0.7, -in.uv.y) * smoothstep(0.2, 0.35, -in.uv.y);
        let line_dash = smoothstep(0.9, 0.7, in.uv.y) * smoothstep(0.2, 0.35, in.uv.y) * dash;
        alpha = max(line_solid, line_dash);
    } else {
        alpha = smoothstep(1.0, 0.75, y);
    }

    if (alpha <= 0.01) {
        discard;
    }

    return vec4<f32>(in.color.rgb, in.color.a * alpha);
}
"#;

pub const ATOM_WGSL: &str = r#"
struct Uniforms {
    pan: vec2<f32>,
    zoom: f32,
    aspect: f32,
    resolution: vec2<f32>,
    grid_spacing: f32,
    _pad: f32,
};

@group(0) @binding(0) var<uniform> uniforms: Uniforms;

fn world_to_ndc(world_pos: vec2<f32>) -> vec4<f32> {
    let screen = world_pos * uniforms.zoom + uniforms.pan;
    let ndc_x = (screen.x / uniforms.resolution.x) * 2.0 - 1.0;
    let ndc_y = 1.0 - (screen.y / uniforms.resolution.y) * 2.0;
    return vec4<f32>(ndc_x, ndc_y, 0.0, 1.0);
}

struct AtomInstance {
    @location(0) pos: vec2<f32>,
    @location(1) radius: f32,
    @location(2) flags: u32,
    @location(3) color: vec4<f32>,
};

struct VertexOutput {
    @builtin(position) position: vec4<f32>,
    @location(0) uv: vec2<f32>,
    @location(1) color: vec4<f32>,
    @location(2) @interpolate(flat) flags: u32,
    @location(3) radius: f32,
};

@vertex
fn vs_main(
    @builtin(vertex_index) v_idx: u32,
    instance: AtomInstance
) -> VertexOutput {
    var quad = array<vec2<f32>, 6>(
        vec2<f32>(-1.0, -1.0),
        vec2<f32>( 1.0, -1.0),
        vec2<f32>(-1.0,  1.0),
        vec2<f32>(-1.0,  1.0),
        vec2<f32>( 1.0, -1.0),
        vec2<f32>( 1.0,  1.0)
    );

    let q = quad[v_idx];
    var r = instance.radius;
    if ((instance.flags & 1u) != 0u || (instance.flags & 2u) != 0u) {
        r = r * 1.5; // Expand billboard for halo / glow
    }

    let world_pos = instance.pos + q * r;

    var out: VertexOutput;
    out.position = world_to_ndc(world_pos);
    out.uv = q; // in [-1, 1]
    out.color = instance.color;
    out.flags = instance.flags;
    out.radius = r;
    return out;
}

@fragment
fn fs_main(in: VertexOutput) -> @location(0) vec4<f32> {
    let dist = length(in.uv);
    let is_selected = (in.flags & 1u) != 0u;
    let is_hovered = (in.flags & 2u) != 0u;

    if (dist > 1.0) {
        discard;
    }

    // Selection halo outer ring
    if (is_selected) {
        if (dist > 0.65) {
            let halo_alpha = smoothstep(1.0, 0.85, dist) * smoothstep(0.65, 0.75, dist);
            return vec4<f32>(0.01, 0.52, 0.78, halo_alpha * 0.7);
        }
    } else if (is_hovered) {
        if (dist > 0.7) {
            let hover_alpha = smoothstep(1.0, 0.85, dist) * smoothstep(0.7, 0.8, dist);
            return vec4<f32>(0.2, 0.7, 1.0, hover_alpha * 0.5);
        }
    }

    // Inner atom disc (or heteroatom background disc)
    let inner_r = select(1.0, 0.65, is_selected || is_hovered);
    let circle_alpha = smoothstep(inner_r, inner_r - 0.15, dist);

    if (circle_alpha <= 0.01) {
        discard;
    }

    return vec4<f32>(in.color.rgb, in.color.a * circle_alpha);
}
"#;
