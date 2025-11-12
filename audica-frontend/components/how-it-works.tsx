"use client"

import { useState } from "react"
import CodeBlock from "./code-block"

const steps = [
  {
    number: "01",
    title: "SUBMIT_CONTRACT",
    description: "Deploy or reference a contract address you believe has vulnerabilities",
    code: `$ audica submit \\
  --contract 0x742d...89a3 \\
  --chain ethereum \\
  --duration 30d`,
  },
  {
    number: "02",
    title: "MARKET_CREATED",
    description: "Community votes on market validity and initial odds are set by protocol",
    code: `$ audica market watch \\
  --id MARKET_001
  
Pool: $50,000
YES odds: 1.8x
NO odds: 1.2x`,
  },
  {
    number: "03",
    title: "PLACE_BETS",
    description: "Researchers and traders place bets on whether exploits will be found",
    code: `$ audica bet place \\
  --market MARKET_001 \\
  --position YES \\
  --amount 1000 USDC`,
  },
  {
    number: "04",
    title: "SUBMIT_EXPLOIT",
    description: "Security researchers submit proof of concept when vulnerabilities found",
    code: `$ audica exploit submit \\
  --market MARKET_001 \\
  --proof exploit.sol \\
  --severity CRITICAL`,
  },
  {
    number: "05",
    title: "AUTO_SETTLE",
    description: "Smart contracts instantly settle with winners paid from losing pool",
    code: `$ audica market resolve \\
  --id MARKET_001 \\
  --status EXPLOIT_FOUND
  
Winner payout: $89,000`,
  },
]

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0)

  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="font-space-mono text-4xl md:text-5xl font-bold text-white mb-4">
            HOW_IT_<span className="text-green-400">WORKS</span>
          </h2>
          <p className="text-gray-400 font-mono text-lg">Simple execution. Terminal-style workflow. Pure results.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Steps list */}
          <div className="space-y-4">
            {steps.map((step, idx) => (
              <button
                key={idx}
                onClick={() => setActiveStep(idx)}
                className={`w-full text-left p-4 border rounded-sm transition-all duration-300 ${
                  activeStep === idx
                    ? "border-green-400 bg-green-400/10 shadow-[0_0_20px_rgba(0,255,65,0.2)]"
                    : "border-gray-700 hover:border-green-500/50"
                }`}
              >
                <div className="flex items-start gap-4">
                  <span
                    className={`font-mono font-bold text-2xl shrink-0 ${
                      activeStep === idx ? "text-green-400" : "text-gray-600"
                    }`}
                  >
                    {step.number}
                  </span>
                  <div>
                    <h3 className="font-mono font-bold text-white mb-1">{step.title}</h3>
                    <p className="font-mono text-sm text-gray-400">{step.description}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Code block display */}
          <div className="sticky top-20">
            <CodeBlock code={steps[activeStep].code} language="bash" />
          </div>
        </div>
      </div>
    </section>
  )
}
