/**
 * @fileoverview Funções auxiliares partilhadas para a Área do Cliente.
 *
 * Tudo é exposto através do espaço de nomes global ´window.JB`, para que os outros
 * ficheiros possam chamar, por exemplo, `JB.createElement(...)` ou `JB.formatEuros(...)`.
 *
 * Ordem de carregamento: este tem de ser o PRIMEIRO script da área de cliente a ser carregado.
 * Depende de: nada.
 */

(function () {
    "use strict";

    /**
     * Espaço de nomes global do projeto. Reutiliza o objeto existente se outro
     * ficheiro já o tiver criado; caso contrário, cria um objeto vazio.
     * @namespace JB
     */
    const JB = (window.JB = window.JB || {});

    /**
     * Nomes das chaves utilizadas para guardar dados no armazenamento do navegador.
     * @readonly
     * @enum {string}
     */
    JB.STORAGE_KEYS = Object.freeze({
        session: "pixelbau:session",
        account: "pixelbau:account",
        items: "pixelbau:my-items"
    });

    /**
     * Cria um elemento do DOM, opcionalmente com classes CSS e texto.
     * O texto é definido com `textContent`, pelo que é sempre tratado como texto simples
     * (nunca como HTML), o que evita a injeção de marcação.
     *
     * @param {string} tag - Nome da etiqueta HTML (p. ex., `"p"`, `"li"`).
     * @param {string} [classes] - Classes CSS separadas por espaços.
     * @param {string} [text] - Conteúdo de texto do elemento.
     * @returns {HTMLElement} O novo elemento (ainda não adicionado à página).
     * @example
     * const price = JB.createElement("p", "price mb-0", "€4,50");
     */
    JB.createElement = function (tag, classes, text) {
        const element = document.createElement(tag);
        if (classes) element.classList.add(...classes.split(" "));
        if (text !== undefined) element.textContent = text;
        return element;
    };

    /**
     * Cria um elemento `<i>` do Bootstrap Icons, oculto para leitores de ecrã.
     *
     * @param {string} name - Nome do ícone sem o prefixo `"bi-"` (p. ex., `"trash3"`).
     * @returns {HTMLElement} O elemento do ícone.
     * @example
     * button.append(JB.createIcon("trash3"));
     */
    JB.createIcon = function (name) {
        const icon = JB.createElement("i", "bi bi-" + name);
        icon.setAttribute("aria-hidden", "true");
        return icon;
    };

    /**
     * Formata um número em euros no estilo português.
     *
     * @param {number} value - Valor a formatar.
     * @returns {string} O valor formatado.
     * @example
     * JB.formatEuros(4.5); // "€4,50"
     */
    JB.formatEuros = function (value) {
        return "€" + value.toFixed(2).replace(".", ",");
    };

    /**
     * Converte uma data ISO para o formato português.
     *
     * @param {string} isoDate - Data no formato `"YYYY-MM-DD"`.
     * @returns {string} Data no formato `"DD/MM/YYYY"`.
     * @example
     * JB.formatDatePT("2026-11-21"); // "21/11/2026"
     */
    JB.formatDatePT = function (isoDate) {
        const [year, month, day] = isoDate.split("-");
        return `${day}/${month}/${year}`;
    };

    /**
     * Devolve a data de hoje no formato ISO.
     *
     * @returns {string} Data no formato `"YYYY-MM-DD"` (UTC).
     */
    JB.todayISO = function () {
        return new Date().toISOString().slice(0, 10);
    };

    /**
     * Lê e interpreta um valor JSON a partir do armazenamento do navegador.
     * Nunca lança exceções: se o armazenamento estiver bloqueado ou o conteúdo for inválido,
     * devolve `null`.
     *
     * @param {string} key - Chave de armazenamento (ver {@link JB.STORAGE_KEYS}).
     * @param {Storage} [storage=localStorage] - `localStorage` ou `sessionStorage`.
     * @returns {*} O valor interpretado, ou `null` se não existir ou não puder ser lido.
     */
    JB.readStorage = function (key, storage) {
        try {
            return JSON.parse((storage || localStorage).getItem(key));
        } catch (error) {
            return null;
        }
    };

    /**
     * Guarda um valor como JSON no armazenamento do navegador.
     * Nunca lança exceções: se o armazenamento estiver bloqueado, a página continua
     * a funcionar (os dados simplesmente não são guardados).
     *
     * @param {string} key - Chave de armazenamento.
     * @param {*} value - Qualquer valor que possa ser convertido em JSON.
     * @param {Storage} [storage=localStorage] - `localStorage` ou `sessionStorage`.
     * @returns {void}
     */
    JB.writeStorage = function (key, value, storage) {
        try {
            (storage || localStorage).setItem(key, JSON.stringify(value));
        } catch (error) {
            /* armazenamento indisponível: continuar sem guardar */
        }
    };

    /**
     * Remove uma chave de AMBOS `localStorage` e `sessionStorage`.
     * Nunca lança exceções.
     *
     * @param {string} key - Chave de armazenamento a remover.
     * @returns {void}
     */
    JB.removeStorage = function (key) {
        try {
            localStorage.removeItem(key);
            sessionStorage.removeItem(key);
        } catch (error) {
            /* armazenamento indisponível: nada para remover */
        }
    };

    /**
     * Escreve uma mensagem de feedback num elemento e aplica-lhe estilo de sucesso ou de erro.
     * Utiliza as classes CSS `msg-success` e `msg-error` (definidas em `cliente.css`).
     *
     * @param {HTMLElement} element - Elemento que apresenta a mensagem.
     * @param {string} text - Texto da mensagem.
     * @param {boolean} isSuccess - `true` para estilo de sucesso, `false` para estilo de erro.
     * @returns {void}
     */
    JB.showMessage = function (element, text, isSuccess) {
        element.textContent = text;
        element.classList.toggle("msg-success", isSuccess);
        element.classList.toggle("msg-error", !isSuccess);
    };
})();