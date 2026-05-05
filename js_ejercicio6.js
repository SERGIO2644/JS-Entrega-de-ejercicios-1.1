const numero1 = document.getElementById("numero1");
const numero2 = document.getElementById("numero2");
const resultado = document.getElementById("resultado");

function obtenerNumeros() {
  const valor1 = parseFloat(numero1.value);
  const valor2 = parseFloat(numero2.value);

  if (isNaN(valor1) || isNaN(valor2)) {
    resultado.textContent = "Resultado: introduce los dos números.";
    resultado.classList.add("error");
    return null;
  }

  resultado.classList.remove("error");
  return { valor1, valor2 };
}

document.getElementById("sumar").addEventListener("click", () => {
  const numeros = obtenerNumeros();
  if (!numeros) return;

  resultado.textContent = `Resultado: ${numeros.valor1 + numeros.valor2}`;
});

document.getElementById("restar").addEventListener("click", () => {
  const numeros = obtenerNumeros();
  if (!numeros) return;

  resultado.textContent = `Resultado: ${numeros.valor1 - numeros.valor2}`;
});

document.getElementById("multiplicar").addEventListener("click", () => {
  const numeros = obtenerNumeros();
  if (!numeros) return;

  resultado.textContent = `Resultado: ${numeros.valor1 * numeros.valor2}`;
});

document.getElementById("dividir").addEventListener("click", () => {
  const numeros = obtenerNumeros();
  if (!numeros) return;

  if (numeros.valor2 === 0) {
    resultado.textContent = "Resultado: no se puede dividir entre cero.";
    resultado.classList.add("error");
    return;
  }

  resultado.classList.remove("error");
  resultado.textContent = `Resultado: ${numeros.valor1 / numeros.valor2}`;
});
