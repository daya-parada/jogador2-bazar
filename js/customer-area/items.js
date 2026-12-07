/**
 * @fileoverview Lista "Os meus itens" da Área do Cliente.
 *
 * Mantém a lista de itens que o utilizador está a vender, desenha-a, permite ao
 * utilizador apagar itens e guarda tudo no navegador (`localStorage`).
 * Outros ficheiros adicionam itens através de `JB.items.add(...)` (utilizado por `sell.js`).
 *
 * A camada de dados (`JB.items`) é sempre criada; a lista só é DESENHADA se a
 * página tiver `#itemsList`.
 *
 * ID HTML esperado: `itemsList` (um `<ul>`). Opcional: `profileSales` (contador de vendas).
 *
 * Ordem de carregamento: após `utils.js` e `session.js`; ANTES de `sell.js` e `startup.js`.
 * Depende de: `utils.js`, `session.js`.
 */

(function () {
    "use strict";

    const JB = window.JB;

    /**
     * Um item que o utilizador está a vender (ou que já vendeu).
     *
     * @typedef {Object} Item
     * @property {number} id - Identificador único (criado a partir da hora atual).
     * @property {string} name - Nome do item.
     * @property {"book"|"toy"|"utility"} category - Categoria do item.
     * @property {number} price - Preço em euros.
     * @property {boolean} sold - `true` se o item já tiver sido vendido.
     * @property {string} date - Data de publicação/venda no formato `"YYYY-MM-DD"`.
     */

    /**
     * Itens apresentados na primeira utilização (quando ainda não existe nada guardado).
     * @type {Item[]}
     */
    const INITIAL_ITEMS = [
        { id: 1, name: "O Principezinho", category: "book", price: 4.50, sold: false, date: "2026-11-28" },
        { id: 2, name: "Puzzle 500 peças", category: "toy", price: 5.00, sold: false, date: "2026-11-25" },
        { id: 3, name: "Mochila escolar", category: "utility", price: 7.50, sold: true, date: "2026-11-12" },
        { id: 4, name: "Kit de festa", category: "toy", price: 2.50, sold: true, date: "2026-11-03" }
    ];

    /**
     * Ícone (nome do Bootstrap Icons) e classe de cor de cada categoria.
     * @type {Object<string, {icon: string, art: string}>}
     */
    const CATEGORIES = {
        book: { icon: "book", art: "art-yellow" },
        toy: { icon: "puzzle", art: "art-pink" },
        utility: { icon: "backpack", art: "art-green" }
    };

    /**
     * Verifica se um valor tem a estrutura de um {@link Item}.
     * Necessário porque o utilizador pode editar o armazenamento do navegador manualmente,
     * pelo que os dados guardados nunca devem ser assumidos sem verificação.
     *
     * @param {*} item - Valor a verificar (p. ex., lido do armazenamento).
     * @returns {boolean} `true` se for um item bem formado.
     */
    function isValidItem(item) {
        return Boolean(item)
            && Number.isFinite(item.id)
            && typeof item.name === "string"
            && Boolean(CATEGORIES[item.category])
            && Number.isFinite(item.price)
            && typeof item.sold === "boolean"
            && /^\d{4}-\d{2}-\d{2}$/.test(item.date);
    }

    /**
     * Lista atual de itens: os guardados (são mantidas apenas as entradas bem formadas)
     * ou os exemplos iniciais caso não exista nada válido guardado.
     * @type {Item[]}
     */
    let items = (function () {
        const saved = JB.readStorage(JB.STORAGE_KEYS.items);
        return Array.isArray(saved) ? saved.filter(isValidItem) : INITIAL_ITEMS.slice();
    })();

    const itemsList = document.getElementById("itemsList");
    const profileSales = document.getElementById("profileSales");

    /**
     * Constrói UMA linha de lista (um `<li>`) para um item: miniatura, nome, data,
     * etiqueta de estado, preço e um botão de apagar.
     * O botão de apagar transporta o id do item em `data-item-id`.
     *
     * @param {Item} item - O item a apresentar.
     * @returns {HTMLLIElement} A linha, ainda não adicionada à página.
     */
    function itemRow(item) {
        const category = CATEGORIES[item.category];
        const li = JB.createElement("li", "px-row d-flex flex-wrap align-items-center gap-3 py-3");

        const thumb = JB.createElement("span", "px-thumb d-flex align-items-center justify-content-center flex-shrink-0");
        thumb.classList.add(category.art);
        thumb.append(JB.createIcon(category.icon));

        const info = JB.createElement("div", "flex-grow-1");
        info.append(
            JB.createElement("p", "font-pixel text-mini mb-1", item.name),
            JB.createElement("p", "product-meta mb-0", (item.sold ? "Vendido a " : "Publicado a ") + JB.formatDatePT(item.date))
        );

        const side = JB.createElement("div", "d-flex align-items-center gap-3 ms-auto");
        const status = JB.createElement("span", "px-badge", item.sold ? "Vendido" : "À venda");
        status.classList.add(item.sold ? "badge-sold" : "badge-utility");

        const deleteBtn = JB.createElement("button", "icon-link-px p-0");
        deleteBtn.type = "button";
        deleteBtn.dataset.itemId = String(item.id);
        deleteBtn.setAttribute("aria-label", "Apagar " + item.name);
        deleteBtn.append(JB.createIcon("trash3"));

        side.append(status, JB.createElement("span", "price", JB.formatEuros(item.price)), deleteBtn);
        li.append(thumb, info, side);
        return li;
    }

    /**
     * Redesenha toda a lista (ou uma mensagem de "vazia") e atualiza o contador de
     * vendas. Se a página não tiver `#itemsList`, apenas o contador é atualizado.
     *
     * @returns {void}
     */
    function render() {
        if (profileSales) profileSales.textContent = String(items.filter(item => item.sold).length);
        if (!itemsList) return; // sem lista no HTML: apenas mantemos os dados

        if (items.length === 0) {
            const empty = JB.createElement("li", "empty-list text-center py-4");
            const icon = JB.createIcon("inbox");
            icon.classList.add("d-block", "mb-2");
            empty.append(icon, JB.createElement("p", "font-pixel text-mini mb-0", "Ainda não existem itens à venda."));
            itemsList.replaceChildren(empty);
        } else {
            itemsList.replaceChildren(...items.map(itemRow));
        }
    }

    /**
     * API pública do módulo de itens.
     * @namespace JB.items
     */
    JB.items = {
        /**
         * Adiciona um novo item no topo da lista, guarda a lista e redesenha-a.
         * Os campos `id`, `sold` e `date` são preenchidos automaticamente.
         *
         * @param {Pick<Item, "name"|"category"|"price">} data - Dados do novo item.
         * @returns {void}
         * @example
         * JB.items.add({ name: "Puzzle", category: "toy", price: 5 });
         */
        add(data) {
            items.unshift({ id: Date.now(), sold: false, date: JB.todayISO(), ...data });
            JB.writeStorage(JB.STORAGE_KEYS.items, items);
            render();
        }
    };

    /**
     * Trata um clique em qualquer ponto da lista: se tiver sido num botão de apagar,
     * remove esse item, guarda e redesenha.
     * (Um único ouvinte na lista trata todos os botões — "delegação de eventos".)
     *
     * @param {MouseEvent} event - O evento de clique.
     * @returns {void}
     */
    function handleListClick(event) {
        const button = event.target.closest("[data-item-id]");
        if (!button) return;

        items = items.filter(item => item.id !== Number(button.dataset.itemId));
        JB.writeStorage(JB.STORAGE_KEYS.items, items);
        render();
    }
    

    /**
     * Reage a uma alteração de sessão: desenha a lista quando há sessão iniciada,
     * ou repõe o contador de vendas a zero quando a sessão termina.
     *
     * @param {CustomEvent<(import("./session.js").Account|null)>} event -
     *        O evento `"session:changed"`; `event.detail` é a conta ou `null`.
     * @returns {void}
     */
    function handleSessionChange(event) {
        if (event.detail !== null) {
            render();
        } else if (profileSales) {
            profileSales.textContent = "0";
        }
    }

    if (itemsList) itemsList.addEventListener("click", handleListClick);
    document.addEventListener("session:changed", handleSessionChange);
})();