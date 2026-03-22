import { Link } from "react-router-dom";
import { Wallet, TrendingUp, Gift, LogOut, Settings, Download, History, User } from "lucide-react";

export default function Dashboard() {
  // Mock user data - in real app, this would come from auth/API
  const user = {
    name: "Player One",
    email: "player@coinkrazy.com",
    goldCoins: 15250,
    sweepCoins: 127.50,
    joinDate: "2024-01-15",
    vipLevel: "Silver",
  };

  const recentGames = [
    { id: 1, name: "Lucky Slots", betAmount: 250, result: "Won", winAmount: 750, date: "2024-03-20" },
    { id: 2, name: "Blackjack Pro", betAmount: 500, result: "Lost", winAmount: 0, date: "2024-03-20" },
    { id: 3, name: "Poker Night", betAmount: 100, result: "Won", winAmount: 450, date: "2024-03-19" },
    { id: 4, name: "Roulette Royale", betAmount: 1000, result: "Won", winAmount: 2500, date: "2024-03-19" },
    { id: 5, name: "Arcade Rush", betAmount: 75, result: "Lost", winAmount: 0, date: "2024-03-18" },
  ];

  return (
    <div className="w-full min-h-screen bg-gradient-to-b from-muted/30 to-background">
      {/* Header */}
      <div className="border-b border-border bg-card">
        <div className="container py-8">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h1 className="text-4xl font-black mb-2">Welcome back, {user.name}!</h1>
              <p className="text-muted-foreground">
                VIP {user.vipLevel} • Member since {new Date(user.joinDate).toLocaleDateString()}
              </p>
            </div>
            <div className="flex gap-2">
              <button className="p-2 rounded-lg hover:bg-muted transition-colors">
                <Settings className="w-6 h-6" />
              </button>
              <button className="p-2 rounded-lg hover:bg-muted transition-colors">
                <LogOut className="w-6 h-6 text-destructive" />
              </button>
            </div>
          </div>

          {/* Wallet Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Gold Coins */}
            <div className="p-6 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 text-gold-950 shadow-lg">
              <Wallet className="w-8 h-8 mb-3 opacity-80" />
              <p className="text-sm font-semibold opacity-80 mb-2">Gold Coins</p>
              <div className="text-4xl font-black mb-2">
                {user.goldCoins.toLocaleString()}
              </div>
              <Link
                to="/store"
                className="text-sm font-bold hover:underline opacity-80 hover:opacity-100 transition-opacity"
              >
                Buy More →
              </Link>
            </div>

            {/* Sweep Coins */}
            <div className="p-6 rounded-xl bg-gradient-to-br from-green-400 to-emerald-600 text-green-950 shadow-lg">
              <TrendingUp className="w-8 h-8 mb-3 opacity-80" />
              <p className="text-sm font-semibold opacity-80 mb-2">Sweep Coins</p>
              <div className="text-4xl font-black mb-2">
                ${user.sweepCoins.toFixed(2)}
              </div>
              <Link
                to="/withdraw"
                className="text-sm font-bold hover:underline opacity-80 hover:opacity-100 transition-opacity"
              >
                Withdraw →
              </Link>
            </div>

            {/* Total Winnings */}
            <div className="p-6 rounded-xl bg-gradient-to-br from-primary to-blue-700 text-white shadow-lg">
              <Gift className="w-8 h-8 mb-3 opacity-80" />
              <p className="text-sm font-semibold opacity-80 mb-2">Total Winnings</p>
              <div className="text-4xl font-black mb-2">$3,850</div>
              <p className="text-sm opacity-80">This month</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Quick Actions */}
            <div>
              <h2 className="text-2xl font-bold mb-6">Quick Actions</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Link
                  to="/lobby"
                  className="p-6 rounded-xl border-2 border-border hover:border-primary transition-colors group"
                >
                  <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">🎮</div>
                  <h3 className="font-bold mb-2">Play Games</h3>
                  <p className="text-sm text-muted-foreground">
                    Browse our game collection
                  </p>
                </Link>

                <Link
                  to="/store"
                  className="p-6 rounded-xl border-2 border-border hover:border-primary transition-colors group"
                >
                  <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">💰</div>
                  <h3 className="font-bold mb-2">Buy Coins</h3>
                  <p className="text-sm text-muted-foreground">
                    Get more Gold Coins
                  </p>
                </Link>

                <Link
                  to="/withdraw"
                  className="p-6 rounded-xl border-2 border-border hover:border-primary transition-colors group"
                >
                  <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">💳</div>
                  <h3 className="font-bold mb-2">Withdraw</h3>
                  <p className="text-sm text-muted-foreground">
                    Cash out your winnings
                  </p>
                </Link>

                <div className="p-6 rounded-xl border-2 border-border hover:border-gold-500 transition-colors group cursor-pointer">
                  <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">🎡</div>
                  <h3 className="font-bold mb-2">Daily Spin</h3>
                  <p className="text-sm text-muted-foreground">
                    Win free coins daily
                  </p>
                </div>
              </div>
            </div>

            {/* Recent Games */}
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Recent Games</h2>
                <Link
                  to="#"
                  className="text-primary font-semibold hover:underline flex items-center gap-2"
                >
                  <History className="w-4 h-4" />
                  View All
                </Link>
              </div>

              <div className="space-y-2">
                {recentGames.map((game) => (
                  <div
                    key={game.id}
                    className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted transition-colors"
                  >
                    <div className="flex-1">
                      <h3 className="font-bold">{game.name}</h3>
                      <p className="text-xs text-muted-foreground">
                        {new Date(game.date).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-semibold">
                        Bet: {game.betAmount} GC
                      </div>
                      <div
                        className={`text-sm font-bold ${
                          game.result === "Won"
                            ? "text-green-600 dark:text-green-400"
                            : "text-destructive"
                        }`}
                      >
                        {game.result === "Won" ? (
                          <>+{game.winAmount} GC</>
                        ) : (
                          <>-{game.betAmount} GC</>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Profile Card */}
            <div className="p-6 rounded-xl border border-border bg-card">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-gold-500 flex items-center justify-center text-white text-2xl font-bold">
                  {user.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold">{user.name}</h3>
                  <p className="text-sm text-muted-foreground">{user.email}</p>
                </div>
              </div>

              <button className="w-full px-4 py-2 rounded-lg border border-border hover:bg-muted transition-colors flex items-center justify-center gap-2 font-semibold mb-3">
                <User className="w-4 h-4" />
                Edit Profile
              </button>

              <button className="w-full px-4 py-2 rounded-lg border border-border hover:bg-muted transition-colors flex items-center justify-center gap-2 font-semibold">
                <Settings className="w-4 h-4" />
                Account Settings
              </button>
            </div>

            {/* Promotions */}
            <div className="p-6 rounded-xl border border-border bg-gradient-to-br from-primary/10 to-gold-500/10">
              <h3 className="font-bold mb-4">Active Bonuses</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-semibold">Welcome Bonus</span>
                    <span className="text-xs text-muted-foreground">75%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-gold-500 h-2 rounded-full" style={{ width: "75%" }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-semibold">Daily Bonus</span>
                    <span className="text-xs text-muted-foreground">100%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: "100%" }} />
                  </div>
                </div>
              </div>
            </div>

            {/* VIP Status */}
            <div className="p-6 rounded-xl border border-gold-500/30 bg-gold-500/5">
              <div className="text-center mb-4">
                <div className="text-3xl mb-2">👑</div>
                <h3 className="font-bold text-lg">VIP {user.vipLevel}</h3>
                <p className="text-xs text-muted-foreground mt-1">
                  2,500 points to next level
                </p>
              </div>
              <button className="w-full px-4 py-2 rounded-lg bg-gold-500 text-gold-950 font-bold hover:bg-gold-600 transition-colors">
                View Benefits
              </button>
            </div>

            {/* Support */}
            <div className="p-6 rounded-xl border border-border text-center">
              <p className="text-sm text-muted-foreground mb-4">
                Need help? Our support team is available 24/7
              </p>
              <button className="w-full px-4 py-2 rounded-lg bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-colors">
                Contact Support
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
