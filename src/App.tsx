/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Menu, 
  ShoppingBag, 
  MapPin, 
  Clock, 
  Footprints, 
  Instagram, 
  PlusCircle,
  ChevronRight,
  Phone
} from "lucide-react";
import { useState, useEffect } from "react";

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 md:px-20 py-4 flex items-center justify-between ${isScrolled ? "bg-white/80 backdrop-blur-md shadow-sm" : "bg-transparent"}`}>
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 text-primary">
          <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
            <path d="M42.1739 20.1739L27.8261 5.82609C29.1366 7.13663 28.3989 10.1876 26.2002 13.7654C24.8538 15.9564 22.9595 18.3449 20.6522 20.6522C18.3449 22.9595 15.9564 24.8538 13.7654 26.2002C10.1876 28.3989 7.13663 29.1366 5.82609 27.8261L20.1739 42.1739C21.4845 43.4845 24.5355 42.7467 28.1133 40.548C30.3042 39.2016 32.6927 37.3073 35 35C37.3073 32.6927 39.2016 30.3042 40.548 28.1133C42.7467 24.5355 43.4845 21.4845 42.1739 20.1739Z" fill="currentColor"></path>
          </svg>
        </div>
        <h1 className={`text-xl font-bold tracking-tight ${isScrolled ? "text-slate-900" : "text-white"}`}>CAFE KyoMachi</h1>
      </div>
      
      <nav className="hidden md:flex items-center gap-8">
        {["Menu", "Takeout", "Gallery", "Access"].map((item) => (
          <a 
            key={item} 
            href={`#${item.toLowerCase()}`} 
            className={`text-sm font-medium hover:text-primary transition-colors ${isScrolled ? "text-slate-700" : "text-white/90"}`}
          >
            {item}
          </a>
        ))}
        <button className="bg-primary text-white px-5 py-2 rounded-lg text-sm font-bold hover:scale-105 transition-transform active:scale-95">
          Book a Table
        </button>
      </nav>

      <button className="md:hidden text-primary">
        <Menu size={24} className={isScrolled ? "text-primary" : "text-white"} />
      </button>
    </header>
  );
};

const Hero = () => (
  <section className="relative h-screen flex items-center justify-center overflow-hidden">
    <div 
      className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[10s] scale-105"
      style={{ 
        backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url("https://lh3.googleusercontent.com/aida-public/AB6AXuAP-VprvSiSNneDMM4VuFjd878oMwF3SZ2YKqacXKy_M8X9-Eg2tKNr0iZp6rv8S9o8UK-fLN5yaTJbZRzVrYJ01y6bjl8580fGRjxpjxM3p0Z8FTt-H4hQVf9HlQLD963DSQrwVzLfan8KTSwjlwPZaAQoznn5YcYP9SfJ3gSiaZ2hLRZ70LfGCIfpnGiez7_ZaibUgjPcZQkCLwr-AHrvjlqNWU6hwJj1Gr9BlMfsgId1oAjJCpyA-q6nBVLIb8Gb6ChRxVSNgmY")',
      }}
    />
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative z-10 text-center px-6 max-w-4xl"
    >
      <h2 className="text-white text-4xl md:text-7xl font-black leading-tight tracking-tight mb-6">
        伝統が息づく空間で、<br />至福の抹茶時間を。
      </h2>
      <p className="text-white/90 text-lg md:text-2xl font-light mb-10">
        Experience the harmony of historical Kyoto architecture and premium Uji matcha.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button className="bg-primary text-white px-10 py-4 rounded-lg font-bold text-lg hover:bg-primary/90 transition-all shadow-lg">
          View Menu
        </button>
        <button className="bg-white/20 backdrop-blur-md text-white border border-white/30 px-10 py-4 rounded-lg font-bold text-lg hover:bg-white/30 transition-all">
          Our Story
        </button>
      </div>
    </motion.div>
  </section>
);

const MenuSection = () => {
  const items = [
    {
      name: "Matcha Latte",
      desc: "Rich Uji matcha balanced with creamy, velvety milk.",
      price: "¥650",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAmu_usFoxxKzjH6IvKq-ShQ9zHELPfykv-rFpBJmbewb0_WIGuZ46NOkRpw-dqIxSnCXjOv80QEYodhhf1eBltZWKx8OYgjNtdwFBexPTSSv7IjK-5eGseTwB5N2SByUMclsQXMQgnREunOZWgyqgMaXO5oMV1lLvqrrprbdUFCPlvzZd_3ePerhtLHBK2VK_goKIAUWCIJ61WTTwV6Ly48HcLoq9XYjB8qO47Q_ci3uQFV2_Rmbyf8h8uBsKO6jLUg3T9IvIYep8"
    },
    {
      name: "Matcha Parfait",
      desc: "A decadent masterpiece of matcha jelly, mochi, and vanilla bean ice cream.",
      price: "¥1,200",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB1Gq914GWpMtkcMXuuPGswCyusl9ozBlLh-ja2v-GF3v_tDpvAgL1YHC3xlDkqTfz90fbYpoHLhdKphNrgeIBorQmk8JQkCea76_n5lSyNWsSfuhCU_p4D7lGXggouRXUKCgCJQ6M-txwTDmj6XQS9svrbgasYJqAbp7KKuA-D62c9BJ-KmqPYYyAAdrqUV_nGsxkt1UpFENlm8dkXDuqz-xCfQsM9DuMjCxupRJrIaXApztJQXAcHvWEYLpoM-6bGyoo4Ua4TFvI"
    },
    {
      name: "Matcha Roll Cake",
      desc: "Light sponge cake rolled with concentrated matcha whipped cream.",
      price: "¥850",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCjmXUyofQ93N_YzDUfwN71yejoCWH2rqTo6xEyZ646JTIGAe_UQ2FFn456kwRts_fnTracKIFJ2TlrAHg5MjIjBvmn-E6jEiBMUad4UID-_XcDlYdBFLnUvwnYKOtbmEE4ESwA-hRefUv9ormngGrx-G0OX0tB3sc2sxEfTQLCu8JQ6xF0ooOLLlXEJuXs1NVO3z1mt_Vdfd0EtR2s8Gmyp4jDiGlfr9si8dSHfOgn_prU8IaM2KXGkwwS3glzgvyEdTCKNrz73LQ"
    }
  ];

  return (
    <section id="menu" className="max-w-7xl mx-auto px-6 py-24">
      <div className="text-center mb-16">
        <span className="text-primary font-bold tracking-[0.2em] uppercase text-sm mb-3 block">Signature Dish</span>
        <h2 className="text-4xl md:text-5xl font-bold text-slate-900">Recommended Menu</h2>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-white rounded-2xl overflow-hidden shadow-2xl border border-primary/5 flex flex-col lg:flex-row mb-16"
      >
        <div className="lg:w-1/2 aspect-[4/3] lg:aspect-auto overflow-hidden">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHi3DncFkJQJx_gG1kfy-_-sLuoa7VIEOOmu2V9o441x1jYYBGY9f_hhFX4P2M3rMRbz8EydGU1IiEnC1veIdeGF2dBWAP2beE1BnkPiBcKdKqIszNDL7PN200ty2b6ocBTcKCEbIGKNZrgdM2GQoTBSGPWyJotLxMyTyf-vORoKIJw7mhSwlls8zAdRhg222zDrXGxTiGt3lRIVBSFz8xA1QN-mmM5nL8pAEZR8Nsj11_i4BgD7p_U3iltWGWFWqOY_yNzkaQC5o" 
            alt="Matcha Pancakes"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="lg:w-1/2 p-8 md:p-16 flex flex-col justify-center">
          <span className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-6">Most Popular</span>
          <h3 className="text-4xl font-bold mb-6">ふわとろ抹茶パンケーキ</h3>
          <p className="text-slate-600 text-lg leading-relaxed mb-10">
            Our signature dish made with the finest Uji matcha and a secret fluffy batter recipe. Served with rich matcha cream and artisanal red bean paste.
          </p>
          <div className="flex items-center justify-between pt-8 border-t border-slate-100">
            <span className="text-3xl font-bold text-primary">¥1,400</span>
            <button className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:shadow-lg transition-all active:scale-95">
              Order Now
            </button>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {items.map((item, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="group cursor-pointer"
          >
            <div className="aspect-square rounded-2xl overflow-hidden mb-6 shadow-md">
              <img 
                src={item.img} 
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <h4 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">{item.name}</h4>
            <p className="text-slate-500 text-sm mb-3 leading-relaxed">{item.desc}</p>
            <p className="text-primary font-bold text-lg">{item.price}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const TakeoutSection = () => (
  <section id="takeout" className="bg-primary/5 py-24">
    <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
      <motion.div 
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="md:w-1/2"
      >
        <span className="text-primary font-bold tracking-[0.2em] uppercase text-sm mb-3 block">Takeout</span>
        <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">お家でも京都を。<br />テイクアウト専用メニュー</h2>
        <p className="text-slate-600 text-lg mb-10 leading-relaxed">
          Bring the taste of Kyoto home. Our specially packaged takeout menu ensures the same premium quality and freshness for you to enjoy anywhere.
        </p>
        <div className="space-y-6 mb-12">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <ShoppingBag size={20} />
            </div>
            <span className="font-medium">Eco-friendly bamboo packaging</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <Clock size={20} />
            </div>
            <span className="font-medium">Ready in 10-15 minutes</span>
          </div>
        </div>
        <button className="bg-primary text-white px-10 py-4 rounded-xl font-bold hover:shadow-xl transition-all">
          Browse Takeout Menu
        </button>
      </motion.div>
      
      <div className="md:w-1/2 grid grid-cols-2 gap-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="aspect-square rounded-2xl overflow-hidden shadow-2xl"
        >
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA8tFtDjKsSKxkuJe6Tr81YSEKN8BGmBUxoNnHZ0w4V5p__3q1FEhJPqrZg0JZkHxriAcW86mtOkbfV8R5twCqts9bOxHX59KqtGVZUVnHFHEVCKxqg_Dqm1CkxhP9JvV94Xcq-Lnq1sO8tBSpUKI1CWC4qUp5y5KCbl5YCf4AxX-clttAWQ2iFnUsWMvmp7I-_2VQZ4YK4bjDX4pIX1Su9Xn7o2yHulMGGUX-gGYRHKHj0eIbUrl1fKeKpeag4WFQar_mrcwUOy3I" 
            alt="Takeout cups"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="aspect-square rounded-2xl overflow-hidden shadow-2xl translate-y-12"
        >
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCv3afoDjtndO5CNvklt-YjoOYBdDxyWo1fyIkNcUcr6P6B8srw1XAm2c1jSPhOaNQwAODm3XDbn03zxsrU8jA-eH4TIRaq3Z1JNKwYlTGLoZS4fEoOEuPCl6fzXCxrV8T-YWF2-O-6_9UXz7p5YsrIauFArDKLUOdgIlAhtsLO3LLLQNDntkwDvK7pQnodqtLjdqQkjv_IH8UZyF0GToAcJsjOaZHG6CZKqlMAMUYsJNqPiPBh8Pg0FPC0psk474K8Xgk3TwSbU3s" 
            alt="Takeout sweets"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </div>
    </div>
  </section>
);

const GallerySection = () => (
  <section id="gallery" className="py-24 max-w-7xl mx-auto px-6">
    <div className="text-center mb-16">
      <span className="text-primary font-bold tracking-[0.2em] uppercase text-sm mb-3 block">Atmosphere</span>
      <h2 className="text-4xl md:text-5xl font-bold mb-4">Gallery - Inside the Machiya</h2>
      <p className="text-slate-500 text-lg">Where 100 years of history meets modern comfort.</p>
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[300px]">
      <div className="md:col-span-2 md:row-span-2 rounded-2xl overflow-hidden relative group">
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAnmli3fiA7H5u9ipbTbeWe1GzOOUR8-4mxymNUEvP5NJ9mk8a6-JiMYnosWyIhQylHtkXQG8j2DwyCOQ_T95vfJSNI5LoWYmgPqtMUUL4hddajzjZ8-JIqoGoXBxXF-50On65nvG00TEFfgvqyDBlXgYZq349sP_brRfsMRRI374Gr9ccF6Hp3I_NCjpMO_QOuALjEnhSme5em34zSkuQHVTwkGmPb47yqNtNA-rQUfBeTwRgn2oVrrxkABT57Q4F7uxJpoaBk4T8" 
          alt="Machiya Interior"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
          <span className="text-white font-medium text-lg">Historical Beams</span>
        </div>
      </div>
      <div className="md:col-span-2 rounded-2xl overflow-hidden relative group">
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDsiMvUcDFaOW8xEB1xoS2sRFa5Y_nwMyCFuh-os5bsWbSxi1Id01Hon-uVyM7OADtLMK2lKDdGbDc8bFLwjXECEcnnX5-okrGbXXt4fDAOP0X7pUhRclRYdK5q0-RAyb6BlX9vmb5xfnDkfd8snKsauRUMQ1jAVrbmwfp8r48x2C65F_enoeLOfDjIAoQMJndt3h-rcoIONh7U8_KVw3x-uufFuk_P_bR6yF0oMQKBJKyIKNG3fhDvxJ-IfebTjSPmr2RzvcfpG6w" 
          alt="Japanese Garden"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
          <span className="text-white font-medium text-lg">Tsuboniwa Garden</span>
        </div>
      </div>
      <div className="rounded-2xl overflow-hidden relative group">
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCvHl7E0VP_iyBBg1Jd3xqxdCXv7sk40BkCdERPDgaOP4eI5g4D2UCzfoVOynnFNtFCrKUiG15LVyvFFSyud72ysC-OimLujghK0qOCz-43SVqtMPaZbkfsklri1KdvEwGyrfd2Fc33SDb3EF_fySYmNYWE3asBMhE8tDQO61_RdiDyaesLVSSbughgIfObGQWgkeMvmfBiRf0N2Q7szzr5hEU44U_-8oFNP7V04YefsDSYFF8F2VlijjBpQ7llkIePqAGpDjRpWHA" 
          alt="Shoji Doors"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="rounded-2xl overflow-hidden relative group">
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBmBtHiTvhGNimiJ_9JuKSoeZ9-IeA6hdiQcth0mTsC93seAPDCN2uMb0qqFRxL9MWtQKtqDHABi3bAuErn63S8r9PoydHA40EOIut8ToAEQNMilYap5atqRAaYtUmURy6zevqrnac0QwQRkCWoTIUz98BwvlNU8ghzhwQNS0UC0EEfleRsv1M_MmJnmCtlRAelDfXYanhN0Z-QEonxNa8DWPdN4z25iaaK5Z6rcG-6urK4zw-P_uqoRnWN1XSZmDAqVXGqLujN8Wk" 
          alt="Tea Set"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
      </div>
    </div>
  </section>
);

const InstagramFeed = () => {
  const posts = [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAxur0DIvY-e32fvav9r6TsbYIKiY86rlTVOdSkgtL-kL6QQI4K74SGYlfJHZ8qMM2p6y5wPu3JOaOag2yr9AkH79_y4WQBqPmNiHC147p_pJHwZW1eWcUupgj3eGh4MaiCpBLDIWrM4B60axxnNYdLc7pLQet0j5OGgwNw8plIe6ZX56qKjbR1WjFindbqOFBGnC65OcXmH8JogsAYg_SnrvYEdrR9pr66HdsIYxmAHaUXYp0XztfJhYlgegkqihm90QDk1rKe3y0",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuD3y0uH-BGoKt-RiwSCXJSef0B0wcV7PmpEM9pwqyDRfViUEgXLsH3nJ2SpBWQ411ewLu_gL8sLbuJB0ZUe6LMl3beZynFR4gEF3eRIVSNfMHWDAIXra167Rq42GBJobjWZRD0-GAIVsvkKU49VwRra2Teseg-1w5EDrbHvoX1ZyXshklPDT4mE6Hb2fRtLrVDXMpHe60iOr0au1IiM7ry7fgAVOUo1P8GXLwvvVTNU84FWLZpO6JjloGRh2yu8zNw84-35E39qKos",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAcIVnSzJh55cmLbIMsuTlsv4a9weY13H4u5M0N54VOBMrdwPJfpgGvVx6Fa5UmxWd2jilqcRcSeYQFrSZZLHE_quvrBn4e89Ok12lWAheVtKQm2zq42dIOCGVHCMMvpfsUBcdK4zsn9PDbhoM-4QEVVwujJIq2qKCgAXteFvjZ9OFzyR73p1CxhvURvjhsuDjfiKKAOD1Coo9c61Jv0n9c5nx7hIcc8wiUcB6kXY17Z0mmiBXkYzk-Sv6ECI-DuR5K1883vbuUIj8",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBcPB43TcneI8Frn0FtDKx4BDetIVvpHmCxTjmlHiAVi6EYjvF6eY3hg9IqaLyxFwh-iM6lGrzy9oIrZBvvHSYUWOL-XRentWTYZ3sJXBl37rEFkgjUl0ynlN8ROn8iu_p4pTtS0S5VnEuGZlk7d6Z6AuEOKcheD9e_luxzH3inppaFn8Ld-lcNq_os3pGn85AOCzcTg2yIJXT6QkbTtW-rVVVQF80QtYFb5XDY9iuomFTcXJZ-4ZSbgbqYLd9SjhFSxGh6uRDM2GM",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCf0N1AEVZ7kZJzarnv0KMXA4ytpGvIpB9f-Ce4532BhF7dAj8010qK8Kixk_esm0eDH0XU--r2WxvYAPILb6p43yZp7VC5etrLpuoXwtDiNTe0CHR0tpdn11KDRGOpJi97TYNEoAdmmtPNP88NFzFm4csxpFGD1tkEmTASQL-E5d-GjfVZ4gHSz2lIJQJG-_QD2VAd1yxxoaoAN5ABcJ8qH78fQtp6ecjQJCUCm0JQHeRFecDPjVBFucoViPCp4S20KVJudrggIPY",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDRo37KNNPWhG7srrKaqokwmJwdsXZOtVOMJ_LKz1LJ_j_jVX1EMpqoWbraymZdzkJSSWoi4KPgxLmDi3ERfWH4SE5VaD3eLd982wrwbgL4tYzjqfUVjeDQaIM15wNwKEQrTPdlcy_kprMhzTCsXoYde6yneQ_58jgperOKpCVGHEeCaLF-yHKF5ZhDpImaZ8sz0Shi9dRBeUiYObQk2VhqhTWPLlZLiBvf8Sv40AM0i6S7Qx7-awhTEvh-zyq3gl0rMH_bp3TOOMg"
  ];

  return (
    <section className="border-t border-primary/10 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h3 className="text-2xl font-bold mb-1">Follow us on Instagram</h3>
            <p className="text-slate-500">@kyoto_machiya_cafe</p>
          </div>
          <button className="text-primary font-bold flex items-center gap-2 hover:opacity-80 transition-opacity">
            <PlusCircle size={20} /> View Feed
          </button>
        </div>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
          {posts.map((post, idx) => (
            <div key={idx} className="aspect-square bg-slate-100 rounded-lg overflow-hidden shadow-sm">
              <img 
                src={post} 
                alt={`Instagram post ${idx + 1}`} 
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AccessSection = () => (
  <section id="access" className="py-24 max-w-7xl mx-auto px-6">
    <div className="flex flex-col lg:flex-row gap-20">
      <div className="lg:w-1/2 space-y-10">
        <div>
          <span className="text-primary font-bold tracking-[0.2em] uppercase text-sm mb-3 block">Location</span>
          <h2 className="text-4xl font-bold mb-6">Access</h2>
          <p className="text-slate-600 text-lg">Located in the heart of Nakagyo-ku, Kyoto. A peaceful retreat just steps away from the bustle.</p>
        </div>
        
        <div className="space-y-8">
          <div className="flex gap-5">
            <div className="text-primary shrink-0">
              <MapPin size={24} />
            </div>
            <div>
              <h4 className="font-bold text-lg mb-1">Address</h4>
              <p className="text-slate-600">123 Machiya-cho, Nakagyo-ku, Kyoto 604-0000</p>
            </div>
          </div>
          <div className="flex gap-5">
            <div className="text-primary shrink-0">
              <Footprints size={24} />
            </div>
            <div>
              <h4 className="font-bold text-lg mb-1">By Train</h4>
              <p className="text-slate-600">5-minute walk from Karasuma Oike Subway Station (Exit 5)</p>
            </div>
          </div>
          <div className="flex gap-5">
            <div className="text-primary shrink-0">
              <Clock size={24} />
            </div>
            <div>
              <h4 className="font-bold text-lg mb-1">Hours</h4>
              <p className="text-slate-600">Tue - Sun: 11:00 AM - 6:00 PM (L.O. 5:30 PM)<br />Closed on Mondays</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="lg:w-1/2 rounded-3xl overflow-hidden h-[500px] shadow-2xl border border-primary/10 relative group">
        <div className="w-full h-full bg-neutral-soft flex items-center justify-center">
          <MapPin size={64} className="text-primary/20" />
          <div className="absolute bottom-6 left-6 right-6 bg-white p-6 rounded-2xl shadow-xl border border-primary/10 flex items-center justify-between">
            <div>
              <p className="text-lg font-bold text-slate-900">CAFE KyoMachi</p>
              <p className="text-sm text-slate-500">View on Google Maps</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <ChevronRight size={24} />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-primary text-white py-20">
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-16">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 text-white">
            <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <path d="M42.1739 20.1739L27.8261 5.82609C29.1366 7.13663 28.3989 10.1876 26.2002 13.7654C24.8538 15.9564 22.9595 18.3449 20.6522 20.6522C18.3449 22.9595 15.9564 24.8538 13.7654 26.2002C10.1876 28.3989 7.13663 29.1366 5.82609 27.8261L20.1739 42.1739C21.4845 43.4845 24.5355 42.7467 28.1133 40.548C30.3042 39.2016 32.6927 37.3073 35 35C37.3073 32.6927 39.2016 30.3042 40.548 28.1133C42.7467 24.5355 43.4845 21.4845 42.1739 20.1739Z" fill="currentColor"></path>
            </svg>
          </div>
          <span className="text-2xl font-bold tracking-tight">CAFE KyoMachi</span>
        </div>
        
        <div className="flex gap-10 text-sm font-medium">
          <a href="#" className="hover:text-white/70 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white/70 transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white/70 transition-colors">Contact</a>
        </div>
        
        <div className="flex gap-6">
          <Instagram size={24} className="hover:text-white/70 cursor-pointer transition-colors" />
          <Phone size={24} className="hover:text-white/70 cursor-pointer transition-colors" />
        </div>
      </div>
      
      <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-white/50 text-sm">© 2024 CAFE KyoMachi. All rights reserved.</p>
        <div className="flex items-center gap-2 text-white/50 text-sm">
          <span>Kyoto, Japan</span>
        </div>
      </div>
    </div>
  </footer>
);

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen selection:bg-primary selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <MenuSection />
        <TakeoutSection />
        <GallerySection />
        <InstagramFeed />
        <AccessSection />
      </main>
      <Footer />
    </div>
  );
}
