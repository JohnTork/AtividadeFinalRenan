const MENU = (prompt('===MENU DE OPÇÕES DE 1 A 3==='));
const opcao1 = parseFloat(prompt('1 - Primeira Opção'));
const opcao2 = parseFloat(prompt('2 - Segunda Opção'));
const opcao3 = parseFloat(prompt('3 - Terceira Opção'));
if (!isNaN(opcao1) && !isNaN(opcao2) && !isNaN(opcao3)) {
    const escolhaumaopção = (opcao1 + opcao2 + opcao3)
}
async function CalcularMediaPesos() {
    console.log('\n===CÁLCULO DE MÉDIA DE PESOS===\n')
    switch (opcao1) {
        case 1: let total = 0, contador = 0;
            while (contador < 5) {
                const entrada = prompt(`Peso da pessoa ${contador + 1} (kg):`);
                const peso = parseFloat(entrada.replace(',', '.'));
                if (!isNaN(peso) && peso > 0 && peso < 500) {
                    total += peso;
                    contador++;
                } else {
                    alert(`Peso inválido! Deve ser entre 0.1 e 500 kg.`);
                }
            }
            alert(`RESULTADO:\nTotal: ${total.toFixed(2)} kg\nMédia: ${(total / 5).toFixed(2)} kg`);
    }
}
async function calculadorasimples() {
    console.log('\n===CALCULADORA SIMPLES===\n')
    switch (opcao2) {
        case 2: const num1 = parseFloat(prompt("Digite o primeiro número:").replace(',', '.'));
            const num2 = parseFloat(prompt("Digite o segundo número:").replace(',', '.'));
            const operacao = prompt("Digite a operação (+, -, *, /):").trim();
            if (!isNaN(num1) && !isNaN(num2) && '+-*/'.includes(operacao)) {
                let resultado;
                switch (operacao) {
                    case '+': resultado = num1 + num2; break;
                    case '-': resultado = num1 - num2; break;
                    case '*': resultado = num1 * num2; break;
                    case '/':
                        if (num2 === 0) {
                            alert("Erro: Divisão por zero!");
                            break;
                        }
                        resultado = num1 / num2;
                        break;
                }
                if (resultado !== undefined) {
                    alert(`${num1} ${operacao} ${num2} = ${resultado}`);
                }
            } else {
                alert("Dados inválidos! Digite números e uma operação válida (+, -, *, /).");
            }
    }
}
async function contarnumeros() {
    console.log('\n===CONTAR NÚMEROS NEGATIVOS===\n')
    switch (opcao2) {
        case 2: let negativos = 0;
            for (let i = 1; i <= 10; i++) {
                const numero = parseFloat(prompt(`Digite o ${i}º número:`).replace(',', '.'));
                if (!isNaN(numero) && numero < 0) {
                    negativos++;
                }
            }
            alert(`Dos 10 números digitados, ${negativos} são negativos.`);
    }
}
