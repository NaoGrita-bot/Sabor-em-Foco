import { Bookmark } from "lucide-react";
import RestauranteCard from "../components/RestauranteCard";

function Salvos({
  restaurantes,
  favoritos,
  onToggleFavorito,
  onSelecionarRestaurante,
  setPaginaAtiva,
}) {
  const listaSalvos = restaurantes.filter((r) => favoritos.includes(r.id));

  return (
    <div className="pagina secao-container">
      <div className="pagina-topo">
        <h1>Meus Restaurantes Salvos</h1>
        <p>Sua lista pessoal de lugares para visitar em Manaus</p>
      </div>

      {listaSalvos.length > 0 ? (
        <div className="grid-restaurantes">
          {listaSalvos.map((restaurante) => (
            <RestauranteCard
              key={restaurante.id}
              restaurante={restaurante}
              isFavorito={true}
              onToggleFavorito={onToggleFavorito}
              onSelecionarRestaurante={onSelecionarRestaurante}
            />
          ))}
        </div>
      ) : (
        <div className="estado-vazio">
          <Bookmark size={40} />
          <h3>Você ainda não salvou nenhum restaurante</h3>
          <p>Clique no coração nos cards para guardar seus favoritos aqui.</p>
          <button
            type="button"
            onClick={() => setPaginaAtiva("restaurantes")}
          >
            Explorar Restaurantes
          </button>
        </div>
      )}
    </div>
  );
}

export default Salvos;