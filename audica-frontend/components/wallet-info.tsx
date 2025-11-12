"use client";

import { useAccount, useBalance, useDisconnect } from "wagmi";
import { LogOut, Wallet } from "lucide-react";

export default function WalletInfo() {
  const { address, isConnected, chain } = useAccount();
  const { data: balance } = useBalance({
    address: address,
  });
  const { disconnect } = useDisconnect();

  if (!isConnected || !address) {
    return null;
  }

  return (
    <div className="border border-green-500/30 bg-slate-950/80 backdrop-blur-sm rounded-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Wallet className="w-5 h-5 text-green-400" />
          <h3 className="font-mono font-bold text-white">CONNECTED_WALLET</h3>
        </div>
        <button
          onClick={() => disconnect()}
          className="p-2 hover:bg-red-500/20 rounded transition-colors group"
          title="Disconnect"
        >
          <LogOut className="w-4 h-4 text-red-400 group-hover:text-red-300" />
        </button>
      </div>

      <div className="space-y-3">
        <div className="border-l-2 border-cyan-400 pl-3">
          <p className="font-mono text-xs text-gray-500 mb-1">ADDRESS</p>
          <p className="font-mono text-sm text-cyan-400">
            {address.slice(0, 6)}...{address.slice(-4)}
          </p>
        </div>

        <div className="border-l-2 border-green-400 pl-3">
          <p className="font-mono text-xs text-gray-500 mb-1">BALANCE</p>
          <p className="font-mono text-sm text-green-400">
            {balance ? `${parseFloat(balance.formatted).toFixed(4)} ${balance.symbol}` : "0 ETH"}
          </p>
        </div>

        <div className="border-l-2 border-purple-400 pl-3">
          <p className="font-mono text-xs text-gray-500 mb-1">NETWORK</p>
          <p className="font-mono text-sm text-purple-400">{chain?.name || "Unknown"}</p>
        </div>
      </div>
    </div>
  );
}

