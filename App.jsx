export default function BrisaSensiApp() { const gerarSensibilidade = () => { return { geral: Math.floor(Math.random() * 100) + 1, redDot: Math.floor(Math.random() * 100) + 1, mira2x: Math.floor(Math.random() * 100) + 1, mira4x: Math.floor(Math.random() * 100) + 1, awm: Math.floor(Math.random() * 100) + 1, olhadinha: Math.floor(Math.random() * 100) + 1, }; };

const sensi = gerarSensibilidade();

return ( <div className="min-h-screen bg-gradient-to-b from-black via-zinc-900 to-red-900 flex items-center justify-center p-6"> <div className="bg-zinc-950 border border-red-500 shadow-2xl rounded-3xl p-8 w-full max-w-md text-white"> <h1 className="text-4xl font-extrabold text-center text-red-500 mb-2"> BRISA SENSI </h1>

<p className="text-center text-zinc-400 mb-8">
      Gerador de Sensibilidade para Free Fire
    </p>

    <div className="space-y-4">
      <div className="bg-zinc-900 rounded-2xl p-4 flex justify-between">
        <span>Geral</span>
        <span className="font-bold text-red-400">{sensi.geral}</span>
      </div>

      <div className="bg-zinc-900 rounded-2xl p-4 flex justify-between">
        <span>Red Dot</span>
        <span className="font-bold text-red-400">{sensi.redDot}</span>
      </div>

      <div className="bg-zinc-900 rounded-2xl p-4 flex justify-between">
        <span>Mira 2x</span>
        <span className="font-bold text-red-400">{sensi.mira2x}</span>
      </div>

      <div className="bg-zinc-900 rounded-2xl p-4 flex justify-between">
        <span>Mira 4x</span>
        <span className="font-bold text-red-400">{sensi.mira4x}</span>
      </div>

      <div className="bg-zinc-900 rounded-2xl p-4 flex justify-between">
        <span>AWM</span>
        <span className="font-bold text-red-400">{sensi.awm}</span>
      </div>

      <div className="bg-zinc-900 rounded-2xl p-4 flex justify-between">
        <span>Olhadinha</span>
        <span className="font-bold text-red-400">{sensi.olhadinha}</span>
      </div>
    </div>

    <button
      onClick={() => window.location.reload()}
      className="w-full mt-8 bg-red-600 hover:bg-red-700 transition-all rounded-2xl py-4 text-lg font-bold shadow-lg"
    >
      Gerar Nova Sensi
    </button>

    <p className="text-center text-zinc-500 text-sm mt-6">
      © 2026 Brisa Sensi
    </p>
  </div>
</div>

); }