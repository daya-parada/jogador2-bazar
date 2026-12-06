/**
 * @fileoverview Gestão de sessões para a Área do Cliente.
 *
 * Mantém o registo de quem tem sessão iniciada e notifica o resto da página através
 * de um evento personalizado do DOM chamado `"session:changed"`. Qualquer ficheiro
 * interessado na sessão apenas precisa de o escutar:
 *
 *     document.addEventListener("session:changed", event => {
 *         const account = event.detail; // um objeto Account, ou null (visitante)
 *     });
 *
 * Desta forma, `profile.js`, `orders.js`, `items.js`... não precisam de se conhecer
 * entre si.
 *
 * AVISO: isto é uma SIMULAÇÃO. Não existe servidor, pelo que qualquer email e
 * palavra-passe válidos "iniciam sessão". A palavra-passe NUNCA é guardada. Num
 * site real, isto seria verificado no servidor.
 *
 * Ordem de carregamento: após `utils.js`.
 * Depende de: `utils.js` (o espaço de nomes `JB`, funções auxiliares de armazenamento).
 */

(function () {
    "use strict";

    const JB = window.JB;

    /**
     * Dados de uma conta de utilizador.
     *
     * @typedef {Object} Account
     * @property {string} name - Nome de apresentação.
     * @property {string} location - Cidade/zona (pode ser uma string vazia).
     * @property {string} email - Email, em minúsculas.
     */

    /**
     * Verifica se um valor tem a estrutura de uma {@link Account}.
     * Necessário porque o utilizador pode editar o armazenamento do navegador manualmente,
     * pelo que os dados guardados nunca devem ser assumidos sem verificação.
     *
     * @param {*} account - Valor a verificar (p. ex., lido do armazenamento).
     * @returns {boolean} `true` se for uma conta bem formada.
     */
    function isValidAccount(account) {
        return Boolean(account)
            && typeof account.name === "string"
            && typeof account.location === "string"
            && typeof account.email === "string";
    }

    /**
     * Dispara o evento `"session:changed"` para toda a página.
     *
     * @param {Account|null} account - A conta com sessão iniciada, ou `null` quando a sessão termina.
     * @returns {void}
     */
    function notify(account) {
        document.dispatchEvent(new CustomEvent("session:changed", { detail: account }));
    }

    /**
     * API pública do módulo de sessões.
     * @namespace JB.session
     */
    JB.session = {
        isValidAccount,

        /**
         * Inicia uma sessão e notifica a página.
         * "Lembrar-me" ativo → `localStorage` (mantém-se após fechar o navegador);
         * inativo → `sessionStorage` (limpo quando o separador é fechado).
         *
         * @param {Account} account - A conta que inicia sessão.
         * @param {boolean} remember - Se deve manter a sessão após fechar o navegador.
         * @returns {void}
         */
        signIn(account, remember) {
            JB.removeStorage(JB.STORAGE_KEYS.session);
            JB.writeStorage(JB.STORAGE_KEYS.session, account, remember ? localStorage : sessionStorage);
            notify(account);
        },

        /**
         * Termina a sessão e notifica a página.
         *
         * @returns {void}
         */
        signOut() {
            JB.removeStorage(JB.STORAGE_KEYS.session);
            notify(null);
        },

        /**
         * Repõe uma sessão guardada (caso exista) e notifica a página.
         * Chamado uma vez, por `startup.js`, depois de todos os outros ficheiros
         * estarem à escuta.
         *
         * @returns {void}
         */
        init() {
            const saved = JB.readStorage(JB.STORAGE_KEYS.session, sessionStorage)
                || JB.readStorage(JB.STORAGE_KEYS.session);
            notify(isValidAccount(saved) ? saved : null);
        }
    };

    /* ---------------------------------------------------------
       Botão "Terminar sessão" (apenas se existir na página)
       --------------------------------------------------------- */
    const logoutBtn = document.getElementById("logoutBtn");

    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            JB.session.signOut();
            const loginEmail = document.getElementById("loginEmail");
            if (loginEmail) loginEmail.focus();
        });

        // O botão só é visível enquanto alguém tiver sessão iniciada
        document.addEventListener("session:changed", event => {
            logoutBtn.classList.toggle("d-none", event.detail === null);
        });
    }
})();