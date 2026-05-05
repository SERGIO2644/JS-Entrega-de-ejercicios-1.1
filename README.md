<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Lista de Tareas con LocalStorage</title>
  <link rel="stylesheet" href="css/styles.css">
</head>
<body>
  <main class="container">
    <a class="top-link" href="index.html">← Volver al índice</a>
    <section class="exercise-card">
      <h1>Lista de Tareas con LocalStorage</h1>
      <p class="small-text">Las tareas se guardan aunque recargues la página.</p>
      <div class="row">
        <input type="text" id="nuevaTarea" placeholder="Escribe una tarea">
        <button id="agregarTarea">Agregar tarea</button>
      </div>
      <ul id="listaTareas"></ul>
      <button id="limpiarCompletadas" class="btn-danger">Limpiar tareas completadas</button>
    </section>
  </main>

  <script src="js/js_ejercicio9.js"></script>
</body>
</html>
