// ==========================================
// 1. BANCO DE DADOS (Catálogo de Produtos)
// Para trocar fotos: substitua o link em "imagem" pelo
// nome do seu arquivo (ex: "fotos/romantica.jpg")
// ==========================================
const configuracoes = {
    telefoneWhatsApp: "5544999062249",
    taxas: {
        montagemPersonalizada: 60.00
    }
};

const nomesCategorias = {
    cafe: "Café da Manhã",
    aniversario: "Aniversário",
    romantica: "Romântica",
    infantil: "Infantil",
    happyhour: "Happy Hour",
    natal: "Natal",
    diadospais: "Dia dos Pais"
};

const catalogoCestasProntas = [
    {
        id: 1,
        nome: "Balde Heineken com aperitivo",
        categoria: "happyhour",
        precoBase: 155.00,
        descricao: "Balde Heineken com 5 long necks, Batata Pringles, Ferrero Rocher (3 unid) e Bandeja com Amendoins Sortidos 240g.",
        imagem: "fotos/fotobeer1.png"
    },
    {
        id: 2,
        nome: "Balde Heineken com copo",
        categoria: "happyhour",
        precoBase: 125.00,
        descricao: "Balde Heineken com 2 long necks, 2 latas, 1 Copo de Cerveja, Pringles e salgadinho.",
        imagem: "fotos/fotobeer2.png"
    },
    {
        id: 3,
        nome: "Balde Heineken com coração",
        categoria: "happyhour",
        precoBase: 110.00,
        descricao: "Balde Heineken com 1 long neck, 1 lata, amendoim e coração de pelúcia.",
        imagem: "fotos/fotobeer3.png"
    },
    {
        id: 4,
        nome: "Balde Budweiser ",
        categoria: "happyhour",
        precoBase: 155.00,
        descricao: "Balde Budweiser com 5 long necks, Pringles, Ferrero Rocher (3 unid) e Bandeja com Amendoins Sortidos 240g.",
        imagem: "fotos/fotobeer4.png"
    },
    {
        id: 5,
        nome: "Cesta Especialidades Doces",
        categoria: "romantica",
        precoBase: 190.00,
        descricao: "Cesta decorada com flor contendo caixa de bombom, Nutella 140g, caixa de Ferrero Rocher (8 unid), Canudo de Chocolate, caixa de Bis e bombons Ouro Branco e Sonho de valsa.",
        imagem: "fotos/namorados1.png"
    },
    {
        id: 6,
        nome: "Cesta Paixão em Vermelho",
        categoria: "romantica",
        precoBase: 145.00,
        descricao: "Caixa de madeira decorada com laço e papel de seda, contendo caixa de Bombom, refrigerante em lata, chocolates KitKat, 3 barras de chocolate, bombons sortidos e 4 pacotes variados de balas Fini.",
        imagem: "fotos/namorados2.png"
    },
    {
        id: 7,
        nome: "Cesta Alegria em Dobro",
        categoria: "romantica",
        precoBase: 125.00,
        descricao: "Cesta recheada com achocolatado, Bolinho, Marshmallows, M&M's, barras Trento, caixas de Bis, pastilhas Mentos, bombons Sonho de Valsa e Ouro Branco.",
        imagem: "fotos/namorados3.png"
    },
    {
        id: 8,
        nome: "Cesta Laços de Amor",
        categoria: "romantica",
        precoBase: 185.00,
        descricao: "Cesta com ursinho de pelúcia com coração, Chips batata, barra de chocolate, balas Fini, bombons sortidos, Cúpula de Flor Luminária e Amendoim.",
        imagem: "fotos/namorados4.png"
    },
    {
        id: 9,
        nome: "Cesta Romântica Amandita",
        categoria: "romantica",
        precoBase: 150.00,
        descricao: "Cesta com urso de pelúcia, 6 barras de chocolate e bombons sortidos.",
        imagem: "fotos/namorados5.png"
    },
    {
        id: 10,
        nome: "Cesta Panettone",
        categoria: "natal",
        precoBase: 180.00,
        descricao: "Cesta clássica contendo vinho, Panettone, Amendoim, pacote de mini torradas e Nutella 140g.",
        imagem: "fotos/natal1.png"
    },
    {
        id: 11,
        nome: "Cesta Papai Noel",
        categoria: "natal",
        precoBase: 125.00,
        descricao: "Cesta recheada com suco de uva, torradas, mini Panettone, mini bolinho, canudo de chocolate e bolacha recheada.",
        imagem: "fotos/natal2.png"
    },
    {
        id: 12,
        nome: "Cesta Coração",
        categoria: "natal",
        precoBase: 130.00,
        descricao: "Cesta com caneca de natal, Pão de Mel, chocolate Ouro Branco, Bolacha, Capuccino e balão de Coração",
        imagem: "fotos/natal3.png"
    },
    {
        id: 13,
        nome: "Bandeja Natalina",
        categoria: "natal",
        precoBase: 130.00,
        descricao: "Bandeja de MDF decorada contendo batata Pringles, chocolates sortidos e refirgerante lata",
        imagem: "fotos/natal4.png"
    },
    {
        id: 14,
        nome: "Cesta festividades",
        categoria: "natal",
        precoBase: 145.00,
        descricao: "Cesta com Panettone, refrigerante em lata, biscoito recheado, barra de chocolate, Cockie, Salgado Elma Chips e bombons Ouro Branco.",
        imagem: "fotos/natal5.png"
    },
    {
        id: 15,
        nome: "Cesta comemoração",
        categoria: "natal",
        precoBase: 210.00,
        descricao: "Cesta premium com mini Chocottone, caixa de wafer Amandita, Trufas, Bolachas, Espumante e mini panetone",
        imagem: "fotos/natal6.png"
    },
    {
        id: 16,
        nome: "Cesta felicidade",
        categoria: "natal",
        precoBase: 135.00,
        descricao: "Cesta com mini Chocottone, barra Nutella B-ready, cookies, Nutelala 140g e Batata Pringles.",
        imagem: "fotos/natal7.png"
    },
    {
        id: 17,
        nome: "Cesta harmonia",
        categoria: "natal",
        precoBase: 125.00,
        descricao: "Cesta contendo mini Chocottone, cookie, bolinho, uma cerveja Long Neck, Bolacha e bombons Ouro Branco.",
        imagem: "fotos/natal8.png"
    },
    {
        id: 18,
        nome: "Cesta celebração",
        categoria: "natal",
        precoBase: 210.00,
        descricao: "Cesta elegante com vinho, Chocottone, caixa de Ferrero Rocher (8 unid), barra Talento, Taça de vinho e mix de amendoins.",
        imagem: "fotos/natal9.png"
    },
    {
        id: 19,
        nome: "Cesta nobreza",
        categoria: "natal",
        precoBase: 200.00,
        descricao: "Cesta farta com caixa de bombons, KitKat, barras de chocolate, Espumante e Duas Taças.",
        imagem: "fotos/natal10.png"
    },
    {
        id: 20,
        nome: "Cesta Snack Time",
        categoria: "romantica",
        precoBase: 175.00,
        descricao: "Cesta contendo batata Pringles, salgadinho Doritos, Nutella 140g, chocolates KitKat e M&Ms e Urso de Pelúcia.",
        imagem: "fotos/namorados6.png"
    },
    {
        id: 21,
        nome: "Cesta Mix de Sabores",
        categoria: "romantica",
        precoBase: 175.00,
        descricao: "Cesta decorada composta por salgadinho Doritos, batata Pringles, refrigerante em lata, Barras de chocolate, Caixa de Bombons e um pote de Nutella 140g.",
        imagem: "fotos/namorados7.png"
    },
    {
        id: 22,
        nome: "Cesta Ouro e Chocolate",
        categoria: "romantica",
        precoBase: 180.00,
        descricao: "Cesta decorada contendo caixa de Ferrero Rocher (8 unid), caixa de Bis, barras de chocolate, Bombons sortidos e Flor Kalanchoe",
        imagem: "fotos/namorados8.png"
    },
    {
        id: 23,
        nome: "Balde Petisco Heineken",
        categoria: "diadospais",
        precoBase: 150.00,
        descricao: "Balde de cerveja recheado com 3 cervejas Heineken long neck, salgadinho Torcida, amendoim, salgados Pingo de Ouro Elma Chips, Canudos de chocolat e KitKats.",
        imagem: "fotos/diadospais1.png"
    },
    {
        id: 24,
        nome: "Balde Budweiser & KitKat",
        categoria: "diadospais",
        precoBase: 120.00,
        descricao: "Balde decorado acompanhado de 2 cervejas Budweiser long neck, amendoim e chocolates KitKat Nestlé.",
        imagem: "fotos/diadospais2.png"
    },
    {
        id: 25,
        nome: "Cesta Doce & Nutella",
        categoria: "diadospais",
        precoBase: 150.00,
        descricao: "Cesta temática com Balão de Coração recheada com pote de Nutella 140g, bombons Ferrero Rocher, chocolates Talento, KitKat e Bis.",
        imagem: "fotos/diadospais3.png"
    },
    {
        id: 26,
        nome: "Cesta Clássicos & Cookies",
        categoria: "diadospais",
        precoBase: 175.00,
        descricao: "Cesta decorada com Balão de coração e Urso de Pelúcia recheada com cookies, caixa de bombons, Barras de chocolate, Caixa de Bis e Bolachas.",
        imagem: "fotos/diadospais4.png"
    },
    {
        id: 27,
        nome: "Caixa Heineken",
        categoria: "diadospais",
        precoBase: 180.00,
        descricao: "Caixa contendo 3 cervejas Heineken long neck, batata Pringles, KitKat, Salame, petiscos e amendoim.",
        imagem: "fotos/diadospais5.png"
    },
    {
        id: 28,
        nome: "Cesta Chocolates Variados",
        categoria: "diadospais",
        precoBase: 180.00,
        descricao: "Cesta com Urso de Pelúcia, chocolates kitkat, caixa de Ferrero Rocher (8 unid) barras de chocolate e Bombons",
        imagem: "fotos/diadospais6.png"
    },
    {
        id: 29,
        nome: "Cesta Especial Avelã & Nutella",
        categoria: "diadospais",
        precoBase: 170.00,
        descricao: "Cesta com pelúcia de coração, Nutella 140g, Trufas, KitKats e caixa Ferrero Rocher (8unid)",
    },
    {
        id: 30,
        nome: "Cesta Vinho & Ferrero",
        categoria: "diadospais",
        precoBase: 200.00,
        descricao: "Cesta sofisticada contendo garrafa de vinho, caixa de bombons Ferrero Rocher, Duas Taças de Vinho, e Petiscos.",
        imagem: "fotos/diadospais8.png"
    },
    {
        id: 31,
        nome: "Caixa Budweiser & Ouro Branco",
        categoria: "diadospais",
        precoBase: 100.00,
        descricao: "Caixa Budweiser contendo 2 cervejas Budweiser long neck, uma caneca de cerveja e diversos bombons Ouro Branco Lacta.",
        imagem: "fotos/diadospais9.png"
    },
    {
        id: 32,
        nome: "Cesta Super Mix de Guloseimas",
        categoria: "diadospais",
        precoBase: 180.00,
        descricao: "Cesta decorada com urso de pelúcia contendo batata Ruffles, caixas de Bis, barras de chocolate, KitKat e diversos chocolates sortidos .",
        imagem: "fotos/diadospais10.png"
    },
    {
        id: 33,
        nome: "Kit Torcedor (Times)",
        categoria: "diadospais",
        precoBase: 115.00,
        descricao: "Kit personalizado com o escudo do time (São Paulo, Palmeiras, Corinthians, entre outros), contendo balão de coração, refrigerante lata, amendoim ou Batat Pringles e chocolates.",
        imagem: "fotos/diadospais11.png"
    },
    {
        id: 34,
        nome: "Cesta Despertar",
        categoria: "cafe",
        precoBase: 165.00,
        descricao: "Cesta de vime decorada e balão metalizado de coração 'Parabéns', acompanhada de vasinho de flor kalanchoe amarela, pães frescos embalados, bandeja de frios (queijo e presunto fatiados), bebida láctea Alpino, Cockies, biscoitos e frutas frescas.",
        imagem: "fotos/1.png"
    },
    {
        id: 35,
        nome: "Cesta Bom Dia Meu Amor",
        categoria: "cafe",
        precoBase: 160.00,
        descricao: "Cesta decorada com laços e balão metalizado de coração 'Eu te amo', composta por pães frescos, biscoitos caseiros, bandeja de frios, suco de laranja, achocolatado, chocolates e frutas.",
        imagem: "fotos/2.png"
    },
    {
        id: 36,
        nome: "Cesta Encanto de Orquídea",
        categoria: "cafe",
        precoBase: 200.00,
        descricao: "Cesta decorada com uma orquídea natural, contendo pães doces, bandeja de frios (queijo e presunto), suco de caixinha, achocolatado, Caixa de Trufas, biscoitos e frutas frescas",
        imagem: "fotos/3.png"
    },
    {
        id: 37,
        nome: "Cesta Doce Manhã",
        categoria: "cafe",
        precoBase: 140.00,
        descricao: "Cesta decorada com papel de seda, laço e vasinho de flores Kalanchoe, recheada com bolo caseiro de chocolate, bandeja de frios (queijo e presunto), suco de laranja natural e bolinho.",
        imagem: "fotos/4.png"
    },
    {
        id: 38,
        nome: "Cesta Café Completo & Guloseimas",
        categoria: "cafe",
        precoBase: 180.00,
        descricao: "Cesta decorada com laço contendo caneca com sachê de cappuccino, pão doce trançado, pão de forma, bandeja de frios (queijo e presunto), pote de Nutella 140g, achocolatado, suco de uva, bolinho, caixa de bombons, barra de chocolate e salgadinho.",
        imagem: "fotos/5.png"
    },
    {
        id: 39,
        nome: "Cesta Manhã Florida",
        categoria: "cafe",
        precoBase: 145.00,
        descricao: "Cesta decorada com laço e vasinho de flor Kalanchoe, composta por pães frescos, bolo caseiro, bandeja de frios, suco de laranja, achocolatado, suco em caixinha e frutas frescas.",
        imagem: "fotos/6.png"
    },
    {
        id: 40,
        nome: "Cesta Carinho Matinal",
        categoria: "cafe",
        precoBase: 165.00,
        descricao: "Cesta de vime decorada acompanhada de ursinho de pelúcia, caneca com sachê de cappuccino, pães frescos, fatias de bolo caseiro, doces artesanais embalados e uma fruta.",
        imagem: "fotos/7.png"
    },
    {
        id: 41,
        nome: "Cesta Bom Dia",
        categoria: "cafe",
        precoBase: 165.00,
        descricao: "Cesta decorada com laço e cachorrinho de pelúcia, contendo pães frescos, requeijão cremoso, bebida láctea, suco de laranja, chocolates, frutas frescas e frios.",
        imagem: "fotos/8.png"
    },
    {
        id: 42,
        nome: "Bandeja Café da Manhã Duplo",
        categoria: "cafe",
        precoBase: 190.00,
        descricao: "Bandeja de madeira contendo sucos de laranja, iogurtes, biscoitos artesanais embalados, bolo de pote, barras de chocolate, bombons e frutas frescas",
        imagem: "fotos/9.png"
    },
    {
        id: 43,
        nome: "Festa na caixa",
        categoria: "aniversario",
        precoBase: 190.00,
        descricao: "Caixa decorada com laços, balão personalizado, contendo mini bolo de chocolate, docinhos tradicionais, bombons ferrero rocher, salgadinhos de festa variados, biscoitos recheados e refrigerante em lata.",
        imagem: "fotos/aniversario1.png"
    },
    {
        id: 44,
        nome: "Festa na Caixa Feliz Aniversário",
        categoria: "aniversario",
        precoBase: 150.00,
        descricao: "Caixa decorada contendo mini bolo, salgadinhos fritos variados, docinhos tradicionais e refrigerante em lata.",
        imagem: "fotos/aniversario2.png"
    },
    
    
];

const recipientes = [
    { id: 'cesta-p', nome: "Cesta de Vime Pequena", capacidade: 12, precoExtra: 13.00, icone: "🧺" },
    { id: 'cesta-m', nome: "Cesta de Vime Média", capacidade: 18, precoExtra: 15.00, icone: "🧺" },
    { id: 'cesta-g', nome: "Cesta de Vime Grande", capacidade: 26, precoExtra: 17.00, icone: "🧺" },
    { id: 'balde', nome: "Balde de Cerveja", capacidade: 20, precoExtra: 30.00, icone: "🍿​" },
    { id: 'bandeja-m', nome: "Bandeja MDF Média", capacidade: 15, precoExtra: 20.00, icone: "📥" },
    { id: 'bandeja-g', nome: "Bandeja MDF Grande", capacidade: 22, precoExtra: 25.00, icone: "📥" }
];

const itensAvulsos = [
    { id: 'cervejabud', nome: "Cerveja Budweiser Long Neck", preco: 7.00, espaco: 3, icone: "🍺" },
    { id: 'cervejaheineken', nome: "Cerveja Heineken Long Neck", preco: 7.00, espaco: 3, icone: "🍺" },
    { id: 'cervejalata', nome: "Cerveja Lata (Qualquer Marca)", preco: 5.00, espaco: 2, icone: "🍺" },
    { id: 'refrilata', nome: "Refrigerante Lata (Qualquer Marca)", preco: 4.00, espaco: 2, icone: "🥤" },
    { id: 'vinho', nome: "Vinho marca 'Reservado'", preco: 40.00, espaco: 5, icone: "🍷" },
    { id: 'espumante', nome: "Espumante marca 'Del Sole'", preco: 25.00, espaco: 5, icone: "🍾" },
    { id: 'amendoim', nome: "Amendoim 40g", preco: 5.00, espaco: 1, icone: "🥜" },
    { id: 'torcida', nome: "Torcida 60g", preco: 5.00, espaco: 2, icone: "🥨" },
    { id: 'batatapringles', nome: "Batata Pringles", preco: 13.00, espaco: 3, icone: "🥔" },
    { id: 'salgadinho', nome: "Salgado Elma Chips Médio", preco: 15.00, espaco: 3, icone: "🧂" },
    { id: 'bandejaamendoim', nome: "Bandeja de Amendoim Sortidos 240g", preco: 30.00, espaco: 3, icone: "🥜" },
    { id: 'ferrerorocher3', nome: "Ferrero Rocher (3 unid)", preco: 13.00, espaco: 2, icone: "🍫" },
    { id: 'ferreorocher8', nome: "Ferrero Rocher (8 unid)", preco: 35.00, espaco: 3, icone: "🍫" },
    { id: 'nutella', nome: "Nutella 140g", preco: 15.00, espaco: 2, icone: "🍫" },
    { id: 'caixabmbom', nome: "Caixa de Bombom", preco: 17.00, espaco: 4, icone: "🍬" },
    { id: 'caixabis', nome: "Caixa de Bis", preco: 8.00, espaco: 2, icone: "🍫" },
    { id: 'kitkat', nome: "Kit-Kat", preco: 5.00, espaco: 1, icone: "🍫" },
    { id: 'canudo', nome: "Canudo de Chocolate", preco: 4.00, espaco: 1, icone: "🍫" },
    { id: 'mm40', nome: "M&M 40g", preco: 6.00, espaco: 1, icone: "🍫" },
    { id: 'mm132', nome: "M&M 132g", preco: 15.00, espaco: 2, icone: "🍫" },
    { id: 'balafini', nome: "Bala Fini Tubes 15g", preco: 3.00, espaco: 1, icone: "🍬" },
    { id: 'barrachocolate', nome: "Barra de Chocolate 80g (Qualquer marca)", preco: 10.00, espaco: 2, icone: "🍫" },
    { id: 'copocerveja', nome: "Copo de Cerveja (Vidro)", preco: 15.00, espaco: 3, icone: "🍺" },
    { id: 'tacavinho', nome: "Taça de Vinho (Vidro)", preco: 15.00, espaco: 3, icone: "🍷" },
    { id: 'caneca', nome: "Caneca", preco: 20.00, espaco: 3, icone: "☕" },
    { id: 'coracaopelucia', nome: "Coração de Pelúcia", preco: 25.00, espaco: 4, icone: "♥️" },
    { id: 'pelucia', nome: "Urso de Pelúcia P", preco: 35.00, espaco: 4, icone: "🧸" },
    { id: 'vasoflor', nome: "Vaso de Flor Kalanchoe", preco: 15.00, espaco: 4, icone: "🌼" },
    { id: 'luminariaflor', nome: "Luminária de Cúpula de Flor", preco: 40.00, espaco: 4, icone: "🥀" }
];

const imagemReserva = "https://placehold.co/600x600/F6CFD3/8A1525?text=Amor+Doce";

function formatarMoeda(valor) {
    return `R$ ${valor.toFixed(2).replace('.', ',')}`;
}

// ==========================================
// 2. FUNÇÕES DE RENDERIZAÇÃO
// ==========================================
window.onload = function () {
    renderizarCestasProntas();
    renderizarRecipientes();
    renderizarItensAvulsos();
    atualizarMedidor();
    ativarAnimacoes();
};

function renderizarCestasProntas(categoriaSelecionada = 'todas') {
    const vitrine = document.getElementById('vitrine-cestas');

    const cestasFiltradas = categoriaSelecionada === 'todas'
        ? catalogoCestasProntas
        : catalogoCestasProntas.filter(cesta => cesta.categoria === categoriaSelecionada);

    if (cestasFiltradas.length === 0) {
        vitrine.innerHTML = '<p class="vazio">Novas cestas desta categoria chegarão em breve!</p>';
        return;
    }

    vitrine.innerHTML = cestasFiltradas.map(cesta => `
        <article class="card-elegante reveal">
            <div class="card-foto">
                <img src="${cesta.imagem}" alt="${cesta.nome}" loading="lazy"
                     onerror="this.onerror=null;this.src='${imagemReserva}'">
                <span class="card-tag">${nomesCategorias[cesta.categoria] || ''}</span>
            </div>
            <div class="card-corpo">
                <h3>${cesta.nome}</h3>
                <p>${cesta.descricao}</p>
                <div class="card-footer">
                    <strong>${formatarMoeda(cesta.precoBase)}</strong>
                    <button class="btn-comprar" onclick="pedirCestaPronta('${cesta.nome}', ${cesta.precoBase})">Comprar +</button>
                </div>
            </div>
        </article>
    `).join('');

    ativarAnimacoes();
}

function filtrarCategoria(categoria, botaoClicado) {
    document.querySelectorAll('.filtros-categoria button')
        .forEach(b => b.classList.remove('filtro-ativo'));
    botaoClicado.classList.add('filtro-ativo');
    renderizarCestasProntas(categoria);
}

function renderizarRecipientes() {
    const div = document.getElementById('opcoes-recipiente');

    div.innerHTML = recipientes.map(rec => `
        <label class="opcao">
            <input type="radio" name="escolha-recipiente" value="${rec.precoExtra}"
                   data-capacidade="${rec.capacidade}" data-nome="${rec.nome}"
                   onchange="trocarRecipiente()">
            <span class="opcao-esq">
                <span class="opcao-icone">${rec.icone}</span>
                <span>
                    <span class="opcao-nome">${rec.nome}</span>
                    <span class="opcao-info">Capacidade para até ${rec.capacidade} espaços</span>
                </span>
            </span>
            <span class="opcao-dir">
                <span class="opcao-check">✓</span>
            </span>
        </label>
    `).join('');
}

function renderizarItensAvulsos() {
    const div = document.getElementById('itens-avulsos');

    div.innerHTML = itensAvulsos.map(item => `
        <label class="opcao">
            <input type="checkbox" class="item-extra-check" value="${item.preco}"
                   data-espaco="${item.espaco}" data-nome="${item.nome}"
                   onchange="validarEspaco(this)">
            <span class="opcao-esq">
                <span class="opcao-icone">${item.icone}</span>
                <span>
                    <span class="opcao-nome">${item.nome}</span>
                    <span class="opcao-info">Ocupa ${item.espaco} ${item.espaco > 1 ? 'espaços' : 'espaço'}</span>
                </span>
            </span>
            <span class="opcao-dir">
                <span class="opcao-check">✓</span>
            </span>
        </label>
    `).join('');
}

// ==========================================
// 2.5 REGRAS DE NEGÓCIO (LIMITES FÍSICOS)
// ==========================================
function trocarRecipiente() {
    document.querySelectorAll('.item-extra-check').forEach(box => box.checked = false);
    atualizarStatusBarra();
    atualizarMedidor();
}

function validarEspaco(checkboxClicado) {
    const recipienteEscolhido = document.querySelector('input[name="escolha-recipiente"]:checked');

    if (!recipienteEscolhido) {
        alert("Por favor, escolha a base no Passo 1 antes de adicionar os itens!");
        checkboxClicado.checked = false;
        return;
    }

    const capacidadeMaxima = parseInt(recipienteEscolhido.getAttribute('data-capacidade'));
    let espacoOcupado = 0;
    document.querySelectorAll('.item-extra-check:checked').forEach(item => {
        espacoOcupado += parseInt(item.getAttribute('data-espaco'));
    });

    if (espacoOcupado > capacidadeMaxima) {
        alert(`Limite atingido! A base escolhida comporta apenas ${capacidadeMaxima} espaços.`);
        checkboxClicado.checked = false;
    }

    atualizarStatusBarra();
    atualizarMedidor();
}

function atualizarMedidor() {
    const valor = document.getElementById('medidor-valor');
    const barra = document.getElementById('medidor-preench');
    if (!valor || !barra) return;

    const recipiente = document.querySelector('input[name="escolha-recipiente"]:checked');
    if (!recipiente) {
        valor.innerText = "escolha a base primeiro";
        barra.style.width = "0%";
        return;
    }

    const capacidade = parseInt(recipiente.getAttribute('data-capacidade'));
    let ocupado = 0;
    document.querySelectorAll('.item-extra-check:checked').forEach(item => {
        ocupado += parseInt(item.getAttribute('data-espaco'));
    });

    valor.innerText = `${ocupado} de ${capacidade} espaços`;
    barra.style.width = `${Math.min(100, (ocupado / capacidade) * 100)}%`;
}

function atualizarStatusBarra() {
    const contador = document.getElementById('contador-itens-barra');
    if (!contador) return;

    const recipiente = document.querySelector('input[name="escolha-recipiente"]:checked');
    const qtdItens = document.querySelectorAll('.item-extra-check:checked').length;

    if (!recipiente) {
        contador.innerText = "Escolha a base para começar";
    } else if (qtdItens === 0) {
        contador.innerText = `${recipiente.getAttribute('data-nome')} • 0 itens`;
    } else {
        contador.innerText = `${recipiente.getAttribute('data-nome')} • ${qtdItens} ${qtdItens === 1 ? 'item' : 'itens'}`;
    }
}

// ==========================================
// 3. NAVEGAÇÃO E ANIMAÇÕES
// ==========================================
function mudarAba(abaDestino) {
    const secaoProntas = document.getElementById('secao-prontas');
    const secaoMontar = document.getElementById('secao-montar');
    const botoes = document.querySelectorAll('#menu-categorias button');
    const barra = document.getElementById('barra-inferior');

    botoes.forEach(botao => botao.classList.remove('aba-ativa'));

    if (abaDestino === 'prontas') {
        secaoProntas.style.display = 'block';
        secaoMontar.style.display = 'none';
        botoes[0].classList.add('aba-ativa');
        barra.classList.add('barra-oculta');
        document.body.classList.remove('com-barra');
    } else if (abaDestino === 'montar') {
        secaoProntas.style.display = 'none';
        secaoMontar.style.display = 'block';
        botoes[1].classList.add('aba-ativa');
        barra.classList.remove('barra-oculta');
        document.body.classList.add('com-barra');
        atualizarStatusBarra();
    }

    ativarAnimacoes();
}

function ativarAnimacoes() {
    const elementos = document.querySelectorAll('.reveal:not(.visivel)');

    if (!('IntersectionObserver' in window)) {
        elementos.forEach(el => el.classList.add('visivel'));
        return;
    }

    const observador = new IntersectionObserver((entradas, obs) => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('visivel');
                obs.unobserve(entrada.target);
            }
        });
    }, { threshold: 0.12 });

    elementos.forEach((el, i) => {
        el.style.transitionDelay = `${(i % 3) * 80}ms`;
        observador.observe(el);
    });
}

// ==========================================
// 4. CÁLCULO OCULTO E MODAL DE RESUMO
// ==========================================
function obterValorTotalNumerico() {
    let total = 0;
    const recipienteEscolhido = document.querySelector('input[name="escolha-recipiente"]:checked');

    if (recipienteEscolhido) {
        total += configuracoes.taxas.montagemPersonalizada;
        total += parseFloat(recipienteEscolhido.value);
    }

    document.querySelectorAll('.item-extra-check:checked').forEach(item => {
        total += parseFloat(item.value);
    });

    return total;
}

function abrirResumoPedido() {
    const recipiente = document.querySelector('input[name="escolha-recipiente"]:checked');
    if (!recipiente) {
        alert("Por favor, escolha a base da sua cesta no Passo 1!");
        return;
    }

    const itensMarcados = document.querySelectorAll('.item-extra-check:checked');
    if (itensMarcados.length === 0) {
        alert("Por favor, selecione pelo menos uma delícia no Passo 2!");
        return;
    }

    const nomeRecipiente = recipiente.getAttribute('data-nome');
    const itensHTML = Array.from(itensMarcados)
        .map(item => `<li>${item.getAttribute('data-nome')}</li>`)
        .join('');

    const cartinha = document.querySelector('textarea').value.trim();
    const cartinhaHTML = cartinha !== ""
        ? `<div class="resumo-cartinha"><strong>Mensagem da cartinha:</strong><p>"${cartinha}"</p></div>`
        : '';

    document.getElementById('resumo-detalhes').innerHTML = `
        <div class="resumo-bloco">
            <strong>Base escolhida:</strong>
            <p>${nomeRecipiente}</p>
        </div>
        <div class="resumo-bloco">
            <strong>Itens selecionados (${itensMarcados.length}):</strong>
            <ul>${itensHTML}</ul>
        </div>
        ${cartinhaHTML}
    `;

    const total = obterValorTotalNumerico();
    document.getElementById('modal-valor-total').innerText = formatarMoeda(total);
    document.getElementById('modal-resumo').style.display = 'flex';
}

function fecharResumoPedido() {
    document.getElementById('modal-resumo').style.display = 'none';
}

function fecharResumoFora(event) {
    if (event.target.id === 'modal-resumo') {
        fecharResumoPedido();
    }
}

// ==========================================
// 5. INTEGRAÇÃO COM WHATSAPP
// ==========================================
function pedirCestaPronta(nome, preco) {
    const telefone = configuracoes.telefoneWhatsApp;
    let texto = `Olá! Gostaria de encomendar a cesta pronta:\n\n`;
    texto += `🎁 *${nome}*\n`;
    texto += `💰 *Valor:* ${formatarMoeda(preco)}`;

    window.open(`https://wa.me/${telefone}?text=${encodeURIComponent(texto)}`, '_blank');
}

function enviarPedidoPersonalizado() {
    const recipiente = document.querySelector('input[name="escolha-recipiente"]:checked');
    const itensMarcados = document.querySelectorAll('.item-extra-check:checked');

    if (!recipiente || itensMarcados.length === 0) return;

    const nomeRecipiente = recipiente.getAttribute('data-nome');
    const listaItens = [];
    itensMarcados.forEach(item => {
        listaItens.push(`- ${item.getAttribute('data-nome')}`);
    });

    const cartinha = document.querySelector('textarea').value;
    const total = formatarMoeda(obterValorTotalNumerico());
    const telefone = configuracoes.telefoneWhatsApp;

    let texto = `Olá! Montei uma Cesta Personalizada no site:\n\n`;
    texto += `🧺 *Recipiente:* ${nomeRecipiente}\n`;
    texto += `🍫 *Itens:*\n${listaItens.join('\n')}\n\n`;

    if (cartinha.trim() !== "") {
        texto += `💌 *Cartinha:* "${cartinha}"\n\n`;
    }

    texto += `💰 *Total da Encomenda:* ${total}\n`;
    texto += `*(Valor final já inclui montagem, embalagem e decoração)*`;

    window.open(`https://wa.me/${telefone}?text=${encodeURIComponent(texto)}`, '_blank');
}