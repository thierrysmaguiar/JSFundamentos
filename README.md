É necessário entrar no index.html do bloco em questão, e mudar o nome do main.js de exercicio que deseja testar
isso claro tem de ser feito no src="" do index.html do bloco em que está o exercicio.js em questão

exemplo:

<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>JSFundamentos</title>
</head>
<body>
    <h1>Exercicios - JSFundamentos</h1>
    <script src="exercicio-.js"></script>
<!-- exemplo para funcionar: -->
<!-- <script src="exercicio-24s"></script> -->
<!-- claro tambem sendo necessário abrir o live server com no index.html em questão -->
</body>
</html>
___________________________________________________________________________________________________________________________________

Bloco 1: Variáveis, operadores e console =========================================================================================

1 até 5
___________________________________________________________________________________________________________________________________

Bloco 2: Comparações, if, else e else if =========================================================================================

6 até 14
___________________________________________________________________________________________________________________________________

Bloco 3: switch ==================================================================================================================

15 até 19
___________________________________________________________________________________________________________________________________

Bloco 4: for ==================================================================================================================

20 até 25
___________________________________________________________________________________________________________________________________

Bloco 5: while ===================================================================================================================

26 até 30
___________________________________________________________________________________________________________________________________

30 - Legado

// **30. Desafio integrador: máquina de snacks.**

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

// let A1_ = 3
// let A2_ = 2
// let B1_ = 2
// let B2_ = 1

// let final

// let Jubilo

// let troco

//         let snacks_machine1 = prompt(`Bem vindo á Máquina de Snacks!\nSelecione o Código do produto desejado:\nA1-Água R$ 3.50\nA2-Refrigerante R$ 6.00\nB1-Salgadinho R$ 7.50\nB2-Chocolate R$ 5.00\nSe desejar encerrar o serviço, insira "sair"`)

//         const snacks_machine = snacks_machine1.toUpperCase()

//         switch (snacks_machine) {
//             case "A1":
//                 Jubilo = A1_

//                 break;
//             case "A2":
//                 Jubilo = A2_

//                 break;
//             case "B1":
//                 Jubilo = B1_

//                 break;
//             case "B2":
//                 Jubilo = B2_
               
//                 break;
//             default:
//                 Jubilo = "SAIR"
//                 break;
//         }

//         while (Jubilo != "SAIR") {

//             if (Jubilo > 0) {

//                 switch (Jubilo) {
//                     case A1_:
                        
//                         pagamento

//                             while (final != false) {
                                
//                                 pagamento = parseFloat(prompt("Escolheu água de R$ 3.50\nPor favor insira o respectivo valor:"))

//                                 if (pagamento === 3.50) {
                                    
//                                     console.log("Pagamento efetuado com sucesso")
//                                     alert("Pagamento efetuado com sucesso")

//                                     A1_--

//                                     pagamento = false

//                                 } else if (pagamento > 3.50) {
                                    
//                                     troco = (pagamento - 3.50).toFixed(2)

//                                     console.log("Pagamento efetuado com sucesso\nSeu troco é de R$ " + troco)
//                                     alert("Pagamento efetuado com sucesso\nSeu troco é de R$ " + troco)

//                                     A1_--

//                                     pagamento = false

//                                 } else if (pagamento != Number && pagamento < 3.50) {

//                                     console.log("Valor incorreto, tente novamente")
//                                     alert("Valor incorreto, tente novamente")
                                    
//                                 }

//                             }

//                         break;
//                     case A2_:

//                         pagamento

//                             while (final != false) {
                                
//                                 pagamento = parseFloat(prompt("Escolheu refrigerante de R$ 6.00\nPor favor insira o respectivo valor:"))

//                                 if (pagamento === 6.00) {
                                    
//                                     console.log("Pagamento efetuado com sucesso")
//                                     alert("Pagamento efetuado com sucesso")

//                                     A2_--

//                                     pagamento = false

//                                 } else if (pagamento > 6.00) {
                                    
//                                     troco = (pagamento - 6.00).toFixed(2)

//                                     console.log("Pagamento efetuado com sucesso\nSeu troco é de R$ " + troco)
//                                     alert("Pagamento efetuado com sucesso\nSeu troco é de R$ " + troco)

//                                     A2_--

//                                     pagamento = false

//                                 } else if (pagamento != Number && pagamento < 6.00) {

//                                     console.log("Valor incorreto, tente novamente")
//                                     alert("Valor incorreto, tente novamente")

//                                 }

//                             }

//                         break;
//                     case B1_:

//                         pagamento

//                                 while (final != false) {
                                
//                                 pagamento = parseFloat(prompt("Escolheu salgadinho de R$ 7.50\nPor favor insira o respectivo valor:"))

//                                 if (pagamento === 7.50) {
                                    
//                                     console.log("Pagamento efetuado com sucesso")
//                                     alert("Pagamento efetuado com sucesso")

//                                     B1_--

//                                     pagamento = false

//                                 } else if (pagamento > 7.50) {
                                    
//                                     troco = (pagamento - 7.50).toFixed(2)

//                                     console.log("Pagamento efetuado com sucesso\nSeu troco é de R$ " + troco)
//                                     alert("Pagamento efetuado com sucesso\nSeu troco é de R$ " + troco)

//                                     B1_--

//                                     pagamento = false

//                                 } else if (pagamento != Number && pagamento < 7.50) {

//                                     console.log("Valor incorreto, tente novamente")
//                                     alert("Valor incorreto, tente novamente")
                                    
//                                 }

//                             }

//                         break;
//                     case B2_:

//                         pagamento 

//                             while (final != false) {
                                
//                                 pagamento = parseFloat(prompt("Escolheu chocolate de R$ 5.00\nPor favor insira o respectivo valor:"))

//                                 if (pagamento === 5.00) {
                                    
//                                     console.log("Pagamento efetuado com sucesso")
//                                     alert("Pagamento efetuado com sucesso")

//                                     B2_--

//                                     pagamento = false

//                                 } else if (pagamento > 5.00) {
                                    
//                                     troco = (pagamento - 5.00).toFixed(2)

//                                     console.log("Pagamento efetuado com sucesso\nSeu troco é de R$ " + troco)
//                                     alert("Pagamento efetuado com sucesso\nSeu troco é de R$ " + troco)

//                                     B2_--

//                                     pagamento = false

//                                 } else if (pagamento != Number && pagamento < 5.00) {

//                                     console.log("Valor incorreto, tente novamente")
//                                     alert("Valor incorreto, tente novamente")

//                                 }

//                             }

//                         break;
//                     default:
                        
//                         console.log("Produto inválido, tente novamente")
//                         alert("Produto inválido, tente novamente")

//                         break;
//                 }

//             } else if (Jubilo === 0 || Jubilo != Number) {
                
//                 console.log("O código inserido ou se encontra esgotado, ou é inexistente");
//                 alert("O código inserido ou se encontra esgotado, ou é inexistente");
                
//             }

//             final = 1

//             snacks_machine1 = prompt(`Bem vindo á Máquina de Snacks!\nSelecione o Código do produto desejado:\nA1-Água R$3.50\nA2-Refrigerante R$6.00\nB1-Salgadinho R$7.50\nB2-Chocolate R$ 5.00\nSe desejar encerrar o serviço, insira "sair"`)

//             switch (snacks_machine) {
//                 case "A1":
//                     Jubilo = A1_

//                     break;
//                 case "A2":
//                     Jubilo = A2_

//                     break;
//                 case "B1":
//                     Jubilo = B1_

//                     break;
//                 case "B2":
//                     Jubilo = B2_
                
//                     break;
            
//                 default:
//                     Jubilo = "sair"
//                     break;

//             }

//         }

//         console.log(`Desligamento bem sucedida, agradecemos sua preferência`)
//         alert(`Desligamento bem sucedida, agradecemos sua preferência`)

//     let Agua = 3 - A1_
//     let Refrigerante = 2 - A2_
//     let Salgadinho = 2 - B1_
//     let Chocolate = 1 - B2_

//     let total = Agua + Refrigerante + Salgadinho + Chocolate
    
//     let Agua2 = Agua * 3.50
//     let Refrigerante2 = Refrigerante * 6.00
//     let Salgadinho2 = Salgadinho * 7.50
//     let Chocolate2 = Chocolate * 5.00

//     let faturamento = (Agua2 + Refrigerante2 + Salgadinho2 + Chocolate2).toFixed(2)

//     console.log(`O faturamento total fora de: R$ ${faturamento}\n
//     Foram vendidos:
//     Água: ${Agua}
//     Refrigerante: ${Refrigerante}
//     Salgadinho: ${Salgadinho}
//     Chocolate: ${Chocolate}
//     Totalizando ${total} de Produtos vendidos`)

//     alert(`O faturamento total fora de: R$ ${faturamento}\n
//     Foram vendidos:
//     Água: ${Agua}
//     Refrigerante: ${Refrigerante}
//     Salgadinho: ${Salgadinho}
//     Chocolate: ${Chocolate}
//     Totalizando ${total} de Produtos vendidos`)
    
    
