/**
 * @fileoverview Formulário de registo ("Criar conta") da Área do Cliente.
 *
 * Valida o formulário e, se tudo for válido, guarda a conta no navegador
 * e inicia a sessão do utilizador através de `JB.session.signIn`.
 *
 * IDs HTML esperados: `registerForm`, `regName`, `regLocation`, `regEmail`, `regPassword`,
 * `regTerms`, `registerFeedback` (e uma caixa `"<fieldId>Error"` por campo para as
 * mensagens, p. ex., `regNameError`).
 * Se a página não tiver `#registerForm`, este ficheiro não faz nada.
 *
 * Ordem de carregamento: após `utils.js`, `validation.js` e `session.js`; antes de `startup.js`.
 * Depende de: `utils.js`, `validation.js`, `session.js`.
 */

(function () {
    "use strict";

    const registerForm = document.getElementById("registerForm");
    if (!registerForm) return; // esta página não tem formulário de registo

    const JB = window.JB;
    const V = JB.validation;

    const regName = document.getElementById("regName");
    const regLocation = document.getElementById("regLocation");
    const regEmail = document.getElementById("regEmail");
    const regPassword = document.getElementById("regPassword");
    const regTerms = document.getElementById("regTerms");
    const registerFeedback = document.getElementById("registerFeedback");

    // Regras deste formulário
    V.rules.regName = V.textRule("o seu nome", 2);
    V.rules.regLocation = V.textRule("o seu concelho", 2);
    V.rules.regEmail = V.emailRule;
    V.rules.regPassword = V.passwordRule;
    V.rules.regTerms = (value, field) => field.checked ? "" : "Tem de aceitar os termos para continuar.";

    const registerFields = [regName, regLocation, regEmail, regPassword, regTerms];
    V.validateOnInput(registerFields);

    /**
     * Trata a submissão do formulário de registo.
     *
     * Passos: impedir o recarregamento da página → validar → guardar a conta →
     * limpar o formulário (para a palavra-passe sair do campo) → iniciar sessão.
     * Apenas o nome, a localização e o email são guardados; a palavra-passe NUNCA é armazenada.
     *
     * @param {SubmitEvent} event - O evento de submissão do formulário.
     * @returns {void}
     */
    function handleSubmit(event) {
        event.preventDefault(); // impede o navegador de recarregar a página

        if (!V.validateAll(registerFields)) {
            JB.showMessage(registerFeedback, "Corrija os campos assinalados.", false);
            return;
        }

        /** @type {import("./session.js").Account} */
        const account = {
            name: regName.value.trim(),
            location: regLocation.value.trim(),
            email: regEmail.value.trim().toLowerCase()
        };
        JB.writeStorage(JB.STORAGE_KEYS.account, account);

        registerForm.reset();
        V.clearStates(registerForm);
        registerFeedback.textContent = "";

        JB.session.signIn(account, false);
    }

    registerForm.addEventListener("submit", handleSubmit);
})();