const { ethers } = require("hardhat");

async function main() {
  const stakingAddress = "0xYourStakingAddress"; // Replace with deployed staking address

  const stakingAbi = [
    "function claimRewards()"
  ];

  const staking = new ethers.Contract(stakingAddress, stakingAbi, ethers.provider.getSigner());

  console.log("Claiming staking rewards...");

  const tx = await staking.claimRewards();
  await tx.wait();

  console.log("Rewards claimed.");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });