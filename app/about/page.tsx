"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import LiquidGlassNav from "@/components/ui/LiquidGlassNav";

// Components for sections
const SectionTitle = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <motion.h2
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className={`text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-white to-blue-400 mb-8 ${className}`}
  >
    {children}
  </motion.h2>
);

const Card = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors duration-300"
  >
    {children}
  </motion.div>
);

export default function AboutPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <main ref={containerRef} className="relative w-full min-h-screen bg-[#0a0a0f] overflow-hidden text-white selection:bg-purple-500/30">
      <LiquidGlassNav />

      {/* Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <motion.div style={{ y: backgroundY }} className="absolute inset-0">
           <div className="absolute top-0 left-0 w-full h-full bg-[url('/assets/noise.png')] opacity-[0.03] bg-repeat mix-blend-overlay" />
           <div className="absolute top-[-10%] right-[-10%] w-[800px] h-[800px] bg-purple-900/10 rounded-full blur-[120px]" />
           <div className="absolute bottom-[-10%] left-[-10%] w-[800px] h-[800px] bg-blue-900/10 rounded-full blur-[120px]" />
        </motion.div>
      </div>

      <div className="relative z-10 container mx-auto px-6 py-32 md:py-40 max-w-7xl">

        {/* Hero Section */}
        <section className="mb-32 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="mb-6 relative"
          >
            <div className="absolute inset-0 blur-2xl bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full transform scale-150" />
            <h1 className="relative text-6xl md:text-8xl font-bold tracking-tighter text-white mb-6">
              About <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Edufest</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-lg md:text-xl text-white/60 max-w-3xl leading-relaxed"
          >
            Edufest adalah acara tahunan yang merayakan kreativitas, inovasi, dan semangat belajar.
            Sebuah wadah di mana ide-ide futuristik bertemu dengan kolaborasi nyata untuk membangun masa depan pendidikan yang lebih baik.
          </motion.p>
        </section>

        {/* Filosofi Section */}
        <section className="mb-32 grid md:grid-cols-2 gap-12 items-center">
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative aspect-square md:aspect-auto md:h-[500px] rounded-3xl overflow-hidden bg-gradient-to-br from-white/5 to-transparent border border-white/10 flex items-center justify-center group"
            >
                 {/* Placeholder for Logo/Visual - using CSS shapes for now */}
                 <div className="relative w-48 h-48 md:w-64 md:h-64">
                    <div className="absolute inset-0 border-2 border-white/20 rounded-full animate-[spin_10s_linear_infinite]" />
                    <div className="absolute inset-4 border-2 border-dashed border-white/30 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-4xl font-bold tracking-widest text-white/80">EDU</span>
                    </div>
                 </div>
                 <div className="absolute inset-0 bg-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>

            <div>
                <SectionTitle>Filosofi & Makna</SectionTitle>
                <div className="space-y-6 text-white/70">
                    <p>
                        Nama <strong>"Edufest"</strong> diambil dari gabungan kata <em>Education</em> dan <em>Festival</em>,
                        mencerminkan perpaduan antara keseriusan akademis dengan kemeriahan perayaan.
                    </p>
                    <p>
                        Tema tahun ini, <strong>"Igloo / Winter"</strong>, melambangkan ketahanan dan kehangatan di tengah dinginnya tantangan.
                        Seperti struktur Igloo yang kokoh tersusun dari balok-balok es, kami percaya bahwa persatuan yang kuat
                        dapat membangun perlindungan dan karya yang indah.
                    </p>
                    <p>
                        Warna dominan <strong>Biru & Ungu</strong> merepresentasikan kedalaman ilmu pengetahuan, kebijaksanaan,
                        serta misteri masa depan yang siap untuk kita jelajahi bersama.
                    </p>
                </div>
            </div>
        </section>

        {/* Visi Misi Section */}
        <section className="mb-32">
            <div className="text-center mb-16">
                <SectionTitle>Visi & Misi</SectionTitle>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                <Card delay={0.1}>
                    <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center mb-6 text-blue-400">
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                    </div>
                    <h3 className="text-xl font-bold mb-4 text-white">Visi Kami</h3>
                    <p className="text-white/60 leading-relaxed">
                        Menjadi platform terdepan yang menginspirasi generasi muda untuk terus berinovasi,
                        berkolaborasi, dan berkontribusi positif bagi masyarakat melalui pendidikan dan seni.
                    </p>
                </Card>

                <Card delay={0.2}>
                    <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center mb-6 text-purple-400">
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                        </svg>
                    </div>
                    <h3 className="text-xl font-bold mb-4 text-white">Misi: Inovasi</h3>
                    <p className="text-white/60 leading-relaxed">
                        Menyediakan ruang eksperimen kreatif yang mendorong peserta untuk berpikir *out of the box*
                        dan menciptakan solusi baru untuk tantangan masa kini.
                    </p>
                </Card>

                <Card delay={0.3}>
                     <div className="w-12 h-12 rounded-full bg-pink-500/20 flex items-center justify-center mb-6 text-pink-400">
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                    </div>
                    <h3 className="text-xl font-bold mb-4 text-white">Misi: Kolaborasi</h3>
                    <p className="text-white/60 leading-relaxed">
                        Mempererat tali persaudaraan antar pelajar, pendidik, dan komunitas melalui
                        kegiatan yang menekankan pada kerja sama tim dan saling mendukung.
                    </p>
                </Card>
            </div>
        </section>

        {/* Sejarah Singkat Section */}
        <section className="mb-20">
            <div className="relative rounded-3xl overflow-hidden bg-white/5 border border-white/10 p-8 md:p-12">
                 {/* Decorative background */}
                 <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-purple-500/10 to-transparent rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />

                 <div className="relative z-10 grid md:grid-cols-2 gap-12">
                    <div>
                        <SectionTitle>Sejarah Singkat</SectionTitle>
                        <div className="space-y-4 text-white/70">
                            <p>
                                Perjalanan Edufest dimulai dari sebuah inisiatif kecil di tahun 2017.
                                Awalnya hanya berupa kegiatan pentas seni internal sekolah, namun semangat yang besar dari para siswa
                                berhasil menyulapnya menjadi acara yang dinanti-nanti setiap tahunnya.
                            </p>
                            <p>
                                Dari tahun ke tahun, Edufest terus berevolusi. Kami belajar dari setiap gelaran,
                                menghadapi berbagai tantangan, mulai dari keterbatasan dana hingga adaptasi di masa pandemi.
                                Namun, semangat "Anagata" (masa depan) yang kami usung di tahun 2020 menjadi titik balik
                                untuk terus menatap ke depan.
                            </p>
                        </div>
                    </div>
                    <div className="flex flex-col justify-center space-y-6">
                        <div className="p-6 rounded-xl bg-black/20 border border-white/5">
                            <h4 className="text-2xl font-bold text-white mb-2">8+ Tahun</h4>
                            <p className="text-sm text-white/50">Konsistensi berkarya sejak 2017</p>
                        </div>
                        <div className="p-6 rounded-xl bg-black/20 border border-white/5">
                            <h4 className="text-2xl font-bold text-white mb-2">5000+ Peserta</h4>
                            <p className="text-sm text-white/50">Akumulasi partisipan dan audiens</p>
                        </div>
                        <div className="p-6 rounded-xl bg-black/20 border border-white/5">
                            <h4 className="text-2xl font-bold text-white mb-2">Tak Terhitung</h4>
                            <p className="text-sm text-white/50">Kenangan dan persahabatan yang terjalin</p>
                        </div>
                    </div>
                 </div>
            </div>
        </section>

      </div>
    </main>
  );
}
