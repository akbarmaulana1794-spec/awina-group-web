{/* 2. ELEGANT HERO SECTION (MENYATU PENUH SEPERTI REFERENSI) */}
      <section id="home" className="relative pt-32 pb-24 px-6 md:px-8 overflow-hidden bg-[#FAF7F2]">
        <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-8 items-center">
          
          {/* TEKS KIRI */}
          <div className="md:col-span-6 z-10">
            <p className="text-[11px] uppercase tracking-[0.3em] font-semibold text-[#990033] mb-4">
              A Floral & Lifestyle Studio
            </p>

            <h1 className="text-5xl md:text-7xl font-serif text-[#2C2623] leading-[1.1] mb-6">
              Bloom <span className="italic font-serif text-[#990033]">your Space</span>
            </h1>

            <p className="text-[#665E58] text-base md:text-lg mb-10 max-w-md font-light leading-relaxed">
              Rangkaian bunga segar, studio foto sinematik, hantaran seserahan akrilik, dan karangan papan bunga terpercaya se-Kabupaten Sumbawa.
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

          {/* FOTO KANAN (TANPA BINGKAI KOTAK) */}
          <div className="md:col-span-6 relative">
            <div className="w-full h-[420px] md:h-[500px] relative">
              <img 
                src="/hero-banner.jpg" 
                alt="AWINA Florist Showcase" 
                className="w-full h-full object-cover object-center rounded-2xl md:rounded-none md:mask-image-gradient" 
              />
              {/* Gradasi halus di sisi kiri gambar agar menyatu dengan background krem */}
              <div className="hidden md:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#FAF7F2] to-transparent"></div>
            </div>
          </div>

        </div>
      </section>
