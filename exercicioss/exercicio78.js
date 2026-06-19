import { pergunta } from "../functions/pergunta.js";

export async function ex78(rl, exibirMenu) {
    console.clear();

    const x = await pergunta(rl, "Nome do primeiro jogador: ")
    const o = await pergunta(rl, "Nome do segundo jogador: ")
    const t = [" ", " ", " ", " ", " ", " ", " ", " ", " ", " "]
    const combinacoes = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [6, 7, 8],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ]

    console.log(`\n ${t[0]}|${t[1]}|${t[2]} 0|1|2\n ${t[3]}|${t[4]}|${t[5]} 3|4|5\n ${t[6]}|${t[7]}|${t[8]} 6|7|8`)

    let j = await pergunta(rl, `${x}, escolha uma posição(0 a 8): `);


    //isso aqui testa se o input atende os critérios, se é um numero entre 0 e 8, essas parada e tals....
    while (j > 8 || j < 0 || isNaN(j)) {
        j = await pergunta(rl, `Escolha uma posição disponível(0 a 8): `);
    }


    //acho q vai funcionar, fé
    t[j] = x



    if (t[j] !== "3") {
        console.log("teste")
    }






}