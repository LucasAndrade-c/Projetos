const secoes = document.querySelectorAll("#menu, #cr7");
const links = document.querySelectorAll("nav ul li a");

function atualizarMenu() {

    let atual = "menu";

    secoes.forEach(secao => {

        const topo = secao.getBoundingClientRect().top;

        if (topo <= window.innerHeight / 2) {
            atual = secao.id;
        }

    });

    links.forEach(link => {

        link.classList.remove("ativo");

        if (link.getAttribute("href") === "#" + atual) {
            link.classList.add("ativo");
        }

    });

}

window.addEventListener("scroll", atualizarMenu);
atualizarMenu();