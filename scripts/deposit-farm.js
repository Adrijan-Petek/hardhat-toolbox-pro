const { ethers } = require("hardhat");

async function main() {
  const farmAddress = "0xYourFarmAddress"; // Replace with deployed farm address
  const amount = ethers.utils.parseUnits("100", 18); // Amount to deposit

  const farmAbi = [
    "function deposit(uint256 amount)"
  ];

  const farm = new ethers.Contract(farmAddress, farmAbi, ethers.provider.getSigner());

  console.log(`Depositing ${ethers.utils.formatUnits(amount, 18)} tokens to farm`);

  const tx = await farm.deposit(amount);
  await tx.wait();

  console.log("Tokens deposited to farm.");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });