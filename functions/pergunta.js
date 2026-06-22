export const pergunta = (rl, texto) => {
  return new Promise((resolve) => rl.question(texto, resolve));
};
