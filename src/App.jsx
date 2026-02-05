import { useState, useEffect } from "react";
import cv from "./data/cv.json";

import Header from "./components/Header";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";

function App() {
  // 1️⃣ estado inicial leyendo localStorage
  const [lang, setLang] = useState(() => {
    return localStorage.getItem("lang") || "es";
  });

  // 2️⃣ cada vez que cambia el idioma, lo guardamos
  useEffect(() => {
    localStorage.setItem("lang", lang);
  }, [lang]);

  return (
    <main>
      <Header data={cv} lang={lang} setLang={setLang} />

      <Skills
        labels={cv.skillsLabels}
        lang={lang}
      />

      <Experience
        experience={cv.experience}
        title={cv.i18n[lang].sections.experience}
        lang={lang}
      />

      <Projects
        projects={cv.projects}
        title={cv.i18n[lang].sections.projects}
        lang={lang}
        viewText={cv.i18n[lang].buttons.viewProject}
      />
    </main>
  );
}

export default App;
