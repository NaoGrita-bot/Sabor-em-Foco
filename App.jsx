import { useState } from "react";
import "./App.css";
import { restaurantesIniciais } from "./data/restaurantesData";

import Header from "./components/Header";
import Footer from "./components/Footer";
import RestauranteDrawer from "./components/RestauranteDrawer";

import Inicio from "./pages/Inicio";
import Restaurantes from "./pages/Restaurantes";
import Salvos from "./pages/Salvos";
import Sobre from "./pages/Sobre";
import Contato from "./pages/Contato";
import Login from "./pages/Login";

function App() {
  const [paginaAtiva, setPaginaAtiva] = useState("inicio");
  const [restaurantes, setRestaurantes] = useState(restaurantesIniciais);
  const [favoritos, setFavoritos] = useState([]);
  const [restauranteSelecionadoId, setRestauranteSelecionadoId] = useState(null);

  const restauranteAtivo =
    restaurantes.find((r) => r.id === restauranteSelecionadoId) || null;

  function alternarFavorito(id) {
    setFavoritos((atuais) =>
      atuais.includes(id)
        ? atuais.filter((item) => item !== id)
        : [...atuais, id]
    );
  }

  function adicionarAvaliacao(restauranteId, novaAvaliacao) {
    setRestaurantes((listaAtual) =>
      listaAtual.map((rest) => {
        if (rest.id !== restauranteId) return rest;

        const novoTotal = rest.totalAvaliacoes + 1;
        const novaMedia =
          (rest.notaMedia * rest.totalAvaliacoes + novaAvaliacao.estrelas) /
          novoTotal;

        return {
          ...rest,
          notaMedia: novaMedia,
          totalAvaliacoes: novoTotal,
          avaliacoesLista: [novaAvaliacao, ...rest.avaliacoesLista],
        };
      })
    );
  }

  return (
    <div className="app-wrapper">
      {/* CABEÇALHO FIXO */}
      <Header
        paginaAtiva={paginaAtiva}
        setPaginaAtiva={setPaginaAtiva}
        totalSalvos={favoritos.length}
      />

      {/* CONTEÚDO PRINCIPAL (DESFOCADO QUANDO UM CARD É ABERTO) */}
      <div className={`conteudo-principal ${restauranteAtivo ? "fundo-desfocado" : ""}`}>
        {paginaAtiva === "inicio" && (
          <Inicio
            restaurantes={restaurantes}
            favoritos={favoritos}
            onToggleFavorito={alternarFavorito}
            onSelecionarRestaurante={(r) => setRestauranteSelecionadoId(r.id)}
            setPaginaAtiva={setPaginaAtiva}
          />
        )}

        {paginaAtiva === "restaurantes" && (
          <Restaurantes
            restaurantes={restaurantes}
            favoritos={favoritos}
            onToggleFavorito={alternarFavorito}
            onSelecionarRestaurante={(r) => setRestauranteSelecionadoId(r.id)}
          />
        )}

        {paginaAtiva === "salvos" && (
          <Salvos
            restaurantes={restaurantes}
            favoritos={favoritos}
            onToggleFavorito={alternarFavorito}
            onSelecionarRestaurante={(r) => setRestauranteSelecionadoId(r.id)}
            setPaginaAtiva={setPaginaAtiva}
          />
        )}

        {paginaAtiva === "sobre" && <Sobre />}
        {paginaAtiva === "contato" && <Contato />}
        {paginaAtiva === "login" && <Login setPaginaAtiva={setPaginaAtiva} />}

        <Footer setPaginaAtiva={setPaginaAtiva} />
      </div>

      {/* GAVETA LATERAL DIREITA FOCADA NO CARD CLICADO */}
      <RestauranteDrawer
        restaurante={restauranteAtivo}
        onClose={() => setRestauranteSelecionadoId(null)}
        onAdicionarAvaliacao={adicionarAvaliacao}
      />
    </div>
  );
}

export default App;