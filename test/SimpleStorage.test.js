const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("SimpleStorage Contract", function () {
  let simpleStorage;
  let owner;
  let addr1;

  beforeEach(async function () {
    // Get signers
    [owner, addr1] = await ethers.getSigners();

    // Deploy SimpleStorage contract before each test
    const SimpleStorage = await ethers.getContractFactory("SimpleStorage");
    simpleStorage = await SimpleStorage.deploy();
    await simpleStorage.waitForDeployment();
  });

  describe("Initialization", function () {
    it("Should initialize value to 0", async function () {
      const value = await simpleStorage.getValue();
      expect(value).to.equal(0);
    });

    it("Should have a public value variable", async function () {
      const value = await simpleStorage.value();
      expect(value).to.equal(0);
    });
  });

  describe("Increment Function", function () {
    it("Should increment value by 1", async function () {
      await simpleStorage.increment();
      const value = await simpleStorage.getValue();
      expect(value).to.equal(1);
    });

    it("Should increment value multiple times", async function () {
      await simpleStorage.increment();
      await simpleStorage.increment();
      await simpleStorage.increment();
      const value = await simpleStorage.getValue();
      expect(value).to.equal(3);
    });

    it("Should emit Incremented event", async function () {
      await expect(simpleStorage.increment())
        .to.emit(simpleStorage, "Incremented")
        .withArgs(1);
    });

    it("Should allow anyone to call increment", async function () {
      await expect(simpleStorage.connect(addr1).increment()).to.not.be
        .reverted;
      const value = await simpleStorage.getValue();
      expect(value).to.equal(1);
    });
  });

  describe("Decrement Function", function () {
    it("Should decrement value by 1", async function () {
      await simpleStorage.increment();
      await simpleStorage.decrement();
      const value = await simpleStorage.getValue();
      expect(value).to.equal(0);
    });

    it("Should decrement value multiple times", async function () {
      await simpleStorage.increment();
      await simpleStorage.increment();
      await simpleStorage.increment();
      await simpleStorage.decrement();
      await simpleStorage.decrement();
      const value = await simpleStorage.getValue();
      expect(value).to.equal(1);
    });

    it("Should emit Decremented event", async function () {
      await simpleStorage.increment();
      await expect(simpleStorage.decrement())
        .to.emit(simpleStorage, "Decremented")
        .withArgs(0);
    });

    it("Should prevent underflow when value is 0", async function () {
      await expect(simpleStorage.decrement()).to.be.revertedWith(
        "SimpleStorage: Cannot decrement below 0"
      );
    });

    it("Should allow anyone to call decrement", async function () {
      await simpleStorage.increment();
      await expect(simpleStorage.connect(addr1).decrement()).to.not.be
        .reverted;
      const value = await simpleStorage.getValue();
      expect(value).to.equal(0);
    });
  });

  describe("getValue Function", function () {
    it("Should return current value", async function () {
      const value = await simpleStorage.getValue();
      expect(value).to.equal(0);
    });

    it("Should return updated value after increment", async function () {
      await simpleStorage.increment();
      const value = await simpleStorage.getValue();
      expect(value).to.equal(1);
    });

    it("Should return updated value after decrement", async function () {
      await simpleStorage.increment();
      await simpleStorage.increment();
      await simpleStorage.decrement();
      const value = await simpleStorage.getValue();
      expect(value).to.equal(1);
    });
  });

  describe("Edge Cases", function () {
    it("Should handle large increments", async function () {
      for (let i = 0; i < 100; i++) {
        await simpleStorage.increment();
      }
      const value = await simpleStorage.getValue();
      expect(value).to.equal(100);
    });

    it("Should handle increment and decrement sequences", async function () {
      await simpleStorage.increment();
      await simpleStorage.increment();
      await simpleStorage.decrement();
      await simpleStorage.increment();
      await simpleStorage.increment();
      await simpleStorage.decrement();
      const value = await simpleStorage.getValue();
      expect(value).to.equal(2);
    });

    it("Should not allow multiple consecutive decrements below 0", async function () {
      await simpleStorage.increment();
      await simpleStorage.decrement();
      await expect(simpleStorage.decrement()).to.be.revertedWith(
        "SimpleStorage: Cannot decrement below 0"
      );
    });
  });
});
