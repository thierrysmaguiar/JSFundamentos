// **28. Quando o dinheiro dobra?**
// Leia o valor investido e a taxa de rendimento mensal.
// Exiba quantos meses são necessários para o valor dobrar.

let valor_investido = Number(prompt("Qual o valor do investimento? (Exemplo: 731)"))

let taxa_rendimento_mensal = parseFloat(prompt("Qual a taxa do rendimento mensal? (Exemplo: 0.08)"))

let mês = 0

let acumulado = 0

let valor_dobrado = (valor_investido * 2)

while (valor_dobrado > acumulado) {
        
        if (acumulado === 0) {

        let rendi = taxa_rendimento_mensal + 1.0

        let total_mês = valor_investido * rendi

        acumulado += total_mês

        mês++

        } else if (acumulado > 0) {
            
        let rendi = taxa_rendimento_mensal + 1.0

        let total_mês = acumulado * rendi

        acumulado += total_mês

        mês++

        }    

    }

    console.log(`O valor do investimento será dobrado em ${mês} mesês`)