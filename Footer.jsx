import { MapPin } from "lucide-react";
import { FaInstagram, FaFacebookF, FaYoutube, FaWhatsapp } from "react-icons/fa";
import logoDark from "../assets/FullLogo.jpg";

function Footer({ setPaginaAtiva }) {
  function irPara(pagina) {
    setPaginaAtiva(pagina);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-marca">
          <img src={logoDark} alt="Sabor em Foco" className="footer-logo" />
          <p>
            Guia digital dedicado exclusivamente à divulgação da cultura e
            gastronomia de Manaus/AM.
          </p>
        </div>

        <div className="footer-navegacao">
          <h4>Navegação</h4>
          <button onClick={() => irPara("inicio")}>Início</button>
          <button onClick={() => irPara("restaurantes")}>Restaurantes</button>
          <button onClick={() => irPara("salvos")}>Meus Salvos</button>
          <button onClick={() => irPara("sobre")}>Sobre Nós</button>
          <button onClick={() => irPara("contato")}>Divulgue seu Local</button>
        </div>

        <div className="footer-contato">
          <h4>Manaus · Amazonas</h4>
          <p>
            <MapPin size={16} /> Divulgação gastronômica local
          </p>
          <div className="footer-redes">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram size={19} />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <FaFacebookF size={18} />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
            >
              <FaYoutube size={19} />
            </a>
            <a
              href="https://wa.me/5592999999999?text=Olá!%20Gostaria%20de%20divulgar%20meu%20restaurante%20no%20Sabor%20em%20Foco."
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
            >
              <FaWhatsapp size={19} />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        © 2026 Sabor em Foco · Desde 2026. Todos os direitos reservados.
      </div>
    </footer>
  );
}

export default Footer;