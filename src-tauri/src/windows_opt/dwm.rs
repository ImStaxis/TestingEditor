#[cfg(windows)]
pub fn enable_windows_modern_effects(hwnd: isize) {
    use windows_sys::Win32::Graphics::Dwm::{
        DwmSetWindowAttribute, DWMWA_USE_IMMERSIVE_DARK_MODE, DWMWA_SYSTEMBACKDROP_TYPE,
    };
    use std::ffi::c_void;

    unsafe {
        let hwnd_ptr = hwnd as windows_sys::Win32::Foundation::HWND;

        // 1. Enable Immersive Dark Mode for window frame
        let dark_mode: i32 = 1;
        DwmSetWindowAttribute(
            hwnd_ptr,
            DWMWA_USE_IMMERSIVE_DARK_MODE as u32,
            &dark_mode as *const _ as *const c_void,
            std::mem::size_of::<i32>() as u32,
        );

        // 2. Enable Mica / Acrylic backdrop (SystemBackdropType = 2 for Mica, 3 for Acrylic)
        let backdrop_type: i32 = 2; // Mica
        DwmSetWindowAttribute(
            hwnd_ptr,
            DWMWA_SYSTEMBACKDROP_TYPE as u32,
            &backdrop_type as *const _ as *const c_void,
            std::mem::size_of::<i32>() as u32,
        );
    }
}

#[cfg(not(windows))]
pub fn enable_windows_modern_effects(_hwnd: isize) {}
