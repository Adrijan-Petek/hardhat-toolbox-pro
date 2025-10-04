const { ethers } = require("hardhat");

async function main() {
  const SimpleBridge = await ethers.getContractFactory("SimpleBridge");

  const bridge = await SimpleBridge.deploy();

  await bridge.deployed();

  console.log(`Simple Bridge deployed to: ${bridge.address}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });