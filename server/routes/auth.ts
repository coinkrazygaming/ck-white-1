import { RequestHandler } from "express";
import { AuthResponse, LoginRequest, SignupRequest, User } from "@shared/api";

// Mock database for demo purposes
const users: Map<string, any> = new Map();
const sessions: Map<string, string> = new Map();

// Default admin user
users.set("admin@coinkrazy.com", {
  id: "admin-001",
  email: "admin@coinkrazy.com",
  password: "admin123", // In production, this would be hashed
  name: "Admin",
  goldCoins: 1000000,
  sweepCoins: 10000,
  vipLevel: "Platinum",
  createdAt: new Date().toISOString(),
  isAdmin: true,
});

export const handleSignup: RequestHandler = async (req, res) => {
  try {
    const { email, password, name } = req.body as SignupRequest;

    if (!email || !password || !name) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
      } as AuthResponse);
    }

    if (users.has(email)) {
      return res.status(409).json({
        success: false,
        message: "Email already registered",
      } as AuthResponse);
    }

    const userId = `user-${Date.now()}`;
    const newUser = {
      id: userId,
      email,
      password, // In production: bcrypt.hash(password)
      name,
      goldCoins: 10000,
      sweepCoins: 10,
      vipLevel: "Bronze",
      createdAt: new Date().toISOString(),
    };

    users.set(email, newUser);

    const token = generateToken(userId);
    sessions.set(token, userId);

    res.status(201).json({
      success: true,
      message: "Account created successfully",
      user: {
        id: newUser.id,
        email: newUser.email,
        name: newUser.name,
        goldCoins: newUser.goldCoins,
        sweepCoins: newUser.sweepCoins,
        vipLevel: newUser.vipLevel,
        createdAt: newUser.createdAt,
      },
      token,
    } as AuthResponse);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error",
    } as AuthResponse);
  }
};

export const handleLogin: RequestHandler = async (req, res) => {
  try {
    const { email, password } = req.body as LoginRequest;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password required",
      } as AuthResponse);
    }

    const user = users.get(email);

    if (!user || user.password !== password) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      } as AuthResponse);
    }

    const token = generateToken(user.id);
    sessions.set(token, user.id);

    res.json({
      success: true,
      message: "Login successful",
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        goldCoins: user.goldCoins,
        sweepCoins: user.sweepCoins,
        vipLevel: user.vipLevel,
        createdAt: user.createdAt,
      },
      token,
    } as AuthResponse);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error",
    } as AuthResponse);
  }
};

export const handleLogout: RequestHandler = (req, res) => {
  try {
    const token = req.headers.authorization?.replace("Bearer ", "");
    if (token) {
      sessions.delete(token);
    }

    res.json({
      success: true,
      message: "Logged out successfully",
    } as AuthResponse);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error",
    } as AuthResponse);
  }
};

export const handleGetUser: RequestHandler = (req, res) => {
  try {
    const token = req.headers.authorization?.replace("Bearer ", "");

    if (!token || !sessions.has(token)) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      } as AuthResponse);
    }

    const userId = sessions.get(token);
    let user;

    for (const u of users.values()) {
      if (u.id === userId) {
        user = u;
        break;
      }
    }

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      } as AuthResponse);
    }

    res.json({
      success: true,
      message: "User retrieved",
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        goldCoins: user.goldCoins,
        sweepCoins: user.sweepCoins,
        vipLevel: user.vipLevel,
        createdAt: user.createdAt,
      },
    } as AuthResponse);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error",
    } as AuthResponse);
  }
};

function generateToken(userId: string): string {
  return `${userId}-${Math.random().toString(36).substr(2, 9)}`;
}
