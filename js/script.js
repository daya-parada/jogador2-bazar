// ==================== (JOÃO) ===================

document.addEventListener("DOMContentLoaded", function () {
    
    // Seleciona o botão pelo ID
    const btnTopo = document.getElementById("btnTopo");

    if (btnTopo) {
        // Quando o utilizador clica no botão:
        btnTopo.addEventListener("click", function () {
            // Faz a página subir suavemente até ao topo
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

});

// ----- formularios de contacto (modal e pagina contato) -----

// um campo esta certo se nao estiver vazio e o email tiver formato valido
function campoContactoValido(campo) {
    if (campo.type === "email") {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(campo.value.trim());
    }
    return campo.value.trim() !== "";
}

// valida um formulario de contacto e mostra a sua mensagem de sucesso
function ligarFormContacto(form, sucesso) {
    form.addEventListener("submit", function (evento) {
        evento.preventDefault(); // a pagina nao recarrega
        let tudoCerto = true;

        // pinta cada campo de verde ou vermelho
        for (const campo of form.querySelectorAll("input, select, textarea")) {
            if (campoContactoValido(campo)) {
                campo.classList.remove("is-invalid");
                campo.classList.add("is-valid");
            } else {
                campo.classList.remove("is-valid");
                campo.classList.add("is-invalid");
                tudoCerto = false;
            }
        }

        if (tudoCerto) {
            sucesso.classList.remove("d-none"); // mostra mensagem enviada
            form.reset();
            for (const campo of form.querySelectorAll(".is-valid")) {
                campo.classList.remove("is-valid");
            }
        } else {
            sucesso.classList.add("d-none");
        }
    });
}

// formulario do modal (todas as paginas)
const formContacto = document.getElementById("formContacto");
if (formContacto) {
    const sucessoModal = document.getElementById("mensagemSucesso");
    ligarFormContacto(formContacto, sucessoModal);

    // ao fechar o modal esconde a mensagem de sucesso
    document.getElementById("modalContacto").addEventListener("hidden.bs.modal", function () {
        sucessoModal.classList.add("d-none");
    });
}

// formulario da pagina contato
const formContactoPagina = document.getElementById("formContactoPage");
if (formContactoPagina) {
    ligarFormContacto(formContactoPagina, document.getElementById("sucessoContactoPage"));
}
// xx==xx==xx==xx==xx== (JOÃO) xx==xx==xx==xx==xx==


// ==================== (DAYANE) ===================
// ----- lista de produtos do catalogo -----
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
    { id: 1,  nome: "Cavalinho de baloiço", categoria: "brinquedo", descricao: "Madeira maciça",     estado: 2, idadeMin: 2, preco: 35.00, precoNovo: 119.00, imagem: "img/produtos/cavalinho.png",    arte: "gray", vendedor: "Rui",   cidade: "Coimbra", novidade: true  },
    { id: 2,  nome: "Comando sem fios",     categoria: "brinquedo", descricao: "Bateria recarregável", estado: 3, idadeMin: 6, preco: 15.00, precoNovo: 44.90, imagem: "img/produtos/comando.png",      arte: "gray", vendedor: "Tiago", cidade: "Lisboa",  novidade: true },
    { id: 3,  nome: "Joystick retro",       categoria: "brinquedo", descricao: "Ligação USB",        estado: 2, idadeMin: 8, preco: 12.00, precoNovo: 34.99,  imagem: "img/produtos/comandoretro.png", arte: "peach", vendedor: "Sofia", cidade: "Faro",    novidade: true  },
    { id: 4,  nome: "Estojo monstrinho",    categoria: "utilidade", descricao: "Peluche com fecho",  estado: 3, idadeMin: 3, preco: 6.00,  precoNovo: 18.90,  imagem: "img/produtos/estojo.png",       arte: "peach", vendedor: "Carla", cidade: "Setúbal", novidade: false },
    { id: 5,  nome: "Mochila escolar",      categoria: "utilidade", descricao: "Bolsos laterais",    estado: 2, idadeMin: 6, preco: 9.50,  precoNovo: 34.00,  imagem: "img/produtos/mochila.png",      arte: "peach", vendedor: "Paulo", cidade: "Aveiro",  novidade: false },
    { id: 6,  nome: "Pião de madeira",      categoria: "brinquedo", descricao: "Cores vivas",        estado: 3, idadeMin: 3, preco: 4.00,  precoNovo: 12.50,  imagem: "img/produtos/peao.png",         arte: "peach", vendedor: "Ana",   cidade: "Évora",   novidade: false },
    { id: 7,  nome: "Tambor de brincar",    categoria: "brinquedo", descricao: "Com 2 baquetas",     estado: 2, idadeMin: 2, preco: 7.00,  precoNovo: 22.00,  imagem: "img/produtos/tambor.png",       arte: "peach", vendedor: "João",  cidade: "Viseu",   novidade: false },
    { id: 8,  nome: "Trotinete infantil",   categoria: "brinquedo", descricao: "Guiador ajustável",  estado: 1, idadeMin: 5, preco: 14.00, precoNovo: 59.90,  imagem: "img/produtos/trotinete.png",    arte: "peach", vendedor: "Nuno",  cidade: "Leiria",  novidade: false },
    { id: 9,  nome: "Xilofone arco-íris",   categoria: "brinquedo", descricao: "8 notas e baquetas", estado: 3, idadeMin: 1, preco: 5.50,  precoNovo: 19.90,  imagem: "img/produtos/xilofone.png",     arte: "peach", vendedor: "Rita",  cidade: "Porto",   novidade: false },
    { id: 10, nome: "Tamagotchi",           categoria: "brinquedo", descricao: "Com corrente",       estado: 2, idadeMin: 6, preco: 10.00, precoNovo: 24.90,  imagem: "img/produtos/tamagotchi.png",   arte: "peach", vendedor: "Diogo", cidade: "Braga",   novidade: true },
    { id: 11, nome: "Aviãozinho",           categoria: "brinquedo", descricao: "Hélice que gira",    estado: 3, idadeMin: 3, preco: 8.00,  precoNovo: 24.90,  imagem: "img/produtos/aviaozinho.png",   arte: "gray", vendedor: "Bruno", cidade: "Lisboa",  novidade: false },
    { id: 12, nome: "Pato de borracha",     categoria: "brinquedo", descricao: "Para programadores desesperados",       estado: 2, idadeMin: 0, preco: 2.50,  precoNovo: 7.90,   imagem: "img/produtos/pato.png",         arte: "gray", vendedor: "Lara",  cidade: "Porto",   novidade: false },
    { id: 13, nome: "Contos de fadas",      categoria: "livro",     descricao: "Coleção de 8 livros antigos", estado: 1, idadeMin: 6, preco: 12.00, precoNovo: 59.90, imagem: "img/produtos/colecao-contos-de-fadas.png", arte: "gray", vendedor: "Helena", cidade: "Coimbra", novidade: false },
    { id: 14, nome: "Livros escolares",     categoria: "livro",     descricao: "Pack de 10 livros",  estado: 2, idadeMin: 6, preco: 15.00, precoNovo: 89.00,  imagem: "img/produtos/colecao-livros-escola.png", arte: "gray", vendedor: "Miguel", cidade: "Braga", novidade: false },
    { id: 15, nome: "Bicicleta cor-de-rosa", categoria: "brinquedo", descricao: "Com cestinho",      estado: 2, idadeMin: 5, preco: 45.00, precoNovo: 149.00, imagem: "img/produtos/bicicleta.png",    arte: "gray", vendedor: "Joana", cidade: "Faro",    novidade: false },
    { id: 16, nome: "Máquina de arcade",    categoria: "brinquedo", descricao: "Jogos clássicos",    estado: 1, idadeMin: 8, preco: 48.00, precoNovo: 199.00, imagem: "img/produtos/consola-antiga.png", arte: "gray", vendedor: "Hugo",  cidade: "Aveiro",  novidade: false },
    { id: 17, nome: "Casinha de bonecas",   categoria: "brinquedo", descricao: "Com varanda",        estado: 3, idadeMin: 3, preco: 18.00, precoNovo: 54.90,  imagem: "img/produtos/casinha.png",      arte: "peach", vendedor: "Clara", cidade: "Setúbal", novidade: false },
    { id: 18, nome: "Carro de blocos",      categoria: "brinquedo", descricao: "Montado e completo", estado: 3, idadeMin: 6, preco: 11.00, precoNovo: 32.00,  imagem: "img/produtos/carrinho-lego.png", arte: "peach", vendedor: "André", cidade: "Lisboa",  novidade: false },
    { id: 19, nome: "Caixa de brinquedos",  categoria: "brinquedo", descricao: "Peluches e bolas",   estado: 1, idadeMin: 2, preco: 20.00, precoNovo: 75.00,  imagem: "img/produtos/caixa-brinquedos.png", arte: "peach", vendedor: "Sara", cidade: "Viseu",  novidade: false },
    { id: 20, nome: "Comboio de madeira",   categoria: "brinquedo", descricao: "Rodas que andam",    estado: 2, idadeMin: 2, preco: 9.00,  precoNovo: 27.50,  imagem: "img/produtos/trenzinho.png",    arte: "peach", vendedor: "Filipe", cidade: "Évora",  novidade: false },
    { id: 21, nome: "Caixinha de música",   categoria: "utilidade", descricao: "Bailarina que dança", estado: 2, idadeMin: 4, preco: 16.00, precoNovo: 45.00, imagem: "img/produtos/caixinha-de-musica.webp", arte: "peach", vendedor: "Beatriz", cidade: "Leiria", novidade: false },
    { id: 22, nome: "Boneca inofensiva",    categoria: "brinquedo", descricao: "Pagamos pra quem queira ficar com essa boneca",    estado: 1, idadeMin: 1, preco: 0.00, precoNovo: 666,  imagem: "img/produtos/boneca-linda.png", arte: "peach", vendedor: "Anabele",  cidade: "Porto",   novidade: false },
    { id: 23, nome: "Berço de madeira",     categoria: "utilidade", descricao: "Com colchão",        estado: 2, idadeMin: 0, preco: 45.00, precoNovo: 189.00, imagem: "img/produtos/berco.png",        arte: "gray", vendedor: "Inês",  cidade: "Lisboa",  novidade: false  },
    { id: 24, nome: "Carrinho de bebé",     categoria: "utilidade", descricao: "Dobrável e leve",    estado: 3, idadeMin: 0, preco: 49.00, precoNovo: 249.00, imagem: "img/produtos/carrinho.png",     arte: "gray", vendedor: "Pedro", cidade: "Porto",   novidade: false  },
    { id: 25, nome: "TV de brincar",        categoria: "brinquedo", descricao: "Luzes e sons",       estado: 2, idadeMin: 2, preco: 8.50,  precoNovo: 29.90,  imagem: "img/produtos/cartoonTV.png",    arte: "gray", vendedor: "Marta", cidade: "Braga",   novidade: false }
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

// ----- cria um cartao para cada produto -----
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

    // --- etiqueta da categoria e estrelas ---
    const etiqueta = criarElemento("span", "px-badge", nomeCategoria[produto.categoria]);
    etiqueta.classList.add("badge-" + produto.categoria);

    const topo = criarElemento("div", "d-flex justify-content-between align-items-center gap-2");
    topo.append(etiqueta, criarEstrelas(produto.estado));

    // --- nome e descricao ---
    const titulo = criarElemento("h3", "card-title mb-0 mt-1", produto.nome);

    const meta = criarElemento("p", "product-meta mb-0");
    meta.append(
        produto.descricao + " · " + produto.idadeMin + "+ anos",
        criarElemento("br"),
        criarIcone("geo-alt"),
        " " + produto.vendedor + " · " + produto.cidade
    );

    // --- precos ---
    const precos = criarElemento("div");
    precos.append(
        criarElemento("span", "price-old d-block", "novo " + euros(produto.precoNovo)),
        criarElemento("span", "price", euros(produto.preco))
    );

    // --- botao do carrinho verde ou cinzento ---
    const botao = criarElemento("button", "btn btn-px btn-sm");
    botao.type = "button";
    botao.dataset.id = produto.id;
    if (carrinho.includes(produto.id)) {
        botao.classList.add("no-carrinho");
        botao.setAttribute("aria-label", "Tirar " + produto.nome + " do carrinho");
        botao.append(criarIcone("cart-check-fill"));
    } else {
        botao.classList.add("btn-px-green");
        botao.setAttribute("aria-label", "Adicionar " + produto.nome + " ao carrinho");
        botao.append(criarIcone("cart-plus-fill"));
    }

    const rodape = criarElemento("div", "mt-auto pt-2 d-flex justify-content-between align-items-end gap-2");
    rodape.append(precos, botao);

    // --- junta tudo de dentro para fora ---
    const corpo = criarElemento("div", "card-body d-flex flex-column gap-2 p-3");
    corpo.append(topo, titulo, meta, rodape);

    const cartao = criarElemento("article", "card card-px h-100");
    cartao.append(moldura, corpo);

    const coluna = criarElemento("div", "col");
    coluna.append(cartao);

    return coluna;
}

// ----- carrinho guardado no localStorage -----
// procura um produto pelo id
function procurarProduto(id) {
    return produtos.find(function (produto) { return produto.id === id; });
}

// le o carrinho guardado e se estiver estragado comeca vazio
function lerCarrinho() {
    let ids;
    try {
        ids = JSON.parse(localStorage.getItem("carrinho"));
    } catch (erro) {
        ids = [];
    }
    if (!Array.isArray(ids)) {
        ids = [];
    }
    return ids.filter(procurarProduto); // so ficam produtos que existem
}

function guardarCarrinho() {
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
}

let carrinho = lerCarrinho();

// numero vermelho no botao do carrinho
function atualizarContador() {
    const conta = document.querySelector(".cart-count");
    if (!conta) {
        return;
    }
    if (carrinho.length === 0) {
        conta.textContent = "";        // vazio esconde a bolinha
    } else {
        conta.textContent = carrinho.length;
    }
}

// adiciona ou tira o produto do carrinho
function alternarNoCarrinho(id) {
    if (carrinho.includes(id)) {
        carrinho = carrinho.filter(function (outro) { return outro !== id; });
    } else {
        carrinho.push(id);
    }
    guardarCarrinho();
    atualizarContador();
    desenharCarrinho();
}

// volta a desenhar os cartoes que existem nesta pagina
function redesenharCartoes() {
    if (grelha) {
        mostrarPagina(); // catalogo
    }
    if (grelhaDestaques) {
        mostrarDestaques(); // novidades do index
    }
}

// ----- painel do carrinho -----
const listaCarrinho = document.getElementById("carrinho-lista");
const iconeCategoria = { livro: "book", brinquedo: "puzzle", utilidade: "backpack" };

// cria uma linha do carrinho
function criarLinhaCarrinho(produto) {
    const miniatura = criarElemento("span", "px-thumb art-" + produto.arte + " d-flex align-items-center justify-content-center flex-shrink-0");
    miniatura.append(criarIcone(iconeCategoria[produto.categoria]));

    const info = criarElemento("div", "flex-grow-1");
    info.append(
        criarElemento("p", "text-mini mb-1", produto.nome),
        criarElemento("p", "product-meta mb-0", "Vendido por " + produto.vendedor + " · Qtd. 1")
    );

    const remover = criarElemento("button", "icon-link-px p-0");
    remover.type = "button";
    remover.dataset.id = produto.id;
    remover.setAttribute("aria-label", "Remover " + produto.nome);
    remover.append(criarIcone("trash3"));

    const lado = criarElemento("div", "text-end");
    lado.append(criarElemento("p", "price mb-1", euros(produto.preco)), remover);

    const linha = criarElemento("li", "px-row d-flex align-items-center gap-3 py-3");
    linha.append(miniatura, info, lado);
    return linha;
}

// soma os precos do carrinho
function totalCarrinho() {
    let total = 0;
    for (const id of carrinho) {
        total = total + procurarProduto(id).preco;
    }
    return total;
}

// desenha a lista e o total
function desenharCarrinho() {
    if (!listaCarrinho) {
        return; // pagina sem carrinho
    }
    listaCarrinho.replaceChildren();

    for (const id of carrinho) {
        listaCarrinho.append(criarLinhaCarrinho(procurarProduto(id)));
    }
    const total = totalCarrinho();

    // mensagem de carrinho vazio
    if (carrinho.length === 0) {
        const vazioCarrinho = criarElemento("li", "carrinho-vazio text-center py-5");
        vazioCarrinho.append(criarIcone("inbox"), criarElemento("p", "text-mini mt-3 mb-0", "Inventário vazio"));
        listaCarrinho.append(vazioCarrinho);
    }

    let qtd = carrinho.length + " itens";
    if (carrinho.length === 1) {
        qtd = "1 item";
    }
    document.getElementById("carrinho-qtd").textContent = qtd;
    document.getElementById("carrinho-subtotal").textContent = euros(total);
    document.getElementById("carrinho-total").textContent = euros(total);
    document.getElementById("carrinho-finalizar").disabled = carrinho.length === 0; // sem produtos nao finaliza
}

// botao do carrinho abre o painel ou leva ao catalogo
const botaoCarrinho = document.querySelector(".cart-count");
if (botaoCarrinho) {
    botaoCarrinho.closest("button").addEventListener("click", function () {
        const painel = document.getElementById("carrinho");
        if (painel) {
            bootstrap.Offcanvas.getOrCreateInstance(painel).show();
        } else {
            window.location.href = "catalogue.html";
        }
    });
}

// botao do lixo tira o produto
if (listaCarrinho) {
    listaCarrinho.addEventListener("click", function (evento) {
        const botao = evento.target.closest("button[data-id]");
        if (!botao) {
            return;
        }
        alternarNoCarrinho(Number(botao.dataset.id));
        redesenharCartoes(); // botao do cartao volta a verde
    });

    // finalizar compra fecha o carrinho e abre o checkout
    document.getElementById("carrinho-finalizar").addEventListener("click", function () {
        bootstrap.Offcanvas.getOrCreateInstance(document.getElementById("carrinho")).hide();
        desenharResumo();
        bootstrap.Modal.getOrCreateInstance(document.getElementById("checkout")).show();
    });

    // mudar a entrega atualiza os portes
    for (const radio of document.querySelectorAll('input[name="entrega"]')) {
        radio.addEventListener("change", desenharResumo);
    }
}

// ----- checkout -----
const portesCorreio = 3.90;

// resumo da compra no checkout
function desenharResumo() {
    const resumo = document.getElementById("co-resumo");
    resumo.replaceChildren();

    for (const id of carrinho) {
        const produto = procurarProduto(id);
        const linha = criarElemento("div", "d-flex justify-content-between gap-3 mb-1");
        linha.append(criarElemento("span", "", produto.nome), criarElemento("span", "", euros(produto.preco)));
        resumo.append(linha);
    }

    // portes so no correio
    let portes = 0;
    if (document.querySelector('input[name="entrega"]:checked').value === "correio") {
        portes = portesCorreio;
    }
    if (portes === 0) {
        document.getElementById("co-portes").textContent = "Grátis";
    } else {
        document.getElementById("co-portes").textContent = euros(portes);
    }
    document.getElementById("co-total").textContent = euros(totalCarrinho() + portes);
}

// pinta o campo de verde ou vermelho
function marcarCampo(campo, erro) {
    const feedback = campo.nextElementSibling; // o div .invalid-feedback
    if (erro) {
        campo.classList.remove("is-valid");
        campo.classList.add("is-invalid");
        feedback.textContent = erro;
        return false;
    }
    campo.classList.remove("is-invalid");
    campo.classList.add("is-valid");
    feedback.textContent = "";
    return true;
}

// verifica os tres campos
function validarCheckout() {
    const nome = document.getElementById("co-nome");
    const email = document.getElementById("co-email");
    const tel = document.getElementById("co-tel");

    let erroNome = "";
    if (nome.value.trim() === "") {
        erroNome = "Escreve o teu nome.";
    }

    let erroEmail = "";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        erroEmail = "Escreve um email válido, por exemplo ana@mail.pt.";
    }

    let erroTel = "";
    if (!/^9[1236]\d{7}$/.test(tel.value.replaceAll(" ", ""))) {
        erroTel = "Escreve um telemóvel português com 9 dígitos, começado por 91, 92, 93 ou 96.";
    }

    // corre os tres para marcar todos os campos
    const okNome = marcarCampo(nome, erroNome);
    const okEmail = marcarCampo(email, erroEmail);
    const okTel = marcarCampo(tel, erroTel);
    return okNome && okEmail && okTel;
}

const formCheckout = document.getElementById("form-checkout");
if (formCheckout) {
    formCheckout.addEventListener("submit", function (evento) {
        evento.preventDefault(); // a pagina nao recarrega
        if (!validarCheckout()) {
            return; // ha erros e o modal fica aberto
        }

        // preenche o level complete antes de esvaziar
        document.getElementById("lc-itens").textContent = carrinho.length;
        document.getElementById("lc-total").textContent = document.getElementById("co-total").textContent;
        document.getElementById("lc-pedido").textContent = "#" + Math.floor(1000 + Math.random() * 9000);

        // esvazia o carrinho
        carrinho = [];
        guardarCarrinho();
        atualizarContador();
        desenharCarrinho();
        redesenharCartoes(); // botoes dos cartoes voltam a verde

        // limpa o formulario para a proxima compra
        formCheckout.reset();
        for (const campo of formCheckout.querySelectorAll(".is-valid")) {
            campo.classList.remove("is-valid");
        }

        // fecha o checkout e so depois abre o level complete
        const checkout = document.getElementById("checkout");
        checkout.addEventListener("hidden.bs.modal", function () {
            bootstrap.Modal.getOrCreateInstance(document.getElementById("levelComplete")).show();
        }, { once: true });
        bootstrap.Modal.getOrCreateInstance(checkout).hide();
    });
}

atualizarContador(); // corre em todas as paginas
desenharCarrinho();

// ----- paginacao com 9 produtos por pagina -----
const porPagina = 9;
let paginaAtual = 1;
let listaAtual = produtos; // lista que aparece no ecra

const grelha = document.getElementById("catalogo-grelha");
const paginas = document.getElementById("catalogo-paginas");
const contagem = document.getElementById("catalogo-contagem");
const vazio = document.getElementById("catalogo-vazio");

// desenha os cartoes da pagina atual
function mostrarPagina() {
    const totalPaginas = Math.ceil(listaAtual.length / porPagina);
    const inicio = (paginaAtual - 1) * porPagina;      // pagina 1 comeca no 0 e pagina 2 no 9
    const visiveis = listaAtual.slice(inicio, inicio + porPagina);

    grelha.replaceChildren(); // apaga os cartoes antigos
    for (const produto of visiveis) {
        grelha.append(criarCartao(produto));
    }

    // sem resultados mostra a caixa nada encontrado
    if (listaAtual.length === 0) {
        vazio.classList.remove("d-none");
        grelha.classList.add("d-none"); // esconde a grelha vazia
        contagem.textContent = "0 itens";
    } else {
        vazio.classList.add("d-none");
        grelha.classList.remove("d-none");
        contagem.textContent = (inicio + 1) + "–" + (inicio + visiveis.length) + " de " + listaAtual.length + " itens";
    }
    desenharPaginacao(totalPaginas);
}

// cria um botao da paginacao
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

// botoes de passar pagina do catalogo
function desenharPaginacao(totalPaginas) {
    paginas.replaceChildren();
    if (totalPaginas <= 1) {
        return; // so uma pagina nao precisa de botoes
    }
    paginas.append(criarBotaoPagina(paginaAtual - 1, criarIcone("caret-left-fill"), "Página anterior"));
    for (let i = 1; i <= totalPaginas; i++) {
        paginas.append(criarBotaoPagina(i, String(i)));
    }
    paginas.append(criarBotaoPagina(paginaAtual + 1, criarIcone("caret-right-fill"), "Página seguinte"));
}

// ----- ordenar -----
const ordenar = document.getElementById("ordenar");

// ordena a lista pela opcao escolhida
function ordenarLista() {
    const ordem = ordenar.value;
    listaAtual = listaAtual.slice(); // copia para nao estragar o array produtos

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

// ----- categorias -----
const botoesCategoria = document.querySelectorAll(".cat-btn");
const caixasCategoria = document.querySelectorAll('input[name="categoria"]');

// devolve as categorias marcadas
function categoriasEscolhidas() {
    const escolhidas = [];
    for (const caixa of caixasCategoria) {
        if (caixa.checked) {
            escolhidas.push(caixa.value);
        }
    }
    return escolhidas;
}

// pinta de vermelho o botao da categoria escolhida
function atualizarBotoesCategoria() {
    const escolhidas = categoriasEscolhidas();
    for (const botao of botoesCategoria) {
        let ativo;
        if (botao.dataset.cat === "todos") {
            ativo = escolhidas.length === caixasCategoria.length;          // todas marcadas
        } else {
            ativo = escolhidas.length === 1 && escolhidas[0] === botao.dataset.cat; // so esta marcada
        }
        botao.classList.toggle("active", ativo);
        botao.setAttribute("aria-pressed", ativo);
    }
}

// conta os produtos de cada categoria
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

// ----- filtros de idade estado e preco -----
const formFiltros = document.getElementById("form-filtros");
const filtroIdade = document.getElementById("f-idade");
const filtroPreco = document.getElementById("f-preco");
const precoValor = document.getElementById("f-preco-valor");

// ----- pesquisa por texto -----
const formBusca = document.getElementById("form-busca");
const busca = document.getElementById("busca");

// mostra so os produtos que passam em todos os filtros
function filtrarProdutos() {
    const termo = busca.value.trim().toLowerCase();
    const escolhidas = categoriasEscolhidas();
    const idade = filtroIdade.value;                       // todas ou idade maxima
    const estadoMin = Number(document.querySelector('input[name="estado"]:checked').value); // estado minimo
    const precoMax = Number(filtroPreco.value);

    precoValor.textContent = "€" + precoMax; // atualiza o texto do preco maximo

    listaAtual = produtos.filter(function (produto) {
        const texto = (produto.nome + " " + produto.descricao).toLowerCase();
        return escolhidas.includes(produto.categoria)                     // categoria marcada?
            && texto.includes(termo)                                       // texto vazio mostra tudo
            && (idade === "todas" || produto.idadeMin <= Number(idade))    // serve para essa idade?
            && produto.estado >= estadoMin                                 // estado igual ou melhor?
            && produto.preco <= precoMax;                                  // ate ao preco maximo?
    });

    atualizarBotoesCategoria();
    ordenarLista();  // mantem a ordem escolhida
    paginaAtual = 1;
    mostrarPagina();
}

// ----- exclusivo para a pagina catalogo -----
if (grelha) {
    // um so ouvinte para os botoes da paginacao
    paginas.addEventListener("click", function (evento) {
        const botao = evento.target.closest("button");
        if (!botao || botao.disabled) {
            return;
        }
        paginaAtual = Number(botao.dataset.pagina);
        mostrarPagina();
        window.scrollTo({ top: 0, behavior: "smooth" }); // volta ao topo
    });

    // botoes do carrinho nos cartoes
    grelha.addEventListener("click", function (evento) {
        const botao = evento.target.closest("button[data-id]");
        if (!botao) {
            return; // clique fora do botao
        }
        alternarNoCarrinho(Number(botao.dataset.id));
        mostrarPagina(); // redesenha os cartoes
    });

    // quando muda o ordenar
    ordenar.addEventListener("change", function () {
        ordenarLista();
        paginaAtual = 1; // volta a primeira pagina
        mostrarPagina();
    });

    // pesquisa ao clicar em buscar ou enter
    formBusca.addEventListener("submit", function (evento) {
        evento.preventDefault(); // nao recarrega a pagina
        filtrarProdutos();
    });
    // pesquisa enquanto se escreve
    busca.addEventListener("input", filtrarProdutos);

    // botoes de categoria marcam as caixas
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

    // filtros de idade e estado
    filtroIdade.addEventListener("change", filtrarProdutos);
    for (const radio of document.querySelectorAll('input[name="estado"]')) {
        radio.addEventListener("change", filtrarProdutos);
    }
    // preco enquanto se arrasta a barra
    filtroPreco.addEventListener("input", filtrarProdutos);

    // limpar filtros volta ao formulario original
    document.getElementById("limpar-filtros").addEventListener("click", function () {
        formFiltros.reset();
        filtrarProdutos();
    });

    // mostrar tudo limpa a pesquisa e os filtros
    document.getElementById("vazio-limpar").addEventListener("click", function () {
        formBusca.reset();
        formFiltros.reset();
        filtrarProdutos();
    });

    contarCategorias();
    filtrarProdutos(); // primeira vez mostra a lista completa
}

// ----- novidades na pagina inicial -----
const grelhaDestaques = document.getElementById("destaques-grelha");

// desenha os 4 primeiros produtos com novidade
function mostrarDestaques() {
    const novidades = produtos.filter(function (produto) { return produto.novidade; });
    grelhaDestaques.replaceChildren();
    for (const produto of novidades.slice(0, 4)) {
        grelhaDestaques.append(criarCartao(produto));
    }
}

if (grelhaDestaques) {
    // botao do cartao adiciona ou tira do carrinho
    grelhaDestaques.addEventListener("click", function (evento) {
        const botao = evento.target.closest("button[data-id]");
        if (!botao) {
            return;
        }
        alternarNoCarrinho(Number(botao.dataset.id));
        mostrarDestaques(); // o botao muda de cor
    });

    mostrarDestaques();
}

// xx==xx==xx==xx==xx== (DAYANE) xx==xx==xx==xx==xx==


// ==================== (IGOR) ===================
// javascript do igor aqui
// xx==xx==xx==xx==xx== (IGOR) xx==xx==xx==xx==xx==

