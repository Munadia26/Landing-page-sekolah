import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import prestasi1 from "@/assets/Prestasi1.png";
import prestasi2 from "@/assets/Prestasi2.png";
import prestasi3 from "@/assets/Prestasi3.png";



/* ── Types ── */
interface Achievement {
  id: string;
  studentName: string;
  teamName?: string;
  photoUrl: string; // Tetap gunakan string karena hasil import image adalah path string
  competitionTitle: string;
  level: "Internasional" | "Nasional" | "Provinsi" | "Regional";
  year: number;
}

/* ── Demo Data ── */
const achievements: Achievement[] = [
  {
    id: "1",
    studentName: "Rizki Saputra",
    competitionTitle: "Olimpiade Sains Nasional — Fisika",
    level: "Nasional",
    photoUrl: prestasi1, // <── Masukkan variabel import di sini (tanpa tanda kutip)
    year: 2025,
  },
  {
    id: "2",
    studentName: "Tim Robotika Garuda",
    teamName: "Tim Robotika Garuda",
    competitionTitle: "ASEAN Robotics Championship",
    level: "Internasional",
    photoUrl: prestasi2,
    year: 2025,
  },
  {
    id: "3",
    studentName: "Farhan Aldiansyah",
    competitionTitle: "Lomba Karya Ilmiah Remaja LIPI",
    level: "Nasional",
    photoUrl: prestasi3,
    year: 2024,
  },
];

/* ── Level color mapping ── */
const levelStyle: Record<Achievement["level"], string> = {
  Internasional: "text-accent",
  Nasional: "text-primary",
  Provinsi: "text-muted-foreground",
  Regional: "text-muted-foreground",
};

/* ── Main Component ── */
const AchievementsSection = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const paginate = useCallback(
    (dir: number) => {
      setDirection(dir);
      setCurrent((prev) => (prev + dir + achievements.length) % achievements.length);
    },
    []
  );

  // Auto-advance
  useEffect(() => {
    const timer = setInterval(() => paginate(1), 6000);
    return () => clearInterval(timer);
  }, [paginate]);

  const item = achievements[current];
  const index = String(current + 1).padStart(2, "0");
  const total = String(achievements.length).padStart(2, "0");

  const slideVariants = {
    enter: (d: number) => ({ x: d > 0 ? 120 : -120, opacity: 0, scale: 0.95 }),
    center: { x: 0, opacity: 1, scale: 1 },
    exit: (d: number) => ({ x: d > 0 ? -120 : 120, opacity: 0, scale: 0.95 }),
  };

  const textVariants = {
    enter: { opacity: 0, y: 30 },
    center: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  return (
    <section
      id="prestasi"
      className="relative overflow-hidden py-20 md:py-25 px-6 lg:px-8"
      style={{
        background:
          "linear-gradient(180deg, hsl(var(--background)), hsl(var(--secondary) / 0.3), hsl(var(--background)))",
      }}
    >
      {/* ── Background Index Number ── */}
      <AnimatePresence mode="wait" custom={direction}>
        <motion.span
          key={`bg-${current}`}
          custom={direction}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.04 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none select-none font-display text-[20rem] md:text-[32rem] font-bold text-foreground leading-none"
        >
          {index}
        </motion.span>
      </AnimatePresence>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20 md:mb-28"
        >
          <span className="inline-block text-xs font-bold text-accent uppercase tracking-[0.25em] mb-4">
            Hall of Champions
          </span>
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-foreground leading-[1.1] mb-5">
            Mereka yang <span className="text-gradient">Bersinar</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto text-base md:text-lg leading-relaxed">
            Setiap nama di sini adalah cerita perjuangan, dedikasi,
            dan keberanian untuk tampil di panggung terbesar.
          </p>
        </motion.div>

        {/* ── Stage ── */}
        <div className="relative flex flex-col md:flex-row items-center justify-center gap-12 md:gap-20 min-h-[420px]">
          {/* Photo area */}
          <div className="relative w-56 h-72 md:w-72 md:h-96 shrink-0">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={`photo-${item.id}`}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                {/* Cut-out style: grayscale photo with blend, no border/card */}
                <img
                  src={item.photoUrl}
                  alt={item.studentName}
                  className="w-full h-full object-cover object-top grayscale contrast-110 mix-blend-luminosity"
                  style={{
                    maskImage: "linear-gradient(to bottom, black 75%, transparent 100%)",
                    WebkitMaskImage: "linear-gradient(to bottom, black 75%, transparent 100%)",
                  }}
                />
                {/* Subtle accent glow beneath */}
                <div
                  className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-8 rounded-full blur-2xl"
                  style={{ background: "hsl(var(--accent) / 0.2)" }}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Text area */}
          <div className="flex-1 max-w-lg text-center md:text-left">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={`text-${item.id}`}
                custom={direction}
                variants={textVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.45, ease: "easeOut", delay: 0.1 }}
              >
                {/* Level tag — borderless, minimal */}
                <span
                  className={`text-xs font-bold uppercase tracking-[0.2em] ${levelStyle[item.level]}`}
                >
                  {item.level}
                </span>

                {/* Competition title */}
                <h3 className="font-display text-2xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight mt-3 mb-4">
                  {item.competitionTitle}
                </h3>

                {/* Student / team name */}
                <p className="text-lg md:text-xl text-muted-foreground font-medium">
                  {item.teamName ?? item.studentName}
                </p>
                {item.teamName && (
                  <p className="text-sm text-muted-foreground/60 mt-1">{item.studentName}</p>
                )}

                {/* Year */}
                <span className="inline-block mt-5 text-sm font-semibold text-accent tracking-wider">
                  {item.year}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* ── Controls ── */}
        <div className="mt-16 flex items-center justify-center gap-8">
          <button
            onClick={() => paginate(-1)}
            aria-label="Sebelumnya"
            className="p-2 text-muted-foreground hover:text-foreground transition-colors duration-200"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Progress dots */}
          <div className="flex items-center gap-2">
            {achievements.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setDirection(i > current ? 1 : -1);
                  setCurrent(i);
                }}
                aria-label={`Slide ${i + 1}`}
                className="relative h-1.5 rounded-full transition-all duration-500 overflow-hidden"
                style={{
                  width: i === current ? 32 : 12,
                  background:
                    i === current
                      ? "hsl(var(--accent))"
                      : "hsl(var(--muted-foreground) / 0.25)",
                }}
              />
            ))}
          </div>

          <button
            onClick={() => paginate(1)}
            aria-label="Berikutnya"
            className="p-2 text-muted-foreground hover:text-foreground transition-colors duration-200"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Counter */}
          <span className="text-sm text-muted-foreground/50 font-mono tracking-wider ml-4">
            {index}/{total}
          </span>
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
