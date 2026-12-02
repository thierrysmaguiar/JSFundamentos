// **29. O computador adivinha.**
// O usuário pensa em um número de 1 a 100.
// O programa chuta e o usuário responde `maior`,`menor` ou `acertou`.
// O programa deve sempre chutar o meio do intervalo restante.
// Exiba em quantas tentativas acertou.

let número = Number(prompt("Pense em um número de 1 a 100\n(Depois clique em ok, e o computador vai tentar adivinhar seu número)"))
//73

let teto = 100

let chao = 1

let num_aleatório = Math.floor((chao + teto) / 2)
// 50,5 -> 50

let attempts = 0

let tentativa = prompt(`Seu número é... ${num_aleatório}!\n(maior, menor ou certo)`)
//maior -> if com while
//menor -> else if com while

    if (tentativa === "maior") {
        
        while (tentativa != "acerto") {

                // Primeira parada
                if (tentativa === "maior") {
                    
                    chao = 1 + num_aleatório
                //   51  = 1 + 50

                    num_aleatório = Math.floor((chao + teto) / 2)
                //        75      =             (51 + 100) /  2
                
                attempts++

                // Segunda parada
                } else if (tentativa === "menor") {
                    
                    teto = 1 - num_aleatório
                //   74  = 1 - 75

                    num_aleatório = Math.floor((chao + teto) / 2)
                //        62      =             (51 + 74) /  2

                attempts++

                }

            tentativa = prompt(`Seu número é... ${num_aleatório}!\n(maior, menor ou certo)`)
            //menor

        }

    } else if (tentativa === "menor") {

            while (tentativa != "acerto") {

                // Primeira parada
                if (tentativa === "menor") {
                    
                    teto = 1 - num_aleatório
                //   49  = 1 - 50

                    num_aleatório = Math.floor((chao + teto) / 2)
                //        25      =             (1 + 49) /  2
                
                attempts++

                // Segunda parada
                } else if (tentativa === "maior") {
                    
                    chao = 1 + num_aleatório
                //   26  = 1 + 25

                    num_aleatório = Math.floor((chao + teto) / 2)
                //        62      =             (26 + 49) /  2

                attempts++

                }
            
            }
            
            tentativa = prompt(`Seu número é... ${num_aleatório}!\n(maior, menor ou certo)`)
            //menor

    } else if (tentativa === "acertou") {
            
        attempts++

    }

        console.log(`
            
        O número correto é ${num_aleatório}\n
        O total de tentativas relaizadas foi ${attempts}

        `)