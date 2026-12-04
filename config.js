/* ==========================================================
   CONFIG DO CLIENTE — é só isso que você edita.
   Fotos: link da internet OU arquivo local ("fotos/cabelo1.jpg").
   As fotos de exemplo são do Unsplash (gratuitas). Troque
   pelas fotos reais do cliente quando ele fechar.
   ========================================================== */
const U = (id, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

window.SITE = {
  preview: true,                 // true = faixa de prévia + não aparece no Google. Troque para false ao publicar.
  mostrarModelos: true,          // mostra no rodapé os botões "Modelo 1 / Modelo 2" para o cliente escolher. false = esconde.

  nome: "Bella Mar",
  subtitulo: "Studio de beleza",
  slogan: "Salão de beleza em Mongaguá",
  descricao: "Cabelo, unhas e estética com carinho e hora marcada, pertinho da praia.",
  logo: "",                      // ex.: "fotos/logo.png"
  corDestaque: "",               // opcional. Ex.: "#c08497". Vazio = rosé.

  whatsapp: "5513999999999",
  telefoneExibicao: "(13) 99999-9999",
  instagram: "studiobellamar",
  endereco: "Rua Bahia, 250 - Vera Cruz",
  cidade: "Mongaguá - SP",
  mapsQuery: "",

  hero: {
    // Use *asteriscos* para a palavra em itálico colorido
    titulo: "Realce a sua *beleza natural*",
    texto: "Coloração, mechas, unhas e estética num espaço acolhedor, pensado para você relaxar enquanto se cuida.",
    foto: U("1580618672591-eb180b1a973f", 1100),
    fotoCirculo: U("1521590832167-7bcbfaa6381f", 500)
  },
  notaGoogle: "5,0",
  totalClientes: "+5 mil",
  fotosClientes: [U("1580489944761-15a19d654956", 120), U("1489278353717-f64c6ee8a4d2", 120), U("1548382131-e0ebb1f0cdea", 120), U("1564564295391-7f24f26f568b", 120)],

  valores: ["Produtos profissionais", "Hora marcada", "Café e mimos", "Ambiente climatizado", "Parcelamos no cartão"],

  textoServicos: "Valores a partir de. O preço final depende do comprimento e volume do cabelo.",
  servicos: [
    {
      categoria: "Cabelo", foto: U("1634449571010-02389ed0f9b0", 700),
      itens: [
        { nome: "Corte feminino", preco: "R$ 70" },
        { nome: "Escova", preco: "R$ 50" },
        { nome: "Hidratação profunda", preco: "R$ 90" },
        { nome: "Progressiva", preco: "R$ 200", descricao: "Aprox. 3h" },
        { nome: "Penteado", preco: "R$ 120" },
        { nome: "Cronograma capilar", preco: "R$ 250", descricao: "4 sessões" }
      ]
    },
    {
      categoria: "Coloração", foto: U("1562322140-8baeececf3df", 700),
      itens: [
        { nome: "Coloração raiz", preco: "R$ 120" },
        { nome: "Mechas / luzes", preco: "R$ 280" },
        { nome: "Morena iluminada", preco: "R$ 350" },
        { nome: "Tonalização", preco: "R$ 90" }
      ]
    },
    {
      categoria: "Unhas", foto: U("1604654894610-df63bc536371", 700),
      itens: [
        { nome: "Mão", preco: "R$ 30" },
        { nome: "Pé", preco: "R$ 35" },
        { nome: "Pé e mão", preco: "R$ 60" },
        { nome: "Alongamento em gel", preco: "R$ 150" },
        { nome: "Manutenção do gel", preco: "R$ 90" }
      ]
    },
    {
      categoria: "Estética", foto: U("1589710751893-f9a6770ad71b", 700),
      itens: [
        { nome: "Design de sobrancelha", preco: "R$ 35" },
        { nome: "Design com henna", preco: "R$ 45" },
        { nome: "Extensão de cílios", preco: "R$ 160" },
        { nome: "Limpeza de pele", preco: "R$ 120", descricao: "Aprox. 1h" }
      ]
    }
  ],

  // Antes e depois arrastável. Se "antes" ficar vazio, usa a foto "depois" sem cor como exemplo.
  antesDepois: {
    titulo: "Resultados que *falam por si*",
    texto: [
      "Cada atendimento começa com uma conversa: entendemos o seu estilo, a sua rotina e o que você quer ver no espelho.",
      "Arraste a barra na foto para ver a diferença."
    ],
    antes: "",
    depois: U("1695527081848-1e46c06e6458", 900)
  },

  // Banner de propaganda com contagem regressiva. Para esconder: pacote: null
  pacote: {
    rotulo: "Pacote de verão",
    titulo: "Dia de *princesa*",
    inclui: ["Hidratação profunda", "Escova modelada", "Pé e mão", "Design de sobrancelha", "Espumante ou café especial"],
    de: "R$ 230",
    por: "R$ 179",
    validoAte: "2026-12-31",     // AAAA-MM-DD — a contagem regressiva vai até essa data
    foto: U("1717160675489-7779f2c91999", 1000)
  },

  galeria: [
    U("1629397685944-7073f5589754", 700),
    U("1610992015762-45dca7fa3a85", 700),
    U("1675034743339-0b0747047727", 700),
    U("1633681926022-84c23e8cb2d6", 700),
    U("1772322586785-3a34772cbc61", 700),
    U("1560869713-7d0a29430803", 700),
    U("1619607146034-5a05296c8f9a", 700),
    U("1600948836101-f9ffda59d250", 700)
  ],

  equipe: [
    { nome: "Carla", funcao: "Cabeleireira e colorista", foto: U("1580489944761-15a19d654956", 500) },
    { nome: "Juliana", funcao: "Nail designer", foto: U("1489278353717-f64c6ee8a4d2", 500) },
    { nome: "Patrícia", funcao: "Esteticista · sobrancelhas e cílios", foto: U("1548382131-e0ebb1f0cdea", 500) }
  ],

  depoimentos: [
    { nome: "Fernanda S.", texto: "Fiz minhas mechas com a Carla e nunca recebi tantos elogios. Saí me sentindo outra mulher." },
    { nome: "Aline M.", texto: "Ambiente lindo, cheiroso e todo mundo super atenciosa. Já virei cliente fiel." },
    { nome: "Renata C.", texto: "Unhas perfeitas e duram muito. Vale cada centavo, recomendo de olhos fechados." }
  ],

  // ["abre", "fecha"] ou null para fechado
  funcionamento: {
    dom: null,
    seg: null,
    ter: ["09:00", "19:00"],
    qua: ["09:00", "19:00"],
    qui: ["09:00", "19:00"],
    sex: ["09:00", "19:00"],
    sab: ["08:00", "17:00"]
  }
};
