# tarefas80

Programa de terminal em Node.js com um menu interativo de exercícios de matemática, geometria e conversões.

## O que faz

Abre um menu no terminal, você escolhe um exercício pelo número, digita os valores pedidos e vê o resultado na hora. Depois volta ao menu para escolher outro.

Exemplos do menu:

- Área do retângulo, do quadrado, do triângulo e do círculo
- Volume da esfera e do cone
- Média aritmética e média geométrica
- Conversão de Celsius para Fahrenheit e de dólar para real
- Seno, cosseno e tangente de um ângulo
- Potenciação, maior e menor número, e verificar se medidas formam um triângulo

## Como usar

Precisa do Node.js instalado. Na pasta do projeto, roda:

```bash
node Menu.js
```

O menu aparece no terminal. Digita o número do exercício e aperta Enter.

### Exemplo

Escolhe o exercício 1 (área do retângulo), digita base `5` e altura `3`:

```
15.00 cm²
```

## Arquivos

- `Menu.js` — menu interativo e a lista de exercícios
- `exercicioss/` — um arquivo por exercício (por exemplo, `exercicio01.js`)
- `functions/pergunta.js` — função para ler as respostas no terminal
- `package.json` — projeto Node.js, com `"type": "module"`

## Observação

O menu vai até o número 80, mas nem todos os números têm um exercício implementado. Os exercícios presentes estão na pasta `exercicioss/`.

## Tecnologias

JavaScript (Node.js), sem dependências externas.
