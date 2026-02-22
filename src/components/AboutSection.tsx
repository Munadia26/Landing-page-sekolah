import { motion } from "framer-motion";
import { Target, Eye } from "lucide-react";
import kepalaSekolah from "@/assets/kepala-sekolah.jpg";

const AboutSection = () => {
  return (
    <section id="profil" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-accent uppercase tracking-wider">Profil Sekolah</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
            Mengenal SMA Nusantara
          </h2>
        </motion.div>

        {/* Profil Singkat Sekolah */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="glass-card p-8 md:p-10 mb-16"
        >
          <h3 className="font-display text-xl font-bold text-foreground mb-4">Profil Singkat</h3>
          <p className="text-muted-foreground leading-relaxed mb-6">
            SMA Nusantara berdiri sejak tahun 2001 dan berlokasi di Jl. Pendidikan No. 123, Bandung, Jawa Barat.
            Sekolah ini memiliki akreditasi A dari BAN-S/M dan telah menjadi salah satu sekolah rujukan di tingkat provinsi.
            Dengan luas area 3,5 hektar, SMA Nusantara dilengkapi fasilitas modern termasuk laboratorium sains,
            laboratorium komputer, perpustakaan digital, lapangan olahraga berstandar nasional, dan ruang seni budaya.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Tahun Berdiri", value: "2001" },
              { label: "Akreditasi", value: "A" },
              { label: "Luas Area", value: "3,5 Ha" },
              { label: "Kurikulum", value: "Merdeka" },
            ].map((item) => (
              <div key={item.label} className="text-center p-3 rounded-xl bg-secondary/50">
                <div className="font-display text-lg font-bold text-accent">{item.value}</div>
                <div className="text-xs text-muted-foreground mt-1">{item.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Sambutan Kepala Sekolah */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <h3 className="font-display text-2xl font-bold text-foreground">Sambutan Kepala Sekolah</h3>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <div className="relative">
              <img
                src={kepalaSekolah}
                alt="Kepala Sekolah SMA Nusantara"
                className="w-72 h-72 md:w-80 md:h-80 object-cover rounded-3xl shadow-xl"
              />
              <div className="absolute -bottom-4 -right-4 bg-accent rounded-2xl p-4 shadow-lg">
                <div className="text-accent-foreground font-display font-bold text-sm">Dr. Ahmad Hidayat, M.Pd.</div>
                <div className="text-accent-foreground/70 text-xs">Kepala Sekolah</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <blockquote className="text-muted-foreground leading-relaxed text-lg italic border-l-4 border-accent pl-6 mb-6">
              "Selamat datang di SMA Nusantara. Kami berkomitmen untuk memberikan pendidikan berkualitas yang tidak hanya
              mengembangkan kecerdasan akademik, tetapi juga karakter, kreativitas, dan kepemimpinan setiap siswa.
              Bersama-sama, kita wujudkan generasi unggul yang siap menghadapi tantangan global."
            </blockquote>
            <p className="text-muted-foreground leading-relaxed">
              Dengan pengalaman lebih dari 25 tahun di dunia pendidikan, SMA Nusantara telah mencetak
              ribuan alumni yang sukses di berbagai bidang. Kami terus berinovasi dalam metode
              pembelajaran untuk memastikan setiap siswa mendapat pendidikan terbaik.
            </p>
          </motion.div>
        </div>

        {/* Visi & Misi */}
        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="glass-card p-8"
          >
            <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-5">
              <Eye className="w-6 h-6 text-accent" />
            </div>
            <h3 className="font-display text-xl font-bold text-foreground mb-3">Visi</h3>
            <p className="text-muted-foreground leading-relaxed">
              Menjadi sekolah unggulan yang menghasilkan lulusan berkarakter, berprestasi, dan berwawasan global,
              berlandaskan iman dan taqwa serta ilmu pengetahuan dan teknologi.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-card p-8"
          >
            <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-5">
              <Target className="w-6 h-6 text-accent" />
            </div>
            <h3 className="font-display text-xl font-bold text-foreground mb-3">Misi</h3>
            <ul className="text-muted-foreground leading-relaxed space-y-2">
              <li>• Menyelenggarakan pembelajaran yang inovatif dan menyenangkan</li>
              <li>• Mengembangkan potensi siswa secara optimal di bidang akademik dan non-akademik</li>
              <li>• Menumbuhkan karakter siswa yang berakhlak mulia dan cinta tanah air</li>
              <li>• Membangun kerjasama dengan masyarakat dan dunia usaha</li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
