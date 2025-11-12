"use client";

import { useEffect, useState } from "react";
import { ChevronRight, Terminal as TerminalIcon, Zap } from "lucide-react";

export default function Hero() {
  const [displayedName, setDisplayedName] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const fullName = "AUDICA";

  // Continuous typing animation for AUDICA
  useEffect(() => {
    let index = 0;
    let isDeleting = false;
    let isPaused = false;

    const type = () => {
      if (isPaused) {
        setTimeout(() => {
          isPaused = false;
          isDeleting = true;
        }, 2000);
        return;
      }

      if (!isDeleting) {
        if (index <= fullName.length) {
          setDisplayedName(fullName.slice(0, index));
          index++;
        } else {
          isPaused = true;
        }
      } else {
        if (index > 0) {
          index--;
          setDisplayedName(fullName.slice(0, index));
        } else {
          isDeleting = false;
        }
      }
    };

    const typingSpeed = isDeleting ? 100 : 150;
    const interval = setInterval(type, typingSpeed);

    return () => clearInterval(interval);
  }, []);

  // Cursor blink
  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 530);
    return () => clearInterval(cursorInterval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center px-4 py-20 overflow-hidden">
      {/* Background grid effect */}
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

      {/* Neon glow orbs */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-cyan-500 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-green-500 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink-500 rounded-full mix-blend-screen filter blur-3xl opacity-5 animate-pulse" />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* LEFT SIDE - Giant AUDICA typing animation */}
          <div className="relative">
            {/* Terminal window */}
            <div className="border border-green-500/30 bg-slate-950/80 backdrop-blur-sm rounded-sm overflow-hidden shadow-[0_0_50px_rgba(0,255,65,0.3)]">
              {/* Terminal header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-green-500/20 bg-slate-900/50">
                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <TerminalIcon className="w-4 h-4 text-green-400" />
                  <span className="font-mono text-xs text-green-400">
                    audica.protocol
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <span className="font-mono text-xs text-green-400">LIVE</span>
                </div>
              </div>

              {/* Terminal content */}
              <div className="p-8 min-h-[400px] flex flex-col justify-center">
                <div className="mb-6">
                  <p className="font-mono text-sm text-cyan-400 mb-2">
                    <span className="text-green-400">$</span> initialize
                    protocol
                  </p>
                  <p className="font-mono text-xs text-gray-500 mb-4">
                    Connecting to mainnet...{" "}
                    <span className="text-green-400">[SUCCESS]</span>
                  </p>
                </div>

                {/* Giant AUDICA text */}
                <div className="relative">
                  <h1 className="font-space-mono text-6xl md:text-7xl lg:text-8xl font-bold text-green-400 leading-none mb-4 tracking-tight">
                    {displayedName}
                    {showCursor && (
                      <span className="text-green-400 opacity-70">▊</span>
                    )}
                  </h1>

                  {/* Glitch effect layer */}
                  <div className="absolute inset-0 pointer-events-none">
                    <h1
                      className="font-space-mono text-6xl md:text-7xl lg:text-8xl font-bold leading-none tracking-tight"
                      style={{
                        color: "transparent",
                        textShadow: "-2px 0 #ff0055, 2px 0 #00f0ff",
                        opacity: 0.3,
                        animation: "glitch 3s infinite",
                      }}
                    >
                      {displayedName}
                    </h1>
                  </div>
                </div>

                <div className="mt-6 space-y-2">
                  <p className="font-mono text-sm text-gray-400">
                    <span className="text-cyan-400">»</span> Status:{" "}
                    <span className="text-green-400">OPERATIONAL</span>
                  </p>
                  <p className="font-mono text-sm text-gray-400">
                    <span className="text-cyan-400">»</span> Network:{" "}
                    <span className="text-purple-400">Base Sepolia</span>
                  </p>
                  <p className="font-mono text-sm text-gray-400">
                    <span className="text-cyan-400">»</span> Markets:{" "}
                    <span className="text-pink-400">89 Active</span>
                  </p>
                </div>
              </div>

              {/* Scanline effect */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 bg-linear-to-b from-transparent via-green-500/5 to-transparent h-32 animate-scanline" />
              </div>
            </div>

            {/* Corner brackets */}
            <div className="absolute -top-2 -left-2 text-green-400 text-3xl opacity-50">
              ┌
            </div>
            <div className="absolute -top-2 -right-2 text-green-400 text-3xl opacity-50">
              ┐
            </div>
            <div className="absolute -bottom-2 -left-2 text-green-400 text-3xl opacity-50">
              └
            </div>
            <div className="absolute -bottom-2 -right-2 text-green-400 text-3xl opacity-50">
              ┘
            </div>
          </div>

          {/* RIGHT SIDE - Content */}
          <div className="space-y-8">
            {/* Tagline */}
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 border border-pink-500/30 bg-pink-500/10 rounded-full mb-6">
                <Zap className="w-4 h-4 text-pink-400" />
                <span className="font-mono text-sm text-pink-400">
                  PREDICTION_MARKET
                </span>
              </div>

              <h2 className="font-space-mono text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                <span className="text-white">BET ON </span>
                <span className="text-green-400">BUGS</span>
                <span className="text-white">.</span>
                <br />
                <span className="text-pink-500">PROFIT </span>
                <span className="text-white">FROM</span>
                <br />
                <span className="text-cyan-400">EXPLOITS</span>
                <span className="text-green-400">.</span>
              </h2>

              <p className="text-gray-300 text-lg md:text-xl font-mono leading-relaxed mb-8">
                The first{" "}
                <span className="text-green-400 font-bold">
                  decentralized prediction market
                </span>{" "}
                where security researchers bet on vulnerabilities and{" "}
                <span className="text-cyan-400 font-bold">
                  earn from discoveries
                </span>
                .
              </p>
            </div>

            {/* Quick example code */}
            <div className="border border-cyan-500/30 bg-slate-950/80 backdrop-blur-sm rounded-sm p-5">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 bg-cyan-400 rounded-full" />
                <span className="font-mono text-xs text-cyan-400">
                  Quick Start
                </span>
              </div>
              <pre className="font-mono text-sm text-gray-300 leading-relaxed">
                <code>
                  <span className="text-purple-400">const</span>{" "}
                  <span className="text-cyan-400">market</span> ={" "}
                  <span className="text-green-400">await</span> audica
                  {"\n"} .<span className="text-yellow-400">createMarket</span>(
                  {"{"}
                  {"\n"}
                  {"    "}contract:{" "}
                  <span className="text-orange-400">"0x742d...89a3"</span>,
                  {"\n"}
                  {"    "}bet: <span className="text-orange-400">"YES"</span>,{" "}
                  <span className="text-gray-500">// exploit exists</span>
                  {"\n"}
                  {"    "}stake: <span className="text-pink-400">1000</span>{" "}
                  <span className="text-gray-500">// USDC</span>
                  {"\n"} {"}"});
                </code>
              </pre>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="w-full sm:w-auto">
                <appkit-button size="md" />
              </div>

              <button className="px-8 py-4 border-2 border-cyan-400 text-cyan-400 font-mono font-bold rounded-sm text-lg hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:bg-cyan-400/10 transition-all duration-300">
                VIEW_MARKETS
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              <div className="text-center">
                <div className="font-mono text-2xl md:text-3xl font-bold text-green-400">
                  $2.4M
                </div>
                <div className="font-mono text-xs text-gray-500 uppercase mt-1">
                  Total TVL
                </div>
              </div>
              <div className="text-center">
                <div className="font-mono text-2xl md:text-3xl font-bold text-cyan-400">
                  127
                </div>
                <div className="font-mono text-xs text-gray-500 uppercase mt-1">
                  Exploits Found
                </div>
              </div>
              <div className="text-center">
                <div className="font-mono text-2xl md:text-3xl font-bold text-pink-400">
                  89
                </div>
                <div className="font-mono text-xs text-gray-500 uppercase mt-1">
                  Active Markets
                </div>
              </div>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-gray-800">
              <span className="font-mono text-xs text-gray-500 uppercase">
                Powered By:
              </span>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-blue-500/20 rounded flex items-center justify-center">
                  <span className="text-blue-400 text-xs font-bold">B</span>
                </div>
                <span className="font-mono text-sm text-gray-400">Base</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-blue-500/20 rounded flex items-center justify-center">
                  <span className="text-blue-400 text-xs font-bold">⬡</span>
                </div>
                <span className="font-mono text-sm text-gray-400">
                  Chainlink
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-green-500/20 rounded flex items-center justify-center">
                  <span className="text-green-400 text-xs font-bold">✓</span>
                </div>
                <span className="font-mono text-sm text-gray-400">Audited</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
