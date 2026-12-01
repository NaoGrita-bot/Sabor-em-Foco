import { useState } from "react";
import logoImg from "../assets/FullLogoTransparent.png";

function Login({ setPaginaAtiva }) {
  const [modoCadastro, setModoCadastro] = useState(false);

  function handleAutenticar(e) {
    e.preventDefault();
    setPaginaAtiva("inicio");
  }

  return (
    <div className="pagina login-container">
      <div className="login-card">
        <img src={logoImg} alt="Sabor em Foco" className="login-logo" />
        <h2>{modoCadastro ? "Criar Conta" : "Bem-vindo de volta"}</h2>
        <p>
          {modoCadastro
            ? "Cadastre-se para avaliar restaurantes e salvar seus favoritos."
            : "Acesse sua conta no Sabor em Foco Manaus."}
        </p>

        <form onSubmit={handleAutenticar} className="login-form">
          {modoCadastro && (
            <input type="text" placeholder="Seu nome completo" required />
          )}
          <input type="email" placeholder="Seu e-mail" required />
          <input type="password" placeholder="Sua senha" required />

          <button type="submit" className="btn-primario">
            {modoCadastro ? "Cadastrar" : "Entrar"}
          </button>
        </form>

        <button
          type="button"
          className="btn-alternar-login"
          onClick={() => setModoCadastro(!modoCadastro)}
        >
          {modoCadastro
            ? "Já possui conta? Faça login"
            : "Não tem conta? Cadastre-se"}
        </button>
      </div>
    </div>
  );
}

export default Login;