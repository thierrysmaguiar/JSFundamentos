// 2. Bilhete Único.
// Leia o saldo do cartão.
// A tarifa é R$ 5,00.
// Exiba quantas viagens o saldo cobre e quanto sobra.

let saldo = parseFloat(prompt("Qual o saldo do seu cartão?"))

let tarifa = 5.0

viagem = saldo / tarifa

viagens = Math.floor(viagem)

sobra = (viagem - viagens).toFixed(2)

console.log("Você consegue realizar " + viagens + " viagens com seu saldo atual\nVocê tem R$ 9" + sobra + " sobrando no seu cartão")