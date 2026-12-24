const loginScreen = document.getElementById("login-screen");
const catalogScreen = document.getElementById("catalog-screen");
const loginForm = document.getElementById("login-form");
const grid = document.getElementById("grid");
const searchInput = document.getElementById("search-input");

const heroBanner = document.getElementById("hero-banner");
const heroType = document.getElementById("hero-type");
const heroTitle = document.getElementById("hero-title");
const heroSinopse = document.getElementById("hero-sinopse");

const catalogo = [
  {
    titulo: "One Piece",
    tipo: "Anime",
    ano: "1999",
    capa: "capas/one-piece.jpg",
    sinopse: "Houve um homem que conquistou tudo aquilo que o mundo tinha a oferecer, o lendário Rei dos Piratas, Gold Roger. Capturado e condenado à execução pelo Governo Mundial, suas últimas palavras lançaram legiões aos mares. 'Meu tesouro? Se quiserem, podem pegá-lo. Procurem-no! Ele contém tudo que este mundo pode oferecer!'. Foi a revelação do maior tesouro, o One Piece, cobiçado por homens de todo o mundo, sonhando com fama e riqueza imensuráveis... Assim começou a Grande Era dos Piratas!",
    banner: "banner/one-piece-banner.jpg",
    trailer: "1KMcoJBMWE4"
  },
  {
    titulo: "Solo Leveling",
    tipo: "Anime",
    ano: "2024",
    capa: "capas/solo-leveling.jpg",
    sinopse: "Após sobreviver a uma masmorra brutal, o caçador mais fraco da humanidade desperta um sistema misterioso que o permite evoluir de nível sem limites.",
    banner: "banner/solo-leveling-banner.jpg",
    trailer: "MWrsQmBIkhM"
  },
  {
    titulo: "Demon  Slayer: Kimetsu no Yaiba",
    tipo: "Anime",
    ano: "2019",
    capa: "capas/DS.jpg",
    sinopse: "Japão, era Taisho. Tanjiro, um bondoso jovem que ganha a vida vendendo carvão, descobre que sua família foi massacrada por um demônio. E pra piorar, Nezuko, sua irmã mais nova e única sobrevivente, também foi transformada num demônio. Arrasado com esta sombria realidade, Tanjiro decide se tornar um matador de demônios para fazer sua irmã voltar a ser humana, e para matar o demônio que matou sua família. Um triste conto sobre dois irmãos, onde os destinos dos humanos e dos demônios se entrelaçam, começa agora.",
    banner: "banner/DS.jpg",
    trailer: "VQGCKyvzIM4"
  },
  {
    titulo: "Death Note",
    tipo: "Anime",
    ano: "2006",
    capa: "capas/death-note.jpg",
    sinopse: "O jovem estudante Light Yagami acha um caderno com poderes sobrenaturais, chamado Death Note, no qual é possível matar uma pessoa apenas escrevendo seu nome no caderno. Quando o descobre, Light tenta eliminar todos os criminosos do mundo e dar à sociedade um mundo livre do mal. Mas seus planos começam a sair de rumo quando o detetive L resolve contrariar Light.",
    banner: "banner/DN.jpg",
    trailer: "NlJZ-YgAt-c"
  },
  {
    titulo: "Bleach",
    tipo: "Anime",
    ano: "2004",
    capa: "capas/bleach.jpg",
    sinopse: "Ao receber os poderes de uma Ceifadora de Almas, Ichigo Kurosaki assume a missão de proteger os vivos de espíritos malignos e guiar almas perdidas para o além.",
    banner: "banner/bleach.jpg",
    trailer: "1sygUhb8Q2Y"
  },
  {
    titulo: "Viland Saga",
    tipo: "Anime",
    ano: "2019",
    capa: "capas/vilange-saga.jpg",
    sinopse: "Movido pelo desejo de vingança pela morte do pai, um jovem guerreiro se une ao bando de mercenários responsável pela tragédia em plena era dos vikings.",
    banner: "banner/vs.jpg",
    trailer: "f8JrZ7Q_p-8"
  },
  {
    titulo: "Attack on Titan",
    tipo: "Anime",
    ano: "2013",
    capa: "capas/aot.jpg",
    sinopse: "Titãs estão quase exterminando a raça humana. Porém alguns estão dispostos a formar um exército de ataque aos seres assassinos. O jovem Eren, após ver sua mãe ser devorada por um titã, decide que não deixará nenhum deles vivo e buscará sua vingança completa.",
    banner: "banner/AOT.jpg",
    trailer: "6MRxT8kz30k"
  },
  {
    titulo: "jujutsu Kaisen",
    tipo: "Anime",
    ano: "2020",
    capa: "capas/jujutsu.jpg",
    sinopse: "Após engolir um amuleto amaldiçoado para salvar os amigos, o estudante Yuji Itadori entra para uma escola secreta de feiticeiros encarregados de exorcizar maldições.",
    banner: "banner/jk.jpg",
    trailer: "ynr6gnyu9NE"
  },
  {
    titulo: "Game of Thrones",
    tipo: "Série",
    ano: "2011",
    capa: "capas/got.jpg",
    sinopse: "Em uma terra onde os verões podem durar vários anos e o inverno toda uma vida, sete nobres famílias lutam pelo controle da mítica terra de Westeros, dividida depois de uma guerra. Num cenário que lembra a Europa medieval, reis, rainhas, cavaleiros e renegados usam todos os meios possíveis em um jogo político pela disputa do Trono de Ferro, o símbolo do poder absoluto.",
    banner: "banner/GOT1.jpg",
    trailer: "KPLWWIOCOOQ"
  },
  {
    titulo: "A Casa do Dragão",
    tipo: "Série",
    ano: "2022",
    capa: "capas/dragao.jpg",
    sinopse: "Duzentos anos antes dos eventos de Game of Thrones, a poderosa Casa Targaryen vive o auge de seu reinado, mas disputas pela sucessão ameaçam desencadear uma guerra civil com dragões.",
    banner: "banner/dragao.jpg",
    trailer: "M8Kidm2Mpdw"
  },
  {
    titulo: "The Last of Us",
    tipo: "Série",
    ano: "2023",
    capa: "capas/the-last.jpg",
    sinopse: "Em um mundo devastado por uma infecção fúngica, um sobrevivente endurecido precisa escoltar uma jovem que pode ser a chave para a cura.",
    banner: "banner/the-last.jpg",
    trailer: "lW5kiEUVlpo"
  },
  {
    titulo: "Breaking Bad",
    tipo: "Série",
    ano: "2008",
    capa: "capas/bb.jpg",
    sinopse: "Ao saber que tem câncer, um professor passa a fabricar metanfetamina pelo futuro da família, mudando o destino de todos.",
    banner: "banner/BB.jpg",
    trailer: "HhesaQXLuRY"
  },
  {
    titulo: "The Handmaid's Tale",
    tipo: "Série",
    ano: "2017",
    capa: "capas/THT.jpg",
    sinopse: "Em uma sociedade totalitária e opressora onde a fertilidade é rara, uma mulher forçada à servidão luta para sobreviver e reencontrar a filha que lhe foi tirada.",
    banner: "banner/aia.jpg",
    trailer: "TSSyU2uEusQ"
  },
  {
    titulo: "EUPHORIA",
    tipo: "Série",
    ano:"2019",
    capa: "capas/euph.jpg",
    sinopse: "Um grupo de estudantes do ensino médio enfrenta os desafios da identidade, dos traumas, dos relacionamentos e dos vícios em um mundo hiperconectado.",
    banner: "banner/euph.jpg",
    trailer: "6XGnv7Zgbeg"
  },
  {
    titulo: "Rick and Morty",
    tipo: "Série",
    ano: "2013",
    capa: "capas/RM.jpg",
    sinopse: "Um cientista genial, cínico e imprudente arrasta seu neto ansioso em aventuras bizarras e perigosas por dimensões paralelas e planetas alienígenas.",
    banner: "banner/RM.jpg",
    trailer: "LqCbsg_rMME"
  },
  {
    titulo: "Como Eu Era Antes de Você",
    tipo: "Filme",
    ano: "2016",
    capa: "capas/voce.jpg",
    sinopse: "Will é um garoto rico e bem-sucedido, até sofrer um grave acidente que o deixa preso a uma cadeira de rodas. Ele está profundamente depressivo e contrata uma garota do campo para cuidar dele. Ela sempre levou uma vida modesta, com dificuldades financeiras e problemas no trabalho, mas está disposta a provar para Will que ainda existem razões para viver.",
    banner: "banner/voce.jpg",
    trailer: "PnqUs3xiAVI"
  },
  {
    titulo: "Frankenstein",
    tipo: "Filme",
    ano: "2025",
    capa: "capas/frank.jpg",
    sinopse: "Dr. Victor Frankenstein, um cientista brilhante, mas egoísta, dá vida a uma criatura em um experimento monstruoso que acaba levando à ruína tanto do criador quanto de sua trágica criação.",
    banner: "banner/f.jpg",
    trailer: "IZ4qobQAto8"
  },
  {
    titulo: "Invocação do Mal",
    tipo: "Filme",
    ano:"2013",
    capa: "capas/inv.jpg",
    sinopse: "Investigadores paranormais tentam ajudar uma família aterrorizada por uma presença sombria e violenta que assombra sua casa de campo recém-comprada.",
    banner: "banner/invoca.jpg",
    trailer: "GQrrXceHn2E"
  },
  {
    titulo: "A Empregada",
    tipo: "Filme",
    ano: "2026",
    capa: "capas/AE.jpg",
    sinopse: "Precisando de um recomeço, uma jovem aceita trabalhar como empregada doméstica para um casal rico, mas logo descobre que os segredos da casa são mais perigosos do que os seus.",
    banner: "banner/a.jpg",
    trailer: "Zir5-y4h4IE"
  },
  {
    titulo: "Viva: A Vida é uma Festa",
    tipo: "Filme",
    ano:"2017",
    capa: "capas/coco.jpg",
    sinopse: "Apesar da proibição familiar em relação à música, um menino sonhador embarca em uma jornada mágica pela Terra dos Mortos para desvendar o passado de sua família.",
    banner: "banner/coco.jpg",
    trailer: "iLmZZV-Nkuk"
  },
  {
    titulo: "Harry Potter: E a Pedra Filosofal",
    tipo: "Filme",
    ano: "2001",
    capa: "capas/harry-1.jpg",
    sinopse: "Ao completar 11 anos, um garoto órfão descobre ser um bruxo e ingressa na Escola de Magia e Bruxaria de Hogwarts, onde encontra amigos e um mistério mortal.",
    banner: "banner/h1.jpg",
    trailer: "9fIObnIGMlI"
  },
  {
    titulo: "Harry Potter: E a Câmera Secreta",
    tipo: "Filme",
    ano: "2002",
    capa: "capas/harry-2.jpg",
    sinopse: "No segundo ano em Hogwarts, ataques misteriosos começam a petrificar alunos, levando Harry, Rony e Hermione a investigar a lenda de uma câmara escondida.",
    banner: "banner/h2.jpg",
    trailer: "cf0rRYvDuys"
  },
  {
    titulo: "Harry Potter: E o Prisioneiro de Askaban",
    tipo: "Filme",
    ano: "2004",
    capa: "capas/harry-3.jpg",
    sinopse: "Ao saber que tem câncer, um professor passa a fabricar metanfetamina pelo futuro da família, mudando o destino de todos.",
    banner: "banner/h3.jpg",
    trailer: "e02fwhC6DiQ"
  },
  {
    titulo: "Harry Potter: E o Cálice de Fogo",
    tipo: "Filme",
    ano: "2005",
    capa: "capas/harry-4.jpg",
    sinopse: "Harry é misteriosamente escolhido para competir no mortal Torneio Tribruxo, enfrentando desafios extremos enquanto uma antiga ameaça retorna com força total.",
    banner: "banner/h4.jpg",
    trailer: "QMGP9HVI0jM"
  },
  {
    titulo: "Harry Potter: E a Ordem da Fenexis",
    tipo: "Filme",
    ano: "2007",
    capa: "capas/harry-5.jpg",
    sinopse: "Diante da negação do Ministério da Magia sobre o retorno das trevas, Harry reúne um grupo secreto de alunos em Hogwarts para aprender a se defender.",
    banner: "banner/h5.jpg",
    trailer: "ZkDCaxUNV3o"
  },
  {
    titulo: "Harry Potter: E o Enigma do Principe",
    tipo: "Filme",
    ano: "2009",
    capa: "capas/harry-6.jpg",
    sinopse: "Enquanto o mundo bruxo mergulha na guerra, Harry e Dumbledore investigam as memórias do passado de Voldemort com a ajuda de um misterioso livro de poções.",
    banner: "banner/h6.jpg",
    trailer: "sG-LDd5IUAk"
  },
  {
    titulo: "Harry Potter: E as Reliquiass da Morte: PART I",
    tipo: "Filme",
    ano: "2010",
    capa: "capas/harri-7-1.jpg",
    sinopse: "Fora da segurança de Hogwarts, Harry, Rony e Hermione partem em uma jornada perigosa para encontrar e destruir as Horcruxes que mantêm Voldemort imortal.",
    banner: "banner/h7-1.jpg",
    trailer: "76Ivr3At9Wk"
  },
  {
    titulo: "Harry Potter: E as Reliquias da Morte PART II",
    tipo: "Filme",
    ano: "2011",
    capa: "capas/harry7-2.jpg",
    sinopse: "A batalha final entre o bem e o mal toma conta de Hogwarts, onde Harry precisa enfrentar seu destino e encarar Voldemort de uma vez por todas.",
    banner: "banner/h7-2.jpg",
    trailer: "Uy5Zmno7aZ4"
  }
];

let destaqueAtual = 0;
let intervaloBanner;

function atualizarBanner(item) {
  const imagemFundo = item.banner || item.capa;
  heroBanner.style.backgroundImage = `url("${imagemFundo}")`;

  const anoHTML = item.ano ? ` <span class="hero-year">• ${item.ano}</span>` : "";
  heroType.innerHTML = `${item.tipo || "Título"}${anoHTML}`;

  heroTitle.textContent = item.titulo;
  heroSinopse.textContent =
    item.sinopse || "Clique em qualquer título do catálogo para destacá-lo aqui.";

  trailerAtualId = item.trailer || "";
  heroTrailerBtn.classList.toggle("hidden", !trailerAtualId);
}

function iniciarCarrosselBanner() {
  clearInterval(intervaloBanner);
  intervaloBanner = setInterval(() => {
    destaqueAtual = (destaqueAtual + 1) % catalogo.length;
    atualizarBanner(catalogo[destaqueAtual]);
  }, 6000); // troca a cada 6 segundos
}

function mostrarCatalogo(lista) {
  grid.innerHTML = "";

  lista.forEach((item) => {
    const card = document.createElement("article");
    card.className = "card";

    const ano = item.ano ? ` • ${item.ano}` : "";
    const meta = `${item.tipo || "Título"}${ano}`;

    card.innerHTML = `
      <img src="${item.capa}" alt="${item.titulo}" loading="lazy" />
      <div class="card-hover">
        <div class="card-title">${item.titulo}</div>
        <div class="card-meta">${meta}</div>
      </div>
    `;

    card.addEventListener("click", () => {
      abrirDetalhes(item);
    });

    grid.appendChild(card);
  });
}

const SENHA_CORRETA = "operfeito";

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const email = document.getElementById("email").value.trim();
  const senha = document.getElementById("password").value;

  if (!email) {
    alert("Digite um e-mail.");
    return;
  }

  if (senha !== SENHA_CORRETA) {
    alert("Senha incorreta.");
    return;
  }

  loginScreen.classList.add("hidden");
  catalogScreen.classList.remove("hidden");
  mostrarCatalogo(catalogo);
  atualizarBanner(catalogo[0]);
  iniciarCarrosselBanner();
});

const filterButtons = document.querySelectorAll(".filter-btn");
let tipoSelecionado = "Todos";

function aplicarFiltros() {
  const texto = searchInput.value.toLowerCase().trim();

  const filtrados = catalogo.filter((item) => {
    const bateTipo =
      tipoSelecionado === "Todos" ||
      item.tipo.toLowerCase() === tipoSelecionado.toLowerCase();

    const bateTexto = item.titulo.toLowerCase().includes(texto);

    return bateTipo && bateTexto;
  });

  mostrarCatalogo(filtrados);
}

filterButtons.forEach((botao) => {
  botao.addEventListener("click", () => {
    tipoSelecionado = botao.dataset.type;

    filterButtons.forEach((btn) => btn.classList.remove("active"));
    botao.classList.add("active");

    aplicarFiltros();
  });
});

searchInput.addEventListener("input", aplicarFiltros);

searchInput.addEventListener("input", aplicarFiltros);

// 👇 COLE TODO ESTE BLOCO AQUI
// Modal de Detalhes + Trailer integrado (estilo Netflix)
const detailModal = document.getElementById("detail-modal");
const detailMedia = document.getElementById("detail-media");
const detailFrame = document.getElementById("detail-frame");
const detailType = document.getElementById("detail-type");
const detailTitle = document.getElementById("detail-title");
const detailSinopse = document.getElementById("detail-sinopse");
const detailTrailerBtn = document.getElementById("detail-trailer-btn");
const closeDetailBtn = document.getElementById("close-detail");

let itemAberto = null;
let timerFadeSinopse;

function abrirDetalhes(item) {
  itemAberto = item;
  clearTimeout(timerFadeSinopse);

  detailMedia.classList.remove("trailer-ativo");
  detailFrame.classList.add("hidden");
  detailFrame.src = "";

  const imagemFundo = item.banner || item.capa;
  detailMedia.style.backgroundImage = `url("${imagemFundo}")`;

  const anoHTML = item.ano ? ` <span class="hero-year">• ${item.ano}</span>` : "";
  detailType.innerHTML = `${item.tipo || "Título"}${anoHTML}`;
  detailTitle.textContent = item.titulo;
  detailSinopse.textContent = item.sinopse || "Sinopse indisponível.";

  detailTrailerBtn.classList.toggle("hidden", !item.trailer);

  detailModal.classList.remove("hidden");
  detailModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function iniciarTrailerNoModal() {
  if (!itemAberto || !itemAberto.trailer) return;

  detailFrame.src = `https://www.youtube.com/embed/${itemAberto.trailer}?autoplay=1&rel=0`;
  detailFrame.classList.remove("hidden");

  clearTimeout(timerFadeSinopse);
  timerFadeSinopse = setTimeout(() => {
    detailMedia.classList.add("trailer-ativo");
  }, 5000);
}

function fecharDetalhes() {
  clearTimeout(timerFadeSinopse);
  detailFrame.src = "";
  detailFrame.classList.add("hidden");
  detailMedia.classList.remove("trailer-ativo");
  detailModal.classList.add("hidden");
  detailModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

detailTrailerBtn.addEventListener("click", iniciarTrailerNoModal);
closeDetailBtn.addEventListener("click", fecharDetalhes);

detailModal.addEventListener("click", (e) => {
  if (e.target === detailModal) fecharDetalhes();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !detailModal.classList.contains("hidden")) {
    fecharDetalhes();
  }
});

// 👇 DEIXE O MODO TESTE POR ÚLTIMO DE TUDO
loginScreen.classList.add("hidden");
catalogScreen.classList.remove("hidden");
mostrarCatalogo(catalogo);
atualizarBanner(catalogo[0]);
iniciarCarrosselBanner();


// // MODO TESTE: pula o login
// loginScreen.classList.add("hidden");
// catalogScreen.classList.remove("hidden");
// mostrarCatalogo(catalogo);
// atualizarBanner(catalogo[0]);
// iniciarCarrosselBanner();
