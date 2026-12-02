// **18. Casa de câmbio.**
// Leia um valor em reais e o código da moeda (`USD`, `EUR`, `ARS`, `JPY`).
// Use cotações fixas e cobre 2% de taxa.
// Exiba quanto a pessoa recebe.

let valor_reais = Number(prompt("Qual o valor (em reais)?")).toFixed(2)

let code_coin = prompt("Qual o código da moeda (USD, EUR, ARS, JPY)?")

let USD = 5.90

let EUR = 6.50

let ARS = 0.03

let JPY = 0.30

let valor_covertido 

let valor_reais2 = valor_reais - (valor_reais * 0.02)

    switch (code_coin) {
        case "USD":
            
            valor_covertido = valor_reais2 * USD

            console.log(`Valor covertido em USD é ${valor_reais2}`)

            break
        case "EUR":
            
            valor_covertido = valor_reais2 * EUR

            console.log(`Valor covertido em EUR é ${valor_reais2}`)

            break
        case "ARS":
            
            valor_covertido = valor_reais2 * ARS

            console.log(`Valor covertido em EUR é ${valor_reais2}`)
        
            break
        case "JPY":
            
            valor_covertido = valor_reais2 * JPY

            console.log(`Valor covertido em J  ${valor_reais2}`)

        
            break
    
        default:

            console.log("Inválido")

            break
    }