// 4. Troco do caixa.
// Leia um valor inteiro de troco
// e exiba a menor quantidade de notas de 100, 50, 20, 10, 5, 2 e moedas de 1 para formar esse valor.
// Use Math.floor() e %.

let troco_inteiro = parseFloat(prompt("Qual o valor do troco?"))

let troco_contado = troco_inteiro

let quantidade_100 = 0
let quantidade_50 = 0
let quantidade_20 = 0
let quantidade_10 = 0
let quantidade_5 = 0
let quantidade_2 = 0
let quantidade_1 = 0

let resto = 0

while (troco_contado > 0) {

    if (troco_contado >= 100) {
        
        quantidade_100 = Math.floor(troco_contado / 100)

        resto = troco_contado % 100

    } else if (troco_contado < 100 && troco_contado >= 50) {
        
        quantidade_50 = Math.floor(troco_contado / 50)

        resto = troco_contado % 50

    } else if (troco_contado < 50 && troco_contado >= 20) {
        
        quantidade_20 = Math.floor(troco_contado / 20)

        resto = troco_contado % 20

    } else if (troco_contado < 20 && troco_contado >= 10) {
        
        quantidade_10 = Math.floor(troco_contado / 10)

        resto = troco_contado % 10

    } else if (troco_contado < 10 && troco_contado >= 5) {
        
        quantidade_5 = Math.floor(troco_contado / 5)

        resto = troco_contado % 5

    } else if (troco_contado < 5 && troco_contado >= 2) {
        
        quantidade_2 = Math.floor(troco_contado / 2)

        resto = troco_contado % 2

    } else if (troco_contado < 2 && troco_contado >= 1) {
        
        quantidade_1 = Math.floor(troco_contado / 1)

        resto = troco_contado % 1

    }

     if (resto > 0) {
        
        troco_contado = resto

    }
}

    console.log(`
    Notas do seu troco:\n
    ${quantidade_100} de 100\n
    ${quantidade_50} de 50\n
    ${quantidade_20} de 20\n
    ${quantidade_10} de 10\n
    ${quantidade_5} de 5\n
    ${quantidade_2} de 2\n
    ${quantidade_1} de 1\n`)