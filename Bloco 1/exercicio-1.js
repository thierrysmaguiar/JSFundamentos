// 1. Racha da conta.
// Leia o valor da conta,
// o número de pessoas
// e se vai ter os 10% de serviço (s ou n).
// Exiba quanto cada pessoa paga.

let conta = parseFloat(prompt("Qual é o valor da conta?")).toFixed(2)

let pessoas = Number(prompt("Quantas pessoas são?"))

let serviço = prompt("Será cobrado 10% de serviço? (s ou n)")

if (serviço === "s") {
   
    let conta_serviço = 1.1 * conta

    let valor_final = (conta_serviço / pessoas).toFixed(2)

    console.log("A conta total com o acressimo de 10% distribuido entre todos resulta em R$ " + valor_final)
   
} else {
   
    console.log("Não há 10% de serviço")
   
    let final_valor = (conta / pessoas).toFixed(2)
   
    console.log("A conta total sem o acressimo de 10% distribuido entre todos resulta em R$ " + final_valor)

}