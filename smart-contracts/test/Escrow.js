const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Escrow", function () {
    let Escrow;
    let escrow;
    let owner;
    let seller;
    let buyer;
    let addrs;

    beforeEach(async function () {
        [owner, seller, buyer, ...addrs] = await ethers.getSigners();
        Escrow = await ethers.getContractFactory("Escrow");
        escrow = await Escrow.deploy();
    });

    describe("Deployment", function () {
        it("Should set the right admin", async function () {
            expect(await escrow.admin()).to.equal(owner.address);
        });
    });

    describe("Transactions", function () {
        it("Should allow a seller to post a trade", async function () {
            const amount = ethers.parseEther("1.0");
            const price = 2000;

            await expect(escrow.connect(seller).createTrade(price, true, "Bank Transfer", { value: amount }))
                .to.emit(escrow, "TradePosted")
                .withArgs(1, seller.address, amount, price, true);

            const trade = await escrow.trades(1);
            expect(trade.seller).to.equal(seller.address);
            expect(trade.amount).to.equal(amount);
            expect(Number(trade.status)).to.equal(0); // Pending
        });

        it("Should allow a buyer to accept a sell trade", async function () {
            const amount = ethers.parseEther("1.0");
            await escrow.connect(seller).createTrade(2000, true, "Bank Transfer", { value: amount });

            await expect(escrow.connect(buyer).acceptTrade(1))
                .to.emit(escrow, "TradeAccepted")
                .withArgs(1, buyer.address);

            const trade = await escrow.trades(1);
            expect(trade.buyer).to.equal(buyer.address);
            expect(Number(trade.status)).to.equal(1); // Accepted
        });

        it("Should allow buyer to mark delivered", async function () {
            const amount = ethers.parseEther("1.0");
            await escrow.connect(seller).createTrade(2000, true, "Bank Transfer", { value: amount });
            await escrow.connect(buyer).acceptTrade(1);

            await expect(escrow.connect(buyer).markDelivered(1))
                .to.emit(escrow, "TradeDelivered")
                .withArgs(1);

            const trade = await escrow.trades(1);
            expect(Number(trade.status)).to.equal(2); // Delivered
        });

        it("Should allow seller to confirm and release funds", async function () {
            const amount = ethers.parseEther("1.0");
            await escrow.connect(seller).createTrade(2000, true, "Bank Transfer", { value: amount });
            await escrow.connect(buyer).acceptTrade(1);
            await escrow.connect(buyer).markDelivered(1);

            const tx = escrow.connect(seller).confirmTrade(1);
            await expect(tx).to.emit(escrow, "TradeCompleted").withArgs(1);
            await expect(tx).to.changeEtherBalances([escrow, buyer], [-amount, amount]);

            const trade = await escrow.trades(1);
            expect(Number(trade.status)).to.equal(3); // Completed
        });

        it("Should handle Buyer-Initiated Trade flow", async function () {
            const price = 2000;
            const amount = ethers.parseEther("1.0");

            // 1. Buyer creates trade (Buy ETH) - No value sent initially
            await expect(escrow.connect(buyer).createTrade(price, false, "Bank Transfer"))
                .to.emit(escrow, "TradePosted")
                .withArgs(1, buyer.address, 0, price, false);

            // 2. Seller accepts trade - Must send ETH
            const txAccept = escrow.connect(seller).acceptTrade(1, { value: amount });
            await expect(txAccept).to.emit(escrow, "TradeAccepted").withArgs(1, seller.address);
            await expect(txAccept).to.changeEtherBalances([seller, escrow], [-amount, amount]);

            const trade = await escrow.trades(1);
            expect(trade.seller).to.equal(seller.address);
            expect(trade.amount).to.equal(amount);
            expect(Number(trade.status)).to.equal(1); // Accepted

            // 3. Buyer marks delivered
            await expect(escrow.connect(buyer).markDelivered(1))
                .to.emit(escrow, "TradeDelivered")
                .withArgs(1);

            // 4. Seller confirms - Releases ETH to buyer
            const txConfirm = escrow.connect(seller).confirmTrade(1);
            await expect(txConfirm).to.emit(escrow, "TradeCompleted").withArgs(1);
            await expect(txConfirm).to.changeEtherBalances([escrow, buyer], [-amount, amount]);

            const finalTrade = await escrow.trades(1);
            expect(Number(finalTrade.status)).to.equal(3); // Completed
        });
    });
});
