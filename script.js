const botao = document.getElementById("meuBotao");
const texto = document.getElementById("meutexto");

botao.addEventListener("click", function(){
    texto.classList.toggle("oculto");
});