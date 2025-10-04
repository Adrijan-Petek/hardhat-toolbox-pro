const { ethers } = require("hardhat");

async function main() {
  const SimpleOracle = await ethers.getContractFactory("SimpleOracle");

  const oracle = await SimpleOracle.deploy();

  await oracle.deployed();

  console.log(`Simple Oracle deployed to: ${oracle.address}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });