import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__content">
        <h1 className="hero__title">
          SUA MELHOR<br />
          VERSAO COMECA<br />
          <span className="hero__title--accent">AQUI.</span>
        </h1>
        <p className="hero__subtitle">
          Musculacao, funcional, pilates e muito mais.<br />
          8 unidades no Rio de Janeiro para transformar sua rotina.
        </p>
        <a href="#unidades" className="btn btn--whatsapp">
          Veja Nossas Unidades
        </a>
      </div>
    </section>
  );
}
