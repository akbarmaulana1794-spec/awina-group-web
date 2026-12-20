'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SUMBAWA_DISTRICTS } from '../sumbawaWilayah';
import { KSB_DISTRICTS } from '../ksbWilayah';
import { DOMPU_DISTRICTS } from '../dompuWilayah';
import { BIMA_DISTRICTS } from '../bimaWilayah';
import { KOTA_BIMA_DISTRICTS } from '../kotaBimaWilayah';

const REGENCIES = [
  { id: 'sumbawa', name: 'Kabupaten Sumbawa', districts: SUMBAWA_DISTRICTS },
  { id: 'ksb', name: 'Kabupaten Sumbawa Barat (KSB)', districts: KSB_DISTRICTS },
  { id: 'dompu', name: 'Kabupaten Dompu', districts: DOMPU_DISTRICTS },
  { id: 'bima', name: 'Kabupaten Bima', districts: BIMA_DISTRICTS },
  { id: 'kota-bima', name: 'Kota Bima', districts: KOTA_BIMA_DISTRICTS }
];

// Komponen Dropdown dengan Fitur Pencarian + Navigasi Keyboard (Panah Atas/Bawah, Enter, Tab, Esc)
function SearchableSelect({ label, placeholder, options, value, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const wrapperRef = useRef(null);
  const listRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const selectedOption = options.find((opt) => opt.value === value);
  const filteredOptions = options.filter((opt) =>
    opt.label.toLowerCase().includes(query.toLowerCase())
  );

  // Reset highlight ke indeks 0 setiap kali kata kunci pencarian berubah
  useEffect(() => {
    setHighlightedIndex(0);
  }, [query, isOpen]);

  // Auto-scroll agar item yang sedang disorot panah atas/bawah tetap terlihat
  useEffect(() => {
    if (isOpen && listRef.current) {
      const activeEl = listRef.current.children[highlightedIndex];
      if (activeEl) {
        activeEl.scrollIntoView({ block: 'nearest' });
      }
    }
  }, [highlightedIndex, isOpen]);

  const handleSelect = (optValue) => {
    onChange(optValue);
    setQuery('');
    setIsOpen(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
        setHighlightedIndex(0);
      } else {
        setHighlightedIndex((prev) =>
          prev < filteredOptions.length - 1 ? prev + 1 : 0
        );
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
        setHighlightedIndex(filteredOptions.length - 1);
      } else {
        setHighlightedIndex((prev) =>
          prev > 0 ? prev - 1 : filteredOptions.length - 1
        );
      }
    } else if (e.key === 'Enter') {
      if (isOpen && filteredOptions[highlightedIndex]) {
        e.preventDefault();
        handleSelect(filteredOptions[highlightedIndex].value);
      }
    } else if (e.key === 'Escape') {
      setIsOpen(false);
      setQuery('');
    } else if (e.key === 'Tab') {
      // Menutup dropdown saat berpindah kolom dengan Tab
      setIsOpen(false);
      setQuery('');
    }
  };

  return (
    <div className="relative" ref={wrapperRef}>
      <label className="block text-[11px] uppercase tracking-wider text-[#665E58] font-medium mb-1">
        {label}
      </label>
      <div className="relative flex items-center">
        <svg
          className="w-3.5 h-3.5 text-[#7A726B] absolute left-3 pointer-events-none"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M21 21l-4.35-4.35M17 11A6 6 0 105 11a6 6 0 0012 0z"
          />
        </svg>
        <input
          type="text"
          value={isOpen ? query : selectedOption ? selectedOption.label : ''}
          placeholder={placeholder}
          onFocus={() => {
            setIsOpen(true);
            setQuery('');
          }}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onKeyDown={handleKeyDown}
          className="w-full bg-white border border-[#E8E2D9] focus:border-[#990033] text-[#2C2623] text-xs rounded-md pl-8 pr-8 py-2.5 outline-none transition"
        />
        {value && !isOpen ? (
          <button
            type="button"
            tabIndex={-1}
            onClick={() => {
              onChange('');
              setQuery('');
            }}
            className="absolute right-2.5 text-[#7A726B] hover:text-[#990033] text-sm font-bold"
            title="Hapus pilihan"
          >
            &times;
          </button>
        ) : (
          <svg
            className="w-3.5 h-3.5 text-[#7A726B] absolute right-2.5 pointer-events-none"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        )}
      </div>

      {isOpen && (
        <ul
          ref={listRef}
          className="absolute z-50 mt-1 w-full bg-white border border-[#E8E2D9] rounded-md shadow-lg max-h-44 overflow-y-auto py-1 text-xs"
        >
          {filteredOptions.length === 0 ? (
            <li className="px-3 py-2 text-[#7A726B] italic">Tidak ditemukan...</li>
          ) : (
            filteredOptions.map((opt, idx) => {
              const isHighlighted = idx === highlightedIndex;
              const isSelected = value === opt.value;
              return (
                <li
                  key={opt.value}
                  onMouseEnter={() => setHighlightedIndex(idx)}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    handleSelect(opt.value);
                  }}
                  className={`px-3 py-2 cursor-pointer transition ${
                    isHighlighted
                      ? 'bg-[#990033] text-white font-semibold'
                      : isSelected
                      ? 'bg-[#990033]/10 text-[#990033] font-semibold'
                      : 'text-[#2C2623] hover:bg-[#FAF7F2]'
                  }`}
                >
                  {opt.label}
                </li>
              );
            })
          )}
        </ul>
      )}
    </div>
  );
}

const initialProducts = [
  // 1. FLORIST
  { 
    id: 'FL-001', 
    category: 'florist', 
    sub: 'Fresh Flower Bouquet', 
    name: 'Moyo Rose Fresh Bouquet', 
    price: 150000, 
    desc: 'Buket bunga mawar segar pilihan dipadu dedaunan estetik.', 
    img: '/florist.jpg' 
  },
  { 
    id: 'FL-002', 
    category: 'florist', 
    sub: 'Buket Artificial', 
    name: 'Buket Mawar Artificial Premium', 
    price: 125000, 
    desc: 'Buket bunga tiruan awet tahan lama dengan balutan pita satin.', 
    img: '/florist.jpg' 
  },
  { 
    id: 'FL-003', 
    category: 'florist', 
    sub: 'Bloombox', 
    name: 'Bloombox Fresh & Artificial', 
    price: 220000, 
    desc: 'Rangkaian bunga elegan dalam kotak eksklusif AWINA.', 
    img: '/florist.jpg' 
  },
  { 
    id: 'FL-004', 
    category: 'florist', 
    sub: 'Parcel', 
    name: 'Parcel Bunga & Hadiah Spesial', 
    price: 300000, 
    desc: 'Kombinasi rangkaian bunga cantik dengan pilihan bingkisan.', 
    img: '/florist.jpg' 
  },

  // 2. BOARD & TRIBUTE
  { 
    id: 'BD-001', 
    category: 'board', 
    sub: 'Papan Ucapan Fresh', 
    name: 'Karangan Bunga Papan Fresh Flower', 
    price: 300000, 
    desc: 'Papan ucapan selamat/duka cita ukuran 1.2m x 2m bunga segar.', 
    img: '/board.jpg' 
  },
  { 
    id: 'BD-002', 
    category: 'board', 
    sub: 'Papan Ucapan Artificial', 
    name: 'Karangan Bunga Papan Artificial', 
    price: 275000, 
    desc: 'Papan ucapan berbahan bunga awet tahan segala cuaca.', 
    img: '/board.jpg' 
  },
  { 
    id: 'BD-003', 
    category: 'board', 
    sub: 'Papan Akrilik & Standing', 
    name: 'Papan Akrilik Ucapan Modern', 
    price: 250000, 
    desc: 'Standing board akrilik bening transparan bergaya minimalis.', 
    img: '/board.jpg' 
  },
  { 
    id: 'BD-004', 
    category: 'board', 
    sub: 'Plakat Custom', 
    name: 'Plakat Akrilik Made by Request', 
    price: 175000, 
    desc: 'Plakat penghargaan dan kenang-kenangan custom sesuai desain.', 
    img: '/board.jpg' 
  },

  // 3. SESERAHAN & WEDDING
  { 
    id: 'SE-001', 
    category: 'seserahan', 
    sub: 'Box Seserahan', 
    name: 'Sewa & Hias Box Akrilik Seserahan', 
    price: 75000, 
    desc: 'Sewa baki akrilik bening tebal dengan hiasan bunga premium.', 
    img: '/seserahan.jpg' 
  },
  { 
    id: 'SE-002', 
    category: 'seserahan', 
    sub: 'Bingkai Mahar', 
    name: 'Koleksi Bingkai Mahar Pernikahan', 
    price: 350000, 
    desc: 'Hiasan mahar uang/logam mulia dengan berbagai pilihan frame.', 
    img: '/seserahan.jpg',
    gallery: [
      { name: 'Model Akrilik 3D Transparan', img: '/seserahan.jpg', desc: 'Frame bening akrilik tebal hias bunga rustik' },
      { name: 'Model Minimalist Frame Putih', img: '/seserahan.jpg', desc: 'Bingkai kayu 3D putih klasik dengan mahar bentuk kipas' },
      { name: 'Model Custom Logam Mulia', img: '/seserahan.jpg', desc: 'Desain khusus mahar koin & emas batangan' }
    ]
  },
  { 
    id: 'SE-003', 
    category: 'seserahan', 
    sub: 'Dekorasi Momen', 
    name: 'Paket Dekorasi Hantaran & Lamaran', 
    price: 500000, 
    desc: 'Penataan dan dekorasi lengkap sudut acara lamaran/akad.', 
    img: '/seserahan.jpg' 
  },
  { 
    id: 'SE-004', 
    category: 'seserahan', 
    sub: 'Hias Mobil Pengantin', 
    name: 'Penyewaan & Hiasan Mobil Pengantin', 
    price: 200000, 
    desc: 'Rangkaian bunga segar/artificial khusus kap mobil pengantin.', 
    img: '/seserahan.jpg' 
  },

  // 4. PHOTO STUDIO
  { 
    id: 'ST-001', 
    category: 'studio', 
    sub: 'Mini Studio Session', 
    name: 'Paket Foto Graduation / Wisuda', 
    price: 350000, 
    desc: 'Sesi foto indoor 30 menit, cetak 10R + frame, file HD.', 
    img: '/studio.jpg' 
  },
  { 
    id: 'ST-002', 
    category: 'studio', 
    sub: 'Mini Studio Session', 
    name: 'Paket Foto Prewedding / Portrait', 
    price: 450000, 
    desc: 'Sesi studio foto berstandar pencahayaan sinematik.', 
    img: '/studio.jpg' 
  }
];

const subCategoryMap = {
  florist: ['Semua', 'Fresh Flower Bouquet', 'Buket Artificial', 'Bloombox', 'Parcel'],
  board: ['Semua', 'Papan Ucapan Fresh', 'Papan Ucapan Artificial', 'Papan Akrilik & Standing', 'Plakat Custom'],
  seserahan: ['Semua', 'Box Seserahan', 'Bingkai Mahar', 'Dekorasi Momen', 'Hias Mobil Pengantin'],
  studio: ['Semua', 'Mini Studio Session']
};

export default function Home() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // State 3 Tingkat Alamat
  const [selectedRegencyId, setSelectedRegencyId] = useState('');
  const [selectedDistrictId, setSelectedDistrictId] = useState('');
  const [selectedVillage, setSelectedVillage] = useState('');

  const [notes, setNotes] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [activeSubTab, setActiveSubTab] = useState('Semua');
  const [activeNav, setActiveNav] = useState('home');

  const [detailProduct, setDetailProduct] = useState(null);
  const [selectedVariant, setSelectedVariant] = useState(0);

  const whatsappNumber = '6281916801907';
  const whatsappDisplay = '081916801907';

  const handleTabChange = (catId) => {
    setActiveTab(catId);
    setActiveSubTab('Semua');
  };

  const addToCart = (product, variantName = null) => {
    const itemToAdd = {
      ...product,
      name: variantName ? `${product.name} (${variantName})` : product.name
    };

    setCart((prev) => {
      const exist = prev.find((item) => item.id === itemToAdd.id && item.name === itemToAdd.name);
      if (exist) {
        return prev.map((item) =>
          item.id === itemToAdd.id && item.name === itemToAdd.name ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...itemToAdd, qty: 1 }];
    });

    if (detailProduct) setDetailProduct(null);
    setIsCartOpen(true);
  };

  const changeQty = (index, delta) => {
    setCart((prev) =>
      prev
        .map((item, idx) => (idx === index ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const scrollToSection = (e, targetId) => {
    e.preventDefault();
    setActiveNav(targetId);
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const isOnlyStudioService = cart.length > 0 && cart.every((item) => item.category === 'studio');

  const activeRegency = REGENCIES.find((r) => r.id === selectedRegencyId);
  const availableDistricts = activeRegency ? activeRegency.districts : [];
  const activeDistrict = availableDistricts.find((d) => d.id === selectedDistrictId);
  const availableVillages = activeDistrict ? activeDistrict.villages : [];

  const isAddressComplete = Boolean(activeRegency && activeDistrict && selectedVillage);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  // Ongkir baru muncul & dihitung setelah alamat lengkap (sampai Kelurahan/Desa) dipilih
  const ongkir = isOnlyStudioService ? 0 : isAddressComplete ? activeDistrict.price : 0;
  const total = subtotal + ongkir;

  const handleCheckout = () => {
    if (cart.length === 0) return alert('Keranjang belanja masih kosong!');
    if (!isOnlyStudioService && !isAddressComplete) {
      return alert('Silakan lengkapi pilihan Kabupaten, Kecamatan, dan Kelurahan/Desa terlebih dahulu!');
    }

    let msg = `Halo *AWINA Group*, saya mau pesan produk:\n\n`;
    cart.forEach((item, i) => {
      msg += `${i + 1}. *${item.name}* (${item.qty}x) = Rp ${(item.price * item.qty).toLocaleString('id-ID')}\n`;
    });

    if (isOnlyStudioService) {
      msg += `\n📍 *Metode:* Sesi Foto di Studio (Bebas Ongkir)`;
    } else {
      msg += `\n📍 *Tujuan:* ${selectedVillage}, ${activeDistrict.name}, ${activeRegency.name}`;
    }

    msg += `\n📝 *Catatan:* ${notes || 'Tidak ada'}`;
    msg += `\n💰 *Subtotal:* Rp ${subtotal.toLocaleString('id-ID')}`;
    msg += `\n🚚 *Ongkir:* ${isOnlyStudioService ? 'Rp 0 (Sesi Foto Studio)' : `Rp ${ongkir.toLocaleString('id-ID')}`}`;
    msg += `\n🔥 *TOTAL:* *Rp ${total.toLocaleString('id-ID')}*`;

    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const filteredProducts = initialProducts.filter((p) => {
    const matchCategory = activeTab === 'all' || p.category === activeTab;
    const matchSubCategory = activeTab === 'all' || activeSubTab === 'Semua' || p.sub === activeSubTab;
    return matchCategory && matchSubCategory;
  });

  const categories = [
    { id: 'all', label: 'All' },
    { id: 'florist', label: 'Florist' },
    { id: 'board', label: 'Board & Tribute' },
    { id: 'seserahan', label: 'Seserahan & Wedding' },
    { id: 'studio', label: 'Photo Studio' }
  ];

  const availableSubTabs = activeTab !== 'all' ? subCategoryMap[activeTab] || [] : [];

  return (
    <main className="bg-[#FAF7F2] text-[#2C2623] min-h-screen font-sans selection:bg-[#990033] selection:text-white scroll-smooth overflow-x-hidden">
      
      {/* 1. MINIMALIST NAVBAR */}
      <header className="fixed top-0 w-full z-40 bg-[#FAF7F2]/90 backdrop-blur-md border-b border-[#E8E2D9]">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-5 flex items-center justify-between">
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border border-[#990033]/30 overflow-hidden bg-white flex items-center justify-center">
              <img src="/logo.jpg" alt="AWINA Group Logo" className="w-full h-full object-cover" />
            </div>
            
            <span className="text-xl font-serif font-semibold tracking-wider text-[#2C2623] flex items-center select-none">
              <span className="inline-block h-6 w-6 -mr-1">
                <img src="/logo-a.png" alt="A Floral" className="w-full h-full object-contain" />
              </span>
              <span>WINA</span>
              <span className="text-[#990033] ml-1.5 font-sans text-xs font-bold uppercase tracking-widest">Group</span>
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-10 text-xs uppercase tracking-widest font-medium text-[#665E58]">
            {['home', 'about', 'catalog', 'contact'].map((id) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={(e) => scrollToSection(e, id)}
                className={`transition hover:text-[#990033] ${activeNav === id ? 'text-[#990033] font-bold border-b border-[#990033] pb-1' : ''}`}>
                {id}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <motion.button 
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setIsCartOpen(true)}
              className="bg-[#990033] hover:bg-[#7A0029] text-white px-6 py-2.5 rounded-full text-xs uppercase tracking-widest font-semibold transition flex items-center gap-2 shadow-sm">
              <span>Bag</span>
              <span className="bg-white/20 text-white px-2 py-0.5 rounded-full text-[10px] font-bold">{cart.reduce((s, i) => s + i.qty, 0)}</span>
            </motion.button>
          </div>
        </div>
      </header>

      {/* 2. ELEGANT HERO SECTION */}
      <section id="home" className="relative pt-32 pb-24 px-6 md:px-8 overflow-hidden bg-[#FAF7F2]">
        <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-8 items-center">
          
          <div className="md:col-span-6 z-10">
            <p className="text-[11px] uppercase tracking-[0.3em] font-semibold text-[#990033] mb-4">
              A Floral &amp; Lifestyle Studio
            </p>

            <h1 className="text-5xl md:text-7xl font-serif text-[#2C2623] leading-[1.1] mb-6">
              Bloom <span className="italic font-serif text-[#990033]">your Space</span>
            </h1>

            <p className="text-[#665E58] text-base md:text-lg mb-10 max-w-md font-light leading-relaxed">
              Rangkaian bunga segar, studio foto sinematik, hantaran seserahan akrilik, dan karangan papan bunga terpercaya se-Pulau Sumbawa.
            </p>

            <div className="flex flex-wrap gap-4">
              <a 
                href="#catalog" 
                onClick={(e) => scrollToSection(e, 'catalog')}
                className="bg-[#990033] hover:bg-[#7A0029] text-white px-8 py-3.5 rounded-sm text-xs uppercase tracking-widest font-semibold transition flex items-center gap-2">
                Shop Now &rarr;
              </a>
              <a 
                href="#about" 
                onClick={(e) => scrollToSection(e, 'about')}
                className="bg-white/80 backdrop-blur-sm border border-[#2C2623] hover:bg-[#2C2623] hover:text-white text-[#2C2623] px-8 py-3.5 rounded-sm text-xs uppercase tracking-widest font-semibold transition">
                Our Story
              </a>
            </div>
          </div>

          <div className="md:col-span-6 relative">
            <div className="w-full h-[420px] md:h-[500px] relative">
              <img 
                src="/hero-banner.jpeg" 
                alt="AWINA Florist Showcase" 
                className="w-full h-full object-cover object-center rounded-2xl md:rounded-none" 
              />
              <div className="hidden md:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#FAF7F2] to-transparent"></div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. MINIMALIST FEATURE BADGES */}
      <section className="py-12 border-y border-[#E8E2D9] bg-[#F5F0E8]/50 px-6 md:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="space-y-1">
            <div className="text-xl mb-1">🌿</div>
            <h4 className="font-serif text-sm font-semibold text-[#2C2623]">Fresh Flowers</h4>
            <p className="text-[#7A726B] text-xs font-light">Handpicked daily in Sumbawa</p>
          </div>
          <div className="space-y-1">
            <div className="text-xl mb-1">🚚</div>
            <h4 className="font-serif text-sm font-semibold text-[#2C2623]">Reliable Delivery</h4>
            <p className="text-[#7A726B] text-xs font-light">Sumbawa, KSB, Dompu &amp; Bima</p>
          </div>
          <div className="space-y-1">
            <div className="text-xl mb-1">🎁</div>
            <h4 className="font-serif text-sm font-semibold text-[#2C2623]">Thoughtful Gifting</h4>
            <p className="text-[#7A726B] text-xs font-light">For every precious occasion</p>
          </div>
          <div className="space-y-1">
            <div className="text-xl mb-1">📸</div>
            <h4 className="font-serif text-sm font-semibold text-[#2C2623]">Photo Studio</h4>
            <p className="text-[#7A726B] text-xs font-light">Indoor photoshoot service</p>
          </div>
        </div>
      </section>

      {/* 4. ABOUT SECTION */}
      <section id="about" className="py-28 px-6 md:px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-12 gap-16 items-center">
          
          <div className="md:col-span-5 relative">
            <div className="rounded-t-[120px] overflow-hidden bg-[#F5F0E8] p-2">
              <img
                src="/about-awina.png"
                alt="About AWINA Group"
                className="w-full h-auto object-contain rounded-t-[112px]"
              />
            </div>
          </div>

          <div className="md:col-span-7 space-y-6">
            <p className="text-[11px] uppercase tracking-[0.3em] font-semibold text-[#990033]">
              About AWINA Group
            </p>
            
            <h2 className="text-4xl md:text-5xl font-serif text-[#2C2623] leading-tight">
              The <span className="italic font-serif text-[#990033]">AWINA Story</span>
            </h2>

            <p className="text-[#665E58] text-base leading-relaxed font-light">
              Berdiri sejak tahun 2016 di Kabupaten Sumbawa, AWINA Group tumbuh sebagai wadah kreativitas seni floral, hantaran pernikahan eksklusif, karangan ucapan resmi, hingga layanan studio foto sinematik. Setiap karya dirancang dengan dedikasi tinggi untuk mengabadikan momen berhargamu.
            </p>

            <div className="pt-4">
              <a 
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                className="bg-[#990033] hover:bg-[#7A0029] text-white px-8 py-3.5 rounded-sm text-xs uppercase tracking-widest font-semibold transition inline-flex items-center gap-2">
                Consult via WhatsApp &rarr;
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* 5. FEATURED COLLECTION CATALOG */}
      <section id="catalog" className="py-24 px-6 md:px-8 border-t border-[#E8E2D8] max-w-7xl mx-auto">
        
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl font-serif text-[#2C2623] mb-4">
            Featured <span className="italic font-serif text-[#990033]">Collection</span>
          </h2>
          <div className="w-12 h-0.5 bg-[#990033] mx-auto mb-8"></div>

          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleTabChange(cat.id)}
                className={`px-5 py-2.5 text-xs uppercase tracking-widest transition rounded-full font-semibold ${
                  activeTab === cat.id 
                    ? 'bg-[#990033] text-white shadow-sm' 
                    : 'bg-white border border-[#E8E2D9] text-[#665E58] hover:text-[#2C2623]'
                }`}>
                {cat.label}
              </button>
            ))}
          </div>

          <AnimatePresence>
            {availableSubTabs.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="flex flex-wrap justify-center gap-2 mt-5 pt-4 border-t border-[#E8E2D9]/70">
                {availableSubTabs.map((subName) => (
                  <button
                    key={subName}
                    onClick={() => setActiveSubTab(subName)}
                    className={`px-4 py-1.5 text-[11px] tracking-wide transition rounded-full ${
                      activeSubTab === subName
                        ? 'bg-[#2C2623] text-white font-semibold'
                        : 'bg-[#F5F0E8] text-[#665E58] hover:text-[#2C2623]'
                    }`}>
                    {subName}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <AnimatePresence mode="wait">
          <motion.div 
            key={`${activeTab}-${activeSubTab}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map((p) => (
              <div 
                key={p.id} 
                className="group cursor-pointer flex flex-col justify-between"
                onClick={() => {
                  if (p.gallery) {
                    setDetailProduct(p);
                    setSelectedVariant(0);
                  }
                }}>
                <div>
                  <div className="h-72 rounded-2xl overflow-hidden bg-white border border-[#E8E2D9] mb-4 relative">
                    <img src={p.img} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-700" />
                    {p.gallery && (
                      <span className="absolute bottom-3 right-3 bg-[#990033] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow">
                        📷 Galeri Foto
                      </span>
                    )}
                  </div>
                  
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="font-serif text-lg font-semibold text-[#2C2623] group-hover:text-[#990033] transition">{p.name}</h3>
                    <span className="text-base text-[#2C2623] group-hover:translate-x-1 group-hover:-translate-y-1 transition">&nearr;</span>
                  </div>
                  
                  <p className="text-xs text-[#7A726B] font-light mb-3">{p.sub}</p>
                </div>

                <div className="pt-2 border-t border-[#E8E2D9]/60 flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#990033]">Rp {p.price.toLocaleString('id-ID')}</span>
                  
                  {p.gallery ? (
                    <span className="text-[11px] uppercase tracking-wider font-semibold text-[#2C2623] group-hover:text-[#990033] transition">
                      Pilih Model &rarr;
                    </span>
                  ) : (
                    <button 
                      onClick={(e) => { e.stopPropagation(); addToCart(p); }}
                      className="text-[11px] uppercase tracking-wider font-semibold text-[#2C2623] hover:text-[#990033] transition">
                      + Add to Cart
                    </button>
                  )}
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* 6. BOTTOM BANNER SECTION */}
      <section className="bg-[#5C001F] text-white py-24 px-6 md:px-8 border-t border-[#3D0014]">
        <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-7 space-y-6">
            <p className="text-xs uppercase tracking-[0.3em] font-light text-[#FFCCD5]">
              Bring Beauty Home
            </p>
            <h2 className="text-4xl md:text-6xl font-serif leading-tight">
              Flowers for <span className="italic font-serif text-[#FF99AA]">Every Mood</span>
            </h2>
            <p className="text-gray-300 text-sm md:text-base font-light max-w-md leading-relaxed">
              Jelajahi rangkaian karya floral dan layanan studio estetik AWINA Group dengan pengiriman ke seluruh Pulau Sumbawa.
            </p>
            <div className="pt-2">
              <a 
                href="#catalog" 
                onClick={(e) => scrollToSection(e, 'catalog')}
                className="inline-block border border-white hover:bg-white hover:text-[#5C001F] text-white px-8 py-3.5 rounded-sm text-xs uppercase tracking-widest font-semibold transition">
                Explore Now &rarr;
              </a>
            </div>
          </div>

          <div className="md:col-span-5 flex justify-center">
            <div className="w-64 h-80 rounded-t-full border border-white/20 p-2 overflow-hidden">
              <img src="/florist.jpg" alt="AWINA Floral Mood" className="w-full h-full object-cover rounded-t-full" />
            </div>
          </div>
        </div>
      </section>

      {/* 7. FOOTER */}
      <footer id="contact" className="bg-[#2C2623] text-gray-300 py-16 px-6 md:px-8 text-xs border-t border-[#3A332F]">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-white overflow-hidden p-0.5">
                <img src="/logo.jpg" alt="Logo" className="w-full h-full object-cover rounded-full" />
              </div>
              <span className="font-serif text-lg text-white font-semibold">AWINA Group</span>
            </div>
            <p className="text-gray-400 font-light leading-relaxed">
              Layanan premium floral, studio foto, seserahan, &amp; karangan ucapan se-Pulau Sumbawa sejak 2016.
            </p>
          </div>

          <div>
            <h4 className="text-white font-serif text-sm font-semibold mb-4 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2.5 font-light">
              <li><a href="#home" onClick={(e) => scrollToSection(e, 'home')} className="hover:text-white transition">Home</a></li>
              <li><a href="#about" onClick={(e) => scrollToSection(e, 'about')} className="hover:text-white transition">About</a></li>
              <li><a href="#catalog" onClick={(e) => scrollToSection(e, 'catalog')} className="hover:text-white transition">Catalog</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-serif text-sm font-semibold mb-4 uppercase tracking-wider">Social Media</h4>
            <ul className="space-y-2.5 font-light">
              <li><a href={`https://wa.me/${whatsappNumber}`} target="_blank" className="hover:text-white transition">WhatsApp: {whatsappDisplay}</a></li>
              <li><a href="https://instagram.com/tokobunga_awina" target="_blank" className="hover:text-white transition">Instagram: @tokobunga_awina</a></li>
              <li><a href="https://www.tiktok.com/@toko_bunga_awina?_r=1&_t=ZS-9AjcbKUZwyG" target="_blank" className="hover:text-white transition">TikTok: @toko_bunga_awina</a></li>
              <li><a href="https://www.facebook.com/share/1CVowNkEa7/" target="_blank" className="hover:text-white transition">Facebook AWINA Group</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-serif text-sm font-semibold mb-4 uppercase tracking-wider">Hours</h4>
            <p className="font-light text-gray-400 leading-relaxed">Senin - Minggu<br />08.00 - 22.00 WITA</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-[#3A332F] text-center text-gray-500 font-light">
          © 2026 AWINA Group. All rights reserved.
        </div>
      </footer>

      {/* MODAL CART DRAWER */}
      <AnimatePresence>
        {isCartOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end">
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="bg-[#FAF7F2] w-full max-w-md h-full p-8 flex flex-col justify-between border-l border-[#E8E2D9] shadow-2xl overflow-y-auto">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-[#E8E2D9]">
                  <h3 className="font-serif text-xl font-semibold text-[#2C2623]">Shopping Bag</h3>
                  <button onClick={() => setIsCartOpen(false)} className="text-[#665E58] hover:text-[#2C2623] text-2xl font-light">&times;</button>
                </div>

                <div className="py-5 space-y-3 max-h-[34vh] overflow-y-auto">
                  {cart.length === 0 ? (
                    <div className="text-center py-12 space-y-2">
                      <p className="text-[#7A726B] text-sm font-light">Keranjang Anda masih kosong.</p>
                      <p className="text-[11px] text-[#9A918A]">Pilih produk dari katalog untuk mulai memesan.</p>
                    </div>
                  ) : (
                    cart.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between bg-white p-3.5 rounded-lg border border-[#E8E2D9]">
                        <div>
                          <p className="text-[#2C2623] text-xs font-semibold">{item.name}</p>
                          <p className="text-[#990033] text-xs font-bold mt-1">Rp {(item.price * item.qty).toLocaleString('id-ID')}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button onClick={() => changeQty(idx, -1)} className="w-6 h-6 bg-[#FAF7F2] text-[#2C2623] rounded font-bold text-xs border border-[#E8E2D9]">-</button>
                          <span className="text-[#2C2623] text-xs font-semibold">{item.qty}</span>
                          <button onClick={() => changeQty(idx, 1)} className="w-6 h-6 bg-[#FAF7F2] text-[#2C2623] rounded font-bold text-xs border border-[#E8E2D8]">+</button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* HANYA TAMPIL JIKA KERANJANG ADA ISI */}
              {cart.length > 0 && (
                <div className="border-t border-[#E8E2D9] pt-4 space-y-3">
                  {isOnlyStudioService ? (
                    <div className="p-3 bg-[#E8E2D9]/40 rounded-lg text-xs text-[#2C2623] font-light">
                      📷 <strong>Studio Photoshoot:</strong> Bebas Ongkir (Sesi Foto Langsung di Studio).
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {/* TINGKAT 1: KABUPATEN */}
                      <SearchableSelect
                        label="1. Kabupaten / Kota"
                        placeholder="Ketik / cari kabupaten atau kota..."
                        options={REGENCIES.map((r) => ({ value: r.id, label: r.name }))}
                        value={selectedRegencyId}
                        onChange={(val) => {
                          setSelectedRegencyId(val);
                          setSelectedDistrictId('');
                          setSelectedVillage('');
                        }}
                      />

                      {/* TINGKAT 2: KECAMATAN (TANPA HARGA ONGKIR) */}
                      {activeRegency && (
                        <SearchableSelect
                          label="2. Kecamatan"
                          placeholder="Ketik / cari kecamatan..."
                          options={availableDistricts.map((d) => ({ value: d.id, label: d.name }))}
                          value={selectedDistrictId}
                          onChange={(val) => {
                            setSelectedDistrictId(val);
                            setSelectedVillage('');
                          }}
                        />
                      )}

                      {/* TINGKAT 3: KELURAHAN / DESA */}
                      {activeDistrict && (
                        <SearchableSelect
                          label="3. Kelurahan / Desa"
                          placeholder="Ketik / cari kelurahan atau desa..."
                          options={availableVillages.map((v) => ({ value: v, label: v }))}
                          value={selectedVillage}
                          onChange={(val) => setSelectedVillage(val)}
                        />
                      )}
                    </div>
                  )}

                  <textarea 
                    value={notes} 
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Alamat jalan / patokan rumah & ucapan..." 
                    className="w-full bg-white border border-[#E8E2D9] text-[#2C2623] text-xs rounded-md p-2.5 outline-none" rows="2" />

                  <div className="space-y-1 text-xs border-t border-[#E8E2D9] pt-3">
                    <div className="flex justify-between text-[#665E58]">
                      <span>Subtotal:</span>
                      <span>Rp {subtotal.toLocaleString('id-ID')}</span>
                    </div>
                    <div className="flex justify-between text-[#665E58]">
                      <span>Ongkir:</span>
                      <span>
                        {isOnlyStudioService
                          ? 'Rp 0'
                          : isAddressComplete
                          ? `Rp ${ongkir.toLocaleString('id-ID')}`
                          : '-'}
                      </span>
                    </div>
                    <div className="flex justify-between text-[#2C2623] font-bold text-sm pt-1.5 border-t border-[#E8E2D9]">
                      <span>Total:</span>
                      <span className="text-[#990033]">Rp {total.toLocaleString('id-ID')}</span>
                    </div>
                  </div>

                  <button 
                    onClick={handleCheckout}
                    className="w-full bg-[#990033] hover:bg-[#7A0029] text-white font-semibold py-3.5 rounded-sm text-xs uppercase tracking-widest transition shadow-sm">
                    Checkout via WhatsApp 💬
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL GALERI VARIASI (BINGKAI MAHAR) */}
      <AnimatePresence>
        {detailProduct && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#FAF7F2] max-w-xl w-full rounded-2xl overflow-hidden border border-[#E8E2D9] shadow-2xl flex flex-col max-h-[90vh]">
              
              <div className="p-5 border-b border-[#E8E2D9] flex items-center justify-between bg-white">
                <div>
                  <span className="text-[10px] font-semibold text-[#990033] uppercase tracking-widest">{detailProduct.sub}</span>
                  <h3 className="font-serif text-lg font-semibold text-[#2C2623]">{detailProduct.name}</h3>
                </div>
                <button onClick={() => setDetailProduct(null)} className="text-[#665E58] hover:text-[#2C2623] text-2xl font-light">&times;</button>
              </div>

              <div className="p-6 overflow-y-auto space-y-6">
                <div className="h-64 rounded-xl bg-black overflow-hidden relative border border-[#E8E2D9]">
                  <img 
                    src={detailProduct.gallery[selectedVariant].img} 
                    alt={detailProduct.gallery[selectedVariant].name} 
                    className="w-full h-full object-cover" 
                  />
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 text-white">
                    <p className="text-sm font-semibold">{detailProduct.gallery[selectedVariant].name}</p>
                    <p className="text-xs text-gray-300 font-light mt-0.5">{detailProduct.gallery[selectedVariant].desc}</p>
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#2C2623] mb-3">Pilih Model Mahar:</label>
                  <div className="grid grid-cols-3 gap-3">
                    {detailProduct.gallery.map((variant, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedVariant(idx)}
                        className={`p-2 rounded-lg border text-left transition ${
                          selectedVariant === idx 
                            ? 'border-[#990033] bg-[#990033]/5 ring-1 ring-[#990033]' 
                            : 'border-[#E8E2D9] bg-white hover:border-[#2C2623]'
                        }`}>
                        <div className="h-14 rounded overflow-hidden mb-1.5 bg-[#FAF7F2]">
                          <img src={variant.img} alt={variant.name} className="w-full h-full object-cover" />
                        </div>
                        <p className="text-[10px] font-semibold text-[#2C2623] truncate">{variant.name}</p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-5 border-t border-[#E8E2D9] bg-white flex items-center justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[#7A726B]">Harga Estimasi:</p>
                  <p className="text-base font-bold text-[#990033]">Rp {detailProduct.price.toLocaleString('id-ID')}</p>
                </div>
                <button 
                  onClick={() => addToCart(detailProduct, detailProduct.gallery[selectedVariant].name)}
                  className="bg-[#990033] hover:bg-[#7A0029] text-white font-semibold px-6 py-3 rounded-sm text-xs uppercase tracking-widest transition shadow-sm">
                  + Add Model to Bag
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}
