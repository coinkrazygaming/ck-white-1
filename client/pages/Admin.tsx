import { useState } from "react";
import { Users, TrendingUp, DollarSign, Settings, Eye, Edit, Trash2 } from "lucide-react";

const ADMIN_TABS = [
  { id: "dashboard", label: "Dashboard" },
  { id: "users", label: "Users" },
  { id: "transactions", label: "Transactions" },
  { id: "packages", label: "Coin Packages" },
  { id: "bonuses", label: "Bonuses" },
  { id: "withdrawals", label: "Withdrawals" },
  { id: "settings", label: "Settings" },
];

const USERS = [
  {
    id: 1,
    name: "Player One",
    email: "player1@coinkrazy.com",
    joinDate: "2024-01-15",
    goldCoins: 5000,
    sweepCoins: 150.50,
    status: "Active",
    vipLevel: "Silver",
  },
  {
    id: 2,
    name: "Player Two",
    email: "player2@coinkrazy.com",
    joinDate: "2024-02-10",
    goldCoins: 12000,
    sweepCoins: 500.00,
    status: "Active",
    vipLevel: "Gold",
  },
  {
    id: 3,
    name: "Player Three",
    email: "player3@coinkrazy.com",
    joinDate: "2024-03-01",
    goldCoins: 2500,
    sweepCoins: 50.25,
    status: "Suspended",
    vipLevel: "Bronze",
  },
];

const TRANSACTIONS = [
  {
    id: 1,
    user: "Player One",
    type: "Purchase",
    amount: 39.99,
    coins: 10000,
    date: "2024-03-20",
    status: "Completed",
  },
  {
    id: 2,
    user: "Player Two",
    type: "Withdrawal",
    amount: -100.00,
    coins: -1000,
    date: "2024-03-19",
    status: "Pending",
  },
  {
    id: 3,
    user: "Player One",
    type: "Bonus",
    amount: 0,
    coins: 500,
    date: "2024-03-18",
    status: "Completed",
  },
];

export default function Admin() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [selectedUser, setSelectedUser] = useState<number | null>(null);

  return (
    <div className="w-full min-h-screen bg-muted/30">
      {/* Header */}
      <div className="border-b border-border bg-card sticky top-[73px] z-40 py-6">
        <div className="container">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold">Admin Panel</h1>
            <button className="p-2 rounded-lg hover:bg-muted transition-colors">
              <Settings className="w-6 h-6" />
            </button>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {ADMIN_TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg font-semibold transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-muted"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container py-8">
        {/* Dashboard Tab */}
        {activeTab === "dashboard" && (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-6 rounded-lg border border-border bg-card">
                <div className="flex items-center justify-between mb-2">
                  <Users className="w-6 h-6 text-primary" />
                  <span className="text-xs text-muted-foreground">↑ 12%</span>
                </div>
                <h3 className="text-2xl font-black">2,547</h3>
                <p className="text-sm text-muted-foreground">Total Players</p>
              </div>

              <div className="p-6 rounded-lg border border-border bg-card">
                <div className="flex items-center justify-between mb-2">
                  <DollarSign className="w-6 h-6 text-gold-500" />
                  <span className="text-xs text-muted-foreground">↑ 8%</span>
                </div>
                <h3 className="text-2xl font-black">$45,230</h3>
                <p className="text-sm text-muted-foreground">Revenue Today</p>
              </div>

              <div className="p-6 rounded-lg border border-border bg-card">
                <div className="flex items-center justify-between mb-2">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                  <span className="text-xs text-muted-foreground">↑ 3%</span>
                </div>
                <h3 className="text-2xl font-black">127,500</h3>
                <p className="text-sm text-muted-foreground">Coins Paid Out</p>
              </div>

              <div className="p-6 rounded-lg border border-border bg-card">
                <div className="flex items-center justify-between mb-2">
                  <Eye className="w-6 h-6 text-primary" />
                  <span className="text-xs text-muted-foreground">↑ 5%</span>
                </div>
                <h3 className="text-2xl font-black">8,342</h3>
                <p className="text-sm text-muted-foreground">Active Sessions</p>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Transactions */}
              <div className="p-6 rounded-lg border border-border bg-card">
                <h3 className="text-lg font-bold mb-4">Recent Transactions</h3>
                <div className="space-y-3">
                  {TRANSACTIONS.slice(0, 3).map((tx) => (
                    <div
                      key={tx.id}
                      className="flex justify-between items-center pb-3 border-b border-border last:border-b-0"
                    >
                      <div>
                        <p className="font-semibold text-sm">{tx.user}</p>
                        <p className="text-xs text-muted-foreground">{tx.type}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-sm">
                          {tx.amount > 0 ? "+" : ""}{tx.amount}
                        </p>
                        <p className="text-xs text-muted-foreground">{tx.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Top Games */}
              <div className="p-6 rounded-lg border border-border bg-card">
                <h3 className="text-lg font-bold mb-4">Top Games</h3>
                <div className="space-y-3">
                  {[
                    { name: "Lucky Slots", plays: 2541, revenue: "$8,340" },
                    { name: "Blackjack Pro", plays: 1842, revenue: "$6,250" },
                    { name: "Roulette Royale", plays: 1650, revenue: "$5,320" },
                  ].map((game, i) => (
                    <div
                      key={i}
                      className="flex justify-between items-center pb-3 border-b border-border last:border-b-0"
                    >
                      <div>
                        <p className="font-semibold text-sm">{game.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {game.plays} plays
                        </p>
                      </div>
                      <p className="font-bold">{game.revenue}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === "users" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">User Management</h2>
              <button className="px-4 py-2 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors">
                Add User
              </button>
            </div>

            <div className="overflow-x-auto rounded-lg border border-border">
              <table className="w-full">
                <thead className="bg-muted border-b border-border">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-bold">Name</th>
                    <th className="px-6 py-3 text-left text-sm font-bold">Email</th>
                    <th className="px-6 py-3 text-left text-sm font-bold">Status</th>
                    <th className="px-6 py-3 text-right text-sm font-bold">
                      Gold Coins
                    </th>
                    <th className="px-6 py-3 text-right text-sm font-bold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {USERS.map((user) => (
                    <tr
                      key={user.id}
                      className="border-b border-border hover:bg-muted transition-colors"
                    >
                      <td className="px-6 py-3">
                        <p className="font-semibold">{user.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {user.vipLevel} Member
                        </p>
                      </td>
                      <td className="px-6 py-3 text-sm">{user.email}</td>
                      <td className="px-6 py-3">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            user.status === "Active"
                              ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300"
                              : "bg-destructive/10 text-destructive"
                          }`}
                        >
                          {user.status}
                        </span>
                      </td>
                      <td className="px-6 py-3 text-right text-sm font-bold">
                        {user.goldCoins.toLocaleString()}
                      </td>
                      <td className="px-6 py-3 text-right space-x-2">
                        <button className="p-1 hover:bg-muted rounded transition-colors">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="p-1 hover:bg-muted rounded transition-colors">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-1 hover:bg-destructive/10 rounded transition-colors text-destructive">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Transactions Tab */}
        {activeTab === "transactions" && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Transactions</h2>

            <div className="overflow-x-auto rounded-lg border border-border">
              <table className="w-full">
                <thead className="bg-muted border-b border-border">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-bold">User</th>
                    <th className="px-6 py-3 text-left text-sm font-bold">Type</th>
                    <th className="px-6 py-3 text-right text-sm font-bold">Amount</th>
                    <th className="px-6 py-3 text-left text-sm font-bold">Status</th>
                    <th className="px-6 py-3 text-left text-sm font-bold">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {TRANSACTIONS.map((tx) => (
                    <tr
                      key={tx.id}
                      className="border-b border-border hover:bg-muted transition-colors"
                    >
                      <td className="px-6 py-3 font-semibold">{tx.user}</td>
                      <td className="px-6 py-3 text-sm">{tx.type}</td>
                      <td
                        className={`px-6 py-3 text-right font-bold ${
                          tx.amount > 0
                            ? "text-green-600 dark:text-green-400"
                            : "text-destructive"
                        }`}
                      >
                        ${Math.abs(tx.amount).toFixed(2)}
                      </td>
                      <td className="px-6 py-3 text-sm">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            tx.status === "Completed"
                              ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300"
                              : "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300"
                          }`}
                        >
                          {tx.status}
                        </span>
                      </td>
                      <td className="px-6 py-3 text-sm">{tx.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Packages Tab */}
        {activeTab === "packages" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Coin Packages</h2>
              <button className="px-4 py-2 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors">
                Add Package
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { coins: "1,000", price: "$4.99", bonus: "100" },
                { coins: "5,000", price: "$19.99", bonus: "750" },
                { coins: "10,000", price: "$39.99", bonus: "2,000" },
              ].map((pkg, i) => (
                <div
                  key={i}
                  className="p-6 rounded-lg border border-border bg-card hover:border-primary transition-colors"
                >
                  <h3 className="text-2xl font-black text-gold-500 mb-2">
                    {pkg.coins}
                  </h3>
                  <p className="text-3xl font-bold mb-4">{pkg.price}</p>
                  <p className="text-sm text-muted-foreground mb-4">
                    Bonus: +{pkg.bonus}
                  </p>
                  <div className="flex gap-2">
                    <button className="flex-1 px-3 py-2 rounded-lg border border-border hover:bg-muted transition-colors text-sm font-semibold">
                      Edit
                    </button>
                    <button className="flex-1 px-3 py-2 rounded-lg bg-destructive/10 hover:bg-destructive/20 text-destructive transition-colors text-sm font-semibold">
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Placeholder for other tabs */}
        {["bonuses", "withdrawals", "settings"].includes(activeTab) && (
          <div className="p-12 text-center rounded-lg border border-border">
            <p className="text-lg font-bold mb-2">
              {ADMIN_TABS.find((t) => t.id === activeTab)?.label}
            </p>
            <p className="text-muted-foreground">
              This section is coming soon. Continue prompting to customize this
              page.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
