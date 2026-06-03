import { useEffect, useRef, useState } from "react";
import { createChart, ColorType, CandlestickSeries } from "lightweight-charts";

export default function DashboardPanel() {
  const chartContainerRef = useRef<HTMLDivElement | null>(null);
  const [symbols, setSymbols] = useState<any[]>([]);
  const [selectedSymbol, setSelectedSymbol] = useState("XAUUSD.");
  const [connected, setConnected] = useState(false);
  const [price, setPrice] = useState<number>(0);

  // Load symbol list once
  useEffect(() => {
    async function loadSymbols() {
      try {
        const response = await fetch("http://127.0.0.1:8000/api/symbols");
        const data = await response.json();
        setSymbols(data);
      } catch (err) {
        console.log("Failed to load symbols:", err);
      }
    }
    loadSymbols();
  }, []);

  // Initialize chart and handle data updates
  useEffect(() => {
    if (!chartContainerRef.current) return;

    const chart = createChart(chartContainerRef.current, {
      width: chartContainerRef.current.clientWidth,
      height: chartContainerRef.current.clientHeight,
      layout: {
        background: { type: ColorType.Solid, color: "#000000" },
        textColor: "#888",
      },
      grid: {
        vertLines: { color: "#111" },
        horzLines: { color: "#111" },
      },
      rightPriceScale: { borderColor: "#222" },
      timeScale: { borderColor: "#222", timeVisible: true },
    });

    // v5+ API Syntax
    const candleSeries = chart.addSeries(CandlestickSeries, {
      upColor: "#22c55e",
      downColor: "#ef4444",
      borderVisible: false,
      wickUpColor: "#22c55e",
      wickDownColor: "#ef4444",
    });

    async function loadMarket() {
      try {
        const url = "http://127.0.0.1:8000/api/state?symbol=" + selectedSymbol;
        const response = await fetch(url);
        const data = await response.json();

        if (!data.connected) {
          setConnected(false);
          return;
        }

        setConnected(true);
        setPrice(data.price);

        if (data.candles && Array.isArray(data.candles)) {
          candleSeries.setData(data.candles);
        }
      } catch (err) {
        console.log("Market load error:", err);
        setConnected(false);
      }
    }

    loadMarket();
    const interval = setInterval(loadMarket, 1000);

    const handleResize = () => {
      if (chartContainerRef.current) {
        chart.applyOptions({
          width: chartContainerRef.current.clientWidth,
          height: chartContainerRef.current.clientHeight,
        });
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      clearInterval(interval);
      window.removeEventListener("resize", handleResize);
      chart.remove();
    };
  }, [selectedSymbol]);

  return (
    <div className="h-full bg-black text-white flex flex-col">
      <div className="h-14 border-b border-[#111] flex items-center justify-between px-4">
        <div className="flex items-center gap-4">
          <select
            value={selectedSymbol}
            onChange={(e) => setSelectedSymbol(e.target.value)}
            className="bg-[#111] border border-[#222] rounded px-3 py-1 text-white"
          >
            {symbols.map((s) => (
              <option key={s.name} value={s.name}>
                {s.name}
              </option>
            ))}
          </select>
          <span className={connected ? "text-green-400" : "text-red-500"}>
            {connected ? "LIVE" : "OFFLINE"}
          </span>
          <span className="text-green-400 font-bold">{price}</span>
        </div>
        <div className="text-[#666] text-sm">MALTON LIVE TERMINAL</div>
      </div>
      <div ref={chartContainerRef} className="flex-1" />
    </div>
  );
}