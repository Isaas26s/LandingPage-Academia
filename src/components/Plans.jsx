import { Link } from "react-router-dom";

export default function Plans() {
  const plans = [
    {
      name: "Mensal",
      payment: "Dinheiro",
      popular: false,
    },
    {
      name: "Semestral",
      payment: "Em até 6x no crédito",
      popular: true,
    },
    {
      name: "Anual",
      payment: "Crédito recorrente",
      detail: "Sem comprometer o limite total do cartão",
      popular: false,
    },
  ];

  return (
    <section id="planos" className="plans">
      <div className="plans__container">
        <h2 className="section__title">PLANOS</h2>
        <p className="plans__subtitle">
          Consulte valores e disponibilidade direto na unidade mais próxima.
        </p>
        <div className="plans__grid">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`plan-card ${plan.popular ? "plan-card--popular" : ""}`}
            >
              {plan.popular && (
                <span className="plan-card__badge">MAIS POPULAR</span>
              )}
              <h3 className="plan-card__name">{plan.name}</h3>
              <div className="plan-card__price">
                <span className="plan-card__period">{plan.payment}</span>
                {plan.detail && (
                  <p className="plan-card__detail">{plan.detail}</p>
                )}
              </div>
            </div>
          ))}
        </div>
        <p className="plans__cta-text">
          Para saber valores e aderir ao plano, fale conosco na unidade desejada:
        </p>
        <div style={{ textAlign: "center", marginTop: "1rem" }}>
          <a href="#unidades" className="btn btn--whatsapp">
            Escolha sua Unidade
          </a>
        </div>
      </div>
    </section>
  );
}
