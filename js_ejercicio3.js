const boton = document.getElementById("btnContar");
const contadorTexto = document.getElementById("contador");

let clics = 0;

boton.addEventListener("click", () => {
  clics++;
  contadorTexto.textContent = `Clics: ${clics}`;
});
