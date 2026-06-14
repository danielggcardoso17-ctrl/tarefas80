const pergunta = (rl, texto) => new Promise((resolve) => rl.question(texto, resolve));

export async function ex60(rl, exibirMenu) {
    console.clear();
    console.log("===========================================================================");
    console.log("-------ARMAZENAR E EXIBIR O NOME, A IDADE, E O SEXO DE 100 PESSOAS--------");
    console.log("===========================================================================");

    const listaDePessoas = [];
    const totalDePessoas = 100;

    for (let i = 1; i <= totalDePessoas; i++) {
        console.log(`\nCadastro #${i}`);

        const nome = await pergunta(rl, "Digite o nome: ");

        let idade;
        while (true) {
            const idadeInput = await pergunta(rl, "Digite a idade: ");
            idade = parseInt(idadeInput, 10);
            if (!isNaN(idade) && idade > 0) break;
            console.log("Erro: idade deve ser um valor positivo.");
        }

        let sexo;
        while (true) {
            sexo = (await pergunta(rl, "Digite o sexo (M ou F): ")).toUpperCase().trim();
            if (sexo === "M" || sexo === "F") break;
            console.log("Erro: digite apenas M ou F.");
        }

        listaDePessoas.push({ nome, idade, sexo });
    }


    const maioresDe20 = listaDePessoas.filter(p => p.idade > 20);
    const porcentagem = ((maioresDe20.length / totalDePessoas) * 100).toFixed(2);

    console.log("\n--- Pessoas com idade superior a 20 anos ---");
    console.table(maioresDe20);
    console.log(`Total listado: ${maioresDe20.length} pessoa(s)`);
    console.log(`Representa ${porcentagem}% do total de ${totalDePessoas} pessoas cadastradas.`);

    await pergunta(rl, "\nPressione Enter para voltar ao menu...");
    exibirMenu();
}