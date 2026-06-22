import { pergunta } from "../functions/pergunta.js";

export async function ex64(rl, exibirMenu) {
  let pessoas = [
    // "Gabriel Silva",
    // "Lucas Oliveira",
    // "Matheus Santos",
    // "Pedro Rodrigues",
    // "João Souza",
    // "Guilherme Costa",
    // "Enzo Ferreira",
    // "Arthur Alves",
    // "Rafael Pereira",
    // "Gustavo Ribeiro",
    // "Felipe Carvalho",
    // "Vinícius Gomes",
    // "Rodrigo Martins",
    // "Bruno Rocha",
    // "Daniel Lima",
    // "Leonardo Dias",
    // "Eduardo Teixeira",
    // "Diego Mendes",
    // "Thiago Barbosa",
    // "Marcelo Pinto",
    // "Alexandre Cardoso",
    // "Vitor Araújo",
    // "Caio Melo",
    // "Murilo Castro",
    // "Breno Fernandes",
    // "Marcos Barros",
    // "André Correia",
    // "Renan Cunha",
    // "Luiz Moraes",
    // "Samuel Viana",
    // "Henrique Soares",
    // "Douglas Resende",
    // "Igor Guimarães",
    // "Otávio Moreira",
    // "Fábio Lopes",
    // "Wesley Machado",
    // "Ricardo Nunes",
    // "Ruan Assis",
    // "Yago Ramos",
    // "Heitor Fonseca",
    // "Benjamin Vieira",
    // "Davi Medeiros",
    // "Lorenzo Borges",
    // "Isaac Aguiar",
    // "Caleb Farias",
    // "Miguel Freitas",
    // "Theo Campos",
    // "Noah Andrade",
    // "Gael Nascimento",
    // "Ravi Antunes",
    // "Maria Eduarda Silva",
    // "Ana Clara Santos",
    // "Julia Oliveira",
    // "Yasmin Costa",
    // "Beatriz Souza",
    // "Larissa Rodrigues",
    // "Amanda Ferreira",
    // "Letícia Alves",
    // "Camila Pereira",
    // "Bruna Ribeiro",
    // "Jessica Carvalho",
    // "Carolina Gomes",
    // "Vitória Martins",
    // "Isabela Rocha",
    // "Mariana Lima",
    // "Gabriela Dias",
    // "Luana Teixeira",
    // "Fernanda Mendes",
    // "Aline Barbosa",
    // "Vanessa Pinto",
    // "Juliana Cardoso",
    // "Bianca Araújo",
    // "Rafaela Melo",
    // "Clara Castro",
    // "Giovanna Fernandes",
    // "Natália Barros",
    // "Rebeca Correia",
    // "Laura Cunha",
    // "Heloísa Moraes",
    // "Sophia Viana",
    // "Manuela Soares",
    // "Valentina Resende",
    // "Alice Guimarães",
    // "Lorena Moreira",
    // "Cecília Lopes",
    // "Lívia Machado",
    // "Antonella Nunes",
    // "Helena Assis",
    // "Isadora Ramos",
    // "Nicole Fonseca",
    // "Sarah Vieira",
    // "Emmanuelly Medeiros",
    // "Isabelle Borges",
    // "Melissa Aguiar",
    // "Analu Farias",
    // "Eloá Freitas",
    // "Maitê Campos",
    // "Liz Andrade",
    // "Aurora Nascimento",
    // "Luna Antunes",
  ];

  // for (let i = 0; i < pessoas.length; i++) {
  //   pessoas[i] = pessoas[i]
  //     .toLowerCase()
  //     .replace(new RegExp(/[àáâã]/g), "a")
  //     .replace(new RegExp(/[èéêẽ]/g), "e")
  //     .replace(new RegExp(/[ìíîĩ]/g), "i")
  //     .replace(new RegExp(/[òóôõ]/g), "o")
  //     .replace(new RegExp(/[ùúûũ]/g), "u")
  //     .trim();
  // }

  //isso funciona paizão confia
  for (let i = 0; i < 20; i++) {
    let nomes = (await pergunta(rl, `Digite o ${i + 1}o nome: `))
      .replace(new RegExp(/[àáâã]/g), "a")
      .replace(new RegExp(/[èéêẽ]/g), "e")
      .replace(new RegExp(/[ìíîĩ]/g), "i")
      .replace(new RegExp(/[òóôõ]/g), "o")
      .replace(new RegExp(/[ùúûũ]/g), "u")
      .toUpperCase()
      .trim();
    pessoas.push(nomes);
  }

  for (let i = 0; i < pessoas.length - 1; i++) {
    for (let j = 0; j < pessoas.length - 1 - i; j++) {
      if (pessoas[j] > pessoas[j + 1]) {
        [pessoas[j], pessoas[j + 1]] = [pessoas[j + 1], pessoas[j]];
      }
    }
  }

  console.log("Nomes em ordem alfabética:");

  pessoas.forEach((nome) => console.log(nome));

  await pergunta(rl, "Pressione ENTER para voltar ao menu");
  exibirMenu();
}
