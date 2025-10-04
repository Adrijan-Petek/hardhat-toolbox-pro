const { ethers } = require("hardhat");

async function main() {
  const farmAddress = "0xYourFarmAddress"; // Replace with deployed farm address

  const farmAbi = [
    "function harvest()"
  ];

  const farm = new ethers.Contract(farmAddress, farmAbi, ethers.provider.getSigner());

  console.log("Harvesting farm rewards...");

  const tx = await farm.harvest();
  await tx.wait();

  console.log("Rewards harvested.");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });