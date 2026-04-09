let numSecreto = Math.floor(Math.random() * 100) + 1;
let tentativas = 0;
let pontuacao = 100;
const maxTentativas = 5;

const inputChute = document.getElementById("chute");
const botaoChutar = document.getElementById("botaoChutar");
const botaoReiniciar = document.getElementById("botaoReiniciar");
const mensagem = document.getElementById("mensagem");

function verificarChute() {
    const chute = Number(inputChute.value);
    inputChute.value = "";
    inputChute.focus();

    if (!chute || chute < 1 || chute > 100) {
        mensagem.innerText = "Digite um número válido entre 1 e 100!";
        return;
    }

    tentativas++;

    if (chute === numSecreto) {
        mensagem.innerText = `🎉 Parabéns! Você acertou!`;
        return;
    }

    pontuacao -= 20;
document.getElementById("pontuacao").innerText = "Pontuação: " + pontuacao;

    if (tentativas >= maxTentativas) {
        mensagem.innerText = `❌ Você perdeu! O número era ${numSecreto}.`;
        return;
    }

    mensagem.innerText = chute > numSecreto ? "📈 Muito alto!" : "📉 Muito baixo!";
}

function reiniciarJogo() {
    numSecreto = Math.floor(Math.random() * 100) + 1;
    tentativas = 0;
    mensagem.innerText = "O resultado aparecerá aqui...";
    botaoChutar.disabled = false;
    inputChute.value = "";
    inputChute.focus();

    pontuacao = 100;
    document.getElementById("pontuacao").innerText = "Pontuação: 100";
}

    botaoChutar.addEventListener("click", verificarChute);
    botaoReiniciar.addEventListener("click", reiniciarJogo);

    inputChute.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        verificarChute();
    }
});
    