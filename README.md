# Simple Storage Smart Contract

A simple Solidity smart contract built with Hardhat that stores and manages an integer value with increment and decrement operations.

## Project Overview

This project demonstrates a basic smart contract implementation using Solidity and Hardhat. The contract stores a single unsigned integer value that users can increment or decrement through external function calls.

## Features

- ✅ Store an integer value (initialized to 0)
- ✅ Increment function to increase the value by 1
- ✅ Decrement function to decrease the value by 1
- ✅ Underflow protection (prevents value from going below 0)
- ✅ Read-only access to the current value
- ✅ Event logging for increment/decrement operations
- ✅ Solidity version ^0.8.20
- ✅ Comprehensive test suite

## Project Structure

```
SimpleStorage/
├── contracts/
│   └── SimpleStorage.sol       # Main smart contract
├── scripts/
│   └── deploy.js               # Deployment script
├── test/
│   └── SimpleStorage.test.js   # Test suite
├── hardhat.config.js           # Hardhat configuration
├── package.json                # Project dependencies
└── README.md                   # This file
```

## Smart Contract Details

### SimpleStorage Contract

**State Variables:**
- `uint256 public value` - Stores the integer value (initialized to 0)

**Events:**
- `Incremented(uint256 newValue)` - Emitted when value is incremented
- `Decremented(uint256 newValue)` - Emitted when value is decremented

**Functions:**

#### `increment() external`
Increases the value by 1. Emits an `Incremented` event.

```solidity
function increment() external {
    value += 1;
    emit Incremented(value);
}
```

#### `decrement() external`
Decreases the value by 1. Prevents underflow by checking if value > 0. Emits a `Decremented` event.

```solidity
function decrement() external {
    require(value > 0, "SimpleStorage: Cannot decrement below 0");
    value -= 1;
    emit Decremented(value);
}
```

#### `getValue() external view returns (uint256)`
Returns the current stored value.

```solidity
function getValue() external view returns (uint256) {
    return value;
}
```

## Installation

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Setup

1. Navigate to the project directory:
```bash
cd SimpleStorage
```

2. Install dependencies:
```bash
npm install
```

## Usage

### Compile the Contract

```bash
npm run compile
```

### Run Tests

Run the complete test suite:
```bash
npm run test
```

Run tests with verbose output:
```bash
npm run test:verbose
```

### Deploy the Contract

Deploy to Hardhat's local network:
```bash
npm run deploy
```

Deploy to localhost network (requires running `npm run node` in another terminal):
```bash
npm run deploy:localhost
```

### Start a Local Node

Start a local Hardhat node:
```bash
npm run node
```

### Clean Build Artifacts

```bash
npm run clean
```

## Test Coverage

The test suite includes the following test cases:

### Initialization Tests
- Value initializes to 0
- Public value variable is accessible

### Increment Tests
- Single and multiple increments
- Event emission verification
- Access control verification

### Decrement Tests
- Single and multiple decrements
- Event emission verification
- Underflow prevention
- Access control verification

### getValue Tests
- Current value retrieval
- Updated value after operations

### Edge Cases
- Large increment sequences
- Complex increment/decrement sequences
- Underflow protection verification

## How to Interact with the Contract

### Using Hardhat Console

1. Start a local node:
```bash
npm run node
```

2. In another terminal, access the Hardhat console:
```bash
npx hardhat console --network localhost
```

3. Interact with the contract:
```javascript
const SimpleStorage = await ethers.getContractFactory("SimpleStorage");
const simpleStorage = await SimpleStorage.attach("CONTRACT_ADDRESS");

// Get current value
const value = await simpleStorage.getValue();
console.log("Current value:", value.toString());

// Increment value
await simpleStorage.increment();

// Decrement value
await simpleStorage.decrement();

// Get updated value
const newValue = await simpleStorage.getValue();
console.log("Updated value:", newValue.toString());
```

## Development Workflow

1. **Write** - Modify contract in `contracts/SimpleStorage.sol`
2. **Compile** - Run `npm run compile`
3. **Test** - Run `npm run test`
4. **Deploy** - Run `npm run deploy`
5. **Verify** - Check contract state and events

## Security Considerations

- The contract uses `require` statements to prevent underflow
- Solidity ^0.8.20 includes built-in overflow/underflow protection
- All functions are properly auditable in the test suite
- Events are emitted for all state changes for transparency

## Gas Optimization

The `hardhat.config.js` includes optimizer settings:
- Optimization enabled: `true`
- Optimizer runs: `200`

These settings provide a balance between deployment cost and runtime efficiency.

## Solidity Version

This contract uses **Solidity ^0.8.20**

Benefits of this version:
- Automatic overflow/underflow protection
- Improved error messages
- Latest language features

## License

MIT

## Author

Simple Storage Smart Contract Project

## Contributing

Contributions are welcome! Please follow these steps:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Submit a pull request

## Support

For issues, questions, or suggestions, please open an issue in the repository.

## Roadmap

Future enhancements could include:
- Access control (only owner can increment/decrement)
- Batch operations
- Value history tracking
- Pause/resume functionality
- Maximum value limits

---

**Project Date:** June 2026
**Solidity Version:** 0.8.20
**Hardhat Version:** 2.19.0+
