import { useState } from "react";
import { Search, ArrowRight, Sparkles } from "lucide-react";
import RestauranteCard from "../components/RestauranteCard";

function Inicio({
  restaurantes,
  favoritos,
  onToggleFavorito,
  onSelecionarRestaurante,
  setPaginaAtiva,
}) {
  const [termoBusca, setTermoBusca] = useState("");

  const destaques = restaurantes.filter(
    (r) =>
      r.nome.toLowerCase().includes(termoBusca.toLowerCase()) ||
      r.bairro.toLowerCase().includes(termoBusca.toLowerCase())
  );

  return (
    <div className="pagina">
      <section className="hero-banner">
        <div className="hero-conteudo">
          <span className="hero-badge">
            <Sparkles size={14} /> Guia Gastronômico de Manaus · AM
          </span>
          <h1>
            Os melhores sabores de <span>Manaus</span> em foco.
          </h1>
          <p>
            Explore restaurantes regionais, peixarias tradicionais e casas
            gastronômicas da nossa cidade em um só lugar.
          </p>

          <div className="hero-busca">
            <Search size={20} />
            <input
              type="text"
              placeholder="Busque por restaurante ou bairro (ex: Ponta Negra, Centro)..."
              value={termoBusca}
              onChange={(e) => setTermoBusca(e.target.value)}
            />
            <button
              type="button"
              onClick={() => setPaginaAtiva("restaurantes")}
            >
              Explorar Todos
            </button>
          </div>
        </div>
      </section>

      <section className="secao-container">
        <div className="secao-cabecalho">
          <div>
            <h2>Restaurantes em Destaque</h2>
            <p>Clique em qualquer card para abrir os detalhes completos</p>
          </div>
          <button
            type="button"
            className="btn-ver-todos"
            onClick={() => setPaginaAtiva("restaurantes")}
          >
            Ver catálogo completo <ArrowRight size={17} />
          </button>
        </div>

        <div className="grid-restaurantes">
          {destaques.map((restaurante) => (
            <RestauranteCard
              key={restaurante.id}
              restaurante={restaurante}
              isFavorito={favoritos.includes(restaurante.id)}
              onToggleFavorito={onToggleFavorito}
              onSelecionarRestaurante={onSelecionarRestaurante}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Inicio;