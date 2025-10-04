const { ethers, upgrades } = require("hardhat");

async function main() {
  const proxyAddress = "0xYourProxyAddress"; // Replace with deployed proxy address

  // Deploy new implementation
  const HelloWorldV2 = await ethers.getContractFactory("HelloWorldV2"); // Assume upgraded contract
  const newImplementation = await HelloWorldV2.deploy();

  await newImplementation.deployed();

  console.log("New implementation deployed to:", newImplementation.address);

  // Upgrade proxy
  const proxyAdminAddress = "0xProxyAdminAddress"; // Replace with proxy admin address
  const proxyAdminAbi = [
    "function upgrade(address proxy, address implementation)"
  ];

  const proxyAdmin = new ethers.Contract(proxyAdminAddress, proxyAdminAbi, ethers.provider.getSigner());

  const tx = await proxyAdmin.upgrade(proxyAddress, newImplementation.address);
  await tx.wait();

  console.log("Proxy upgraded to new implementation.");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });