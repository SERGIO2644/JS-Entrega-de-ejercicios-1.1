const temporizador = document.getElementById("temporizador");
const iniciar = document.getElementById("iniciar");
const pausar = document.getElementById("pausar");
const reiniciar = document.getElementById("reiniciar");

let segundosTotales = 0;
let intervalo = null;

function formatearTiempo(segundos) {
  const horas = Math.floor(segundos / 3600);
  const minutos = Math.floor((segundos % 3600) / 60);
  const seg = segundos % 60;

  return `${String(horas).padStart(2, "0")}:${String(minutos).padStart(2, "0")}:${String(seg).padStart(2, "0")}`;
}

function actualizarTemporizador() {
  temporizador.textContent = formatearTiempo(segundosTotales);
}

iniciar.addEventListener("click", () => {
  if (intervalo !== null) return;

  intervalo = setInterval(() => {
    segundosTotales++;
    actualizarTemporizador();
  }, 1000);
});

pausar.addEventListener("click", () => {
  clearInterval(intervalo);
  intervalo = null;
});

reiniciar.addEventListener("click", () => {
  clearInterval(intervalo);
  intervalo = null;
  segundosTotales = 0;
  actualizarTemporizador();
});
