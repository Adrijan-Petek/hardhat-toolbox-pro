const { ethers } = require("hardhat");

async function main() {
  const SimpleLending = await ethers.getContractFactory("SimpleLending");

  const lending = await SimpleLending.deploy();

  await lending.deployed();

  console.log(`Simple Lending deployed to: ${lending.address}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });