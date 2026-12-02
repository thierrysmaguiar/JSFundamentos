// **26. Carrinho de compras.**
// Leia preços até o usuário digitar `fim`.
// Exiba a quantidade de itens, o item mais caro e o total.
// Acima de R$ 300, aplique 10% de desconto.

let total = 0.0

let quantidade = 0

let maior_valor = 0.0

let caixa = parseFloat(prompt("Qual o preço do produto? (preço ou fim)"))

    while (caixa != "fim") {
        
        let caixa = parseFloat(prompt("Qual o preço do produto? (preço ou fim)"))

        if (caixa != String && caixa != NaN) {
            
            let entrada = (caixa).toFixed(2)

            total += entrada 

            quantidade++

            if (maior_valor === 0) {

                maior_valor += entrada

            } else if (maior_valor > entrada) {

                // não muda nada

            } else if (maior_valor < entrada) {

            troca = maior_valor * 0

                maior_valor = entrada + troca

            }

        } else {

            console.log("Valor inserido ou caractere inválido\nTente novamenre")

        }
    }

        console.log(`Resultados:\nTotal: ${total}\nQuantidade: ${quantidade}\nMaior valor: ${maior_valor}`)