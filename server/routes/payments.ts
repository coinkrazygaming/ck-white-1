import { RequestHandler } from "express";
import { PaymentRequest, PaymentResponse } from "@shared/api";

// Mock transactions database
const transactions: any[] = [];

export const handleCreatePayment: RequestHandler = async (req, res) => {
  try {
    const userId = (req as any).userId;
    const { amount, coinPackage, paymentMethod } = req.body as PaymentRequest;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      } as PaymentResponse);
    }

    if (!amount || amount <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid amount",
      } as PaymentResponse);
    }

    const transactionId = `txn-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    const transaction = {
      id: transactionId,
      userId,
      amount,
      coinPackage,
      paymentMethod,
      status: "Processing",
      createdAt: new Date().toISOString(),
    };

    transactions.push(transaction);

    // Simulate payment processing
    setTimeout(() => {
      const idx = transactions.findIndex((t) => t.id === transactionId);
      if (idx !== -1) {
        transactions[idx].status = "Completed";
      }
    }, 2000);

    res.status(201).json({
      success: true,
      message: "Payment initiated",
      transactionId,
      status: "Processing",
    } as PaymentResponse);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Payment processing failed",
    } as PaymentResponse);
  }
};

export const handlePayPalWebhook: RequestHandler = async (req, res) => {
  try {
    const { id, status, custom_id } = req.body;

    if (status === "COMPLETED") {
      const transaction = transactions.find((t) => t.id === custom_id);
      if (transaction) {
        transaction.status = "Completed";
        transaction.paypalTransactionId = id;

        // Credit coins to user (handled by frontend/wallet API)
        res.json({
          success: true,
          message: "Payment verified",
        });
      } else {
        res.status(404).json({
          success: false,
          message: "Transaction not found",
        });
      }
    } else {
      res.json({
        success: true,
        message: "Webhook received",
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Webhook processing failed",
    });
  }
};

export const handleStripeWebhook: RequestHandler = async (req, res) => {
  try {
    const { type, data } = req.body;

    if (type === "payment_intent.succeeded") {
      const { id, metadata } = data.object;
      const transaction = transactions.find(
        (t) => t.id === metadata?.transaction_id
      );

      if (transaction) {
        transaction.status = "Completed";
        transaction.stripePaymentIntentId = id;
      }
    }

    res.json({
      received: true,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Webhook processing failed",
    });
  }
};

export const handleGetTransaction: RequestHandler = (req, res) => {
  try {
    const { transactionId } = req.params;

    const transaction = transactions.find((t) => t.id === transactionId);

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: "Transaction not found",
      });
    }

    res.json({
      success: true,
      transaction,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to retrieve transaction",
    });
  }
};

export const handleGetPaymentMethods: RequestHandler = (req, res) => {
  try {
    const paymentMethods = [
      {
        id: "paypal",
        name: "PayPal",
        icon: "paypal.svg",
        enabled: true,
      },
      {
        id: "stripe",
        name: "Credit Card (Stripe)",
        icon: "stripe.svg",
        enabled: true,
      },
      {
        id: "google-pay",
        name: "Google Pay",
        icon: "google-pay.svg",
        enabled: true,
      },
      {
        id: "apple-pay",
        name: "Apple Pay",
        icon: "apple-pay.svg",
        enabled: true,
      },
    ];

    res.json({
      success: true,
      paymentMethods,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to retrieve payment methods",
    });
  }
};

export const handleGetCoinPackages: RequestHandler = (req, res) => {
  try {
    const packages = [
      {
        id: "pkg-1",
        goldCoins: 1000,
        price: 4.99,
        bonus: 100,
        popular: false,
      },
      {
        id: "pkg-2",
        goldCoins: 5000,
        price: 19.99,
        bonus: 750,
        popular: false,
      },
      {
        id: "pkg-3",
        goldCoins: 10000,
        price: 39.99,
        bonus: 2000,
        popular: true,
      },
      {
        id: "pkg-4",
        goldCoins: 50000,
        price: 179.99,
        bonus: 15000,
        popular: false,
      },
      {
        id: "pkg-5",
        goldCoins: 100000,
        price: 349.99,
        bonus: 35000,
        popular: false,
      },
      {
        id: "pkg-6",
        goldCoins: 250000,
        price: 799.99,
        bonus: 100000,
        popular: false,
      },
    ];

    res.json({
      success: true,
      packages,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to retrieve coin packages",
    });
  }
};
