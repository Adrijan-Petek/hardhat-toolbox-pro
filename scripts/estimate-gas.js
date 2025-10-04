const { ethers } = require("hardhat");

async function main() {
  const [signer] = await ethers.getSigners();
  const to = "0xRecipientAddress"; // Replace with recipient address
  const amount = ethers.utils.parseEther("0.1"); // Amount to send

  const transaction = {
    to: to,
    value: amount,
  };

  const gasEstimate = await signer.estimateGas(transaction);

  console.log(`Estimated gas for transaction: ${gasEstimate.toString()}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });