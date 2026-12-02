// 6. Etanol ou gasolina?
// Leia o preço dos dois combustíveis.
// Se o etanol custar até 70% do preço da gasolina, ele compensa.
// Exiba qual abastecer e a diferença percentual.

let etanol = parseFloat(prompt("Qual o preço do etanol?")).toFixed(2)

let gasolina = parseFloat(prompt("Qual o preço da gasolina?")).toFixed(2)

let percentual

let gasolina_70 = (gasolina * 0.7).toFixed

if (etanol <= gasolina_70) {
   
    console.log("O etanol está mais barato que a gasolina")
   
    percentual = etanol / gasolina * 100
   
    console.log("Compensa usar etanol para abastecer, o diferença percentual entre eles é de " + percentual + " %")
   
} else if (etanol > gasolina_70) {
   
    console.log("O etanol está mais caro que a gasolina")
   
    percentual = gasolina / etanol * 100

    console.log("Compensa usar gasolina para abastecer, o diferença percentual entre eles é de " + percentual)

}