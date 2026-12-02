// 24. Poupança programada.
// Leia o depósito mensal e a quantidade de meses.
// O rendimento é de 0,5% ao mês.
// Exiba o saldo mês a mês e o total rendido no final.

let depo_mensal = parseFloat(prompt("Qual o depósito mensal?"))

let meses_totais = Number(prompt("Qual a quantidade de mesês?"))

const mes_tot = [meses_totais]

let rendi = 0.5

let rendi_mes

let total

for (let i = 0; i === mes_tot.length; i++) {

    if (i === 0) {
        
        // redimento do primeiro mês
        rendi_mes = rendi * depo_mensal
    //  40        = 0,08  * 500

        // rendimento do mês somado com depósito
        total = rendi_mes + depo_mensal
    //  540      40        + 500

        console.log(i)

    } else if (i > 0) {

        // soma do que já tem, com depósito mensal
        let total_depo = total + depo_mensal
    //      1040       = 540   + 500
        
        // redimento dos mesês em diante
        rendi_mes = rendi * (total_depo)
    //  83,20       0,08  *  1040

    // rendimento do mês somado com o depósito
        total = rendi_mes + total_depo 
    //  11232 = 83,20     + 1040

        console.log(i)

    }

}

    console.log(``)