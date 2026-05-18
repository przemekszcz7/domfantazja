import { motion, useScroll, useTransform } from "motion/react";
import { 
  Phone, 
  MapPin, 
  Facebook, 
  Menu, 
  X, 
  Star, 
  ChevronRight, 
  Users, 
  Cake, 
  Heart, 
  GlassWater 
} from "lucide-react";
import { useState, useRef, type ReactNode } from "react";
import { 
  RoseBouquet, 
  WeddingArch, 
  InterlockingRings, 
  LeafGarland, 
  Butterfly, 
  Petal, 
  Dove 
} from "./components/Decorations";

const IMAGES = [
  "https://i.postimg.cc/QMPPVkJk/493100681-1276122897418190-4285987154875163677-n.jpg",
  "https://i.postimg.cc/CKttdHss/493594114-1276122937418186-7854452166770228482-n.jpg",
  "https://i.postimg.cc/nL55MYGB/494216789-1276122834084863-232550517951810085-n.jpg",
  "https://i.postimg.cc/QMPPVkJm/564581496-1423291269368018-8592361375148494945-n.jpg",
  "https://i.postimg.cc/GpNN9Jxz/587062377-1458278465869298-1576157331311170094-n.jpg",
  "https://i.postimg.cc/Zqgg0Fxc/589476308-1458278675869277-7531114431741705679-n.jpg",
  "https://i.postimg.cc/rpbbzCNZ/607443295-1486338239729987-5008742570802697169-n.jpg",
  "https://i.postimg.cc/8C33sBmn/678226884-1583845993312544-3045819991466326632-n.jpg",
  "https://i.postimg.cc/0Qw4SMVd/684284134-1589293599434450-8231966307159078799-n.jpg",
  "https://i.postimg.cc/sXhLWQTm/684528736-1589293902767753-1107005347798137454-n.jpg",
];

const REVIEWS = [
  {
    text: "Gorąco polecamy!!!Jedzenie bardzo smaczne i dużo.Obsluga na najwyższym poziomie.Super miejsce gdzie jest cisza i spokój a w szczególności też atrakcje dla najmłodszych.Wlasciciel oraz Pani menager bardzo pomocni i troskliwi o każdy szczegół.Polecamy to miejsce z całego serducha♥️♥️♥️",
    author: "Zadowolony klient",
    rating: 5,
  },
  {
    text: "Jedzenie bardzo dobre . Wszystko świeże , duże porcje . Zdecydowanie polecam wszystkim . Po Domu Weselnego Fantazja mamy 60 km - warto przyjechać . Goście zachwyceni smakiem dań. Brawo zespół kucharzy oraz Pani Manager Dziękujemy pięknie",
    author: "Zadowolony klient",
    rating: 5,
  },
  {
    text: "Gorąco polecam lokal Fantazja. Miła atmosfera, świetna obsługa i wyśmienite jedzenie, a największy plus to przesympatyczna, uśmiechnięta i pomocna pani menedżer. Miałem przyjemność mieć tam osiemnastkę i jestem bardzo zadowolony.Polecam z całego serca!",
    author: "Zadowolony klient",
    rating: 5,
  },
];

const SectionLabel = ({ children }: { children: ReactNode }) => (
  <div className="flex items-center justify-center gap-4 mb-8">
    <div className="h-px w-12 bg-brand-gold opacity-30" />
    <span className="font-mono text-xs tracking-[0.25em] text-brand-gold uppercase">
      {children}
    </span>
    <div className="h-px w-12 bg-brand-gold opacity-30" />
  </div>
);

const Monogram = () => (
  <div className="flex flex-col items-center">
    <span className="font-display text-sm uppercase tracking-widest text-brand-dark opacity-60">Dom Weselny</span>
    <span className="font-cursive text-4xl text-brand-gold -mt-2 -mb-2">Fantazja</span>
    <div className="flex items-center gap-2">
      <span className="font-display text-3xl text-brand-dark">D</span>
      <span className="font-display text-3xl text-brand-dark">F</span>
    </div>
  </div>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div className="min-h-screen selection:bg-brand-pink selection:text-brand-dark">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-brand-gold/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <a href="#home" className="flex flex-col">
              <span className="font-cursive text-2xl text-brand-gold leading-none">Fantazja</span>
              <span className="font-display text-[10px] uppercase tracking-widest text-brand-dark leading-tight">Kowalów Dolny</span>
            </a>
            <div className="hidden md:flex gap-8">
              {["O nas", "Sala", "Uroczystości", "Galeria", "Kontakt"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(" ", "-")}`}
                  className="font-body text-sm uppercase tracking-wider text-brand-dark/70 hover:text-brand-gold transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="tel:604226425"
              className="hidden lg:flex items-center gap-2 px-4 py-2 bg-brand-gold text-white text-sm font-body tracking-wider rounded-full hover:bg-brand-gold/90 transition-all hover:scale-105"
            >
              <Phone size={14} />
              604 226 425
            </a>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-brand-dark md:hidden"
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={isMenuOpen ? { x: 0 } : { x: "100%" }}
        className="fixed inset-0 z-40 bg-white flex flex-col items-center justify-center gap-8 md:hidden"
      >
        {["O nas", "Sala", "Uroczystości", "Galeria", "Kontakt"].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase().replace(" ", "-")}`}
            onClick={() => setIsMenuOpen(false)}
            className="font-display text-4xl text-brand-dark hover:text-brand-gold transition-colors"
          >
            {item}
          </a>
        ))}
        <div className="flex flex-col items-center gap-4 mt-8">
           <a href="tel:604226425" className="text-xl font-body text-brand-gold">604 226 425</a>
           <a href="https://www.facebook.com/profile.php?id=100050614764360" target="_blank" className="text-brand-dark opacity-60"><Facebook /></a>
        </div>
      </motion.div>

      {/* Hero Section */}
      <section id="home" ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden silk-sheen noise-bg">
        <motion.div style={{ scale: heroScale, opacity: heroOpacity }} className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-white/40 z-10" />
          <img
            src={IMAGES[0]}
            alt="Wesele Fantazja"
            className="w-full h-full object-cover"
            fetchPriority="high"
          />
        </motion.div>

        <WeddingArch className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-4xl text-brand-gold opacity-10 pointer-events-none" />
        
        {/* Petals fall - optimized count */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-brand-pink-pale rounded-full blur-[1px] pointer-events-none"
            initial={{ y: -20, x: Math.random() * 1920, opacity: 0 }}
            animate={{
              y: 1000,
              x: (Math.random() * 1920) + Math.sin(i) * 50,
              rotate: 360,
              opacity: [0, 0.6, 0.6, 0],
            }}
            transition={{
              duration: 12 + Math.random() * 6,
              repeat: Infinity,
              delay: i * 2,
              ease: "linear",
            }}
          />
        ))}
        
        <Dove className="absolute top-20 text-brand-gold/10" />

        <div className="relative z-20 text-center px-6">
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 1 }}
             className="inline-block mb-6 px-6 py-2 border border-brand-gold/30 rounded-full bg-white/20 backdrop-blur-sm -rotate-6"
          >
            <span className="font-cursive text-brand-gold text-2xl tracking-wide">Wyjątkowy Dzień</span>
          </motion.div>
          
          <h1 className="flex flex-col items-center">
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="font-display text-[clamp(2.5rem,8vw,6rem)] leading-none text-brand-dark"
            >
              Dom Weselny
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="font-cursive text-[clamp(3.5rem,10vw,8rem)] text-brand-gold -mt-4"
            >
              Fantazja
            </motion.span>
          </h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="font-body text-brand-dark/60 tracking-[0.2em] uppercase text-sm mt-8"
          >
            Wodzisław • Kowalów Dolny
          </motion.p>
          
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 1, duration: 0.8 }}
             className="mt-12"
          >
            <a
              href="#o-nas"
              className="inline-flex items-center gap-2 group px-10 py-4 bg-brand-dark text-white font-body tracking-widest text-xs uppercase transition-all hover:bg-brand-gold hover:px-12"
            >
              Odkryj Naszą Historię
              <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>
        
        <RoseBouquet className="absolute bottom-10 left-10 w-32 text-brand-gold opacity-20 hidden lg:block" />
        <RoseBouquet className="absolute bottom-10 right-10 w-32 text-brand-gold opacity-20 hidden lg:block scale-x-[-1]" />
      </section>

      {/* Intro Section */}
      <section id="o-nas" className="py-24 bg-brand-section overflow-hidden relative">
        <Butterfly className="absolute left-[10%] top-[20%] text-brand-gold/20" delay={0} />
        <Butterfly className="absolute right-[15%] bottom-[15%] text-brand-gold/20" delay={5} />

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <motion.div
             initial={{ opacity: 0, x: -50 }}
             whileInView={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.8 }}
             viewport={{ once: true }}
             className="relative"
          >
            <div className="absolute -inset-4 border border-brand-gold/20 rounded-lg translate-x-4 translate-y-4" />
            <img
              src={IMAGES[1]}
              alt="Sala Fantazja"
              className="relative z-10 w-full rounded-lg shadow-2xl"
              loading="lazy"
            />
            <div className="absolute -bottom-10 -right-10 bg-white p-8 shadow-xl hidden lg:block z-20">
              <Monogram />
            </div>
          </motion.div>

          <motion.div
             initial={{ opacity: 0, x: 50 }}
             whileInView={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.8 }}
             viewport={{ once: true }}
          >
            <SectionLabel>Elegancja i Pasja</SectionLabel>
            <h2 className="text-5xl text-brand-dark mb-8 leading-tight">To tutaj marzenia o idealnym weselu stają się rzeczywistością.</h2>
            <p className="text-brand-dark/70 font-body text-lg leading-relaxed mb-6">
              Dom Weselny Fantazja w Kowalowie Dolnym to miejsce stworzone z myślą o najważniejszych chwilach w Twoim życiu. Dysponujemy 3 przestronnymi, elegancko urządzonymi salami, które pomieszczą do 300 osób.
            </p>
            <p className="text-brand-dark/70 font-body text-lg leading-relaxed mb-10">
              Nasza kuchnia serwuje wyśmienite, zawsze świeże dania, a obsługa dba o każdy, nawet najmniejszy detal Twojej uroczystości. Cisza, spokój i liczne atrakcje dla najmłodszych sprawiają, że każdy gość czuje się u nas wyjątkowo.
            </p>
            
            <div className="grid grid-cols-2 gap-8">
              <div>
                <span className="font-display text-4xl text-brand-gold block">300</span>
                <span className="font-mono text-xs uppercase tracking-wider opacity-60">Gości</span>
              </div>
              <div>
                <span className="font-display text-4xl text-brand-gold block">3</span>
                <span className="font-mono text-xs uppercase tracking-wider opacity-60">Sale Uroczyste</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="uroczystości" className="py-24 bg-white silk-sheen relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <SectionLabel>Nasza Oferta</SectionLabel>
            <h2 className="text-5xl text-brand-dark">Uroczystości Pełne Blasku</h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: <Heart className="text-brand-gold" />, title: "Wesela", desc: "Kompleksowa organizacja wymarzonego ślubu i wesela." },
              { icon: <Users className="text-brand-gold" />, title: "Komunie", desc: "Wyjątkowa atmosfera dla najważniejszych rodzinnych chwil." },
              { icon: <Cake className="text-brand-gold" />, title: "Urodziny", desc: "Szalone 18-nastki i jubileusze w eleganckim stylu." },
              { icon: <GlassWater className="text-brand-gold" />, title: "Inne przyjęcia", desc: "Chrzciny, bankiety i spotkania firmowe." },
            ].map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="p-8 border border-brand-gold/10 bg-white hover:border-brand-gold/40 transition-all group"
              >
                <div className="mb-6 transform group-hover:scale-110 transition-transform inline-block">
                  {service.icon}
                </div>
                <h3 className="text-2xl text-brand-dark mb-4">{service.title}</h3>
                <p className="text-brand-dark/60 text-sm leading-relaxed">{service.desc}</p>
                <div className="mt-6 pt-6 border-t border-brand-gold/5 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity">
                   <span className="font-mono text-xs text-brand-gold">REZERWUJ</span>
                   <ChevronRight size={14} className="text-brand-gold" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        <LeafGarland className="absolute bottom-0 left-0 right-0 text-brand-gold/10" />
      </section>

      {/* Gallery Preview Section */}
      <section id="galeria" className="py-24 bg-brand-darker text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
            <div>
              <SectionLabel>Fotogaleria</SectionLabel>
              <h2 className="text-5xl text-brand-light">Zatrzymane w kadrze</h2>
            </div>
            <a href="https://www.facebook.com/profile.php?id=100050614764360&sk=photos" target="_blank" className="font-mono text-xs tracking-widest text-brand-gold border-b border-brand-gold pb-2 hover:text-brand-gold-light transition-colors">
              ZOBACZ WIĘCEJ NA FACEBOOKU
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
             {IMAGES.slice(2, 10).map((img, i) => (
               <motion.div
                 key={i}
                 initial={{ opacity: 0, scale: 0.9 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 transition={{ delay: i * 0.05 }}
                 viewport={{ once: true }}
                 className="aspect-square overflow-hidden group relative"
               >
                 <img
                    src={img}
                    alt={`Fantazja Galeria ${i}`}
                    className="w-full h-full object-cover grayscale-[50%] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                    loading="lazy"
                 />
                 <div className="absolute inset-0 bg-brand-dark/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
                    <InterlockingRings className="text-white w-12 opacity-50" />
                 </div>
               </motion.div>
             ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-24 bg-brand-soft noise-bg">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <SectionLabel>Opinie Gości</SectionLabel>
          <h2 className="text-5xl text-brand-dark mb-16 italic">Wasze Wspomnienia</h2>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {REVIEWS.map((review, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                viewport={{ once: true }}
                className="bg-white p-10 shadow-lg border-t-2 border-brand-gold relative"
              >
                <div className="flex justify-center gap-1 mb-6">
                  {[...Array(review.rating)].map((_, j) => (
                    <Star key={j} size={14} fill="#C9A84C" className="text-brand-gold" />
                  ))}
                </div>
                <p className="font-body text-brand-dark/70 leading-relaxed italic mb-8">
                  "{review.text}"
                </p>
                <div className="font-display text-xl text-brand-dark">{review.author}</div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-brand-gold mt-2">Opinia zweryfikowana</div>
                <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white px-4">
                  <Heart size={20} className="text-brand-pink fill-brand-pink" />
                </span>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <a
              href="https://www.facebook.com/profile.php?id=100050614764360&sk=reviews"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-12 py-5 border border-brand-gold text-brand-gold font-body tracking-[0.2em] text-xs uppercase hover:bg-brand-gold hover:text-white transition-all duration-500"
            >
              Zobacz wszystkie opinie
              <Facebook size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* CTA / Contact Section */}
      <section id="kontakt" className="py-24 bg-white relative">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-center"
          >
            <SectionLabel>Kontakt</SectionLabel>
            <h2 className="text-5xl text-brand-dark mb-16">Splanujmy razem Twoją uroczystość</h2>
            
            <div className="grid md:grid-cols-3 gap-12 text-center">
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold mb-6">
                  <MapPin size={28} />
                </div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-brand-gold mb-3">Lokalizacja</h4>
                <p className="text-xl text-brand-dark leading-tight">Wodzisław,<br />Kowalów Dolny 28-330</p>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold mb-6">
                  <Phone size={28} />
                </div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-brand-gold mb-3">Telefon i Rezerwacje</h4>
                <p className="text-xl text-brand-dark mb-1">604 226 425</p>
                <p className="text-brand-dark/60 text-sm italic">Manager: 694 330 990</p>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold mb-6">
                  <Facebook size={28} />
                </div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-brand-gold mb-3">Social Media</h4>
                <a 
                  href="https://www.facebook.com/profile.php?id=100050614764360" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-xl text-brand-dark border-b border-brand-dark/20 hover:border-brand-gold transition-all"
                >
                  Facebook Fantazja
                </a>
              </div>
            </div>

            <div className="mt-20 p-1 bg-brand-gold/10 rounded-lg">
               <div className="border border-brand-gold/20 p-8 rounded-lg bg-white/50 backdrop-blur-sm">
                  <InterlockingRings className="text-brand-gold/30 w-16 mx-auto mb-4" />
                  <p className="font-display text-2xl text-brand-dark italic">Zapraszamy do kontaktu telefonicznego w celu ustalenia szczegółów i rezerwacji terminu.</p>
               </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-darker py-20 text-brand-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="mb-12">
            <Monogram />
          </div>
          
          <div className="flex flex-col md:flex-row justify-center gap-12 md:gap-24 mb-16">
            <div>
              <h5 className="font-mono text-[10px] uppercase tracking-widest text-brand-gold mb-6">Uroczystości</h5>
              <ul className="space-y-3 opacity-60 text-sm">
                <li>Wesela</li>
                <li>Komunie</li>
                <li>Urodziny</li>
                <li>Eventy</li>
              </ul>
            </div>
            <div>
              <h5 className="font-mono text-[10px] uppercase tracking-widest text-brand-gold mb-6">Informacje</h5>
              <ul className="space-y-3 opacity-60 text-sm">
                <li>Galeria</li>
                <li>O nas</li>
                <li>Menu</li>
                <li>Regulamin</li>
              </ul>
            </div>
            <div>
              <h5 className="font-mono text-[10px] uppercase tracking-widest text-brand-gold mb-6">Kontakt</h5>
              <ul className="space-y-3 opacity-60 text-sm">
                <li>Wodzisław</li>
                <li>Kowalów Dolny 28-330</li>
                <li>604 226 425</li>
              </ul>
            </div>
          </div>

          <div className="pt-12 border-t border-brand-light/10 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-xs opacity-40 font-body">© {new Date().getFullYear()} Dom Weselny Fantazja. Wszystkie prawa zastrzeżone.</p>
            <div className="flex items-center gap-6">
               <a href="https://www.facebook.com/profile.php?id=100050614764360" target="_blank" className="opacity-40 hover:opacity-100 transition-opacity"><Facebook size={20} /></a>
               <a href="#" className="font-mono text-[10px] uppercase tracking-widest opacity-40 hover:opacity-100 transition-opacity">POLITYKA PRYWATNOŚCI</a>
            </div>
          </div>
        </div>
        
        <InterlockingRings className="absolute -bottom-10 -left-10 w-64 text-brand-gold/10 pointer-events-none" />
      </footer>
    </div>
  );
}
