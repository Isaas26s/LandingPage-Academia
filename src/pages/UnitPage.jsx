import { useParams, Link } from "react-router-dom";
import { units } from "../data/units";
import Header from "../components/Header";
import Footer from "../components/Footer";

function OperatingHours({ hours }) {
  return (
    <div className="unit-hours">
      <div className="unit-hours__row">
        <span className="unit-hours__label">Segunda a Sexta</span>
        <span className="unit-hours__value">{hours.weekday}</span>
      </div>
      <div className="unit-hours__row">
        <span className="unit-hours__label">Sábado</span>
        <span className="unit-hours__value">{hours.saturday}</span>
      </div>
      <div className="unit-hours__row">
        <span className="unit-hours__label">Domingo</span>
        <span className={`unit-hours__value ${hours.sunday === "Fechado" ? "unit-hours__value--closed" : ""}`}>
          {hours.sunday === "Fechado" ? "Fechado" : hours.sunday}
        </span>
      </div>
    </div>
  );
}

function CollectivesTable({ schedule, label }) {
  const days = ["segunda", "terca", "quarta", "quinta", "sexta"];
  const dayLabels = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta"];

  return (
    <div className="unit-collectives">
      <p className="unit-collectives__label">{label}</p>
      <div className="unit-collectives__table-wrap">
        <table className="unit-collectives__table">
          <thead>
            <tr>
              <th>Horário</th>
              {dayLabels.map((d) => (
                <th key={d}>{d}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {schedule.map((row, i) =>
              row.full ? (
                <tr key={row.time + i} className="unit-collectives__full-row">
                  <td className="unit-collectives__time">{row.time}</td>
                  <td colSpan={5} className="unit-collectives__class unit-collectives__full">
                    {row.full}
                  </td>
                </tr>
              ) : (
                <tr key={row.time + i}>
                  <td className="unit-collectives__time">{row.time}</td>
                  {days.map((day) => (
                    <td key={day} className={row[day] ? "unit-collectives__class" : ""}>
                      {row[day]}
                    </td>
                  ))}
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function UnitPage() {
  const { slug } = useParams();
  const unit = units.find((u) => u.slug === slug);

  if (!unit) {
    return (
      <div style={{ padding: "8rem 1.5rem", textAlign: "center" }}>
        <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "2rem" }}>
          Unidade não encontrada
        </h2>
        <Link to="/" style={{ color: "var(--whatsapp)" }}>
          Voltar para o início
        </Link>
      </div>
    );
  }

  return (
    <>
      <Header />
      <div className="unit-page">
        <div className="unit-page__container">
          <Link to="/" className="unit-page__back">
            ← Voltar às unidades
          </Link>

          <div className="unit-page__header">
            <h1 className="unit-page__name">{unit.name}</h1>
            <p className="unit-page__neighborhood">{unit.neighborhood}</p>
            <p className="unit-page__address">{unit.address}</p>
            <a
              href={`https://wa.me/${unit.whatsapp}?text=${encodeURIComponent(
                `Ola! Gostaria de saber mais sobre a unidade ${unit.name}.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--whatsapp"
            >
              Fale conosco no WhatsApp
            </a>
          </div>

          <div className="unit-page__section">
            <h2 className="unit-page__section-title">HORÁRIO DE FUNCIONAMENTO</h2>
            <OperatingHours hours={unit.hours} />
          </div>

          {unit.collectives && (
            <div className="unit-page__section">
              <h2 className="unit-page__section-title">GRADE DE HORÁRIOS — COLETIVAS</h2>
              {unit.collectives.schedule
                ? // Single section (most units)
                  <CollectivesTable schedule={unit.collectives.schedule} label={unit.collectives.label} />
                : // Multiple sections (São Gonçalo)
                  unit.collectives.sections.map((section) => (
                    <CollectivesTable
                      key={section.label}
                      schedule={section.schedule}
                      label={section.label}
                      isSaturday={section.isSaturday}
                    />
                  ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}
