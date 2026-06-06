import { Search } from 'lucide-react';
import { categories, PropertyCategory } from './property-data';

type HeroSectionProps = {
  searchQuery: string;
  onSearchQuery: (value: string) => void;
  selectedCategory: 'All' | PropertyCategory;
  onSelectedCategory: (value: 'All' | PropertyCategory) => void;
  priceRange: number;
  onPriceRange: (value: number) => void;
};

export default function HeroSection({
  searchQuery,
  onSearchQuery,
  selectedCategory,
  onSelectedCategory,
  priceRange,
  onPriceRange,
}: HeroSectionProps) {
  return (
    <div className="rounded-4xl border border-rose-200/70 bg-white/95 p-6 shadow-2xl shadow-pink-200/30 backdrop-blur-xl">
      <div className="grid gap-6 lg:grid-cols-[1fr_0.85fr] lg:items-end">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.35em] text-rose-500">Refined search for premium residences</p>
          <h2 className="text-3xl font-black text-slate-950 sm:text-4xl">เลือกอสังหาฯ ระดับพรีเมียมอย่างมั่นใจในคลิกเดียว</h2>
          <p className="max-w-xl text-sm leading-relaxed text-slate-600">
            ใช้ตัวกรองเฉพาะทางเพื่อค้นหา Penthouse, Mansion, หรือ Private Island ที่คัดสรรมาเพื่อชีวิตสไตล์ Ultra Luxury.
          </p>
        </div>

        <div className="rounded-4xl border border-rose-200/70 bg-rose-50 p-5">
          <div className="space-y-4">
            <label className="block text-sm text-slate-300">
              <span className="mb-2 block text-xs uppercase tracking-[0.35em] text-amber-300">ค้นหา</span>
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(event) => onSearchQuery(event.target.value)}
                  placeholder="พิมพ์ทำเล หรือชื่อโครงการ..."
                  className="w-full rounded-3xl border border-rose-200 bg-white/95 py-3 pl-10 pr-4 text-sm text-slate-950 outline-none transition focus:border-rose-400"
                />
              </div>
            </label>
            <label className="block text-sm text-slate-300">
              <span className="mb-2 block text-xs uppercase tracking-[0.35em] text-amber-300">ประเภทอสังหาฯ</span>
              <select
                value={selectedCategory}
                onChange={(event) => onSelectedCategory(event.target.value as 'All' | PropertyCategory)}
                className="w-full rounded-3xl border border-rose-200 bg-white py-3 px-4 text-sm text-slate-950 outline-none transition focus:border-fuchsia-400"
              >
                {categories.map((option) => (
                  <option key={option} value={option} className="bg-white text-slate-950">
                    {option === 'All' ? 'ทั้งหมด' : option}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-sm text-slate-300">
              <span className="mb-2 block text-xs uppercase tracking-[0.35em] text-amber-300">งบประมาณสูงสุด</span>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm text-slate-300">
                  <span>{priceRange} ล้านบาท</span>
                  <span className="text-amber-300 font-semibold">Luxury estimate</span>
                </div>
                <input
                  type="range"
                  min={200}
                  max={1500}
                  step={50}
                  value={priceRange}
                  onChange={(event) => onPriceRange(Number(event.target.value))}
                  className="h-2 w-full cursor-pointer appearance-none rounded-full bg-pink-100 accent-fuchsia-500"
                />
              </div>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
