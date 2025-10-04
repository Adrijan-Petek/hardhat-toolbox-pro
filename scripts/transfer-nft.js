const { ethers } = require("hardhat");

async function main() {
  const [signer] = await ethers.getSigners();
  const nftAddress = "0xYourERC721TokenAddress"; // Replace with actual NFT contract address
  const recipientAddress = "0xRecipientAddress"; // Replace with recipient address
  const tokenId = 1; // Specify token ID to transfer

  const erc721Abi = [
    "function transferFrom(address from, address to, uint256 tokenId)"
  ];

  const nftContract = new ethers.Contract(nftAddress, erc721Abi, signer);

  console.log(`Transferring NFT with token ID ${tokenId} to ${recipientAddress}`);

  const tx = await nftContract.transferFrom(signer.address, recipientAddress, tokenId);
  await tx.wait();

  console.log("NFT transferred. Transaction hash:", tx.hash);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });