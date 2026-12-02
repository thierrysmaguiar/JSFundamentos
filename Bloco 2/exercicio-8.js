// **8. Bilheteria do cinema.
// ** Ingresso de R$ 40.
// Leia idade, se é estudante (`s`/`n`) e o dia da semana.
//  Tem meia quem tem menos de 12 anos, 60 ou mais, ou é estudante.
//  Às terças, todos pagam meia.
//  Exiba o valor final.

let meia

let Ingresso = (40.0).toFixed(2)

let idade = Number(prompt("Qual é a sua idade?"))

let estudante = prompt("Você é estudante? (s/n)")

let dia_semana = prompt("Que dia da semana é hoje? (Exemplo: Segunda)")

if (idade <= 12 || idade >= 60) {
   
    meia = (Ingresso / 2).toFixed(2)
    console.log("Você tem direito a meia por idade, então o ingresso fica R$ " + meia + " no total")

} else if (estudante == "s") {
   
    meia = (Ingresso / 2).toFixed(2)
    console.log("Você tem direito a meia por ser estudante, então o ingresso fica R$ " + meia + " no total")
   
} else if (dia_semana === "Terça") {
   
    meia = (Ingresso / 2).toFixed(2)
    console.log("Você tem direito a meia por hoje ser terça-feira, então o ingresso fica R$ " + meia + " no total")

} else {

    console.log("Você não tem acesso a meia, seu valor é completo e se mantem em R$ " + Ingresso)

}