const { ethers } = require("hardhat");

async function main() {
  const lendingAddress = "0xYourLendingAddress"; // Replace with deployed lending address
  const amount = ethers.utils.parseUnits("50", 18); // Amount to borrow

  const lendingAbi = [
    "function borrow(uint256 amount)"
  ];

  const lending = new ethers.Contract(lendingAddress, lendingAbi, ethers.provider.getSigner());

  console.log(`Borrowing ${ethers.utils.formatUnits(amount, 18)} tokens from lending pool`);

  const tx = await lending.borrow(amount);
  await tx.wait();

  console.log("Borrow completed.");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });