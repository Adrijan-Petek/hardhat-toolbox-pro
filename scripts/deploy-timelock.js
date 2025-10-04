const { ethers } = require("hardhat");

async function main() {
  const Timelock = await ethers.getContractFactory("Timelock");

  const minDelay = 86400; // 1 day in seconds
  const proposers = ["0xProposer1", "0xProposer2"]; // Replace with actual proposer addresses
  const executors = ["0xExecutor1", "0xExecutor2"]; // Replace with actual executor addresses

  const timelock = await Timelock.deploy(minDelay, proposers, executors);

  await timelock.deployed();

  console.log(`Timelock deployed to: ${timelock.address}`);
  console.log(`Min Delay: ${minDelay} seconds`);
  console.log(`Proposers: ${proposers.join(", ")}`);
  console.log(`Executors: ${executors.join(", ")}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });