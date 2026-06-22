import { pergunta } from "../functions/pergunta.js";

export async function ex78(rl, exibirMenu) {
    let jogarNovamente = true;

    while (jogarNovamente) {
        console.clear();
        console.log("=====================")
        console.log("----JOGO DA VELHA----");
        console.log("=====================")

        const jogador1 = await pergunta(rl, "Nome do primeiro jogador (X): ");
        const jogador2 = await pergunta(rl, "Nome do segundo jogador (O): ");

        const t = [" ", " ", " ", " ", " ", " ", " ", " ", " "];

        const combinacoes = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8],
            [0, 3, 6], [1, 4, 7], [2, 5, 8],
            [0, 4, 8], [2, 4, 6]
        ];

        let turnoDoJogador1 = true;
        let jogoAtivo = true;


        // Função do tabuleiro
        const exibirTabuleiro = () => {
            console.clear();
            console.log(`\n ${t[0]} | ${t[1]} | ${t[2]}    0 | 1 | 2`);
            console.log("-----------")
            console.log(` ${t[3]} | ${t[4]} | ${t[5]}    3 | 4 | 5`);
            console.log("-----------")
            console.log(` ${t[6]} | ${t[7]} | ${t[8]}    6 | 7 | 8\n`);
        };

        while (jogoAtivo) {
            exibirTabuleiro();

            const jogadorAtual = turnoDoJogador1 ? jogador1 : jogador2;
            const simboloAtual = turnoDoJogador1 ? "X" : "O";

            let placar = {
                X: 0,
                O: 0
            };

            function ganharPontos() {
                if (jogadorAtual === "X" || jogadorAtual === "O") {
                    placar[jogadorAtual]++
                }

                console.log(`Placar \nX: ${placar.X}, O: ${placar.O}`)
            }

            let jogada = await pergunta(rl, `${jogadorAtual} (${simboloAtual}), escolha uma posição (0 a 8): `);
            let posicao = parseInt(jogada);

            //isso aqui vai validar a posicao do jogador da vez
            while (isNaN(posicao) || posicao < 0 || posicao > 8 || t[posicao] !== " ") {
                jogada = await pergunta(rl, `Posição inválida ou já ocupada! Escolha de 0 a 8 disponível: `);
                posicao = parseInt(jogada);
            }

            // Aplica a jogada
            t[posicao] = simboloAtual;

            // Verifica se alguem venceu
            let venceu = false;

            for (let c of combinacoes) {
                if (t[c[0]] !== " " && t[c[0]] === t[c[1]] && t[c[1]] === t[c[2]]) {
                    venceu = true;
                    break;
                }
            }

            if (venceu) {
                exibirTabuleiro();
                console.log(`\n🎉 Parabéns, ${jogadorAtual} venceu!`);
                jogoAtivo = false;
                break;
            }

            // Verifica se deu empate 
            if (!t.includes(" ")) {
                exibirTabuleiro();
                console.log(`\n🤝 Deu VELHA! O jogo terminou em empate.`);
                jogoAtivo = false;
                break;
            }

            // Alterna pro próximo jogador
            turnoDoJogador1 = !turnoDoJogador1;

            ganharPontos(jogadorAtual);

        }


        // Pergunta se deseja uma nova partida
        const resposta = await pergunta(rl, "\nDeseja jogar outra partida? (s/n): ");
        if (resposta.toLowerCase() !== 's') {
            jogarNovamente = false;
        }
    }




    await pergunta(rl, `\nPressione ENTER para voltar ao menu...`);
    exibirMenu();
}