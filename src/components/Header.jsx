import { useState } from "react";
import { motion } from "framer-motion";
import ContactModal from "./ContactModal"; // <-- tu componente separado

export default function Header({ data, lang, setLang }) {
  const t = data.i18n[lang];

  // Estado para mostrar el modal
  const [showContact, setShowContact] = useState(false);

  return (
    <>
      <motion.header
        className="hero"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* TOGGLE DE IDIOMA */}
        <div
          className="lang-toggle"
          onClick={() => setLang(lang === "es" ? "en" : "es")}
        >
          <span className={`flag ${lang === "es" ? "active" : ""}`}>ES</span>

          <div className={`toggle-track ${lang}`}>
            <div className="toggle-thumb" />
          </div>

          <span className={`flag ${lang === "en" ? "active" : ""}`}>EN</span>
        </div>

        {/* HERO CONTENT */}
        <h1>{data.name}</h1>
        <h2>{t.title}</h2>

        <p className="hero-subtitle">{t.summary}</p>

        <div className="hero-actions">
          <a href={data.github} target="_blank" rel="noreferrer">
            GitHub
          </a>

          <button onClick={() => setShowContact(true)}>
            Contacto
          </button>
        </div>
      </motion.header>

      {/* MODAL */}
     {showContact && <ContactModal lang={lang} onClose={() => setShowContact(false)} />}

    </>
  );
}
