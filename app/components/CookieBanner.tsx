"use client";

import { useState } from "react";
import { Settings2, Slash, X, CheckCircle2 } from "lucide-react";

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) {
    return null;
  }

  return (
    <div className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-4">
      <div className="w-full max-w-6xl rounded-3xl border border-rose-200/70 bg-white/95 p-5 text-slate-950 shadow-2xl shadow-rose-200/30 backdrop-blur-xl sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-amber-300">
              <Settings2 className="h-4 w-4 text-amber-300" />
              ประกาศคุกกี้
            </div>
            <p className="max-w-2xl text-sm leading-6 text-slate-300">
              เว็บไซต์นี้ใช้คุกกี้เพื่อปรับประสบการณ์การใช้งานให้เหมาะสมที่สุด และเพิ่มประสิทธิภาพการแสดงผลของคอนเทนต์.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsVisible(false)}
            aria-label="Close cookie banner"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-200 transition hover:bg-white/10"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="inline-flex flex-wrap items-center gap-2 text-sm text-slate-600">
            <span>จัดการการตั้งค่า:</span>
            <button
              type="button"
              onClick={() => setIsVisible(false)}
              className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-rose-50 px-3 py-2 text-rose-700 transition hover:bg-rose-100"
            >
              <Settings2 className="h-4 w-4 text-rose-500" />
              ตั้งค่าคุกกี้
            </button>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setIsVisible(false)}
              className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white px-4 py-2 text-sm font-semibold text-rose-700 transition hover:bg-rose-50"
            >
              <Slash className="h-4 w-4 text-rose-500" />
              ปฏิเสธทั้งหมด
            </button>
            <button
              type="button"
              onClick={() => setIsVisible(false)}
              className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-amber-300"
            >
              <CheckCircle2 className="h-4 w-4" />
              ยอมรับทั้งหมด
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
