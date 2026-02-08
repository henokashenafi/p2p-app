// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

contract Escrow is ReentrancyGuard {
    enum TradeStatus { Pending, Accepted, Delivered, Completed, Dispute, Resolved, Cancelled }
    enum Role { Buyer, Seller }

    struct Trade {
        uint256 id;
        address payable seller;
        address payable buyer;
        uint256 amount; // Amount of crypto in Wei
        uint256 price;  // Fiat price (informational)
        TradeStatus status;
        bool isSellerPoster;
        string paymentMethods;
        uint256 createdAt;
    }

    uint256 public tradeCounter;
    mapping(uint256 => Trade) public trades;
    address public admin;

    event TradePosted(uint256 indexed tradeId, address indexed poster, uint256 amount, uint256 price, bool isSellerPoster);
    event TradeAccepted(uint256 indexed tradeId, address indexed counterparty);
    event TradeDelivered(uint256 indexed tradeId);
    event TradeCompleted(uint256 indexed tradeId);
    event TradeCancelled(uint256 indexed tradeId);
    event DisputeOpened(uint256 indexed tradeId, address indexed initiator);
    event DisputeResolved(uint256 indexed tradeId, address indexed winner);

    constructor() {
        admin = msg.sender;
    }

    modifier onlyAdmin() {
        require(msg.sender == admin, "Only admin can call this");
        _;
    }

    modifier onlyParticipant(uint256 _tradeId) {
        require(msg.sender == trades[_tradeId].seller || msg.sender == trades[_tradeId].buyer, "Not a participant");
        _;
    }

    function createTrade(uint256 _price, bool _isSell, string memory _paymentMethods) external payable nonReentrant {
        tradeCounter++;
        
        Trade storage newTrade = trades[tradeCounter];
        newTrade.id = tradeCounter;
        newTrade.price = _price;
        newTrade.isSellerPoster = _isSell;
        newTrade.paymentMethods = _paymentMethods;
        newTrade.status = TradeStatus.Pending;
        newTrade.createdAt = block.timestamp;

        if (_isSell) {
            require(msg.value > 0, "Amount must be greater than 0");
            newTrade.seller = payable(msg.sender);
            newTrade.amount = msg.value;
        } else {
            newTrade.buyer = payable(msg.sender);
            newTrade.amount = 0; // Amount will be set when seller accepts
        }

        emit TradePosted(tradeCounter, msg.sender, newTrade.amount, _price, _isSell);
    }

    function acceptTrade(uint256 _tradeId) external payable nonReentrant {
        Trade storage trade = trades[_tradeId];
        require(trade.status == TradeStatus.Pending, "Trade not pending");
        require(msg.sender != address(0), "Invalid sender");

        if (trade.isSellerPoster) {
            // Buyer accepting a Sell ad
            require(msg.sender != trade.seller, "Cannot accept own trade");
            trade.buyer = payable(msg.sender);
        } else {
            // Seller accepting a Buy ad
            require(msg.sender != trade.buyer, "Cannot accept own trade");
            require(msg.value > 0, "Must escrow crypto");
            trade.seller = payable(msg.sender);
            trade.amount = msg.value;
        }

        trade.status = TradeStatus.Accepted;
        emit TradeAccepted(_tradeId, msg.sender);
    }

    function markDelivered(uint256 _tradeId) external onlyParticipant(_tradeId) {
        Trade storage trade = trades[_tradeId];
        require(trade.status == TradeStatus.Accepted, "Trade not in Accepted state");
        
        // Only buyer should mark as delivered (sending fiat)
        // Or if it's a Buy ad, the Buyer is the one sending fiat.
        // In P2P: Buyer sends Fiat, Seller releases Crypto.
        // So Buyer marks payment sent.
        require(msg.sender == trade.buyer, "Only buyer can mark delivered");

        trade.status = TradeStatus.Delivered;
        emit TradeDelivered(_tradeId);
    }

    function confirmTrade(uint256 _tradeId) external onlyParticipant(_tradeId) nonReentrant {
        Trade storage trade = trades[_tradeId];
        require(trade.status == TradeStatus.Delivered || trade.status == TradeStatus.Accepted, "Invalid trade state"); // Seller can release anytime
        require(msg.sender == trade.seller, "Only seller can confirm");

        trade.status = TradeStatus.Completed;
        
        // Release crypto to buyer
        (bool sent, ) = trade.buyer.call{value: trade.amount}("");
        require(sent, "Failed to send Ether");

        emit TradeCompleted(_tradeId);
    }

    function cancelTrade(uint256 _tradeId) external nonReentrant {
        Trade storage trade = trades[_tradeId];
        require(trade.status == TradeStatus.Pending, "Trade not pending");
        
        if (trade.isSellerPoster) {
            require(msg.sender == trade.seller, "Only poster can cancel");
            // Refund seller
            (bool sent, ) = trade.seller.call{value: trade.amount}("");
            require(sent, "Failed to refund seller");
        } else {
            require(msg.sender == trade.buyer, "Only poster can cancel");
        }

        trade.status = TradeStatus.Cancelled;
        emit TradeCancelled(_tradeId);
    }

    function raiseDispute(uint256 _tradeId) external onlyParticipant(_tradeId) {
        Trade storage trade = trades[_tradeId];
        require(trade.status == TradeStatus.Delivered || trade.status == TradeStatus.Accepted, "Cannot dispute now");
        
        trade.status = TradeStatus.Dispute;
        emit DisputeOpened(_tradeId, msg.sender);
    }

    function resolveDispute(uint256 _tradeId, address _winner) external onlyAdmin nonReentrant {
        Trade storage trade = trades[_tradeId];
        require(trade.status == TradeStatus.Dispute, "Trade not in dispute");
        require(_winner == trade.buyer || _winner == trade.seller, "Winner must be participant");

        trade.status = TradeStatus.Resolved;

        if (_winner == trade.buyer) {
            (bool sent, ) = trade.buyer.call{value: trade.amount}("");
            require(sent, "Failed to send to buyer");
        } else {
            (bool sent, ) = trade.seller.call{value: trade.amount}("");
            require(sent, "Failed to return to seller");
        }

        emit DisputeResolved(_tradeId, _winner);
    }
}
