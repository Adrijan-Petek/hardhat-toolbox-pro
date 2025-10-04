const { ethers } = require("hardhat");

async function main() {
  const governorAddress = "0xYourGovernorAddress"; // Replace with deployed governor address
  const targets = ["0xTargetAddress"]; // Replace with target addresses
  const values = [0]; // ETH values
  const calldatas = ["0x"]; // Function call data
  const descriptionHash = ethers.utils.keccak256(ethers.utils.toUtf8Bytes("Proposal description")); // Hash of description

  const governorAbi = [
    "function execute(address[] memory targets, uint256[] memory values, bytes[] memory calldatas, bytes32 descriptionHash)"
  ];

  const governor = new ethers.Contract(governorAddress, governorAbi, ethers.provider.getSigner());

  console.log("Executing governance proposal...");

  const tx = await governor.execute(targets, values, calldatas, descriptionHash);
  await tx.wait();

  console.log("Proposal executed.");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });