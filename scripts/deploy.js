const hre = require("hardhat");
const { ethers } = require("hardhat");

/**
 * Deploy script for SimpleStorage contract
 */
async function main() {
  console.log("Starting deployment of SimpleStorage contract...\n");

  try {
    // Get signers
    const [deployer] = await ethers.getSigners();
    console.log(`Deploying with account: ${deployer.address}`);

    // Get the contract factory
    const SimpleStorage = await ethers.getContractFactory("SimpleStorage");
    console.log("Contract factory obtained. Deploying...");

    // Deploy the contract
    const simpleStorage = await SimpleStorage.deploy();
    console.log("Deployment transaction submitted. Waiting for confirmation...");

    // Wait for deployment to be mined
    const deployedContract = await simpleStorage.waitForDeployment();
    const address = await deployedContract.getAddress();

    console.log("\n✓ SimpleStorage contract deployed successfully!");
    console.log(`Contract address: ${address}`);
    console.log(`Deployer: ${deployer.address}`);

    // Verify initial state
    const initialValue = await deployedContract.getValue();
    console.log(`Initial value: ${initialValue}`);

    console.log("\n✅ Deployment completed successfully!");
    console.log("\nContract Details:");
    console.log(`  Address: ${address}`);
    console.log(`  Network: ${hre.network.name}`);
    console.log(`  Deployer: ${deployer.address}`);
    
    return {
      contractAddress: address,
      deployer: deployer.address,
      network: hre.network.name
    };
  } catch (error) {
    console.error("\n❌ Deployment failed!");
    console.error("Error:", error.message);
    if (error.reason) {
      console.error("Reason:", error.reason);
    }
    process.exit(1);
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("Fatal error:", error);
    process.exit(1);
  });
