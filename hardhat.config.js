require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

const PORT = process.env.HARDHAT_PORT || 8545;
const LOCALHOST_URL = `http://127.0.0.1:${PORT}`;

/** @type import('hardhat/config').HardhatUserConfig */
const config = {
  solidity: {
    version: "0.8.20",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200,
      },
    },
  },
  networks: {
    hardhat: {
      chainId: 1337,
      allowUnlimitedContractSize: false,
      gasPrice: 875000000,
      initialBaseFeePerGas: 0,
      loggingEnabled: false,
    },
    localhost: {
      url: LOCALHOST_URL,
      chainId: 1337,
      timeout: 40000,
    },
  },
  paths: {
    sources: "./contracts",
    tests: "./test",
    artifacts: "./artifacts",
    cache: "./cache",
  },
  mocha: {
    timeout: 40000,
  },
};

module.exports = config;
