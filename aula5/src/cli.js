import chalk from "chalk";
import fs from "fs";
import pegaArquivo from "./index.js ";

const caminho = process.argv;

function imprimirLista(resultado, identificador = '') {
  console.log(
    chalk.yellow("Lista de Link"),
    chalk.black.bgGreen(identificador),
    resultado,
  );
}
async function processaTexto(argumentos) {
  const caminho = argumentos[2];

  try {
    fs.lstatSync(caminho);
  } catch (error) {
    if (error.code === "ENOENT") {
      console.log(chalk.red("Arquivo ou diretório não existe"));
      return;
    }
  }

  if (fs.lstatSync(caminho).isFile()) {
    const resultado = await pegaArquivo(caminho);

    imprimirLista(resultado);
  } else if (fs.lstatSync(caminho).isDirectory()) {
    const arquivos = await fs.promises.readdir(caminho);
    arquivos.forEach(async (nomeDoArquivo) => {
      const lista = await pegaArquivo(`${caminho}/${nomeDoArquivo}`);
      imprimirLista(lista, nomeDoArquivo);
    });
  }
}

processaTexto(caminho);
