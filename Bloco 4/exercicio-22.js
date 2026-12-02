// **22. Palíndromo.**
// Leia uma palavra,
// inverta com um `for` decrescente
// e informe se ela é um palíndromo (ex: `arara`, `radar`).

let palavra = prompt("Qual palavra deseja inserir?")

const palavra1 = palavra

let PalavraInvertida = ""

// Começa no último índice (length - 1) e vai até 0
for (let i = palavra.length - 1; i >= 0; i--) {
  PalavraInvertida += palavra1[i]

}
    console.log(`${PalavraInvertida} e ${palavra}`)

    if (PalavraInvertida == palavra) {

        console.log("A palavra é um Palíndromo")
        
    } else if (PalavraInvertida != palavra) {
        
        console.log("A palavra não é um Palíndromo")

    }