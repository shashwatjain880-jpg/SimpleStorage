// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title SimpleStorage
 * @dev A simple contract to store and manage an integer value
 */
contract SimpleStorage {
    /// @dev Stores the integer value
    uint256 public value;

    /// @dev Event emitted when value is incremented
    event Incremented(uint256 newValue);

    /// @dev Event emitted when value is decremented
    event Decremented(uint256 newValue);

    /**
     * @dev Constructor initializes value to 0
     */
    constructor() {
        value = 0;
    }

    /**
     * @dev Increments the value by 1
     * Emits an Incremented event
     */
    function increment() external {
        value += 1;
        emit Incremented(value);
    }

    /**
     * @dev Decrements the value by 1
     * Prevents underflow by ensuring value is greater than 0
     * Reverts with custom message if value is already 0
     */
    function decrement() external {
        require(value > 0, "SimpleStorage: Cannot decrement below 0");
        value -= 1;
        emit Decremented(value);
    }

    /**
     * @dev Returns the current value
     * @return The current stored value
     */
    function getValue() external view returns (uint256) {
        return value;
    }
}
