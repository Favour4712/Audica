"use client";

import { useEffect, useState, useRef } from "react";
import { Code2, Copy, Check } from "lucide-react";

const codeExamples = [
  {
    title: "Create Market",
    language: "typescript",
    code: `import { AudicaSDK } from '@audica/sdk'

const audica = new AudicaSDK({
  network: 'celo-mainnet',
  privateKey: process.env.PRIVATE_KEY
})

// Create a new prediction market
const market = await audica.createMarket({
  contractAddress: '0x742d35Cc6634C0532925a3b844Bc9e7595f0b89a3',
  duration: '30d',
  initialBet: {
    position: 'YES',
    amount: 1000, // USDC
  },
  metadata: {
    description: 'DeFi protocol with 100M+ TVL',
    category: 'DeFi',
    severity: 'CRITICAL'
  }
})

console.log(\`Market created: \${market.id}\`)
// Output: Market created: MARKET_001`,
  },
  {
    title: "Place Bet",
    language: "typescript",
    code: `// Place a bet on an existing market
const bet = await audica.placeBet({
  marketId: 'MARKET_001',
  position: 'YES', // Betting exploit exists
  amount: 500, // USDC
})

// Get current odds
const odds = await audica.getOdds('MARKET_001')
console.log(\`Current odds: \${odds.yes}x YES / \${odds.no}x NO\`)

// Potential winnings
const potentialReturn = bet.amount * odds.yes
console.log(\`Potential return: $\${potentialReturn}\`)`,
  },
  {
    title: "Submit Exploit",
    language: "typescript",
    code: `// Security researcher submits exploit proof
const submission = await audica.submitExploit({
  marketId: 'MARKET_001',
  proof: {
    description: 'Reentrancy vulnerability in withdraw()',
    severity: 'CRITICAL',
    poc: './exploit.sol',
    impact: 'Complete drainage of contract funds'
  }
})

// Exploit verified → Market resolves → Winners paid
if (submission.verified) {
  console.log('🎯 EXPLOIT VERIFIED!')
  console.log(\`Payout: $\${submission.winnings}\`)
}`,
  },
];

export default function Integration() {
  const [activeExample, setActiveExample] = useState(0);
  const [displayedCode, setDisplayedCode] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [copied, setCopied] = useState(false);
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    setIsTyping(true);
    setDisplayedCode("");

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    const code = codeExamples[activeExample].code;
    let index = 0;

    const typeCode = () => {
      if (index < code.length) {
        setDisplayedCode(code.slice(0, index + 1));
        index++;
        typingTimeoutRef.current = setTimeout(typeCode, 10);
      } else {
        setIsTyping(false);
      }
    };

    typingTimeoutRef.current = setTimeout(typeCode, 300);

    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
    };
  }, [activeExample]);

  const handleCopy = () => {
    navigator.clipboard.writeText(codeExamples[activeExample].code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-20 px-4 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-green-500/5 to-transparent" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 border border-cyan-500/30 rounded-full mb-6">
            <Code2 className="w-4 h-4 text-cyan-400" />
            <span className="font-mono text-sm text-cyan-400">
              DEV_INTEGRATION
            </span>
          </div>
          <h2 className="font-space-mono text-4xl md:text-5xl font-bold text-white mb-4">
            INTEGRATE IN <span className="text-green-400">MINUTES</span>
          </h2>
          <p className="text-gray-400 font-mono text-lg max-w-2xl mx-auto">
            Simple SDK. Type-safe. Built for developers who value clean APIs.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Tabs */}
          <div className="lg:col-span-1 space-y-3">
            {codeExamples.map((example, idx) => (
              <button
                key={idx}
                onClick={() => setActiveExample(idx)}
                className={`w-full text-left p-4 border rounded-sm transition-all duration-300 group ${
                  activeExample === idx
                    ? "border-green-400 bg-green-400/10 shadow-[0_0_20px_rgba(0,255,65,0.2)]"
                    : "border-gray-700 hover:border-green-500/50 bg-slate-950/50"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`font-mono font-bold ${
                      activeExample === idx
                        ? "text-green-400"
                        : "text-gray-500 group-hover:text-green-400"
                    }`}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`font-mono text-xs ${
                      activeExample === idx ? "text-cyan-400" : "text-gray-600"
                    }`}
                  >
                    {example.language}
                  </span>
                </div>
                <h3 className="font-mono text-white font-semibold">
                  {example.title}
                </h3>
              </button>
            ))}

            {/* Installation */}
            <div className="mt-8 p-4 border border-purple-500/30 bg-slate-950/50 rounded-sm">
              <p className="font-mono text-sm text-gray-400 mb-2">
                Install SDK:
              </p>
              <div className="bg-slate-900 p-3 rounded font-mono text-sm text-green-400">
                $ npm install @audica/sdk
              </div>
            </div>
          </div>

          {/* Code display */}
          <div className="lg:col-span-2">
            <div className="border border-cyan-500/30 bg-slate-950 rounded-sm overflow-hidden h-full">
              {/* Terminal header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-cyan-500/20 bg-slate-900/50">
                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <span className="font-mono text-xs text-gray-500">
                    {codeExamples[activeExample].title
                      .toLowerCase()
                      .replace(" ", "-")}
                    .ts
                  </span>
                </div>
                <button
                  onClick={handleCopy}
                  className="p-1.5 hover:bg-cyan-500/20 rounded transition-colors"
                  title="Copy code"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-green-400" />
                  ) : (
                    <Copy className="w-4 h-4 text-cyan-400" />
                  )}
                </button>
              </div>

              {/* Code content */}
              <div className="p-6 overflow-x-auto min-h-[500px] relative">
                <pre className="font-mono text-sm leading-relaxed">
                  <code className="text-gray-300">{displayedCode}</code>
                  {isTyping && (
                    <span className="text-green-400 animate-blink">▊</span>
                  )}
                </pre>

                {/* Scanline effect */}
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute inset-0 bg-linear-to-b from-transparent via-cyan-500/5 to-transparent h-32 animate-scanline" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick stats */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "SDK Size", value: "12 KB", color: "text-green-400" },
            { label: "Type Coverage", value: "100%", color: "text-cyan-400" },
            {
              label: "Response Time",
              value: "< 100ms",
              color: "text-purple-400",
            },
            { label: "Uptime", value: "99.9%", color: "text-pink-400" },
          ].map((stat, idx) => (
            <div
              key={idx}
              className="border border-gray-700 bg-slate-950/50 p-4 rounded-sm text-center hover:border-green-500/50 transition-colors"
            >
              <div className={`font-mono text-2xl font-bold ${stat.color}`}>
                {stat.value}
              </div>
              <div className="font-mono text-xs text-gray-500 uppercase mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
