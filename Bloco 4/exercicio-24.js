// 24. Poupança programada.
// Leia o depósito mensal e a quantidade de meses.
// O rendimento é de 0,5% ao mês.
// Exiba o saldo mês a mês e o total rendido no final.

let depo_mensal = parseFloat(prompt("Qual o depósito mensal? (Exemplo: 547.38)"))

let meses_totais = Number(prompt("Qual a quantidade de mesês?"))

let rendi = 0.005

let rendi_mes

let total

for (let i = 1; i <= meses_totais; i++) {

    if (i === 1) {
        
        // redimento do primeiro mês
        rendi_mes = rendi * depo_mensal
    //  40        = 0,08  * 500

        // rendimento do mês somado com depósito
        total = (rendi_mes + depo_mensal)
    //  540      40        + 500

        console.log(`Mês ${i} - R$ ${total.toFixed(2)}`)

    } else if (i > 1) {

        // soma do que já tem, com depósito mensal
        let total_depo = total + depo_mensal
    //      1040       = 540   + 500
        
        // redimento dos mesês em diante
        rendi_mes = rendi * total_depo
    //  83,20       0,08  *  1040

    // rendimento do mês somado com o depósito
        total = rendi_mes + total_depo 
    //  11232 = 83,20     + 1040

        console.log(`Mês ${i} - R$ ${total.toFixed(2)}`)

    }

}

    let rendi_final = total - depo_mensal

    console.log(`Valor inicial: R$ ${depo_mensal.toFixed(2)}\nValor final: R$ ${total.toFixed(2)}\nRendimento ao mês: R$ ${rendi}\nTotal rendimento final: R$ ${rendi_final.toFixed(2)}`)
