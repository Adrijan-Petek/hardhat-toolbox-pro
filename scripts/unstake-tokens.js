const { ethers } = require("hardhat");

async function main() {
  const stakingAddress = "0xYourStakingAddress"; // Replace with deployed staking address
  const amount = ethers.utils.parseUnits("50", 18); // Amount to unstake

  const stakingAbi = [
    "function unstake(uint256 amount)"
  ];

  const staking = new ethers.Contract(stakingAddress, stakingAbi, ethers.provider.getSigner());

  console.log(`Unstaking ${ethers.utils.formatUnits(amount, 18)} tokens`);

  const tx = await staking.unstake(amount);
  await tx.wait();

  console.log("Tokens unstaked.");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });