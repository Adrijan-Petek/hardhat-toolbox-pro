// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

interface IERC20 {
    function transfer(address to, uint256 amount) external returns (bool);
    function transferFrom(address from, address to, uint256 amount) external returns (bool);
    function balanceOf(address account) external view returns (uint256);
}

contract SimpleLending {
    address public owner;
    mapping(address => uint256) public deposits;
    mapping(address => uint256) public borrows;
    uint256 public totalDeposits;
    uint256 public interestRate = 5; // 5% per year

    event Deposit(address indexed user, uint256 amount);
    event Borrow(address indexed user, uint256 amount);
    event Repay(address indexed user, uint256 amount);
    event Withdraw(address indexed user, uint256 amount);

    constructor() {
        owner = msg.sender;
    }

    function deposit(uint256 amount) public {
        IERC20 token = IERC20(msg.sender); // Assume token is passed, but for simplicity
        // In real implementation, specify token address
        require(token.transferFrom(msg.sender, address(this), amount), "Transfer failed");
        deposits[msg.sender] += amount;
        totalDeposits += amount;
        emit Deposit(msg.sender, amount);
    }

    function borrow(uint256 amount) public {
        require(deposits[msg.sender] >= amount, "Insufficient collateral");
        borrows[msg.sender] += amount;
        // Transfer borrowed amount
        emit Borrow(msg.sender, amount);
    }

    function repay(uint256 amount) public {
        require(borrows[msg.sender] >= amount, "Over repayment");
        borrows[msg.sender] -= amount;
        emit Repay(msg.sender, amount);
    }

    function withdraw(uint256 amount) public {
        require(deposits[msg.sender] >= amount, "Insufficient balance");
        deposits[msg.sender] -= amount;
        totalDeposits -= amount;
        // Transfer back
        emit Withdraw(msg.sender, amount);
    }
}