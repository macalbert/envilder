//! The functions the WebAssembly host calls. Text crosses the boundary as a
//! pointer and a length into the module's memory.
#![allow(unsafe_code)]

use std::ptr::slice_from_raw_parts_mut;

use super::map_file_validation_endpoint::respond;

/// Reserves a buffer for the host to write a request into.
#[unsafe(no_mangle)]
pub extern "C" fn allocate(length: usize) -> *mut u8 {
    into_raw(vec![0; length])
}

/// Frees a response once the host has copied it.
///
/// # Safety
///
/// `pointer` and `length` must come from `validate_map_file`, once.
#[unsafe(no_mangle)]
pub unsafe extern "C" fn release(pointer: *mut u8, length: usize) {
    // SAFETY: the caller hands back a buffer this module gave away.
    drop(unsafe { from_raw(pointer, length) });
}

/// Consumes the request and returns the response, with its pointer in the high
/// 32 bits and its length in the low ones. The host must `release` it.
///
/// # Safety
///
/// `pointer` and `length` must come from `allocate`, once.
#[unsafe(no_mangle)]
pub unsafe extern "C" fn validate_map_file(pointer: *mut u8, length: usize) -> u64 {
    // SAFETY: the caller hands back a buffer this module gave away.
    let request = unsafe { from_raw(pointer, length) };
    let response = respond(&request);
    let response_length = response.len() as u64;
    ((into_raw(response) as usize as u64) << 32) | response_length
}

fn into_raw(bytes: Vec<u8>) -> *mut u8 {
    Box::into_raw(bytes.into_boxed_slice()).cast()
}

unsafe fn from_raw(pointer: *mut u8, length: usize) -> Box<[u8]> {
    // SAFETY: `into_raw` leaked a boxed slice of exactly this length.
    unsafe { Box::from_raw(slice_from_raw_parts_mut(pointer, length)) }
}
