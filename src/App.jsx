import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  Building2,
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Factory,
  Home,
  LockKeyhole,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Users,
  Wrench,
  Zap,
} from "lucide-react";

const WHATSAPP_NUMBER = "56950188500";
const PHONE_DISPLAY = "+56 9 5018 8500";
const EMAIL = "contacto@controlram.cl";

const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hola ControlRAM, quiero cotizar una solución de seguridad para mi propiedad."
)}`;

const heroSlides = [
  {
    label: "Cámaras CCTV",
    title: "Cámaras de vigilancia para hogares, empresas y comunidades.",
    description:
      "Instalación profesional de sistemas CCTV con visualización remota, atención directa y cotización rápida en Santiago.",
    image: "/controlram/camera-wall.jpg",
    cta: "Cotizar cámaras CCTV",
  },
  {
    label: "Cerco eléctrico",
    title: "Protección perimetral para reforzar tu propiedad.",
    description:
      "Soluciones de cerco eléctrico para casas, condominios, terrenos, empresas y espacios expuestos.",
    image: "/controlram/cerco-electrico.jpg",
    cta: "Cotizar cerco eléctrico",
  },
  {
    label: "Portones automáticos",
    title: "Automatiza tus accesos con seguridad y comodidad.",
    description:
      "Instalación, mantención y reparación de portones automáticos para hogares, empresas y comunidades.",
    image: "/controlram/porton-electrico.jpg",
    cta: "Cotizar portón automático",
  },
  {
    label: "Cierre perimetral",
    title: "Cierres perimetrales para terrenos, empresas y comunidades.",
    description:
      "Refuerza el perímetro de tu propiedad con soluciones físicas resistentes, claras y profesionales.",
    image: "/controlram/cierre-perimetral.jpg",
    cta: "Cotizar cierre perimetral",
  },
];

const services = [
  {
    icon: Camera,
    title: "Cámaras de vigilancia CCTV",
    description:
      "Instalación de cámaras para hogares, oficinas, empresas, galpones y comunidades, con visualización remota desde celular.",
    image: "/controlram/camera-wall.jpg",
  },
  {
    icon: Zap,
    title: "Cerco eléctrico perimetral",
    description:
      "Protección perimetral para casas, condominios, terrenos, empresas y propiedades que necesitan mayor seguridad.",
    image: "/controlram/cerco-electrico.jpg",
  },
  {
    icon: Wrench,
    title: "Portones automáticos",
    description:
      "Automatización, mantención y reparación de portones eléctricos para accesos más seguros, cómodos y controlados.",
    image: "/controlram/porton-electrico.jpg",
  },
  {
    icon: LockKeyhole,
    title: "Cierre perimetral",
    description:
      "Soluciones físicas para reforzar terrenos, galpones, negocios y espacios que requieren protección perimetral.",
    image: "/controlram/cierre-perimetral.jpg",
  },
];

const clients = [
  {
    icon: Home,
    title: "Hogares",
    description: "Casas, departamentos y accesos residenciales.",
  },
  {
    icon: Users,
    title: "Comunidades",
    description: "Condominios, pasajes y espacios compartidos.",
  },
  {
    icon: Building2,
    title: "Empresas",
    description: "Oficinas, locales comerciales y negocios.",
  },
  {
    icon: Factory,
    title: "Galpones",
    description: "Bodegas, terrenos y espacios industriales.",
  },
];

const process = [
  {
    step: "01",
    title: "Nos cuentas qué necesitas",
    text: "Cámaras, cerco eléctrico, portón automático, cierre perimetral o una combinación de soluciones.",
  },
  {
    step: "02",
    title: "Evaluamos tu propiedad",
    text: "Revisamos el tipo de espacio, nivel de exposición y objetivo principal de seguridad.",
  },
  {
    step: "03",
    title: "Recomendamos una solución",
    text: "Te orientamos sobre qué sistema conviene instalar según tu caso.",
  },
  {
    step: "04",
    title: "Instalamos y dejamos funcionando",
    text: "Implementamos el sistema con foco en seguridad, orden y funcionamiento correcto.",
  },
];

function App() {
  return (
    <main className="min-h-screen bg-white text-slate-950">
      <TopBar />
      <Header />
      <Hero />
      <Intro />
      <Services />
      <Trust />
      <Clients />
      <Process />
      <Brands />
      <FinalCTA />
      <Footer />
      <WhatsAppBubble />
    </main>
  );
}

function TopBar() {
  return (
    <section className="hidden border-b border-slate-200 bg-slate-50 text-sm text-slate-600 md:block">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 lg:px-8">
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-teal-600" />
          <span className="font-semibold">Santiago, Chile</span>
        </div>

        <div className="flex items-center gap-8">
          <a
            href={`mailto:${EMAIL}`}
            className="flex items-center gap-2 font-semibold transition hover:text-slate-950"
          >
            <Mail className="h-4 w-4 text-teal-600" />
            {EMAIL}
          </a>

          <a
            href={`tel:${PHONE_DISPLAY.replace(/\s/g, "")}`}
            className="flex items-center gap-2 font-semibold transition hover:text-slate-950"
          >
            <Phone className="h-4 w-4 text-teal-600" />
            {PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </section>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
        <a href="#inicio" className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-950 text-teal-300">
            <ShieldCheck className="h-7 w-7" />
          </div>

          <div>
            <p className="text-xl font-black tracking-[0.18em] text-slate-950">
              CONTROLRAM
            </p>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-teal-600">
              Automatización y Control
            </p>
          </div>
        </a>

        <div className="hidden items-center gap-8 text-sm font-black uppercase tracking-wide text-slate-700 lg:flex">
          <a href="#servicios" className="transition hover:text-teal-700">
            Servicios
          </a>
          <a href="#clientes" className="transition hover:text-teal-700">
            Clientes
          </a>
          <a href="#proceso" className="transition hover:text-teal-700">
            Proceso
          </a>
          <a href="#contacto" className="transition hover:text-teal-700">
            Contacto
          </a>
        </div>

        <a
          href={whatsappLink}
          target="_blank"
          rel="noreferrer"
          className="hidden rounded-full bg-slate-950 px-6 py-3 text-sm font-black text-white shadow-lg shadow-slate-900/10 transition hover:-translate-y-0.5 hover:bg-teal-700 md:inline-flex"
        >
          Cotizar ahora
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const slide = heroSlides[activeSlide];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 6500);

    return () => clearInterval(interval);
  }, []);

  const goToPrevious = () => {
    setActiveSlide((current) =>
      current === 0 ? heroSlides.length - 1 : current - 1
    );
  };

  const goToNext = () => {
    setActiveSlide((current) => (current + 1) % heroSlides.length);
  };

  return (
    <section id="inicio" className="relative overflow-hidden bg-slate-950">
      <div className="relative min-h-[780px]">
        {heroSlides.map((item, index) => (
          <img
            key={item.title}
            src={item.image}
            alt={item.label}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
              index === activeSlide ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/72 to-black/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/35" />

        <div className="relative z-10 mx-auto flex min-h-[780px] max-w-7xl items-center px-6 py-24 lg:px-8">
          <div className="max-w-4xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-300/30 bg-teal-300/10 px-4 py-2 text-sm font-black text-teal-100 backdrop-blur">
              <MapPin className="h-4 w-4 text-teal-300" />
              Seguridad profesional en Santiago
            </div>

            <p className="mb-4 text-sm font-black uppercase tracking-[0.28em] text-teal-300">
              {slide.label}
            </p>

            <h1 className="max-w-5xl text-5xl font-black leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl">
              {slide.title}
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/75 sm:text-xl">
              {slide.description}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-teal-400 px-7 py-4 text-base font-black text-slate-950 shadow-xl shadow-teal-900/20 transition hover:-translate-y-0.5 hover:bg-teal-300"
              >
                {slide.cta}
                <ArrowRight className="h-5 w-5" />
              </a>

              <a
                href="#servicios"
                className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/10 px-7 py-4 text-base font-black text-white backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/20"
              >
                Ver servicios
              </a>
            </div>

            <div className="mt-12 grid max-w-3xl gap-4 sm:grid-cols-3">
              {["Hogares", "Empresas", "Comunidades"].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur"
                >
                  <CheckCircle2 className="mb-3 h-5 w-5 text-teal-300" />
                  <p className="text-sm font-black text-white">{item}</p>
                  <p className="mt-1 text-xs font-medium text-white/60">
                    Soluciones adaptadas al espacio.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={goToPrevious}
          className="absolute left-5 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur transition hover:bg-white hover:text-slate-950 md:flex"
          aria-label="Slide anterior"
        >
          <ChevronLeft className="h-7 w-7" />
        </button>

        <button
          type="button"
          onClick={goToNext}
          className="absolute right-5 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur transition hover:bg-white hover:text-slate-950 md:flex"
          aria-label="Slide siguiente"
        >
          <ChevronRight className="h-7 w-7" />
        </button>

        <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-3">
          {heroSlides.map((item, index) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setActiveSlide(index)}
              className={`h-2.5 rounded-full transition-all ${
                index === activeSlide
                  ? "w-10 bg-teal-300"
                  : "w-2.5 bg-white/45 hover:bg-white"
              }`}
              aria-label={`Ir a ${item.label}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Intro() {
  return (
    <section className="bg-white px-6 py-24 text-slate-950 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p className="mb-4 text-sm font-black uppercase tracking-[0.26em] text-teal-700">
            Control y protección
          </p>

          <h2 className="text-4xl font-black tracking-tight sm:text-6xl">
            Soluciones de seguridad pensadas para cada tipo de propiedad.
          </h2>
        </div>

        <div className="grid gap-6 text-lg leading-8 text-slate-600">
          <p>
            En ControlRAM entendemos que cada hogar, empresa o comunidad tiene
            necesidades distintas. Por eso orientamos cada instalación según el
            espacio, el nivel de exposición y el tipo de protección que necesitas.
          </p>

          <p>
            Desde cámaras CCTV hasta cercos eléctricos, portones automáticos y
            cierres perimetrales, nuestro objetivo es ayudarte a proteger tu
            propiedad con soluciones claras, profesionales y fáciles de cotizar.
          </p>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="servicios" className="bg-[#f7fbfb] px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="mb-4 text-sm font-black uppercase tracking-[0.26em] text-teal-700">
              Servicios
            </p>
            <h2 className="max-w-4xl text-4xl font-black tracking-tight sm:text-6xl">
              Soluciones claras para distintos niveles de seguridad.
            </h2>
          </div>

          <p className="max-w-xl text-lg leading-8 text-slate-600">
            Elige el servicio que necesitas y cotiza directamente con atención
            personalizada para tu hogar, empresa o comunidad.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {services.map(({ icon: Icon, title, description, image }, index) => (
            <article
              key={title}
              className={`group overflow-hidden rounded-[2.5rem] border border-slate-200 bg-white shadow-xl shadow-slate-900/5 ${
                index === 0 ? "lg:row-span-2" : ""
              }`}
            >
              <div className={index === 0 ? "h-[560px]" : "h-80"}>
                <img
                  src={image}
                  alt={title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>

              <div className="p-8">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
                  <Icon className="h-7 w-7" />
                </div>

                <h3 className="text-3xl font-black text-slate-950">{title}</h3>
                <p className="mt-4 max-w-xl text-base font-medium leading-8 text-slate-600">
                  {description}
                </p>

                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-black text-white transition hover:bg-teal-700"
                >
                  Cotizar servicio
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Trust() {
  return (
    <section className="relative overflow-hidden bg-slate-950 px-6 py-28 text-white lg:px-8">
      <img
        src="/controlram/dome-camera.jpg"
        alt="Cámara de seguridad instalada"
        className="absolute inset-0 h-full w-full object-cover opacity-20"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/50" />

      <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p className="mb-4 text-sm font-black uppercase tracking-[0.26em] text-teal-300">
            Confianza
          </p>
          <h2 className="text-4xl font-black tracking-tight sm:text-6xl">
            Más que instalar equipos: orientar bien al cliente.
          </h2>
        </div>

        <div>
          <p className="text-xl leading-9 text-white/75">
            Cada propiedad tiene necesidades distintas. Por eso ControlRAM
            evalúa, recomienda e instala soluciones adaptadas al tipo de espacio:
            hogar, comunidad, empresa, galpón o local comercial.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              "Evaluación según la propiedad",
              "Instalación profesional",
              "Servicios para hogar y empresa",
              "Contacto directo para cotizar",
            ].map((item) => (
              <div
                key={item}
                className="rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur"
              >
                <ShieldCheck className="h-6 w-6 text-teal-300" />
                <p className="mt-4 font-black">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Clients() {
  return (
    <section id="clientes" className="bg-white px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-3xl">
          <p className="mb-4 text-sm font-black uppercase tracking-[0.26em] text-teal-700">
            Clientes
          </p>
          <h2 className="text-4xl font-black tracking-tight text-slate-950 sm:text-6xl">
            Seguridad para distintos tipos de propiedad.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {clients.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="rounded-[2rem] border border-slate-200 bg-slate-50 p-7"
            >
              <Icon className="h-8 w-8 text-teal-700" />
              <h3 className="mt-6 text-2xl font-black text-slate-950">
                {title}
              </h3>
              <p className="mt-3 text-sm font-medium leading-7 text-slate-600">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="proceso" className="bg-white px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-4xl">
          <p className="mb-4 text-sm font-black uppercase tracking-[0.26em] text-teal-700">
            Proceso
          </p>

          <h2 className="text-4xl font-black tracking-tight text-slate-950 sm:text-6xl">
            Cotiza tu sistema de seguridad en 4 pasos.
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Cuéntanos qué necesitas proteger y te orientamos con una solución
            adecuada para tu hogar, empresa, comunidad o propiedad.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-4">
          {process.map((item) => (
            <article
              key={item.step}
              className="rounded-[2rem] border border-slate-200 bg-slate-50 p-7"
            >
              <p className="text-sm font-black text-teal-700">{item.step}</p>

              <h3 className="mt-8 text-2xl font-black text-slate-950">
                {item.title}
              </h3>

              <p className="mt-4 text-sm font-medium leading-7 text-slate-600">
                {item.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Brands() {
  return (
    <section className="bg-[#f7fbfb] px-6 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-black uppercase tracking-[0.26em] text-teal-700">
            Respaldo
          </p>
          <h2 className="text-4xl font-black text-slate-950">
            Equipos y marcas reconocidas en seguridad y automatización
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base font-medium leading-8 text-slate-600">
            Trabajamos con soluciones y marcas utilizadas en sistemas de acceso,
            automatización, portones y seguridad perimetral.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 md:grid-cols-4">
          {["FAAC", "Centurion", "Nice", "BFT"].map((brand) => (
            <div
              key={brand}
              className="flex h-28 items-center justify-center rounded-3xl border border-slate-200 bg-white text-2xl font-black text-slate-800 shadow-sm"
            >
              {brand}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section id="contacto" className="bg-white px-6 py-24 lg:px-8">
      <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[3rem] bg-slate-950 text-white shadow-2xl shadow-slate-900/15 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="p-10 lg:p-14">
          <p className="mb-4 text-sm font-black uppercase tracking-[0.26em] text-teal-300">
            Cotización rápida
          </p>

          <h2 className="text-4xl font-black tracking-tight sm:text-6xl">
            ¿Necesitas reforzar la seguridad de tu propiedad?
          </h2>

          <p className="mt-6 text-lg leading-8 text-white/70">
            Cuéntanos qué necesitas proteger y recibe orientación para elegir la
            solución adecuada.
          </p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="mt-9 inline-flex items-center gap-2 rounded-full bg-teal-400 px-8 py-4 text-base font-black text-slate-950 transition hover:bg-teal-300"
          >
            Hablar por WhatsApp
            <MessageCircle className="h-5 w-5" />
          </a>
        </div>

        <img
          src="/controlram/lock-installation.jpg"
          alt="Instalación de seguridad"
          className="h-full min-h-[440px] w-full object-cover"
        />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-black px-6 py-14 text-white lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-4">
        <div>
          <p className="text-2xl font-black tracking-[0.2em]">CONTROLRAM</p>
          <p className="mt-2 text-xs font-bold uppercase tracking-[0.26em] text-teal-300">
            Automatización y Control
          </p>
        </div>

        <div>
          <p className="mb-4 font-black text-teal-300">Servicios</p>
          <ul className="grid gap-3 text-sm text-white/60">
            <li>Cámaras CCTV</li>
            <li>Cerco eléctrico</li>
            <li>Portones automáticos</li>
            <li>Cierre perimetral</li>
          </ul>
        </div>

        <div>
          <p className="mb-4 font-black text-teal-300">Contacto</p>
          <ul className="grid gap-3 text-sm text-white/60">
            <li>{PHONE_DISPLAY}</li>
            <li>{EMAIL}</li>
            <li>Santiago, Chile</li>
          </ul>
        </div>

        <div>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-black text-slate-950 transition hover:bg-teal-100"
          >
            Cotizar por WhatsApp
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}

function WhatsAppBubble() {
  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noreferrer"
      aria-label="Cotizar por WhatsApp"
      className="fixed bottom-5 right-5 z-[999] flex items-center gap-3 rounded-full bg-[#25D366] px-4 py-3 text-white shadow-2xl shadow-emerald-900/30 transition hover:-translate-y-1 md:bottom-7 md:right-7"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366] opacity-20" />
      <MessageCircle className="h-7 w-7" />
      <span className="hidden pr-2 text-sm font-black md:block">Cotizar</span>
    </a>
  );
}

export default App;
