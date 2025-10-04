const { ethers } = require("hardhat");

async function main() {
  const SimpleFarm = await ethers.getContractFactory("SimpleFarm");
  const stakingTokenAddress = "0xYourStakingTokenAddress"; // Replace
  const rewardTokenAddress = "0xYourRewardTokenAddress"; // Replace

  const farm = await SimpleFarm.deploy(stakingTokenAddress, rewardTokenAddress);

  await farm.deployed();

  console.log(`Simple Farm deployed to: ${farm.address}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });