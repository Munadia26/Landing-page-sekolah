import { motion } from "framer-motion";
import { Calendar, ArrowRight } from "lucide-react";

const news = [
  {
    date: "15 Feb 2026",
    title: "PPDB 2026/2027 Resmi Dibuka",
    desc: "Pendaftaran Peserta Didik Baru tahun ajaran 2026/2027 telah resmi dibuka. Segera daftarkan putra-putri Anda.",
    tag: "Pengumuman",
  },
  {
    date: "10 Feb 2026",
    title: "Juara 1 Olimpiade Sains Nasional",
    desc: "Siswa SMA Nusantara berhasil meraih medali emas di ajang Olimpiade Sains Nasional bidang Fisika.",
    tag: "Prestasi",
  },
  {
    date: "05 Feb 2026",
    title: "Kunjungan Industri ke PT Teknologi Indonesia",
    desc: "Siswa kelas XI mengikuti kunjungan industri untuk mengenal dunia kerja di bidang teknologi.",
    tag: "Kegiatan",
  },
  {
    date: "01 Feb 2026",
    title: "Workshop Literasi Digital",
    desc: "Workshop literasi digital bersama praktisi IT nasional untuk meningkatkan kompetensi digital siswa.",
    tag: "Edukasi",
  },
];

const NewsSection = () => {
  return (
    <section className="section-padding bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-12"
        >
          <div>
            <span className="text-sm font-semibold text-accent uppercase tracking-wider">Berita & Informasi</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-3 mb-2">
              Berita Terkini
            </h2>
            <p className="text-muted-foreground max-w-lg">
              Informasi terbaru seputar kegiatan dan prestasi SMA Nusantara.
            </p>
          </div>
          <a href="#" className="mt-4 md:mt-0 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline">
            Lihat Semua Berita <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {news.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card p-6 group cursor-pointer"
            >
              <span className="inline-block text-xs font-semibold text-accent bg-accent/10 px-3 py-1 rounded-full mb-3">
                {item.tag}
              </span>
              <h3 className="font-display text-base font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">{item.desc}</p>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Calendar className="w-3.5 h-3.5" />
                {item.date}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
