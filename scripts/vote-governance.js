const { ethers } = require("hardhat");

async function main() {
  const governorAddress = "0xYourGovernorAddress"; // Replace with deployed governor address
  const proposalId = 0; // Replace with proposal ID
  const support = 1; // 0 = Against, 1 = For, 2 = Abstain

  const governorAbi = [
    "function castVote(uint256 proposalId, uint8 support)"
  ];

  const governor = new ethers.Contract(governorAddress, governorAbi, ethers.provider.getSigner());

  console.log(`Voting on proposal ${proposalId} with support: ${support}`);

  const tx = await governor.castVote(proposalId, support);
  await tx.wait();

  console.log("Vote cast.");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });