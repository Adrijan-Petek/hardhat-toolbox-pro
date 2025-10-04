const { ethers } = require("hardhat");

async function main() {
  const multisigAddress = "0xYourMultisigAddress"; // Replace with deployed multisig address
  const transactionId = 0; // Replace with transaction ID to confirm

  const multisigAbi = [
    "function confirmTransaction(uint256 transactionId)"
  ];

  const multisig = new ethers.Contract(multisigAddress, multisigAbi, ethers.provider.getSigner());

  console.log(`Confirming transaction ID: ${transactionId}`);

  const tx = await multisig.confirmTransaction(transactionId);
  await tx.wait();

  console.log("Transaction confirmed.");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });