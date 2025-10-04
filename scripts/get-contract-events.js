const { ethers } = require("hardhat");

async function main() {
  const contractAddress = "0xYourContractAddress"; // Replace with contract address
  const eventName = "Transfer"; // Replace with event name
  const fromBlock = 0; // Starting block
  const toBlock = "latest"; // Ending block

  const contractAbi = [
    "event Transfer(address indexed from, address indexed to, uint256 value)"
  ]; // Replace with actual ABI

  const contract = new ethers.Contract(contractAddress, contractAbi, ethers.provider);

  const filter = contract.filters[eventName]();
  const events = await contract.queryFilter(filter, fromBlock, toBlock);

  console.log(`Found ${events.length} ${eventName} events:`);
  events.forEach((event, index) => {
    console.log(`${index + 1}. ${event.args}`);
  });
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });