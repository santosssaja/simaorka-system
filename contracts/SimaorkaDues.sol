// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

contract SimaorkaDues is Ownable, ReentrancyGuard {
    // Event emitted when a payment is made
    event DuesPaid(
        address indexed payer,
        string organizationId,
        uint256 amount,
        string paymentRef
    );

    // Event emitted when withdrawal happens
    event FundsWithdrawn(
        address indexed recipient,
        uint256 amount
    );

    // Mapping to track total dues collected per organization (optional on-chain tracking)
    mapping(string => uint256) public organizationBalances;

    constructor(address initialOwner) Ownable(initialOwner) {}

    /**
     * @dev Function to pay dues.
     * @param organizationId The logical ID of the organization in SIMAORKA (e.g., UUID string).
     * @param paymentRef A reference string (e.g., "Jan-2025" or JSON metadata) for backend reconciliation.
     */
    function payDues(string calldata organizationId, string calldata paymentRef) external payable nonReentrant {
        require(msg.value > 0, "Amount must be greater than 0");

        // Update on-chain balance (optional usage)
        organizationBalances[organizationId] += msg.value;

        // Emit event for backend indexer
        emit DuesPaid(msg.sender, organizationId, msg.value, paymentRef);
    }

    /**
     * @dev Withdraw funds from the contract to the owner (Treasurer/Platform).
     * In a real DAO, this would be a multisig or specific treasurer address per org.
     * For MVP, everything goes to the contract owner who distributes/caches it.
     */
    function withdraw(address payable recipient) external onlyOwner {
        uint256 balance = address(this).balance;
        require(balance > 0, "No funds to withdraw");
        
        (bool success, ) = recipient.call{value: balance}("");
        require(success, "Transfer failed");

        emit FundsWithdrawn(recipient, balance);
    }

    /**
     * @dev Fallback to receive ETH
     */
    receive() external payable {}
}
