import profilePhoto from "./assets/munn.jpg";

import React, {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { motion, AnimatePresence } from "framer-motion";

import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  Download,
  Globe,
  GraduationCap,
  MapPin,
  MessageCircle,
  MessageSquareQuote,
  Moon,
  Mountain,
  Search,
  Sun,
  Users,
  X,
} from "lucide-react";

/* =========================================
   PROFILE
========================================= */

const profile = {
  name: "Mohamad Sirojul Munir",

  role: "Asisten Lapangan • PA Pimpinan • Supervisor",

  position: "Asisten Operasional, PT haiPET Indonesia",

  location: "Bandung, Indonesia",

  promise:
    "Satu janji saya: lapangan tetap beres saat pimpinan tidak ada.",

  summary:
    "Saya adalah orang yang memegang lapangan saat pimpinan tidak ada. Sebagai asisten lapangan, PA Pimpinan, dan supervisor, saya menerjemahkan arahan menjadi rencana kerja, lalu memimpin tim, mengarahkan kerja, menjaga disiplin, dan mengeksekusi sampai beres — tanpa perlu diawasi. Buktinya nyata: memimpin 17 pendaki dalam pendakian malam hari dan menjalankan operasional harian Divisi Pemorsian SPPG Cilampeni 03. Hafalan Al-Qur'an 30 juz dan pelatihan Software Office di BBPVP Bandung menjadi bukti disiplin dan tanggung jawab saya.",

  links: {
    whatsapp: "https://wa.me/6281459148443",
    portfolio: "https://s.id/Munnnn",
    cv: "/cv-mohamad-sirojul-munir.pdf",
  },
};

/* =========================================
   STATS
========================================= */

const stats = [
  { value: "17", label: "Anggota dipimpin" },
  { value: "13×", label: "Memimpin pendakian" },
  { value: "Lady Lada", label: "Surveyor Lapangan · Agu–Nov 2026" },
  { value: "5,0/5", label: "Nilai kepemimpinan" },
];

const statsNote =
  "*Saat ini Asisten Operasional di PT haiPET Indonesia (Oktober 2026–sekarang).";

/* =========================================
   FOCUS
========================================= */

const focusItems = [
  {
    key: "Focus",
    value: "Asisten Lapangan & PA Pimpinan",
  },
  {
    key: "Strength",
    value: "Kepemimpinan Lapangan & Tim",
  },
  {
    key: "Growth",
    value: "Microsoft Office & Administrasi Perkantoran",
  },
];

/* =========================================
   KEAHLIAN
========================================= */

const skills = [
  {
    name: "Kepemimpinan Lapangan & Tim",
    desc: "Memimpin 17 pendaki dalam pendakian malam hari dan menjalankan operasional harian Divisi Pemorsian SPPG Cilampeni 03.",
  },
  {
    name: "Koordinasi Event & Vendor",
    desc: "Mengoordinasikan daftar undangan 1.585 pet shop dan seleksi vendor untuk Grand Launching haiPET.",
  },
  {
    name: "Personal Asisten (PA)",
    desc: "Dipercaya menjadi PA guru di setiap lembaga pendidikan dan PA yang mendampingi kebutuhan acara sampai beres.",
  },
  {
    name: "Microsoft Office — Word, Excel, PowerPoint & Mail Merge",
    desc: "Mendalami IF, VLOOKUP, HLOOKUP, COUNTIF, dan rumus administrasi perkantoran lewat pelatihan Software Office di BBPVP Bandung.",
  },
  {
    name: "Administrasi & Penjadwalan",
    desc: "Menyiapkan rundown, kartu panduan MC, dan mencatat pengadaan merchandise untuk peluncuran event haiPET.",
  },
  {
    name: "Komunikasi & Public Speaking",
    desc: "Mengendalikan komunikasi antar kelompok saat memimpin pendakian malam hari dan berkoordinasi dengan tim acara.",
  },
  {
    name: "Pelayanan Pelanggan",
    desc: "Berkomunikasi langsung dengan supplier seafood di lapangan untuk mendata harga dan ketersediaan bahan.",
  },
  {
    name: "Desain Materi Acara",
    desc: "Menyiapkan banner, undangan, dan QR acara untuk Grand Launching haiPET.",
  },
];

/* =========================================
   PENGALAMAN
========================================= */

const experience = [
  {
    time: "Okt 2026 – Sekarang",
    title: "Asisten Operasional",
    org: "PT haiPET Indonesia",
    meta: "Surabaya • Grand Launching haiPET, Hotel Bumi Surabaya, 31 Okt 2026",
    desc: "Tim Peluncuran Event — Desain, Koordinasi & Virtual Assistant (VA): menyiapkan banner, undangan, rundown, kartu panduan MC, dan QR acara; mengoordinasikan daftar undangan 1.585 pet shop; mencatat pengadaan merchandise; menangani pencarian talent dan seleksi vendor; serta dipercaya menjadi virtual assistant (VA) yang mendampingi kebutuhan acara sampai beres.",
  },
  {
    time: "Agustus – November 2026",
    title: "Surveyor Lapangan",
    org: "Restoran Seafood Lady Lada",
    meta: "Paruh Waktu • Atas Instruksi Atasan",
    desc: "Melaksanakan survey lapangan atas instruksi atasan untuk mendata supplier seafood dan memantau harga pasar. Hasil survey dilaporkan ke pimpinan sebagai dasar keputusan pengadaan dan harga.",
  },
  {
    time: "April – Agustus 2026",
    title: "Divisi Pemorsian",
    org: "SPPG Cilampeni 03",
    meta: "Satuan Pelayanan Pemenuhan Gizi, Cilampeni-Katapang",
    desc: "Menjalankan operasional harian dengan menjaga ketepatan porsi, kedisiplinan waktu, dan kelancaran penyaluran — eksekusi yang dapat diandalkan sampai beres, setiap hari.",
  },
  {
    time: "2018 – 2025",
    title: "Pengurus & Personal Asisten (PA) Guru",
    org: "Di Setiap Lembaga Pendidikan",
    meta: "",
    desc: "Di setiap lembaga menjadi bagian kepengurusan dan dipercaya menjadi PA guru dalam setiap urusan — menerima amanah langsung dan menuntaskannya sampai beres.",
  },
];

/* =========================================
   PENDIDIKAN
========================================= */

const education = [
  {
    name: "PPTQ Al Itqon Jombang",
    period: "2024–2026",
    note: "Wisuda Hafidz 30 Juz",
  },
  {
    name: "Darr Al Furqon Kudus",
    period: "2022–2024",
    note: "Setara SMA",
  },
  {
    name: "Ma'had Baitul Arqom Al Islami",
    period: "2016–2022",
    note: "Setara SMP",
  },
];

/* =========================================
   PRESTASI
========================================= */

const achievements = [
  {
    title: "Hafalan Al-Qur'an 30 Juz",
    detail: "PPTQ Al Itqon Jombang, 2025",
  },
  {
    title: "Santri Terajin Tahun 2025",
    detail: "PPTQ Al Itqon Jombang",
  },
  {
    title: "Munaqosah Hafalan Al-Qur'an",
    detail: "Ma'had Baitul Arqom Al-Islami",
  },
];

/* =========================================
   KEGIATAN & PELATIHAN
========================================= */

const activities = [
  {
    title: "Peserta Pelatihan Software Office Tingkat Lanjut",
    org: "BBPVP Bandung — 28 Okt – 25 Nov 2026 • Pelatihan",
    desc: "Mendalami Word, Excel, PowerPoint & Mail Merge tingkat dasar dan lanjut: IF, VLOOKUP, HLOOKUP, COUNTIF, dan rumus administrasi perkantoran.",
  },
  {
    title: "Penanggung Jawab & Leader Rombongan",
    org: "Tektok Gunung Sangar — Oktober 2026 • Kegiatan Kepemimpinan",
    desc: "Memimpin 17 pendaki dalam dua kelompok saat pendakian malam hari: menyusun panduan, menetapkan formasi leader–middle–sweeper, membagi tim medis & P3K, dan mengendalikan komunikasi antar kelompok. Kendali penuh dari berangkat sampai pulang.",
  },
];

/* =========================================
   ORGANISASI
========================================= */

const organization = {
  title: "Jejak Vertical Community",
  desc: "Panjat tebing — aktif memimpin rombongan di Burangrang, Cikuray, Malabar, Puntang & Sangar.",
};

/* =========================================
   TESTIMONI
========================================= */

const testimonials = [
  {
    quote:
      '"Dari awal sampai akhir berkesan. Solid, care, ilmu, pengalaman."',
    name: "Nunuyy",
    detail: "Kelompok Netral, Tektok Gunung Sangar",
  },
  {
    quote: '"Semuanya sudah bagus dan tersusun secara matang."',
    name: "Peserta",
    detail: "Kelompok Pengen Banyak Istirahat",
  },
];

/* =========================================
   KONTAK
========================================= */

const contactItems = [
  {
    label: "WhatsApp",
    value: "0814-5914-8443",
    href: profile.links.whatsapp,
    icon: MessageCircle,
  },
  {
    label: "Portofolio",
    value: "s.id/Munnnn",
    href: profile.links.portfolio,
    icon: Globe,
  },
  {
    label: "Domisili",
    value: "Bandung",
    href: null,
    icon: MapPin,
  },
  {
    label: "Posisi Saat Ini",
    value: "Asisten Operasional, PT haiPET Indonesia",
    href: null,
    icon: Briefcase,
  },
];

/* =========================================
   UTILITIES
========================================= */

function cx(...classes) {
  return classes.filter(Boolean).join(" ");
}

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    if (typeof window === "undefined") {
      return initialValue;
    }

    try {
      const stored = localStorage.getItem(key);

      return stored !== null
        ? JSON.parse(stored)
        : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        key,
        JSON.stringify(value)
      );
    } catch {
      // Ignore storage errors
    }
  }, [key, value]);

  return [value, setValue];
}

/* =========================================
   REVEAL — animasi muncul saat scroll
========================================= */

function Reveal({ children, delay = 0, className }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* =========================================
   BADGE
========================================= */

function Badge({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border border-gold/30 bg-gold-cream px-3 py-1 text-xs text-gold-dark shadow-sm dark:border-gold/30 dark:bg-gold/10 dark:text-gold-bright">
      {children}
    </span>
  );
}

/* =========================================
   SECTION TITLE
========================================= */

function SectionTitle({ icon: Icon, title, subtitle }) {
  return (
    <div className="mb-6 flex items-start gap-3">
      <div className="mt-1 rounded-2xl border border-zinc-200/60 bg-white/60 p-2 shadow-sm backdrop-blur dark:border-zinc-700/60 dark:bg-zinc-900/40">
        <Icon className="h-5 w-5 text-gold dark:text-gold-bright" />
      </div>

      <div>
        <h2 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          {title}
        </h2>

        {subtitle && (
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}

/* =========================================
   MODAL
========================================= */

function Modal({ open, onClose, eyebrow, title, children }) {
  useEffect(() => {
    if (!open) return;

    const onEsc = (event) => {
      if (event.key === "Escape") {
        onClose?.();
      }
    };

    window.addEventListener("keydown", onEsc);

    return () => window.removeEventListener("keydown", onEsc);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            className="fixed inset-x-0 top-10 z-50 mx-auto w-[min(920px,92vw)] overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
            initial={{
              opacity: 0,
              y: 30,
              scale: 0.98,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 20,
              scale: 0.98,
            }}
          >
            <div className="flex items-center justify-between border-b border-zinc-200/60 px-6 py-4 dark:border-zinc-800/70">
              <div className="min-w-0">
                {eyebrow && (
                  <p className="text-xs font-medium tracking-wide text-gold">
                    {eyebrow}
                  </p>
                )}

                <h3 className="truncate text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                  <span className="bg-gradient-to-r from-gold to-gold-bright bg-clip-text text-transparent">
                    {title}
                  </span>
                </h3>
              </div>

              <button
                onClick={onClose}
                className="rounded-2xl border border-zinc-200/60 bg-white/70 p-2 text-zinc-700 shadow-sm hover:bg-white dark:border-zinc-800/60 dark:bg-zinc-900/50 dark:text-zinc-200"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="max-h-[78vh] overflow-auto px-6 py-6">
              {children}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

/* =========================================
   COMMAND PALETTE
========================================= */

function CommandPalette({ open, onClose, actions }) {
  const inputRef = useRef(null);

  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) return;

    setQuery("");

    const timeout = setTimeout(() => {
      inputRef.current?.focus();
    }, 50);

    return () => clearTimeout(timeout);
  }, [open]);

  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase();

    if (!search) return actions;

    return actions.filter(
      (action) =>
        action.label.toLowerCase().includes(search) ||
        action.hint?.toLowerCase().includes(search)
    );
  }, [query, actions]);

  return (
    <Modal
      open={open}
      onClose={onClose}
      eyebrow="Navigasi Cepat"
      title="Command Palette"
    >
      <div className="flex items-center gap-2 rounded-2xl border border-zinc-200 bg-zinc-50 px-3 py-2 dark:border-zinc-800 dark:bg-zinc-900/40">
        <Search className="h-4 w-4 text-zinc-500" />

        <input
          ref={inputRef}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Ketik perintah…"
          className="w-full bg-transparent text-sm text-zinc-900 outline-none placeholder:text-zinc-500 dark:text-zinc-50"
        />

        <Badge>Esc</Badge>
      </div>

      <div className="mt-4 space-y-2">
        {filtered.map((action) => (
          <button
            key={action.label}
            onClick={() => {
              action.onSelect?.();
              onClose?.();
            }}
            className="group flex w-full items-center justify-between rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-left shadow-sm hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:bg-zinc-900/40"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-zinc-900 dark:text-zinc-50">
                  {action.label}
                </span>

                {action.hint && (
                  <span className="truncate text-xs text-zinc-500 dark:text-zinc-400">
                    {action.hint}
                  </span>
                )}
              </div>
            </div>

            <ArrowRight className="h-4 w-4 text-zinc-400 opacity-0 transition group-hover:opacity-100" />
          </button>
        ))}

        {filtered.length === 0 && (
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Tidak ada hasil
          </p>
        )}
      </div>
    </Modal>
  );
}

/* =========================================
   MAIN APP
========================================= */

export default function App() {
  const [dark, setDark] = useLocalStorage("darkMode", true);

  const [paletteOpen, setPaletteOpen] = useState(false);

  const [photoSrc, setPhotoSrc] = useState(null);

  /* =====================================
     THEME
  ===================================== */

  useEffect(() => {
    const root = document.documentElement;

    if (dark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [dark]);

  /* =====================================
     KEYBOARD SHORTCUT
  ===================================== */

  useEffect(() => {
    const onKeyDown = (event) => {
      const isK = event.key?.toLowerCase() === "k";

      if ((event.ctrlKey || event.metaKey) && isK) {
        event.preventDefault();
        setPaletteOpen(true);
      }

      if (event.key === "Escape") {
        setPhotoSrc(null);
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  /* =====================================
     COMMAND ACTIONS
  ===================================== */

  const actions = useMemo(
    () => [
      {
        label: "Go to Pengalaman",
        hint: "Scroll ke bagian pengalaman",
        onSelect: () =>
          document
            .getElementById("pengalaman")
            ?.scrollIntoView({ behavior: "smooth" }),
      },
      {
        label: "Go to Pendidikan",
        hint: "Scroll ke bagian pendidikan",
        onSelect: () =>
          document
            .getElementById("pendidikan")
            ?.scrollIntoView({ behavior: "smooth" }),
      },
      {
        label: "Chat WhatsApp",
        hint: "0814-5914-8443",
        onSelect: () =>
          window.open(profile.links.whatsapp, "_blank", "noopener,noreferrer"),
      },
      {
        label: dark ? "Switch to Light Mode" : "Switch to Dark Mode",
        hint: "Ganti tema",
        onSelect: () => setDark((value) => !value),
      },
    ],
    [dark, setDark]
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF8E1] via-white to-white text-zinc-900 dark:from-[#141418] dark:via-[#141418] dark:to-[#141418] dark:text-zinc-100">
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        actions={actions}
      />

      {/* TOP GRADIENT */}

      <div className="pointer-events-none fixed inset-x-0 top-0 h-56 bg-gradient-to-b from-gold-cream/70 to-transparent blur-2xl dark:from-[#221A0C]" />

      {/* =====================================
          NAVIGATION
      ===================================== */}

      <header className="sticky top-0 z-30 border-b border-gold/20 bg-[#FFF8E1]/70 backdrop-blur dark:border-gold/20 dark:bg-[#141418]/70">
        <div className="mx-auto flex w-[min(1100px,92vw)] items-center justify-between py-3">
          <div className="flex min-w-0 items-center gap-3">
            <button
              onClick={() => setPhotoSrc(profilePhoto)}
              className="h-10 w-10 shrink-0 overflow-hidden rounded-2xl border border-gold-light shadow-[0_4px_16px_rgba(191,143,0,0.35)] focus:outline-none"
              aria-label="Open profile photo"
            >
              <img
                src={profilePhoto}
                alt="Mohamad Sirojul Munir"
                className="h-full w-full scale-150 cursor-zoom-in object-cover"
                style={{ objectPosition: "center 30%" }}
              />
            </button>

            <div className="min-w-0 leading-tight">
              <p className="text-sm font-semibold">{profile.name}</p>

              <p className="truncate text-xs text-zinc-600 dark:text-zinc-400">
                Asisten Lapangan • PA Pimpinan • Supervisor
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setPaletteOpen(true)}
              className="hidden items-center gap-2 rounded-2xl border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-700 shadow-sm hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-200 md:flex"
            >
              <Search className="h-4 w-4" />
              Command
              <Badge>Ctrl/⌘ K</Badge>
            </button>

            <button
              onClick={() => setDark((value) => !value)}
              className="rounded-2xl border border-zinc-200 bg-white p-2 text-zinc-700 shadow-sm hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-200"
              aria-label="Toggle theme"
              title="Toggle theme"
            >
              {dark ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* =====================================
          HERO SECTION
      ===================================== */}

      <main className="mx-auto w-[min(1100px,92vw)] pb-20 pt-10">
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="grid gap-6 md:grid-cols-[1.2fr_.8fr]"
        >
          {/* LEFT SIDE */}

          <div className="rounded-3xl border border-gold/30 bg-white/80 p-7 shadow-sm backdrop-blur dark:border-gold/20 dark:bg-[#1c1c21]/80">
            <div className="flex flex-wrap items-center gap-2">
              <Badge>
                <MapPin className="mr-1 h-3.5 w-3.5" />
                {profile.location}
              </Badge>

              <Badge>Asisten Lapangan</Badge>

              <Badge>PA Pimpinan</Badge>

              <Badge>Supervisor</Badge>
            </div>

            <h1 className="mt-4 text-3xl font-medium tracking-tight md:text-4xl">
              Orang yang{" "}
              <span className="font-semibold text-gold dark:text-gold-bright">
                memegang lapangan
              </span>{" "}
              saat pimpinan tidak ada.
            </h1>

            <div className="mt-4 rounded-2xl border border-gold/40 bg-gold-cream/80 px-4 py-3 text-center shadow-sm dark:border-gold/30 dark:bg-gold/15">
              <p className="text-base font-bold text-gold-dark dark:text-gold-bright md:text-lg">
                3 years experience as a personal assistant during boarding school
              </p>
            </div>

            <div className="mt-4">
              <p className="text-sm font-semibold text-gold-dark dark:text-gold-bright">
                {profile.role}
              </p>

              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                {profile.position}
              </p>
            </div>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-700 dark:text-zinc-300">
              {profile.summary}
            </p>

            {/* FOCUS CARDS */}

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {focusItems.map((item) => (
                <div
                  key={item.key}
                  className="rounded-2xl border border-zinc-200 bg-white/70 p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/20"
                >
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {item.key}
                  </p>

                  <p className="mt-2 text-sm font-semibold">{item.value}</p>
                </div>
              ))}
            </div>

            {/* STATS */}

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-gold/20 bg-gold-cream/60 p-4 text-center shadow-sm dark:border-gold/20 dark:bg-gold/10"
                >
                  <p className="text-2xl font-bold text-gold-dark dark:text-gold-bright">
                    {stat.value}
                  </p>

                  <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-3 text-xs italic text-zinc-500 dark:text-zinc-400">
              {statsNote}
            </p>

            {/* CONTACT STATEMENT / CTA */}

            <section className="mt-6">
              <div className="rounded-3xl border border-gold/30 bg-gradient-to-br from-gold-cream to-white px-8 py-16 shadow-sm dark:border-gold/20 dark:from-[#1c1c21] dark:to-[#141418]">
                <motion.h2
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  viewport={{ once: true }}
                  className="bg-gradient-to-r from-gold to-gold-bright bg-clip-text pb-4 text-[clamp(2rem,5vw,4rem)] font-extrabold leading-[0.95] tracking-tight text-transparent"
                >
                  Satu janji saya:
                  <br />
                  lapangan tetap beres saat pimpinan tidak ada.
                </motion.h2>

                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="mt-4 h-1 w-32 origin-left rounded-full bg-gradient-to-r from-gold to-gold-bright"
                />

                <p className="mt-6 max-w-3xl text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
                  Menerjemahkan arahan menjadi rencana kerja,{" "}
                  <span className="font-semibold text-zinc-900 dark:text-zinc-50">
                    memimpin tim, dan mengeksekusi sampai beres
                  </span>{" "}
                  — tanpa perlu diawasi.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-2">
                  <a
                    href={profile.links.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-2xl bg-gold px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-gold-deep"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Chat WhatsApp
                    <ArrowRight className="h-4 w-4" />
                  </a>

                  <a
                    href={profile.links.cv}
                    download="CV-Mohamad-Sirojul-Munir.pdf"
                    className="inline-flex items-center gap-2 rounded-2xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-800 shadow-sm hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-100"
                  >
                    <Download className="h-4 w-4" />
                    Unduh CV
                  </a>
                </div>
              </div>
            </section>
          </div>

          {/* =====================================
              RIGHT SIDE PROFILE & SKILLS
          ===================================== */}

          <div className="rounded-3xl border border-gold/30 bg-gold-cream/60 p-7 shadow-sm backdrop-blur dark:border-gold/20 dark:bg-[#1c1c21]/70">
            {/* PROFILE PHOTO */}

            <div className="mb-6 flex items-center gap-4">
              <button
                onClick={() => setPhotoSrc(profilePhoto)}
                className="h-24 w-24 shrink-0 overflow-hidden rounded-3xl border-2 border-gold-light shadow-[0_10px_35px_rgba(191,143,0,0.35)] focus:outline-none"
                aria-label="Open profile photo"
              >
                <img
                  src={profilePhoto}
                  alt="Mohamad Sirojul Munir"
                  className="h-full w-full cursor-zoom-in object-cover"
                  style={{ objectPosition: "center 25%" }}
                />
              </button>

              <div className="min-w-0">
                <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                  {profile.name}
                </p>

                <p className="mt-1 text-xs text-gold-dark dark:text-gold-bright">
                  Asisten Lapangan • PA Pimpinan • Supervisor
                </p>

                <p className="mt-1 text-xs text-zinc-500">
                  {profile.position}
                </p>
              </div>
            </div>

            <SectionTitle
              icon={CheckCircle2}
              title="Keahlian"
              subtitle="Bukti lapangan, bukan sekadar daftar"
            />

            <div className="space-y-4">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="rounded-2xl border border-zinc-200 bg-white/70 p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/20"
                >
                  <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                    {skill.name}
                  </p>

                  <p className="mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                    {skill.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* =====================================
            PENGALAMAN
        ===================================== */}

        <Reveal>
          <section id="pengalaman" className="mt-12 scroll-mt-24">
            <SectionTitle
              icon={Briefcase}
              title="Pengalaman"
              subtitle="Asisten lapangan, PA pimpinan, dan supervisor — eksekusi sampai beres"
            />

            <div className="rounded-3xl border border-gold/20 bg-gold-cream/50 p-6 shadow-sm backdrop-blur dark:border-gold/20 dark:bg-[#1c1c21]/70">
              <div className="space-y-8">
                {experience.map((item, index) => (
                  <motion.div
                    key={`${item.org}-${index}`}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                    className="relative pl-6"
                  >
                    {/* TIMELINE LINE */}

                    <div className="absolute left-0 top-1 h-full w-px bg-gold/30 dark:bg-zinc-700/60" />

                    {/* TIMELINE DOT */}

                    <div className="absolute left-[-5px] top-1 h-3 w-3 rounded-full bg-gold shadow-sm" />

                    {/* DATE */}

                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      {item.time}
                    </p>

                    {/* JOB TITLE */}

                    <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                      {item.title}
                    </p>

                    {/* COMPANY */}

                    <p className="text-sm text-gold-dark dark:text-gold-bright">
                      {item.org}
                    </p>

                    {/* META */}

                    {item.meta && (
                      <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                        {item.meta}
                      </p>
                    )}

                    {/* DESCRIPTION */}

                    <p className="mt-3 text-sm leading-7 text-zinc-700 dark:text-zinc-300">
                      {item.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        </Reveal>

        {/* =====================================
            PENDIDIKAN
        ===================================== */}

        <Reveal>
          <section id="pendidikan" className="mt-12 scroll-mt-24">
            <SectionTitle
              icon={GraduationCap}
              title="Pendidikan"
              subtitle="Tiga lembaga, satu amanah yang sama di setiap tempat"
            />

            <div className="grid gap-4 md:grid-cols-3">
              {education.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="group rounded-3xl border border-gold/20 bg-gold-cream/50 p-6 shadow-sm backdrop-blur transition dark:border-gold/20 dark:bg-[#1c1c21]/80"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        {item.period}
                      </p>

                      <h3 className="mt-1 text-lg font-semibold text-zinc-900 transition group-hover:text-gold dark:text-zinc-50 dark:group-hover:text-gold-bright">
                        {item.name}
                      </h3>
                    </div>

                    <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-zinc-400 opacity-0 transition group-hover:opacity-100" />
                  </div>

                  <p className="mt-2 text-sm text-gold-dark dark:text-gold-bright">
                    {item.note}
                  </p>
                </motion.div>
              ))}
            </div>
          </section>
        </Reveal>

        {/* =====================================
            PRESTASI
        ===================================== */}

        <Reveal>
          <section className="mt-14">
            <SectionTitle
              icon={Award}
              title="Prestasi"
              subtitle="Pencapaian yang tercatat di lembaga"
            />

            <div className="rounded-3xl border border-gold/20 bg-gold-cream/50 p-6 shadow-sm backdrop-blur dark:border-gold/20 dark:bg-zinc-900/30">
              <ul className="space-y-4">
                {achievements.map((item, index) => (
                  <motion.li
                    key={item.title}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                    className="group flex flex-col gap-1 rounded-2xl border border-gold/20 bg-white/70 px-4 py-3 shadow-sm dark:border-zinc-800 dark:bg-zinc-950"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-zinc-900 transition group-hover:text-gold dark:text-zinc-50 dark:group-hover:text-gold-bright">
                        {item.title}
                      </p>

                      <span className="text-xs font-medium text-gold-dark dark:text-gold-bright">
                        {item.detail}
                      </span>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </div>
          </section>
        </Reveal>

        {/* =====================================
            KEGIATAN & PELATIHAN
        ===================================== */}

        <Reveal>
          <section className="mt-14">
            <SectionTitle
              icon={Mountain}
              title="Kegiatan & Pelatihan"
              subtitle="Latihan dan kepemimpinan di lapangan"
            />

            <div className="grid gap-4 md:grid-cols-2">
              {activities.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="group rounded-3xl border border-gold/20 bg-gold-cream/50 p-6 shadow-sm backdrop-blur dark:border-gold/20 dark:bg-[#1c1c21]/80"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="text-lg font-semibold text-zinc-900 transition group-hover:text-gold dark:text-zinc-50 dark:group-hover:text-gold-bright">
                        {item.title}
                      </h3>

                      <p className="mt-1 text-xs text-gold-dark dark:text-gold-bright">
                        {item.org}
                      </p>
                    </div>

                    <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-zinc-400 opacity-0 transition group-hover:opacity-100" />
                  </div>

                  <p className="mt-3 text-sm leading-7 text-zinc-700 dark:text-zinc-300">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </section>
        </Reveal>

        {/* =====================================
            ORGANISASI
        ===================================== */}

        <Reveal>
          <section className="mt-14">
            <SectionTitle
              icon={Users}
              title="Organisasi"
              subtitle="Komunitas pendakian dan panjat tebing"
            />

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="group rounded-3xl border border-gold/20 bg-gold-cream/50 p-6 shadow-sm backdrop-blur dark:border-gold/20 dark:bg-[#1c1c21]/80"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold text-zinc-900 transition group-hover:text-gold dark:text-zinc-50 dark:group-hover:text-gold-bright">
                    {organization.title}
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-zinc-700 dark:text-zinc-300">
                    {organization.desc}
                  </p>
                </div>

                <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-zinc-400 opacity-0 transition group-hover:opacity-100" />
              </div>
            </motion.div>
          </section>
        </Reveal>

        {/* =====================================
            TESTIMONI
        ===================================== */}

        <Reveal>
          <section className="mt-14">
            <SectionTitle
              icon={MessageSquareQuote}
              title="Testimoni"
              subtitle="Kata mereka setelah pendakian bersama"
            />

            <div className="grid gap-4 md:grid-cols-2">
              {testimonials.map((item, index) => (
                <motion.figure
                  key={item.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="group rounded-3xl border border-gold/20 bg-gold-cream/50 p-6 shadow-sm backdrop-blur dark:border-gold/20 dark:bg-[#1c1c21]/80"
                >
                  <blockquote className="text-base italic leading-relaxed text-zinc-700 dark:text-zinc-300">
                    {item.quote}
                  </blockquote>

                  <figcaption className="mt-4">
                    <p className="text-sm font-semibold text-gold-dark dark:text-gold-bright">
                      {item.name}
                    </p>

                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      {item.detail}
                    </p>
                  </figcaption>
                </motion.figure>
              ))}
            </div>
          </section>
        </Reveal>

        {/* =====================================
            KONTAK
        ===================================== */}

        <Reveal>
          <section id="kontak" className="mt-14 scroll-mt-24">
            <SectionTitle
              icon={MessageCircle}
              title="Kontak"
              subtitle="Hubungi saya untuk kerja sama"
            />

            <div className="grid gap-4 sm:grid-cols-2">
              {contactItems.map((item, index) => {
                const Icon = item.icon;
                const inner = (
                  <>
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4 text-gold dark:text-gold-bright" />
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        {item.label}
                      </p>
                    </div>

                    <p className="mt-2 text-sm font-semibold text-zinc-900 transition group-hover:text-gold dark:text-zinc-50 dark:group-hover:text-gold-bright">
                      {item.value}
                    </p>
                  </>
                );

                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                    className="group rounded-3xl border border-gold/20 bg-gold-cream/50 p-6 shadow-sm backdrop-blur dark:border-gold/20 dark:bg-[#1c1c21]/80"
                  >
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {inner}
                      </a>
                    ) : (
                      inner
                    )}
                  </motion.div>
                );
              })}
            </div>
          </section>
        </Reveal>

        {/* =====================================
            FOOTER
        ===================================== */}

        <footer className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-zinc-200/60 py-8 text-xs text-zinc-500 dark:border-zinc-800/70 dark:text-zinc-400 md:flex-row">
          <p>© 2026 {profile.name}.</p>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setPaletteOpen(true)}
              className="inline-flex items-center gap-2 rounded-2xl border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-700 shadow-sm hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-200"
            >
              <Search className="h-4 w-4" />
              Command
            </button>

            <a
              href={profile.links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-2xl border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-700 shadow-sm hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-200"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
        </footer>
      </main>

      {/* =====================================
          PROFILE PHOTO MODAL
      ===================================== */}

      <AnimatePresence>
        {photoSrc && (
          <>
            {/* OVERLAY */}

            <motion.div
              className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPhotoSrc(null)}
            />

            {/* PHOTO PREVIEW */}

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Profile photo preview"
              className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center p-6"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
            >
              <img
                src={photoSrc}
                alt="Mohamad Sirojul Munir profile"
                className="max-h-[90vh] max-w-[90vw] rounded-3xl object-contain shadow-2xl"
              />

              <button
                onClick={() => setPhotoSrc(null)}
                className="pointer-events-auto absolute right-6 top-6 rounded-full bg-black/60 p-2 text-white"
                aria-label="Close photo preview"
              >
                <X className="h-5 w-5" />
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
