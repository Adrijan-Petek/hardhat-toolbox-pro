// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract SimpleMultisig {
    address[] public owners;
    uint256 public requiredConfirmations;
    mapping(address => bool) public isOwner;
    mapping(uint256 => mapping(address => bool)) public confirmations;
    mapping(uint256 => Transaction) public transactions;
    uint256 public transactionCount;

    struct Transaction {
        address to;
        uint256 value;
        bytes data;
        bool executed;
        uint256 confirmationsCount;
    }

    event Submission(uint256 indexed transactionId);
    event Confirmation(uint256 indexed transactionId, address indexed owner);
    event Execution(uint256 indexed transactionId);

    constructor(address[] memory _owners, uint256 _requiredConfirmations) {
        require(_owners.length > 0, "Owners required");
        require(_requiredConfirmations > 0 && _requiredConfirmations <= _owners.length, "Invalid confirmations");

        for (uint256 i = 0; i < _owners.length; i++) {
            require(_owners[i] != address(0), "Invalid owner");
            require(!isOwner[_owners[i]], "Owner not unique");
            isOwner[_owners[i]] = true;
            owners.push(_owners[i]);
        }
        requiredConfirmations = _requiredConfirmations;
    }

    function submitTransaction(address _to, uint256 _value, bytes memory _data) public returns (uint256) {
        require(isOwner[msg.sender], "Not owner");
        uint256 transactionId = transactionCount;
        transactions[transactionId] = Transaction({
            to: _to,
            value: _value,
            data: _data,
            executed: false,
            confirmationsCount: 0
        });
        transactionCount++;
        emit Submission(transactionId);
        return transactionId;
    }

    function confirmTransaction(uint256 _transactionId) public {
        require(isOwner[msg.sender], "Not owner");
        require(!confirmations[_transactionId][msg.sender], "Already confirmed");
        confirmations[_transactionId][msg.sender] = true;
        transactions[_transactionId].confirmationsCount++;
        emit Confirmation(_transactionId, msg.sender);
    }

    function executeTransaction(uint256 _transactionId) public {
        require(isOwner[msg.sender], "Not owner");
        Transaction storage transaction = transactions[_transactionId];
        require(transaction.confirmationsCount >= requiredConfirmations, "Not enough confirmations");
        require(!transaction.executed, "Already executed");

        transaction.executed = true;
        (bool success,) = transaction.to.call{value: transaction.value}(transaction.data);
        require(success, "Transaction failed");

        emit Execution(_transactionId);
    }
}