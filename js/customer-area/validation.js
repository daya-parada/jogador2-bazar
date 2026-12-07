/**
 * @fileoverview Motor de validação de formulários para a Área do Cliente.
 *
 * Este ficheiro NÃO conhece qualquer formulário específico. Cada formulário (iniciar
 * sessão, registo, venda) regista as regras dos seus próprios campos em
 * `JB.validation.rules`, indexadas pelo `id` do campo:
 *
 *     JB.validation.rules.loginEmail = JB.validation.emailRule;
 *
 * Em seguida, `validateField` / `validateAll` utilizam essas regras e apresentam
 * os estados do Bootstrap `is-valid` / `is-invalid`. O texto de erro é escrito no
 * elemento cujo id é o id do campo + `"Error"` (p. ex., `loginEmailError`).
 *
 * Ordem de carregamento: após `utils.js`.
 * Depende de: `utils.js` (o espaço de nomes `JB`).
 */

(function () {
    "use strict";

    const JB = window.JB;

    /**
     * Expressão regular para validar um formato básico de email (algo@algo.xx)
     * sem permitir espaços, arrobas extra nem vírgulas (ex.: evita "o,seu@email.pt").
     * Exige caracteres habituais na parte local, um domínio com letras/números/hífenes/pontos
     * e um domínio de topo com pelo menos 2 letras.
     */
    const EMAIL_REGEX = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

    /**
     * Uma regra de validação: recebe o valor do campo e devolve uma mensagem de
     * erro, ou uma string vazia quando o valor é válido.
     *
     * @callback ValidationRule
     * @param {string} value - Valor do campo sem espaços nas extremidades.
     * @param {HTMLInputElement} field - O campo a ser validado (útil para caixas de verificação).
     * @returns {string} Mensagem de erro, ou `""` se for válido.
     */

    /**
     * Regra: email obrigatório com um formato válido.
     *
     * @type {ValidationRule}
     * @param {string} value - Email introduzido pelo utilizador.
     * @returns {string} Mensagem de erro, ou `""` se for válido.
     */
    function emailRule(value) {
        if (value === "") return "Escreva o seu email.";
        if (!EMAIL_REGEX.test(value)) return "Email inválido (ex.: o.seu@email.com).";
        return "";
    }

    /**
     * Regra: palavra-passe obrigatória com pelo menos 8 caracteres.
     *
     * @type {ValidationRule}
     * @param {string} value - Palavra-passe introduzida pelo utilizador.
     * @returns {string} Mensagem de erro, ou `""` se for válida.
     */
    function passwordRule(value) {
        if (value === "") return "Escreva a sua palavra-passe.";
        if (value.length < 8) return "A palavra-passe tem de ter pelo menos 8 caracteres.";
        return "";
    }

    /**
     * Constrói uma regra para um campo de texto obrigatório com um comprimento mínimo.
     *
     * @param {string} fieldLabel - Texto utilizado na mensagem de obrigatoriedade (p. ex., `"o seu nome"`).
     * @param {number} minLength - Número mínimo de caracteres.
     * @returns {ValidationRule} Uma nova função de regra.
     * @example
     * JB.validation.rules.regName = JB.validation.textRule("o seu nome", 2);
     */
    function textRule(fieldLabel, minLength) {
        return value => {
            if (value === "") return `Escreva ${fieldLabel}.`;
            if (value.length < minLength) return `Tem de ter pelo menos ${minLength} caracteres.`;
            return "";
        };
    }

    /**
     * Registo de regras, indexado pelo id do campo. Começa vazio: cada ficheiro
     * de funcionalidade adiciona as suas próprias regras.
     *
     * @type {Object<string, ValidationRule>}
     */
    const rules = {};

    /**
     * Aplica o estado visual de um campo (classes do Bootstrap + ARIA).
     *
     * @param {HTMLElement} field - O campo do formulário.
     * @param {boolean} isValid - `true` apresenta "válido", `false` apresenta "inválido".
     * @returns {void}
     */
    function setFieldState(field, isValid) {
        field.classList.toggle("is-valid", isValid);
        field.classList.toggle("is-invalid", !isValid);
        field.setAttribute("aria-invalid", String(!isValid));
    }

    /**
     * Valida um campo utilizando a regra registada para o respetivo id, escreve a
     * mensagem de erro e atualiza o seu estado visual.
     * Um campo sem regra registada é considerado válido.
     *
     * @param {HTMLInputElement} field - O campo a validar.
     * @returns {boolean} `true` se o campo for válido.
     */
    function validateField(field) {
        const rule = rules[field.id];
        if (!rule) return true;

        const error = rule(field.value.trim(), field);
        const errorBox = document.getElementById(field.id + "Error");
        if (errorBox) errorBox.textContent = error;

        setFieldState(field, error === "");
        return error === "";
    }

    /**
     * Valida vários campos em simultâneo (para que TODOS os erros apareçam em conjunto)
     * e move o foco para o primeiro campo inválido.
     *
     * @param {HTMLInputElement[]} fields - Campos a validar.
     * @returns {boolean} `true` apenas se todos os campos forem válidos.
     */
    function validateAll(fields) {
        const results = fields.map(validateField);
        const allValid = !results.includes(false);
        if (!allValid) fields.find(field => field.classList.contains("is-invalid")).focus();
        return allValid;
    }

    /**
     * Remove o estado visual válido/inválido de todos os campos de um formulário.
     *
     * @param {HTMLFormElement} form - O formulário a limpar.
     * @returns {void}
     */
    function clearStates(form) {
        form.querySelectorAll(".is-valid, .is-invalid").forEach(field => {
            field.classList.remove("is-valid", "is-invalid");
            field.removeAttribute("aria-invalid");
        });
    }

    /**
     * Valida os campos enquanto o utilizador interage com eles.
     * Os campos de texto são validados ao escrever (`input`, assim que já apresentem
     * um estado) e ao perder o foco (`blur`, se não estiverem vazios); as caixas de
     * verificação e seleções são validadas ao alterar (`change`).
     * Isto evita mostrar erros antes de o utilizador sequer começar a escrever.
     *
     * @param {HTMLInputElement[]} fields - Campos a monitorizar.
     * @returns {void}
     */
    function validateOnInput(fields) {
        fields.forEach(field => {
            const eventName = field.type === "checkbox" || field.tagName === "SELECT" ? "change" : "input";

            field.addEventListener(eventName, () => {
                const alreadyShowsState = field.classList.contains("is-valid") || field.classList.contains("is-invalid");
                if (eventName === "change" || alreadyShowsState) validateField(field);
            });

            if (eventName === "input") {
                field.addEventListener("blur", () => {
                    if (field.value.trim() !== "") validateField(field);
                });
            }
        });
    }

    /**
     * API pública do módulo de validação.
     * @namespace JB.validation
     */
    JB.validation = {
        rules,
        emailRule,
        passwordRule,
        textRule,
        validateField,
        validateAll,
        clearStates,
        validateOnInput
    };
})();