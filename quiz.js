document.getElementById("iniciar").addEventListener("click", function () {

    document.getElementById("jornada").scrollIntoView({
        behavior: "smooth"
    });

});
const jogarSporting = document.getElementById("jogar-sporting");
const telaQuiz = document.getElementById("tela-quiz");

jogarSporting.addEventListener("click", function () {

    telaQuiz.hidden = false;

    telaQuiz.scrollIntoView({
        behavior: "smooth"
    });

});
const perguntas = [
    {
        pergunta: "Em qual ano Cristiano Ronaldo estreou pela equipe principal do Sporting?",
        alternativas: ["2000", "2001", "2002", "2003"],
        correta: 2
    },
    {
        pergunta: "Qual número Cristiano Ronaldo utilizava no Sporting?",
        alternativas: ["7", "28", "9", "17"],
        correta: 1
    },
    {
        pergunta: "Em qual país fica o Sporting?",
        alternativas: ["Espanha", "Itália", "Inglaterra", "Portugal"],
        correta: 3
    },
    {
        pergunta: "Qual clube contratou Cristiano Ronaldo em 2003?",
        alternativas: ["Real Madrid", "Manchester United", "Juventus", "Barcelona"],
        correta: 1
    },
    {
        pergunta: "Contra qual clube marcou seus primeiros gols oficiais pelo Sporting?",
        alternativas: ["Moreirense", "Benfica", "Porto", "Braga"],
        correta: 0
    }
];
let faseAtual = 0;
let perguntasAtuais = perguntas;
let perguntaAtual = 0;
let pontuacao = 0;
let tempo = 30;
let cronometro;
let respondeu = false;

const alternativas = document.getElementById("alternativas");
const proxima = document.getElementById("proxima");
const feedback = document.getElementById("feedback");

document.getElementById("iniciar").onclick = function () {
    document.getElementById("jornada").scrollIntoView({
        behavior: "smooth"
    });
};

document.getElementById("jogar-sporting").onclick = function () {

    faseAtual = 0;
    perguntasAtuais = perguntas;

    document.getElementById("numero-fase").textContent =
        "THE LEGACY — FASE 01";

    document.getElementById("nome-fase").textContent =
        "SPORTING";

    document.getElementById("descricao-fase").textContent =
        "O início de uma lenda";

    iniciarQuiz();
};

function iniciarQuiz() {
    perguntaAtual = 0;
    pontuacao = 0;

    telaQuiz.hidden = false;

    telaQuiz.scrollIntoView({
        behavior: "smooth"
    });

    mostrarPergunta();
}

function mostrarPergunta() {
    clearInterval(cronometro);

    respondeu = false;
    tempo = 30;

    const atual = perguntasAtuais[perguntaAtual];

    document.getElementById("pergunta").textContent = atual.pergunta;

    document.getElementById("progresso").textContent =
        `PERGUNTA ${perguntaAtual + 1}/${perguntasAtuais.length}`;

    document.getElementById("pontos").textContent =
        `PONTUAÇÃO: ${pontuacao}`;

    document.getElementById("barra").style.width =
        `${((perguntaAtual + 1) / perguntasAtuais.length) * 100}%`;

    alternativas.innerHTML = "";
    feedback.textContent = "";

    proxima.disabled = true;
    proxima.textContent = "PRÓXIMA PERGUNTA →";

    atual.alternativas.forEach((texto, indice) => {

        const botao = document.createElement("button");

        botao.textContent =
            String.fromCharCode(65 + indice) + " — " + texto;

        botao.onclick = function () {
            verificarResposta(indice);
        };

        alternativas.appendChild(botao);
    });

    iniciarCronometro();
}
function iniciarCronometro() {

    document.getElementById("tempo").textContent =
        `TEMPO: ${tempo}s`;

    cronometro = setInterval(function () {

        tempo--;

        document.getElementById("tempo").textContent =
            `TEMPO: ${tempo}s`;

        if (tempo <= 0) {
            verificarResposta(-1);
        }

    }, 1000);
}

function verificarResposta(indice) {

    if (respondeu) return;

    respondeu = true;

    clearInterval(cronometro);

    const correta = perguntasAtuais[perguntaAtual].correta;
    const botoes = alternativas.querySelectorAll("button");

    botoes.forEach(botao => {
        botao.disabled = true;
    });

    botoes[correta].classList.add("correta");

    if (indice === correta) {

        pontuacao += 100;

        feedback.textContent = "RESPOSTA CORRETA! +100 PONTOS";
        feedback.style.color = "#2ecc71";

    } else {

        if (indice !== -1) {
            botoes[indice].classList.add("errada");
        }

        feedback.textContent = indice === -1
            ? "TEMPO ESGOTADO!"
            : "RESPOSTA INCORRETA!";

        feedback.style.color = "#e74c3c";
    }

    document.getElementById("pontos").textContent =
        `PONTUAÇÃO: ${pontuacao}`;

    proxima.disabled = false;

    if (perguntaAtual === perguntasAtuais.length - 1) {
        proxima.textContent = "VER RESULTADO →";
    }
}
proxima.onclick = function () {

    if (perguntaAtual < perguntasAtuais.length - 1) {

        perguntaAtual++;
        mostrarPergunta();

    } else {

        finalizarQuiz();
    }
};

function finalizarQuiz() {

 clearInterval(cronometro);

 salvarRecorde();

    alternativas.innerHTML = "";
    proxima.disabled = true;

if (pontuacao >= 400) {
const melhorPontuacao = Number(
    localStorage.getItem("pontosFase" + faseAtual)
) || 0;

localStorage.setItem(
    "pontosFase" + faseAtual,
    Math.max(melhorPontuacao, pontuacao)
);
    
document.getElementById("pergunta").textContent =
        "MISSÃO CONCLUÍDA!";

    feedback.textContent =
        `Você conquistou ${pontuacao} pontos!`;

    feedback.style.color = "#d4af37";

    if (faseAtual === 0) {

        localStorage.setItem("unitedDesbloqueado", "true");

        desbloquearUnited();

        feedback.textContent +=
            " Manchester United desbloqueado!";

    } else if (faseAtual === 1) {

    localStorage.setItem("realDesbloqueado", "true");

    desbloquearReal();

    feedback.textContent +=
        " Real Madrid desbloqueado!";

} else if (faseAtual === 2) {

    localStorage.setItem("juventusDesbloqueada", "true");

    desbloquearJuventus();

    feedback.textContent +=
        " Juventus desbloqueada!";

} else if (faseAtual === 3) {

    localStorage.setItem("alnassrDesbloqueado", "true");

    desbloquearAlnassr();

    feedback.textContent +=
        " Al-Nassr desbloqueado!";

} else if (faseAtual === 4) {

    localStorage.setItem("portugalDesbloqueado", "true");

    desbloquearPortugal();

    feedback.textContent +=
        " Portugal desbloqueado!";

} else if (faseAtual === 5) {

    localStorage.setItem("jornadaConcluida", "true");

    mostrarTelaFinal();

    return;
}

} else {

    document.getElementById("pergunta").textContent =
        "MISSÃO NÃO CONCLUÍDA";

    feedback.textContent =
        `Você conseguiu ${pontuacao} pontos. Precisa de 400.`;

    feedback.style.color = "#e74c3c";
}

    const voltar = document.createElement("button");

    voltar.textContent = "VOLTAR PARA AS FASES";

    voltar.onclick = function () {

        telaQuiz.hidden = true;

        document.getElementById("jornada").scrollIntoView({
            behavior: "smooth"
        });
    };

    alternativas.appendChild(voltar);

    const tentar = document.createElement("button");

    tentar.textContent = "JOGAR NOVAMENTE";
    tentar.onclick = iniciarQuiz;

    alternativas.appendChild(tentar);
}


 const perguntasUnited = [
    {
        pergunta: "Em qual ano Cristiano Ronaldo chegou ao Manchester United?",
        alternativas: ["2002", "2003", "2004", "2005"],
        correta: 1
    },
    {
        pergunta: "Quem era o treinador do Manchester United quando CR7 chegou?",
        alternativas: ["José Mourinho", "Pep Guardiola", "Alex Ferguson", "Carlo Ancelotti"],
        correta: 2
    },
    {
        pergunta: "Em qual ano CR7 conquistou sua primeira Bola de Ouro?",
        alternativas: ["2006", "2007", "2008", "2009"],
        correta: 2
    },
    {
        pergunta: "Contra qual clube CR7 disputou a final da Champions League de 2008?",
        alternativas: ["Chelsea", "Barcelona", "Liverpool", "Milan"],
        correta: 0
    },
    {
        pergunta: "Em qual ano Cristiano Ronaldo retornou ao Manchester United?",
        alternativas: ["2019", "2020", "2021", "2022"],
        correta: 2
    }
];
function jogarUnited() {

    faseAtual = 1;
    perguntasAtuais = perguntasUnited;

    document.getElementById("numero-fase").textContent =
        "THE LEGACY — FASE 02";

    document.getElementById("nome-fase").textContent =
        "MANCHESTER UNITED";

    document.getElementById("descricao-fase").textContent =
        "O nascimento de um campeão";

    iniciarQuiz();
}
function desbloquearUnited() {

    const united = document.querySelector(
        ".fases .fase:nth-child(2)"
    );

    united.classList.remove("bloqueada");

    const botao = united.querySelector("button");

    botao.disabled = false;
    botao.textContent = "JOGAR";
    botao.onclick = jogarUnited;
}

if (localStorage.getItem("unitedDesbloqueado") === "true"){
 desbloquearUnited();
} 
const perguntasReal = [
    {
        pergunta: "Em qual ano Cristiano Ronaldo chegou ao Real Madrid?",
        alternativas: ["2007", "2008", "2009", "2010"],
        correta: 2
    },
    {
        pergunta: "Qual número CR7 utilizou em sua primeira temporada no Real Madrid?",
        alternativas: ["7", "9", "10", "17"],
        correta: 1
    },
    {
        pergunta: "Quantas Champions League CR7 conquistou pelo Real Madrid?",
        alternativas: ["2", "3", "4", "5"],
        correta: 2
    },
    {
        pergunta: "Contra qual clube CR7 marcou seu famoso gol de bicicleta em 2018?",
        alternativas: ["Barcelona", "Bayern", "Liverpool", "Juventus"],
        correta: 3
    },
    {
        pergunta: "Quantos gols CR7 marcou pelo Real Madrid, segundo a contagem de 450 gols?",
        alternativas: ["350", "400", "450", "500"],
        correta: 2
    }
];
function jogarReal() {

    faseAtual = 2;
    perguntasAtuais = perguntasReal;

    document.getElementById("numero-fase").textContent =
        "THE LEGACY — FASE 03";

    document.getElementById("nome-fase").textContent =
        "REAL MADRID";

    document.getElementById("descricao-fase").textContent =
        "A era de ouro";

    iniciarQuiz();
}
function desbloquearReal() {

    const real = document.querySelector(
        ".fases .fase:nth-child(3)"
    );

    real.classList.remove("bloqueada");

    const botao = real.querySelector("button");

    botao.disabled = false;
    botao.textContent = "JOGAR";
    botao.onclick = jogarReal;
}

if (localStorage.getItem("realDesbloqueado") === "true") {
    desbloquearReal();
}
const perguntasJuventus = [
    {
        pergunta: "Em qual ano Cristiano Ronaldo chegou à Juventus?",
        alternativas: ["2016", "2017", "2018", "2019"],
        correta: 2
    },
    {
        pergunta: "Qual número CR7 utilizava na Juventus?",
        alternativas: ["9", "10", "17", "7"],
        correta: 3
    },
    {
        pergunta: "Quantos gols CR7 marcou pela Juventus?",
        alternativas: ["101", "85", "120", "98"],
        correta: 0
    },
    {
        pergunta: "Quantos títulos do Campeonato Italiano CR7 conquistou?",
        alternativas: ["1", "2", "3", "4"],
        correta: 1
    },
    {
        pergunta: "Para qual clube CR7 foi após sair da Juventus?",
        alternativas: ["Real Madrid", "Al-Nassr", "Manchester United", "Sporting"],
        correta: 2
    }
];
function jogarJuventus() {

    faseAtual = 3;
    perguntasAtuais = perguntasJuventus;

    document.getElementById("numero-fase").textContent =
        "THE LEGACY — FASE 04";

    document.getElementById("nome-fase").textContent =
        "JUVENTUS";

    document.getElementById("descricao-fase").textContent =
        "A conquista da Itália";

    iniciarQuiz();
}
function desbloquearJuventus() {

    const juventus = document.querySelector(
        ".fases .fase:nth-child(4)"
    );

    juventus.classList.remove("bloqueada");

    const botao = juventus.querySelector("button");

    botao.disabled = false;
    botao.textContent = "JOGAR";
    botao.onclick = jogarJuventus;
}

if (localStorage.getItem("juventusDesbloqueada") === "true") {
    desbloquearJuventus();
}
const perguntasAlnassr = [
    {
        pergunta: "Em qual ano CR7 estreou pelo Al-Nassr?",
        alternativas: ["2021", "2022", "2023", "2024"],
        correta: 2
    },
    {
        pergunta: "Em qual país fica o Al-Nassr?",
        alternativas: ["Catar", "Arábia Saudita", "Emirados Árabes", "Kuwait"],
        correta: 1
    },
    {
        pergunta: "Qual título CR7 conquistou pelo Al-Nassr em 2023?",
        alternativas: ["Copa dos Campeões Árabes", "Champions League", "Mundial de Clubes", "Copa da Ásia"],
        correta: 0
    },
    {
        pergunta: "Contra qual clube CR7 marcou dois gols na final da Copa dos Campeões Árabes?",
        alternativas: ["Al-Ittihad", "Al-Ahli", "Al-Shabab", "Al-Hilal"],
        correta: 3
    },
    {
        pergunta: "Quantos gols CR7 marcou no Campeonato Saudita de 2023/24?",
        alternativas: ["28", "30", "35", "40"],
        correta: 2
    }
];
function jogarAlnassr() {

    faseAtual = 4;
    perguntasAtuais = perguntasAlnassr;

    document.getElementById("numero-fase").textContent =
        "THE LEGACY — FASE 05";

    document.getElementById("nome-fase").textContent =
        "AL-NASSR";

    document.getElementById("descricao-fase").textContent =
        "Uma lenda sem fronteiras";

    iniciarQuiz();
}
function desbloquearAlnassr() {

    const alnassr = document.querySelector(
        ".fases .fase:nth-child(5)"
    );

    alnassr.classList.remove("bloqueada");

    const botao = alnassr.querySelector("button");

    botao.disabled = false;
    botao.textContent = "JOGAR";
    botao.onclick = jogarAlnassr;
}

if (localStorage.getItem("alnassrDesbloqueado") === "true") {
    desbloquearAlnassr();
}
const perguntasPortugal = [
    {
        pergunta: "Em qual ano CR7 estreou pela seleção principal de Portugal?",
        alternativas: ["2001", "2002", "2003", "2004"],
        correta: 2
    },
    {
        pergunta: "Contra qual seleção Portugal conquistou a Eurocopa de 2016?",
        alternativas: ["Alemanha", "França", "Espanha", "Itália"],
        correta: 1
    },
    {
        pergunta: "Em qual ano Portugal conquistou sua primeira Nations League?",
        alternativas: ["2016", "2017", "2018", "2019"],
        correta: 3
    },
    {
        pergunta: "Em qual cidade Cristiano Ronaldo nasceu?",
        alternativas: ["Funchal", "Lisboa", "Porto", "Braga"],
        correta: 0
    },
    {
        pergunta: "Contra qual seleção CR7 marcou três gols na Copa do Mundo de 2018?",
        alternativas: ["Brasil", "Argentina", "Espanha", "França"],
        correta: 2
    }
];
function jogarPortugal() {

    faseAtual = 5;
    perguntasAtuais = perguntasPortugal;

    document.getElementById("numero-fase").textContent =
        "THE LEGACY — FASE 06";

    document.getElementById("nome-fase").textContent =
        "PORTUGAL";

    document.getElementById("descricao-fase").textContent =
        "O legado de uma nação";

    iniciarQuiz();
}
function desbloquearPortugal() {

    const portugal = document.querySelector(
        ".fases .fase:nth-child(6)"
    );

    portugal.classList.remove("bloqueada");

    const botao = portugal.querySelector("button");

    botao.disabled = false;
    botao.textContent = "JOGAR";
    botao.onclick = jogarPortugal;
}

if (localStorage.getItem("portugalDesbloqueado") === "true") {
    desbloquearPortugal();
}
function mostrarTelaFinal() {

    telaQuiz.hidden = true;

    const telaFinal = document.getElementById("tela-final");

    telaFinal.hidden = false;

    let total = 0;

    for (let i = 0; i < 6; i++) {

        total += Number(
            localStorage.getItem("pontosFase" + i)
        ) || 0;
    }

    document.getElementById("total-pontos").textContent =
        total;

    document.getElementById("precisao").textContent =
        Math.round((total / 3000) * 100) + "%";

    let classificacao;

    if (total === 3000) {

        classificacao = "THE GOAT";

    } else if (total >= 2800) {

        classificacao = "LENDA ABSOLUTA";

    } else if (total >= 2600) {

        classificacao = "CAMPEÃO";

    } else {

        classificacao = "CRAQUE";
    }

    document.getElementById("classificacao").textContent =
        classificacao;

    telaFinal.scrollIntoView({
        behavior: "smooth"
    });
}
document.getElementById("reiniciar").onclick = function () {

    localStorage.removeItem("unitedDesbloqueado");
    localStorage.removeItem("realDesbloqueado");
    localStorage.removeItem("juventusDesbloqueada");
    localStorage.removeItem("alnassrDesbloqueado");
    localStorage.removeItem("portugalDesbloqueado");
    localStorage.removeItem("jornadaConcluida");

    for (let i = 0; i < 6; i++) {
        localStorage.removeItem("pontosFase" + i);
    }

    location.reload();
};
function salvarRecorde() {

    const chave = "recordeFase" + faseAtual;

    const recordeAnterior = localStorage.getItem(chave);

    if (recordeAnterior === null ||
        pontuacao > Number(recordeAnterior)) {

        localStorage.setItem(chave, pontuacao);
    }

    atualizarRecordes();
}

function atualizarRecordes() {

    for (let i = 0; i < 6; i++) {

        const recorde = localStorage.getItem(
            "recordeFase" + i
        );

        const elemento = document.getElementById(
            "recorde-" + i
        );

        if (elemento) {

            elemento.textContent =
                recorde === null
                ? "-- PTS"
                : recorde + " PTS";
        }
    }
}

atualizarRecordes();