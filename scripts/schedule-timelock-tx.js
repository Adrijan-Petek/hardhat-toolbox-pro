const { ethers } = require("hardhat");

async function main() {
  const timelockAddress = "0xYourTimelockAddress"; // Replace with deployed timelock address
  const target = "0xTargetAddress"; // Replace with target contract address
  const value = 0; // ETH value
  const data = "0x"; // Function call data
  const predecessor = ethers.constants.HashZero; // No predecessor
  const salt = ethers.constants.HashZero; // No salt

  const timelockAbi = [
    "function schedule(address target, uint256 value, bytes data, bytes32 predecessor, bytes32 salt, uint256 delay)"
  ];

  const timelock = new ethers.Contract(timelockAddress, timelockAbi, ethers.provider.getSigner());

  // Get min delay from timelock
  const minDelay = await timelock.getMinDelay();

  console.log(`Scheduling transaction to ${target} with delay ${minDelay} seconds`);

  const tx = await timelock.schedule(target, value, data, predecessor, salt, minDelay);
  await tx.wait();

  console.log("Transaction scheduled.");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });