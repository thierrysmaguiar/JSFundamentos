// **15. Rodízio de São Paulo.**
// Leia o final da placa, o dia da semana e a hora.
// Informe se o carro pode circular.

// - Segunda: 1 e 2 | Terça: 3 e 4 | Quarta: 5 e 6 | Quinta: 7 e 8 | Sexta: 9 e 0
// - Horários restritos: 7h às 10h e 17h às 20h

let final_placa = prompt("Qual o final da placa do seu carro?")

let dia_semana = Number(prompt("Qual o dia da semana? (De 0 á 9)"))

let hora = Number(prompt("Que horas são? (Exemplo: 11)"))

    switch (dia_semana) {

        case 1:
        case 2:
            console.log("Segunda-Feira")
            break
            
        case 3:
        case 4:
            console.log("Terça-Feira")
            break
        
        case 5:
        case 6:
            console.log("Quarta-Feira")
            break

        case 7:
        case 8:
            console.log("Quinta-Feira")
            break

        case 9:
        case 0:
            console.log("Sexta-Feira")
            break
    
        default:
            console.log("Dia inválido (ou fim de semana)")
            break
            
    }

    switch (hora) {

        case 7:
        case 8:
        case 9:
        case 10:
        case 17:
        case 18:
        case 19:
        case 20:
            console.log("Está detro dos horários estritos")
            break 
            
            default:
            console.log("Está fora dos horários estritos")
            break
            
    }

        if (dia_semana >= 0 && dia_semana <= 9) {
         
            if (hora >= 7 && hora <= 10 || hora >= 17 && hora <= 20) {

                console.log("O carro pode circular")
                
            } else {
                
                console.log("O carro não pode circular")

            }

        } else {

            console.log("O carro não pode circular")
            
        }