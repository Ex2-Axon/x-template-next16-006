"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export default function AnimatedHero() {
  return (
    <section className="relative overflow-hidden rounded-4xl border border-rose-200/50 bg-white/95 px-6 py-10 shadow-2xl shadow-pink-200/20 sm:px-10 lg:px-14">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(248,191,63,0.12),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(236,72,153,0.1),transparent_28%)]" />
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10"
      >
        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-rose-100 px-4 py-2 text-sm font-semibold text-rose-700 ring-1 ring-rose-200">
          <Sparkles className="h-4 w-4 text-rose-500" />
          <span>เปิดประสบการณ์บ้านระดับ Ultra Luxury</span>
        </div>
        <div className="max-w-3xl space-y-6">
          <p className="text-sm uppercase tracking-[0.32em] text-rose-500">Varisara Aura Real Estate</p>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            ที่อยู่อาศัยที่สะท้อนถึงสุนทรียะและความสง่างามเหนือระดับ
          </h1>
          <p className="max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            คัดสรรโครงการพิเศษด้วยบริการส่วนตัว และภาพรวมสเปกเชิงลึกที่ช่วยให้คุณตัดสินใจได้อย่างมั่นใจในทุกระยะเวลา.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#schedule-section"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-300"
            >
              นัดหมายชมแบบ Exclusive
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#portfolio"
              className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-amber-400 hover:text-white"
            >
              ดูโครงการแนะนำ
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
