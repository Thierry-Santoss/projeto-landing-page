/*
    quando clicar a seta pra avançar temos que esconder todas as imagens e mostrar a proxima imagens.
    
        a imagem atual começa em 0 pq é a primeira imagem assim que for clicado no avançar eu preciso adicionar mais 1 ao contador de imagens pra poder saber que agora eu vou mostrar a segunda imagem

    esconder todas as imagens
        pegar todas as imagens usano o DOM e remover a classe mostrar
    
    mostrar proxima imagem
        pegar todas imagens, descobrir qual é a proxima, e colocar a classe mostrar nela

*/

const imagensPainel = document.querySelectorAll(".imagem-painel");

const setaVoltar = document.querySelector(".btn-voltar");
const setaAvancar = document.querySelector(".btn-avancar");

let imagemAtual = 0;

setaVoltar.addEventListener("click", () => {
  imagemAtual--;
  imagensPainel.forEach((imagem) => {
    imagem.classList.remove("mostrar");
  });

  imagensPainel[imagemAtual].classList.add("mostrar");

  verificarSeta(imagemAtual);
});

setaAvancar.addEventListener("click", () => {
  imagemAtual++;
  imagensPainel.forEach((imagem) => {
    imagem.classList.remove("mostrar");
  });

  imagensPainel[imagemAtual].classList.add("mostrar");

  verificarSeta(imagemAtual);
});

function verificarSeta(imagemAtual) {
  setaVoltar.classList.toggle("default", imagemAtual === 0);
  setaAvancar.classList.toggle("default", imagemAtual === imagensPainel.length - 1
  );
}
