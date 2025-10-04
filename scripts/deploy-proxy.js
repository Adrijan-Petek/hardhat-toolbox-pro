const { ethers, upgrades } = require("hardhat");

async function main() {
  // First deploy the implementation
  const HelloWorld = await ethers.getContractFactory("HelloWorld");
  const helloWorld = await HelloWorld.deploy("Initial Message");

  await helloWorld.deployed();

  console.log("Implementation deployed to:", helloWorld.address);

  // Now deploy the proxy
  const UpgradeableProxy = await ethers.getContractFactory("UpgradeableProxy");
  const admin = "0xAdminAddress"; // Replace with admin address
  const initData = HelloWorld.interface.encodeFunctionData("initialize", []); // If needed

  const proxy = await UpgradeableProxy.deploy(helloWorld.address, admin, initData);

  await proxy.deployed();

  console.log("Proxy deployed to:", proxy.address);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });