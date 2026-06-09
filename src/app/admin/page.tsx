"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

type Layout = "qwerty" | "abnt2";
type Difficulty = "beginner" | "intermediate" | "advanced";
type Lesson = { id: string; title: string; text: string; difficulty: string; layout: string };

export default function AdminPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [difficulty, setDifficulty] = useState<Difficulty>("beginner");
  const [layout, setLayout] = useState<Layout>("qwerty");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
  }, [status, router]);

  useEffect(() => {
    Promise.all([
      fetch("/api/lessons?layout=qwerty").then((r) => r.json()),
      fetch("/api/lessons?layout=abnt2").then((r) => r.json()),
    ]).then(([q, a]) => setLessons([...q, ...a]));
  }, []);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const res = await fetch("/api/lessons", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, text, difficulty, layout }),
    });
    const newLesson = await res.json();
    setLessons((l) => [...l, newLesson]);
    setTitle("");
    setText("");
    setSaving(false);
  }

  async function handleDelete(id: string) {
    await fetch("/api/lessons", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    setLessons((l) => l.filter((x) => x.id !== id));
  }

  if (status === "loading") return <div className="text-slate-400 text-center py-20">Carregando...</div>;
  if (!session) return null;

  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-2xl font-bold text-white">⚙️ Admin — Gerenciar Lições</h1>

      <form onSubmit={handleAdd} className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col gap-4">
        <h2 className="font-semibold text-white">Nova Lição</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-sm text-slate-400">Título</label>
            <input
              value={title} onChange={(e) => setTitle(e.target.value)} required
              className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
            />
          </div>
          <div className="flex gap-3">
            <div className="flex flex-col gap-1 flex-1">
              <label className="text-sm text-slate-400">Layout</label>
              <select
                value={layout} onChange={(e) => setLayout(e.target.value as Layout)}
                className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none"
              >
                <option value="qwerty">QWERTY</option>
                <option value="abnt2">ABNT2</option>
              </select>
            </div>
            <div className="flex flex-col gap-1 flex-1">
              <label className="text-sm text-slate-400">Dificuldade</label>
              <select
                value={difficulty} onChange={(e) => setDifficulty(e.target.value as Difficulty)}
                className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none"
              >
                <option value="beginner">Iniciante</option>
                <option value="intermediate">Médio</option>
                <option value="advanced">Avançado</option>
              </select>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm text-slate-400">Texto da lição</label>
          <textarea
            value={text} onChange={(e) => setText(e.target.value)} required rows={4}
            className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white font-mono text-sm focus:outline-none focus:border-blue-500 resize-none"
          />
        </div>
        <button
          type="submit" disabled={saving}
          className="self-start bg-blue-600 hover:bg-blue-500 disabled:opacity-60 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
        >
          {saving ? "Salvando..." : "Adicionar Lição"}
        </button>
      </form>

      <div className="flex flex-col gap-3">
        <h2 className="font-semibold text-white">Lições Cadastradas ({lessons.length})</h2>
        {lessons.map((l) => (
          <div key={l.id} className="bg-slate-900 border border-slate-800 rounded-xl px-5 py-4 flex items-start justify-between gap-4">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <span className="font-medium text-white">{l.title}</span>
                <span className="text-xs bg-slate-700 text-slate-300 px-2 py-0.5 rounded">{l.layout.toUpperCase()}</span>
                <span className={`text-xs px-2 py-0.5 rounded ${
                  l.difficulty === "beginner" ? "bg-green-900 text-green-300" :
                  l.difficulty === "intermediate" ? "bg-yellow-900 text-yellow-300" :
                  "bg-red-900 text-red-300"
                }`}>
                  {l.difficulty === "beginner" ? "Iniciante" : l.difficulty === "intermediate" ? "Médio" : "Avançado"}
                </span>
              </div>
              <p className="text-sm text-slate-400 font-mono truncate max-w-xl">{l.text}</p>
            </div>
            <button
              onClick={() => handleDelete(l.id)}
              className="text-red-400 hover:text-red-300 text-sm shrink-0 transition-colors"
            >
              Excluir
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
