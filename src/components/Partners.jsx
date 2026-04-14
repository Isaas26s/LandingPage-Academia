export default function Partners() {
  return (
    <section className="partners">
      <div className="partners__container">
        <h2 className="section__title">NOSSOS PARCEIROS</h2>
        <div className="partners__grid">
          <div className="partner-card partner-card--wellhub">
            <div className="partner-card__wellhub">
              <span className="partner-card__wellhub-top">Gympass agora é</span>
              <span className="partner-card__wellhub-name">wellhub</span>
            </div>
          </div>
          <div className="partner-card partner-card--totalpass">
            <span className="partner-card__name partner-card__name--totalpass">
              TOTAL<span className="partner-card__name--green">PASS</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
