"use client"

import { Shield, Lock, Eye, Zap, CheckCircle2 } from "lucide-react"

const securityFeatures = [
  {
    icon: Shield,
    title: "MULTI_SIG_TREASURY",
    description: "All funds secured in multi-signature wallets with 3/5 approval required",
    status: "ACTIVE",
    color: "text-green-400",
  },
  {
    icon: Lock,
    title: "SMART_CONTRACT_AUDITS",
    description: "Audited by Trail of Bits, Consensys Diligence, and OpenZeppelin",
    status: "VERIFIED",
    color: "text-cyan-400",
  },
  {
    icon: Eye,
    title: "ON_CHAIN_TRANSPARENCY",
    description: "Every transaction, bet, and payout is verifiable on-chain",
    status: "LIVE",
    color: "text-purple-400",
  },
  {
    icon: Zap,
    title: "CHAINLINK_ORACLES",
    description: "Decentralized oracle network for tamper-proof exploit verification",
    status: "INTEGRATED",
    color: "text-yellow-400",
  },
]

const auditReports = [
  { firm: "Trail of Bits", date: "2024-11", findings: "0 Critical", score: "A+" },
  { firm: "Consensys Diligence", date: "2024-10", findings: "0 High", score: "A" },
  { firm: "OpenZeppelin", date: "2024-09", findings: "2 Medium (Fixed)", score: "A" },
]

export default function Security() {
  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 border border-green-500/30 rounded-full mb-6">
            <Shield className="w-4 h-4 text-green-400" />
            <span className="font-mono text-sm text-green-400">SECURITY_FIRST</span>
          </div>
          <h2 className="font-space-mono text-4xl md:text-5xl font-bold text-white mb-4">
            BATTLE_<span className="text-green-400">TESTED</span>
          </h2>
          <p className="text-gray-400 font-mono text-lg max-w-3xl">
            Built with security at the core. Multiple audits. Decentralized infrastructure. Zero compromises.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Security features */}
          <div className="space-y-4">
            {securityFeatures.map((feature, idx) => {
              const Icon = feature.icon
              return (
                <div
                  key={idx}
                  className="group border border-gray-700 bg-slate-950/50 backdrop-blur-sm p-6 rounded-sm hover:border-green-500/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,255,65,0.1)]"
                >
                  <div className="flex items-start gap-4">
                    <div className={`${feature.color} shrink-0`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-mono font-bold text-white">{feature.title}</h3>
                        <span className={`font-mono text-xs ${feature.color} opacity-70`}>
                          [{feature.status}]
                        </span>
                      </div>
                      <p className="font-mono text-sm text-gray-400">{feature.description}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Audit reports */}
          <div>
            <div className="border border-cyan-500/30 bg-slate-950/80 backdrop-blur-sm rounded-sm overflow-hidden">
              {/* Header */}
              <div className="px-6 py-4 border-b border-cyan-500/20 bg-slate-900/50">
                <h3 className="font-mono font-bold text-white flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-400" />
                  AUDIT_REPORTS
                </h3>
              </div>

              {/* Audit list */}
              <div className="divide-y divide-gray-800">
                {auditReports.map((audit, idx) => (
                  <div key={idx} className="p-6 hover:bg-slate-900/30 transition-colors">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-mono font-semibold text-white mb-1">{audit.firm}</h4>
                        <p className="font-mono text-xs text-gray-500">{audit.date}</p>
                      </div>
                      <div className="font-mono text-2xl font-bold text-green-400">{audit.score}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm text-green-400">✓</span>
                      <span className="font-mono text-sm text-gray-400">{audit.findings}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div className="px-6 py-4 border-t border-cyan-500/20 bg-slate-900/50">
                <button className="w-full font-mono text-sm text-cyan-400 hover:text-cyan-300 transition-colors">
                  VIEW_ALL_REPORTS →
                </button>
              </div>
            </div>

            {/* Bug Bounty */}
            <div className="mt-6 border border-pink-500/30 bg-linear-to-br from-pink-500/10 to-purple-500/10 backdrop-blur-sm p-6 rounded-sm">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-pink-500/20 flex items-center justify-center shrink-0">
                  <span className="text-2xl">🐛</span>
                </div>
                <div>
                  <h3 className="font-mono font-bold text-white mb-2">BUG_BOUNTY_PROGRAM</h3>
                  <p className="font-mono text-sm text-gray-300 mb-3">
                    Find vulnerabilities in our contracts? Earn up to{" "}
                    <span className="text-pink-400 font-bold">$100,000</span>
                  </p>
                  <button className="px-4 py-2 bg-pink-500 text-white font-mono text-sm rounded-sm hover:bg-pink-600 transition-colors">
                    SUBMIT_VULNERABILITY
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contract addresses */}
        <div className="border border-green-500/20 bg-slate-950/50 backdrop-blur-sm rounded-sm p-6">
          <h3 className="font-mono font-bold text-white mb-4 flex items-center gap-2">
            <span className="text-green-400">›</span> VERIFIED_CONTRACTS
          </h3>
          <div className="grid md:grid-cols-3 gap-4 font-mono text-sm">
            {[
              { name: "Market Factory", address: "0x742d...89a3" },
              { name: "USDC Pool", address: "0x1a2b...3c4d" },
              { name: "Oracle Hub", address: "0x5e6f...7g8h" },
            ].map((contract, idx) => (
              <div key={idx} className="flex justify-between items-center p-3 bg-slate-900/50 rounded">
                <span className="text-gray-400">{contract.name}</span>
                <a
                  href="#"
                  className="text-cyan-400 hover:text-cyan-300 transition-colors flex items-center gap-1"
                >
                  {contract.address}
                  <span className="text-xs">↗</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

