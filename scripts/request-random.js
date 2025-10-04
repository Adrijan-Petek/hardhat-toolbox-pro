const { ethers } = require("hardhat");

async function main() {
  const vrfAddress = "0xYourVRFAddress"; // Replace with deployed VRF address

  const vrfAbi = [
    "function requestRandom() returns (uint256)"
  ];

  const vrf = new ethers.Contract(vrfAddress, vrfAbi, ethers.provider.getSigner());

  console.log("Requesting random number...");

  const tx = await vrf.requestRandom();
  const receipt = await tx.wait();

  const event = receipt.events.find(e => e.event === 'RandomRequested');
  const requestId = event.args.requestId;

  console.log(`Random request submitted with ID: ${requestId.toString()}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });