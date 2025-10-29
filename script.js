// Variável global para armazenar os passos da recursão
let listaDePassos = [];

/**
 * Função recursiva para calcular o Máximo Divisor Comum (MDC)
 * usando o Algoritmo de Euclides e registra os passos.
 * @param {number} a O primeiro número.
 * @param {number} b O segundo número.
 * @returns {number} O MDC de 'a' e 'b'.
 */
function calcularMDC(a, b) {
    // 1. Caso Base: Se b é 0, o MDC é a.
    if (b === 0) {
        listaDePassos.push(`✅ Caso Base atingido! MDC(${a}, 0) = ${a}.`);
        return a;
    }

    //Adc o passo atual antes da chamada recursiva
    //Exemplo: MDC(48, 18) = MDC(18, 48 % 18)
    const resto = a % b;
    listaDePassos.push(`MDC(${a}, ${b}) = MDC(${b}, ${resto})`);

    // 2. Chamada Recursiva
    return calcularMDC(b, resto);
}

/**
 * Função que pega os valores do HTML, inicia o cálculo e exibe o resultado
 */
function iniciarCalculo() {
    // Limpa os passos da execução anterior
    listaDePassos = []; 

    // Pega os valores dos inputs
    const numA = parseInt(document.getElementById('numA').value);
    const numB = parseInt(document.getElementById('numB').value);

    const resultadoElement = document.getElementById('resultado');
    const passosElement = document.getElementById('passos');

    // Validação de entrada
    if (isNaN(numA) || isNaN(numB) || numA < 0 || numB < 0) {
        resultadoElement.textContent = "Por favor, insira dois números inteiros não negativos válidos.";
        passosElement.innerHTML = '';
        return;
    }
    
    //O algoritmo deeuclides funciona melhor se o primeiro numero for maior ou igual ao segundo
    let A = Math.max(numA, numB);
    let B = Math.min(numA, numB);

    //Inicia a recursão
    const mdc = calcularMDC(A, B);

    //Exibe o resultado final
    resultadoElement.textContent = `O MDC de ${numA} e ${numB} é: ${mdc}`;

    //Exibe os passos da recursão
    passosElement.innerHTML = ''; // Limpa a lista anterior
    listaDePassos.forEach(passo => {
        const li = document.createElement('li');
        li.textContent = passo;
        passosElement.appendChild(li);
    });
}

//Inicializa o cálculo com os valores padrão ao carregar a página
document.addEventListener('DOMContentLoaded', iniciarCalculo);