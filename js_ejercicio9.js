const texto = document.getElementById("texto");
const caracteres = document.getElementById("caracteres");
const palabras = document.getElementById("palabras");

texto.addEventListener("input", () => {
  const contenido = texto.value;

  const textoSinEspacios = contenido.replace(/\s/g, "");
  const listaPalabras = contenido.trim() === "" ? [] : contenido.trim().split(/\s+/);

  caracteres.textContent = `Caracteres sin espacios: ${textoSinEspacios.length}`;
  palabras.textContent = `Palabras: ${listaPalabras.length}`;
});
