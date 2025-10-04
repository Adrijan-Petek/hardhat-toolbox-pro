const { ethers } = require("hardhat");

async function main() {
  const vaultAddress = "0xYourVaultAddress"; // Replace with deployed vault address
  const amount = ethers.utils.parseUnits("50", 18); // Amount to withdraw

  const vaultAbi = [
    "function withdraw(uint256 amount)"
  ];

  const vault = new ethers.Contract(vaultAddress, vaultAbi, ethers.provider.getSigner());

  console.log(`Withdrawing ${ethers.utils.formatUnits(amount, 18)} tokens from vault`);

  const tx = await vault.withdraw(amount);
  await tx.wait();

  console.log("Tokens withdrawn from vault.");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });