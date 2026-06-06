import Image from 'next/image';
import { Property } from './property-data';
import { PropertyCategory } from './property-data';

type PropertyGridProps = {
  filteredProperties: Property[];
  selectedProperty: Property;
  onSelectProperty: (property: Property) => void;
  selectedCategory: 'All' | PropertyCategory;
  onSelectCategory: (category: 'All' | PropertyCategory) => void;
};

const filters = ['All', 'Penthouse', 'Mansion', 'Private Island'] as const;

export default function PropertyGrid({
  filteredProperties,
  selectedProperty,
  onSelectProperty,
  selectedCategory,
  onSelectCategory,
}: PropertyGridProps) {
  return (
    <section className="bg-rose-50 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-rose-500">Estate Curation</p>
            <h2 className="mt-3 text-3xl font-black text-slate-950 md:text-5xl">บ้านที่เป็นสัญลักษณ์แห่งความสำเร็จ</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {filters.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                className={`rounded-full px-5 py-2 text-xs font-semibold tracking-[0.18em] transition ${
                  selectedCategory === category
                    ? 'bg-rose-500 text-white shadow-[0_0_20px_rgba(236,72,153,0.18)]'
                    : 'bg-white/90 text-slate-700 shadow-sm shadow-rose-100 hover:bg-rose-100'
                }`}
              >
                {category === 'All' ? 'ทุกประเภท' : category}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-8 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="grid gap-8 md:grid-cols-2">
            {filteredProperties.slice(0, 3).map((property) => (
              <article
                key={property.id}
                onClick={() => onSelectProperty(property)}
                className={`group cursor-pointer overflow-hidden rounded-[2rem] border transition duration-300 ${
                  selectedProperty.id === property.id
                    ? 'border-rose-300 bg-white shadow-[0_15px_35px_rgba(236,72,153,0.18)]'
                    : 'border-rose-200/70 bg-white hover:border-rose-300 hover:shadow-[0_15px_35px_rgba(236,72,153,0.12)]'
                }`}
              >
                <div className="relative h-72 overflow-hidden">
                  <Image
                    src={property.image}
                    alt={property.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, 600px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-90" />
                  <div className="absolute left-4 top-4 rounded-full bg-rose-100/90 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-rose-500 shadow-sm shadow-rose-100">
                    {property.category}
                  </div>
                </div>
                <div className="space-y-4 p-6">
                  <div>
                    <h3 className="text-xl font-semibold text-slate-950">{property.title}</h3>
                    <p className="mt-2 text-sm text-slate-600">{property.location}</p>
                  </div>
                  <div className="grid gap-3 text-sm text-slate-600">
                    <p>{property.details.area} • {property.details.beds} ห้องนอน • {property.details.baths} ห้องน้ำ</p>
                    <p>{property.highlights[0]}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <aside className="rounded-[2rem] border border-rose-200/70 bg-white/95 p-8 shadow-2xl shadow-pink-100/70">
            <div className="mb-6 text-slate-950">
              <p className="text-xs uppercase tracking-[0.35em] text-rose-500">Featured Insight</p>
              <h3 className="mt-3 text-2xl font-black text-slate-950">{selectedProperty.title}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">{selectedProperty.location} — โอกาสพิเศษสำหรับลูกค้าวีไอพี</p>
            </div>
            <div className="grid gap-4 rounded-4xl border border-rose-200/60 bg-rose-50 p-5">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.35em] text-slate-500">
                <span>ราคา</span>
                <span className="font-semibold text-rose-500">{selectedProperty.price}</span>
              </div>
              <div className="grid gap-3">
                <div className="flex items-center justify-between rounded-3xl bg-rose-50 px-4 py-3">
                  <span className="text-sm text-slate-600">พื้นที่</span>
                  <span className="font-semibold text-slate-950">{selectedProperty.details.area}</span>
                </div>
                <div className="flex items-center justify-between rounded-3xl bg-rose-50 px-4 py-3">
                  <span className="text-sm text-slate-600">สเปกความเพอร์เฟกต์</span>
                  <span className="font-semibold text-slate-950">{selectedProperty.details.perfectionScore}%</span>
                </div>
                <div className="rounded-3xl bg-white p-4 text-sm leading-6 text-slate-700 shadow-sm shadow-rose-100">
                  <p className="font-semibold text-slate-950">Highlights</p>
                  <ul className="mt-3 space-y-2">
                    {selectedProperty.highlights.slice(0, 3).map((item, index) => (
                      <li key={index}>• {item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
