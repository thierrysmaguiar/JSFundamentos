// **25. Apuração da eleição do grêmio.**
// Leia a quantidade de votos 
// e depois cada voto (1, 2 ou 3 para candidatos, 0 para nulo).
// Exiba o total de cada um,
// os nulos, o vencedor ou se houve empate.

let eleitores = 0

let Maria = 0

let Roberto = 0

let Leandro = 0

let Nulo = 0

    while (eleitores < 12) {
        
        let voto = Number(prompt("Insira o seu voto:\nCandidatos\nMaria - 1\nRoberto - 2\nLeandro - 3\nNulo - 0"))        

        if (voto === 1) {
            
            console.log("Você votou em Maria")

                Maria++

                eleitores++

        } else if (voto === 2) {
            
            console.log("Você votou em Roberto")

                Roberto++

                eleitores++

        } else if (voto === 3) {

            console.log("Você votou em Leandro")

                Leandro++
        
                eleitores++

        } else if (voto === 0) {

            console.log("Você votou nulo")

                Nulo++

                eleitores++
            
            } else if (voto != 1 && voto != 2 && voto != 3 && voto != 0) {
                
            console.log("O valor inserido é inválido, tente novamente")

        }

    }

    if (Nulo > Maria && Nulo > Roberto && Nulo > Leandro) {
        
        console.log("TODOS OS VOTOS FORAM NULOS")

    } else if (Maria > Roberto && Maria > Leandro) {
        
        console.log(`Resultado:\nMaria: ${Maria}\nRoberto: ${Roberto}\nLeandro: ${Leandro}\nNulos: ${Nulo}`)
        console.log("Maria venceu")
        
    } else if (Roberto > Maria && Roberto > Leandro) {
            
        console.log(`Resultado:\nMaria: ${Maria}\nRoberto: ${Roberto}\nLeandro: ${Leandro}\nNulos: ${Nulo}`)
        console.log("Roberto venceu")

    } else if (Leandro > Roberto && Leandro > Maria) {
    
        console.log(`Resultado:\nMaria: ${Maria}\nRoberto: ${Roberto}\nLeandro: ${Leandro}\nNulos: ${Nulo}`)
        console.log("Leandro venceu")

    } else if (Maria === Roberto && Roberto > Leandro) {
            
        console.log(`Resultado:\nMaria: ${Maria}\nRoberto: ${Roberto}\nLeandro: ${Leandro}\nNulos: ${Nulo}`)
        console.log("Maria e Roberto empataram")

    } else if (Maria === Leandro && Leandro > Roberto) {

        console.log(`Resultado:\nMaria: ${Maria}\nRoberto: ${Roberto}\nLeandro: ${Leandro}\nNulos: ${Nulo}`)
        console.log("Maria e Leandro empataram")

    } else if (Roberto === Leandro && Leandro > Maria) {
            
        console.log(`Resultado:\nMaria: ${Maria}\nRoberto: ${Roberto}\nLeandro: ${Leandro}\nNulos: ${Nulo}`)
        console.log("Roberto e Leandro empataram")

    } else if (Maria === Roberto && Roberto === Leandro) {

        console.log(`Resultado:\nMaria: ${Maria}\nRoberto: ${Roberto}\nLeandro: ${Leandro}\nNulos: ${Nulo}`)
        console.log("Todos empataram")

    }