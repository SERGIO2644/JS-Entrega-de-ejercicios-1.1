const longitud = document.getElementById("longitud");
const boton = document.getElementById("generar");
const resultado = document.getElementById("passwordGenerada");

const caracteres = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{};:,.<>?";

boton.addEventListener("click", () => {
  const cantidad = parseInt(longitud.value);

  if (isNaN(cantidad) || cantidad < 4) {
    resultado.textContent = "Error: la longitud debe ser mayor o igual a 4.";
    resultado.classList.add("error");
    return;
  }

  let password = "";

  for (let i = 0; i < cantidad; i++) {
    const indice = Math.floor(Math.random() * caracteres.length);
    password += caracteres[indice];
  }

  resultado.classList.remove("error");
  resultado.textContent = `Contraseña: ${password}`;
});
