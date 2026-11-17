// build.rs for chemdraw-bridge

use std::env;
use std::path::PathBuf;

fn main() {
    let manifest_dir = PathBuf::from(env::var("CARGO_MANIFEST_DIR").unwrap());
    let lib_dir = manifest_dir.join("libs");
    let has_native = cfg!(target_os = "macos") && lib_dir.join("libRDKitcoordgen.1.dylib").exists();

    let mut build = cc::Build::new();
    build.cpp(true);
    build.std("c++17");
    build.file("c_src/chemdraw_c_shim.cpp");
    build.file("c_src/chemdraw_sdk_shim.cpp");
    build.include("c_src");

    if has_native {
        let lib_path_str = lib_dir.to_str().unwrap();
        println!("cargo:rustc-cfg=has_chemdraw_native");
        println!("cargo:rustc-link-search=native={}", lib_path_str);
        println!("cargo:rustc-link-search=framework={}", lib_path_str);
        println!("cargo:rustc-link-lib=framework=CoreChemistry");
        println!("cargo:rustc-link-lib=dylib=RDKitcoordgen.1");

        // Automatically inject rpath into downstream binaries
        println!("cargo:rustc-link-arg=-Wl,-rpath,{}", lib_path_str);
        println!("cargo:rustc-link-arg=-Wl,-rpath,@loader_path/../../../../crates/chemdraw-bridge/libs");
        println!("cargo:rustc-link-arg=-Wl,-rpath,@loader_path/../../../crates/chemdraw-bridge/libs");
        println!("cargo:rustc-link-arg=-Wl,-rpath,@loader_path/../../crates/chemdraw-bridge/libs");
        println!("cargo:rustc-link-arg=-Wl,-rpath,@loader_path/../Frameworks");
        println!("cargo:rustc-link-arg=-Wl,-rpath,@executable_path/../../../../crates/chemdraw-bridge/libs");
        println!("cargo:rustc-link-arg=-Wl,-rpath,@executable_path/../../../crates/chemdraw-bridge/libs");
        println!("cargo:rustc-link-arg=-Wl,-rpath,@executable_path/../../crates/chemdraw-bridge/libs");
        println!("cargo:rustc-link-arg=-Wl,-rpath,@executable_path/../Frameworks");
    } else {
        build.define("CHEMDRAW_STUB", "1");
    }

    if cfg!(target_os = "macos") {
        println!("cargo:rustc-link-lib=framework=CoreGraphics");
        println!("cargo:rustc-link-lib=framework=CoreText");
        println!("cargo:rustc-link-lib=framework=CoreFoundation");
    }

    build.compile("chemdraw_c_shim");
    println!("cargo:rerun-if-changed=c_src/chemdraw_c_shim.h");
    println!("cargo:rerun-if-changed=c_src/chemdraw_c_shim.cpp");
    println!("cargo:rerun-if-changed=c_src/chemdraw_sdk_shim.cpp");
    println!("cargo:rerun-if-changed=libs/libRDKitcoordgen.1.dylib");
}
