// 5. Custo da viagem.
// Leia a distância até o destino em km,
// o consumo do carro em km/l e o preço do litro.
// Exiba o custo de ida e volta e o custo por km.

let destino = Number(prompt("Qual a distância até o destino? (Em km)"))

let km_l = Number(prompt("Quantos kilometros o carro percorre com 1 litro?"))

let litro = parseFloat(prompt("Qual o preço do litro?")).toFixed(2)

let custo = destino * litro

let ida_volta = custo * 2

let litro_v = km_l / litro

console.log("O custo de ida será de R$ " + custo + ", sendo tambem o custo de volta\nO custo total será de R$ " + ida_volta + "\n O custo por km é " + litro_v)