console.log("JavaScript carregado!");

const botaoTema = document.getElementById("tema");

if (botaoTema) {
    botaoTema.addEventListener("click", function() {

        const temaClaro = document.body.classList.toggle("tema-claro");

        if (temaClaro) {
            botaoTema.textContent = "🌙 Modo escuro";
        } else {
            botaoTema.textContent = "☀️ Modo claro";
        }

    });
} else {
    console.log("Botão tema não encontrado!");
}

const botaoMenu = document.getElementById("menu-mobile");
const menu = document.getElementById("menu");

botaoMenu.addEventListener("click", function() {

    const aberto = menu.classList.toggle("aberto");

    botaoMenu.textContent = aberto ? "✕" : "☰";
    botaoMenu.setAttribute("aria-expanded", aberto);

});

const linksMenu = menu.querySelectorAll("a");

linksMenu.forEach(function(link) {

    link.addEventListener("click", function() {

        menu.classList.remove("aberto");
        botaoMenu.textContent = "☰";
        botaoMenu.setAttribute("aria-expanded", "false");

    });

});

