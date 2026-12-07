/**
 * @fileoverview Histórico de compras ("Pedidos") da Área do Cliente.
 *
 * Desenha a lista de pedidos a partir de um array de objetos e atualiza o contador
 * de compras no cartão de perfil (se existir). A lista só é desenhada quando
 * existe sessão iniciada (evento `"session:changed"`, ver `session.js`).
 *
 * Os pedidos são DADOS DE EXEMPLO (ainda não existe servidor).
 *
 * ID HTML esperado: `ordersList` (um `<ul>`). Opcional: `profilePurchases`.
 * Se não existir `#ordersList`, este ficheiro não faz nada.
 *
 * Ordem de carregamento: após `utils.js` e `session.js`; antes de `startup.js`.
 * Depende de: `utils.js`, `session.js`.
 */

(function () {
    "use strict";

    const ordersList = document.getElementById("ordersList");
    if (!ordersList) return; // esta página não tem lista de pedidos

    const JB = window.JB;
    const profilePurchases = document.getElementById("profilePurchases");

    /**
     * Uma compra efetuada pelo utilizador.
     *
     * @typedef {Object} Order
     * @property {string} number - Número do pedido, sem o `"#"` (p. ex., `"PX-0427"`).
     * @property {string} date - Data do pedido no formato `"YYYY-MM-DD"`.
     * @property {"arranging"|"delivered"} status - Estado atual do pedido.
     * @property {number} total - Preço total em euros.
     * @property {string[]} items - Nomes dos itens comprados.
     */

    /**
     * Texto apresentado para cada estado de pedido.
     * @type {Object<string, string>}
     */
    const STATUS_LABELS = {
        arranging: "A combinar entrega...",
        delivered: "Entregue"
    };

    /**
     * Pedidos de exemplo.
     * @type {Order[]}
     */
    const ORDERS = [
        {
            number: "PX-0427", date: "2026-11-21", status: "arranging", total: 17.50,
            items: ["O Principezinho", "Robô a pilhas", "Garrafa térmica"]
        },
        {
            number: "PX-0391", date: "2026-11-02", status: "delivered", total: 6.00,
            items: ["Comando retro"]
        },
        {
            number: "PX-0350", date: "2026-10-15", status: "delivered", total: 12.50,
            items: ["Atlas ilustrado", "Kit de festa", "Kit de pintura"]
        }
    ];

    /**
     * Constrói UMA linha de lista (um `<li>`) para um pedido: número, data,
     * etiqueta de estado, total e uma lista expansível com os itens comprados.
     *
     * @param {Order} order - O pedido a apresentar.
     * @returns {HTMLLIElement} A linha, ainda não adicionada à página.
     */
    function orderRow(order) {
        const li = JB.createElement("li", "px-row py-3");

        const top = JB.createElement("div", "d-flex flex-wrap justify-content-between align-items-center gap-3");
        const info = JB.createElement("div");
        const count = order.items.length;
        info.append(
            JB.createElement("p", "font-pixel text-mini mb-1", "#" + order.number),
            JB.createElement("p", "product-meta mb-0", `${count} ${count === 1 ? "item" : "itens"} · ${JB.formatDatePT(order.date)}`)
        );
        const status = JB.createElement("span", "px-badge", STATUS_LABELS[order.status]);
        status.classList.add(order.status === "delivered" ? "badge-utility" : "badge-book");
        top.append(info, status, JB.createElement("span", "price", JB.formatEuros(order.total)));

        // Lista dos itens comprados, que abre e fecha
        const details = JB.createElement("details", "order-details mt-2");
        const summary = JB.createElement("summary", "", "Ver itens");
        const list = JB.createElement("ul", "mb-0 mt-2");
        order.items.forEach(name => list.append(JB.createElement("li", "", name)));
        details.append(summary, list);

        li.append(top, details);
        return li;
    }

    /**
     * Desenha os pedidos (quando há sessão iniciada) e atualiza o contador de compras.
     *
     * @param {CustomEvent<(import("./session.js").Account|null)>} event -
     *        O evento `"session:changed"`; `event.detail` é a conta ou `null`.
     * @returns {void}
     */
    function renderOrders(event) {
        const signedIn = event.detail !== null;

        if (signedIn) ordersList.replaceChildren(...ORDERS.map(orderRow));
        if (profilePurchases) profilePurchases.textContent = signedIn ? String(ORDERS.length) : "0";
    }

    document.addEventListener("session:changed", renderOrders);
})();