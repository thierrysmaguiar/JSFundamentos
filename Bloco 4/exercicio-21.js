// **21. Escada de blocos.**
// Leia uma altura N e desenhe uma escada com `#` alinhada à direita.
// Proibido usar `repeat()`.

// ```
//    #
//   ##
//  ###
// ####
// ```

let altura = Number(prompt("Qual a altura da torre?"))
// 92 é o limite desse prompt

let limite = altura

let largura = 1

let attempts = 0

while (attempts != limite) {

        if (attempts === 0) {

            const espacos = Array(altura).fill(" ").join("")

            console.log(espacos + "#")

            attempts++

        } else if (attempts != 0) {

            for (let i = 1; i <= altura; i++) {

            largura = largura + 1

            altura = altura - 1

            const espacos = Array(altura).fill(" ").join("")
        
            const hashtag = Array(largura).fill("#").join("")

            console.log(espacos + hashtag)
            
            attempts++
            }

        }

    }