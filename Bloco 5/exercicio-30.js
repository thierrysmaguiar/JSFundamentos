//  // **30. Desafio integrador: máquina de snacks.**

// // | Código |   Produto    |  Preço  | Estoque |
// // |  ---   |      ---     |   ---   |   ---   |
// // | A1     |   Água       | R$ 3,50 |    3    |
// // | A2     | Refrigerante | R$ 6,00 |    2    |
// // | B1     |  Salgadinho  | R$ 7,50 |    2    |
// // | B2     |  Chocolate   | R$ 5,00 |    1    |

// // A máquina fica ligada até o usuário digitar `sair`.
// // A cada compra: escolher o produto (`switch`),
// // inserir dinheiro até cobrir o preço (`while`),
// // calcular o troco e baixar o estoque.
// // Produto esgotado não pode ser vendido.
// // Ao desligar, exiba o faturamento total e quantas vendas foram feitas.

let produto
let preço
let estoque
let final_while
let pagamento
let pagamento2
let troco
let total = 0

let faturamento_total = 0.00

let A1_estoque = 3
let A2_estoque = 2
let B1_estoque = 2
let B2_estoque = 1

let snacks_machine = ""

let snacks_machine1 = ""

while (snacks_machine1 != "sair") {
    
    snacks_machine1 = prompt(`Bem vindo á Máquina de Snacks!\nSelecione o Código do produto desejado:\nA1-Água R$ 3.50\nA2-Refrigerante R$ 6.00\nB1-Salgadinho R$ 7.50\nB2-Chocolate R$ 5.00\nSe desejar encerrar o serviço, insira "sair"`)
    
        if (snacks_machine1 != undefined && snacks_machine1 != null) {
            snacks_machine = snacks_machine1.toUpperCase()

                switch (snacks_machine) {
                case "SAIR":
                    snacks_machine1 = "sair"
                    
                    break
                case "A1":
                    if (A1_estoque > 0) {   
                        produto = "Água"
                        preço = 3.50
                        estoque = A1_estoque

                    } else {
                        console.log(`O produto está fora de estoque`)
                        alert(`O produto está fora de estoque`)

                    }

                    break
                case "A2":
                    if (A2_estoque > 0) {   
                        produto = "Refrigerante"
                        preço = 6.00
                        estoque = A2_estoque

                    } else {
                        console.log(`O produto está fora de estoque`)
                        alert(`O produto está fora de estoque`)

                    }

                    break
                case "B1":
                    if (B1_estoque > 0) {   
                        produto = "Salgadinho"                
                        preço = 7.50
                        estoque = B1_estoque

                    } else {
                        console.log(`O produto está fora de estoque`)
                        alert(`O produto está fora de estoque`)

                    }

                    break
                    case "B2":
                    if (B2_estoque > 0) {   
                        produto = "Chocolate"                
                        preço = 5.00
                        estoque = B2_estoque

                    } else {
                        console.log(`O produto está fora de estoque`)
                        alert(`O produto está fora de estoque`)

                    }

                    break
                default:
                    break
            }

            if (estoque > 0) {

                while (final_while != 1) {

                    pagamento = parseFloat(prompt(`${produto} custa R$ ${preço.toFixed(2)}\nPor favor insira o valor correspondete:\n\nEm caso de desistência clique em Cancelar`))

                    pagamento2 = String(pagamento)

                    if (pagamento > preço) {
                        troco = pagamento - preço
                        console.log(`R$ ${preço.toFixed(2)} de valor cobrado\nSeu troco é de R$ ${troco.toFixed(2)}\nCompra realizada com sucesso!`)
                        alert(`R$ ${preço.toFixed(2)} de valor cobrado\nSeu troco é de R$ ${troco.toFixed(2)}\nCompra realizada com sucesso!`)
                        
                        faturamento_total += preço
                        
                            switch (snacks_machine) {
                                case "A1":
                                    A1_estoque--        
                                    break;
                                case "A2":
                                    A2_estoque--
                                    break;
                                case "B1":
                                    B1_estoque--
                                    break;
                                case "B2":
                                    B2_estoque--
                                    break;
                                default:
                                    break;
                            }

                        final_while = 1

                    } else if (pagamento === preço) { 
                        console.log(`R$ ${preço.toFixed(2)} de valor cobrado\nCompra realizada com sucesso!`)
                        alert(`R$ ${preço.toFixed(2)} de valor cobrado\nCompra realizada com sucesso!`)
                        
                        faturamento_total += preço
                        
                            switch (snacks_machine) {
                                case "A1":
                                    A1_estoque--        
                                    break;
                                case "A2":
                                    A2_estoque--
                                    break;
                                case "B1":
                                    B1_estoque--
                                    break;
                                case "B2":
                                    B2_estoque--
                                    break;
                                default:
                                    break;
                            }

                        final_while = 1

                    } else if (pagamento2 === "NaN") {
                    
                        final_while = 1

                    } else {
                        console.log(`Pagamento inválido ou incorreto\nPor favor tente novamento`)
                        alert(`Pagamento inválido ou incorreto\nPor favor tente novamento`)

                    }
                }
            }

            estoque = 0
            final_while = 0

        } else if (snacks_machine1 === null) {

            console.log(`Foi feito o Reload da página\n(As informações foram restadas)`);
            alert(`Foi feito o Reload da página\n(As informações foram restadas)`)

        }

}

        console.log(`Desligamento bem sucedido, agradecemos sua preferência`)
        alert(`Desligamento bem sucedido, agradecemos sua preferência`)

    A1_estoque = 3 - A1_estoque
    A2_estoque = 2 - A2_estoque
    B1_estoque = 2 - B1_estoque
    B2_estoque = 1 - B2_estoque
    
    let Agua = A1_estoque * 3.50
    let Refrigerante = A2_estoque * 6.00
    let Salgadinho = B1_estoque * 7.50
    let Chocolate = B2_estoque * 5.00
    
    total = A1_estoque + A2_estoque + B1_estoque + B2_estoque

    console.log(`Foram vendidos:\nÁgua: ${A1_estoque} vendidas -> R$ ${Agua.toFixed(2)}\nRefrigerante: ${A2_estoque} vendidas -> R$ ${Refrigerante.toFixed(2)}\nSalgadinho: ${B1_estoque} vendidas -> R$ ${Salgadinho.toFixed(2)}\nChocolate: ${B2_estoque} vendidas -> R$ ${Chocolate.toFixed(2)}\n\nTotalizando ${total} de Produtos vendidos\nE faturamento Total R$ ${faturamento_total.toFixed(2)}`)
    
    alert(`Foram vendidos:\nÁgua: ${A1_estoque} vendidas -> R$ ${Agua.toFixed(2)}\nRefrigerante: ${A2_estoque} vendidas -> R$ ${Refrigerante.toFixed(2)}\nSalgadinho: ${B1_estoque} vendidas -> R$ ${Salgadinho.toFixed(2)}\nChocolate: ${B2_estoque} vendidas -> R$ ${Chocolate.toFixed(2)}\n\nTotalizando ${total} de Produtos vendidos\nE faturamento Total R$ ${faturamento_total.toFixed(2)}`)