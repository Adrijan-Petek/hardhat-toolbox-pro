const { ethers } = require("hardhat");

async function main() {
  const SimpleStaking = await ethers.getContractFactory("SimpleStaking");
  const stakingTokenAddress = "0xYourStakingTokenAddress"; // Replace with token address

  const staking = await SimpleStaking.deploy(stakingTokenAddress);

  await staking.deployed();

  console.log(`Simple Staking deployed to: ${staking.address}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });