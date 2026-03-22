/**
 * Shared code between client and server
 * Useful to share types between client and server
 * and/or small pure JS functions that can be used on both client and server
 */

/**
 * Example response type for /api/demo
 */
export interface DemoResponse {
  message: string;
}

// User & Auth Types
export interface User {
  id: string;
  email: string;
  name: string;
  goldCoins: number;
  sweepCoins: number;
  vipLevel: string;
  createdAt: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  user?: User;
  token?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface SignupRequest {
  email: string;
  password: string;
  name: string;
}

// Wallet Types
export interface WalletResponse {
  goldCoins: number;
  sweepCoins: number;
}

export interface DepositRequest {
  amount: number;
  paymentMethod: string;
}

export interface WithdrawalRequest {
  amount: number;
  method: "bank" | "cashapp";
  bankDetails?: {
    accountName: string;
    accountNumber: string;
    routingNumber: string;
  };
  cashAppTag?: string;
}

// Game Types
export interface LaunchGameRequest {
  gameId: string;
  betAmount: number;
}

export interface GameResult {
  success: boolean;
  gameId: string;
  betAmount: number;
  winAmount: number;
  newBalance: number;
}

// Payment Types
export interface PaymentRequest {
  amount: number;
  coinPackage: string;
  paymentMethod: string;
}

export interface PaymentResponse {
  success: boolean;
  transactionId: string;
  status: string;
}
