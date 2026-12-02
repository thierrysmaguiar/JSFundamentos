// **11. Qual plano de celular?**
// - Plano A: R$ 55 fixo, até 20 GB
// - Plano B: R$ 30 com 5 GB, mais R$ 3 por GB extra

// Leia quantos GB a pessoa usa por mês e informe o plano mais barato e a economia.
// Se usar mais de 20 GB, o plano A não serve.

let gb = Number(prompt("Quantos GB você usa por mês?"))

    if (gb <= 20) {
       
        console.log("O melhor plano para você é o A, você tem R$ 25,00 para apagar á mais que o plano B\nNo entanto como o plano é fixo, não paga mais")
       
    } else if (gb > 20) {
       
        console.log("O melhor plano para você é o B, tendo R$ 25,00 de econômia em constraste com o plano A\nNo entanto com o uso de pelo menos 16 GB, a conta sai mais caro que o A")

    }