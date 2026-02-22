import { useState } from "react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";

const CATEGORIES = ["Semua", "Olahraga", "Seni & Budaya", "Akademik", "Sosial"] as const;
type Category = (typeof CATEGORIES)[number];

const photos: { src: string; title: string; category: Exclude<Category, "Semua"> }[] = [
  { src: gallery1, title: "Olahraga & Sepak Bola",      category: "Olahraga" },
  { src: gallery2, title: "Pentas Seni Budaya",          category: "Seni & Budaya" },
  { src: gallery3, title: "Wisuda Kelulusan",            category: "Akademik" },
  { src: gallery4, title: "Lab Komputer & Robotik",      category: "Akademik" },
  { src: gallery5, title: "Upacara Bendera",             category: "Sosial" },
  { src: gallery6, title: "Kegiatan Lingkungan",         category: "Sosial" },
];

const categoryColors: Record<Exclude<Category, "Semua">, string> = {
  "Olahraga":    "bg-emerald-500/90",
  "Seni & Budaya": "bg-violet-500/90",
  "Akademik":    "bg-sky-500/90",
  "Sosial":      "bg-amber-500/90",
};

const GallerySection = () => {
  const [activeCategory, setActiveCategory] = useState<Category>("Semua");
  const [selected, setSelected] = useState<number | null>(null);

  const filtered =
    activeCategory === "Semua"
      ? photos
      : photos.filter((p) => p.category === activeCategory);

  // Navigate lightbox within filtered set
  const handleNav = (dir: 1 | -1, e: React.MouseEvent) => {
    e.stopPropagation();
    if (selected === null) return;
    setSelected((prev) =>
      prev === null ? null : (prev + dir + filtered.length) % filtered.length
    );
  };

  return (
    <section id="galeri" className="py-2 md:py-5 section-padding bg-background">
      <div className="max-w-7xl mx-auto">

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.55 }}
          className="text-center mb-10"
        >
          <span className="text-sm font-semibold text-accent uppercase tracking-widest">Galeri</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
            Kegiatan Sekolah
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Dokumentasi berbagai kegiatan dan momen berharga di SMA Nusantara.
          </p>
        </motion.div>

        {/* ── Category Filter Tabs ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          <LayoutGroup>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => { setActiveCategory(cat); setSelected(null); }}
                className={`relative px-5 py-2 rounded-full text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent
                  ${activeCategory === cat
                    ? "text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                  }`}
              >
                {/* Animated pill background */}
                {activeCategory === cat && (
                  <motion.span
                    layoutId="categoryPill"
                    className="absolute inset-0 rounded-full bg-primary"
                    transition={{ type: "spring", stiffness: 380, damping: 34 }}
                  />
                )}
                {/* Idle background */}
                {activeCategory !== cat && (
                  <span className="absolute inset-0 rounded-full bg-muted/60 hover:bg-muted transition-colors" />
                )}
                <span className="relative z-10">{cat}</span>

                {/* Photo count badge */}
                <span
                  className={`relative z-10 ml-1.5 text-xs px-1.5 py-0.5 rounded-full font-bold
                    ${activeCategory === cat
                      ? "bg-white/20 text-primary-foreground"
                      : "bg-muted-foreground/15 text-muted-foreground"
                    }`}
                >
                  {cat === "Semua" ? photos.length : photos.filter((p) => p.category === cat).length}
                </span>
              </button>
            ))}
          </LayoutGroup>
        </motion.div>

        {/* ── Photo Grid ── */}
        <motion.div
          layout
          className="grid grid-cols-2 md:grid-cols-3 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((photo, i) => (
              <motion.div
                key={photo.title}
                layout
                initial={{ opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.88 }}
                transition={{ duration: 0.38, delay: i * 0.06 }}
                className="relative group cursor-pointer overflow-hidden rounded-2xl aspect-square"
                onClick={() => setSelected(i)}
              >
                <img
                  src={photo.src}
                  alt={photo.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Category badge */}
                <div
                  className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold text-white backdrop-blur-sm shadow-md
                    ${categoryColors[photo.category]} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                >
                  {photo.category}
                </div>

                {/* Bottom overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-4 translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="text-sm font-semibold text-primary-foreground leading-tight block">
                      {photo.title}
                    </span>
                    <span className="text-xs text-primary-foreground/70 mt-0.5 block">
                      Klik untuk perbesar
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty state */}
        <AnimatePresence>
          {filtered.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-20 text-muted-foreground"
            >
              <p className="text-4xl mb-3">📷</p>
              <p className="font-semibold">Belum ada foto untuk kategori ini.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Lightbox ── */}
      <AnimatePresence>
        {selected !== null && filtered[selected] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-primary/90 backdrop-blur-sm flex items-center justify-center p-6"
            onClick={() => setSelected(null)}
          >
            {/* Close */}
            <button
              onClick={() => setSelected(null)}
              className="absolute top-5 right-5 w-10 h-10 rounded-full bg-primary-foreground/15 hover:bg-primary-foreground/25 flex items-center justify-center text-primary-foreground transition-colors"
              aria-label="Tutup"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Prev */}
            {filtered.length > 1 && (
              <button
                onClick={(e) => handleNav(-1, e)}
                className="absolute left-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-primary-foreground/15 hover:bg-primary-foreground/25 flex items-center justify-center text-primary-foreground transition-colors"
                aria-label="Sebelumnya"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            {/* Image */}
            <motion.div
              key={selected}
              initial={{ scale: 0.82, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.82, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              className="flex flex-col items-center gap-4 max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={filtered[selected].src}
                alt={filtered[selected].title}
                className="max-h-[72vh] w-auto object-contain rounded-2xl shadow-2xl"
              />
              {/* Caption */}
              <div className="flex flex-col items-center gap-1">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold text-white ${categoryColors[filtered[selected].category]}`}
                >
                  {filtered[selected].category}
                </span>
                <p className="text-primary-foreground font-semibold text-base">
                  {filtered[selected].title}
                </p>
                <p className="text-primary-foreground/50 text-xs">
                  {selected + 1} / {filtered.length}
                </p>
              </div>
            </motion.div>

            {/* Next */}
            {filtered.length > 1 && (
              <button
                onClick={(e) => handleNav(1, e)}
                className="absolute right-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-primary-foreground/15 hover:bg-primary-foreground/25 flex items-center justify-center text-primary-foreground transition-colors"
                aria-label="Berikutnya"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default GallerySection;