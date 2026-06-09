"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="border-b border-slate-800 bg-slate-900">
      <div className="container mx-auto px-4 max-w-5xl flex items-center justify-between h-14">
        <Link href="/" className="text-xl font-bold text-blue-400 tracking-tight">
          ⌨️ Digitation
        </Link>
        <div className="flex items-center gap-4 text-sm">
          <Link href="/play" className="text-slate-300 hover:text-white transition-colors">Jogar</Link>
          <Link href="/ranking" className="text-slate-300 hover:text-white transition-colors">Ranking</Link>
          {session ? (
            <>
              <span className="text-slate-500">{session.user?.name}</span>
              <button
                onClick={() => signOut()}
                className="text-slate-400 hover:text-white transition-colors"
              >
                Sair
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="text-slate-300 hover:text-white transition-colors">Entrar</Link>
              <Link href="/register" className="bg-blue-600 hover:bg-blue-500 text-white px-3 py-1 rounded-lg transition-colors">
                Cadastrar
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
