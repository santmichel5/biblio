const form = document.getElementById("formLibro");
const tabla = document.getElementById("tablaLibros");
const buscar = document.getElementById("buscar");

document.addEventListener("DOMContentLoaded", mostrarLibros);

form.addEventListener("submit", function(e) {
  e.preventDefault();
  if (!form.checkValidity()) {
    form.classList.add('was-validated');
    return;
  }
  agregarLibro();
  form.reset();
  form.classList.remove('was-validated');
});

function agregarLibro() {
  const titulo = document.getElementById("titulo").value.trim();
  const autor = document.getElementById("autor").value.trim();
  const año = document.getElementById("año").value.trim();

  let libros = JSON.parse(localStorage.getItem("libros")) || [];
  libros.push({ titulo, autor, año });
  localStorage.setItem("libros", JSON.stringify(libros));
  mostrarLibros();
}

function mostrarLibros() {
  tabla.innerHTML = "";
  let libros = JSON.parse(localStorage.getItem("libros")) || [];
  libros.forEach((libro, index) => {
    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${libro.titulo}</td>
      <td>${libro.autor}</td>
      <td>${libro.año}</td>
      <td>
        <button class="btn btn-outline-danger btn-sm" onclick="eliminarLibro(${index})">Eliminar</button>
      </td>
    `;
    tabla.appendChild(fila);
  });
}

function eliminarLibro(index) {
  if (confirm("¿Está seguro que desea eliminar este libro?")) {
    let libros = JSON.parse(localStorage.getItem("libros")) || [];
    libros.splice(index, 1);
    localStorage.setItem("libros", JSON.stringify(libros));
    mostrarLibros();
  }
}

buscar.addEventListener("input", function() {
  const texto = buscar.value.toLowerCase();
  const filas = tabla.getElementsByTagName("tr");
  Array.from(filas).forEach(fila => {
    const titulo = fila.cells[0].textContent.toLowerCase();
    const autor = fila.cells[1].textContent.toLowerCase();
    fila.style.display = (titulo.includes(texto) || autor.includes(texto)) ? "" : "none";
  });
});
