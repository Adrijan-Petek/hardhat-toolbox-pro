const { ethers } = require("hardhat");

async function main() {
  const SimpleAirdrop = await ethers.getContractFactory("SimpleAirdrop");
  const tokenAddress = "0xYourTokenAddress"; // Replace with token address
  const claimAmount = ethers.utils.parseUnits("100", 18); // Amount per claim

  const airdrop = await SimpleAirdrop.deploy(tokenAddress, claimAmount);

  await airdrop.deployed();

  console.log(`Simple Airdrop deployed to: ${airdrop.address}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });