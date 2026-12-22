import { auth } from "./firebase.js";

import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    updateProfile
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

const abaCadastro = document.getElementById("aba-cadastro");
const abaLogin = document.getElementById("aba-login");

const formCadastro = document.getElementById("form-cadastro");
const formLogin = document.getElementById("form-login");

const mensagem = document.getElementById("mensagem-conta");

const senha = document.getElementById("senha");
const barraSenha = document.getElementById("barra-senha");
const nivelSenha = document.getElementById("nivel-senha");

// ALTERNAR ENTRE CADASTRO E LOGIN

abaCadastro.onclick = function () {

    formCadastro.hidden = false;
    formLogin.hidden = true;

    abaCadastro.classList.add("selecionado");
    abaLogin.classList.remove("selecionado");

    mensagem.textContent = "";
};

abaLogin.onclick = function () {

    formCadastro.hidden = true;
    formLogin.hidden = false;

    abaLogin.classList.add("selecionado");
    abaCadastro.classList.remove("selecionado");

    mensagem.textContent = "";
};

// FORÇA DA SENHA

senha.addEventListener("input", function () {

    const valor = senha.value;

    if (valor.length === 0) {

        barraSenha.style.width = "0%";
        nivelSenha.textContent = "Mínimo de 8 caracteres";
        nivelSenha.style.color = "#888";

    } else if (valor.length < 8) {

        barraSenha.style.width = "33%";
        barraSenha.style.background = "#e74c3c";

        nivelSenha.textContent = "SENHA FRACA";
        nivelSenha.style.color = "#e74c3c";

    } else if (
        valor.length >= 12 &&
        /[A-Z]/.test(valor) &&
        /[a-z]/.test(valor) &&
        /[0-9]/.test(valor) &&
        /[^a-zA-Z0-9]/.test(valor)
    ) {

        barraSenha.style.width = "100%";
        barraSenha.style.background = "#2ecc71";

        nivelSenha.textContent = "SENHA FORTE";
        nivelSenha.style.color = "#2ecc71";

    } else {

        barraSenha.style.width = "66%";
        barraSenha.style.background = "#f39c12";

        nivelSenha.textContent = "SENHA MÉDIA";
        nivelSenha.style.color = "#f39c12";

    }

});

// CADASTRO DE USUÁRIO

formCadastro.addEventListener("submit", async function (evento) {

    evento.preventDefault();

    const usuario = document.getElementById("usuario").value.trim();
    const email = document.getElementById("email").value.trim();
    const senhaDigitada = senha.value;
    const confirmarSenha = document.getElementById("confirmar-senha").value;

    mensagem.style.color = "#e74c3c";

    if (usuario.length < 3) {
        mensagem.textContent = "Nome de usuário muito curto.";
        return;
    }

    if (senhaDigitada.length < 8) {
        mensagem.textContent = "A senha precisa ter pelo menos 8 caracteres.";
        return;
    }

    if (senhaDigitada !== confirmarSenha) {
        mensagem.textContent = "As senhas não coincidem.";
        return;
    }

    try {

        const conta = await createUserWithEmailAndPassword(
            auth,
            email,
            senhaDigitada
        );

        await updateProfile(conta.user, {
            displayName: usuario
        });

        mensagem.style.color = "#d4af37";

        mensagem.textContent =
            "CONTA CRIADA! BEM-VINDO AO THE LEGACY, " +
            usuario.toUpperCase() + "!";

        formCadastro.reset();

        senha.dispatchEvent(new Event("input"));

    } catch (erro) {

        mensagem.style.color = "#e74c3c";

        if (erro.code === "auth/email-already-in-use") {

            mensagem.textContent = "Este e-mail já está cadastrado.";

        } else if (erro.code === "auth/invalid-email") {

            mensagem.textContent = "E-mail inválido.";

        } else if (erro.code === "auth/weak-password") {

            mensagem.textContent = "Senha muito fraca.";

        } else {

            mensagem.textContent = "Erro ao finalizar cadastro.";

        }

        console.error(erro);

    }

});

// LOGIN - PRÓXIMA ETAPA

formLogin.addEventListener("submit", async function (evento) {

    evento.preventDefault();

    const email = document.getElementById("login-email").value.trim();
    const senhaLogin = document.getElementById("login-senha").value;

    try {

        const conta = await signInWithEmailAndPassword(
            auth,
            email,
            senhaLogin
        );

        const nome = conta.user.displayName || "JOGADOR";

        mensagem.style.color = "#d4af37";

        mensagem.textContent =
            "BEM-VINDO DE VOLTA, " + nome.toUpperCase() + "!";

        formLogin.reset();

        setTimeout(function () {

            window.location.href = "quiz.html";

        }, 2000);

    } catch (erro) {

        mensagem.style.color = "#e74c3c";

        if (erro.code === "auth/invalid-credential") {

            mensagem.textContent = "E-mail ou senha incorretos.";

        } else if (erro.code === "auth/too-many-requests") {

            mensagem.textContent = "Muitas tentativas. Tente novamente mais tarde.";

        } else {

            mensagem.textContent = "Erro ao realizar login.";

        }

        console.error(erro);

    }

});
