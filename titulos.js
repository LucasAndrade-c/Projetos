const contadores = document.querySelectorAll(".contador");

const observador = new IntersectionObserver((entradas) => {

    entradas.forEach(entrada => {

        if (entrada.isIntersecting) {

            const contador = entrada.target;
            const meta = Number(contador.dataset.meta);

            let numero = 0;

            const intervalo = setInterval(() => {

                numero++;

                contador.textContent = numero;

                if (numero >= meta) {
                    clearInterval(intervalo);
                }

            }, 1500 / meta);

            observador.unobserve(contador);
        }

    });

}, { threshold: 0.5 });

contadores.forEach(contador => {
    observador.observe(contador);
});
const titulos = [

    { clube: "sporting", equipe: "Sporting",
      nome: "Supertaça de Portugal", quantidade: 1 },

    { clube: "united", equipe: "Manchester United",
      nome: "Premier League", quantidade: 3 },

    { clube: "united", equipe: "Manchester United",
      nome: "Champions League", quantidade: 1 },

    { clube: "united", equipe: "Manchester United",
      nome: "Mundial de Clubes", quantidade: 1 },

    { clube: "united", equipe: "Manchester United",
      nome: "FA Cup", quantidade: 1 },

    { clube: "united", equipe: "Manchester United",
      nome: "Copa da Liga Inglesa", quantidade: 2 },

    { clube: "real", equipe: "Real Madrid",
      nome: "Champions League", quantidade: 4 },

    { clube: "real", equipe: "Real Madrid",
      nome: "La Liga", quantidade: 2 },

    { clube: "real", equipe: "Real Madrid",
      nome: "Copa do Rei", quantidade: 2 },

    { clube: "real", equipe: "Real Madrid",
      nome: "Mundial de Clubes", quantidade: 3 },

    { clube: "real", equipe: "Real Madrid",
      nome: "Supercopa da UEFA", quantidade: 3 },

    { clube: "real", equipe: "Real Madrid",
      nome: "Supercopa da Espanha", quantidade: 2 },

    { clube: "juventus", equipe: "Juventus",
      nome: "Serie A", quantidade: 2 },

    { clube: "juventus", equipe: "Juventus",
      nome: "Copa da Itália", quantidade: 1 },

    { clube: "juventus", equipe: "Juventus",
      nome: "Supercopa da Itália", quantidade: 2 },

    { clube: "alnassr", equipe: "Al-Nassr",
      nome: "Copa dos Campeões Árabes", quantidade: 1 },

    { clube: "portugal", equipe: "Portugal",
      nome: "Eurocopa", quantidade: 1 },

    { clube: "portugal", equipe: "Portugal",
      nome: "Nations League", quantidade: 2 }

];

const listaTitulos = document.getElementById("lista-titulos");

const botoesFiltro = document.querySelectorAll(".filtros button");

function mostrarTitulos(clube) {

    listaTitulos.innerHTML = "";

    const filtrados = titulos.filter(titulo => {

        return clube === "todos" || titulo.clube === clube;

    });

    filtrados.forEach(titulo => {

        listaTitulos.innerHTML += `
            <div class="titulo-clube">

                <h3>${titulo.quantidade}×</h3>

                <h2>${titulo.nome}</h2>

                <p>${titulo.equipe}</p>

            </div>
        `;

    });

}

botoesFiltro.forEach(botao => {

    botao.addEventListener("click", function () {

        botoesFiltro.forEach(b => {
            b.classList.remove("selecionado");
        });

        botao.classList.add("selecionado");

        mostrarTitulos(botao.dataset.clube);

    });

});

mostrarTitulos("todos");
const momentos = document.querySelectorAll(".momento");

const observadorTimeline = new IntersectionObserver(
    (entradas) => {

        entradas.forEach(entrada => {

            if (entrada.isIntersecting) {

                entrada.target.classList.add("visivel");

                observadorTimeline.unobserve(entrada.target);

            }

        });

    }, { threshold: 0.15 }
);

momentos.forEach(momento => {

    observadorTimeline.observe(momento);

});