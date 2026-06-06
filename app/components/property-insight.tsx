import Image from 'next/image';
import { Property } from './property-data';

type PropertyInsightProps = {
  selectedProperty: Property;
  tourMode: 'Normal' | 'Thermal' | 'Blueprint';
  onTourModeChange: (mode: 'Normal' | 'Thermal' | 'Blueprint') => void;
  isVideoPlaying: boolean;
  onToggleVideo: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
  scanProgress: number;
  triggerNotification: (message: string) => void;
};

export default function PropertyInsight({
  selectedProperty,
  tourMode,
  onTourModeChange,
  isVideoPlaying,
  onToggleVideo,
  isMuted,
  onToggleMute,
  scanProgress,
  triggerNotification,
}: PropertyInsightProps) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
        <div className="space-y-8 rounded-[2rem] border border-rose-200/50 bg-white/95 p-8 shadow-xl shadow-pink-100/50">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-rose-100 px-4 py-2 text-xs uppercase tracking-[0.35em] text-rose-500">
              Aura Insight
            </div>
            <h2 className="text-4xl font-black text-slate-950">{selectedProperty.title}</h2>
            <p className="max-w-xl text-sm leading-relaxed text-slate-600">
              มุมมองเชิงลึกและสเปกทั้งหมดที่คุณต้องการก่อนตัดสินใจลงทุนในที่อยู่อาศัยระดับไอคอน.
            </p>
          </div>

          <div className="grid gap-4 rounded-[1.75rem] border border-rose-200/60 bg-rose-50 p-6">
            {[
              { label: 'Privacy', value: selectedProperty.specs.privacy, gradient: 'from-rose-400 to-fuchsia-500' as const },
              { label: 'Aesthetics', value: selectedProperty.specs.aesthetic, gradient: 'from-amber-400 to-rose-500' as const },
              { label: 'Security', value: selectedProperty.specs.security, gradient: 'from-fuchsia-500 to-purple-500' as const },
            ].map(({ label, value, gradient }) => (
              <div key={label}>
                <div className="flex items-center justify-between text-sm text-slate-700">
                  <span>{label}</span>
                  <span className="font-semibold text-slate-950">{value}%</span>
                </div>
                <div className="mt-2 h-3 overflow-hidden rounded-full bg-rose-100">
                  <div className={`h-full rounded-full bg-gradient-to-r ${gradient}`} style={{ width: `${value}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="grid gap-3 rounded-[2rem] border border-rose-200/60 bg-rose-50 p-6">
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.35em] text-slate-500">
              <span>Highlight</span>
              <span className="text-rose-500">Luxury details</span>
            </div>
            {selectedProperty.highlights.map((item, index) => (
              <p key={index} className="text-sm leading-7 text-slate-700">• {item}</p>
            ))}
          </div>

          <div className="rounded-[2rem] border border-rose-200/60 bg-white/95 p-6 shadow-sm shadow-rose-100">
            <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Market Advisory</p>
            <div className="mt-4 flex flex-col gap-3 text-sm text-slate-700">
              <div className="rounded-3xl bg-rose-50 p-4">
                <p className="font-semibold text-slate-950">Investment Grade</p>
                <p className="mt-2">อสังหาฯ ชิ้นนี้เหมาะสำหรับผู้ที่ต้องการความมั่นคงและวิสัยทัศน์ในการลงทุนระยะยาว.</p>
              </div>
              <div className="rounded-3xl bg-rose-50 p-4">
                <p className="font-semibold text-slate-950">Design Signature</p>
                <p className="mt-2">ทุกพื้นที่สร้างสรรค์โดยความประณีตสูงสุด พร้อมการเลือกวัสดุจากแหล่งนำเข้า.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-8 rounded-[2rem] border border-rose-200/60 bg-white/95 p-6 shadow-xl shadow-pink-100/50">
          <div className="flex flex-col gap-3 rounded-[1.75rem] border border-rose-200/60 bg-rose-50 p-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-rose-500">Virtual Tour</p>
                <h3 className="text-2xl font-black text-slate-950">Explore the Aura View</h3>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs uppercase tracking-[0.35em] text-slate-700 shadow-sm shadow-rose-100">
                {(['Normal', 'Thermal', 'Blueprint'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => {
                      onTourModeChange(mode);
                      triggerNotification(`เปลี่ยนโหมดเป็น ${mode}`);
                    }}
                    className={`rounded-full px-3 py-2 transition ${tourMode === mode ? 'bg-rose-500 text-white' : 'text-slate-600 hover:bg-rose-100'}`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>
            <div className="relative aspect-video overflow-hidden rounded-[1.75rem] border border-rose-200/60 bg-slate-100">
              <Image
                src={selectedProperty.image}
                alt={selectedProperty.title}
                fill
                className={`object-cover transition duration-700 ${tourMode === 'Thermal' ? 'contrast-125 saturate-150 hue-rotate-160 brightness-90' : ''} ${tourMode === 'Blueprint' ? 'grayscale contrast-150 brightness-75 opacity-80' : ''} ${isVideoPlaying ? 'scale-105' : 'scale-100'}`}
                sizes="(max-width: 1024px) 100vw, 1200px"
              />
              <div className="absolute inset-x-4 bottom-4 z-20 rounded-[1.5rem] border border-rose-200/60 bg-white/90 p-4 backdrop-blur-xl">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        onToggleVideo();
                        triggerNotification(isVideoPlaying ? 'หยุดภาพชั่วคราว' : 'เริ่มจำลองภาพเคลื่อนไหว');
                      }}
                      className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-rose-400 text-white transition hover:bg-rose-300"
                    >
                      {isVideoPlaying ? '||' : '▶'}
                    </button>
                    <div>
                      <p className="text-sm font-semibold text-slate-950">{isVideoPlaying ? 'Live simulation enabled' : 'Paused view'}</p>
                      <p className="text-xs text-slate-500">Interactive visual mode</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onToggleMute();
                      triggerNotification(isMuted ? 'เปิดเสียงสุนทรียศาสตร์' : 'ปิดเสียงเรียบร้อย');
                    }}
                    className="inline-flex h-12 items-center gap-2 rounded-full border border-rose-200 bg-white px-4 text-sm text-slate-700 transition hover:bg-rose-50"
                  >
                    {isMuted ? 'ปิดเสียง' : 'เปิดเสียง'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-rose-200/60 bg-rose-50 p-5">
            <div className="flex items-center justify-between text-sm uppercase tracking-[0.35em] text-slate-500">
              <span>Scan Progress</span>
              <span>{Math.floor(scanProgress)}%</span>
            </div>
            <div className="mt-3 h-3 overflow-hidden rounded-full bg-rose-100">
              <div className="h-full rounded-full bg-gradient-to-r from-rose-400 to-fuchsia-500" style={{ width: `${scanProgress}%` }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
