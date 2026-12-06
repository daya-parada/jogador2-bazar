/**
 * @fileoverview Inicialização da Área do Cliente.
 *
 * Chama `JB.session.init()`, que repõe uma sessão guardada (caso exista) e a
 * anuncia através do evento `"session:changed"`.
 *
 * Ordem de carregamento: este tem de ser o ÚLTIMO script da área de cliente a ser
 * carregado. O evento só é recebido pelos ficheiros que já estejam à escuta, pelo
 * que todos os outros ficheiros têm de ter sido carregados (e registado os respetivos
 * ouvintes) antes de este ser executado.
 * Depende de: `session.js`.
 */

(function () {
    "use strict";

    window.JB.session.init();
})();