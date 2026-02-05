function Skills({ labels, lang }) {
  if (!labels || !labels[lang]) return null;

  const t = labels[lang];

  return (
    <section>
      <h2>{t.title}</h2>

      <h3>{t.frontend}</h3>
      <p>HTML · CSS · JavaScript · React</p>

      <h3>{t.layout}</h3>
      <p>Responsive Design · Flexbox · Grid</p>

      <h3>{t.tools}</h3>
      <p>Git · GitHub · Postman</p>

      <h3>{t.other}</h3>
      <p>JSON · UX Basics</p>
    </section>
  );
}

export default Skills;
