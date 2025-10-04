// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

interface IERC20 {
    function transfer(address to, uint256 amount) external returns (bool);
    function transferFrom(address from, address to, uint256 amount) external returns (bool);
    function balanceOf(address account) external view returns (uint256);
}

contract SimpleFlashLoan {
    address public owner;
    mapping(address => uint256) public balances;

    event FlashLoan(address borrower, address token, uint256 amount);

    constructor() {
        owner = msg.sender;
    }

    function deposit(address token, uint256 amount) public {
        IERC20(token).transferFrom(msg.sender, address(this), amount);
        balances[token] += amount;
    }

    function flashLoan(address token, uint256 amount, address borrower, bytes calldata data) public {
        require(balances[token] >= amount, "Insufficient liquidity");

        uint256 balanceBefore = IERC20(token).balanceOf(address(this));

        IERC20(token).transfer(borrower, amount);

        // Call borrower
        (bool success,) = borrower.call(data);
        require(success, "Flash loan failed");

        uint256 balanceAfter = IERC20(token).balanceOf(address(this));
        require(balanceAfter >= balanceBefore, "Flash loan not repaid");

        emit FlashLoan(borrower, token, amount);
    }
}