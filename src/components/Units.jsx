import { Link } from "react-router-dom";
import { units } from "../data/units";

export default function Units() {
  return (
    <section id="unidades" className="units">
      <div className="units__container">
        <h2 className="section__title">NOSSAS UNIDADES</h2>
        <p className="units__subtitle">
          Selecione a unidade mais próxima para ver horários e entrar em contato.
        </p>
        <div className="units__grid">
          {units.map((unit) => (
            <Link
              key={unit.id}
              to={`/unidades/${unit.slug}`}
              className="unit-card"
            >
              <div className="unit-card__header">
                <h3 className="unit-card__name">{unit.name}</h3>
                <span className="unit-card__hood">{unit.neighborhood}</span>
              </div>
              <p className="unit-card__address">{unit.address}</p>
              <span className="unit-card__cta">Ver horários →</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
