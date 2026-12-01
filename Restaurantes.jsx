import { useState } from "react";
import { Search, Filter } from "lucide-react";
import RestauranteCard from "../components/RestauranteCard";

function Restaurantes({
  restaurantes,
  favoritos,
  onToggleFavorito,
  onSelecionarRestaurante,
}) {
  const [busca, setBusca] = useState("");
  const [categoriaSelecionada, setCategoriaSelecionada] = useState("Todos");
  const [bairroSelecionado, setBairroSelecionado] = useState("Todos");

  const categorias = ["Todos", "Comida Típica", "Peixes", "Carnes", "Cafeterias"];
  const bairros = ["Todos", ...new Set(restaurantes.map((r) => r.bairro))];

  const filtrados = restaurantes.filter((r) => {
    const matchBusca =
      r.nome.toLowerCase().includes(busca.toLowerCase()) ||
      r.bairro.toLowerCase().includes(busca.toLowerCase());
    const matchCat =
      categoriaSelecionada === "Todos" || r.categoria === categoriaSelecionada;
    const matchBairro =
      bairroSelecionado === "Todos" || r.bairro === bairroSelecionado;

    return matchBusca && matchCat && matchBairro;
  });

  return (
    <div className="pagina secao-container">
      <div className="pagina-topo">
        <h1>Catálogo de Restaurantes em Manaus</h1>
        <p>Descubra lugares incríveis separados por bairro e especialidade</p>
      </div>

      <div className="barra-filtros">
        <div className="filtro-input">
          <Search size={18} />
          <input
            type="text"
            placeholder="Pesquisar restaurante..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
        </div>

        <div className="filtro-select">
          <Filter size={17} />
          <select
            value={bairroSelecionado}
            onChange={(e) => setBairroSelecionado(e.target.value)}
          >
            {bairros.map((b) => (
              <option key={b} value={b}>
                {b === "Todos" ? "Todos os Bairros" : b}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="chips-categorias">
        {categorias.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`chip ${categoriaSelecionada === cat ? "ativo" : ""}`}
            onClick={() => setCategoriaSelecionada(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtrados.length > 0 ? (
        <div className="grid-restaurantes">
          {filtrados.map((restaurante) => (
            <RestauranteCard
              key={restaurante.id}
              restaurante={restaurante}
              isFavorito={favoritos.includes(restaurante.id)}
              onToggleFavorito={onToggleFavorito}
              onSelecionarRestaurante={onSelecionarRestaurante}
            />
          ))}
        </div>
      ) : (
        <div className="estado-vazio">
          <p>Nenhum restaurante encontrado com esses filtros.</p>
          <button
            type="button"
            onClick={() => {
              setBusca("");
              setCategoriaSelecionada("Todos");
              setBairroSelecionado("Todos");
            }}
          >
            Limpar Filtros
          </button>
        </div>
      )}
    </div>
  );
}

export default Restaurantes;