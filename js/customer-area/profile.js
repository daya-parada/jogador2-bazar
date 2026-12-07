/**
 * @fileoverview Cartão de perfil do utilizador ("ficha") da Área do Cliente.
 *
 * Apresenta o nome e o email/localização do utilizador com sessão iniciada, ou um
 * texto indicativo para visitantes. Escuta o evento `"session:changed"`
 * (ver `session.js`).
 *
 * IDs HTML esperados: `profileName` e `profileLocation`.
 * Se algum deles estiver em falta, este ficheiro não faz nada.
 * (Os contadores de vendas e compras são atualizados por `items.js` e `orders.js`.)
 *
 * Ordem de carregamento: após `session.js`; antes de `startup.js`.
 * Depende de: `session.js` (o evento `"session:changed"`).
 */

(function () {
    "use strict";

    const profileName = document.getElementById("profileName");
    const profileLocation = document.getElementById("profileLocation");
    if (!profileName || !profileLocation) return; // esta página não tem cartão de perfil

    /**
     * Preenche o cartão de perfil para a sessão atual.
     *
     * @param {CustomEvent<(import("./session.js").Account|null)>} event -
     *        O evento `"session:changed"`; `event.detail` é a conta ou `null`.
     * @returns {void}
     */
    function renderProfile(event) {
        const account = event.detail;

        if (account) {
            profileName.textContent = account.name;
            profileLocation.textContent = account.location
                ? `${account.email} · ${account.location}`
                : account.email;
        } else {
            profileName.textContent = "Visitante.";
            profileLocation.textContent = "Entre para ver a sua ficha.";
        }
    }

    document.addEventListener("session:changed", renderProfile);
})();