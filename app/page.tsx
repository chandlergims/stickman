"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [currentTime, setCurrentTime] = useState("");
  const [copied, setCopied] = useState(false);
  const contractAddress = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS;

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString());
    };
    
    updateTime();
    const interval = setInterval(updateTime, 1000);
    
    return () => clearInterval(interval);
  }, []);

  const copyToClipboard = () => {
    if (contractAddress) {
      navigator.clipboard.writeText(contractAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Top Info Section */}
      <div className="bg-gradient-to-b from-gray-50 to-white border-b border-gray-100 py-3">
        <div className="max-w-3xl mx-auto px-4">
          <p className="text-xs text-gray-700 leading-relaxed text-center">
            A stick figure (also known as a stick man, stick woman, or stick person) is a very simple drawing of a human or other animal, in which the limbs and torso are represented using straight lines. The stick figure is a universally recognizable symbol, likely one of the most well-known in the world. Following the advent of the World Wide Web, the stick figure saw prominent use in Flash animation.
          </p>
          <p className="text-[10px] text-gray-400 mt-2 text-center">
            Source:{" "}
            <a 
              href="https://en.wikipedia.org/wiki/Stick_figure" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-gray-700 transition-colors"
            >
              Wikipedia
            </a>
          </p>
        </div>
      </div>

      <div className="flex-grow flex items-center justify-center px-4">
        <div className="text-center max-w-2xl w-full">
          {/* Current Time */}
          <div className="mb-2">
            <p className="text-2xl font-mono text-gray-900">{currentTime}</p>
          </div>

          {/* Contract Address - Only show if environment variable is set */}
          {contractAddress && (
            <div className="flex items-center justify-center gap-2 mb-8">
              <p className="text-xs font-mono text-gray-600">{contractAddress}</p>
              <button
                onClick={copyToClipboard}
                className="text-gray-600 hover:text-gray-900 transition-colors cursor-pointer"
                title="Copy to clipboard"
              >
                {copied ? (
                  <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M13.5 4.5L6 12L2.5 8.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                ) : (
                  <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="5" y="5" width="9" height="9" rx="1" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M3 11V3a1 1 0 0 1 1-1h8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </button>
            </div>
          )}

          {/* Stick Figure */}
          <div className="flex justify-center mb-8">
            <svg width="120" height="120" viewBox="0 0 120 120" className="text-gray-900">
              {/* Head */}
              <circle cx="60" cy="24" r="12" fill="none" stroke="currentColor" strokeWidth="2"/>
              {/* Body */}
              <line x1="60" y1="36" x2="60" y2="72" stroke="currentColor" strokeWidth="2"/>
              {/* Arms */}
              <line x1="60" y1="48" x2="42" y2="60" stroke="currentColor" strokeWidth="2"/>
              <line x1="60" y1="48" x2="78" y2="60" stroke="currentColor" strokeWidth="2"/>
              {/* Legs */}
              <line x1="60" y1="72" x2="42" y2="96" stroke="currentColor" strokeWidth="2"/>
              <line x1="60" y1="72" x2="78" y2="96" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </div>

          {/* Navigation Links */}
          <nav className="flex gap-8 justify-center">
            <a href="/stickfigure" className="text-sm font-bold text-gray-900 hover:text-gray-600 transition-colors">
              Stick Figure
            </a>
            <a href="/author" className="text-sm font-bold text-gray-900 hover:text-gray-600 transition-colors">
              Author
            </a>
            <a href="/intellectual-property" className="text-sm font-bold text-gray-900 hover:text-gray-600 transition-colors">
              IP
            </a>
            <a href="/memes" className="text-sm font-bold text-gray-900 hover:text-gray-600 transition-colors">
              Memes
            </a>
          </nav>
        </div>
      </div>
    </div>
  );
}
