import { RequestHandler } from "express";
import { WalletResponse, DepositRequest, WithdrawalRequest } from "@shared/api";

// Mock database
const wallets: Map<string, WalletResponse> = new Map();

export const handleGetWallet: RequestHandler = (req, res) => {
  try {
    const userId = (req as any).userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    let wallet = wallets.get(userId);

    if (!wallet) {
      wallet = {
        goldCoins: 10000,
        sweepCoins: 10,
      };
      wallets.set(userId, wallet);
    }

    res.json({
      success: true,
      ...wallet,
    } as WalletResponse);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const handleDeposit: RequestHandler = async (req, res) => {
  try {
    const userId = (req as any).userId;
    const { amount, paymentMethod } = req.body as DepositRequest;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    if (!amount || amount <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid amount",
      });
    }

    let wallet = wallets.get(userId);
    if (!wallet) {
      wallet = {
        goldCoins: 10000,
        sweepCoins: 10,
      };
    }

    // Calculate coins based on package
    let coinsToAdd = 0;
    if (amount === 4.99) coinsToAdd = 1100;
    else if (amount === 19.99) coinsToAdd = 5750;
    else if (amount === 39.99) coinsToAdd = 12000;
    else if (amount === 179.99) coinsToAdd = 65000;
    else if (amount === 349.99) coinsToAdd = 135000;
    else if (amount === 799.99) coinsToAdd = 350000;
    else coinsToAdd = Math.floor(amount * 1000); // Fallback

    wallet.goldCoins += coinsToAdd;
    wallets.set(userId, wallet);

    res.json({
      success: true,
      message: "Deposit successful",
      transaction: {
        id: `txn-${Date.now()}`,
        amount,
        coinsAdded: coinsToAdd,
        timestamp: new Date().toISOString(),
        method: paymentMethod,
      },
      ...wallet,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const handleWithdraw: RequestHandler = async (req, res) => {
  try {
    const userId = (req as any).userId;
    const {
      amount,
      method,
      bankDetails,
      cashAppTag,
    } = req.body as WithdrawalRequest;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    if (!amount || amount < 10) {
      return res.status(400).json({
        success: false,
        message: "Minimum withdrawal is $10",
      });
    }

    if (method === "bank" && !bankDetails) {
      return res.status(400).json({
        success: false,
        message: "Bank details required",
      });
    }

    if (method === "cashapp" && !cashAppTag) {
      return res.status(400).json({
        success: false,
        message: "Cash App tag required",
      });
    }

    let wallet = wallets.get(userId);
    if (!wallet || wallet.sweepCoins < amount) {
      return res.status(400).json({
        success: false,
        message: "Insufficient sweep coins",
      });
    }

    const fee = method === "cashapp" ? 5 : 0;
    wallet.sweepCoins -= amount;
    wallets.set(userId, wallet);

    res.json({
      success: true,
      message: "Withdrawal request submitted",
      withdrawal: {
        id: `wd-${Date.now()}`,
        amount,
        fee,
        netAmount: amount - fee,
        method,
        status: "Pending",
        timestamp: new Date().toISOString(),
      },
      ...wallet,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const handleAddBonus: RequestHandler = (req, res) => {
  try {
    const userId = (req as any).userId;
    const { bonusCoins } = req.body as { bonusCoins: number };

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    let wallet = wallets.get(userId);
    if (!wallet) {
      wallet = {
        goldCoins: 10000,
        sweepCoins: 10,
      };
    }

    wallet.goldCoins += bonusCoins;
    wallets.set(userId, wallet);

    res.json({
      success: true,
      message: "Bonus added successfully",
      ...wallet,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
