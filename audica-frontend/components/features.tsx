"use client"

import { Shield, TrendingUp, Terminal, Zap, Lock, Users } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "SECURE_MARKETS",
    description: "Smart contracts audited and protected by leading security firms",
    color: "text-green-400",
  },
  {
    icon: TrendingUp,
    title: "REAL_YIELDS",
    description: "Earn premium returns on vulnerability discoveries and predictions",
    color: "text-cyan-400",
  },
  {
    icon: Terminal,
    title: "DEV_NATIVE",
    description: "Built by hackers, for hackers. API-first design philosophy",
    color: "text-pink-500",
  },
  {
    icon: Zap,
    title: "INSTANT_PAYOUTS",
    description: "Auto-settle resolution with chainlink oracles on exploit discovery",
    color: "text-purple-400",
  },
  {
    icon: Lock,
    title: "TRANSPARENT",
    description: "On-chain transparency, no hidden mechanisms or restrictions",
    color: "text-green-400",
  },
  {
    icon: Users,
    title: "COMMUNITY_DRIVEN",
    description: "DAO governance for market creation and dispute resolution",
    color: "text-cyan-400",
  },
]

export default function Features() {
  return (
    <section className="py-20 px-4 relative">
      {/* Subtle background grid */}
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

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="mb-16">
          <h2 className="font-space-mono text-4xl md:text-5xl font-bold text-white mb-4">
            WHY_AUDICA<span className="text-green-400">?</span>
          </h2>
          <p className="text-gray-400 font-mono text-lg">
            Built for the elite. No compromise on security or transparency.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => {
            const Icon = feature.icon
            return (
              <div
                key={idx}
                className="group relative border border-green-500/30 bg-slate-950/50 backdrop-blur-sm p-6 hover:border-green-400 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,255,65,0.1)] rounded-sm"
              >
                {/* Corner brackets */}
                <div className="absolute top-0 left-0 text-green-500 text-xs opacity-50 group-hover:opacity-100 transition-opacity">
                  ┌
                </div>
                <div className="absolute top-0 right-0 text-green-500 text-xs opacity-50 group-hover:opacity-100 transition-opacity">
                  ┐
                </div>
                <div className="absolute bottom-0 left-0 text-green-500 text-xs opacity-50 group-hover:opacity-100 transition-opacity">
                  └
                </div>
                <div className="absolute bottom-0 right-0 text-green-500 text-xs opacity-50 group-hover:opacity-100 transition-opacity">
                  ┘
                </div>

                <Icon className={`${feature.color} w-8 h-8 mb-4`} />
                <h3 className="font-mono font-bold text-white text-lg mb-2 group-hover:text-green-400 transition-colors">
                  {feature.title}
                </h3>
                <p className="font-mono text-gray-400 text-sm leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
