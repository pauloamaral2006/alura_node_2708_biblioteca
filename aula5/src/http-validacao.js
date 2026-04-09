import chalk from "chalk";

function extraiLinks(arrLinks) {
  return arrLinks.map((objetoLink) => Object.values(objetoLink).join());
}

async function checaStatus(listaURLs) {
  const arrStatu = await Promise.all(
    listaURLs.map(async (url) => {
      try {
        const response = await fetch(url);
        return `${response.status} - ${response.statusText}`;
      } catch (error) {
        return manejaErros(error);
      }
    }),
  );

  return arrStatu;
}

function manejaErros(erro) {
  if (erro.cause.code === "ENOTFOUND") {
    return "Link não encontrado";
  } else {
    return "ocrreu algum erro";
  }
}
export default async function listaValdiade(listaDelinks) {
  const links = extraiLinks(listaDelinks);
  const status = await checaStatus(links);

  return listaDelinks.map((objeto, indice) => ({
    ...objeto,
    status: status[indice],
  }));
}
