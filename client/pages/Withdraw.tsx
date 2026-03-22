import { useState } from "react";
import { DollarSign, Smartphone, Building2, AlertCircle } from "lucide-react";

const WITHDRAWAL_METHODS = [
  {
    id: "bank",
    name: "Bank Transfer",
    icon: Building2,
    fee: "FREE",
    time: "3-5 business days",
    description: "Direct transfer to your bank account",
    fields: [
      { name: "accountName", label: "Account Name", required: true },
      { name: "accountNumber", label: "Account Number", required: true },
      { name: "routingNumber", label: "Routing Number", required: true },
    ],
  },
  {
    id: "cashapp",
    name: "Cash App",
    icon: Smartphone,
    fee: "$5.00",
    time: "Instant",
    description: "Fast transfer to your Cash App",
    fields: [
      { name: "cashappTag", label: "Cash App $-Tag", required: true },
    ],
  },
];

export default function Withdraw() {
  const [selectedMethod, setSelectedMethod] = useState("bank");
  const [withdrawAmount, setWithdrawAmount] = useState(50);
  const [isProcessing, setIsProcessing] = useState(false);
  const [formData, setFormData] = useState({
    accountName: "",
    accountNumber: "",
    routingNumber: "",
    cashappTag: "",
  });

  const method = WITHDRAWAL_METHODS.find((m) => m.id === selectedMethod);
  const fee = selectedMethod === "cashapp" ? 5 : 0;
  const totalReceived = withdrawAmount - fee;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleWithdraw = async () => {
    setIsProcessing(true);
    try {
      // Simulate processing
      await new Promise((resolve) => setTimeout(resolve, 2000));
      alert("Withdrawal request submitted successfully!");
      setFormData({ accountName: "", accountNumber: "", routingNumber: "", cashappTag: "" });
      setWithdrawAmount(50);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-gradient-to-b from-muted/30 to-background">
      {/* Header */}
      <div className="border-b border-border bg-card py-12">
        <div className="container text-center">
          <DollarSign className="w-12 h-12 mx-auto mb-4 text-gold-500" />
          <h1 className="text-4xl md:text-5xl font-black mb-4">Withdraw Funds</h1>
          <p className="text-muted-foreground text-lg">
            Cash out your Sweep Coins easily and securely
          </p>
        </div>
      </div>

      <div className="container py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Info Alert */}
            <div className="p-4 rounded-lg bg-primary/10 border border-primary/20 flex gap-3 mb-8">
              <AlertCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-semibold mb-1">Minimum Withdrawal</p>
                <p className="text-muted-foreground">
                  You must have at least $10 in Sweep Coins to withdraw.
                </p>
              </div>
            </div>

            {/* Withdrawal Methods */}
            <h2 className="text-2xl font-bold mb-6">Select Withdrawal Method</h2>

            <div className="grid gap-4 mb-8">
              {WITHDRAWAL_METHODS.map((method) => {
                const Icon = method.icon;
                return (
                  <label
                    key={method.id}
                    className={`relative p-6 rounded-lg border-2 cursor-pointer transition-all ${
                      selectedMethod === method.id
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary"
                    }`}
                  >
                    <input
                      type="radio"
                      name="method"
                      value={method.id}
                      checked={selectedMethod === method.id}
                      onChange={(e) => setSelectedMethod(e.target.value)}
                      className="absolute top-6 right-6 w-5 h-5 cursor-pointer"
                    />

                    <div className="flex gap-4 pr-12">
                      <Icon className="w-8 h-8 text-primary flex-shrink-0" />
                      <div className="flex-1">
                        <h3 className="font-bold text-lg mb-1">{method.name}</h3>
                        <p className="text-sm text-muted-foreground mb-3">
                          {method.description}
                        </p>
                        <div className="flex gap-6 text-sm">
                          <span className="font-semibold">
                            Fee: <span className="text-gold-600 dark:text-gold-400">{method.fee}</span>
                          </span>
                          <span className="font-semibold">
                            Time: <span className="text-primary">{method.time}</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </label>
                );
              })}
            </div>

            {/* Withdrawal Details */}
            {method && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold mb-4">{method.name} Details</h3>
                  <div className="space-y-4">
                    {method.fields.map((field) => (
                      <div key={field.name}>
                        <label className="block text-sm font-semibold mb-2">
                          {field.label}
                          {field.required && <span className="text-destructive">*</span>}
                        </label>
                        <input
                          type="text"
                          name={field.name}
                          value={formData[field.name as keyof typeof formData]}
                          onChange={handleInputChange}
                          placeholder={`Enter your ${field.label.toLowerCase()}`}
                          className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Withdrawal Amount */}
                <div>
                  <h3 className="text-xl font-bold mb-4">Withdrawal Amount</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold mb-2">
                        Amount (USD)*
                      </label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 transform -translate-y-1/2 font-semibold">
                          $
                        </span>
                        <input
                          type="number"
                          min="10"
                          max="10000"
                          step="0.01"
                          value={withdrawAmount}
                          onChange={(e) => setWithdrawAmount(parseFloat(e.target.value))}
                          className="w-full pl-8 pr-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">
                        Minimum: $10 • Maximum: $10,000
                      </p>
                    </div>

                    {/* Quick Amount Buttons */}
                    <div className="flex flex-wrap gap-2">
                      {[50, 100, 250, 500].map((amount) => (
                        <button
                          key={amount}
                          onClick={() => setWithdrawAmount(amount)}
                          className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                            withdrawAmount === amount
                              ? "bg-primary text-primary-foreground"
                              : "border border-border hover:border-primary"
                          }`}
                        >
                          ${amount}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Summary */}
                <div className="p-6 rounded-lg border border-border bg-card">
                  <h3 className="font-bold mb-4">Withdrawal Summary</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Withdrawal Amount:</span>
                      <span className="font-bold">${withdrawAmount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">{method.name} Fee:</span>
                      <span className="font-bold text-destructive">
                        {fee > 0 ? `-$${fee.toFixed(2)}` : "FREE"}
                      </span>
                    </div>
                    <div className="border-t border-border pt-3 flex justify-between items-center">
                      <span className="font-bold">You'll Receive:</span>
                      <span className="text-2xl font-black text-gold-600 dark:text-gold-400">
                        ${totalReceived.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  onClick={handleWithdraw}
                  disabled={isProcessing || !withdrawAmount || withdrawAmount < 10}
                  className={`w-full casino-button-primary rounded-lg flex items-center justify-center gap-2 ${
                    isProcessing || !withdrawAmount || withdrawAmount < 10
                      ? "opacity-50 cursor-not-allowed"
                      : ""
                  }`}
                >
                  {isProcessing ? (
                    <>
                      <div className="animate-spin">⏳</div>
                      Processing...
                    </>
                  ) : (
                    <>
                      <DollarSign className="w-5 h-5" />
                      Request Withdrawal
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

          {/* Sidebar - Account Info */}
          <div className="space-y-6">
            {/* Available Balance */}
            <div className="p-6 rounded-xl bg-gradient-to-br from-green-400 to-emerald-600 text-green-950 shadow-lg">
              <p className="text-sm font-semibold opacity-80 mb-2">Available Balance</p>
              <div className="text-4xl font-black mb-4">$127.50</div>
              <p className="text-xs opacity-80">
                Sweep Coins ready to withdraw
              </p>
            </div>

            {/* Recent Withdrawals */}
            <div className="p-6 rounded-xl border border-border bg-card">
              <h3 className="font-bold mb-4">Recent Withdrawals</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-start pb-3 border-b border-border">
                  <div>
                    <p className="font-semibold text-sm">Bank Transfer</p>
                    <p className="text-xs text-muted-foreground">Mar 18, 2024</p>
                  </div>
                  <p className="font-bold">$100.00</p>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold text-sm">Cash App</p>
                    <p className="text-xs text-muted-foreground">Mar 10, 2024</p>
                  </div>
                  <p className="font-bold">$50.00</p>
                </div>
              </div>
            </div>

            {/* FAQ */}
            <div className="p-6 rounded-xl border border-border bg-card">
              <h3 className="font-bold mb-4">Withdrawal FAQ</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="font-semibold mb-1">How long does it take?</p>
                  <p className="text-muted-foreground">
                    Bank transfers: 3-5 days, Cash App: Instant
                  </p>
                </div>
                <div>
                  <p className="font-semibold mb-1">What's the minimum?</p>
                  <p className="text-muted-foreground">$10 minimum withdrawal</p>
                </div>
              </div>
            </div>

            {/* Support */}
            <button className="w-full p-4 rounded-lg border border-border hover:bg-muted transition-colors text-center">
              <p className="font-semibold mb-1">Need Help?</p>
              <p className="text-xs text-muted-foreground">Contact our support team</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
