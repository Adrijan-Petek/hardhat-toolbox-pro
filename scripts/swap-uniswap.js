const { ethers } = require("hardhat");

async function main() {
  const uniswapRouterAddress = "0x2626664c2603336E57B271c5C0b26F421741e4815"; // Uniswap V3 Router on Base
  const tokenIn = "0x4200000000000000000000000000000000000006"; // WETH on Base
  const tokenOut = "0xYourTokenAddress"; // Replace with output token
  const amountIn = ethers.utils.parseEther("0.1");
  const amountOutMin = 0; // Set minimum output
  const deadline = Math.floor(Date.now() / 1000) + 60 * 20; // 20 minutes

  const uniswapAbi = [
    "function exactInputSingle((address tokenIn, address tokenOut, uint24 fee, address recipient, uint256 deadline, uint256 amountIn, uint256 amountOutMinimum, uint160 sqrtPriceLimitX96)) external payable returns (uint256 amountOut)"
  ];

  const uniswap = new ethers.Contract(uniswapRouterAddress, uniswapAbi, ethers.provider.getSigner());

  const params = {
    tokenIn: tokenIn,
    tokenOut: tokenOut,
    fee: 3000, // 0.3%
    recipient: ethers.provider.getSigner().getAddress(),
    deadline: deadline,
    amountIn: amountIn,
    amountOutMinimum: amountOutMin,
    sqrtPriceLimitX96: 0
  };

  console.log(`Swapping ${ethers.utils.formatEther(amountIn)} WETH for ${tokenOut}`);

  const tx = await uniswap.exactInputSingle(params);
  const receipt = await tx.wait();

  console.log("Swap completed. Transaction hash:", tx.hash);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });