"use client"

import { Copy, Check } from "lucide-react"
import { useState } from "react"

interface CodeBlockProps {
  code: string
  language?: string
  showLineNumbers?: boolean
}

export default function CodeBlock({ code, language = "code", showLineNumbers = false }: CodeBlockProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // Simple syntax highlighting for bash/shell commands
  const highlightLine = (line: string) => {
    if (language === "bash" || language === "shell") {
      // Command prompt
      if (line.startsWith("$")) {
        return (
          <>
            <span className="text-green-400">$</span>
            <span className="text-gray-300">{line.slice(1)}</span>
          </>
        )
      }
      // Comments
      if (line.trim().startsWith("#")) {
        return <span className="text-gray-500">{line}</span>
      }
      // Output (lines without $ or #)
      if (!line.startsWith("$") && !line.startsWith("#") && line.trim().length > 0) {
        return <span className="text-cyan-400">{line}</span>
      }
    }
    return line
  }

  const lines = code.split("\n")

  return (
    <div className="relative border border-cyan-500/30 bg-slate-950 rounded-sm overflow-hidden group">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-cyan-500/20 bg-slate-900/50">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
          </div>
          <span className="font-mono text-xs text-cyan-400 opacity-70">&gt; {language}</span>
        </div>
        <button
          onClick={handleCopy}
          className="p-1.5 hover:bg-cyan-500/20 rounded transition-colors"
          title="Copy code"
        >
          {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4 text-cyan-400" />}
        </button>
      </div>

      {/* Code content */}
      <div className="p-4 overflow-x-auto relative">
        <pre className="font-mono text-sm leading-relaxed">
          <code>
            {lines.map((line, idx) => (
              <div
                key={idx}
                className="hover:bg-cyan-500/5 px-2 py-0.5 transition-colors flex gap-4"
              >
                {showLineNumbers && (
                  <span className="text-gray-600 select-none w-6 text-right shrink-0">{idx + 1}</span>
                )}
                <span className="text-gray-300 flex-1">{highlightLine(line) || " "}</span>
              </div>
            ))}
          </code>
        </pre>

        {/* Scanline effect */}
        <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="absolute inset-0 bg-linear-to-b from-transparent via-cyan-500/5 to-transparent h-20 animate-scanline" />
        </div>
      </div>

      {/* Corner brackets */}
      <div className="absolute top-2 left-2 text-green-500 text-xs opacity-30 group-hover:opacity-60 transition-opacity">
        ┌
      </div>
      <div className="absolute top-2 right-2 text-green-500 text-xs opacity-30 group-hover:opacity-60 transition-opacity">
        ┐
      </div>
      <div className="absolute bottom-2 left-2 text-green-500 text-xs opacity-30 group-hover:opacity-60 transition-opacity">
        └
      </div>
      <div className="absolute bottom-2 right-2 text-green-500 text-xs opacity-30 group-hover:opacity-60 transition-opacity">
        ┘
      </div>
    </div>
  )
}
