import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center gap-8">
      <div className="flex flex-col gap-4">
        <h1 className="text-5xl font-bold text-white">⌨️ Digitation</h1>
        <p className="text-xl text-slate-400 max-w-lg">
          Aprenda a digitar com os dedos certos. Cada tecla, cada dedo, no lugar certo.
        </p>
      </div>

      <div className="flex gap-4 flex-wrap justify-center">
        <Link
          href="/play"
          className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-xl font-semibold text-lg transition-colors"
        >
          Começar a Jogar
        </Link>
        <Link
          href="/ranking"
          className="border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white px-8 py-3 rounded-xl font-semibold text-lg transition-colors"
        >
          Ver Ranking
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 w-full max-w-3xl">
        <FeatureCard icon="🖐️" title="Guia de Dedos" desc="Veja exatamente qual dedo usar para cada tecla com ilustração das mãos em tempo real." />
        <FeatureCard icon="⌨️" title="ABNT2 e QWERTY" desc="Suporte completo para os dois layouts de teclado mais usados no Brasil." />
        <FeatureCard icon="📊" title="Progresso" desc="Acompanhe seu WPM, precisão e evolução. Compare com outros no ranking global." />
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, desc }: { icon: string; title: string; desc: string }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-left flex flex-col gap-2">
      <span className="text-3xl">{icon}</span>
      <h3 className="font-semibold text-white">{title}</h3>
      <p className="text-sm text-slate-400">{desc}</p>
    </div>
  );
}
