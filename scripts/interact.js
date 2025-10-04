const { ethers } = require("hardhat");

async function main() {
  // Replace with your deployed contract address
  const contractAddress = "0xYourContractAddressHere";

  const HelloWorld = await ethers.getContractAt("HelloWorld", contractAddress);

  // Get current message
  const currentMessage = await HelloWorld.message();
  console.log("Current message:", currentMessage);

  // Set new message
  const tx = await HelloWorld.setMessage("Hello from Hardhat!");
  await tx.wait();

  console.log("Message updated!");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });