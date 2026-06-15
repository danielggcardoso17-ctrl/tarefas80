const pergunta = (rl, texto) => new Promise((resolve) => rl.question(texto, resolve));

export async function ex38(rl, exibirMenu) {
    console.clear();
    console.log("======================================")
    console.log("-----------TABUADA TAMBÉM-------------")
    console.log("======================================")

    for (let i = 1; i <= 10; i++) {
        console.log(`1 x ${i} = ${1 * i}`)
    }

    await pergunta(rl, "Pressione ENTER para ver a prôxima tabuada...")
    for (let i = 1; i <= 10; i++) {
        console.log(`2 x ${i} = ${2 * i}`)
    }

    await pergunta(rl, "Pressione ENTER para ver a prôxima tabuada...")
    for (let i = 1; i <= 10; i++) {
        console.log(`3 x ${i} = ${3 * i}`)
    }

    await pergunta(rl, "Pressione ENTER para ver a prôxima tabuada...")
    for (let i = 1; i <= 10; i++) {
        console.log(`4 x ${i} = ${4 * i}`)
    }

    await pergunta(rl, "Pressione ENTER para ver a prôxima tabuada...")
    for (let i = 1; i <= 10; i++) {
        console.log(`5 x ${i} = ${5 * i}`)
    }

    await pergunta(rl, "Pressione ENTER para ver a prôxima tabuada...")
    for (let i = 1; i <= 10; i++) {
        console.log(`6 x ${i} = ${6 * i}`)
    }

    await pergunta(rl, "Pressione ENTER para ver a prôxima tabuada...")
    for (let i = 1; i <= 10; i++) {
        console.log(`7 x ${i} = ${7 * i}`)
    }


    await pergunta(rl, "Pressione ENTER para ver a prôxima tabuada...")
    for (let i = 1; i <= 10; i++) {
        console.log(`8 x ${i} = ${8 * i}`)
    }

    await pergunta(rl, "Pressione ENTER para ver a prôxima tabuada...")
    for (let i = 1; i <= 10; i++) {
        console.log(`9 x ${i} = ${9 * i}`)
    }

    await pergunta(rl, "Pressione ENTER para ver a prôxima tabuada...")
    for (let i = 1; i <= 10; i++) {
        console.log(`10 x ${i} = ${10 * i}`)
    }

    await pergunta(rl,"Pressione ENTER para voltar ao menu...")
    exibirMenu()

}