export const restaurantesIniciais = [
  // ================= COMIDA TÍPICA =================
  {
    id: 1,
    nome: "Restaurante Banzeiro Manaus",
    categoria: "Comida Típica",
    bairro: "Nossa Sra. das Graças",
    cidade: "Manaus - AM",
    enderecoCompleto: "R. Libertador, 102 - Nossa Sra. das Graças, Manaus - AM, 69053-090",
    horario: "Segunda a Sábado: 11h30 às 15h30 e 18h30 às 23h00 | Domingo: 11h00 às 16h00",
    notaMedia: 4.7,
    totalAvaliacoes: 128,
    satisfacao: "98% de aprovação",
    imagem: "https://d2ggymwysgdto.cloudfront.net/1783102695526-1787e35f.jpg",
    descricao:
      "Referência nacional em gastronomia amazônica, unindo ingredientes nativos como tucupi, jambu e formiga saúva a técnicas contemporâneas em um ambiente acolhedor.",
    principaisPratos: [
      "Costela de Tambaqui Frita",
      "Banda de Tambaqui Moqueada",
      "Pirarucu Amazônico no Tucupi",
      "Sorvete de Cupuaçu com Castanha"
    ],
    avaliacoesLista: [
      {
        id: 101,
        autor: "Mariana Silva",
        estrelas: 5,
        data: "15/11/2026",
        comentario: "A costela de tambaqui é simplesmente inesquecível! Atendimento impecável."
      },
      {
        id: 102,
        autor: "Carlos Eduardo",
        estrelas: 5,
        data: "02/11/2026",
        comentario: "Ambiente muito agradável, drinks autorais excelentes e pratos bem servidos."
      }
    ]
  },
  {
    id: 2,
    nome: "Caxiri Manaus",
    categoria: "Comida Típica",
    bairro: "Centro",
    cidade: "Manaus - AM",
    enderecoCompleto: "Rua 10 de Julho, 495 - Centro, Manaus - AM, 69010-060",
    horario: "Terça a Sábado: 11h30 às 15h00 e 19h00 às 22h00 | Domingo: 11h30 às 15h00",
    notaMedia: 4.5,
    totalAvaliacoes: 96,
    satisfacao: "94% de aprovação",
    imagem: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0c/eb/e2/24/vista-para-o-teatro-amazonas.jpg?w=500&h=-1&s=1",
    descricao:
      "Localizado no Largo de São Sebastião, oferece uma releitura criativa e sofisticada dos ingredientes amazônicos, valorizando produtores locais e sabores da floresta.",
    principaisPratos: [
      "Filé de Pirarucu com Crosta de Castanha",
      "Risoto de Tucupi com Jambu",
      "Carpaccio de Pirarucu Defumado",
      "Mousse de Taperebá"
    ],
    avaliacoesLista: [
      {
        id: 201,
        autor: "Beatriz Nogueira",
        estrelas: 5,
        data: "25/11/2026",
        comentario: "Experiência gastronômica incrível! O risoto de tucupi tem o equilíbrio perfeito."
      },
      {
        id: 202,
        autor: "Lucas Mendes",
        estrelas: 4,
        data: "12/11/2026",
        comentario: "Pratos muito bem apresentados e ambiente intimista no coração do centro histórico."
      }
    ]
  },

  // ================= PEIXES =================
  {
    id: 3,
    nome: "Tambaqui de Banda",
    categoria: "Peixes",
    bairro: "Centro",
    cidade: "Manaus - AM",
    enderecoCompleto: "R. José Clemente, 596 - Centro, Manaus - AM, 69010-070",
    horario: "Todos os dias: 11h00 às 23h00",
    notaMedia: 4.6,
    totalAvaliacoes: 215,
    satisfacao: "96% de aprovação",
    imagem: "https://media-cdn.tripadvisor.com/media/photo-s/0a/97/cc/f3/tambaqui-de-banda-restaurante.jpg",
    descricao:
      "Casa clássica localizada bem em frente ao Teatro Amazonas, famosa pelo preparo tradicional de peixes regionais na brasa e petiscos típicos da região.",
    principaisPratos: [
      "Banda de Tambaqui Assada na Brasa",
      "Costela de Tambaqui no Tucupi com Jambu",
      "Tacacá Tradicional",
      "Bolinho de Pirarucu"
    ],
    avaliacoesLista: [
      {
        id: 301,
        autor: "Fernanda Lima",
        estrelas: 5,
        data: "20/11/2026",
        comentario: "Comer tambaqui assado olhando para o Teatro Amazonas não tem preço. Recomendo demais!"
      },
      {
        id: 302,
        autor: "Roberto Almeida",
        estrelas: 4,
        data: "10/11/2026",
        comentario: "Peixe muito fresco e bem temperado. Costuma lotar nos fins de semana, vale chegar cedo."
      }
    ]
  },
  {
    id: 4,
    nome: "Amazônico Peixaria Regional",
    categoria: "Peixes",
    bairro: "Parque Dez de Novembro",
    cidade: "Manaus - AM",
    enderecoCompleto: "Av. Darcy Vargas, 226 - Parque Dez de Novembro, Manaus - AM, 69055-035",
    horario: "Terça a Domingo: 11h00 às 22h30",
    notaMedia: 4.7,
    totalAvaliacoes: 152,
    satisfacao: "97% de aprovação",
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBUlmrZRkEpMPYd2a-a6lAdiZ34AMvu8IurcuXXrDfyQqiLa5bZNP_pIzx&s=10",
    descricao:
      "Referência em peixes amazônicos frescos preparados na hora, oferecendo desde opções assadas na brasa até ensopados tradicionais com farinha do Uarini.",
    principaisPratos: [
      "Matrinxã Recheada Assada",
      "Tambaqui sem Espinha na Brasa",
      "Caldeirada de Tucunaré",
      "Creme de Cupuaçu"
    ],
    avaliacoesLista: [
      {
        id: 401,
        autor: "André Santos",
        estrelas: 5,
        data: "29/11/2026",
        comentario: "A matrinxã recheada é a melhor da cidade! Acompanha baião de dois e farinha do Uarini crocante."
      },
      {
        id: 402,
        autor: "Patrícia Gomes",
        estrelas: 5,
        data: "14/11/2026",
        comentario: "Atendimento rápido mesmo no horário de pico do almoço de domingo."
      }
    ]
  },

  // ================= CARNES =================
  {
    id: 5,
    nome: "Churrascaria Coqueiro Verde",
    categoria: "Carnes",
    bairro: "Parque 10 de Novembro",
    cidade: "Manaus - AM",
    enderecoCompleto: "R. Misushiro, 131 - Parque 10 de Novembro, Manaus - AM, 69054-672",
    horario: "Segunda a Sábado: 11h00 às 22h00 | Domingo: 11h00 às 16h00",
    notaMedia: 4.9,
    totalAvaliacoes: 340,
    satisfacao: "99% de aprovação",
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGHfzPL3DAVvNziJcpqF0bo4VJgNp3KZCYlJLhvevblYvv_ipYObaZEWU&s=10",
    descricao:
      "Tradição em Manaus desde 1984, reconhecida por servir a carne de sol mais famosa da cidade acompanhada de guarnições regionais e nordestinas.",
    principaisPratos: [
      "Carne de Sol na Brasa Completa",
      "Escondidinho de Carne de Sol",
      "Bolinho de Macaxeira com Queijo Coalho",
      "Baião de Dois Cremoso"
    ],
    avaliacoesLista: [
      {
        id: 501,
        autor: "Ricardo Oliveira",
        estrelas: 5,
        data: "27/11/2026",
        comentario: "A carne de sol desmancha na boca! O bolinho de macaxeira de entrada é obrigatório."
      },
      {
        id: 502,
        autor: "Camila Vasconcelos",
        estrelas: 5,
        data: "19/11/2026",
        comentario: "Melhor custo-benefício para almoço em família no Parque 10."
      }
    ]
  },
  {
    id: 6,
    nome: "La Vaca Negra - Parrilla",
    categoria: "Carnes",
    bairro: "Adrianópolis",
    cidade: "Manaus - AM",
    enderecoCompleto: "R. Belo Horizonte, 45 - Adrianópolis, Manaus - AM, 69057-060",
    horario: "Segunda a Domingo: 11h30 às 23h00",
    notaMedia: 4.9,
    totalAvaliacoes: 189,
    satisfacao: "98% de aprovação",
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRp1bWnUuUXN1IZsv6qZrwIuhxcKeUOAJq4JxcCzOZuJmK79wEoHm2jOCI&s=10",
    descricao:
      "Especializada em cortes nobres argentinos preparados na autêntica parrilla, combinando técnicas clássicas de fogo e brasa com uma carta selecionada de vinhos.",
    principaisPratos: [
      "Bife de Chorizo na Parrilla",
      "Ancho Argentino Premium",
      "Empanadas Criollas",
      "Papas Rusticas com Chimichurri"
    ],
    avaliacoesLista: [
      {
        id: 601,
        autor: "Thiago Martins",
        estrelas: 5,
        data: "24/11/2026",
        comentario: "Ponto da carne perfeito e atendimento de altíssimo nível. Melhor parrilla de Manaus."
      },
      {
        id: 602,
        autor: "Renata Souza",
        estrelas: 5,
        data: "09/11/2026",
        comentario: "Ambiente sofisticado e aconchegante, ideal para jantares especiais."
      }
    ]
  },

  // ================= CAFETERIAS =================

];
