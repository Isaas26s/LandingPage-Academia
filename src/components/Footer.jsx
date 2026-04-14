export default function Footer() {
  return (
    <footer id="contato" className="footer">
      <div className="footer__container">
        <div className="footer__brand">
          <img src="/logo-profile.jpg" alt="Halternativa" className="footer__logo-img" />
          <p className="footer__tagline">
            Transformando vidas atraves do movimento no Rio de Janeiro.
          </p>
        </div>
        <div className="footer__links">
          <h4>Navegacao</h4>
          <a href="#sobre">Sobre</a>
          <a href="#unidades">Unidades</a>
          <a href="#planos">Planos</a>
        </div>
        <div className="footer__contact">
          <h4>Contato Geral</h4>
          <p>Email: contato@halternativa.com.br</p>
          <p>Instagram: @halternativa</p>
        </div>
      </div>
      <div className="footer__bottom">
        <p>&copy; {new Date().getFullYear()} Halternativa. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
