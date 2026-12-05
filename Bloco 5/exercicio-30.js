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
let pagamento
let troco
let total

let faturamento_total = 0.00

let final_while

let A1_estoque = 3
let A2_estoque = 2
let B1_estoque = 2
let B2_estoque = 1

let snacks_machine = ""

while (snacks_machine != "SAIR") {
    
    let snacks_machine1 = prompt(`Bem vindo á Máquina de Snacks!\nSelecione o Código do produto desejado:\nA1-Água R$ 3.50\nA2-Refrigerante R$ 6.00\nB1-Salgadinho R$ 7.50\nB2-Chocolate R$ 5.00\nSe desejar encerrar o serviço, insira "sair"`)
    
        if (snacks_machine1 != undefined && snacks_machine1 != null) {
            snacks_machine = snacks_machine1.toUpperCase()

        } else {
            console.log("Fora feito CANCELAMENTO, de Reload para nova tentativa")
            break

        }

            switch (snacks_machine) {
                case "A1":
                    if (A1_estoque > 0) {   
                        produto = "Água"
                        preço = 3.50
                        estoque = A1_estoque

                    } else {
                        console.log(`O produto está fora de estoque`)
                        alert(`O produto está fora de estoque`)

                    }

                    break;
                case "A2":
                    if (A1_estoque > 0) {   
                        produto = "Refrigerante"
                        preço = 6.00
                        estoque = A2_estoque

                    } else {
                        console.log(`O produto está fora de estoque`)
                        alert(`O produto está fora de estoque`)

                    }

                    break;
                case "B1":
                    if (A1_estoque > 0) {   
                        produto = "Salgadinho"                
                        preço = 7.50
                        estoque = B1_estoque

                    } else {
                        console.log(`O produto está fora de estoque`)
                        alert(`O produto está fora de estoque`)

                    }

                    break;
                    case "B2":
                    if (A1_estoque > 0) {   
                        produto = "Chocolate"                
                        preço = 5.00
                        estoque = B2_estoque

                    } else {
                        console.log(`O produto está fora de estoque`)
                        alert(`O produto está fora de estoque`)

                    }

                    break;
                default:
                    break;
            }

        while (final_while != 1) {

            pagamento = parseFloat(prompt(`${produto} custa R$ ${preço.toFixed(2)}\nPor favor insira o valor correspondete:`))

            if (pagamento > preço && estoque > 0) {
                troco = pagamento - preço
                console.log(`R$ ${preço.toFixed(2)} de valor cobrado\nSeu troco é de R$ ${troco.toFixed(2)}\nCompra realizada com sucesso!`)
                alert(`R$ ${preço.toFixed(2)} de valor cobrado\nSeu troco é de R$ ${troco.toFixed(2)}\nCompra realizada com sucesso!`)
                
                faturamento_total += preço
                estoque--

                final_while = 1

            } else if (pagamento === preço && estoque > 0) { 
                console.log(`R$ ${preço.toFixed(2)} de valor cobrado\nCompra realizada com sucesso!`)
                alert(`R$ ${preço.toFixed(2)} de valor cobrado\nCompra realizada com sucesso!`)
                
                faturamento_total += preço
                estoque--

                final_while = 1

            } else {
                console.log(`Pagamento inválido ou incorreto\nPor favor tente novamento`)
                alert(`Pagamento inválido ou incorreto\nPor favor tente novamento`)

            }
        }

        final_while = 0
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

    faturamento_total = (Agua + Refrigerante + Salgadinho + Chocolate).toFixed(2)

    console.log(`O faturamento total fora de: R$ ${faturamento_total}\n
    Foram vendidos:
    Água: ${Agua}
    Refrigerante: ${Refrigerante}
    Salgadinho: ${Salgadinho}
    Chocolate: ${Chocolate}
    Totalizando ${total} de Produtos vendidos`)

    alert(`O faturamento total fora de: R$ ${faturamento_total}\n
    Foram vendidos:
    Água: ${Agua}
    Refrigerante: ${Refrigerante}
    Salgadinho: ${Salgadinho}
    Chocolate: ${Chocolate}
    Totalizando ${total} de Produtos vendidos`)