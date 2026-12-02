// **23. Raio-x da frase.**
// Leia uma frase e conte
// vogais, A, E, I, O e U
// consoantes, B, C, D, F, G, H, J, K, L, M, N, P, Q, R, S, T, V, W, X, Y, Z
// espaços " "
// e números. Number
// Use `for` para percorrer e `switch` para classificar as vogais.

let frase1 = prompt("Digite a frase:")

const frase = frase1.toUpperCase()
//transforma todo texto em maiúsculo
//feito para não precisar duplicar o tamanho do switch

let contador_v = 0
let contador_c = 0
let contador_e = 0
let contador_n = 0

for (const letra of frase) {

    // 1. switch que verifica as vogais e conta

    switch (letra) {

        case "A":
        case "E":
        case "I":
        case "O":
        case "U":
            contador_v++
            break
        default:
            break
    }

    // 2. switch que verifica as consoantes e conta

    switch (letra) {
        case "B":
        case "C":
        case "D":
        case "F":
        case "G":
        case "H":
        case "J":
        case "K":
        case "L":
        case "M":
        case "N":
        case "P":
        case "Q":
        case "R":
        case "S":
        case "T":
        case "V":
        case "W":
        case "X":
        case "Y":
        case "Z":
            contador_c++
            break
        default:
            break
    }

    // 3. Verifica os espaços, e conta
    // espaços são dados por " ", e não por ""

    switch (letra) {
        case " ":
            contador_e++
            break
        default:
            break
    }

    // 4. Verifica os números, e conta

    if (letra>= "0" && letra <= "9") {
            contador_n++
    }

}

console.log(`Tem ${contador_v} vogais\n${contador_c} consoantes\n${contador_e} espaços\n${contador_n} números`)