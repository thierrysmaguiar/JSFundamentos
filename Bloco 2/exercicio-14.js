// **14. Entrada à prova de erro.**
// Leia um valor com `prompt()` e trate cada caso:

// 1 - usuário clicou em Cancelar (`null`): `Operação cancelada`
// 2 - campo vazio (`""`): ``Operação cancelada``
// 3 - não é número: `Valor inválido`
// 4 - número: exiba o dobro dele

// Teste `==` e `===` com `null` e escreva num comentário o que mudou.

let valor = Number(prompt("Digite o valor: "))

    if (valor == null) {
       
       console.log("Operação cancelada")
       // com == aparece certinho o "Operação cancelada"
    }
    
    // else if (valor === null) {
        
    // console.log("Operação cancelada")
       // com === aparece certinho o "Operação cancelada" tambem
   
    // }
   
    else if (valor = "") {

        console.log("Operação cancelada")
        //  Não aparece nada

    } else if (valor = NaN) {
       
        console.log("Valor inválido")
        //  Não aparece a mensagem, só aparece um NaN

    } else if (valor = Number) {
       
       let resultado = Number * 2

        console.log("Número dobrado: " + resultado)
        // Aparece a mensagem, mas no lugar do número dobrado aparece um NaN

    }