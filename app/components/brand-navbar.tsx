import { Award, Compass } from 'lucide-react';

export default function BrandNavbar() {
  return (
    <nav className="sticky top-0 z-40 border-b border-rose-200/60 bg-white/95 backdrop-blur-xl px-6 py-4 shadow-sm shadow-pink-200/20">
      <div className="mx-auto flex flex-wrap items-center justify-between gap-4 max-w-7xl">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-3xl bg-gradient-to-br from-rose-400 via-fuchsia-400 to-violet-500 shadow-[0_0_24px_rgba(236,72,153,0.2)]">
            <Compass className="h-5 w-5 text-white" />
          </div>
          <div>
            <p className="text-base font-black tracking-[0.18em] text-transparent bg-gradient-to-r from-amber-400 via-rose-300 to-purple-400 bg-clip-text">
              VARISARA AURA
            </p>
            <p className="text-[10px] uppercase tracking-[0.35em] text-slate-500">Exclusive Real Estate Curation</p>
          </div>
        </div>

        <div className="hidden items-center gap-3 text-xs text-slate-500 lg:flex">
          <div className="inline-flex items-center gap-2 rounded-full bg-rose-50 px-4 py-2 text-rose-700">
            <Award className="h-4 w-4 text-rose-500" />
            <span>Selected by private collectors</span>
          </div>
          <a
            href="#portfolio"
            className="rounded-full border border-pink-200 bg-pink-50 px-4 py-2 text-pink-700 transition hover:bg-pink-100 hover:text-pink-800"
          >
            View Portfolio
          </a>
        </div>

        <a
          href="#schedule-section"
          className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-amber-400 to-rose-500 px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:scale-[1.02]"
        >
          นัดหมาย Exclusive
        </a>
      </div>
    </nav>
  );
}
