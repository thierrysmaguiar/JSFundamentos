// **9. Saudação pelo horário.
// ** Leia hora e minuto.
//  Valide se o horário existe.
//  Se existir, exiba `Boa madrugada`, `Bom dia`, `Boa tarde` ou `Boa noite`.

let hora = parseFloat(prompt("Qual é a hora? (Exemplo: 13)"))

let minuto = parseFloat(prompt("Quais são os minutos? (Exemplo: 30)"))

if (hora >= 0 || hora <= 23 && minuto >= 0 || minuto <= 59) {

    console.log("Horario válido")    

        if (hora >= 0 || hora <= 5 && minuto >= 0 || minuto <= 59) {
       
            console.log("Boa madrugada!")
           
        } else if (hora >= 6 || hora <= 11 && minuto >= 0 || minuto <= 59) {
           
            console.log("Bom dia!")
           
        } else if (hora >= 12 || hora <= 17 && minuto >= 0 || minuto <= 59) {
           
            console.log("Boa tarde!")
                       
        } else if (hora >= 18 || hora <= 23 && minuto >= 0 || minuto <= 59) {
           
            console.log("Boa noite!")
           
        }

} else {
 
    console.log("Algum valor que fota inserido é inválido\nTente novamente")

}