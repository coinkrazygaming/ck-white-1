import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import {
  handleSignup,
  handleLogin,
  handleLogout,
  handleGetUser,
} from "./routes/auth";
import {
  handleGetWallet,
  handleDeposit,
  handleWithdraw,
  handleAddBonus,
} from "./routes/wallet";
import {
  handleLaunchGame,
  handleGetGameStats,
  handleDailyBonus,
} from "./routes/games";
import {
  handleCreatePayment,
  handlePayPalWebhook,
  handleStripeWebhook,
  handleGetTransaction,
  handleGetPaymentMethods,
  handleGetCoinPackages,
} from "./routes/payments";

// Middleware to extract userId from token (simplified for demo)
const authMiddleware = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  const token = req.headers.authorization?.replace("Bearer ", "");
  if (token) {
    // In production, verify JWT token here
    (req as any).userId = token.split("-")[0];
  }
  next();
};

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(authMiddleware);

  // Health check
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "pong";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  // Auth Routes
  app.post("/api/auth/signup", handleSignup);
  app.post("/api/auth/login", handleLogin);
  app.post("/api/auth/logout", handleLogout);
  app.get("/api/auth/user", handleGetUser);

  // Wallet Routes
  app.get("/api/wallet", handleGetWallet);
  app.post("/api/wallet/deposit", handleDeposit);
  app.post("/api/wallet/withdraw", handleWithdraw);
  app.post("/api/wallet/bonus", handleAddBonus);

  // Game Routes
  app.post("/api/games/launch", handleLaunchGame);
  app.get("/api/games/:gameId/stats", handleGetGameStats);
  app.post("/api/games/daily-bonus", handleDailyBonus);

  // Payment Routes
  app.post("/api/payments/create", handleCreatePayment);
  app.post("/api/payments/webhooks/paypal", handlePayPalWebhook);
  app.post("/api/payments/webhooks/stripe", handleStripeWebhook);
  app.get("/api/payments/transaction/:transactionId", handleGetTransaction);
  app.get("/api/payments/methods", handleGetPaymentMethods);
  app.get("/api/payments/packages", handleGetCoinPackages);

  return app;
}
