const buscador = document.getElementById("buscador");
const elementos = document.querySelectorAll("#listaFiltro li");

buscador.addEventListener("input", () => {
  const textoBusqueda = buscador.value.toLowerCase();

  elementos.forEach((elemento) => {
    const textoElemento = elemento.textContent.toLowerCase();

    if (textoElemento.includes(textoBusqueda)) {
      elemento.style.display = "flex";
    } else {
      elemento.style.display = "none";
    }
  });
});
