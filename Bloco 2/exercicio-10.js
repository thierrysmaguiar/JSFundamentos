// **10. Margem consignável.
// ** Leia o salário e o valor da parcela de um empréstimo.
//  A parcela pode comprometer no máximo 30% do salário.
//  Exiba `Aprovado` ou `Negado` e, se negado, qual seria a parcela máxima permitida.

let salario = (parseFloat(prompt("Qual seu salário?"))).toFixed(2)

let emprestimo = parseFloat(prompt("Qual o valor da parcela do empréstimo?"))

let parcela = (0.3 * salario)

    if (parcela >= emprestimo) {
       
        console.log("Seu emprestimo foi aprovado por estar dentro de seu limite!")

    } else if (parcela < emprestimo) {
       
        console.log("Seu emprestimo foi negado, sua parcela máxima só vai até R$ " + parcela)
       
    }