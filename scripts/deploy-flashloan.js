const { ethers } = require("hardhat");

async function main() {
  const SimpleFlashLoan = await ethers.getContractFactory("SimpleFlashLoan");

  const flashLoan = await SimpleFlashLoan.deploy();

  await flashLoan.deployed();

  console.log(`Simple Flash Loan deployed to: ${flashLoan.address}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });