const boton = document.getElementById("btnCambiarColor");
const textoColor = document.getElementById("colorActual");

function generarColorAleatorio() {
  const letras = "0123456789ABCDEF";
  let color = "#";

  for (let i = 0; i < 6; i++) {
    color += letras[Math.floor(Math.random() * 16)];
  }

  return color;
}

boton.addEventListener("click", () => {
  const color = generarColorAleatorio();
  document.body.style.background = color;
  textoColor.textContent = `Color actual: ${color}`;
});
