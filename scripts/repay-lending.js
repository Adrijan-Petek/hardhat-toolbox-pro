const { ethers } = require("hardhat");

async function main() {
  const lendingAddress = "0xYourLendingAddress"; // Replace with deployed lending address
  const amount = ethers.utils.parseUnits("50", 18); // Amount to repay

  const lendingAbi = [
    "function repay(uint256 amount)"
  ];

  const lending = new ethers.Contract(lendingAddress, lendingAbi, ethers.provider.getSigner());

  console.log(`Repaying ${ethers.utils.formatUnits(amount, 18)} tokens to lending pool`);

  const tx = await lending.repay(amount);
  await tx.wait();

  console.log("Repay completed.");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });