"use client"

import { useEffect, useState } from "react"

const StatCounter = ({ value, label }: { value: number; label: string }) => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let start = 0
    const end = value
    const duration = 2000
    const increment = end / (duration / 50)

    const timer = setInterval(() => {
      start += increment
      if (start >= end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 50)

    return () => clearInterval(timer)
  }, [value])

  return (
    <div className="text-center">
      <div className="font-space-mono text-5xl md:text-6xl font-bold text-green-400 mb-2">{count.toLocaleString()}</div>
      <div className="font-mono text-sm text-gray-400 uppercase tracking-wider">{label}</div>
    </div>
  )
}

export default function Stats() {
  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="font-space-mono text-4xl md:text-5xl font-bold text-white mb-4">LIVE_METRICS</h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 border border-green-500/20 bg-slate-950/50 backdrop-blur-sm p-8 rounded-sm">
          <StatCounter value={2400000} label="Total TVL" />
          <StatCounter value={127} label="Exploits Found" />
          <StatCounter value={89} label="Active Markets" />
          <StatCounter value={3200} label="Community Members" />
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="font-mono text-gray-400 mb-6">
            Ready to start? Connect your wallet and deploy your first market.
          </p>
          <button className="px-8 py-4 bg-pink-500 text-white font-mono font-bold rounded-sm text-lg hover:shadow-[0_0_20px_rgba(255,0,85,0.6)] transition-all duration-300 hover:scale-105">
            CONNECT_WALLET
          </button>
        </div>
      </div>
    </section>
  )
}
