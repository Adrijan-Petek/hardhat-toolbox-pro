const { ethers } = require("hardhat");

async function main() {
  const stakingAddress = "0xYourStakingAddress"; // Replace with deployed staking address
  const amount = ethers.utils.parseUnits("100", 18); // Amount to stake

  const stakingAbi = [
    "function stake(uint256 amount)"
  ];

  const staking = new ethers.Contract(stakingAddress, stakingAbi, ethers.provider.getSigner());

  console.log(`Staking ${ethers.utils.formatUnits(amount, 18)} tokens`);

  const tx = await staking.stake(amount);
  await tx.wait();

  console.log("Tokens staked.");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });