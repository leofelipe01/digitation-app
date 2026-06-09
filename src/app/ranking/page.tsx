"use client";

import { useState, useEffect } from "react";

type Layout = "qwerty" | "abnt2";
type RankEntry = { position: number; name: string; wpm: number; accuracy: number };

export default function RankingPage() {
  const [layout, setLayout] = useState<Layout>("qwerty");
  const [data, setData] = useState<RankEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/ranking?layout=${layout}`)
      .then((r) => r.json())
      .then((d) => { setData(d); setLoading(false); });
  }, [layout]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h1 className="text-2xl font-bold text-white">🏆 Ranking</h1>
        <div className="flex items-center gap-2 bg-slate-800 rounded-xl p-1">
          {(["qwerty", "abnt2"] as Layout[]).map((l) => (
            <button
              key={l}
              onClick={() => setLayout(l)}
              className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
                layout === l ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              {l.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400 text-xs uppercase tracking-wider">
              <th className="text-left px-6 py-3">#</th>
              <th className="text-left px-6 py-3">Nome</th>
              <th className="text-right px-6 py-3">WPM</th>
              <th className="text-right px-6 py-3">Precisão</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={4} className="text-center py-12 text-slate-500">Carregando...</td></tr>
            ) : data.length === 0 ? (
              <tr><td colSpan={4} className="text-center py-12 text-slate-500">Nenhum resultado ainda. Seja o primeiro!</td></tr>
            ) : (
              data.map((entry) => (
                <tr key={entry.position} className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors">
                  <td className="px-6 py-4 font-bold text-slate-400">
                    {entry.position === 1 ? "🥇" : entry.position === 2 ? "🥈" : entry.position === 3 ? "🥉" : `#${entry.position}`}
                  </td>
                  <td className="px-6 py-4 font-medium text-white">{entry.name}</td>
                  <td className="px-6 py-4 text-right font-bold text-blue-400">{entry.wpm}</td>
                  <td className="px-6 py-4 text-right text-green-400">{entry.accuracy}%</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
