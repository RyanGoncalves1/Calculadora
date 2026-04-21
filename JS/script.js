let visor = document.getElementById("visor");

function adicionar(valor) {
    if (visor.innerText === "0") {
        visor.innerText = valor;
    } else {
        visor.innerText += valor;
    }
}

function limpar() {
    visor.innerText = "0";
}

function apagar() {
    visor.innerText = visor.innerText.slice(0, -1);
    if (visor.innerText === "") {
        visor.innerText = "0";
    }
}

function calcular() {
    try {
        visor.innerText = eval(visor.innerText);
    } catch {
        visor.innerText = "Erro";
    }
}