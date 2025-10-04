const { ethers } = require("hardhat");

async function main() {
  const [signer] = await ethers.getSigners();
  const nftAddress = "0xYourERC721TokenAddress"; // Replace with actual NFT contract address
  const recipientAddress = signer.address; // Or specify another address
  const tokenId = 1; // Specify token ID to mint

  const erc721Abi = [
    "function mint(address to, uint256 tokenId)"
  ];

  const nftContract = new ethers.Contract(nftAddress, erc721Abi, signer);

  console.log(`Minting NFT with token ID ${tokenId} to ${recipientAddress}`);

  const tx = await nftContract.mint(recipientAddress, tokenId);
  await tx.wait();

  console.log("NFT minted. Transaction hash:", tx.hash);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });