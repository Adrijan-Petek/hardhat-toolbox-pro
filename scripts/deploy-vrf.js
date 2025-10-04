const { ethers } = require("hardhat");

async function main() {
  const SimpleVRF = await ethers.getContractFactory("SimpleVRF");

  const vrf = await SimpleVRF.deploy();

  await vrf.deployed();

  console.log(`Simple VRF deployed to: ${vrf.address}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });