const { ethers } = require("hardhat");

async function main() {
  const contractAddress = "0xYourContractAddress"; // Replace with contract address
  const fromBlock = 0; // Starting block
  const toBlock = "latest"; // Ending block

  const logs = await ethers.provider.getLogs({
    address: contractAddress,
    fromBlock: fromBlock,
    toBlock: toBlock,
  });

  console.log(`Found ${logs.length} logs:`);
  logs.forEach((log, index) => {
    console.log(`${index + 1}. Block: ${log.blockNumber}, Tx: ${log.transactionHash}`);
    console.log(`   Topics: ${log.topics}`);
    console.log(`   Data: ${log.data}`);
  });
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });