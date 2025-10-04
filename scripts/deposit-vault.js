const { ethers } = require("hardhat");

async function main() {
  const vaultAddress = "0xYourVaultAddress"; // Replace with deployed vault address
  const amount = ethers.utils.parseUnits("100", 18); // Amount to deposit

  const vaultAbi = [
    "function deposit(uint256 amount)"
  ];

  const vault = new ethers.Contract(vaultAddress, vaultAbi, ethers.provider.getSigner());

  console.log(`Depositing ${ethers.utils.formatUnits(amount, 18)} tokens to vault`);

  const tx = await vault.deposit(amount);
  await tx.wait();

  console.log("Tokens deposited to vault.");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });