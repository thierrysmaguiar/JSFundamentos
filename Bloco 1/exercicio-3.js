// 3. Tempo de download.
// Leia o tamanho de um arquivo em GB e a velocidade da internet em Mbps.
// Exiba o tempo estimado em minutos e segundos.
// Dica: 1 GB = 8192 Mb.

let temp_downloud

let em_min

let em_min2

let em_seg

let tamanho = Number(prompt("Qual o tamanho do arquivo em GB? (Exemplo: 32)"))

let velo_inter = parseFloat(prompt("Qual a velocidade da sua internet em Mbps? (Exemplo: 47)"))

    temp_downloud = ((tamanho * 8000) / velo_inter)

    em_min = (temp_downloud / 60)
   
    em_min2 = Math.floor(em_min)
   
    em_seg = Math.floor((em_min - em_min2) * 100)

    console.log("O tempo do downloud será de " + em_min2 + " minutos e " + em_seg + " segundos")