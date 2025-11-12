"use client"

import { TrendingUp, Shield, Users, Zap } from "lucide-react"

const useCases = [
  {
    icon: Shield,
    title: "Security Researchers",
    tagline: "Turn Bug Hunting Into Alpha",
    description:
      "Find vulnerabilities, place bets, profit from discoveries. Your security expertise is now a trading edge.",
    stats: [
      { label: "Avg Win Rate", value: "73%" },
      { label: "Top Payout", value: "$89K" },
    ],
    code: `// Spot the bug before others do
if (hasVulnerability) {
  await audica.bet('YES', 1000)
  // Submit proof → Instant payout
}`,
    color: "green",
  },
  {
    icon: TrendingUp,
    title: "DeFi Traders",
    tagline: "Bet On Code Quality",
    description:
      "Predict which protocols have exploits before they're discovered. New market primitive for risk assessment.",
    stats: [
      { label: "Daily Volume", value: "$2.4M" },
      { label: "Active Markets", value: "89" },
    ],
    code: `// High TVL protocol launched?
// Bet on exploit probability
await audica.createMarket({
  contract: newProtocolAddr,
  bet: 'YES' // exploits exist
})`,
    color: "cyan",
  },
  {
    icon: Users,
    title: "Protocol Teams",
    tagline: "Crowdsource Security Audits",
    description:
      "Put bounties on your contracts. Let the market price security risk. Better incentives than traditional audits.",
    stats: [
      { label: "Protocols Using", value: "47" },
      { label: "Bugs Found", value: "127" },
    ],
    code: `// Create market for your protocol
const market = await audica.submit({
  contract: myContractAddress,
  bounty: 10000, // USDC
  duration: '30d'
})`,
    color: "pink",
  },
]

export default function UseCases() {
  return (
    <section className="py-20 px-4 relative overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(0deg, transparent 24%, rgba(0, 255, 65, 0.05) 25%, rgba(0, 255, 65, 0.05) 26%, transparent 27%, transparent 74%, rgba(0, 255, 65, 0.05) 75%, rgba(0, 255, 65, 0.05) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(0, 255, 65, 0.05) 25%, rgba(0, 255, 65, 0.05) 26%, transparent 27%, transparent 74%, rgba(0, 255, 65, 0.05) 75%, rgba(0, 255, 65, 0.05) 76%, transparent 77%, transparent)",
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 border border-purple-500/30 rounded-full mb-6">
            <Zap className="w-4 h-4 text-purple-400" />
            <span className="font-mono text-sm text-purple-400">USE_CASES</span>
          </div>
          <h2 className="font-space-mono text-4xl md:text-5xl font-bold text-white mb-4">
            WHO_<span className="text-purple-400">BENEFITS</span>
            <span className="text-green-400">?</span>
          </h2>
          <p className="text-gray-400 font-mono text-lg max-w-2xl mx-auto">
            Different angles. Same opportunity. Everyone profits from vulnerability discovery.
          </p>
        </div>

        <div className="space-y-8">
          {useCases.map((useCase, idx) => {
            const Icon = useCase.icon
            const colorClasses = {
              green: {
                border: "border-green-500/30",
                text: "text-green-400",
                bg: "bg-green-500/10",
                glow: "hover:shadow-[0_0_30px_rgba(0,255,65,0.2)]",
              },
              cyan: {
                border: "border-cyan-500/30",
                text: "text-cyan-400",
                bg: "bg-cyan-500/10",
                glow: "hover:shadow-[0_0_30px_rgba(0,240,255,0.2)]",
              },
              pink: {
                border: "border-pink-500/30",
                text: "text-pink-400",
                bg: "bg-pink-500/10",
                glow: "hover:shadow-[0_0_30px_rgba(255,0,85,0.2)]",
              },
            }[useCase.color]

            return (
              <div
                key={idx}
                className={`border ${colorClasses.border} bg-slate-950/50 backdrop-blur-sm rounded-sm overflow-hidden transition-all duration-300 ${colorClasses.glow}`}
              >
                <div className="grid lg:grid-cols-2 gap-8 p-8">
                  {/* Left: Info */}
                  <div>
                    <div className={`inline-flex items-center gap-3 mb-4 ${colorClasses.bg} px-4 py-2 rounded-full`}>
                      <Icon className={`w-5 h-5 ${colorClasses.text}`} />
                      <span className={`font-mono text-sm font-bold ${colorClasses.text}`}>
                        {useCase.title.toUpperCase()}
                      </span>
                    </div>

                    <h3 className="font-space-mono text-2xl md:text-3xl font-bold text-white mb-3">
                      {useCase.tagline}
                    </h3>
                    <p className="font-mono text-gray-300 mb-6 leading-relaxed">{useCase.description}</p>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-4">
                      {useCase.stats.map((stat, statIdx) => (
                        <div key={statIdx} className="border border-gray-700 bg-slate-900/50 p-4 rounded-sm">
                          <div className={`font-mono text-2xl font-bold ${colorClasses.text} mb-1`}>{stat.value}</div>
                          <div className="font-mono text-xs text-gray-500 uppercase">{stat.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right: Code */}
                  <div>
                    <div className="border border-gray-700 bg-slate-950 rounded-sm overflow-hidden h-full flex flex-col">
                      {/* Terminal header */}
                      <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-700 bg-slate-900/50">
                        <div className="flex gap-1.5">
                          <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                          <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                        </div>
                        <span className="font-mono text-xs text-gray-500">example.ts</span>
                      </div>

                      {/* Code */}
                      <div className="p-6 flex-1 flex items-center">
                        <pre className="font-mono text-sm text-gray-300 leading-relaxed w-full">
                          <code>{useCase.code}</code>
                        </pre>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center border border-green-500/30 bg-slate-950/50 backdrop-blur-sm rounded-sm p-12">
          <h3 className="font-space-mono text-3xl font-bold text-white mb-4">
            READY_TO_<span className="text-green-400">START</span>
            <span className="text-white">?</span>
          </h3>
          <p className="font-mono text-gray-400 mb-8 max-w-2xl mx-auto">
            No KYC. No signup. Just connect your wallet and start trading on vulnerability predictions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-green-400 text-black font-mono font-bold rounded-sm text-lg hover:bg-green-500 hover:shadow-[0_0_20px_rgba(0,255,65,0.6)] transition-all duration-300">
              CONNECT_WALLET
            </button>
            <button className="px-8 py-4 border-2 border-cyan-400 text-cyan-400 font-mono font-bold rounded-sm text-lg hover:bg-cyan-400/10 hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all duration-300">
              READ_DOCS
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

