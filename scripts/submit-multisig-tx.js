const { ethers } = require("hardhat");

async function main() {
  const [signer] = await ethers.getSigners();
  const multisigAddress = "0xYourMultisigAddress"; // Replace with deployed multisig address
  const to = "0xRecipientAddress"; // Replace with target address
  const value = ethers.utils.parseEther("0.1"); // Amount to send
  const data = "0x"; // Empty data for ETH transfer

  const multisigAbi = [
    "function submitTransaction(address to, uint256 value, bytes data) returns (uint256)"
  ];

  const multisig = new ethers.Contract(multisigAddress, multisigAbi, signer);

  console.log(`Submitting transaction to ${to} with value ${ethers.utils.formatEther(value)} ETH`);

  const tx = await multisig.submitTransaction(to, value, data);
  const receipt = await tx.wait();

  // Get transaction ID from event
  const event = receipt.events.find(e => e.event === 'Submission');
  const transactionId = event.args.transactionId;

  console.log(`Transaction submitted with ID: ${transactionId.toString()}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });