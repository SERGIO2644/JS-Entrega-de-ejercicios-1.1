const input = document.getElementById("textoItem");
const boton = document.getElementById("btnAgregar");
const lista = document.getElementById("lista");

function agregarElemento() {
  const texto = input.value.trim();

  if (texto === "") {
    alert("Escribe un texto antes de agregarlo.");
    return;
  }

  const li = document.createElement("li");
  const span = document.createElement("span");
  const botonEliminar = document.createElement("button");

  span.textContent = texto;
  botonEliminar.textContent = "Eliminar";
  botonEliminar.classList.add("btn-danger");

  botonEliminar.addEventListener("click", () => {
    li.remove();
  });

  li.appendChild(span);
  li.appendChild(botonEliminar);
  lista.appendChild(li);

  input.value = "";
  input.focus();
}

boton.addEventListener("click", agregarElemento);

input.addEventListener("keydown", (evento) => {
  if (evento.key === "Enter") {
    agregarElemento();
  }
});
