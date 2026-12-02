// ==================== (JOÃO) ===================
// javascript do joão aqui
// xx==xx==xx==xx==xx== (JOÃO) xx==xx==xx==xx==xx==


// ==================== (DANIEL) ===================
// javascript do daniel aqui
// xx==xx==xx==xx==xx== (DANIEL) xx==xx==xx==xx==xx==


// ==================== (DAYANE) ===================
// ----- lista de produtos do catálogo -----
//   id         serve para o carrinho de compras
//   nome       nome do produto
//   categoria  "livro", "brinquedo" ou "utilidade"
//   descricao  texto curto
//   estado     3 = como novo, 2 = bom estado, 1 = usado
//   idadeMin   idade mínima recomendada (anos)
//   preco      preço de venda 
//   precoNovo  quanto custava novo 
//   imagem     imagem PNG
//   arte       cor do fundo do cartao 
//   vendedor   utilizador que esta a vender
//   cidade     cidade do produto
//   novidade   true mostra etiqueta "Novidade"

const produtos = [
    { id: 1,  nome: "Livro bonitinho",      categoria: "livro",     descricao: "Capa dura",        estado: 3, idadeMin: 6, preco: 4.50,  precoNovo: 15.90, imagem: "img/produtos/bunny.png", arte: "yellow", vendedor: "Marta",   cidade: "Lisboa",  novidade: true  },
    { id: 2,  nome: "Robo",        categoria: "brinquedo", descricao: "Luzes e sons",     estado: 2, idadeMin: 4, preco: 9.00,  precoNovo: 29.99, imagem: "img/produtos/bunny.png", arte: "blue",   vendedor: "João",    cidade: "Porto",   novidade: false },
    { id: 3,  nome: "Boneca",     categoria: "brinquedo", descricao: "Completo",         estado: 3, idadeMin: 8, preco: 5.00,  precoNovo: 14.50, imagem: "img/produtos/bunny.png", arte: "pink",   vendedor: "Rita",    cidade: "Braga",   novidade: true  },
    { id: 4,  nome: "Mochila",      categoria: "utilidade",      descricao: "Pouco uso",        estado: 2, idadeMin: 6, preco: 7.50,  precoNovo: 24.00, imagem: "img/produtos/bunny.png", arte: "green",  vendedor: "Paulo",   cidade: "Coimbra", novidade: false },
    { id: 5,  nome: "Outro Livro",    categoria: "livro",     descricao: "Volumes 1 a 5",    estado: 2, idadeMin: 7, preco: 10.00, precoNovo: 39.50, imagem: "img/produtos/bunny.png", arte: "orange", vendedor: "Sofia",   cidade: "Faro",    novidade: false },
    { id: 6,  nome: "Peluche",        categoria: "brinquedo", descricao: "Com cabo USB",     estado: 3, idadeMin: 8, preco: 6.00,  precoNovo: 19.90, imagem: "img/produtos/bunny.png", arte: "lilac",  vendedor: "Tiago",   cidade: "Lisboa",  novidade: true },
    { id: 7,  nome: "Brinquedo",       categoria: "brinquedo", descricao: "Faltam 2 cores",   estado: 1, idadeMin: 5, preco: 3.00,  precoNovo: 12.00, imagem: "img/produtos/bunny.png", arte: "peach",  vendedor: "Carla",   cidade: "Setúbal", novidade: false },
    { id: 8,  nome: "Teste",       categoria: "utilidade",       descricao: "Recarregável",      estado: 3,  idadeMin: 0,  preco: 8.00,   precoNovo: 22.00,  imagem: "img/produtos/bunny.png",  arte: "blue",    vendedor: "Nuno",     cidade: "Aveiro",   novidade: true  }, 
    { id: 9,  nome: "Livro escolar",       categoria: "livro",      descricao: "Com autocolantes",  estado: 2,  idadeMin: 7,  preco: 6.50,   precoNovo: 18.90,  imagem: "img/produtos/bunny.png",  arte: "green",   vendedor: "Beatriz",  cidade: "Porto",    novidade: false }, 
    { id: 10, nome: "Bicicleta", categoria: "brinquedo", descricao: "Roda 12",          estado: 2, idadeMin: 3, preco: 25.00, precoNovo: 79.00, imagem: "img/produtos/bunny.png", arte: "yellow", vendedor: "Miguel",  cidade: "Sintra",  novidade: false },
    { id: 11, nome: "Carrinho de bebe",      categoria: "utilidade",      descricao: "Inox 350 ml",      estado: 3, idadeMin: 3, preco: 4.00,  precoNovo: 13.50, imagem: "img/produtos/bunny.png", arte: "pink",   vendedor: "Inês",    cidade: "Évora",   novidade: false },
    { id: 12, nome: "Montessori",         categoria: "brinquedo", descricao: "Balões e chapéus", estado: 3, idadeMin: 3, preco: 2.50,  precoNovo: 9.90,  imagem: "img/produtos/bunny.png", arte: "orange", vendedor: "Luísa",   cidade: "Leiria",  novidade: false },
    { id: 13, nome: "Livro bonitinho",      categoria: "livro",     descricao: "Capa dura",        estado: 3, idadeMin: 6, preco: 4.50,  precoNovo: 15.90, imagem: "img/produtos/bunny.png", arte: "yellow", vendedor: "Marta",   cidade: "Lisboa",  novidade: true  },
    { id: 14, nome: "Robo",        categoria: "brinquedo", descricao: "Luzes e sons",     estado: 2, idadeMin: 4, preco: 9.00,  precoNovo: 29.99, imagem: "img/produtos/bunny.png", arte: "blue",   vendedor: "João",    cidade: "Porto",   novidade: false },
    { id: 15, nome: "Boneca",     categoria: "brinquedo", descricao: "Completo",         estado: 3, idadeMin: 8, preco: 5.00,  precoNovo: 14.50, imagem: "img/produtos/bunny.png", arte: "pink",   vendedor: "Rita",    cidade: "Braga",   novidade: true  },
    { id: 16, nome: "Mochila",      categoria: "utilidade",      descricao: "Pouco uso",        estado: 2, idadeMin: 6, preco: 7.50,  precoNovo: 24.00, imagem: "img/produtos/bunny.png", arte: "green",  vendedor: "Paulo",   cidade: "Coimbra", novidade: false },
    { id: 17, nome: "Outro Livro",    categoria: "livro",     descricao: "Volumes 1 a 5",    estado: 2, idadeMin: 7, preco: 10.00, precoNovo: 39.50, imagem: "img/produtos/bunny.png", arte: "orange", vendedor: "Sofia",   cidade: "Faro",    novidade: false },
    { id: 18, nome: "Peluche",        categoria: "brinquedo", descricao: "Com cabo USB",     estado: 3, idadeMin: 8, preco: 6.00,  precoNovo: 19.90, imagem: "img/produtos/bunny.png", arte: "lilac",  vendedor: "Tiago",   cidade: "Lisboa",  novidade: false },
    { id: 19, nome: "Brinquedo",       categoria: "brinquedo", descricao: "Faltam 2 cores",   estado: 1, idadeMin: 5, preco: 3.00,  precoNovo: 12.00, imagem: "img/produtos/bunny.png", arte: "peach",  vendedor: "Carla",   cidade: "Setúbal", novidade: false },
    { id: 20, nome: "Teste",       categoria: "utilidade",       descricao: "Recarregável",      estado: 3,  idadeMin: 0,  preco: 8.00,   precoNovo: 22.00,  imagem: "img/produtos/bunny.png",  arte: "blue",    vendedor: "Nuno",     cidade: "Aveiro",   novidade: true  }, 
    { id: 21, nome: "Livro escolar",       categoria: "livro",      descricao: "Com autocolantes",  estado: 2,  idadeMin: 7,  preco: 6.50,   precoNovo: 18.90,  imagem: "img/produtos/bunny.png",  arte: "green",   vendedor: "Beatriz",  cidade: "Porto",    novidade: false }, 
    { id: 22, nome: "Bicicleta", categoria: "brinquedo", descricao: "Roda 12",          estado: 2, idadeMin: 3, preco: 25.00, precoNovo: 79.00, imagem: "img/produtos/bunny.png", arte: "yellow", vendedor: "Miguel",  cidade: "Sintra",  novidade: false },
    { id: 23, nome: "Carrinho de bebe",      categoria: "utilidade",      descricao: "Inox 350 ml",      estado: 3, idadeMin: 3, preco: 4.00,  precoNovo: 13.50, imagem: "img/produtos/bunny.png", arte: "pink",   vendedor: "Inês",    cidade: "Évora",   novidade: false },
    { id: 24, nome: "Montessori",         categoria: "brinquedo", descricao: "Balões e chapéus", estado: 3, idadeMin: 3, preco: 2.50,  precoNovo: 9.90,  imagem: "img/produtos/bunny.png", arte: "orange", vendedor: "Luísa",   cidade: "Leiria",  novidade: false }
];

// ----- funcao que le corretamente valores em euro
function euros(valor) {
    return "€" + valor.toFixed(2).replace(".", ",");
}

// ----- textos da categoria e estado 
const nomeCategoria = { livro: "Livro", brinquedo: "Brinquedo", utilidade: "Utilidade" };
const nomeEstado = { 3: "Como novo", 2: "Bom estado", 1: "Usado" };

// ----- cria um elemento com classes e texto numa só linha 
function criarElemento(tag, classes, texto) {
    const elemento = document.createElement(tag);
    if (classes) {
        for (const classe of classes.split(" ")) {
            elemento.classList.add(classe);
        }
    }
    if (texto) {
        elemento.textContent = texto;
    }
    return elemento;
}

// ----- auxiliar dos icones Bootstrap 
function criarIcone(nome) {
    const icone = criarElemento("i", "bi bi-" + nome);
    icone.setAttribute("aria-hidden", "true");
    return icone;
}

// ----- estrelas
function criarEstrelas(estado) {
    const caixa = criarElemento("span", "stars d-inline-flex gap-1");
    caixa.setAttribute("role", "img");
    caixa.setAttribute("aria-label", "Estado: " + nomeEstado[estado]);
    for (let i = 1; i <= 3; i++) {
        if (i <= estado) {
            caixa.append(criarIcone("star-fill"));
        } else {
            caixa.append(criarIcone("star"));
        }
    }
    return caixa;
}

// ----- cria UM cartão a partir de UM produto -----
function criarCartao(produto) {
    // --- imagem sobre fundo colorido ---
    const imagem = criarElemento("img", "product-img w-75 h-75 object-fit-contain");
    imagem.src = produto.imagem;
    imagem.alt = produto.nome;

    const arte = criarElemento("div", "product-art d-flex align-items-center justify-content-center");
    arte.classList.add("art-" + produto.arte);
    if (produto.novidade) {
        arte.append(criarElemento("span", "px-badge badge-novo position-absolute top-0 start-0 m-3", "Novidade"));
    }
    arte.append(imagem);

    const moldura = criarElemento("div", "ratio ratio-4x3");
    moldura.append(arte);

    // --- etiqueta da categoria + estrelas ---
    const etiqueta = criarElemento("span", "px-badge", nomeCategoria[produto.categoria]);
    etiqueta.classList.add("badge-" + produto.categoria);

    const topo = criarElemento("div", "d-flex justify-content-between align-items-center gap-2");
    topo.append(etiqueta, criarEstrelas(produto.estado));

    // --- nome e descrição ---
    const titulo = criarElemento("h3", "card-title mb-0 mt-1", produto.nome);

    const meta = criarElemento("p", "product-meta mb-0");
    meta.append(
        produto.descricao + " · " + produto.idadeMin + "+ anos",
        criarElemento("br"),
        criarIcone("geo-alt"),
        " " + produto.vendedor + " · " + produto.cidade
    );

    // --- preços ---
    const precos = criarElemento("div");
    precos.append(
        criarElemento("span", "price-old d-block", "novo " + euros(produto.precoNovo)),
        criarElemento("span", "price", euros(produto.preco))
    );

    // --- botão do carrinho (o clique fica para o passo do carrinho) ---
    const botao = criarElemento("button", "btn btn-px btn-px-green btn-sm");
    botao.type = "button";
    botao.dataset.id = produto.id;
    botao.setAttribute("aria-label", "Adicionar " + produto.nome + " ao carrinho");
    botao.append(criarIcone("cart-plus-fill"));

    const rodape = criarElemento("div", "mt-auto pt-2 d-flex justify-content-between align-items-end gap-2");
    rodape.append(precos, botao);

    // --- juntar tudo, de dentro para fora ---
    const corpo = criarElemento("div", "card-body d-flex flex-column gap-2 p-3");
    corpo.append(topo, titulo, meta, rodape);

    const cartao = criarElemento("article", "card card-px h-100");
    cartao.append(moldura, corpo);

    const coluna = criarElemento("div", "col");
    coluna.append(cartao);

    return coluna;
}

// ----- paginação: 9 produtos por página -----
const porPagina = 9;
let paginaAtual = 1;
let listaAtual = produtos; // a lista que aparece no ecrã (já filtrada pela pesquisa)

const grelha = document.getElementById("catalogo-grelha");
const paginas = document.getElementById("catalogo-paginas");
const contagem = document.getElementById("catalogo-contagem");
const vazio = document.getElementById("catalogo-vazio");

// desenha os cartões da página atual
function mostrarPagina() {
    const totalPaginas = Math.ceil(listaAtual.length / porPagina);
    const inicio = (paginaAtual - 1) * porPagina;      // página 1 → 0, página 2 → 9
    const visiveis = listaAtual.slice(inicio, inicio + porPagina);

    grelha.replaceChildren(); // apaga os cartões antigos
    for (const produto of visiveis) {
        grelha.append(criarCartao(produto));
    }

    // nenhum resultado: mostra a caixa "nada encontrado" em vez da contagem "1–0 de 0"
    if (listaAtual.length === 0) {
        vazio.classList.remove("d-none");
        grelha.classList.add("d-none"); // a grelha vazia "puxava" a caixa para cima
        contagem.textContent = "0 itens";
    } else {
        vazio.classList.add("d-none");
        grelha.classList.remove("d-none");
        contagem.textContent = (inicio + 1) + "–" + (inicio + visiveis.length) + " de " + listaAtual.length + " itens";
    }
    desenharPaginacao(totalPaginas);
}

// cria UM botão da paginação
function criarBotaoPagina(numero, conteudo, rotulo) {
    const botao = criarElemento("button", "page-link");
    botao.type = "button";
    botao.dataset.pagina = numero;
    botao.append(conteudo);
    if (rotulo) {
        botao.setAttribute("aria-label", rotulo);
    }

    const item = criarElemento("li", "page-item");
    if (numero === paginaAtual) {
        item.classList.add("active");
        botao.setAttribute("aria-current", "page");
    }
    if (numero < 1 || numero > Math.ceil(listaAtual.length / porPagina)) {
        item.classList.add("disabled");
        botao.disabled = true;
    }
    item.append(botao);
    return item;
}

// desenha os botões: ◀ 1 2 ▶
function desenharPaginacao(totalPaginas) {
    paginas.replaceChildren();
    if (totalPaginas <= 1) {
        return; // só uma página: não precisa de botões
    }
    paginas.append(criarBotaoPagina(paginaAtual - 1, criarIcone("caret-left-fill"), "Página anterior"));
    for (let i = 1; i <= totalPaginas; i++) {
        paginas.append(criarBotaoPagina(i, String(i)));
    }
    paginas.append(criarBotaoPagina(paginaAtual + 1, criarIcone("caret-right-fill"), "Página seguinte"));
}

// ----- ordenar -----
const ordenar = document.getElementById("ordenar");

// arruma a listaAtual segundo a opção escolhida no <select>
function ordenarLista() {
    const ordem = ordenar.value;
    listaAtual = listaAtual.slice(); // cópia: o array "produtos" fica intacto

    if (ordem === "preco-asc") {
        listaAtual.sort(function (a, b) { return a.preco - b.preco; });   // mais barato primeiro
    } else if (ordem === "preco-desc") {
        listaAtual.sort(function (a, b) { return b.preco - a.preco; });   // mais caro primeiro
    } else if (ordem === "estado") {
        listaAtual.sort(function (a, b) { return b.estado - a.estado; }); // 3 estrelas primeiro
    } else {
        listaAtual.sort(function (a, b) { return a.id - b.id; });         // ordem original do array
    }
}

// ----- categorias (botões de cima + caixas do menu de filtros) -----
const botoesCategoria = document.querySelectorAll(".cat-btn");
const caixasCategoria = document.querySelectorAll('input[name="categoria"]');

// devolve as categorias com a caixa marcada, ex.: ["livro", "brinquedo"]
function categoriasEscolhidas() {
    const escolhidas = [];
    for (const caixa of caixasCategoria) {
        if (caixa.checked) {
            escolhidas.push(caixa.value);
        }
    }
    return escolhidas;
}

// pinta de vermelho o botão que corresponde às caixas marcadas
function atualizarBotoesCategoria() {
    const escolhidas = categoriasEscolhidas();
    for (const botao of botoesCategoria) {
        let ativo;
        if (botao.dataset.cat === "todos") {
            ativo = escolhidas.length === caixasCategoria.length;          // todas marcadas
        } else {
            ativo = escolhidas.length === 1 && escolhidas[0] === botao.dataset.cat; // só esta marcada
        }
        botao.classList.toggle("active", ativo);
        botao.setAttribute("aria-pressed", ativo);
    }
}

// escreve ao lado de cada caixa quantos produtos há dessa categoria, ex.: (4)
function contarCategorias() {
    for (const caixa of caixasCategoria) {
        let total = 0;
        for (const produto of produtos) {
            if (produto.categoria === caixa.value) {
                total++;
            }
        }
        const conta = document.querySelector('[data-conta="' + caixa.value + '"]');
        conta.textContent = "(" + total + ")";
    }
}

// ----- outros filtros: idade, estado, preço -----
const formFiltros = document.getElementById("form-filtros");
const filtroIdade = document.getElementById("f-idade");
const filtroPreco = document.getElementById("f-preco");
const precoValor = document.getElementById("f-preco-valor");

// ----- pesquisa por texto -----
const formBusca = document.getElementById("form-busca");
const busca = document.getElementById("busca");

// escolhe os produtos que passam em TODOS os filtros ao mesmo tempo
function filtrarProdutos() {
    const termo = busca.value.trim().toLowerCase();
    const escolhidas = categoriasEscolhidas();
    const idade = filtroIdade.value;                       // "todas", "2", "5"...
    const estadoMin = Number(document.querySelector('input[name="estado"]:checked').value); // 0, 2 ou 3
    const precoMax = Number(filtroPreco.value);

    precoValor.textContent = "€" + precoMax; // atualiza o "Preço máximo: €50"

    listaAtual = produtos.filter(function (produto) {
        const texto = (produto.nome + " " + produto.descricao).toLowerCase();
        return escolhidas.includes(produto.categoria)                     // categoria marcada?
            && texto.includes(termo)                                       // texto vazio "" está sempre incluído → mostra tudo
            && (idade === "todas" || produto.idadeMin <= Number(idade))    // serve para essa idade?
            && produto.estado >= estadoMin                                 // estado igual ou melhor?
            && produto.preco <= precoMax;                                  // até ao preço máximo?
    });

    atualizarBotoesCategoria();
    ordenarLista();  // mantém a ordem escolhida no "Ordenar"
    paginaAtual = 1;
    mostrarPagina();
}

// ----- exclusivo para a pagina catalogo -----
if (grelha) {
    // um só "ouvinte" para todos os botões da paginação
    paginas.addEventListener("click", function (evento) {
        const botao = evento.target.closest("button");
        if (!botao || botao.disabled) {
            return;
        }
        paginaAtual = Number(botao.dataset.pagina);
        mostrarPagina();
        window.scrollTo({ top: 0, behavior: "smooth" }); // volta ao topo para ver os cartões novos
    });

    // quando se escolhe outra opção no "Ordenar"
    ordenar.addEventListener("change", function () {
        ordenarLista();
        paginaAtual = 1; // nova ordem: volta à primeira página
        mostrarPagina();
    });

    // pesquisa: ao carregar em "Buscar" (ou Enter)...
    formBusca.addEventListener("submit", function (evento) {
        evento.preventDefault(); // impede o formulário de recarregar a página
        filtrarProdutos();
    });
    // ...e também enquanto se escreve (apagar o texto repõe a lista)
    busca.addEventListener("input", filtrarProdutos);

    // botões de categoria: marcam só a caixa dessa categoria ("Tudo" marca todas)
    for (const botao of botoesCategoria) {
        botao.addEventListener("click", function () {
            const cat = botao.dataset.cat;
            for (const caixa of caixasCategoria) {
                caixa.checked = cat === "todos" || caixa.value === cat;
            }
            filtrarProdutos();
        });
    }
    // caixas de categoria do menu de filtros
    for (const caixa of caixasCategoria) {
        caixa.addEventListener("change", filtrarProdutos);
    }

    // idade e estado: quando se escolhe outra opção
    filtroIdade.addEventListener("change", filtrarProdutos);
    for (const radio of document.querySelectorAll('input[name="estado"]')) {
        radio.addEventListener("change", filtrarProdutos);
    }
    // preço: enquanto se arrasta a barra
    filtroPreco.addEventListener("input", filtrarProdutos);

    // "Limpar filtros": o reset() volta a pôr o formulário como estava no HTML
    document.getElementById("limpar-filtros").addEventListener("click", function () {
        formFiltros.reset();
        filtrarProdutos();
    });

    // "Mostrar tudo" (caixa nada encontrado): limpa a pesquisa E os filtros
    document.getElementById("vazio-limpar").addEventListener("click", function () {
        formBusca.reset();
        formFiltros.reset();
        filtrarProdutos();
    });

    contarCategorias();
    filtrarProdutos(); // primeira vez: lista completa, já ordenada
}

// xx==xx==xx==xx==xx== (DAYANE) xx==xx==xx==xx==xx==


// ==================== (IGOR) ===================
// javascript do igor aqui
// xx==xx==xx==xx==xx== (IGOR) xx==xx==xx==xx==xx==

