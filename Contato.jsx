import { FaWhatsapp, FaInstagram } from "react-icons/fa";
import { useState } from "react";
import { Send, CheckCircle2, Store } from "lucide-react";

function Contato() {
  const [enviado, setEnviado] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setEnviado(true);
  }

  return (
    <div className="pagina secao-container">
      <div className="pagina-topo">
        <h1>Contato & Divulgação</h1>
        <p>
          Quer divulgar o seu restaurante no Sabor em Foco ou enviar uma
          sugestão? Fale conosco!
        </p>
      </div>

      <div className="contato-wrapper">
  <div className="contato-info-card">
    <Store size={32} />
    <h2>Divulgue seu Restaurante</h2>
    <p>
      Aumente a visibilidade do seu estabelecimento em Manaus. Nossa
      plataforma funciona exclusivamente como vitrine de divulgação,
      apresentando seus principais pratos, localização, horários e
      avaliações.
    </p>
    <ul>
      <li>Destaque por bairro de Manaus</li>
      <li>Galeria de principais pratos</li>
      <li>Espaço para avaliações de clientes</li>
    </ul>

    <a
      href="https://wa.me/5592999999999?text=Olá!%20Quero%20divulgar%20meu%20restaurante%20no%20Sabor%20em%20Foco."
      target="_blank"
      rel="noreferrer"
      className="btn-whatsapp-contato"
    >
      <FaWhatsapp size={20} /> Falar pelo WhatsApp
    </a>
  </div>

        {enviado ? (
          <div className="contato-sucesso">
            <CheckCircle2 size={48} />
            <h3>Mensagem enviada com sucesso!</h3>
            <p>Nossa equipe de Manaus retornará o contato em breve.</p>
            <button type="button" onClick={() => setEnviado(false)}>
              Enviar outra mensagem
            </button>
          </div>
        ) : (
          <form className="contato-form" onSubmit={handleSubmit}>
            <label>
              Seu Nome ou Nome do Restaurante
              <input type="text" placeholder="Ex: Tambaqui de Ouro" required />
            </label>

            <label>
              E-mail para contato
              <input type="email" placeholder="contato@restaurante.com.br" required />
            </label>

            <label>
              Bairro em Manaus
              <input type="text" placeholder="Ex: Parque 10, Adrianópolis, Centro..." required />
            </label>

            <label>
              Mensagem
              <textarea
                rows="4"
                placeholder="Conte um pouco sobre o restaurante ou sua dúvida..."
                required
              />
            </label>

            <button type="submit" className="btn-primario">
              <Send size={17} /> Enviar Solicitação
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default Contato;