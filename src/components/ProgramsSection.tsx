import { motion } from "framer-motion";
import { FlaskConical, Calculator, Globe, Palette, Laptop, Mic } from "lucide-react";

const programs = [
  { icon: FlaskConical, title: "IPA (Ilmu Pengetahuan Alam)", desc: "Program unggulan dengan fokus pada sains, biologi, kimia, dan fisika. Dilengkapi laboratorium modern.", color: "bg-blue-500/10" },
  { icon: Calculator, title: "IPS (Ilmu Pengetahuan Sosial)", desc: "Mempelajari ekonomi, geografi, sosiologi, dan sejarah untuk memahami dinamika masyarakat.", color: "bg-green-500/10" },
  { icon: Globe, title: "Bahasa & Sastra", desc: "Program khusus pengembangan kemampuan bahasa Indonesia, Inggris, Jepang, dan sastra.", color: "bg-purple-500/10" },
  { icon: Laptop, title: "Kelas Unggulan STEM", desc: "Kelas khusus Science, Technology, Engineering, dan Mathematics dengan kurikulum intensif.", color: "bg-orange-500/10" },
  { icon: Palette, title: "Seni & Budaya", desc: "Ekstrakurikuler seni tari, musik, teater, dan seni rupa untuk mengembangkan kreativitas.", color: "bg-pink-500/10" },
  { icon: Mic, title: "Leadership & Public Speaking", desc: "Program pengembangan jiwa kepemimpinan dan kemampuan berbicara di depan umum.", color: "bg-teal-500/10" },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const ProgramsSection = () => {
  return (
    <section id="program" className="section-padding bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-accent uppercase tracking-wider">Program & Ekstrakurikuler</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
            Program Unggulan Kami
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Berbagai program akademik dan ekstrakurikuler untuk mengembangkan potensi siswa secara menyeluruh.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {programs.map((program) => (
            <motion.div
              key={program.title}
              variants={itemVariants}
              className="glass-card p-7 group"
            >
              <div className={`w-12 h-12 rounded-xl ${program.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                <program.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-display text-lg font-bold text-foreground mb-2">{program.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{program.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProgramsSection;
