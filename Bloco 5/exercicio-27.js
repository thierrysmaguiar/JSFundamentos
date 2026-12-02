// **27. Bateria do celular.**
// A bateria começa em 100%.
// Leia quanto ela gasta por hora.
// Simule hora a hora: ao chegar em 15%, entra o modo economia e o consumo cai pela metade.
// Exiba em que hora o modo economia ligou e em quantas horas a bateria acabou.

let bateria_hora = Number(prompt("A bateria começa em 100%\nQuanto de bateria é gasto por hora?"))

let bateria_atual = 100

let hora = 0

let hora_bateria_economico = 0

let hora_bateria_acabou = 0

let economia_bateria = 0


    while (bateria_atual > 0) {
            
        if (bateria_atual > 15) {
            
            bateria_atual = bateria_atual - bateria_hora
            
            hora++
            
        } else if (bateria_atual <= 15) {
            
            bateria_hora = bateria_hora / 2
            
            bateria_atual = bateria_atual - bateria_hora
           
            hora++

        }
        
        if (bateria_atual <= 15 && economia_bateria === 0) {
            
           economia_bateria = economia_bateria + hora

        }

    }

        console.log(`
        O modo de economia fora ligado em ${economia_bateria} horas\n
        E a bateria acabou em ${hora} horas`)