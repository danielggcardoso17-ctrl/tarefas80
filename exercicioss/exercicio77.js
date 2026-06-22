import { pergunta } from "../functions/pergunta.js"

export async function ex77(rl, exibirMenu) {

    console.clear()

    const m = await pergunta(rl, "Entre com o valor de m (linha): ")
    const n = await pergunta(rl, "Entre com o valor de n (coluna): ")
    let array = []
    let tamanhoDoArray = m * n

    if (m > 10 || n > 10 || m < 0 || n <= 0) {
        console.log("digite um valor positivo menor ou igual a 10...")
        await pergunta(rl, "clique ENTER para tentar novamente...")
        ex77(rl, exibirMenu)
    } else {
        for (let i = 0; i < tamanhoDoArray; i++) {
            let valores = await pergunta(rl, `Digite o ${i + 1}o valor: `)
            if (isNaN(valores)) {
                await pergunta(rl, `Valor inválido pressione ENTER para tentar novamente...`)
                ex77(rl, exibirMenu)
            } else {
                array.push(valores)
            }
        }
    }

    let pos = await pergunta(rl, "Digite a posição do número que voce quer acessar: ")

    while (isNaN(pos) || pos < 0 || pos > tamanhoDoArray) {
        pos = await pergunta(rl, `Valor inválido, digite novamente: `)
    }

    console.log(`o valor na ${pos}o posição é: ${array[pos - 1]}`)

    await pergunta(rl, `Pressione ENTER para voltar ao menu...`);
    exibirMenu();
}