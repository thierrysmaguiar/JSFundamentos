// **12. Prioridade do chamado.**
// Leia a urgência (1 a 3) e o impacto (1 a 3) de um chamado de suporte.
// Classifique:

// - urgência 3 e impacto 3: `P1 Crítico`
// - soma 5: `P2 Alto`
// - soma 3 ou 4: `P3 Médio`
// - demais: `P4 Baixo`

let urgencia = Number(prompt("De 1 á 3, qual á taxa de urgência?"))

let impacto = Number(prompt("De 1 á 3, qual á taxa de impacto?"))

let prioridade = urgencia + impacto

    if (prioridade === 6) {

        console.log('P1 Crítico')
        
    } else if (prioridade === 5 ) {
        
        console.log('P2 Alto')
        
    } else if (prioridade === 4 || prioridade === 3) {
        
        console.log('P3 Médio')
        
    } else if (prioridade === 2 || prioridade === 1) {
        
        console.log('P4 Baixo')

    }