const { ethers } = require("hardhat");

async function main() {
  const timelockAddress = "0xYourTimelockAddress"; // Replace with deployed timelock address
  const target = "0xTargetAddress"; // Replace with target contract address
  const value = 0; // ETH value
  const data = "0x"; // Function call data
  const predecessor = ethers.constants.HashZero; // No predecessor
  const salt = ethers.constants.HashZero; // No salt

  const timelockAbi = [
    "function execute(address target, uint256 value, bytes data, bytes32 predecessor, bytes32 salt)"
  ];

  const timelock = new ethers.Contract(timelockAddress, timelockAbi, ethers.provider.getSigner());

  console.log(`Executing scheduled transaction to ${target}`);

  const tx = await timelock.execute(target, value, data, predecessor, salt);
  await tx.wait();

  console.log("Transaction executed.");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });