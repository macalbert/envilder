#![allow(unsafe_code)]

use std::ptr::slice_from_raw_parts_mut;

use super::{
    child_process_endpoint, env_file_comparison_endpoint, env_file_reading_endpoint,
    env_file_update_endpoint, environment_variable_name_endpoint, github_actions_endpoint,
    map_file_reading_endpoint, map_file_update_endpoint, map_file_validation_endpoint,
    provider_selection_endpoint, secret_existence_endpoint, secret_push_endpoint,
    secret_resolution_endpoint, validation_report_endpoint,
};

#[unsafe(no_mangle)]
pub extern "C" fn allocate(length: usize) -> *mut u8 {
    into_raw(vec![0; length])
}

/// # Safety
///
/// `pointer` and `length` must come from a response of this module, once.
#[unsafe(no_mangle)]
pub unsafe extern "C" fn release(pointer: *mut u8, length: usize) {
    // SAFETY: the caller hands back a buffer this module gave away.
    drop(unsafe { from_raw(pointer, length) });
}

/// # Safety
///
/// Same contract as `exchange`.
#[unsafe(no_mangle)]
pub unsafe extern "C" fn validate_map_file(pointer: *mut u8, length: usize) -> u64 {
    // SAFETY: the caller follows the contract of `exchange`.
    unsafe { exchange(pointer, length, map_file_validation_endpoint::respond) }
}

/// # Safety
///
/// Same contract as `exchange`.
#[unsafe(no_mangle)]
pub unsafe extern "C" fn validate_environment_variable_name(
    pointer: *mut u8,
    length: usize,
) -> u64 {
    // SAFETY: the caller follows the contract of `exchange`.
    unsafe { exchange(pointer, length, environment_variable_name_endpoint::respond) }
}

/// # Safety
///
/// Same contract as `exchange`.
#[unsafe(no_mangle)]
pub unsafe extern "C" fn select_provider(pointer: *mut u8, length: usize) -> u64 {
    // SAFETY: the caller follows the contract of `exchange`.
    unsafe { exchange(pointer, length, provider_selection_endpoint::respond) }
}

/// # Safety
///
/// Same contract as `exchange`.
#[unsafe(no_mangle)]
pub unsafe extern "C" fn read_map_file_config(pointer: *mut u8, length: usize) -> u64 {
    // SAFETY: the caller follows the contract of `exchange`.
    unsafe {
        exchange(
            pointer,
            length,
            map_file_reading_endpoint::respond_with_config,
        )
    }
}

/// # Safety
///
/// Same contract as `exchange`.
#[unsafe(no_mangle)]
pub unsafe extern "C" fn read_map_file_mappings(pointer: *mut u8, length: usize) -> u64 {
    // SAFETY: the caller follows the contract of `exchange`.
    unsafe {
        exchange(
            pointer,
            length,
            map_file_reading_endpoint::respond_with_mappings,
        )
    }
}

/// # Safety
///
/// Same contract as `exchange`.
#[unsafe(no_mangle)]
pub unsafe extern "C" fn resolve_map_file_target(pointer: *mut u8, length: usize) -> u64 {
    // SAFETY: the caller follows the contract of `exchange`.
    unsafe {
        exchange(
            pointer,
            length,
            map_file_update_endpoint::respond_with_target,
        )
    }
}

/// # Safety
///
/// Same contract as `exchange`.
#[unsafe(no_mangle)]
pub unsafe extern "C" fn decide_map_file_update(pointer: *mut u8, length: usize) -> u64 {
    // SAFETY: the caller follows the contract of `exchange`.
    unsafe {
        exchange(
            pointer,
            length,
            map_file_update_endpoint::respond_with_decision,
        )
    }
}

/// # Safety
///
/// Same contract as `exchange`.
#[unsafe(no_mangle)]
pub unsafe extern "C" fn parse_env_file(pointer: *mut u8, length: usize) -> u64 {
    // SAFETY: the caller follows the contract of `exchange`.
    unsafe { exchange(pointer, length, env_file_reading_endpoint::respond) }
}

/// # Safety
///
/// Same contract as `exchange`.
#[unsafe(no_mangle)]
pub unsafe extern "C" fn update_env_file(pointer: *mut u8, length: usize) -> u64 {
    // SAFETY: the caller follows the contract of `exchange`.
    unsafe { exchange(pointer, length, env_file_update_endpoint::respond) }
}

/// # Safety
///
/// Same contract as `exchange`.
#[unsafe(no_mangle)]
pub unsafe extern "C" fn compare_env_file_keys(pointer: *mut u8, length: usize) -> u64 {
    // SAFETY: the caller follows the contract of `exchange`.
    unsafe {
        exchange(
            pointer,
            length,
            env_file_comparison_endpoint::respond_with_key_comparison,
        )
    }
}

/// # Safety
///
/// Same contract as `exchange`.
#[unsafe(no_mangle)]
pub unsafe extern "C" fn check_env_file_values(pointer: *mut u8, length: usize) -> u64 {
    // SAFETY: the caller follows the contract of `exchange`.
    unsafe {
        exchange(
            pointer,
            length,
            env_file_comparison_endpoint::respond_with_value_checks,
        )
    }
}

/// # Safety
///
/// Same contract as `exchange`.
#[unsafe(no_mangle)]
pub unsafe extern "C" fn summarize_env_file_failures(pointer: *mut u8, length: usize) -> u64 {
    // SAFETY: the caller follows the contract of `exchange`.
    unsafe {
        exchange(
            pointer,
            length,
            env_file_comparison_endpoint::respond_with_key_summary,
        )
    }
}

/// # Safety
///
/// Same contract as `exchange`.
#[unsafe(no_mangle)]
pub unsafe extern "C" fn summarize_value_failures(pointer: *mut u8, length: usize) -> u64 {
    // SAFETY: the caller follows the contract of `exchange`.
    unsafe {
        exchange(
            pointer,
            length,
            env_file_comparison_endpoint::respond_with_value_summary,
        )
    }
}

/// # Safety
///
/// Same contract as `exchange`.
#[unsafe(no_mangle)]
pub unsafe extern "C" fn describe_secret_existence(pointer: *mut u8, length: usize) -> u64 {
    // SAFETY: the caller follows the contract of `exchange`.
    unsafe { exchange(pointer, length, secret_existence_endpoint::respond) }
}

/// # Safety
///
/// Same contract as `exchange`.
#[unsafe(no_mangle)]
pub unsafe extern "C" fn find_overridden_variables(pointer: *mut u8, length: usize) -> u64 {
    // SAFETY: the caller follows the contract of `exchange`.
    unsafe {
        exchange(
            pointer,
            length,
            child_process_endpoint::respond_with_overridden_variables,
        )
    }
}

/// # Safety
///
/// Same contract as `exchange`.
#[unsafe(no_mangle)]
pub unsafe extern "C" fn find_case_collisions(pointer: *mut u8, length: usize) -> u64 {
    // SAFETY: the caller follows the contract of `exchange`.
    unsafe {
        exchange(
            pointer,
            length,
            child_process_endpoint::respond_with_case_collisions,
        )
    }
}

/// # Safety
///
/// Same contract as `exchange`.
#[unsafe(no_mangle)]
pub unsafe extern "C" fn find_unsettable_value(pointer: *mut u8, length: usize) -> u64 {
    // SAFETY: the caller follows the contract of `exchange`.
    unsafe {
        exchange(
            pointer,
            length,
            child_process_endpoint::respond_with_unsettable_value,
        )
    }
}

/// # Safety
///
/// Same contract as `exchange`.
#[unsafe(no_mangle)]
pub unsafe extern "C" fn resolve_child_exit_code(pointer: *mut u8, length: usize) -> u64 {
    // SAFETY: the caller follows the contract of `exchange`.
    unsafe {
        exchange(
            pointer,
            length,
            child_process_endpoint::respond_with_exit_code,
        )
    }
}

/// # Safety
///
/// Same contract as `exchange`.
#[unsafe(no_mangle)]
pub unsafe extern "C" fn describe_unresolved_secret(pointer: *mut u8, length: usize) -> u64 {
    // SAFETY: the caller follows the contract of `exchange`.
    unsafe { exchange(pointer, length, secret_resolution_endpoint::respond) }
}

/// # Safety
///
/// Same contract as `exchange`.
#[unsafe(no_mangle)]
pub unsafe extern "C" fn plan_secret_push(pointer: *mut u8, length: usize) -> u64 {
    // SAFETY: the caller follows the contract of `exchange`.
    unsafe { exchange(pointer, length, secret_push_endpoint::respond) }
}

/// # Safety
///
/// Same contract as `exchange`.
#[unsafe(no_mangle)]
pub unsafe extern "C" fn format_mask_command(pointer: *mut u8, length: usize) -> u64 {
    // SAFETY: the caller follows the contract of `exchange`.
    unsafe {
        exchange(
            pointer,
            length,
            github_actions_endpoint::respond_with_mask_command,
        )
    }
}

/// # Safety
///
/// Same contract as `exchange`.
#[unsafe(no_mangle)]
pub unsafe extern "C" fn format_log_line(pointer: *mut u8, length: usize) -> u64 {
    // SAFETY: the caller follows the contract of `exchange`.
    unsafe {
        exchange(
            pointer,
            length,
            github_actions_endpoint::respond_with_log_line,
        )
    }
}

/// # Safety
///
/// Same contract as `exchange`.
#[unsafe(no_mangle)]
pub unsafe extern "C" fn build_validation_report(pointer: *mut u8, length: usize) -> u64 {
    // SAFETY: the caller follows the contract of `exchange`.
    unsafe { exchange(pointer, length, validation_report_endpoint::respond) }
}

/// Returns the response pointer in the high 32 bits and its length in the low
/// ones. The host must `release` it.
///
/// # Safety
///
/// `pointer` and `length` must come from `allocate`, once.
unsafe fn exchange(pointer: *mut u8, length: usize, respond: fn(&[u8]) -> Vec<u8>) -> u64 {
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
