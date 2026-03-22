import { Link } from "react-router-dom";
import { Play, Zap, Gift, Crown, Coins, TrendingUp, Sparkles } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

const FEATURED_GAMES = [
  { id: 1, name: "Lucky Slots", category: "Slots", image: "🎰" },
  { id: 2, name: "Poker Night", category: "Table", image: "♠️" },
  { id: 3, name: "Blackjack Pro", category: "Table", image: "🃏" },
  { id: 4, name: "Arcade Rush", category: "Arcade", image: "🎮" },
  { id: 5, name: "Roulette Royale", category: "Table", image: "🎡" },
  { id: 6, name: "Mega Spin", category: "Slots", image: "💫" },
];

const PROMOTIONS = [
  { id: 1, title: "Welcome Bonus", description: "Get 10,000 Free Gold Coins!", badge: "NEW" },
  { id: 2, title: "Daily Spin", description: "Win up to 5,000 Coins Daily", badge: "HOT" },
  { id: 3, title: "VIP Rewards", description: "Exclusive perks for loyal players", badge: "VIP" },
];

const STORE_PACKAGES = [
  { coins: "1,000", price: "$4.99", bonus: "+100 bonus" },
  { coins: "5,000", price: "$19.99", bonus: "+750 bonus" },
  { coins: "10,000", price: "$39.99", bonus: "+2,000 bonus" },
  { coins: "50,000", price: "$179.99", bonus: "+15,000 bonus" },
];

export default function Index() {
  const { theme } = useTheme();

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-gold-500/10" />
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gold-500/10 rounded-full blur-3xl" />

        <div className="container relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <div className="inline-block mb-6">
              <span className="px-4 py-2 rounded-full bg-gold-100 dark:bg-gold-900/30 text-gold-700 dark:text-gold-300 text-sm font-semibold">
                ✨ Welcome to CoinKrazy
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black mb-6">
              <span className="bg-gradient-to-r from-primary via-gold-500 to-primary bg-clip-text text-transparent block mb-2">
                Play & Win
              </span>
              <span className="text-foreground">Unlimited Entertainment</span>
            </h1>

            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
              The ultimate gaming platform with exciting slots, table games, and exclusive rewards. Start playing with 10,000 free coins!
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <button className="casino-button-primary flex items-center justify-center gap-2 rounded-lg">
                <Play className="w-5 h-5" />
                Play for Fun
              </button>
              <Link
                to="/store"
                className="casino-button-secondary flex items-center justify-center gap-2 rounded-lg"
              >
                <Coins className="w-5 h-5" />
                Play for Real
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 md:gap-12 max-w-2xl mx-auto">
              <div>
                <div className="text-3xl md:text-4xl font-black text-primary mb-2">500K+</div>
                <div className="text-sm text-muted-foreground">Players Worldwide</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-black text-gold-500 mb-2">100+</div>
                <div className="text-sm text-muted-foreground">Games Available</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-black text-primary mb-2">$2M+</div>
                <div className="text-sm text-muted-foreground">Paid Out Daily</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Games */}
      <section className="py-16 md:py-24 border-t border-border">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-black mb-4">Featured Games</h2>
            <p className="text-muted-foreground text-lg">
              Explore our most popular games
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURED_GAMES.map((game) => (
              <div
                key={game.id}
                className="game-card group relative overflow-hidden rounded-xl"
              >
                <div className="relative aspect-square bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center overflow-hidden">
                  <span className="text-8xl group-hover:scale-110 transition-transform duration-300">
                    {game.image}
                  </span>
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/30 backdrop-blur-sm flex items-center justify-center">
                    <button className="px-6 py-2 bg-gold-500 text-gold-950 font-bold rounded-lg hover:bg-gold-600 transition-colors flex items-center gap-2">
                      <Play className="w-4 h-4" />
                      Play
                    </button>
                  </div>
                </div>
                <div className="p-4">
                  <div className="text-sm text-primary font-semibold mb-1">{game.category}</div>
                  <h3 className="font-bold text-lg">{game.name}</h3>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/lobby"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-lg border border-primary text-primary font-semibold hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              View All Games <TrendingUp className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Promotions */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              <Sparkles className="w-12 h-12 inline-block mr-3 text-gold-500" />
              Limited Time Promotions
            </h2>
            <p className="text-muted-foreground text-lg">
              Exclusive bonuses and rewards for our players
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROMOTIONS.map((promo) => (
              <div
                key={promo.id}
                className="relative p-6 rounded-xl border border-border bg-card hover:border-primary transition-colors"
              >
                <div className="absolute -top-3 right-6 inline-block px-3 py-1 rounded-full bg-gold-500 text-casino-navy text-xs font-bold">
                  {promo.badge}
                </div>
                <Gift className="w-10 h-10 text-gold-500 mb-4" />
                <h3 className="text-xl font-bold mb-2">{promo.title}</h3>
                <p className="text-muted-foreground mb-4">{promo.description}</p>
                <button className="text-primary font-semibold hover:underline flex items-center gap-2">
                  Claim Now <Zap className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gold Coin Store Preview */}
      <section className="py-16 md:py-24 border-t border-border">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              <Crown className="w-12 h-12 inline-block mr-3 text-primary" />
              Gold Coin Store
            </h2>
            <p className="text-muted-foreground text-lg">
              Get more coins and unlock premium features
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {STORE_PACKAGES.map((pkg, idx) => (
              <div
                key={idx}
                className="relative p-6 rounded-xl border-2 border-primary/20 bg-card hover:border-primary transition-all hover:shadow-glow-lg group"
              >
                {idx === 2 && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="px-3 py-1 rounded-full bg-gold-500 text-casino-navy text-xs font-bold">
                      POPULAR
                    </span>
                  </div>
                )}
                <div className="text-center">
                  <div className="text-5xl font-black text-gold-500 mb-2 group-hover:scale-110 transition-transform">
                    {pkg.coins}
                  </div>
                  <p className="text-muted-foreground text-sm mb-4">Gold Coins</p>
                  <div className="text-3xl font-black text-primary mb-2">{pkg.price}</div>
                  <p className="text-sm text-green-600 dark:text-green-400 font-semibold mb-4">
                    {pkg.bonus}
                  </p>
                  <button className="w-full casino-button-primary rounded-lg text-sm">
                    Buy Now
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/store"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
            >
              Browse Full Store <Coins className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-black mb-6">Why Choose CoinKrazy?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <Crown className="w-10 h-10 text-primary mx-auto mb-3" />
                <h3 className="font-bold mb-2">Trusted Platform</h3>
                <p className="text-sm text-muted-foreground">
                  Secure, licensed, and player-verified
                </p>
              </div>
              <div>
                <Gift className="w-10 h-10 text-gold-500 mx-auto mb-3" />
                <h3 className="font-bold mb-2">Generous Bonuses</h3>
                <p className="text-sm text-muted-foreground">
                  Daily rewards and exclusive perks
                </p>
              </div>
              <div>
                <Zap className="w-10 h-10 text-primary mx-auto mb-3" />
                <h3 className="font-bold mb-2">Fast Payouts</h3>
                <p className="text-sm text-muted-foreground">
                  Quick and hassle-free withdrawals
                </p>
              </div>
              <div>
                <TrendingUp className="w-10 h-10 text-gold-500 mx-auto mb-3" />
                <h3 className="font-bold mb-2">Always Winning</h3>
                <p className="text-sm text-muted-foreground">
                  Fair games with transparent odds
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary to-gold-500 p-12 md:p-20">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />

            <div className="relative z-10 max-w-2xl mx-auto text-center text-white">
              <h2 className="text-4xl md:text-5xl font-black mb-4">
                Ready to Play?
              </h2>
              <p className="text-lg mb-8 text-white/90">
                Join thousands of players and start winning today. Get your 10,000 free welcome coins now!
              </p>
              <button className="px-8 py-4 rounded-lg bg-white text-primary font-bold text-lg hover:bg-white/90 transition-colors shadow-lg">
                Get Started Now
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
