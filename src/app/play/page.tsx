"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import TypingGame from "@/components/TypingGame";

type Layout = "qwerty" | "abnt2";
type Lesson = { id: string; title: string; text: string; difficulty: string };

export default function PlayPage() {
  const { data: session } = useSession();
  const [layout, setLayout] = useState<Layout>("qwerty");
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [selected, setSelected] = useState<Lesson | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/lessons?layout=${layout}`)
      .then((r) => r.json())
      .then((data) => {
        setLessons(data);
        setSelected(data[0] ?? null);
        setLoading(false);
      });
  }, [layout]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h1 className="text-2xl font-bold text-white">Praticar Digitação</h1>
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

      {loading ? (
        <div className="text-slate-400 text-center py-20">Carregando lições...</div>
      ) : lessons.length === 0 ? (
        <div className="text-slate-400 text-center py-20">
          Nenhuma lição disponível para este layout.
          <br />
          <a href="/admin" className="text-blue-400 hover:underline mt-2 block">Adicionar lição →</a>
        </div>
      ) : (
        <>
          {/* Lesson selector */}
          <div className="flex gap-2 flex-wrap">
            {lessons.map((l) => (
              <button
                key={l.id}
                onClick={() => setSelected(l)}
                className={`px-3 py-1.5 rounded-lg text-sm border transition-colors ${
                  selected?.id === l.id
                    ? "bg-blue-600 border-blue-600 text-white"
                    : "border-slate-700 text-slate-400 hover:border-slate-500 hover:text-white"
                }`}
              >
                {l.title}
                <span className={`ml-2 text-xs px-1.5 py-0.5 rounded ${
                  l.difficulty === "beginner" ? "bg-green-900 text-green-300" :
                  l.difficulty === "intermediate" ? "bg-yellow-900 text-yellow-300" :
                  "bg-red-900 text-red-300"
                }`}>
                  {l.difficulty === "beginner" ? "Iniciante" :
                   l.difficulty === "intermediate" ? "Médio" : "Avançado"}
                </span>
              </button>
            ))}
          </div>

          {selected && (
            <TypingGame
              key={selected.id + layout}
              lesson={selected}
              layout={layout}
              userId={session?.user?.id}
            />
          )}
        </>
      )}
    </div>
  );
}
