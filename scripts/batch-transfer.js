const { ethers } = require("hardhat");

async function main() {
  const [signer] = await ethers.getSigners();
  const tokenAddress = "0xYourERC20TokenAddress"; // Replace with actual token address

  // Array of recipients and amounts
  const recipients = ["0xRecipient1", "0xRecipient2"]; // Replace with actual addresses
  const amounts = [ethers.utils.parseUnits("10", 18), ethers.utils.parseUnits("20", 18)]; // Adjust amounts

  const erc20Abi = [
    "function transfer(address to, uint256 amount) returns (bool)"
  ];

  const tokenContract = new ethers.Contract(tokenAddress, erc20Abi, signer);

  console.log("Starting batch transfer...");

  for (let i = 0; i < recipients.length; i++) {
    console.log(`Transferring ${ethers.utils.formatUnits(amounts[i], 18)} tokens to ${recipients[i]}`);
    const tx = await tokenContract.transfer(recipients[i], amounts[i]);
    await tx.wait();
    console.log(`Transaction ${i + 1} completed: ${tx.hash}`);
  }

  console.log("Batch transfer completed.");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });