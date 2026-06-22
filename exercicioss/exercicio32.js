import { pergunta } from "../functions/pergunta.js";

export async function apenasPositivo(rl, exibirMenu) {
  console.clear();
  console.log("=============================================================");
  console.log("----------APENAS VALORES POSITVIOS SÃO ACEITOS AQUI----------");
  console.log("=============================================================");

  const value = await pergunta(rl, "Digite um valor: ");
  let valor = Number(value);

  if (valor <= 0) {
    console.log("apenas números positivos são aceitos");
    await pergunta(rl, "Pressione ENTER para voltar ao menu...");
    exibirMenu();
    //   rl.question("Pressione ENTER para voltar ao menu...", () => {
    //     exibirMenu();
    //   });f
  } else {
    console.log(`O valor ${valor} foi aceito`);
    await pergunta(rl, "Pressione ENTER para voltar ao menu...");
    exibirMenu();
    //   rl.question("Pressione ENTER para voltar ao menu...", () => {
    //     exibirMenu();
    //   });
  }
}
