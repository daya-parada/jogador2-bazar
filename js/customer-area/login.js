/**
 * @fileoverview Formulário de início de sessão ("Entrar") da Área do Cliente.
 *
 * Valida o email e a palavra-passe e, se tudo for válido, inicia uma sessão
 * através de `JB.session.signIn`.
 *
 * IDs HTML esperados: `loginForm`, `loginEmail`, `loginPassword`, `savePassword`,
 * `loginFeedback` (e `loginEmailError` / `loginPasswordError` para as mensagens).
 * Se a página não tiver `#loginForm`, este ficheiro não faz nada.
 *
 * Ordem de carregamento: após `utils.js`, `validation.js` e `session.js`; antes de `startup.js`.
 * Depende de: `utils.js`, `validation.js`, `session.js`.
 */

(function () {
    "use strict";

    const loginForm = document.getElementById("loginForm");
    if (!loginForm) return; // esta página não tem formulário de início de sessão

    const JB = window.JB;
    const V = JB.validation;

    const loginEmail = document.getElementById("loginEmail");
    const loginPassword = document.getElementById("loginPassword");
    const savePassword = document.getElementById("savePassword");
    const loginFeedback = document.getElementById("loginFeedback");

    // Regras deste formulário (reutilizando as genéricas)
    V.rules.loginEmail = V.emailRule;
    V.rules.loginPassword = V.passwordRule;

    const loginFields = [loginEmail, loginPassword];
    V.validateOnInput(loginFields);

    /**
     * Trata a submissão do formulário de início de sessão.
     *
     * Passos: impedir o recarregamento da página → validar → construir a conta →
     * limpar o formulário (para a palavra-passe sair do campo) → iniciar sessão.
     * Se a conta tiver sido criada neste navegador (formulário de registo), são
     * utilizados o nome e a localização guardados; caso contrário, o nome é obtido
     * a partir do email.
     *
     * @param {SubmitEvent} event - O evento de submissão do formulário.
     * @returns {void}
     */
    function handleSubmit(event) {
        event.preventDefault(); // impede o navegador de recarregar a página

        if (!V.validateAll(loginFields)) {
            JB.showMessage(loginFeedback, "Corrija os campos assinalados.", false);
            return;
        }

        const email = loginEmail.value.trim().toLowerCase();

        // IMPORTANTE: ler a caixa de verificação ANTES de reset(), porque reset() desmarca-a.
        const remember = savePassword.checked;

        const saved = JB.readStorage(JB.STORAGE_KEYS.account);
        const account = JB.session.isValidAccount(saved) && saved.email === email
            ? saved
            : { name: email.split("@")[0], location: "", email };

        loginForm.reset();
        V.clearStates(loginForm);
        loginFeedback.textContent = "";

        JB.session.signIn(account, remember);

        // Se a página ainda não tiver uma área privada, apresentar pelo menos uma confirmação.
        if (!document.querySelector("[data-area='private']")) {
            JB.showMessage(loginFeedback, `Sessão iniciada como ${account.name}.`, true);
        }
    }

    loginForm.addEventListener("submit", handleSubmit);
})();