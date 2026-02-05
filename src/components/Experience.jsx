function Experience({ experience, title, lang }) {
  return (
    <section>
      <h2>{title}</h2>

      <div className="cards">
        {experience.map((item, index) => (
          <div className="card" key={index}>
            <h3>{item.role[lang]}</h3>
            <p>
              {item.company[lang]} | {item.period}
            </p>

            <ul>
              {item.tasks[lang].map((task, i) => (
                <li key={i}>{task}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experience;
