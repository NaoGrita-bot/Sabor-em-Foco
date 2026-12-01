function Sobre() {
  return (
    <main className="pagina secao-container sobre-pagina">
      <section className="sobre-hero-card">
        <h1>Sobre o Sabor em Foco</h1>
        <p>
          Descubra novos sabores, explore restaurantes em Manaus/AM e encontre
          experiências gastronômicas incríveis!
        </p>
      </section>

      <section className="sobre-grid">
        <div className="sobre-box">
          <h2>Quem Somos</h2>
          <p>
            O <strong>Sabor em Foco</strong> nasceu em 2026 com o propósito de
            valorizar e divulgar a cena gastronômica de Manaus. Somos uma
            vitrine digital dedicada exclusivamente a conectar pessoas aos
            melhores restaurantes, peixarias, cafeterias e casas regionais da
            cidade.
          </p>
        </div>

        <div className="sobre-box">
          <h2>Nossa Missão e Visão</h2>
          <p>
            Facilitar a descoberta de novos lugares para comer, dando
            visibilidade tanto aos restaurantes tradicionais quanto aos novos
            empreendimentos locais, sem intermediação de vendas — nosso foco é
            100% na divulgação e experiência.
          </p>
        </div>
      </section>

      <section className="sobre-valores">
        <h2>Nossos Valores</h2>
        <div className="valores-cards">
          <div className="valor-item">
            <strong>Qualidade</strong>
            <p>Valorizar estabelecimentos e experiências autênticas.</p>
          </div>
          <div className="valor-item">
            <strong>Cultura Regional</strong>
            <p>Enaltecer os ingredientes e sabores únicos do Amazonas.</p>
          </div>
          <div className="valor-item">
            <strong>Transparência</strong>
            <p>Avaliações reais da comunidade para ajudar na escolha.</p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Sobre;