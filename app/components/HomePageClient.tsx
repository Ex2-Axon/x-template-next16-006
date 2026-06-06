"use client";

import { useEffect, useMemo, useState } from 'react';
import BrandNavbar from './brand-navbar';
import AnimatedHero from './AnimatedHero';
import HeroSection from './hero-section';
import PropertyGrid from './property-grid';
import PropertyInsight from './property-insight';
import ProtocolChecklist from './protocol-checklist';
import GalleryShowcase from './gallery-showcase';
import BookingSection from './booking-section';
import Footer from './Footer';
import CookieBanner from './CookieBanner';
import { Property, PropertyCategory, propertiesData } from './property-data';

const initialProperty = propertiesData[0];

export default function HomePageClient() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | PropertyCategory>('All');
  const [priceRange, setPriceRange] = useState(1500);
  const [selectedProperty, setSelectedProperty] = useState<Property>(initialProperty);
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [tourMode, setTourMode] = useState<'Normal' | 'Thermal' | 'Blueprint'>('Normal');
  const [scanProgress, setScanProgress] = useState(0);
  const [checkedProtocols, setCheckedProtocols] = useState<Record<string, boolean>>({ p1: true, p2: true, p3: false, p4: false, p5: false });
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [activeNotification, setActiveNotification] = useState<string | null>(null);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setScanProgress((prev) => (prev >= 100 ? 0 : prev + 1));
    }, 45);
    return () => window.clearInterval(interval);
  }, []);

  const filteredProperties = useMemo(
    () => propertiesData.filter((property) => {
      const matchesCategory = selectedCategory === 'All' || property.category === selectedCategory;
      const matchesPrice = property.numericPrice <= priceRange;
      const matchesQuery = property.title.toLowerCase().includes(searchQuery.toLowerCase()) || property.location.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesPrice && matchesQuery;
    }),
    [selectedCategory, priceRange, searchQuery],
  );

  const triggerNotification = (message: string) => {
    setActiveNotification(message);
    window.setTimeout(() => setActiveNotification(null), 4000);
  };

  const handleBooking = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedDate || !selectedTime || !clientName || !clientPhone) {
      triggerNotification('กรุณากรอกข้อมูลให้ครบถ้วน');
      return;
    }
    setBookingConfirmed(true);
    triggerNotification('จองสิทธิ์การเข้าชมส่วนตัวสำเร็จ');
  };

  const toggleProtocol = (id: string) => {
    setCheckedProtocols((previous) => ({ ...previous, [id]: !previous[id] }));
  };

  return (
    <main className="min-h-screen bg-rose-50 text-slate-950">
      <BrandNavbar />
      <AnimatedHero />
      <section className="bg-rose-50 border-t border-rose-200/70 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-center">
            <div className="rounded-4xl border border-rose-200/60 bg-white/95 p-8 shadow-2xl shadow-pink-200/30">
              <h2 className="text-sm uppercase tracking-[0.35em] text-rose-500">Concierge Search</h2>
              <p className="mt-4 text-3xl font-black text-slate-950 sm:text-4xl">ค้นหา Absolute Luxury Estates ด้วยฟิลเตอร์เฉพาะตัว</p>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                ปรับแต่งทำเล งบประมาณ และประเภทอสังหาริมทรัพย์ พร้อมรับคำแนะนำพิเศษจากทีม Varisara Aura.
              </p>
              <HeroSection
                searchQuery={searchQuery}
                onSearchQuery={setSearchQuery}
                selectedCategory={selectedCategory}
                onSelectedCategory={setSelectedCategory}
                priceRange={priceRange}
                onPriceRange={setPriceRange}
              />
            </div>
            <div className="space-y-4 rounded-4xl border border-rose-200/60 bg-rose-50 p-8 shadow-2xl shadow-pink-200/20">
              <div className="flex flex-col gap-4 rounded-4xl bg-rose-100/70 p-4 text-slate-900 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-rose-500">Premium Radar</p>
                  <p className="mt-2 text-2xl font-black text-slate-950">คัดสรรเฉพาะ 4 โครงการชั้นนำ</p>
                </div>
                <div className="rounded-3xl bg-white px-4 py-2 text-sm font-semibold text-rose-600 shadow-sm shadow-rose-100">AURA EXCLUSIVE</div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-white p-5 shadow-sm shadow-rose-100">
                  <p className="text-xs uppercase tracking-[0.35em] text-rose-500">Private Island</p>
                  <p className="mt-3 text-xl font-semibold text-slate-950">Siren Sanctuary Isle</p>
                </div>
                <div className="rounded-3xl bg-white p-5 shadow-sm shadow-rose-100">
                  <p className="text-xs uppercase tracking-[0.35em] text-rose-500">Mega Mansion</p>
                  <p className="mt-3 text-xl font-semibold text-slate-950">Aura Obsidian Megamansion</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PropertyGrid
        filteredProperties={filteredProperties}
        selectedProperty={selectedProperty}
        onSelectProperty={setSelectedProperty}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      <PropertyInsight
        selectedProperty={selectedProperty}
        tourMode={tourMode}
        onTourModeChange={setTourMode}
        isVideoPlaying={isVideoPlaying}
        onToggleVideo={() => setIsVideoPlaying((current) => !current)}
        isMuted={isMuted}
        onToggleMute={() => setIsMuted((current) => !current)}
        scanProgress={scanProgress}
        triggerNotification={triggerNotification}
      />

      <GalleryShowcase />
      <ProtocolChecklist
        checkedProtocols={checkedProtocols}
        onToggleProtocol={toggleProtocol}
        triggerNotification={triggerNotification}
      />
      <BookingSection
        selectedDate={selectedDate}
        selectedTime={selectedTime}
        clientName={clientName}
        clientPhone={clientPhone}
        bookingConfirmed={bookingConfirmed}
        onSetSelectedDate={setSelectedDate}
        onSetSelectedTime={setSelectedTime}
        onSetClientName={setClientName}
        onSetClientPhone={setClientPhone}
        onSubmit={handleBooking}
        onResetBooking={() => {
          setBookingConfirmed(false);
          setClientName('');
          setClientPhone('');
          setSelectedDate('');
          setSelectedTime('');
        }}
      />

      {activeNotification && (
        <div className="fixed right-4 top-6 z-50 rounded-3xl border border-rose-200/70 bg-white/95 px-5 py-4 text-slate-950 shadow-[0_0_30px_rgba(236,72,153,0.18)] backdrop-blur-xl">
          <p className="text-sm font-semibold">{activeNotification}</p>
        </div>
      )}

      <Footer />
      <CookieBanner />
    </main>
  );
}
