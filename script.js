let actividades = [
  { id: 1, nombre: "Gimnasio", completado: false },
  { id: 2, nombre: "Trabajo", completado: false },
  { id: 3, nombre: "Estudio", completado: false },
];

const inputActividad = document.querySelector("#input-actividad");
const btnAgregar = document.querySelector("#btn-agregar");
const listaActividades = document.querySelector("#lista-actividades");
const totalTareasSpan = document.querySelector("#total-tareas");
const totalRealizadasSpan = document.querySelector("#total-realizadas");

function renderActividades() {
  let html = "";

  for (let actividad of actividades) {
    const checkeado = actividad.completado ? "checked" : "";
    const claseCompletado = actividad.completado ? "completado-true" : "";

    const idFormateado = actividad.id < 10 ? `0${actividad.id}` : actividad.id;

    html += `
            <li>
                <span class="col-id">${idFormateado}</span>
                <span class="col-tarea ${claseCompletado}">${actividad.nombre}</span>
                <span class="col-accion">
                    <input type="checkbox" 
                           onclick="cambiarEstado(${actividad.id})" 
                           ${checkeado}>
                    <button class="btn-borrar" onclick="borrar(${actividad.id})">✖</button>
                </span>
            </li>
        `;
  }

  listaActividades.innerHTML = html;
  totalTareasSpan.innerHTML = actividades.length;

  const realizadas = actividades.filter(
    (actividad) => actividad.completado === true
  );
  totalRealizadasSpan.innerHTML = realizadas.length;
}

btnAgregar.addEventListener("click", () => {
  const nuevaTarea = inputActividad.value;
  if (nuevaTarea === "") {
    alert("Escribe una tarea");
    return;
  }

  const ultimoId =
    actividades.length > 0 ? Math.max(...actividades.map((a) => a.id)) : 0;
  const nuevoId = ultimoId + 1;

  const actividadObj = {
    id: nuevoId,
    nombre: nuevaTarea,
    completado: false,
  };

  actividades.push(actividadObj);
  inputActividad.value = "";
  renderActividades();
});

window.borrar = function (id) {
  const index = actividades.findIndex((ele) => ele.id == id);
  if (index !== -1) {
    actividades.splice(index, 1);
    renderActividades();
  }
};

window.cambiarEstado = function (id) {
  const index = actividades.findIndex((ele) => ele.id == id);
  if (index !== -1) {
    actividades[index].completado = !actividades[index].completado;
    renderActividades();
  }
};

renderActividades();
