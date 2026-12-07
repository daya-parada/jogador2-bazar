/**
 * @fileoverview Controlo de separadores da Área do Cliente.
 *
 * Mostra/oculta os separadores consoante exista ou não sessão iniciada:
 *   - `<li data-area="public">`  → visível apenas para visitantes
 *   - `<li data-area="private">` → visível apenas com sessão iniciada
 *
 * Se a página não tiver separadores "privados", nada é ocultado. Desta forma, o
 * separador "Entrar" nunca desaparece deixando a página vazia.
 *
 * ID HTML esperado: `customerTabs` (o `<ul>` que contém os separadores).
 * Botões de separador utilizados: `tab-login` (visitantes) e `tab-orders` (com sessão iniciada).
 *
 * Ordem de carregamento: após `session.js`; antes de `startup.js`.
 * Depende de: `utils.js` (o espaço de nomes `JB`), `session.js` (o evento `"session:changed"`)
 * e o pacote JS do Bootstrap.
 */

(function () {
    "use strict";

    const JB = window.JB;
    const customerTabs = document.getElementById("customerTabs");

    /**
     * API pública do módulo de separadores.
     * Definida ANTES do `return` antecipado abaixo, para que outros ficheiros
     * (p. ex., `sell.js`) possam chamar sempre `JB.tabs.show(...)`, mesmo em
     * páginas sem separadores.
     *
     * @namespace JB.tabs
     */
    JB.tabs = {
        /**
         * Abre um separador, dado o id do respetivo botão. Se o botão não
         * existir na página, não faz nada.
         *
         * @param {string} id - ID do botão do separador (p. ex., `"tab-orders"`).
         * @returns {void}
         * @example
         * JB.tabs.show("tab-items");
         */
        show(id) {
            const button = document.getElementById(id);
            if (button) bootstrap.Tab.getOrCreateInstance(button).show();
        }
    };

    if (!customerTabs) return; // esta página não tem separadores

    /**
     * Reage a uma alteração de sessão: troca os separadores públicos e privados e abre
     * o separador adequado (`tab-orders` com sessão iniciada, `tab-login` sem sessão iniciada).
     *
     * @param {CustomEvent<(import("./session.js").Account|null)>} event -
     *        O evento `"session:changed"`; `event.detail` é a conta ou `null`.
     * @returns {void}
     */
    function updateTabsVisibility(event) {
        const signedIn = event.detail !== null;
        const privateTabs = customerTabs.querySelectorAll("[data-area='private']");
        const publicTabs = customerTabs.querySelectorAll("[data-area='public']");

        if (privateTabs.length === 0) return; // nada para trocar nesta página

        publicTabs.forEach(li => li.classList.toggle("d-none", signedIn));
        privateTabs.forEach(li => li.classList.toggle("d-none", !signedIn));

        JB.tabs.show(signedIn ? "tab-orders" : "tab-login");
    }

    document.addEventListener("session:changed", updateTabsVisibility);
})();