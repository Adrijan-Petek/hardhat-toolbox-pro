const { ethers } = require("hardhat");

async function main() {
  const flashLoanAddress = "0xYourFlashLoanAddress"; // Replace with deployed flash loan address
  const tokenAddress = "0xYourTokenAddress"; // Replace with token address
  const amount = ethers.utils.parseUnits("100", 18); // Amount to borrow
  const borrowerAddress = "0xYourBorrowerAddress"; // Replace with borrower contract address
  const data = "0x"; // Data to pass to borrower

  const flashLoanAbi = [
    "function flashLoan(address token, uint256 amount, address borrower, bytes data)"
  ];

  const flashLoan = new ethers.Contract(flashLoanAddress, flashLoanAbi, ethers.provider.getSigner());

  console.log(`Executing flash loan for ${ethers.utils.formatUnits(amount, 18)} tokens`);

  const tx = await flashLoan.flashLoan(tokenAddress, amount, borrowerAddress, data);
  await tx.wait();

  console.log("Flash loan executed.");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });