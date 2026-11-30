
import { useState } from "react";
import {
  Search,
  Utensils,
  Fish,
  Leaf,
  Heart,
  MapPin,
  Star,
  ArrowRight,
  Bookmark,
  Instagram,
  Facebook,
  Youtube,
  MapPinned,
  Menu,
  X,
} from "lucide-react";

const restaurantes = [
  {
    id: 1,
    nome: "Tucumã Restaurante",
    local: "Ponta Negra, Manaus - AM",
    nota: "4.8",
    avaliacoes: "2.500",
    categoria: "Comida Típica",
    imagem: "/images/tucuma.jpg",
  },
  {
    id: 2,
    nome: "Peixaria do Amazonas",
    local: "Centro, Manaus - AM",
    nota: "4.7",
    avaliacoes: "1.800",
    categoria: "Peixes",
    imagem: "/images/peixaria.jpg",
  },
  {
    id: 3,
    nome: "Restaurante Caxiri",
    local: "Adrianópolis, Manaus - AM",
    nota: "4.6",
    avaliacoes: "1.200",
    categoria: "Comida Típica",
    imagem: "/images/caxiri.jpg",
  },
  {
    id: 4,
    nome: "Banzeiro Cozinha Amazônica",
    local: "Ponta Negra, Manaus - AM",
    nota: "4.9",
    avaliacoes: "3.000",
    categoria: "Peixes",
    imagem: "/images/banzeiro.jpg",
  },
  {
    id: 5,
    nome: "Casa do Bacalhau",
    local: "Centro, Manaus - AM",
    nota: "4.6",
    avaliacoes: "950",
    categoria: "Peixes",
    imagem: "/images/bacalhau.jpg",
  },
  {
    id: 6,
    nome: "Restaurante Nilza",
    local: "Compensa, Manaus - AM",
    nota: "4.7",
    avaliacoes: "1.100",
    categoria: "Carnes",
    imagem: "/images/nilza.jpg",
  },
];

const categorias = [
  { nome: "Todos", icone: <Utensils size={17} /> },
  { nome: "Comida Típica", icone: <Fish size={17} /> },
  { nome: "Peixes", icone: <Fish size={17} /> },
  { nome: "Carnes", icone: <Utensils size={17} /> },
  { nome: "Outros", icone: <Leaf size={17} /> },
];

function Inicio() {
  const [busca, setBusca] = useState("");
  const [categoria, setCategoria] = useState("Todos");
  const [favoritos, setFavoritos] = useState([]);
  const [menuAberto, setMenuAberto] = useState(false);

  const restaurantesFiltrados = restaurantes.filter((restaurante) => {
    const correspondeBusca =
      restaurante.nome.toLowerCase().includes(busca.toLowerCase()) ||
      restaurante.local.toLowerCase().includes(busca.toLowerCase());

    const correspondeCategoria =
      categoria === "Todos" ||
      restaurante.categoria === categoria;

    return correspondeBusca && correspondeCategoria;
  });

  function alternarFavorito(id) {
    setFavoritos((atuais) =>
      atuais.includes(id)
        ? atuais.filter((item) => item !== id)
        : [...atuais, id]
    );
  }

  function buscarRestaurantes(e) {
    e.preventDefault();

    document
      .getElementById("restaurantes")
      ?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="inicio">

      {/* CABEÇALHO */}

      <header className="header" id="inicio">

        <a href="#inicio" className="logo">
          <div className="logo-desenho">
            <Utensils size={34} />
            <Leaf size={21} />
          </div>

          <div className="logo-texto">
            <strong>
              Sabor<br />Amazônico
            </strong>
            <small>Explore · Descubra · Saboreie</small>
          </div>
        </a>

        <button
          className="menu-mobile"
          onClick={() => setMenuAberto(!menuAberto)}
          aria-label="Abrir menu"
        >
          {menuAberto ? <X /> : <Menu />}
        </button>

        <nav className={`nav ${menuAberto ? "nav-aberto" : ""}`}>
          <a
            href="#inicio"
            className="nav-ativo"
            onClick={() => setMenuAberto(false)}
          >
            Início
          </a>

          <a
            href="#restaurantes"
            onClick={() => setMenuAberto(false)}
          >
            Restaurantes
          </a>

          <a
            href="#sobre"
            onClick={() => setMenuAberto(false)}
          >
            Sobre Nós
          </a>

          <a
            href="#contato"
            onClick={() => setMenuAberto(false)}
          >
            Contato
          </a>
        </nav>

        <a href="#favoritos" className="salvos">
          <Bookmark size={16} />
          <span>Salvos</span>

          {favoritos.length > 0 && (
            <span className="contador">
              {favoritos.length}
            </span>
          )}
        </a>

      </header>

      {/* BANNER PRINCIPAL */}

      <section className="hero">
        <div className="hero-conteudo">
          <h1>
            Restaurantes<br />
            Regionais de<br />
            <span>Manaus</span>
          </h1>

          <p>
            Descubra os melhores sabores<br />
            da nossa terra!
          </p>
        </div>
      </section>

      {/* PESQUISA */}

      <section className="pesquisa-area">
        <form className="pesquisa" onSubmit={buscarRestaurantes}>
          <Search size={21} className="pesquisa-icone" />

          <input
            type="text"
            placeholder="Busque por um restaurante..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />

          <button type="submit">
            <Search size={15} />
            Buscar
          </button>
        </form>
      </section>

      {/* CATEGORIAS */}

      <section className="categorias">
        {categorias.map((item) => (
          <button
            key={item.nome}
            className={
              categoria === item.nome
                ? "categoria categoria-ativa"
                : "categoria"
            }
            onClick={() => setCategoria(item.nome)}
          >
            {item.icone}
            <span>{item.nome}</span>
          </button>
        ))}
      </section>

      {/* RESTAURANTES */}

      <main>
        <section className="restaurantes" id="restaurantes">

          <div className="titulo-secao">
            <span className="linha-titulo"></span>

            <h2>
              Conheça os <em>Restaurantes</em>
            </h2>

            <span className="linha-titulo"></span>
          </div>

          <p className="subtitulo-secao">
            Experiências gastronômicas únicas em Manaus
          </p>

          <div className="grade-restaurantes">

            {restaurantesFiltrados.length > 0 ? (
              restaurantesFiltrados.map((restaurante) => (
                <article
                  className="card-restaurante"
                  key={restaurante.id}
                >
                  <div className="card-imagem">
                    <img
                      src={restaurante.imagem}
                      alt={restaurante.nome}
                    />

                    <button
                      className={`botao-favorito ${
                        favoritos.includes(restaurante.id)
                          ? "favorito-ativo"
                          : ""
                      }`}
                      onClick={() =>
                        alternarFavorito(restaurante.id)
                      }
                      aria-label="Adicionar aos favoritos"
                    >
                      <Heart
                        size={21}
                        fill={
                          favoritos.includes(restaurante.id)
                            ? "currentColor"
                            : "none"
                        }
                      />
                    </button>
                  </div>

                  <div className="card-info">
                    <h3>{restaurante.nome}</h3>

                    <p className="localizacao">
                      <MapPin size={13} />
                      {restaurante.local}
                    </p>

                    <div className="card-rodape">
                      <div className="avaliacao">
                        <Star
                          size={14}
                          fill="#f5b91d"
                          color="#f5b91d"
                        />

                        <span>{restaurante.nota}</span>

                        <small>
                          ({restaurante.avaliacoes} avaliações)
                        </small>
                      </div>

                      <a
                        href={`/restaurantes/${restaurante.id}`}
                        className="ver-mais"
                      >
                        Ver mais
                        <ArrowRight size={13} />
                      </a>
                    </div>
                  </div>
                </article>
              ))
            ) : (
              <div className="sem-resultados">
                <Search size={35} />
                <h3>Nenhum restaurante encontrado</h3>
                <p>Tente outra pesquisa ou categoria.</p>

                <button
                  onClick={() => {
                    setBusca("");
                    setCategoria("Todos");
                  }}
                >
                  Limpar filtros
                </button>
              </div>
            )}

          </div>
        </section>

        {/* FAVORITOS */}

        <section className="favoritos" id="favoritos">
          <h2>Seus restaurantes salvos</h2>

          {favoritos.length === 0 ? (
            <p>Você ainda não salvou nenhum restaurante.</p>
          ) : (
            <p>
              Você salvou {favoritos.length} restaurante(s).
            </p>
          )}
        </section>
      </main>

      {/* BANNER PROMOCIONAL */}

      <section className="banner-promo" id="sobre">

        <div className="promo-titulo">
          <h2>
            A culinária amazônica<br />
            em cada detalhe!
          </h2>

          <span className="detalhe-amarelo"></span>
        </div>

        <div className="promo-divisor"></div>

        <p>
          Sabores únicos, ingredientes regionais<br />
          e uma experiência inesquecível em<br />
          Manaus.
        </p>

        <a href="#restaurantes" className="promo-botao">
          Saiba mais
          <ArrowRight size={15} />
        </a>

      </section>

      {/* RODAPÉ */}

      <footer className="footer" id="contato">

        <div className="footer-conteudo">

          <a href="#inicio" className="logo footer-logo">
            <div className="logo-desenho">
              <Utensils size={34} />
              <Leaf size={21} />
            </div>

            <div className="logo-texto">
              <strong>
                Sabor<br />Amazônico
              </strong>

              <small>Explore · Descubra · Saboreie</small>
            </div>
          </a>

          <nav className="footer-links">
            <a href="#inicio">Início</a>
            <span>|</span>
            <a href="#restaurantes">Restaurantes</a>
            <span>|</span>
            <a href="#sobre">Sobre Nós</a>
            <span>|</span>
            <a href="#contato">Contato</a>
          </nav>

          <div className="redes-sociais">
            <a href="#contato" aria-label="Instagram">
              <Instagram size={17} />
            </a>

            <a href="#contato" aria-label="Facebook">
              <Facebook size={17} />
            </a>

            <a href="#contato" aria-label="Youtube">
              <Youtube size={17} />
            </a>

            <a href="#contato" aria-label="Localização">
              <MapPinned size={17} />
            </a>
          </div>

        </div>

        <div className="copyright">
          © 2026 Sabor Amazônico. Todos os direitos reservados.
        </div>

      </footer>

    </div>
  );
}

export default Inicio;
