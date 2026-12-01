import { useState } from "react";
import {
  X,
  MapPin,
  Clock,
  Star,
  Utensils,
  ThumbsUp,
  MessageSquare,
  ImagePlus,
  Send,
} from "lucide-react";

function RestauranteDrawer({ restaurante, onClose, onAdicionarAvaliacao }) {
  const [autor, setAutor] = useState("");
  const [estrelas, setEstrelas] = useState(5);
  const [comentario, setComentario] = useState("");

  if (!restaurante) return null;

  function enviarAvaliacao(e) {
    e.preventDefault();
    if (!autor.trim() || !comentario.trim()) return;

    onAdicionarAvaliacao(restaurante.id, {
      id: Date.now(),
      autor,
      estrelas: Number(estrelas),
      data: new Date().toLocaleDateString("pt-BR"),
      comentario,
    });

    setAutor("");
    setEstrelas(5);
    setComentario("");
  }

  return (
    <div className="drawer-overlay" onClick={onClose}>
      <aside
        className="drawer-lateral"
        onClick={(e) => e.stopPropagation()}
        aria-label="Detalhes do restaurante"
      >
        <button
          type="button"
          className="drawer-fechar"
          onClick={onClose}
          aria-label="Fechar detalhes"
        >
          <X size={22} />
        </button>

        {/* IMAGEM DE CAPA OU ESPAÇO EM BRANCO */}
        <div className="drawer-capa">
          {restaurante.imagem ? (
            <img src={restaurante.imagem} alt={restaurante.nome} />
          ) : (
            <div className="drawer-capa-vazia">
              <ImagePlus size={38} />
              <span>Foto do restaurante não cadastrada</span>
            </div>
          )}
          <span className="drawer-categoria">{restaurante.categoria}</span>
        </div>

        <div className="drawer-conteudo">
          <div className="drawer-cabecalho-info">
            <h2>{restaurante.nome}</h2>
            <div className="drawer-satisfacao">
              <ThumbsUp size={15} />
              <span>{restaurante.satisfacao}</span>
            </div>
          </div>

          <p className="drawer-descricao">{restaurante.descricao}</p>

          {/* INFORMAÇÕES GERAIS */}
          <div className="drawer-bloco-info">
            <div className="info-linha">
              <MapPin size={18} className="icone-destaque" />
              <div>
                <strong>Endereço Completo</strong>
                <p>{restaurante.enderecoCompleto}</p>
              </div>
            </div>

            <div className="info-linha">
              <Clock size={18} className="icone-destaque" />
              <div>
                <strong>Horário de Funcionamento</strong>
                <p>{restaurante.horario}</p>
              </div>
            </div>
          </div>

          {/* PRINCIPAIS PRATOS */}
          <div className="drawer-secao">
            <h3>
              <Utensils size={18} /> Principais Pratos
            </h3>
            <ul className="lista-pratos">
              {restaurante.principaisPratos.map((prato, index) => (
                <li key={index}>{prato}</li>
              ))}
            </ul>
          </div>

          {/* AVALIAÇÕES COMPLETAS */}
          <div className="drawer-secao">
            <div className="avaliacoes-topo">
              <h3>
                <MessageSquare size={18} /> Avaliações ({restaurante.totalAvaliacoes})
              </h3>
              <div className="nota-geral-badge">
                <Star size={16} fill="#F5C242" color="#F5C242" />
                <strong>{restaurante.notaMedia.toFixed(1)}</strong> / 5.0
              </div>
            </div>

            {/* FORMULÁRIO PARA NOVA AVALIAÇÃO */}
            <form className="form-avaliacao" onSubmit={enviarAvaliacao}>
              <h4>Deixe sua avaliação sobre o local</h4>
              <div className="form-avaliacao-linha">
                <input
                  type="text"
                  placeholder="Seu nome"
                  value={autor}
                  onChange={(e) => setAutor(e.target.value)}
                  required
                />
                <select
                  value={estrelas}
                  onChange={(e) => setEstrelas(e.target.value)}
                >
                  <option value={5}>★★★★★ (5)</option>
                  <option value={4}>★★★★☆ (4)</option>
                  <option value={3}>★★★☆☆ (3)</option>
                  <option value={2}>★★☆☆☆ (2)</option>
                  <option value={1}>★☆☆☆☆ (1)</option>
                </select>
              </div>
              <textarea
                rows="2"
                placeholder="Conte como foi sua experiência neste restaurante..."
                value={comentario}
                onChange={(e) => setComentario(e.target.value)}
                required
              />
              <button type="submit" className="btn-enviar-avaliacao">
                <Send size={15} /> Publicar Avaliação
              </button>
            </form>

            {/* LISTA DE COMENTÁRIOS */}
            <div className="comentarios-lista">
              {restaurante.avaliacoesLista.map((av) => (
                <div key={av.id} className="comentario-item">
                  <div className="comentario-header">
                    <strong>{av.autor}</strong>
                    <span>{av.data}</span>
                  </div>
                  <div className="comentario-estrelas">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star
                        key={n}
                        size={13}
                        fill={n <= av.estrelas ? "#F5C242" : "transparent"}
                        color={n <= av.estrelas ? "#F5C242" : "#CCCCCC"}
                      />
                    ))}
                  </div>
                  <p>{av.comentario}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}

export default RestauranteDrawer;