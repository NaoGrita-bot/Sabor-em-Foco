import { MapPin, Star, Heart, ArrowUpRight, ImagePlus } from "lucide-react";

function RestauranteCard({
  restaurante,
  isFavorito,
  onToggleFavorito,
  onSelecionarRestaurante,
}) {
  const estrelasInteiras = Math.round(restaurante.notaMedia);

  return (
    <article
      className="restaurante-card"
      onClick={() => onSelecionarRestaurante(restaurante)}
    >
      {/* FOTO ACIMA DAS INFORMAÇÕES (OU ESPAÇO EM BRANCO PARA PREENCHIMENTO) */}
      <div className="card-foto-wrapper">
        {restaurante.imagem ? (
          <img
            src={restaurante.imagem}
            alt={restaurante.nome}
            className="card-foto"
          />
        ) : (
          <div className="card-foto-vazia">
            <ImagePlus size={32} />
            <span>Espaço reservado para foto</span>
          </div>
        )}

        <span className="card-tag-categoria">{restaurante.categoria}</span>

        <button
          type="button"
          className={`btn-favorito-card ${isFavorito ? "ativo" : ""}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorito(restaurante.id);
          }}
          aria-label="Salvar restaurante"
        >
          <Heart size={18} fill={isFavorito ? "currentColor" : "none"} />
        </button>
      </div>

      {/* INFORMAÇÕES ABAIXO DA FOTO */}
      <div className="card-corpo">
        <h3 className="card-titulo">{restaurante.nome}</h3>

        {/* 1. LOCALIZAÇÃO: BAIRRO E CIDADE */}
        <p className="card-localizacao">
          <MapPin size={15} />
          <span>
            {restaurante.bairro}, {restaurante.cidade}
          </span>
        </p>

        {/* 2. AVALIAÇÕES EM ESTRELAS ABAIXO DO ENDEREÇO */}
        <div className="card-estrelas-box">
          <div className="estrelas-visual">
            {[1, 2, 3, 4, 5].map((num) => (
              <Star
                key={num}
                size={16}
                fill={num <= estrelasInteiras ? "#F5C242" : "transparent"}
                color={num <= estrelasInteiras ? "#F5C242" : "#CCCCCC"}
              />
            ))}
          </div>
          <span className="nota-numero">{restaurante.notaMedia.toFixed(1)}</span>
          <span className="nota-total">({restaurante.totalAvaliacoes})</span>
        </div>

        <div className="card-rodape-acao">
          <span className="link-detalhes">
            Ver detalhes do local <ArrowUpRight size={16} />
          </span>
        </div>
      </div>
    </article>
  );
}

export default RestauranteCard;