// **7. Frete da loja virtual.**
//  Leia o valor da compra e o peso do pacote em kg.
// - Compra acima de R$ 250: frete grátis
// - Até 1 kg: R$ 15
// - Até 5 kg: R$ 25
// - Acima de 5 kg: R$ 25 + R$ 4 por kg excedente

let valor_peso

let valor = parseFloat(prompt("Qual o valor da compra?")).toFixed(2)

let peso = Number(prompt("Qual o peso do pacote? (Em kg)"))

if (valor > 250) {
   
    console.log("Devido ao valor de vossa compra ser acima de R$ 250\nO frete seirá gratuito")    
   
    console.log("Valor final da compra: R$ " + valor + "\nValor Final de frete: Gratuito")    

} else if (valor <= 250) {

    console.log("Devido ao valor de vossa compra ser abaixo ou igual a R$ 250\nSerá cobrado o valor do frete")

    if (peso <= 1) {
   
        valor_peso = 15.0

        console.log("O seu produto ficará em R$ " + valor + " e o frete custará R$ " + valor_peso)
       
    } else if (peso > 1 && peso <= 5) {
       
        valor_peso = 25.0
       
        console.log("O seu produto ficará em R$ " + valor + " e o frete custará R$ " + valor_peso)

    } else if (peso > 5) {
       
        valor_peso = (25.0 + (4 * (peso - 5))).toFixed(2)
       
        console.log("O seu produto ficará em R$ " + valor + " e o frete custará R$ " + valor_peso)

    }

}