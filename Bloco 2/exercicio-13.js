// **13. Nota com bônus de presença.**
// Leia duas notas e a frequência em %.
// Com frequência abaixo de 75%, reprova direto.
// Com frequência acima de 90%, a média ganha +0,5 (sem passar de 10).
// Depois aplique: 6 ou mais aprovado, abaixo disso reprovado.

let nota_one = (Number(prompt("Digite a sua primeira nota (De 0 á 10): ")))

let nota_two = (Number(prompt("Digite a sua primeira nota (De 0 á 10): ")))

let frequência = parseFloat(prompt("Digite a frequência (Em porcentagem): "))

    let média = (nota_one + nota_two) / 2

    if (frequência < 75) {
        
        console.log("Você foi reprovado")

    } else if (frequência > 74 && frequência < 90) {
    
        if (média >= 6.0) {
        
         console.log("Parabéns, Você passou!")

         } else if (média < 6.0) {
        
         console.log("Você está reprovado")

        }

    } else if (frequência >= 90) {
        
        if (média === 10.0) {
            
            console.log("Parabéns, Você passou!")
            
        } else if (média < 10.0) {

            let média_final = média + 0.5

            let sobra = média_final - 10.0
            
            resultado = média_final - sobra
        
                if (média_final >= 6.0) {
        
                 console.log("Parabéns, Você passou!")

                 } else {
        
                 console.log("Você está reprovado")

                }
        }

    }