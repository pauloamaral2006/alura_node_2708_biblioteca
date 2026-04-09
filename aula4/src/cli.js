#!/usr/bin/env node

import chalk from "chalk";
import fs from "fs";
import pegaArquivo from "./index.js ";
import listaValdiade from "../../aula5/src/http-validacao.js";

const caminho = process.argv;

async function imprimirLista(valida, resultado, identificador = "") {
  if (valida) {
    console.log(
      chalk.yellow("Lista Validada"),
      chalk.black.bgGreen(identificador),
      await listaValdiade(resultado),
    );
  } else {
    console.log(
      chalk.yellow("Lista de Link"),
      chalk.black.bgGreen(identificador),
      resultado,
    );
  }
}
async function processaTexto(argumentos) {
  const caminho = argumentos[2];
  const valida = argumentos[3] === "--valida";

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

    imprimirLista(valida, resultado);
  } else if (fs.lstatSync(caminho).isDirectory()) {
    const arquivos = await fs.promises.readdir(caminho);
    arquivos.forEach(async (nomeDoArquivo) => {
      const lista = await pegaArquivo(`${caminho}/${nomeDoArquivo}`);
      imprimirLista(lista, nomeDoArquivo);
    });
  }
}

processaTexto(caminho);
