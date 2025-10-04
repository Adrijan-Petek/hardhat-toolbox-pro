const { ethers } = require("hardhat");

async function main() {
  const txHash = "0xYourTransactionHash"; // Replace with transaction hash

  const tx = await ethers.provider.getTransaction(txHash);
  const receipt = await ethers.provider.getTransactionReceipt(txHash);

  console.log("Transaction Details:");
  console.log(`Hash: ${tx.hash}`);
  console.log(`From: ${tx.from}`);
  console.log(`To: ${tx.to}`);
  console.log(`Value: ${ethers.utils.formatEther(tx.value)} ETH`);
  console.log(`Gas Price: ${tx.gasPrice.toString()}`);
  console.log(`Gas Limit: ${tx.gasLimit.toString()}`);
  console.log(`Block Number: ${receipt.blockNumber}`);
  console.log(`Status: ${receipt.status ? 'Success' : 'Failed'}`);
  console.log(`Gas Used: ${receipt.gasUsed.toString()}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });