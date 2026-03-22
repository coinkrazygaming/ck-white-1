import { useState } from "react";
import { Search, Grid3x3, List, Play, Filter } from "lucide-react";

const ALL_GAMES = [
  // Slots
  { id: 1, name: "Lucky Slots", category: "slots", provider: "Pragmatic", image: "🎰", rtp: "96.5%" },
  { id: 2, name: "Mega Spin", category: "slots", provider: "Pragmatic", image: "💫", rtp: "97.2%" },
  { id: 3, name: "Wild West", category: "slots", provider: "NetEnt", image: "🤠", rtp: "96.8%" },
  { id: 4, name: "Diamond Rush", category: "slots", provider: "Pragmatic", image: "💎", rtp: "95.5%" },
  { id: 5, name: "Golden Temple", category: "slots", provider: "NetEnt", image: "🏛️", rtp: "97.1%" },
  { id: 6, name: "Volcano Eruption", category: "slots", provider: "Pragmatic", image: "🌋", rtp: "96.0%" },

  // Table Games
  { id: 7, name: "Poker Night", category: "table", provider: "Evolution", image: "♠️", rtp: "98.0%" },
  { id: 8, name: "Blackjack Pro", category: "table", provider: "Evolution", image: "🃏", rtp: "99.5%" },
  { id: 9, name: "Roulette Royale", category: "table", provider: "Evolution", image: "🎡", rtp: "97.3%" },
  { id: 10, name: "Baccarat Elite", category: "table", provider: "Evolution", image: "👑", rtp: "98.6%" },
  { id: 11, name: "Texas Hold'em", category: "table", provider: "NetEnt", image: "🎴", rtp: "98.2%" },
  { id: 12, name: "European Roulette", category: "table", provider: "Evolution", image: "🎲", rtp: "97.3%" },

  // Arcade
  { id: 13, name: "Arcade Rush", category: "arcade", provider: "CoinKrazy", image: "🎮", rtp: "95.0%" },
  { id: 14, name: "Plinko Mania", category: "arcade", provider: "CoinKrazy", image: "⚪", rtp: "96.5%" },
  { id: 15, name: "Wheel of Fortune", category: "arcade", provider: "CoinKrazy", image: "🎪", rtp: "94.0%" },
  { id: 16, name: "Coin Flip", category: "arcade", provider: "CoinKrazy", image: "🪙", rtp: "95.5%" },
  { id: 17, name: "Crash Game", category: "arcade", provider: "CoinKrazy", image: "💥", rtp: "96.0%" },
  { id: 18, name: "Ladder Climb", category: "arcade", provider: "CoinKrazy", image: "🪜", rtp: "95.8%" },
];

const CATEGORIES = [
  { id: "all", label: "All Games", count: ALL_GAMES.length },
  { id: "slots", label: "Slots", count: ALL_GAMES.filter(g => g.category === "slots").length },
  { id: "table", label: "Table Games", count: ALL_GAMES.filter(g => g.category === "table").length },
  { id: "arcade", label: "Arcade", count: ALL_GAMES.filter(g => g.category === "arcade").length },
];

const PROVIDERS = [
  { id: "all", label: "All Providers" },
  { id: "pragmatic", label: "Pragmatic Play" },
  { id: "netent", label: "NetEnt" },
  { id: "evolution", label: "Evolution" },
  { id: "coinkrazy", label: "CoinKrazy" },
];

export default function Lobby() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedProvider, setSelectedProvider] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState<"newest" | "popular" | "rtp">("popular");

  const filteredGames = ALL_GAMES.filter((game) => {
    const categoryMatch = selectedCategory === "all" || game.category === selectedCategory;
    const providerMatch = selectedProvider === "all" || game.provider.toLowerCase() === selectedProvider;
    const searchMatch = game.name.toLowerCase().includes(searchQuery.toLowerCase());
    return categoryMatch && providerMatch && searchMatch;
  });

  return (
    <div className="w-full">
      {/* Header */}
      <div className="border-b border-border bg-card sticky top-[73px] z-40 py-6">
        <div className="container">
          <div className="flex flex-col gap-4">
            <div>
              <h1 className="text-4xl font-black mb-2">Casino Lobby</h1>
              <p className="text-muted-foreground">
                Play {filteredGames.length} games from the best providers
              </p>
            </div>

            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search games..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <div className="space-y-6">
            {/* Category Filter */}
            <div>
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <Filter className="w-5 h-5" />
                Categories
              </h3>
              <div className="space-y-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                      selectedCategory === cat.id
                        ? "bg-primary text-primary-foreground font-semibold"
                        : "hover:bg-muted"
                    }`}
                  >
                    <span className="flex justify-between items-center">
                      {cat.label}
                      <span className="text-sm opacity-75">({cat.count})</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Provider Filter */}
            <div>
              <h3 className="font-bold mb-4">Providers</h3>
              <div className="space-y-2">
                {PROVIDERS.map((provider) => (
                  <button
                    key={provider.id}
                    onClick={() => setSelectedProvider(provider.id)}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-colors text-sm ${
                      selectedProvider === provider.id
                        ? "bg-primary text-primary-foreground font-semibold"
                        : "hover:bg-muted"
                    }`}
                  >
                    {provider.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Sort By */}
            <div>
              <h3 className="font-bold mb-4">Sort By</h3>
              <div className="space-y-2">
                {[
                  { id: "popular", label: "Popular" },
                  { id: "newest", label: "Newest" },
                  { id: "rtp", label: "Highest RTP" },
                ].map((sort) => (
                  <button
                    key={sort.id}
                    onClick={() => setSortBy(sort.id as any)}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-colors text-sm ${
                      sortBy === sort.id
                        ? "bg-primary text-primary-foreground font-semibold"
                        : "hover:bg-muted"
                    }`}
                  >
                    {sort.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* View Mode Toggle */}
            <div className="flex justify-between items-center mb-6">
              <p className="text-sm text-muted-foreground">
                Showing {filteredGames.length} games
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded-lg transition-colors ${
                    viewMode === "grid"
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-muted"
                  }`}
                >
                  <Grid3x3 className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded-lg transition-colors ${
                    viewMode === "list"
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-muted"
                  }`}
                >
                  <List className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Games Grid/List */}
            {filteredGames.length > 0 ? (
              <div
                className={
                  viewMode === "grid"
                    ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                    : "space-y-4"
                }
              >
                {filteredGames.map((game) => (
                  <div
                    key={game.id}
                    className={`group cursor-pointer transition-all ${
                      viewMode === "grid"
                        ? "game-card relative overflow-hidden rounded-xl"
                        : "flex items-center gap-4 p-4 rounded-lg border border-border hover:border-primary hover:bg-muted"
                    }`}
                  >
                    {viewMode === "grid" ? (
                      <>
                        <div className="relative aspect-square bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center overflow-hidden">
                          <span className="text-8xl group-hover:scale-110 transition-transform duration-300">
                            {game.image}
                          </span>
                          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/30 backdrop-blur-sm flex flex-col items-center justify-center gap-3">
                            <button className="px-6 py-2 bg-gold-500 text-gold-950 font-bold rounded-lg hover:bg-gold-600 transition-colors flex items-center gap-2">
                              <Play className="w-4 h-4" />
                              Play
                            </button>
                            <span className="text-white text-sm font-semibold">
                              RTP: {game.rtp}
                            </span>
                          </div>
                        </div>
                        <div className="p-4">
                          <div className="text-xs text-primary font-bold mb-1 uppercase">
                            {game.provider}
                          </div>
                          <h3 className="font-bold text-lg group-hover:text-primary transition-colors">
                            {game.name}
                          </h3>
                          <div className="text-xs text-muted-foreground mt-2">
                            RTP: {game.rtp}
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="text-5xl">{game.image}</div>
                        <div className="flex-1">
                          <div className="text-xs text-primary font-bold uppercase mb-1">
                            {game.provider}
                          </div>
                          <h3 className="font-bold text-lg group-hover:text-primary transition-colors">
                            {game.name}
                          </h3>
                          <div className="text-xs text-muted-foreground mt-1">
                            RTP: {game.rtp}
                          </div>
                        </div>
                        <button className="px-6 py-2 bg-primary text-primary-foreground font-bold rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-2 whitespace-nowrap">
                          <Play className="w-4 h-4" />
                          Play
                        </button>
                      </>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-lg font-semibold mb-2">No games found</p>
                <p className="text-muted-foreground">
                  Try adjusting your filters or search query
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
