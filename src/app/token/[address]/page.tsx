"use client";

import Link from "next/link";
import { useState } from "react";

export default function TokenPage() {
  const [showWelcome, setShowWelcome] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState("1H");

  // Sample candlestick data for visualization
  const candlestickData = [
    { high: 85, low: 60, open: 70, close: 80, positive: true },
    { high: 90, low: 75, open: 80, close: 85, positive: true },
    { high: 95, low: 70, open: 85, close: 75, positive: false },
    { high: 80, low: 65, open: 75, close: 78, positive: true },
    { high: 88, low: 72, open: 78, close: 82, positive: true },
    { high: 92, low: 78, open: 82, close: 88, positive: true },
    { high: 95, low: 82, open: 88, close: 90, positive: true },
    { high: 98, low: 85, open: 90, close: 87, positive: false },
    { high: 92, low: 80, open: 87, close: 85, positive: false },
    { high: 90, low: 75, open: 85, close: 88, positive: true },
    { high: 95, low: 82, open: 88, close: 92, positive: true },
    { high: 100, low: 88, open: 92, close: 95, positive: true },
    { high: 98, low: 85, open: 95, close: 90, positive: false },
    { high: 95, low: 82, open: 90, close: 93, positive: true },
    { high: 100, low: 88, open: 93, close: 97, positive: true },
    { high: 105, low: 92, open: 97, close: 100, positive: true },
  ];

  return (
    <div className="min-h-screen w-screen overflow-auto bg-background text-foreground">
      {/* Header */}
      <header className="z-10 grid w-full grid-cols-12 items-center justify-between p-3 border-b border-border/50">
        <div className="col-span-6 flex items-center gap-4 lg:col-span-4">
          <Link href="/" className="hidden lg:block">
            <img
              src="https://ext.same-assets.com/179707370/336390369.svg"
              alt="Kuru"
              className="h-8"
            />
          </Link>

          <div className="hidden lg:block">
            <div className="inline-flex items-center justify-center rounded-full border border-border bg-card p-1">
              <Link href="/">
                <button className="rounded-full border border-transparent bg-transparent px-4 py-0.5 text-sm font-medium text-foreground hover:text-[hsl(var(--brand))]">
                  Lite
                </button>
              </Link>
              <Link href="/discover">
                <button className="rounded-full border border-[hsl(var(--brand))] bg-[hsl(var(--brand))] px-4 py-0.5 text-sm font-medium text-[hsl(var(--brand-foreground))]">
                  Pro
                </button>
              </Link>
            </div>
          </div>
        </div>

        <div className="invisible hidden items-center justify-center lg:visible lg:col-span-4 lg:flex">
          <nav className="flex items-center space-x-1 text-sm">
            <Link href="/" className="cursor-pointer rounded-md px-4 py-2 text-muted-foreground hover:text-[hsl(var(--brand))]">
              Swap
            </Link>
            <button className="cursor-pointer rounded-md px-4 py-2 text-muted-foreground hover:text-[hsl(var(--brand))]">
              More
            </button>
          </nav>
        </div>

        <div className="col-span-6 flex items-center justify-end lg:col-span-4">
          <button
            onClick={() => setShowWelcome(true)}
            className="inline-flex h-9 items-center justify-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-medium text-foreground shadow-sm hover:bg-white/10"
          >
            Connect wallet
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-[1800px] px-4 py-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Chart Section - Takes 8 columns on large screens */}
          <div className="lg:col-span-8">
            {/* Token Header */}
            <div className="mb-6 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-3">
                <img
                  src="https://ext.same-assets.com/179707370/3570310983.png"
                  alt="Token"
                  className="h-12 w-12 rounded-full border border-white/10"
                />
                <div>
                  <h1 className="text-2xl font-bold">Baby Trump</h1>
                  <p className="text-sm text-muted-foreground">BABYTRUMP</p>
                </div>
              </div>
              <div className="ml-auto flex items-center gap-6">
                <div className="text-right">
                  <div className="text-sm text-muted-foreground">Price</div>
                  <div className="text-3xl font-bold">$0.000234</div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-muted-foreground">24h Change</div>
                  <div className="text-2xl font-bold text-green-400">+18.45%</div>
                </div>
              </div>
            </div>

            {/* Chart Card */}
            <div className="overflow-hidden rounded-3xl bg-card shadow-sm">
              <div className="border-b border-border/50 p-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="text-lg font-semibold">Price Chart</div>
                  <div className="flex gap-2">
                    {["1H", "4H", "1D", "1W", "1M"].map((period) => (
                      <button
                        key={period}
                        onClick={() => setSelectedPeriod(period)}
                        className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                          selectedPeriod === period
                            ? "border border-[hsl(var(--brand))] bg-[hsl(var(--brand))] text-[hsl(var(--brand-foreground))]"
                            : "border border-transparent text-muted-foreground hover:text-[hsl(var(--brand))]"
                        }`}
                      >
                        {period}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Candlestick Chart */}
              <div className="p-6">
                <div className="flex h-[500px] items-end justify-between gap-1 rounded-2xl bg-background/30 p-6">
                  {candlestickData.map((candle, index) => (
                    <div key={index} className="flex flex-1 flex-col items-center justify-end gap-1">
                      {/* Candlestick */}
                      <div className="relative flex w-full flex-col items-center">
                        {/* Wick (high to low line) */}
                        <div
                          className={`w-0.5 ${candle.positive ? 'bg-green-500' : 'bg-red-500'}`}
                          style={{ height: `${(candle.high - candle.low) * 3}px` }}
                        />
                        {/* Body (open to close) */}
                        <div
                          className={`absolute w-full ${candle.positive ? 'bg-green-500' : 'bg-red-500'}`}
                          style={{
                            height: `${Math.abs(candle.close - candle.open) * 3}px`,
                            bottom: `${Math.min(candle.open, candle.close) * 3 - (candle.low * 3)}px`
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
              <div className="rounded-2xl bg-card p-4 shadow-sm">
                <div className="text-sm text-muted-foreground">24h Volume</div>
                <div className="mt-2 text-xl font-semibold">$2.8M</div>
                <div className="mt-1 text-xs text-green-400">+12.3%</div>
              </div>
              <div className="rounded-2xl bg-card p-4 shadow-sm">
                <div className="text-sm text-muted-foreground">Market Cap</div>
                <div className="mt-2 text-xl font-semibold">$45.2M</div>
                <div className="mt-1 text-xs text-muted-foreground">Rank #234</div>
              </div>
              <div className="rounded-2xl bg-card p-4 shadow-sm">
                <div className="text-sm text-muted-foreground">24h High</div>
                <div className="mt-2 text-xl font-semibold">$0.000268</div>
                <div className="mt-1 text-xs text-green-400">+25.6%</div>
              </div>
              <div className="rounded-2xl bg-card p-4 shadow-sm">
                <div className="text-sm text-muted-foreground">24h Low</div>
                <div className="mt-2 text-xl font-semibold">$0.000198</div>
                <div className="mt-1 text-xs text-red-400">-15.2%</div>
              </div>
            </div>
          </div>

          {/* Right: Trade Section - Takes 4 columns on large screens */}
          <div className="lg:col-span-4">
            <div className="sticky top-6 rounded-3xl bg-card p-6 shadow-sm">
              <h2 className="mb-6 text-xl font-bold">Trade</h2>

              {/* Buy/Sell Tabs */}
              <div className="mb-6 flex gap-2 rounded-full border border-border bg-background p-1">
                <button className="flex-1 rounded-full border border-[hsl(var(--brand))] bg-[hsl(var(--brand))] px-4 py-2.5 text-sm font-medium text-[hsl(var(--brand-foreground))]">
                  Buy
                </button>
                <button className="flex-1 rounded-full border border-transparent bg-transparent px-4 py-2.5 text-sm font-medium text-foreground hover:text-[hsl(var(--brand))]">
                  Sell
                </button>
              </div>

              {/* You Pay */}
              <div className="mb-4 rounded-2xl bg-background p-4">
                <div className="mb-2 text-sm text-muted-foreground">You pay</div>
                <div className="flex items-center justify-between">
                  <input
                    type="text"
                    placeholder="0.00"
                    className="w-full border-none bg-transparent text-2xl font-medium outline-none placeholder:text-muted-foreground focus:outline-none"
                  />
                  <button className="ml-2 flex items-center gap-2 rounded-full bg-secondary px-3 py-2 text-sm font-medium hover:bg-white/10">
                    <img
                      src="https://ext.same-assets.com/179707370/3449302612.png"
                      alt="USDC"
                      className="h-5 w-5 rounded-full"
                    />
                    <span>USDC</span>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                      <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                </div>
                <div className="mt-2 text-sm text-muted-foreground">$0.00</div>
              </div>

              {/* Swap Icon */}
              <div className="my-4 flex justify-center">
                <div className="rounded-full bg-background p-2 shadow-sm">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-muted-foreground">
                    <path d="M5 8l5 5 5-5M5 12l5-5 5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>

              {/* You Receive */}
              <div className="mb-6 rounded-2xl bg-background p-4">
                <div className="mb-2 text-sm text-muted-foreground">You receive</div>
                <div className="flex items-center justify-between">
                  <input
                    type="text"
                    placeholder="0.00"
                    disabled
                    className="w-full border-none bg-transparent text-2xl font-medium outline-none placeholder:text-muted-foreground disabled:opacity-100 focus:outline-none"
                  />
                  <button className="ml-2 flex items-center gap-2 rounded-full bg-secondary px-3 py-2 text-sm font-medium">
                    <img
                      src="https://ext.same-assets.com/179707370/3570310983.png"
                      alt="Token"
                      className="h-5 w-5 rounded-full"
                    />
                    <span>BABYTRUMP</span>
                  </button>
                </div>
                <div className="mt-2 text-sm text-muted-foreground">$0.00</div>
              </div>

              {/* Price Info */}
              <div className="mb-6 space-y-2 rounded-2xl bg-background/50 p-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Rate</span>
                  <span className="font-medium">1 USDC = 4,273 BABYTRUMP</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Slippage</span>
                  <span className="font-medium">0.5%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Fee</span>
                  <span className="font-medium">~$0.50</span>
                </div>
              </div>

              {/* Connect Wallet Button */}
              <button
                onClick={() => setShowWelcome(true)}
                className="h-12 w-full rounded-full bg-[hsl(var(--brand))] text-base font-semibold text-[hsl(var(--brand-foreground))] shadow-lg hover:bg-[hsl(var(--brand))]/70"
              >
                Connect wallet
              </button>

              {/* Quick Actions */}
              <div className="mt-4 grid grid-cols-2 gap-2">
                <button className="rounded-full border border-border bg-background px-4 py-2 text-sm font-medium hover:border-[hsl(var(--brand))] hover:text-[hsl(var(--brand))]">
                  25%
                </button>
                <button className="rounded-full border border-border bg-background px-4 py-2 text-sm font-medium hover:border-[hsl(var(--brand))] hover:text-[hsl(var(--brand))]">
                  50%
                </button>
                <button className="rounded-full border border-border bg-background px-4 py-2 text-sm font-medium hover:border-[hsl(var(--brand))] hover:text-[hsl(var(--brand))]">
                  75%
                </button>
                <button className="rounded-full border border-border bg-background px-4 py-2 text-sm font-medium hover:border-[hsl(var(--brand))] hover:text-[hsl(var(--brand))]">
                  MAX
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Welcome Modal */}
      {showWelcome && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="mx-auto grid w-full max-w-[30rem] rounded-2xl bg-card p-6 shadow-lg">
            <div className="-mx-6 mb-5 flex flex-col space-y-1.5 border-b border-dashed border-border px-6 pb-5">
              <h2 className="flex items-center justify-between text-3xl font-semibold">
                <div className="flex flex-col">
                  <span>Welcome to</span>
                  <span className="text-[hsl(var(--brand))]">Kuru Exchange</span>
                </div>
                <button onClick={() => setShowWelcome(false)} className="rounded-full text-muted-foreground hover:text-foreground">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </button>
              </h2>
            </div>
            <div className="space-y-8">
              <div>We're excited that you've decided to make Kuru Exchange your home for trading.</div>
              <div>In the next few steps, you'll be creating a trading specific wallet, supported by Privy.io.</div>
              <div>We want you to have the most optimal trading experience; we hope you feel the same.</div>
              <div className="flex flex-col gap-4">
                <button className="h-9 w-full rounded-full bg-[hsl(var(--brand))] px-4 py-2 text-sm font-medium text-[hsl(var(--brand-foreground))] shadow-lg hover:bg-[hsl(var(--brand))]/70">
                  Create Wallet
                </button>
                <button
                  onClick={() => setShowWelcome(false)}
                  className="h-9 w-full rounded-full bg-[hsl(var(--brand))] px-4 py-2 text-sm font-medium text-[hsl(var(--brand-foreground))] shadow-lg hover:bg-[hsl(var(--brand))]/70"
                >
                  I'll look around first
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
