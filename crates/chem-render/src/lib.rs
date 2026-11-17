pub mod pipeline;
pub mod shaders;
pub mod types;

pub use pipeline::ChemRenderer;
pub use types::{GpuAtom, GpuBond, GpuNode, GpuEdge, GpuUniforms};

#[cfg(target_arch = "wasm32")]
use wasm_bindgen::prelude::*;

#[cfg(target_arch = "wasm32")]
#[wasm_bindgen]
pub struct WgpuChemCanvas {
    renderer: ChemRenderer,
}

#[cfg(target_arch = "wasm32")]
#[wasm_bindgen]
impl WgpuChemCanvas {
    #[wasm_bindgen]
    pub async fn create(canvas: web_sys::HtmlCanvasElement) -> Result<WgpuChemCanvas, JsValue> {
        std::panic::set_hook(Box::new(console_error_panic_hook::hook));
        let _ = console_log::init_with_level(log::Level::Info);

        let width = canvas.width();
        let height = canvas.height();

        let instance = wgpu::Instance::default();
        let surface = instance
            .create_surface(wgpu::SurfaceTarget::Canvas(canvas))
            .map_err(|e| JsValue::from_str(&format!("Failed to create wgpu surface: {:?}", e)))?;

        let adapter = instance
            .request_adapter(&wgpu::RequestAdapterOptions {
                power_preference: wgpu::PowerPreference::HighPerformance,
                compatible_surface: Some(&surface),
                force_fallback_adapter: false,
            })
            .await
            .ok_or_else(|| JsValue::from_str("Failed to find suitable wgpu adapter"))?;

        let (device, queue) = adapter
            .request_device(
                &wgpu::DeviceDescriptor {
                    label: Some("WGPU Chem Device"),
                    required_features: wgpu::Features::empty(),
                    required_limits: wgpu::Limits::downlevel_webgl2_defaults(),
                    memory_hints: Default::default(),
                },
                None,
            )
            .await
            .map_err(|e| JsValue::from_str(&format!("Failed to create wgpu device: {:?}", e)))?;

        let device = std::sync::Arc::new(device);
        let queue = std::sync::Arc::new(queue);

        let surface_caps = surface.get_capabilities(&adapter);
        let surface_format = surface_caps
            .formats
            .iter()
            .copied()
            .find(|f| f.is_srgb())
            .unwrap_or(surface_caps.formats[0]);

        let surface_config = wgpu::SurfaceConfiguration {
            usage: wgpu::TextureUsages::RENDER_ATTACHMENT,
            format: surface_format,
            width: width.max(1),
            height: height.max(1),
            present_mode: wgpu::PresentMode::AutoVsync,
            alpha_mode: surface_caps.alpha_modes[0],
            view_formats: vec![],
            desired_maximum_frame_latency: 2,
        };
        surface.configure(&device, &surface_config);

        let renderer = ChemRenderer::new_with_device_and_format(
            device,
            queue,
            Some(surface),
            Some(surface_config),
            surface_format,
            width,
            height,
        );

        Ok(WgpuChemCanvas { renderer })
    }

    #[wasm_bindgen]
    pub fn resize(&mut self, width: u32, height: u32) {
        self.renderer.resize(width, height);
    }

    #[wasm_bindgen]
    pub fn set_viewport(&mut self, pan_x: f32, pan_y: f32, zoom: f32) {
        self.renderer.set_viewport(pan_x, pan_y, zoom);
    }

    /// Generic CAD graph geometry update
    #[wasm_bindgen]
    pub fn update_graph_geometry(
        &mut self,
        nodes_data: &[f32],
        edges_data: &[f32],
    ) {
        self.update_geometry(nodes_data, edges_data);
    }

    #[wasm_bindgen]
    pub fn update_geometry(
        &mut self,
        atoms_data: &[f32], // [x, y, radius, flags, r, g, b, a] * N (8 floats = 32 bytes)
        bonds_data: &[f32], // [p1.x, p1.y, p2.x, p2.y, width, bond_type, flags, _pad, r, g, b, a] * M (12 floats = 48 bytes)
    ) {
        let mut atoms = Vec::new();
        let atom_stride = 8;
        for chunk in atoms_data.chunks_exact(atom_stride) {
            atoms.push(GpuAtom {
                pos: [chunk[0], chunk[1]],
                radius: chunk[2],
                flags: chunk[3] as u32,
                color: [chunk[4], chunk[5], chunk[6], chunk[7]],
            });
        }

        let mut bonds = Vec::new();
        let bond_stride = 12;
        for chunk in bonds_data.chunks_exact(bond_stride) {
            bonds.push(GpuBond {
                p1: [chunk[0], chunk[1]],
                p2: [chunk[2], chunk[3]],
                width: chunk[4],
                bond_type: chunk[5] as u32,
                flags: chunk[6] as u32,
                _pad: chunk[7],
                color: [chunk[8], chunk[9], chunk[10], chunk[11]],
            });
        }

        self.renderer.upload_molecules(&atoms, &bonds);
    }

    #[wasm_bindgen]
    pub fn render(&mut self) -> Result<(), JsValue> {
        self.renderer
            .render_frame()
            .map_err(|e| JsValue::from_str(&format!("Render error: {:?}", e)))
    }

    #[wasm_bindgen]
    pub fn atom_count(&self) -> u32 {
        self.renderer.atom_count
    }

    #[wasm_bindgen]
    pub fn bond_count(&self) -> u32 {
        self.renderer.bond_count
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_types_memory_layout() {
        assert_eq!(std::mem::size_of::<GpuUniforms>(), 32);
        assert_eq!(std::mem::size_of::<GpuAtom>(), 32);
        assert_eq!(std::mem::size_of::<GpuBond>(), 48);
    }

    #[test]
    fn test_headless_renderer() {
        let instance = wgpu::Instance::default();
        let adapter = pollster::block_on(instance.request_adapter(&wgpu::RequestAdapterOptions {
            power_preference: wgpu::PowerPreference::HighPerformance,
            compatible_surface: None,
            force_fallback_adapter: false,
        }));

        if let Some(adapter) = adapter {
            let (device, queue) = pollster::block_on(adapter.request_device(
                &wgpu::DeviceDescriptor {
                    label: Some("Test Device"),
                    required_features: wgpu::Features::empty(),
                    required_limits: wgpu::Limits::default(),
                    memory_hints: Default::default(),
                },
                None,
            ))
            .expect("Failed to create test device");

            let device = std::sync::Arc::new(device);
            let queue = std::sync::Arc::new(queue);
            let mut renderer = ChemRenderer::new_with_device_and_format(
                device.clone(),
                queue.clone(),
                None,
                None,
                wgpu::TextureFormat::Rgba8Unorm,
                1920,
                1080,
            );

            // Create 10,000 test atoms and 15,000 bonds
            let atoms: Vec<GpuAtom> = (0..10_000)
                .map(|i| GpuAtom {
                    pos: [(i % 100) as f32 * 20.0, (i / 100) as f32 * 20.0],
                    radius: 6.0,
                    flags: 0,
                    color: [0.1, 0.5, 0.9, 1.0],
                })
                .collect();
            let bonds: Vec<GpuBond> = (0..15_000)
                .map(|i| GpuBond {
                    p1: [(i % 100) as f32 * 20.0, (i / 100) as f32 * 20.0],
                    p2: [((i % 100) + 1) as f32 * 20.0, (i / 100) as f32 * 20.0],
                    width: 2.0,
                    bond_type: 1,
                    flags: 0,
                    _pad: 0.0,
                    color: [0.1, 0.1, 0.1, 1.0],
                })
                .collect();

            renderer.upload_molecules(&atoms, &bonds);
            assert_eq!(renderer.atom_count, 10_000);
            assert_eq!(renderer.bond_count, 15_000);

            // Render to offscreen texture
            let texture = device.create_texture(&wgpu::TextureDescriptor {
                label: Some("Test Offscreen Target"),
                size: wgpu::Extent3d {
                    width: 1920,
                    height: 1080,
                    depth_or_array_layers: 1,
                },
                mip_level_count: 1,
                sample_count: 1,
                dimension: wgpu::TextureDimension::D2,
                format: wgpu::TextureFormat::Rgba8Unorm,
                usage: wgpu::TextureUsages::RENDER_ATTACHMENT | wgpu::TextureUsages::COPY_SRC,
                view_formats: &[],
            });
            let view = texture.create_view(&wgpu::TextureViewDescriptor::default());

            let t0 = std::time::Instant::now();
            renderer.render_to_view(&view);
            let elapsed = t0.elapsed();
            println!("\n>>> [BENCHMARK] 10,000 atoms + 15,000 bonds WGPU render took: {:?} <<<\n", elapsed);
        }
    }
}
