export default function About() {
  const features = [
    {
      icon: "D",
      title: "Equipamentos de Ponta",
      desc: "Maquinas importadas e atualizadas para o melhor rendimento do seu treino.",
    },
    {
      icon: "P",
      title: "Profissionais Qualificados",
      desc: "Equipe de educadores fisicos prontos para montar seu plano personalizado.",
    },
    {
      icon: "A",
      title: "Ambiente Motivante",
      desc: "Espacos amplos, climatizados e com energia que te empurra para o proximo nivel.",
    },
    {
      icon: "H",
      title: "Horarios Flexiveis",
      desc: "Aberta de segunda a sabado, com horarios que cabem na sua rotina.",
    },
  ];

  return (
    <section id="sobre" className="about">
      <div className="about__container">
        <h2 className="section__title">SOBRE NOS</h2>
        <p className="about__text">
          A <strong>Halternativa</strong> nasceu da paixao por transformar vidas
          atraves do movimento. Com 8 unidades espalhadas pelo Rio de Janeiro,
          oferecemos uma experiencia completa em fitness — do iniciante ao atleta,
          com estrutura de primeiro mundo e atendimento que faz diferenca.
        </p>
        <div className="about__features">
          {features.map((f) => (
            <div key={f.title} className="feature">
              <span className="feature__icon">{f.icon}</span>
              <h3 className="feature__title">{f.title}</h3>
              <p className="feature__desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
