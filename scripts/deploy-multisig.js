const { ethers } = require("hardhat");

async function main() {
  const SimpleMultisig = await ethers.getContractFactory("SimpleMultisig");

  // Replace with actual owner addresses
  const owners = [
    "0xOwner1Address", // Replace
    "0xOwner2Address", // Replace
    "0xOwner3Address"  // Replace
  ];
  const requiredConfirmations = 2; // Number of confirmations needed

  const multisig = await SimpleMultisig.deploy(owners, requiredConfirmations);

  await multisig.deployed();

  console.log(`Simple Multisig deployed to: ${multisig.address}`);
  console.log(`Owners: ${owners.join(", ")}`);
  console.log(`Required Confirmations: ${requiredConfirmations}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });