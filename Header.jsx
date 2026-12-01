import { useState } from "react";
import { Bookmark, Menu, X, User } from "lucide-react";
import logoImg from "../assets/FullLogoTransparent.png";

function Header({ paginaAtiva, setPaginaAtiva, totalSalvos }) {
  const [menuMobile, setMenuMobile] = useState(false);

  const links = [
    { id: "inicio", label: "Início" },
    { id: "restaurantes", label: "Restaurantes" },
    { id: "sobre", label: "Sobre Nós" },
    { id: "contato", label: "Contato" },
  ];

  function navegar(id) {
    setPaginaAtiva(id);
    setMenuMobile(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <header className="header-fixo">
      <div className="header-container">
        <button
          type="button"
          className="logo-btn"
          onClick={() => navegar("inicio")}
        >
          <img
            src={logoImg}
            alt="Sabor em Foco"
            className="logo-imagem"
          />
          <div className="logo-info">
            <span className="logo-titulo">SABOR EM FOCO</span>
            <span className="logo-subtitulo">Manaus · AM</span>
          </div>
        </button>

        <button
          type="button"
          className="btn-menu-mobile"
          onClick={() => setMenuMobile(!menuMobile)}
          aria-label="Abrir menu"
        >
          {menuMobile ? <X size={24} /> : <Menu size={24} />}
        </button>

        <nav className={`nav-links ${menuMobile ? "aberto" : ""}`}>
          {links.map((link) => (
            <button
              key={link.id}
              type="button"
              className={`nav-item ${
                paginaAtiva === link.id ? "nav-item-ativo" : ""
              }`}
              onClick={() => navegar(link.id)}
            >
              {link.label}
              {paginaAtiva === link.id && <span className="indicador-ativo" />}
            </button>
          ))}
        </nav>

        <div className="header-acoes">
          <button
            type="button"
            className={`btn-salvos ${
              paginaAtiva === "salvos" ? "btn-salvos-ativo" : ""
            }`}
            onClick={() => navegar("salvos")}
          >
            <Bookmark size={17} />
            <span>Salvos</span>
            {totalSalvos > 0 && (
              <span className="badge-salvos">{totalSalvos}</span>
            )}
          </button>

          <button
            type="button"
            className={`btn-login-nav ${
              paginaAtiva === "login" ? "btn-login-ativo" : ""
            }`}
            onClick={() => navegar("login")}
          >
            <User size={17} />
            <span>Entrar</span>
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;