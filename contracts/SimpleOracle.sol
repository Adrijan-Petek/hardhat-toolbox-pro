// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract SimpleOracle {
    address public owner;
    mapping(string => uint256) public prices;

    event PriceUpdated(string symbol, uint256 price);

    constructor() {
        owner = msg.sender;
    }

    function updatePrice(string memory symbol, uint256 price) public {
        require(msg.sender == owner, "Not owner");
        prices[symbol] = price;
        emit PriceUpdated(symbol, price);
    }

    function getPrice(string memory symbol) public view returns (uint256) {
        return prices[symbol];
    }
}