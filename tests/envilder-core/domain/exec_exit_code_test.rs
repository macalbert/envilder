#![allow(non_snake_case)]

use envilder_core::domain::exec_exit_code::{
    COMMAND_NOT_EXECUTABLE, COMMAND_NOT_FOUND, ChildExit, ENVILDER_FAILURE, exit_code_for_child,
};

#[test]
fn Should_PropagateTheCode_When_ChildExits() {
    // Act
    let actual = exit_code_for_child(ChildExit::Code(3_221_225_786));

    // Assert
    assert_eq!(actual, 3_221_225_786);
}

#[test]
fn Should_Add128ToTheSignal_When_ChildIsKilled() {
    // Act
    let actual = exit_code_for_child(ChildExit::Signal(9));

    // Assert
    assert_eq!(actual, 137);
}

#[test]
fn Should_Fail_When_ChildEndedForAnUnknownReason() {
    // Act
    let actual = exit_code_for_child(ChildExit::Unknown);

    // Assert
    assert_eq!(actual, 1);
}

#[test]
fn Should_FollowGnuEnv_When_EnvilderItselfFails() {
    // Act
    let actual = [ENVILDER_FAILURE, COMMAND_NOT_EXECUTABLE, COMMAND_NOT_FOUND];

    // Assert
    assert_eq!(actual, [125, 126, 127]);
}
