"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  X,
  Plus,
  Minus,
  Trash2,
  MapPin,
  Phone,
  Instagram,
  Facebook,
  Sparkles,
  Camera,
  Flower2,
  Gift,
  Award,
  CheckCircle2,
  Truck,
  ArrowRight,
  Menu,
} from "lucide-react";

// ==========================================
// 1. DATA ZONA & TARIF PENGIRIMAN (SEPULAU SUMBAWA)
// ==========================================
const SHIPPING_ZONES = [
  // KABUPATEN SUMBAWA
  {
    id: "sumbawa-kota",
    regency: "Kab. Sumbawa",
    area: "Dalam Kota (Sumbawa, Labuhan Badas, Unter Iwes)",
    price: 10000,
  },
  {
    id: "sumbawa-moyo",
    regency: "Kab. Sumbawa",
    area: "Moyo Hilir, Moyo Utara, Moyo Hulu",
    price: 20000,
  },
  {
    id: "sumbawa-barat-kec",
    regency: "Kab. Sumbawa",
    area: "Rhee, Utan, Buer, Alas, Alas Barat",
    price: 30000,
  },
  {
    id: "sumbawa-timur-kec",
    regency: "Kab. Sumbawa",
    area: "Lape, Lopok, Plampang, Maronge",
    price: 35000,
  },
  {
    id: "sumbawa-ujung",
    regency: "Kab. Sumbawa",
    area: "Empang, Tarano, Lunyuk, Ropang",
    price: 60000,
  },

  // KABUPATEN SUMBAWA BARAT (KSB)
  {
    id: "ksb-utara",
    regency: "Kab. Sumbawa Barat",
    area: "Poto Tano, Seteluk, Brang Rea",
    price: 45000,
  },
  {
    id: "ksb-taliwang",
    regency: "Kab. Sumbawa Barat",
    area: "Kota Taliwang & Brang Ene",
    price: 55000,
  },
  {
    id: "ksb-selatan",
    regency: "Kab. Sumbawa Barat",
    area: "Jereweh, Maluk, Sekongkang",
    price: 85000,
  },

  // KABUPATEN DOMPU
  {
    id: "dompu-barat",
    regency: "Kab. Dompu",
    area: "Manggelewa, Kempo, Kilo",
    price: 75000,
  },
  {
    id: "dompu-kota",
    regency: "Kab. Dompu",
    area: "Kota Dompu, Woja, Pajo",
    price: 90000,
  },
  {
    id: "dompu-ujung",
    regency: "Kab. Dompu",
    area: "Hu'u & Pekat (Tambora)",
    price: 110000,
  },

  // KABUPATEN BIMA
  {
    id: "bima-barat",
    regency: "Kab. Bima",
    area: "Madapangga, Bolo, Soromandi, Sanggar",
    price: 100000,
  },
  {
    id: "bima-tengah",
    regency: "Kab. Bima",
    area: "Woha, Belo, Palibelo, Monta, Parado",
    price: 115000,
  },
  {
    id: "bima-timur",
    regency: "Kab. Bima",
    area: "Sape, Lambu, Wawo, Wera, Ambalawi",
    price: 140000,
  },

  // KOTA BIMA
  {
    id: "kota-bima",
    regency: "Kota Bima",
    area: "Seluruh Kecamatan (Rasanae, Mpunda, Raba, Asakota)",
    price: 110000,
  },
];

const REGENCIES = [
  "Kab. Sumbawa",
  "Kab. Sumbawa Barat",
  "Kab. Dompu",
  "Kab. Bima",
  "Kota Bima",
];

// ==========================================
// 2. DATA KATALOG PRODUK & LAYANAN AWINA GROUP
// ==========================================
const CATEGORIES = [
  "Semua",
  "Florist & Buket",
  "Papan Bunga",
  "Seserahan & Mahar",
  "Studio Foto",
];

const PRODUCTS = [
  {
    id: "fl-01",
    name: "Signature Rose & Baby Breath Bouquet",
    category: "Florist & Buket",
    price: 250000,
    description:
      "Rangkaian mawar segar pilihan dengan balutan kertas premium matte dan pita satin elegan.",
    badge: "Terlaris",
    image:
      "https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "fl-02",
    name: "Artificial Luxury Bloom Box",
    category: "Florist & Buket",
    price: 320000,
    description:
      "Rangkaian bunga artificial kualitas premium dalam kotak beludru mewah, tahan lama untuk hadiah spesial.",
    badge: "Awet Selamanya",
    image:
      "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "fl-03",
    name: "Graduation Money & Flower Bouquet",
    category: "Florist & Buket",
    price: 185000,
    description:
      "Buket wisuda custom kombinasi bunga kering dan slot lembaran uang (jasa rangkai + bunga).",
    badge: "Favorit Wisuda",
    image:
      "https://images.unsplash.com/photo-1591886960571-74d43a9d4166?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "pb-01",
    name: "Papan Bunga Ucapan Standar (2x1.25m)",
    category: "Papan Bunga",
    price: 550000,
    description:
      "Papan bunga ucapan pernikahan, grand opening, atau pelantikan dengan desain rapi dan bunga segar.",
    badge: "Express",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "pb-02",
    name: "Papan Bunga Acrylic Eksklusif",
    category: "Papan Bunga",
    price: 750000,
    description:
      "Papan ucapan modern berbahan akrilik dengan standing kayu estetik dan rangkaian bunga pastel.",
    badge: "Modern",
    image:
      "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "ss-01",
    name: "Paket Sewa & Hias Seserahan (8 Box)",
    category: "Seserahan & Mahar",
    price: 650000,
    description:
      "Jasa hias + sewa kotak akrilik/rustic lengkap dengan bunga dekorasi tema warm cream & gold.",
    badge: "Paket Lengkap",
    image:
      "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "ss-02",
    name: "Frame Mahar Custom 3D Luxury",
    category: "Seserahan & Mahar",
    price: 450000,
    description:
      "Bingkai mahar 3D eksklusif dengan ukiran nama laser-cut dan replika logam mulia.",
    badge: "Custom Nama",
    image:
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "st-01",
    name: "Paket Studio Foto Wisuda & Keluarga",
    category: "Studio Foto",
    price: 350000,
    description:
      "Sesi foto indoor 45 menit di Studio AWINA Sumbawa Besar, maksimal 6 orang, 10 foto edit + semua file.",
    badge: "Gratis Ongkir",
    image:
      "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "st-02",
    name: "Paket Prewedding Indoor Editorial",
    category: "Studio Foto",
    price: 850000,
    description:
      "Sesi foto prewedding 2 konsep kostum dengan pencahayaan studio editorial, 20 foto retouch + cetak 16R.",
    badge: "Gratis Ongkir",
    image:
      "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=800&q=80",
  },
];

// ==========================================
// 3. KOMPONEN UTAMA HALAMAN AWINA GROUP
// ==========================================
export default function AwinaGroupPage() {
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // State Checkout & Pengiriman
  const [customerName, setCustomerName] = useState("");
  const [recipientName, setRecipientName] = useState("");
  const [selectedZoneId, setSelectedZoneId] = useState("");
  const [fullAddress, setFullAddress] = useState("");
  const [orderNotes, setOrderNotes] = useState("");

  const whatsappNumber = "6281916801907";

  // Filter Katalog
  const filteredProducts = useMemo(() => {
    if (selectedCategory === "Semua") return PRODUCTS;
    return PRODUCTS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  // Fungsi Keranjang
  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: Math.max(0, item.qty + delta) } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // Perhitungan Subtotal & Ongkos Kirim
  const totalItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cart]
  );

  // Cek apakah isi keranjang HANYA layanan Studio Foto
  const isStudioOnly = useMemo(() => {
    return (
      cart.length > 0 && cart.every((item) => item.category === "Studio Foto")
    );
  }, [cart]);

  const selectedZone = useMemo(() => {
    return SHIPPING_ZONES.find((zone) => zone.id === selectedZoneId) || null;
  }, [selectedZoneId]);

  const shippingCost = useMemo(() => {
    if (cart.length === 0) return 0;
    if (isStudioOnly) return 0;
    return selectedZone ? selectedZone.price : 0;
  }, [cart.length, isStudioOnly, selectedZone]);

  const grandTotal = subtotal + shippingCost;

  // Format Rupiah
  const formatRupiah = (number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(number);
  };

  // Handler Checkout WhatsApp
  const handleWhatsAppCheckout = (e) => {
    e.preventDefault();

    if (cart.length === 0) return;

    if (!isStudioOnly && !selectedZone) {
      alert("Silakan pilih Kabupaten & Kecamatan tujuan pengiriman terlebih dahulu.");
      return;
    }

    const itemLines = cart
      .map(
        (item, idx) =>
          `${idx + 1}. *${item.name}* (${item.qty}x) — ${formatRupiah(
            item.price * item.qty
          )}`
      )
      .join("\n");

    const shippingDetails = isStudioOnly
      ? `Layanan Studio Foto (Datang ke Studio AWINA Sumbawa Besar) — *GRATIS ONGKIR*`
      : `${selectedZone.regency} - ${selectedZone.area} (${formatRupiah(
          shippingCost
        )})`;

    const message = `Halo Admin *AWINA Group*, saya ingin melakukan pemesanan melalui website:

*DETAIL PESANAN:*
${itemLines}

*DATA PEMESAN & PENGIRIMAN:*
• Nama Pemesan: ${customerName || "-"}
• Nama Penerima: ${recipientName || customerName || "-"}
• Wilayah Tujuan: ${shippingDetails}
• Alamat Lengkap / Jadwal Sesi: ${fullAddress || "-"}
• Catatan / Ucapan Kartu: ${orderNotes || "-"}

*RINGKASAN PEMBAYARAN:*
• Subtotal Produk: ${formatRupiah(subtotal)}
• Ongkos Kirim: ${isStudioOnly ? "Rp 0 (Gratis)" : formatRupiah(shippingCost)}
• *TOTAL ESTIMASI: ${formatRupiah(grandTotal)}*

Mohon konfirmasi ketersediaan dan detail pembayarannya. Terima kasih!`;

    const encodedUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(encodedUrl, "_blank");
  };

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#2C2420] font-sans selection:bg-[#C69C6D]/30">
      {/* ==========================================
          NAVBAR
      ========================================== */}
      <header className="sticky top-0 z-40 border-b border-[#E8DFD3] bg-[#FAF6F0]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C69C6D]/50 bg-[#F3ECE1] text-[#8C6239] shadow-sm transition-transform group-hover:scale-105">
              <span className="font-serif text-2xl font-bold tracking-tight">
                A
              </span>
            </div>
            <div>
              <span className="block font-serif text-xl font-semibold tracking-wide text-[#2C2420]">
                AWINA GROUP
              </span>
              <span className="block text-[11px] uppercase tracking-[0.2em] text-[#8C6239]">
                Florist • Seserahan • Studio
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#5C4E46]">
            <a href="#layanan" className="hover:text-[#8C6239] transition-colors">
              Layanan
            </a>
            <a href="#katalog" className="hover:text-[#8C6239] transition-colors">
              Katalog
            </a>
            <a href="#jangkauan" className="hover:text-[#8C6239] transition-colors">
              Jangkauan Sumbawa
            </a>
            <a href="#kontak" className="hover:text-[#8C6239] transition-colors">
              Kontak
            </a>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-2 rounded-full border border-[#D8CBB8] bg-white px-4 py-2 text-sm font-medium text-[#2C2420] shadow-sm hover:border-[#8C6239] transition-all"
            >
              <ShoppingBag className="h-4 w-4 text-[#8C6239]" />
              <span className="hidden sm:inline">Keranjang</span>
              {totalItems > 0 && (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#8C6239] text-[11px] font-semibold text-white">
                  {totalItems}
                </span>
              )}
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="rounded-lg p-2 text-[#5C4E46] hover:bg-[#EFE7DC] md:hidden"
              aria-label="Toggle Menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Mobile Nav Dropdown */}
        {isMobileMenuOpen && (
          <div className="border-t border-[#E8DFD3] bg-[#FAF6F0] px-4 py-4 md:hidden">
            <div className="flex flex-col space-y-3 text-sm font-medium text-[#5C4E46]">
              <a
                href="#layanan"
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-1 hover:text-[#8C6239]"
              >
                Layanan Utama
              </a>
              <a
                href="#katalog"
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-1 hover:text-[#8C6239]"
              >
                Katalog Pilihan
              </a>
              <a
                href="#jangkauan"
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-1 hover:text-[#8C6239]"
              >
                Pengiriman Sepulau Sumbawa
              </a>
              <a
                href="#kontak"
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-1 hover:text-[#8C6239]"
              >
                Hubungi Kami
              </a>
            </div>
          </div>
        )}
      </header>

      {/* ==========================================
          HERO SECTION (WARM CREAM LUXURY)
      ========================================== */}
      <section className="relative overflow-hidden border-b border-[#E8DFD3] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D8CBB8] bg-[#F3ECE1] px-4 py-1.5 text-xs font-medium tracking-wider text-[#8C6239] uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Melayani Pengiriman Sepulau Sumbawa</span>
              </div>

              <h1 className="font-serif text-4xl font-medium leading-tight text-[#2C2420] sm:text-5xl lg:text-6xl">
                Merangkai Momen Berharga dengan Sentuhan{" "}
                <span className="italic text-[#8C6239]">Elegan & Abadi.</span>
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-[#5C4E46] sm:text-lg">
                Dari buket bunga segar, papan ucapan eksklusif, hias seserahan
                pernikahan, hingga sesi foto studio profesional di Sumbawa
                Besar. Kini menjangkau pengiriman ke seluruh wilayah{" "}
                <strong className="font-semibold text-[#2C2420]">
                  KSB, Sumbawa, Dompu, hingga Bima.
                </strong>
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#katalog"
                  className="inline-flex items-center gap-2 rounded-full bg-[#2C2420] px-7 py-3.5 text-sm font-medium text-[#FAF6F0] shadow-md hover:bg-[#8C6239] transition-colors"
                >
                  <span>Jelajahi Katalog</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#jangkauan"
                  className="inline-flex items-center gap-2 rounded-full border border-[#C69C6D] bg-transparent px-6 py-3.5 text-sm font-medium text-[#2C2420] hover:bg-[#F3ECE1] transition-colors"
                >
                  <Truck className="h-4 w-4 text-[#8C6239]" />
                  <span>Cek Ongkir Sepulau Sumbawa</span>
                </a>
              </div>
            </motion.div>

            {/* Editorial Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="lg:col-span-5"
            >
              <div className="relative mx-auto max-w-md">
                <div className="overflow-hidden rounded-t-[140px] rounded-b-3xl border-4 border-white shadow-xl bg-[#EFE7DC]">
                  <img
                    src="https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=900&q=80"
                    alt="AWINA Group Luxury Florist & Studio"
                    className="h-[440px] w-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-5 -left-4 rounded-2xl border border-[#E8DFD3] bg-white/95 p-4 shadow-lg backdrop-blur-sm">
                  <p className="font-serif text-sm font-semibold text-[#2C2420]">
                    Pusat Operasional Sumbawa Besar
                  </p>
                  <p className="text-xs text-[#6E5D53] mt-0.5">
                    Pengiriman Aman Lintas Kabupaten NTB
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ==========================================
          4 PILAR LAYANAN AWINA GROUP
      ========================================== */}
      <section id="layanan" className="py-16 border-b border-[#E8DFD3]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C6239]">
              Divisi Layanan Kami
            </span>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#2C2420]">
              Satu Pintu untuk Setiap Perayaan
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Flower2,
                title: "Toko Bunga & Buket",
                desc: "Buket bunga segar, artificial, bunga uang, dan bloom box untuk wisuda, ulang tahun, & anniversary.",
              },
              {
                icon: Award,
                title: "Papan Bunga Ucapan",
                desc: "Papan bunga ucapan pernikahan, duka cita, hingga peresmian instansi dengan pengerjaan cepat.",
              },
              {
                icon: Gift,
                title: "Seserahan & Mahar",
                desc: "Jasa hias hantaran pernikahan, sewa box akrilik, serta pembuatan bingkai mahar custom 3D.",
              },
              {
                icon: Camera,
                title: "AWINA Photo Studio",
                desc: "Studio foto indoor berkonsep estetik di Sumbawa Besar untuk wisuda, keluarga, & prewedding.",
              },
            ].map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="rounded-2xl border border-[#E8DFD3] bg-white p-6 shadow-sm hover:border-[#C69C6D] transition-all"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F3ECE1] text-[#8C6239]">
                  <service.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-serif text-lg font-semibold text-[#2C2420]">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6E5D53]">
                  {service.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================
          KATALOG PRODUK & PAKET
      ========================================== */}
      <section id="katalog" className="py-16 sm:py-20 border-b border-[#E8DFD3]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C6239]">
                Katalog Pilihan
              </span>
              <h2 className="mt-2 font-serif text-3xl font-medium text-[#2C2420]">
                Koleksi & Paket Layanan
              </h2>
            </div>

            {/* Filter Kategori */}
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition-all ${
                    selectedCategory === category
                      ? "bg-[#8C6239] text-white shadow-sm"
                      : "border border-[#D8CBB8] bg-white text-[#5C4E46] hover:border-[#8C6239]"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Grid Produk */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <motion.div
                layout
                key={product.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E8DFD3] bg-white shadow-sm hover:shadow-md transition-all"
              >
                <div>
                  <div className="relative h-64 w-full overflow-hidden bg-[#EFE7DC]">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-[#2C2420]/85 px-3 py-1 text-[11px] font-medium text-[#FAF6F0] backdrop-blur-sm">
                      {product.category}
                    </span>
                    {product.badge && (
                      <span className="absolute top-3 right-3 rounded-full bg-[#FAF6F0]/95 px-3 py-1 text-[11px] font-semibold text-[#8C6239] shadow-sm">
                        {product.badge}
                      </span>
                    )}
                  </div>

                  <div className="p-6">
                    <h3 className="font-serif text-xl font-medium text-[#2C2420]">
                      {product.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#6E5D53]">
                      {product.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-[#F3ECE1] px-6 py-4 bg-[#FCF9F5]">
                  <div>
                    <span className="block text-[11px] text-[#8C6239]">
                      Mulai dari
                    </span>
                    <span className="font-serif text-lg font-semibold text-[#2C2420]">
                      {formatRupiah(product.price)}
                    </span>
                  </div>
                  <button
                    onClick={() => addToCart(product)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#2C2420] px-4 py-2 text-xs font-medium text-white hover:bg-[#8C6239] transition-colors"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Pesan</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================
          JANGKAUAN PENGIRIMAN SEPULAU SUMBAWA
      ========================================== */}
      <section id="jangkauan" className="py-16 sm:py-20 bg-[#F3ECE1]/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Peta Sumbawa */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[#D8CBB8] bg-white p-4 shadow-sm">
                <div className="relative overflow-hidden rounded-2xl bg-[#FAF6F0]">
                  <img
                    src="/map-sumbawa.png"
                    alt="Peta Jangkauan Pengiriman AWINA Group Sepulau Sumbawa"
                    className="w-full h-auto object-contain"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                  {/* Info Badge Lokasi Pusat */}
                  <div className="mt-3 flex items-center justify-between rounded-xl bg-[#FAF6F0] px-4 py-3 border border-[#E8DFD3]">
                    <div className="flex items-center gap-2.5">
                      <MapPin className="h-5 w-5 text-[#8C6239]" />
                      <div>
                        <p className="text-xs font-semibold text-[#2C2420]">
                          Titik Pusat: Sumbawa Besar
                        </p>
                        <p className="text-[11px] text-[#6E5D53]">
                          Armada Kurir Lokal & Travel Lintas Kabupaten
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-[11px] font-medium text-emerald-800">
                      5 Kab/Kota Aktif
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Rincian Wilayah & Tarif */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C6239]">
                  Area Layanan & Ongkir
                </span>
                <h2 className="mt-2 font-serif text-3xl font-medium text-[#2C2420]">
                  Pengiriman Menjangkau Sepulau Sumbawa
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#5C4E46]">
                  Kami melayani pengiriman buket, bingkai mahar, dan perlengkapan
                  seserahan dari Sumbawa Besar menuju seluruh kabupaten/kota di
                  Pulau Sumbawa dengan estimasi tarif transparan:
                </p>
              </div>

              <div className="space-y-3">
                {[
                  {
                    area: "Kabupaten Sumbawa (Dalam Kota & Kecamatan)",
                    price: "Rp 10.000 – Rp 60.000",
                    desc: "Sumbawa Besar, Moyo, Utan, Alas, Lape, Plampang, Empang, Lunyuk",
                  },
                  {
                    area: "Kabupaten Sumbawa Barat (KSB)",
                    price: "Rp 45.000 – Rp 85.000",
                    desc: "Poto Tano, Seteluk, Taliwang, Brang Rea, Jereweh, Maluk, Sekongkang",
                  },
                  {
                    area: "Kabupaten Dompu",
                    price: "Rp 75.000 – Rp 110.000",
                    desc: "Manggelewa, Kempo, Kilo, Kota Dompu, Woja, Hu'u, Pekat",
                  },
                  {
                    area: "Kabupaten Bima & Kota Bima",
                    price: "Rp 100.000 – Rp 140.000",
                    desc: "Bolo, Woha, Madapangga, Rasanae, Mpunda, Raba, Sape, Lambu",
                  },
                ].map((tier) => (
                  <div
                    key={tier.area}
                    className="rounded-2xl border border-[#E8DFD3] bg-white p-4 shadow-sm"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-semibold text-sm text-[#2C2420]">
                        {tier.area}
                      </h3>
                      <span className="rounded-full bg-[#F3ECE1] px-3 py-1 text-xs font-semibold text-[#8C6239]">
                        {tier.price}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#6E5D53]">{tier.desc}</p>
                  </div>
                ))}
              </div>

              <div className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50/80 p-3.5 text-xs text-emerald-900">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700 mt-0.5" />
                <p>
                  <strong>Khusus Layanan Studio Foto:</strong> Pemesanan paket
                  foto studio otomatis mendapatkan{" "}
                  <strong>Gratis Ongkir (Rp 0)</strong> karena sesi pemotretan
                  dilaksanakan langsung di Studio AWINA Sumbawa Besar.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          FOOTER
      ========================================== */}
      <footer
        id="kontak"
        className="border-t border-[#E8DFD3] bg-[#2C2420] text-[#E8DFD3]"
      >
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-white">
                AWINA GROUP
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#C4B7AA]">
                Toko Bunga, Papan Ucapan, Hias Seserahan & Studio Foto di
                Sumbawa Besar. Siap melayani pengiriman ke seluruh Pulau Sumbawa.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-[#C69C6D]">
                Kontak & Lokasi
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-[#C4B7AA]">
                <li className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 text-[#C69C6D]" />
                  <span>Sumbawa Besar, Kab. Sumbawa, NTB</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-[#C69C6D]" />
                  <a
                    href={`https://wa.me/${whatsappNumber}`}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    +62 819-1680-1907 (WhatsApp Admin)
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-[#C69C6D]">
                Media Sosial Resmi
              </h4>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href="https://instagram.com/toko_bunga_awina"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#4A3E38] px-4 py-2 text-xs text-[#E8DFD3] hover:border-[#C69C6D] hover:text-white transition-colors"
                >
                  <Instagram className="h-4 w-4" />
                  <span>@toko_bunga_awina</span>
                </a>
                <a
                  href="https://instagram.com/Awina_Group"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#4A3E38] px-4 py-2 text-xs text-[#E8DFD3] hover:border-[#C69C6D] hover:text-white transition-colors"
                >
                  <Instagram className="h-4 w-4" />
                  <span>@Awina_Group</span>
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#4A3E38] px-4 py-2 text-xs text-[#E8DFD3] hover:border-[#C69C6D] hover:text-white transition-colors"
                >
                  <Facebook className="h-4 w-4" />
                  <span>AWINA Group Sumbawa</span>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-[#3E332E] pt-6 text-center text-xs text-[#9E8F82]">
            © {new Date().getFullYear()} AWINA Group Sumbawa. Hak Cipta
            Dilindungi.
          </div>
        </div>
      </footer>

      {/* ==========================================
          DRAWER KERANJANG & CHECKOUT WHATSAPP
      ========================================== */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs"
            />

            {/* Slide-over Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-[#FAF6F0] shadow-2xl"
            >
              {/* Header Drawer */}
              <div className="flex items-center justify-between border-b border-[#E8DFD3] bg-white px-6 py-4">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="h-5 w-5 text-[#8C6239]" />
                  <h2 className="font-serif text-lg font-semibold text-[#2C2420]">
                    Keranjang Pesanan ({totalItems})
                  </h2>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="rounded-full p-1.5 text-[#6E5D53] hover:bg-[#F3ECE1]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Body Drawer */}
              <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
                {cart.length === 0 ? (
                  <div className="py-16 text-center">
                    <ShoppingBag className="mx-auto h-12 w-12 text-[#D8CBB8]" />
                    <p className="mt-3 font-serif text-lg text-[#2C2420]">
                      Keranjang masih kosong
                    </p>
                    <p className="mt-1 text-xs text-[#6E5D53]">
                      Pilih buket, papan bunga, seserahan, atau paket studio
                      terlebih dahulu.
                    </p>
                  </div>
                ) : (
                  <>
                    {/* Daftar Item */}
                    <div className="space-y-3">
                      {cart.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between gap-3 rounded-2xl border border-[#E8DFD3] bg-white p-3.5"
                        >
                          <div className="min-w-0 flex-1">
                            <span className="text-[10px] font-medium uppercase tracking-wider text-[#8C6239]">
                              {item.category}
                            </span>
                            <h4 className="truncate text-sm font-semibold text-[#2C2420]">
                              {item.name}
                            </h4>
                            <p className="text-xs font-medium text-[#6E5D53]">
                              {formatRupiah(item.price)}
                            </p>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateQty(item.id, -1)}
                              className="flex h-7 w-7 items-center justify-center rounded-full border border-[#D8CBB8] text-[#2C2420] hover:bg-[#F3ECE1]"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-5 text-center text-xs font-semibold">
                              {item.qty}
                            </span>
                            <button
                              onClick={() => updateQty(item.id, 1)}
                              className="flex h-7 w-7 items-center justify-center rounded-full border border-[#D8CBB8] text-[#2C2420] hover:bg-[#F3ECE1]"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="ml-1 text-red-500 hover:text-red-700"
                              title="Hapus"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Form Data Pengiriman Sepulau Sumbawa */}
                    <form
                      id="checkout-form"
                      onSubmit={handleWhatsAppCheckout}
                      className="space-y-4 rounded-2xl border border-[#E8DFD3] bg-white p-4"
                    >
                      <h3 className="font-serif text-base font-semibold text-[#2C2420]">
                        Detail Pengiriman & Pemesan
                      </h3>

                      <div>
                        <label className="block text-xs font-medium text-[#5C4E46] mb-1">
                          Nama Pemesan *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Contoh: Budi Santoso"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          className="w-full rounded-xl border border-[#D8CBB8] bg-[#FAF6F0]/50 px-3 py-2 text-sm focus:border-[#8C6239] focus:outline-none"
                        />
                      </div>

                      {!isStudioOnly && (
                        <>
                          <div>
                            <label className="block text-xs font-medium text-[#5C4E46] mb-1">
                              Nama Penerima
                            </label>
                            <input
                              type="text"
                              placeholder="Kosongkan jika sama dengan pemesan"
                              value={recipientName}
                              onChange={(e) => setRecipientName(e.target.value)}
                              className="w-full rounded-xl border border-[#D8CBB8] bg-[#FAF6F0]/50 px-3 py-2 text-sm focus:border-[#8C6239] focus:outline-none"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-medium text-[#5C4E46] mb-1">
                              Wilayah Tujuan (Sepulau Sumbawa) *
                            </label>
                            <select
                              required
                              value={selectedZoneId}
                              onChange={(e) =>
                                setSelectedZoneId(e.target.value)
                              }
                              className="w-full rounded-xl border border-[#D8CBB8] bg-[#FAF6F0]/50 px-3 py-2.5 text-sm text-[#2C2420] focus:border-[#8C6239] focus:outline-none"
                            >
                              <option value="">
                                -- Pilih Kabupaten & Kecamatan --
                              </option>
                              {REGENCIES.map((regency) => (
                                <optgroup key={regency} label={regency}>
                                  {SHIPPING_ZONES.filter(
                                    (z) => z.regency === regency
                                  ).map((zone) => (
                                    <option key={zone.id} value={zone.id}>
                                      {zone.area} — {formatRupiah(zone.price)}
                                    </option>
                                  ))}
                                </optgroup>
                              ))}
                            </select>
                          </div>
                        </>
                      )}

                      {isStudioOnly && (
                        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-800">
                          <strong>Gratis Ongkir Otomatis:</strong> Pesanan Anda
                          hanya berisi sesi Studio Foto (lokasi di Studio AWINA
                          Sumbawa Besar).
                        </div>
                      )}

                      <div>
                        <label className="block text-xs font-medium text-[#5C4E46] mb-1">
                          {isStudioOnly
                            ? "Rencana Tanggal & Jam Sesi Foto *"
                            : "Alamat Lengkap Tujuan *"}
                        </label>
                        <textarea
                          rows={2}
                          required
                          placeholder={
                            isStudioOnly
                              ? "Contoh: Minggu, 20 Desember pukul 10.00 WITA"
                              : "Nama jalan, kelurahan/desa, patokan lokasi..."
                          }
                          value={fullAddress}
                          onChange={(e) => setFullAddress(e.target.value)}
                          className="w-full rounded-xl border border-[#D8CBB8] bg-[#FAF6F0]/50 px-3 py-2 text-sm focus:border-[#8C6239] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-[#5C4E46] mb-1">
                          Catatan / Isi Kartu Ucapan
                        </label>
                        <textarea
                          rows={2}
                          placeholder="Tuliskan ucapan untuk kartu atau request warna bunga..."
                          value={orderNotes}
                          onChange={(e) => setOrderNotes(e.target.value)}
                          className="w-full rounded-xl border border-[#D8CBB8] bg-[#FAF6F0]/50 px-3 py-2 text-sm focus:border-[#8C6239] focus:outline-none"
                        />
                      </div>
                    </form>
                  </>
                )}
              </div>

              {/* Footer Drawer (Ringkasan & Tombol Checkout WA) */}
              {cart.length > 0 && (
                <div className="border-t border-[#E8DFD3] bg-white px-6 py-4 space-y-3">
                  <div className="space-y-1.5 text-sm">
                    <div className="flex justify-between text-[#6E5D53]">
                      <span>Subtotal Produk</span>
                      <span>{formatRupiah(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-[#6E5D53]">
                      <span>Ongkos Kirim</span>
                      <span
                        className={
                          isStudioOnly ? "font-medium text-emerald-700" : ""
                        }
                      >
                        {isStudioOnly
                          ? "Gratis (Rp 0)"
                          : selectedZone
                          ? formatRupiah(shippingCost)
                          : "Pilih wilayah"}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-[#F3ECE1] pt-2 text-base font-bold text-[#2C2420]">
                      <span>Total Estimasi</span>
                      <span className="text-[#8C6239]">
                        {formatRupiah(grandTotal)}
                      </span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    form="checkout-form"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-emerald-700 px-6 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-emerald-800 transition-colors"
                  >
                    <span>Checkout via WhatsApp</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
