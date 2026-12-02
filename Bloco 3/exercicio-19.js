// **19. Conta de luz.**
// Leia o consumo em kWh e a bandeira (`verde`, `amarela`, `vermelha1`, `vermelha2`).
// Tarifa base: R$ 0,80/kWh.
// Adicional por kWh: amarela R$ 0,02, vermelha1 R$ 0,04, vermelha2 R$ 0,08.
// Exiba o total.

let kWh = Number(prompt("Qual seu consumo de kWh?"))

let bandeira = prompt("Qual é a bandeira? (verde, amarela, vermelha1, vermelha2)")

let tarifa_base = 0.80 * kWh

    switch (bandeira) {
        case "amarela":
            
        let yellow = kWh * 0.02

        final = (tarifa_base + yellow).toFixed(2)

            console.log("O consumo é de R$ " + final)
            
            break
        case "vermelha1":
            
        let rd1 = kWh * 0.04

        final = (tarifa_base + red1).toFixed(2)

            console.log("O consumo é de R$ " + final)
        
            break
        case "vermelha2":
            
        let red2 = kWh * 0.08

        final = (tarifa_base + red2).toFixed(2)

            console.log("O consumo é de R$ " + final)
            
            break
        case "verde":
            
        let green = (tarifa_base).toFixed(2)

            console.log("O consumo é de R$ " + green)

            break
        default:

            console.log("Inválido")

            break
    }