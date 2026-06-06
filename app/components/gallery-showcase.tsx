import Image from 'next/image';

const galleryItems = [
  {
    title: 'ความสอดรับของแสงตะวัน',
    img: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=600',
  },
  {
    title: 'พื้นอ่างออนเซ็นสปาส่วนตัว',
    img: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=600',
  },
  {
    title: 'บันไดลอยเกลียวทองคำ',
    img: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=600',
  },
  {
    title: 'สระว่ายน้ำกระจกไร้ขอบล้น',
    img: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=600',
  },
];

export default function GalleryShowcase() {
  return (
    <section className="bg-rose-50 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div className="rounded-[2rem] border border-rose-200/60 bg-white/95 p-10 shadow-2xl shadow-pink-100/70">
            <p className="text-xs uppercase tracking-[0.35em] text-rose-500">Portfolio Highlights</p>
            <h2 className="mt-4 text-4xl font-black text-slate-950">ภาพรวมสำรวจความหรูหราในทุกมุมมอง</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              บริเวณพิเศษ, ผสานงานดีไซน์, และจังหวะแสงที่ช่วยให้ทุกโครงการดูโดดเด่นจากคู่แข่งในตลาดระดับสูง.
            </p>
            <div className="mt-8 rounded-[1.75rem] border border-rose-200/60 bg-rose-50 p-6 text-sm text-slate-700">
              <p className="font-semibold text-slate-950">ความพิเศษเพิ่มขึ้น</p>
              <ul className="mt-4 space-y-3">
                <li>• วิวพาโนรามายาวตลอดแนวแม่น้ำและชายหาด</li>
                <li>• วัสดุพรีเมียมแบบไม่ผสมปลอม</li>
                <li>• เทคโนโลยีบ้านอัจฉริยะเต็มรูปแบบ</li>
              </ul>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {galleryItems.map((item) => (
              <div key={item.title} className="group relative overflow-hidden rounded-[2rem] border border-rose-200/60 bg-white/90 shadow-xl shadow-pink-100/50">
                <div className="relative h-64 overflow-hidden transition duration-700 group-hover:scale-105">
                  <Image src={item.img} alt={item.title} fill className="object-cover" sizes="(max-width: 640px) 100vw, 600px" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-[10px] uppercase tracking-[0.35em] text-rose-200">Design Focus</p>
                  <h3 className="mt-2 text-sm font-bold text-white">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
