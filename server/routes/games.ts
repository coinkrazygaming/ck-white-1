import { RequestHandler } from "express";
import { LaunchGameRequest, GameResult } from "@shared/api";

const wallets: Map<string, any> = new Map();

// Game RTP (Return to Player) rates
const GAME_RTP: Record<string, number> = {
  "lucky-slots": 0.965,
  "mega-spin": 0.972,
  "wild-west": 0.968,
  "diamond-rush": 0.955,
  "golden-temple": 0.971,
  "volcano-eruption": 0.960,
  "poker-night": 0.98,
  "blackjack-pro": 0.995,
  "roulette-royale": 0.973,
  "baccarat-elite": 0.986,
  "texas-holdem": 0.982,
  "european-roulette": 0.973,
  "arcade-rush": 0.95,
  "plinko-mania": 0.965,
  "wheel-of-fortune": 0.94,
  "coin-flip": 0.955,
  "crash-game": 0.96,
  "ladder-climb": 0.958,
};

export const handleLaunchGame: RequestHandler = (req, res) => {
  try {
    const userId = (req as any).userId;
    const { gameId, betAmount } = req.body as LaunchGameRequest;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      } as GameResult);
    }

    if (!gameId || !betAmount || betAmount <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid game or bet amount",
      } as GameResult);
    }

    let wallet = wallets.get(userId);
    if (!wallet) {
      wallet = {
        goldCoins: 10000,
      };
      wallets.set(userId, wallet);
    }

    if (wallet.goldCoins < betAmount) {
      return res.status(400).json({
        success: false,
        message: "Insufficient coins",
      } as GameResult);
    }

    // Deduct bet
    wallet.goldCoins -= betAmount;

    // Calculate win using RTP
    const rtp = GAME_RTP[gameId] || 0.96;
    const randomWin = Math.random() < rtp;
    let winAmount = 0;

    if (randomWin) {
      // Win: pay out 2x-5x the bet based on RTP
      const multiplier = rtp > 0.98 ? 2 : rtp > 0.96 ? 3 : 5;
      winAmount = Math.floor(betAmount * multiplier);
    }

    if (winAmount > 0) {
      wallet.goldCoins += winAmount;
    }

    wallets.set(userId, wallet);

    res.json({
      success: true,
      gameId,
      betAmount,
      winAmount,
      newBalance: wallet.goldCoins,
    } as GameResult);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error",
    } as GameResult);
  }
};

export const handleGetGameStats: RequestHandler = (req, res) => {
  try {
    const gameId = req.params.gameId;

    if (!gameId) {
      return res.status(400).json({
        success: false,
        message: "Game ID required",
      });
    }

    const rtp = GAME_RTP[gameId] || 0.96;

    res.json({
      success: true,
      gameId,
      rtp: (rtp * 100).toFixed(2) + "%",
      volatility: rtp > 0.98 ? "Low" : rtp > 0.96 ? "Medium" : "High",
      totalPlayed: Math.floor(Math.random() * 50000),
      totalWinnings: Math.floor(Math.random() * 1000000),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const handleDailyBonus: RequestHandler = (req, res) => {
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
      };
    }

    // Random bonus between 100-500 coins
    const bonusCoins = Math.floor(Math.random() * 400) + 100;
    wallet.goldCoins += bonusCoins;
    wallets.set(userId, wallet);

    res.json({
      success: true,
      message: "Daily bonus claimed",
      bonusCoins,
      newBalance: wallet.goldCoins,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
