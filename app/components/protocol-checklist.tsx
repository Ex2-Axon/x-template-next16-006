import { CheckCircle2 } from 'lucide-react';

type ProtocolChecklistProps = {
  checkedProtocols: Record<string, boolean>;
  onToggleProtocol: (id: string) => void;
  triggerNotification: (message: string) => void;
};

const protocols = [
  {
    id: 'p1',
    title: 'ตรวจแสงตามธรรมชาติ 4 ทิศทาง',
    desc: 'ต้องไม่สร้างจุดสะท้อนความร้อนเข้าสู่ห้องนอนหลักในช่วงบ่าย',
  },
  {
    id: 'p2',
    title: 'ระบบกรองอากาศ 5 ชั้น',
    desc: 'รับประกันความสดชื่นและป้องกันฝุ่น PM 2.5 ครบถ้วน 100%',
  },
  {
    id: 'p3',
    title: 'รอยต่อหินอ่อนไร้ตะเข็บ',
    desc: 'หินนำเข้าจากอิตาลีลวดลายต้องต่อเนื่องกันไม่ขัดสายตาแม้มิลลิเมตรเดียว',
  },
  {
    id: 'p4',
    title: 'โครงสร้างรับแรงแผ่นดินไหวสูงสุด',
    desc: 'เพื่อทัศนียภาพกว้างไกลแบบพาโนรามารอบทิศอย่างสมบูรณ์แบบที่สุด',
  },
  {
    id: 'p5',
    title: 'ศาสตร์ฮวงจุ้ยชั้นสูง',
    desc: 'คัดกรองพลังงานบวก พัดพาความเจริญรุ่งเรืองและสุขภาพดีมาให้ครอบครัว',
  },
];

export default function ProtocolChecklist({ checkedProtocols, onToggleProtocol, triggerNotification }: ProtocolChecklistProps) {
  return (
    <section className="bg-gradient-to-b from-rose-50 via-rose-100 to-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="space-y-6 text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-rose-500">Varisara Signature Protocol</p>
          <h2 className="text-3xl font-black text-slate-950 md:text-5xl">เกณฑ์พิเศษเพื่อความสมบูรณ์แบบทุกมิติ</h2>
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-slate-600">
            เปิดเผยกระบวนการสำรวจและคัดสรรที่อยู่อาศัยระดับ Ultra Luxury เพื่อให้คุณมั่นใจในทุกการตัดสินใจ.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div className="rounded-[2rem] border border-rose-200/60 bg-white/95 p-8 shadow-2xl shadow-pink-100/30">
            <div className="space-y-4">
              <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Checked Rituals</p>
              <div className="flex items-center gap-3 text-slate-950">
                <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-rose-100 text-rose-600 text-xl font-black">5</div>
                <div>
                  <p className="font-semibold text-slate-950">หลักการตรวจลงลึก</p>
                  <p className="text-sm text-slate-600">การประเมินทั้งแสง ความปลอดภัย และสุนทรียภาพตามมาตรฐาน AURA.</p>
                </div>
              </div>
            </div>
            <div className="mt-8 grid gap-4">
              {protocols.slice(0, 3).map((protocol) => (
                <div key={protocol.id} className="rounded-3xl bg-rose-50 p-5 text-slate-700 shadow-sm shadow-rose-100">
                  <p className="font-semibold text-slate-950">{protocol.title}</p>
                  <p className="mt-2 text-sm leading-relaxed">{protocol.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {protocols.map((protocol) => (
              <button
                key={protocol.id}
                type="button"
                onClick={() => {
                  onToggleProtocol(protocol.id);
                  triggerNotification(checkedProtocols[protocol.id] ? `ยกเลิก: ${protocol.title}` : `เปิดใช้งาน: ${protocol.title}`);
                }}
                className={`w-full rounded-[1.75rem] border p-5 text-left transition ${
                  checkedProtocols[protocol.id]
                    ? 'border-rose-300/40 bg-rose-100 text-slate-950'
                    : 'border-rose-200/70 bg-white text-slate-700 hover:border-rose-300 hover:bg-rose-50'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`mt-1 flex h-7 w-7 items-center justify-center rounded-full ${checkedProtocols[protocol.id] ? 'bg-rose-500 text-white' : 'border border-rose-200 text-rose-500'}`}>
                    {checkedProtocols[protocol.id] ? <CheckCircle2 className="h-4 w-4" /> : '•'}
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-950">{protocol.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{protocol.desc}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
