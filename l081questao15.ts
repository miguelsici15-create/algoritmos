import * as readline from

const SIZE = 8;

type Cell = {
  type: string;   // "água", "porta-aviões", "submarino", "navio", "barco"
  hit: boolean;
};

function criarMatriz(): Cell[][] {
  const matriz: Cell[][] = [];
  for (let i = 0; i < SIZE; i++) {
    const linha: Cell[] = [];
    for (let j = 0; j < SIZE; j++) {
      linha.push({ type: "água", hit: false });
    }
    matriz.push(linha);
  }
  return matriz;
}

function exibirMatriz(matriz: Cell[][], revelar: boolean = false) {
  console.log("\n   0 1 2 3 4 5 6 7");
  for (let i = 0; i < SIZE; i++) {
    let linha = i + "  ";
    for (let j = 0; j < SIZE; j++) {
      const c = matriz[i][j];
      if (!revelar && !c.hit && c.type !== "água") {
        linha += "~ ";
      } else if (c.hit) {
        linha += "X ";
      } else {
        linha += "~ ";
      }
    }
    console.log(linha);
  }
}

function valor(tipo: string): number {
  switch (tipo) {
    case "porta-aviões": return 4;
    case "submarino": return 3;
    case "navio": return 2;
    case "barco": return 1;
    default: return 0;
  }
}

function posicionar(matriz: Cell[][]) {
  const embarcacoes = [
    "porta-aviões",
    "submarino",
    "navio",
    "barco"
  ];

  console.log("\n=== POSICIONAMENTO DO JOGADOR 1 ===");

  for (const e of embarcacoes) {
    let ok = false;

    while (!ok) {
      console.log(`\nPosicione o ${e}`);
      const l = readline.questionInt("Linha (0-7): ");
      const c = readline.questionInt("Coluna (0-7): ");

      if (l < 0 || l >= SIZE || c < 0 || c >= SIZE) {
        console.log("Posição inválida!");
        continue;
      }

      if (matriz[l][c].type !== "água") {
        console.log("Já existe uma embarcação aí!");
        continue;
      }

      matriz[l][c].type = e;
      ok = true;
    }
  }

  console.log("\nPosicionamento concluído! (tela limpa recomendada)");
}

function jogar(matriz: Cell[][]) {
  let pontos = 0;
  const atingidos = new Set<string>();

  console.log("\n=== JOGADOR 2: DISPAROS ===");

  for (let i = 1; i <= 5; i++) {
    console.log(`\nTiro ${i}/5`);

    const l = readline.questionInt("Linha (0-7): ");
    const c = readline.questionInt("Coluna (0-7): ");

    if (l < 0 || l >= SIZE || c < 0 || c >= SIZE) {
      console.log("Tiro inválido!");
      continue;
    }

    const cell = matriz[l][c];

    if (cell.hit) {
      console.log("Já atingido antes!");
      continue;
    }

    cell.hit = true;

    if (cell.type !== "água") {
      console.log(`ACERTOU um(a) ${cell.type}!`);
      pontos += valor(cell.type);
      atingidos.add(cell.type);
    } else {
      console.log("Água!");
    }
  }

  console.log("\n=== RESULTADO FINAL ===");
  console.log("Embarcações atingidas:");
  if (atingidos.size === 0) {
    console.log("Nenhuma");
  } else {
    atingidos.forEach(e => console.log("- " + e));
  }

  console.log("\nPontuação total:", pontos);

  console.log("\nMapa final (revelado):");
  exibirMatriz(matriz, true);
}


const matriz = criarMatriz();
posicionar(matriz);
jogar(matriz);