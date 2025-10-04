const { ethers } = require("hardhat");

async function main() {
  const [signer] = await ethers.getSigners();
  const recipient = "0xRecipientAddress"; // Replace with recipient address
  const amount = ethers.utils.parseEther("0.1"); // Amount to send

  console.log(`Sending ${ethers.utils.formatEther(amount)} ETH to ${recipient}`);

  const tx = await signer.sendTransaction({
    to: recipient,
    value: amount,
  });

  await tx.wait();

  console.log("Transaction completed. Hash:", tx.hash);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });