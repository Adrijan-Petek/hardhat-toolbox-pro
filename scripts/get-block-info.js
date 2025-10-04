const { ethers } = require("hardhat");

async function main() {
  const latestBlock = await ethers.provider.getBlock("latest");

  console.log("Latest Block Info:");
  console.log(`Number: ${latestBlock.number}`);
  console.log(`Hash: ${latestBlock.hash}`);
  console.log(`Timestamp: ${new Date(latestBlock.timestamp * 1000).toISOString()}`);
  console.log(`Gas Limit: ${latestBlock.gasLimit.toString()}`);
  console.log(`Gas Used: ${latestBlock.gasUsed.toString()}`);
  console.log(`Transactions: ${latestBlock.transactions.length}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });