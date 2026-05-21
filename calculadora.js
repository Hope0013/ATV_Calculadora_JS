const display = document.querySelector("#display")
const botoes = document.querySelector(".botoes")

let primeiroNumero = null
let operador = null
let aguardandoSegundoNumero = false

botoes.addEventListener("click", function(event){

const botao = event.target.closest("button");

if(!botao){
return;
}

if(botao.classList.contains("numero")){
inserirNumero(botao.textContent);
}

if(botao.dataset.action){
executarOperacao(botao.dataset.action);
}

})

function inserirNumero(numero){

if(display.textContent === "0" || aguardandoSegundoNumero){

display.textContent = numero;
aguardandoSegundoNumero = false;

}else{

display.textContent += numero;

}

}

function executarOperacao(action){

const valorAtual = parseFloat(display.textContent);

if(action === "limpar"){

display.textContent = "0";
primeiroNumero = null;
operador = null;
aguardandoSegundoNumero = false;
return;

}

if(action === "somar" || action === "subtrair" || action === "multiplicar" || action === "dividir"){

primeiroNumero = valorAtual;
operador = action;
aguardandoSegundoNumero = true;
return;

}

if(action === "calcular"){

if(primeiroNumero === null){
return;
}

let resultado = 0;

if(operador === "somar"){
resultado = primeiroNumero + valorAtual;
}

if(operador === "subtrair"){
resultado = primeiroNumero - valorAtual;
}

if(operador === "multiplicar"){
resultado = primeiroNumero * valorAtual;
}

if(operador === "dividir"){
resultado = primeiroNumero / valorAtual;
}

display.textContent = resultado;

primeiroNumero = resultado;
operador = null;

}

}