const { ethers } = require("hardhat");

async function main() {
  const lendingAddress = "0xYourLendingAddress"; // Replace with deployed lending address
  const amount = ethers.utils.parseUnits("100", 18); // Amount to deposit

  const lendingAbi = [
    "function deposit(uint256 amount)"
  ];

  const lending = new ethers.Contract(lendingAddress, lendingAbi, ethers.provider.getSigner());

  console.log(`Depositing ${ethers.utils.formatUnits(amount, 18)} tokens to lending pool`);

  const tx = await lending.deposit(amount);
  await tx.wait();

  console.log("Deposit completed.");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });