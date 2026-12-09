/**
 * @fileoverview Formulário "Vender item" da Área do Cliente.
 *
 * Valida o formulário (nome, preço, categoria, descrição e fotos) e, se tudo
 * for válido, adiciona o item à lista através de `JB.items.add` e abre o
 * separador "Os meus itens".
 *
 * As fotos são apenas CONTADAS (máximo de 5); ainda não são enviadas para
 * nenhum servidor.
 *
 * IDs HTML esperados: `sellForm`, `sellName`, `sellPrice`, `sellCategory`,
 * `sellDescription`, `sellPhotos`, `sellPhotosInfo`, `sellFeedback` (e uma caixa
 * `"<fieldId>Error"` por campo, p. ex., `sellNameError`). O botão de separador
 * `"tab-items"` é opcional.
 * Se a página não tiver `#sellForm`, este ficheiro não faz nada.
 *
 * Ordem de carregamento: após `utils.js`, `validation.js`, `tabs.js` e `items.js`;
 * antes de `startup.js`.
 * Depende de: `utils.js`, `validation.js`, `items.js`, `tabs.js`.
 */

(function () {
    "use strict";

    const sellForm = document.getElementById("sellForm");
    if (!sellForm) return; // esta página não tem formulário de venda

    const JB = window.JB;
    const V = JB.validation;

    const sellName = document.getElementById("sellName");
    const sellPrice = document.getElementById("sellPrice");
    const sellCategory = document.getElementById("sellCategory");
    const sellDescription = document.getElementById("sellDescription");
    const sellPhotos = document.getElementById("sellPhotos");
    const sellPhotosInfo = document.getElementById("sellPhotosInfo");
    const sellFeedback = document.getElementById("sellFeedback");

    /** Número máximo de fotos permitido por item. */
    const MAX_PHOTOS = 5;

    /** Texto original da indicação das fotos, reposto quando a seleção é limpa. */
    const DEFAULT_PHOTOS_TEXT = sellPhotosInfo.textContent;

    /**
     * Regra: preço obrigatório, superior a 0 e no máximo de 500 euros.
     *
     * @type {import("./validation.js").ValidationRule}
     * @param {string} value - Preço introduzido pelo utilizador.
     * @returns {string} Mensagem de erro, ou `""` se for válido.
     */
    function priceRule(value) {
        if (value === "") return "Indique o preço.";
        const number = Number(value);
        if (!(number > 0)) return "O preço tem de ser maior do que zero.";
        if (number > 500) return "O preço máximo é €500.";
        return "";
    }

    // Regras deste formulário
    V.rules.sellName = V.textRule("o nome do item", 3);
    V.rules.sellPrice = priceRule;
    V.rules.sellCategory = value => value === "" ? "Escolha uma categoria." : "";
    V.rules.sellDescription = V.textRule("uma descrição", 10);

    const sellFields = [sellName, sellPrice, sellCategory, sellDescription];
    V.validateOnInput(sellFields);

    /**
     * Atualiza a indicação por baixo do campo das fotos com o número de ficheiros
     * escolhidos (a vermelho se exceder {@link MAX_PHOTOS}).
     *
     * @returns {void}
     */
    function updatePhotosInfo() {
        const count = sellPhotos.files.length;

        if (count === 0) {
            sellPhotosInfo.textContent = DEFAULT_PHOTOS_TEXT;
        } else if (count > MAX_PHOTOS) {
            sellPhotosInfo.textContent = `Escolheu ${count} fotos: o máximo é ${MAX_PHOTOS}.`;
        } else {
            sellPhotosInfo.textContent = `${count} ${count === 1 ? "foto escolhida" : "fotos escolhidas"}`;
        }
        sellPhotosInfo.classList.toggle("msg-error", count > MAX_PHOTOS);
    }

    /**
     * Trata a submissão do formulário de venda.
     *
     * Passos: impedir o recarregamento da página → validar os campos e a quantidade
     * de fotos → adicionar o item → limpar o formulário → apresentar mensagem de
     * sucesso → abrir o separador "Os meus itens".
     *
     * @param {SubmitEvent} event - O evento de submissão do formulário.
     * @returns {void}
     */
    function handleSubmit(event) {
        event.preventDefault(); // impede o navegador de recarregar a página

        const fieldsOk = V.validateAll(sellFields);
        const photosOk = sellPhotos.files.length <= MAX_PHOTOS;

        if (!fieldsOk || !photosOk) {
            JB.showMessage(
                sellFeedback,
                photosOk ? "Corrija os campos assinalados." : `Escolha no máximo ${MAX_PHOTOS} fotos.`,
                false
            );
            return;
        }

        const name = sellName.value.trim();

        JB.items.add({
            name,
            category: sellCategory.value,
            price: Math.round(Number(sellPrice.value) * 100) / 100 // 2 casas decimais
        });

        sellForm.reset();
        JB.showMessage(sellFeedback, `"${name}" foi publicado!`, true);
        JB.tabs.show("tab-items");
    }

    /**
     * Trata a reposição do formulário (botão "Eliminar os Dados do Formulário", `type="reset"`): limpa também
     * os estados de validação, a mensagem de feedback e a indicação das fotos.
     *
     * @returns {void}
     */
    function handleReset() {
        V.clearStates(sellForm);
        sellFeedback.textContent = "";
        sellPhotosInfo.textContent = DEFAULT_PHOTOS_TEXT;
        sellPhotosInfo.classList.remove("msg-error");
    }

    sellPhotos.addEventListener("change", updatePhotosInfo);
    sellForm.addEventListener("submit", handleSubmit);
    sellForm.addEventListener("reset", handleReset);
})();