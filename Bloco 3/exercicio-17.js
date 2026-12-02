// **17. Rastreio do delivery.**
// Leia a letra do status:
// `P` Pendente,
// `A` Aceito,
// `S` Saiu para entrega,
// `E` Entregue,
// `C` Cancelado.
// Exiba o status e se o pedido ainda pode ser cancelado (só em `P` e `A`).
//  Use cases agrupados.

let estatus = prompt("Qual a letra de entrega do seu Delivery? (P,A,S,E,C)")

    switch (estatus) {
        case "P":
            console.log("Pendente")
            break
        case "A":
            console.log("Aceito")
            break
        case "S":
            console.log("Saiu para entrega")
            break
        case "E":
            console.log("Entregue")
            break
        case "C":
            console.log("Cancelado")
            break
        default:
            console.log("Status inválido")
            break
    }

    switch (estatus) {
        case "P":
        case "A":
            console.log("Ainda pode ser cancelado")
            break
    
        case "S":
        case "E":
        case "C":
            console.log("Não pode mais ser cancelado")
            break

        default:
            console.log("Inválido")
            break
    }