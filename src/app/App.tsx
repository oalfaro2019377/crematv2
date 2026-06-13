import { useState, useEffect } from "react";
import { Menu, X, MapPin, Phone, Mail, Instagram, Facebook } from "lucide-react";

const NAV_LINKS = [
  { label: "Nosotros", href: "#nosotros" },
  { label: "Menú", href: "#menu" },
  { label: "Contacto", href: "#contacto" },
];

const CAKE_SIZES = [
  {
    name: "Individual",
    inches: 4,
    servings: "Porción individual",
    description: "El capricho perfecto para ti o un regalo único.",
    displayPrice: "desde Q45",
    packs: [
      { label: "1 tarta", price: "Q45" },
      { label: "3 tartas", price: "Q100" },
      { label: "12 tartas", price: "Q395" },
    ],
    diameter: 110,
    id: "c4",
  },
  {
    name: "Pequeña",
    inches: 6,
    servings: "3–4 porciones",
    description: "Ideal para compartir en pareja o como obsequio especial.",
    displayPrice: "Q95",
    packs: null,
    diameter: 165,
    id: "c6",
  },
  {
    name: "Mediana",
    inches: 8,
    servings: "10–12 porciones",
    description: "Protagonista de cualquier reunión familiar o celebración íntima.",
    displayPrice: "Q195",
    packs: null,
    diameter: 220,
    id: "c8",
  },
  {
    name: "Grande",
    inches: 10,
    servings: "12–14 porciones",
    description: "Para los momentos que merecen ser grandes. Imponente e irresistible.",
    displayPrice: "Q395",
    packs: null,
    diameter: 275,
    id: "c10",
  },
];

// ── Realistic Basque cheesecake SVG (top view) ──────────────────────────────
function BasqueCakeSVG({ size, uid }: { size: number; uid: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      style={{ display: "block" }}
      aria-hidden
    >
      <defs>
        {/* Main burnt surface – caramel centre fading to very dark crust */}
        <radialGradient id={`surf-${uid}`} cx="42%" cy="37%" r="64%">
          <stop offset="0%" stopColor="#C8844A" />
          <stop offset="20%" stopColor="#9B5522" />
          <stop offset="46%" stopColor="#6B3410" />
          <stop offset="70%" stopColor="#451B05" />
          <stop offset="100%" stopColor="#240E02" />
        </radialGradient>

        {/* Central dark burnt pocket */}
        <radialGradient id={`burn-${uid}`} cx="54%" cy="55%" r="48%">
          <stop offset="0%" stopColor="#0D0300" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#0D0300" stopOpacity="0" />
        </radialGradient>

        {/* Secondary burnt patch top-right */}
        <radialGradient id={`burn2-${uid}`} cx="65%" cy="35%" r="50%">
          <stop offset="0%" stopColor="#080200" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#080200" stopOpacity="0" />
        </radialGradient>

        {/* Glossy sheen (top-left highlight) */}
        <radialGradient id={`gloss-${uid}`} cx="36%" cy="30%" r="55%">
          <stop offset="0%" stopColor="rgba(235,185,100,0.24)" />
          <stop offset="60%" stopColor="rgba(235,185,100,0.06)" />
          <stop offset="100%" stopColor="rgba(235,185,100,0)" />
        </radialGradient>

        {/* Outer ground shadow */}
        <radialGradient id={`shadow-${uid}`} cx="50%" cy="60%" r="50%">
          <stop offset="65%" stopColor="rgba(0,0,0,0)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0.45)" />
        </radialGradient>
      </defs>

      {/* Ground drop shadow (ellipse below) */}
      <ellipse cx="50" cy="53.5" rx="46" ry="43" fill="rgba(0,0,0,0.32)" />

      {/* Outer charred crust ring */}
      <circle cx="50" cy="50" r="47" fill="#190803" />

      {/* Slightly lighter inner crust (thin banding) */}
      <circle cx="50" cy="50" r="45.5" fill="#2B1106" />

      {/* Main burnt top surface */}
      <circle cx="50" cy="50" r="43" fill={`url(#surf-${uid})`} />

      {/* Central dark burn patch */}
      <ellipse cx="53" cy="53" rx="21" ry="19" fill={`url(#burn-${uid})`} />

      {/* Top-right burn patch */}
      <ellipse cx="63" cy="36" rx="16" ry="14" fill={`url(#burn2-${uid})`} />

      {/* Lower-left subtle burn spot */}
      <ellipse cx="36" cy="63" rx="10" ry="9" fill="rgba(6,1,0,0.38)" />

      {/* Small upper burn fleck */}
      <ellipse cx="38" cy="38" rx="7" ry="6" fill="rgba(6,1,0,0.28)" />

      {/* Surface cracks */}
      <path
        d="M 51 41 Q 54 47 52 55 Q 51 59 54 64"
        stroke="rgba(5,1,0,0.42)"
        strokeWidth="0.75"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M 44 57 Q 49 61 55 58"
        stroke="rgba(5,1,0,0.3)"
        strokeWidth="0.55"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M 59 44 Q 63 41 67 43"
        stroke="rgba(5,1,0,0.25)"
        strokeWidth="0.5"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M 43 46 Q 39 43 37 46"
        stroke="rgba(5,1,0,0.2)"
        strokeWidth="0.45"
        fill="none"
        strokeLinecap="round"
      />

      {/* Glossy top-left sheen */}
      <ellipse
        cx="37"
        cy="36"
        rx="18"
        ry="11"
        fill={`url(#gloss-${uid})`}
        transform="rotate(-20, 50, 50)"
      />

      {/* Subtle inner edge vignette */}
      <circle
        cx="50"
        cy="50"
        r="43"
        fill={`url(#shadow-${uid})`}
      />

      {/* Inner rim line (depth cue) */}
      <circle
        cx="50"
        cy="50"
        r="43"
        fill="none"
        stroke="rgba(0,0,0,0.18)"
        strokeWidth="2"
      />
    </svg>
  );
}

// ── Logo placeholder ─────────────────────────────────────────────────────────
function CrematLogo({ size = 36, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      className={className}
      aria-label="Cremat logo"
    >
      <circle cx="22" cy="22" r="20.5" stroke="currentColor" strokeWidth="1.2" />
      <ellipse cx="22" cy="28" rx="10" ry="3.5" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" opacity="0.45" />
      <text
        x="22"
        y="27"
        textAnchor="middle"
        fontSize="17"
        fontFamily="'Playfair Display', serif"
        fontWeight="700"
        fill="currentColor"
      >
        C
      </text>
    </svg>
  );
}

// ── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 56);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground" style={{ fontFamily: "'Inter', sans-serif" }}>

      {/* ── NAVBAR ──────────────────────────────────────────────────────── */}
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{ background: scrolled ? "#2D4A2D" : "transparent" }}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            className="flex items-center gap-3"
          >
            <CrematLogo size={34} className="text-[#F5EFE0]" />
            <span
              className="text-lg font-bold tracking-[0.18em] uppercase text-[#F5EFE0]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Cremat
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-10">
            {NAV_LINKS.map((l) => (
              <button
                key={l.label}
                onClick={() => scrollTo(l.href)}
                className="text-[#F5EFE0]/70 hover:text-[#D4956A] text-xs tracking-[0.14em] uppercase transition-colors duration-200"
              >
                {l.label}
              </button>
            ))}
            <button
              onClick={() => scrollTo("#contacto")}
              className="bg-[#C8441A] text-[#F5EFE0] px-5 py-2 text-xs tracking-[0.12em] uppercase hover:bg-[#D4956A] transition-colors duration-200"
            >
              Pedir ahora
            </button>
          </nav>

          <button
            className="md:hidden text-[#F5EFE0] p-1"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Abrir menú"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden bg-[#2D4A2D] px-6 py-5 flex flex-col gap-1 border-t border-[#F5EFE0]/10">
            {NAV_LINKS.map((l) => (
              <button
                key={l.label}
                onClick={() => scrollTo(l.href)}
                className="text-[#F5EFE0]/70 hover:text-[#D4956A] text-xs tracking-[0.14em] uppercase text-left py-3 border-b border-[#F5EFE0]/8 transition-colors"
              >
                {l.label}
              </button>
            ))}
            <button
              onClick={() => scrollTo("#contacto")}
              className="bg-[#C8441A] text-[#F5EFE0] px-5 py-3 text-xs tracking-[0.12em] uppercase mt-3"
            >
              Pedir ahora
            </button>
          </div>
        )}
      </header>

      {/* ── HERO ────────────────────────────────────────────────────────── */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-[#1A1A1A]">
        <img
          src="https://images.unsplash.com/photo-1638519651608-412009302a02?w=1920&h=1080&fit=crop&auto=format"
          alt="Tarta vasca de Cremat sobre tabla de madera"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-55"
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to bottom, rgba(26,26,26,0.5) 0%, rgba(26,26,26,0.48) 50%, rgba(26,26,26,0.82) 100%)" }}
        />

        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
          <p className="text-[#D4956A] text-[10px] tracking-[0.45em] uppercase mb-7">
            Artesanal · Guatemala
          </p>
          <h1
            className="text-[#F5EFE0] font-bold leading-[1.1] mb-7"
            style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2.6rem, 7vw, 5rem)" }}
          >
            La tarta vasca
            <br />
            <em className="text-[#D4956A] not-italic">hecha a mano</em>
          </h1>
          <p className="text-[#F5EFE0]/65 text-base font-light max-w-lg mx-auto mb-10 leading-relaxed">
            Cremosa por dentro, dorada por fuera. Elaborada con ingredientes
            seleccionados según la tradición vasca.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => scrollTo("#menu")}
              className="bg-[#C8441A] text-[#F5EFE0] px-8 py-3.5 text-xs tracking-[0.14em] uppercase hover:bg-[#D4956A] hover:text-[#1A1A1A] transition-colors duration-300"
            >
              Ver el menú
            </button>
            <button
              onClick={() => scrollTo("#nosotros")}
              className="border border-[#F5EFE0]/35 text-[#F5EFE0] px-8 py-3.5 text-xs tracking-[0.14em] uppercase hover:border-[#D4956A] hover:text-[#D4956A] transition-colors duration-300"
            >
              Nuestra historia
            </button>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 pointer-events-none">
          <div className="w-px h-12 bg-[#F5EFE0]/20" style={{ animation: "pulse-line 2s ease-in-out infinite" }} />
          <p className="text-[#F5EFE0]/30 text-[9px] tracking-[0.4em] uppercase">Scroll</p>
        </div>
      </section>

      {/* ── NOSOTROS ────────────────────────────────────────────────────── */}
      <section id="nosotros" className="py-24 md:py-36">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1498654364264-5e856b6bb047?w=800&h=640&fit=crop&auto=format"
              alt="Tarta vasca entera sobre bandeja de madera"
              className="w-full h-[440px] md:h-[520px] object-cover"
            />
            <div className="absolute -bottom-5 -right-5 px-7 py-5" style={{ background: "#2D4A2D" }}>
              <p className="text-3xl font-bold text-[#F5EFE0]" style={{ fontFamily: "'Playfair Display', serif" }}>
                100%
              </p>
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#D4956A] mt-0.5">artesanal</p>
            </div>
          </div>

          <div>
            <p className="text-[#C8441A] text-[10px] tracking-[0.42em] uppercase mb-4">Nuestra historia</p>
            <h2
              className="text-[#1A1A1A] font-bold leading-[1.15] mb-6"
              style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4.5vw, 3.2rem)" }}
            >
              Cada tarta,
              <br />
              una promesa
            </h2>
            <p className="text-[#1A1A1A]/65 leading-relaxed mb-5">
              Cremat nació del amor por la repostería vasca y la obsesión por el
              producto de calidad. En nuestro obrador artesanal cada tarta se mezcla,
              vierte y hornea a mano, respetando los tiempos que la hacen única.
            </p>
            <p className="text-[#1A1A1A]/65 leading-relaxed mb-12">
              Sin conservantes. Sin atajos. Solo queso fresco de calidad superior,
              huevos de corral y la paciencia que merece un buen postre.
            </p>

            <div className="grid grid-cols-3 gap-4 border-t border-[#2D4A2D]/12 pt-10">
              {[
                {
                  label: "Artesanal",
                  icon: (
                    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                      <circle cx="11" cy="11" r="9" stroke="currentColor" strokeWidth="1.2" />
                      <circle cx="11" cy="11" r="3.5" fill="currentColor" />
                    </svg>
                  ),
                },
                {
                  label: "Sin aditivos",
                  icon: (
                    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                      <path d="M11 3v16M3 11h16" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                      <circle cx="11" cy="11" r="9" stroke="currentColor" strokeWidth="1.2" />
                    </svg>
                  ),
                },
                {
                  label: "Pedido previo",
                  icon: (
                    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                      <rect x="3" y="5" width="16" height="14" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
                      <path d="M7 3v4M15 3v4M3 10h16" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                    </svg>
                  ),
                },
              ].map((v) => (
                <div key={v.label} className="flex flex-col items-center text-center gap-3">
                  <span className="text-[#C8441A]">{v.icon}</span>
                  <p className="text-[10px] tracking-[0.22em] uppercase text-[#1A1A1A]/50">{v.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── MENÚ ────────────────────────────────────────────────────────── */}
      <section id="menu" style={{ background: "#2D4A2D" }} className="py-24 md:py-36">
        <div className="max-w-6xl mx-auto px-6">

          {/* Header */}
          <div className="text-center mb-20">
            <p className="text-[#D4956A] text-[10px] tracking-[0.45em] uppercase mb-4">Elige tu tamaño</p>
            <h2
              className="text-[#F5EFE0] font-bold"
              style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 5vw, 3.2rem)" }}
            >
              El menú
            </h2>
            <div className="w-10 h-px bg-[#C8441A] mx-auto mt-6" />
            <p className="text-[#F5EFE0]/40 text-sm mt-5 max-w-md mx-auto leading-relaxed">
              Las tartas están representadas a escala proporcional. Pasa el cursor
              para más detalles.
            </p>
          </div>

          {/* Cakes – horizontal scroll on mobile */}
          <div className="overflow-x-auto pb-6 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            <div
              className="flex items-end gap-8 md:gap-10 lg:gap-14 justify-start md:justify-center"
              style={{ minWidth: "max-content", paddingInline: "1.5rem" }}
            >
              {CAKE_SIZES.map((cake, i) => (
                <div key={cake.id} className="flex flex-col items-center gap-4">

                  {/* Info panel above — slides in on hover */}
                  <div
                    className="text-center transition-all duration-300 overflow-hidden"
                    style={{
                      maxHeight: hovered === i ? "100px" : "0px",
                      opacity: hovered === i ? 1 : 0,
                    }}
                  >
                    {cake.packs ? (
                      <div className="flex flex-col gap-1 mb-2">
                        {cake.packs.map((p) => (
                          <div key={p.label} className="flex items-center justify-between gap-5 px-1">
                            <span className="text-[#F5EFE0]/55 text-[11px]">{p.label}</span>
                            <span
                              className="text-[#D4956A] font-bold text-sm"
                              style={{ fontFamily: "'Playfair Display', serif" }}
                            >
                              {p.price}
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="mb-2">
                        <p
                          className="text-[#D4956A] text-2xl font-bold"
                          style={{ fontFamily: "'Playfair Display', serif" }}
                        >
                          {cake.displayPrice}
                        </p>
                        <p className="text-[#F5EFE0]/45 text-[11px] mt-0.5">{cake.servings}</p>
                      </div>
                    )}
                  </div>

                  {/* Cake SVG — wrapped in circular clip */}
                  <div
                    className="relative cursor-pointer"
                    style={{
                      width: cake.diameter,
                      height: cake.diameter,
                      borderRadius: "50%",
                      overflow: "hidden",
                      transition: "transform 0.4s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.4s ease",
                      transform: hovered === i ? "scale(1.05)" : "scale(1)",
                      boxShadow: hovered === i
                        ? "0 0 0 2.5px #C8441A, 0 20px 55px rgba(0,0,0,0.55)"
                        : "0 10px 36px rgba(0,0,0,0.45)",
                    }}
                    onMouseEnter={() => setHovered(i)}
                    onMouseLeave={() => setHovered(null)}
                    onFocus={() => setHovered(i)}
                    onBlur={() => setHovered(null)}
                    tabIndex={0}
                    role="button"
                    aria-label={`Tarta ${cake.name} ${cake.inches} pulgadas ${cake.displayPrice}`}
                  >
                    <BasqueCakeSVG size={cake.diameter} uid={cake.id} />

                    {/* Hover overlay */}
                    <div
                      className="absolute inset-0 flex flex-col items-center justify-center text-center px-5 transition-opacity duration-300"
                      style={{
                        background: "rgba(18,6,1,0.84)",
                        opacity: hovered === i ? 1 : 0,
                        pointerEvents: "none",
                      }}
                    >
                      <p className="text-[#F5EFE0] text-xs leading-relaxed">{cake.description}</p>
                      {cake.packs && (
                        <p className="text-[#D4956A] text-[10px] mt-2 tracking-wide">
                          Disponible en pack
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Label below */}
                  <div className="text-center">
                    <p
                      className="text-[#F5EFE0] font-semibold text-sm"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {cake.name}
                    </p>
                    <p className="text-[#F5EFE0]/30 text-[10px] tracking-[0.28em] uppercase mt-0.5">
                      {cake.inches} pulgadas
                    </p>
                    {/* Always-visible price chip */}
                    <p
                      className="text-[#D4956A] text-xs font-semibold mt-1.5"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {cake.displayPrice}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="text-center text-[#F5EFE0]/22 text-xs mt-14 tracking-wide">
            * Costo de envío a domicilio adicional · Pedidos con 48 h de antelación
          </p>
        </div>
      </section>

      {/* ── CONTACTO ────────────────────────────────────────────────────── */}
      <section id="contacto" className="py-24 md:py-36">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-[#C8441A] text-[10px] tracking-[0.45em] uppercase mb-4">Encuéntranos</p>
          <h2
            className="text-[#1A1A1A] font-bold mb-3"
            style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 5vw, 3.2rem)" }}
          >
            Haz tu pedido
          </h2>
          <p className="text-[#1A1A1A]/50 text-sm mb-16 max-w-sm mx-auto leading-relaxed">
            Contáctanos y te respondemos a la brevedad. El envío a domicilio tiene un
            costo adicional según tu ubicación.
          </p>

          <div className="grid md:grid-cols-3 gap-5 mb-16">
            {[
              { icon: <Phone size={18} strokeWidth={1.5} />, label: "Teléfono", value: "+502 0000 0000", href: "tel:+50200000000" },
              { icon: <Mail size={18} strokeWidth={1.5} />, label: "Email", value: "hola@cremat.gt", href: "mailto:hola@cremat.gt" },
              { icon: <MapPin size={18} strokeWidth={1.5} />, label: "Ubicación", value: "Guatemala", href: "#" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="group flex flex-col items-center gap-3 py-9 px-6 border border-[#2D4A2D]/12 hover:border-[#C8441A]/40 hover:bg-[#2D4A2D]/5 transition-all duration-300"
              >
                <span className="text-[#2D4A2D]/50 group-hover:text-[#C8441A] transition-colors duration-200">
                  {item.icon}
                </span>
                <span className="text-[10px] tracking-[0.32em] uppercase text-[#1A1A1A]/35">{item.label}</span>
                <span className="text-[#1A1A1A] text-sm font-medium">{item.value}</span>
              </a>
            ))}
          </div>

          <div className="border-t border-[#2D4A2D]/10 pt-12">
            <p className="text-[10px] tracking-[0.4em] uppercase text-[#1A1A1A]/35 mb-6">Síguenos</p>
            <div className="flex items-center justify-center gap-3">
              {[
                { Icon: Instagram, label: "Instagram", href: "#" },
                { Icon: Facebook, label: "Facebook", href: "#" },
                {
                  label: "TikTok",
                  href: "#",
                  Icon: () => (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.72a8.18 8.18 0 004.78 1.52V6.79a4.85 4.85 0 01-1-.1z" />
                    </svg>
                  ),
                },
              ].map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-11 h-11 flex items-center justify-center border border-[#2D4A2D]/18 text-[#2D4A2D]/50 hover:text-[#C8441A] hover:border-[#C8441A]/60 transition-all duration-200"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────────────────────────────────── */}
      <footer style={{ background: "#1A1A1A" }}>
        <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <CrematLogo size={30} className="text-[#D4956A]" />
            <span
              className="font-bold tracking-[0.18em] uppercase text-[#F5EFE0]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Cremat
            </span>
          </div>
          <p className="text-[#F5EFE0]/25 text-xs text-center leading-relaxed">
            Tarta vasca artesanal · Guatemala
          </p>
          <p className="text-[#F5EFE0]/20 text-xs">© 2025 Cremat</p>
        </div>
      </footer>

      <style>{`
        @keyframes pulse-line {
          0%, 100% { opacity: 0.12; transform: scaleY(0.7); }
          50% { opacity: 0.38; transform: scaleY(1); }
        }
      `}</style>
    </div>
  );
}
