import { GraduationCap, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer id="kontak" className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-accent-foreground" />
              </div>
              <span className="font-display text-xl font-bold">SMA Nusantara</span>
            </div>
            <p className="text-sm text-primary-foreground/60 leading-relaxed mb-6">
              Sekolah Menengah Atas unggulan yang berkomitmen mencetak generasi berkarakter, berprestasi, dan berwawasan global.
            </p>
            <div className="flex gap-3">
              {["facebook", "instagram", "youtube", "twitter"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-9 h-9 rounded-full bg-primary-foreground/10 flex items-center justify-center text-primary-foreground/60 hover:bg-accent hover:text-accent-foreground transition-colors text-xs font-bold uppercase"
                >
                  {social[0].toUpperCase()}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold mb-4">Tautan Cepat</h4>
            <ul className="space-y-2.5 text-sm text-primary-foreground/60">
              {[
                { label: "Home", href: "#beranda" },
                { label: "Profil Sekolah", href: "#profil" },
                { label: "Program & Ekskul", href: "#program" },
                { label: "Galeri", href: "#galeri" },
                { label: "PPDB Online", href: "#kontak" },
              ].map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="hover:text-primary-foreground transition-colors">{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold mb-4">Kontak Kami</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/60 mb-6">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-accent" />
                info@smanusantara.sch.id
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-accent" />
                (021) 123-4567
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-accent mt-0.5" />
                Jl. Pendidikan No. 1, Jakarta Selatan, DKI Jakarta 12345
              </li>
            </ul>
          </div>
        </div>

        {/* Map embed */}
        <div className="rounded-2xl overflow-hidden mb-10 border border-primary-foreground/10">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521260322283!2d106.8195613!3d-6.194741!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f5d2e764b12d%3A0x3d2ad6e1e0e9bcc8!2sMonumen+Nasional!5e0!3m2!1sid!2sid!4v1"
            width="100%"
            height="250"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Lokasi SMA Nusantara"
          />
        </div>

        <div className="border-t border-primary-foreground/10 pt-8 text-center text-sm text-primary-foreground/40">
          © 2026 SMA Nusantara. Semua hak dilindungi.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
