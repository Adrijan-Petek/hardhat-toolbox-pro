const { ethers } = require("hardhat");

async function main() {
  const MyGovernor = await ethers.getContractFactory("MyGovernor");

  const tokenAddress = "0xYourTokenAddress"; // Replace with governance token address
  const timelockAddress = "0xYourTimelockAddress"; // Replace with timelock address

  const token = await ethers.getContractAt("ERC20Votes", tokenAddress); // Assume ERC20Votes
  const timelock = await ethers.getContractAt("TimelockController", timelockAddress);

  const governor = await MyGovernor.deploy(token.address, timelock.address);

  await governor.deployed();

  console.log(`Governor deployed to: ${governor.address}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });