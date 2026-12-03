
"use client";

import { useState } from "react";

export default function Home() {
  const [lang, setLang] = useState<"fr" | "en">("fr");

  const content = {
    fr: {
      nav: ["Accueil", "L'agence", "Services", "Portfolio", "Contact"],
      tag: "AGENCE CRÉATIVE & DIGITALE · CASABLANCA",
      title: "Les idées fortes méritent une",
      accent: "présence remarquable.",
      intro: "Nous transformons les idées en expériences qui marquent. Nous accompagnons les entrepreneurs et startups dans la construction de marques fortes et leur développement digital.",
      project: "Parlons de votre projet",
      discover: "Découvrir nos services",
      about: "LA CRÉATIVITÉ AU SERVICE DE VOTRE AMBITION",
      aboutTitle: "Nous donnons vie aux idées qui font avancer les marques.",
      aboutText: "ZK.PROXIMA.GROUP est une agence créative et digitale basée à Casablanca. Nous associons stratégie, créativité et innovation pour aider les entrepreneurs et startups à révéler leur potentiel.",
      servicesTitle: "Nos expertises",
      servicesIntro: "Des solutions créatives et digitales pour construire votre réussite.",
      services: [
        ["01", "Branding", "Construire une identité de marque forte, cohérente et mémorable."],
        ["02", "Design", "Créer des univers visuels élégants et des expériences remarquables."],
        ["03", "Communication", "Développer des messages qui donnent de la valeur à votre marque."],
        ["04", "Marketing digital", "Renforcer votre visibilité et attirer de nouveaux clients."],
        ["05", "Contenus & Vidéo", "Produire des contenus créatifs qui captent l'attention."],
        ["06", "Intelligence artificielle", "Explorer les possibilités de l'IA au service de votre croissance."]
      ],
      portfolio: "NOS RÉALISATIONS",
      portfolioTitle: "La créativité prend forme.",
      portfolioText: "Découvrez prochainement une sélection de nos projets et créations.",
      contact: "DONNONS VIE À VOTRE PROJET",
      contactTitle: "Votre prochaine idée mérite de voir le jour.",
      contactText: "Parlons de vos ambitions et construisons ensemble une expérience qui marque.",
      contactButton: "Demander un devis",
      footer: "Agence créative & digitale à Casablanca. Tous droits réservés."
    },
    en: {
      nav: ["Home", "Agency", "Services", "Portfolio", "Contact"],
      tag: "CREATIVE & DIGITAL AGENCY · CASABLANCA",
      title: "Bold ideas deserve a",
      accent: "remarkable presence.",
      intro: "We turn ideas into memorable experiences. We help entrepreneurs and startups build strong brands and grow their digital presence.",
      project: "Let's talk about your project",
      discover: "Explore our services",
      about: "CREATIVITY IN SERVICE OF YOUR AMBITION",
      aboutTitle: "We bring to life the ideas that move brands forward.",
      aboutText: "ZK.PROXIMA.GROUP is a creative and digital agency based in Casablanca. We combine strategy, creativity and innovation to help entrepreneurs and startups unlock their potential.",
      servicesTitle: "Our expertise",
      servicesIntro: "Creative and digital solutions to build your success.",
      services: [
        ["01", "Branding", "Build a strong, consistent and memorable brand identity."],
        ["02", "Design", "Create elegant visual worlds and remarkable experiences."],
        ["03", "Communication", "Develop messages that bring value to your brand."],
        ["04", "Digital marketing", "Increase your visibility and attract new customers."],
        ["05", "Content & Video", "Produce creative content that captures attention."],
        ["06", "Artificial intelligence", "Explore AI opportunities to support your growth."]
      ],
      portfolio: "OUR WORK",
      portfolioTitle: "Creativity takes shape.",
      portfolioText: "Discover a selection of our projects and creative work soon.",
      contact: "LET'S BRING YOUR PROJECT TO LIFE",
      contactTitle: "Your next idea deserves to come to life.",
      contactText: "Let's discuss your ambitions and build a memorable experience together.",
      contactButton: "Request a quote",
      footer: "Creative & digital agency in Casablanca. All rights reserved."
    }
  };

  const t = content[lang];

  return (
    <main className="min-h-screen bg-white text-gray-900">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#100b16]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#accueil" className="flex items-center">
            <img
              src="/logo.jpg"
              alt="ZK Proxima Group"
              className="h-12 w-auto object-contain"
            />
          </a>

          <nav className="hidden items-center gap-7 text-sm text-gray-300 md:flex">
            {t.nav.map((item, i) => (
              <a key={item} href={["#accueil", "#agence", "#services", "#portfolio", "#contact"][i]} className="transition hover:text-[#d9bd69]">
                {item}
              </a>
            ))}
          </nav>

          <button
            onClick={() => setLang(lang === "fr" ? "en" : "fr")}
            className="rounded-full border border-[#d9bd69]/60 px-4 py-2 text-xs font-bold text-[#d9bd69] hover:bg-[#d9bd69] hover:text-black"
          >
            {lang === "fr" ? "EN" : "FR"}
          </button>
        </div>
      </header>

      <section id="accueil" className="relative overflow-hidden px-6 py-32 md:py-44">
        <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-purple-900/20 blur-[120px]" />
        <div className="relative mx-auto max-w-7xl">
          <p className="mb-8 text-xs font-bold tracking-[0.3em] text-[#d9bd69]">{t.tag}</p>

          <h1 className="max-w-5xl text-5xl font-black leading-tight tracking-tight md:text-7xl lg:text-8xl text-black">
            {t.title}
            <span className="block text-black">{t.accent}</span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-400">{t.intro}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#contact" className="rounded-full bg-[#d9bd69] px-7 py-4 text-sm font-bold text-[#160f1b] transition hover:bg-white">
              {t.project} ↗
            </a>
            <a href="#services" className="rounded-full border border-white/30 px-7 py-4 text-sm font-semibold transition hover:border-[#d9bd69] hover:text-[#d9bd69]">
              {t.discover}
            </a>
          </div>
          <div className="mt-24 border-t border-white/10 pt-6 text-xs tracking-[0.2em] text-gray-500">
            STRATEGY · CREATIVITY · INNOVATION
          </div>
        </div>
      </section>

      <section id="agence" className="bg-[#191121] px-6 py-28">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-5 text-xs font-bold tracking-[0.25em] text-[#d9bd69]">{t.about}</p>
            <h2 className="text-4xl font-bold leading-tight md:text-5xl text-white">{t.aboutTitle}</h2>

          </div>
          <p className="text-lg leading-9 text-gray-400">{t.aboutText}</p>
        </div>
      </section>

      <section id="services" className="px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold tracking-[0.25em] text-[#d9bd69]">WHAT WE DO</p>
          <h2 className="mt-5 text-4xl font-bold md:text-5xl">{t.servicesTitle}</h2>
          <p className="mt-4 text-gray-400">{t.servicesIntro}</p>

          <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {t.services.map(([number, title, description]) => (
              <article key={number} className="group rounded-2xl border border-white/10 bg-[#191121] p-8 transition hover:-translate-y-1 hover:border-[#d9bd69]/60">
                <span className="text-sm text-[#d9bd69]">{number}</span>
                <h3 className="mt-8 text-2xl font-bold text-white">{title}</h3>
                <p className="mt-4 leading-7 text-gray-300">{description}</p>
                <div className="mt-8 text-xl text-[#d9bd69] transition group-hover:translate-x-2">↗</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="portfolio" className="bg-[#191121] px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold tracking-[0.25em] text-[#d9bd69]">{t.portfolio}</p>
          <h2 className="mt-5 text-4xl font-bold md:text-5xl text-white">{t.portfolioTitle}</h2>
          <p className="mt-5 max-w-xl leading-8 text-gray-300">{t.portfolioText}</p>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {["Brand Identity", "Digital Experience", "Creative Content", "ZK Proxima Group"].map((item, i) => (
              <div key={item} className="flex min-h-56 items-end rounded-2xl border border-white/10bg-gradient-to-br from-purple-950 via-[#291a35] to-[#100b16] p-7 transition-all duration-300 hover:-translate-y-2 hover:border-[#d9bd69] hover:shadow-xl">
                <div>
                  {item === "Brand Identity" && (
  <img
    src="/brand_identity_zk.png"
    alt="Brand Identity ZK Proxima"
    className="mb-4 h-64 w-full rounded-xl object-cover transition-transform duration-300 hover:scale-105"
  />
)}

{item === "Digital Experience" && (
  <img
    src="/digital_experience_zk.png"
    alt="Digital Experience ZK Proxima"
    className="mb-4 h-64 w-full rounded-xl object-cover transition-transform duration-300 hover:scale-105"
  />
)}

{item === "Creative Content" && (
  <img
    src="/creative_content_zk.png"
    alt="Creative Content ZK Proxima"
    className="mb-4 h-64 w-full rounded-xl object-cover transition-transform duration-300 hover:scale-105"
  />
)}

{item === "ZK Proxima Group" && (
  <img
    src="/Bureau moderne Zk Proxima Group.png"
    alt="Bureau moderne ZK Proxima Group"
    className="mb-4 h-64 w-full rounded-xl object-cover transition-transform duration-300 hover:scale-105"
  />
)}
                  <span className="text-xs text-[#d9bd69]">0{i + 1}</span>
                  <h3 className="mt-2 text-xl font-bold text-white">{item}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="px-6 py-32 text-center">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs font-bold tracking-[0.25em] text-[#d9bd69]">{t.contact}</p>
          <h2 className="mt-6 text-4xl font-black leading-tight md:text-6xl">{t.contactTitle}</h2>
          <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-600">{t.contactText}</p>
          <a
            href="https://wa.me/33675185453"
            target="_blank"
            rel="noreferrer"
            className="mt-10 inline-block rounded-full bg-[#d9bd69] px-9 py-4 font-bold text-black shadow-lg transition-transform hover:scale-105"
          >
            {t.contactButton} ↗
          </a>
          <div className="mt-12 space-y-3 text-sm text-gray-700">
            <p>+212 775-226707</p>
            <p>+33 675-185453</p>
            <a className="transition hover:text-[#d9bd69]" href="mailto:zk.proxima@gmail.com">zk.proxima@gmail.com</a>
            <p>Casablanca, Maroc</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-xs text-gray-500">
        2026 ZK.PROXIMA.GROUP – {t.footer}
      </footer>
      <a
        href="https://wa.me/33675185453"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 animate-pulse rounded-full bg-green-500 px-5 py-4 font-bold text-white shadow-xl transition-transform hover:scale-110"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
          <path d="M20.52 3.48A11.8 11.8 0 0 0 12.05 0C5.5 0 .17 5.33.17 11.88c0 2.09.55 4.13 1.6 5.93L0 24l6.36-1.67a11.9 11.9 0 0 0 5.69 1.45h.01c6.55 0 11.88-5.33 11.88-11.88a11.8 11.8 0 0 0-3.42-8.42ZM12.06 21.76a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.77.99 1.01-3.67-.24-.38a9.87 9.87 0 0 1-1.52-5.23c0-5.47 4.45-9.92 9.93-9.92a9.86 9.86 0 0 1 7.02 2.91 9.86 9.86 0 0 1 2.9 7.02c0 5.48-4.45 9.93-9.93 9.93Zm5.45-7.43c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.67-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.5 1.7.64.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z" />
        </svg>
      </a>
    </main>
  );
}
