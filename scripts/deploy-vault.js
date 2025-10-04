const { ethers } = require("hardhat");

async function main() {
  const SimpleVault = await ethers.getContractFactory("SimpleVault");
  const tokenAddress = "0xYourTokenAddress"; // Replace with token address

  const vault = await SimpleVault.deploy(tokenAddress);

  await vault.deployed();

  console.log(`Simple Vault deployed to: ${vault.address}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });