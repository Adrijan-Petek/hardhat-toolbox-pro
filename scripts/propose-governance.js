const { ethers } = require("hardhat");

async function main() {
  const governorAddress = "0xYourGovernorAddress"; // Replace with deployed governor address
  const targets = ["0xTargetAddress"]; // Replace with target addresses
  const values = [0]; // ETH values
  const calldatas = ["0x"]; // Function call data
  const description = "Proposal description"; // Proposal description

  const governorAbi = [
    "function propose(address[] memory targets, uint256[] memory values, bytes[] memory calldatas, string memory description) returns (uint256)"
  ];

  const governor = new ethers.Contract(governorAddress, governorAbi, ethers.provider.getSigner());

  console.log("Proposing governance action...");

  const tx = await governor.propose(targets, values, calldatas, description);
  const receipt = await tx.wait();

  const event = receipt.events.find(e => e.event === 'ProposalCreated');
  const proposalId = event.args.proposalId;

  console.log(`Proposal created with ID: ${proposalId.toString()}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });