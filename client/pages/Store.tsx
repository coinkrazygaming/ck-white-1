import { useState } from "react";
import { Coins, Shield, Zap, TrendingUp, CreditCard, Smartphone } from "lucide-react";

const COIN_PACKAGES = [
  {
    id: 1,
    goldCoins: 1000,
    goldPrice: 4.99,
    sweepCoins: 100,
    bonus: 100,
    popular: false,
  },
  {
    id: 2,
    goldCoins: 5000,
    goldPrice: 19.99,
    sweepCoins: 500,
    bonus: 750,
    popular: false,
  },
  {
    id: 3,
    goldCoins: 10000,
    goldPrice: 39.99,
    sweepCoins: 1000,
    bonus: 2000,
    popular: true,
  },
  {
    id: 4,
    goldCoins: 50000,
    goldPrice: 179.99,
    sweepCoins: 5000,
    bonus: 15000,
    popular: false,
  },
  {
    id: 5,
    goldCoins: 100000,
    goldPrice: 349.99,
    sweepCoins: 10000,
    bonus: 35000,
    popular: false,
  },
  {
    id: 6,
    goldCoins: 250000,
    goldPrice: 799.99,
    sweepCoins: 25000,
    bonus: 100000,
    popular: false,
  },
];

const PAYMENT_METHODS = [
  { id: "paypal", name: "PayPal", icon: "💳" },
  { id: "credit", name: "Credit Card", icon: "💰" },
  { id: "google", name: "Google Pay", icon: "🔵" },
  { id: "apple", name: "Apple Pay", icon: "🍎" },
];

export default function Store() {
  const [selectedPackage, setSelectedPackage] = useState<number | null>(3);
  const [selectedPayment, setSelectedPayment] = useState("paypal");
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePurchase = async () => {
    setIsProcessing(true);
    try {
      // Simulate payment processing
      await new Promise((resolve) => setTimeout(resolve, 2000));
      alert("Purchase successful! Your coins will be added shortly.");
      setSelectedPackage(null);
    } finally {
      setIsProcessing(false);
    }
  };

  const selected = COIN_PACKAGES.find((pkg) => pkg.id === selectedPackage);

  return (
    <div className="w-full">
      {/* Header */}
      <div className="border-b border-border bg-card py-12">
        <div className="container text-center">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 rounded-full bg-gold-100 dark:bg-gold-900/30 text-gold-700 dark:text-gold-300 text-sm font-semibold">
              💰 Premium Store
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black mb-4">
            Gold Coin Store
          </h1>
          <p className="text-muted-foreground text-lg">
            Get more coins and unlock exclusive rewards
          </p>
        </div>
      </div>

      <div className="container py-16">
        {/* Packages Grid */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-8">Choose Your Package</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {COIN_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                onClick={() => setSelectedPackage(pkg.id)}
                className={`relative p-8 rounded-2xl border-2 cursor-pointer transition-all ${
                  selectedPackage === pkg.id
                    ? "border-primary bg-primary/5 shadow-lg"
                    : "border-border hover:border-primary hover:shadow-md"
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="px-4 py-1 rounded-full bg-gold-500 text-casino-navy text-xs font-bold">
                      ⭐ MOST POPULAR
                    </span>
                  </div>
                )}

                <div className="text-center">
                  <div className="text-6xl font-black text-gold-500 mb-2">
                    {(pkg.goldCoins / 1000).toFixed(0)}K
                  </div>
                  <p className="text-muted-foreground text-sm mb-6">
                    Gold Coins
                  </p>

                  <div className="bg-muted rounded-lg p-4 mb-6">
                    <div className="text-2xl font-black text-primary mb-2">
                      {pkg.goldPrice}
                    </div>
                    <p className="text-xs text-muted-foreground">USD</p>
                  </div>

                  <div className="space-y-3 text-sm mb-6">
                    <div className="flex items-center justify-between text-left">
                      <span className="text-muted-foreground">Gold Coins:</span>
                      <span className="font-bold">{pkg.goldCoins.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between text-left">
                      <span className="text-muted-foreground">Sweep Coins:</span>
                      <span className="font-bold text-green-600 dark:text-green-400">
                        +{pkg.sweepCoins}
                      </span>
                    </div>
                    <div className="border-t border-border pt-3 flex items-center justify-between text-left">
                      <span className="text-muted-foreground">Bonus:</span>
                      <span className="font-bold text-gold-500">
                        +{pkg.bonus.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <button
                    className={`w-full py-2 rounded-lg font-bold transition-colors ${
                      selectedPackage === pkg.id
                        ? "bg-primary text-primary-foreground"
                        : "border border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                    }`}
                  >
                    {selectedPackage === pkg.id ? "✓ Selected" : "Select"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Checkout Section */}
        {selectedPackage && selected && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Payment Methods */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold mb-6">Payment Method</h2>

              <div className="space-y-4 mb-8">
                {PAYMENT_METHODS.map((method) => (
                  <label
                    key={method.id}
                    className={`flex items-center gap-4 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      selectedPayment === method.id
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={method.id}
                      checked={selectedPayment === method.id}
                      onChange={(e) => setSelectedPayment(e.target.value)}
                      className="w-5 h-5 cursor-pointer"
                    />
                    <span className="text-2xl">{method.icon}</span>
                    <span className="font-bold">{method.name}</span>
                  </label>
                ))}
              </div>

              {/* Order Summary */}
              <div className="border-t border-border pt-8">
                <h3 className="text-xl font-bold mb-6">Order Summary</h3>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Package:</span>
                    <span className="font-bold">
                      {selected.goldCoins.toLocaleString()} Gold Coins
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Sweep Coins:</span>
                    <span className="font-bold text-green-600 dark:text-green-400">
                      +{selected.sweepCoins}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Bonus Coins:</span>
                    <span className="font-bold text-gold-500">
                      +{selected.bonus.toLocaleString()}
                    </span>
                  </div>
                  <div className="border-t border-border pt-3 flex justify-between items-center text-lg">
                    <span className="font-bold">Total:</span>
                    <span className="text-2xl font-black text-primary">
                      ${selected.goldPrice.toFixed(2)}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handlePurchase}
                  disabled={isProcessing}
                  className={`w-full casino-button-primary rounded-lg flex items-center justify-center gap-2 ${
                    isProcessing ? "opacity-50 cursor-not-allowed" : ""
                  }`}
                >
                  {isProcessing ? (
                    <>
                      <div className="animate-spin">⏳</div>
                      Processing...
                    </>
                  ) : (
                    <>
                      <CreditCard className="w-5 h-5" />
                      Proceed to Checkout
                    </>
                  )}
                </button>

                <p className="text-xs text-muted-foreground text-center mt-4">
                  ✓ Secure Payment Processing
                </p>
              </div>
            </div>

            {/* Trust & Benefits */}
            <div>
              <h3 className="text-xl font-bold mb-6">Why Buy Here?</h3>

              <div className="space-y-4">
                <div className="flex gap-3">
                  <Shield className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-sm">100% Secure</h4>
                    <p className="text-xs text-muted-foreground">
                      Encrypted payments
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Zap className="w-6 h-6 text-gold-500 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-sm">Instant Delivery</h4>
                    <p className="text-xs text-muted-foreground">
                      Coins added instantly
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <TrendingUp className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-sm">Best Value</h4>
                    <p className="text-xs text-muted-foreground">
                      Bonus coins included
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Coins className="w-6 h-6 text-gold-500 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-sm">24/7 Support</h4>
                    <p className="text-xs text-muted-foreground">
                      Help whenever needed
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-4 rounded-lg bg-muted">
                <p className="text-xs text-muted-foreground">
                  💡 Pro tip: Buy larger packages to get more bonus coins!
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Special Offers */}
        <div className="mt-20 border-t border-border pt-16">
          <h2 className="text-2xl font-bold mb-8">Special Offers</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl bg-gradient-to-br from-primary/10 to-gold-500/10 border border-primary/20">
              <Smartphone className="w-10 h-10 text-primary mb-4" />
              <h3 className="font-bold mb-2">Mobile Exclusive</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Get 20% extra coins when you buy on mobile!
              </p>
              <button className="text-primary font-bold text-sm hover:underline">
                Learn More →
              </button>
            </div>

            <div className="p-6 rounded-xl bg-gradient-to-br from-gold-500/10 to-primary/10 border border-gold-500/20">
              <TrendingUp className="w-10 h-10 text-gold-500 mb-4" />
              <h3 className="font-bold mb-2">Weekly Bonus</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Get 5% cashback on every purchase this week!
              </p>
              <button className="text-gold-600 dark:text-gold-400 font-bold text-sm hover:underline">
                Learn More →
              </button>
            </div>

            <div className="p-6 rounded-xl bg-gradient-to-br from-primary/10 to-green-500/10 border border-primary/20">
              <Coins className="w-10 h-10 text-primary mb-4" />
              <h3 className="font-bold mb-2">Refer & Earn</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Earn coins when your friends make purchases!
              </p>
              <button className="text-primary font-bold text-sm hover:underline">
                Learn More →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
