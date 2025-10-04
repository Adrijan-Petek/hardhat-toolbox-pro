const { ethers } = require("hardhat");

async function main() {
  const airdropAddress = "0xYourAirdropAddress"; // Replace with deployed airdrop address

  const airdropAbi = [
    "function claim()"
  ];

  const airdrop = new ethers.Contract(airdropAddress, airdropAbi, ethers.provider.getSigner());

  console.log("Claiming airdrop...");

  const tx = await airdrop.claim();
  await tx.wait();

  console.log("Airdrop claimed.");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });