import propiedades_venta from "./data/propiedades_venta.js";
import propiedades_alquiler from "./data/propiedades_alquiler.js";

const completarCard = (propiedad, id) => {
  const llamarProp = document.querySelector(id);
  for (const item of propiedad.slice(0,3)) {
    const card = `
        <div class="col-md-4 mb-4">
            <div class="card">
              <img src=${item.src} class="card-img-top" alt="Imagen de la propiedad"/>
              <div class="card-body">
                <h5 class="card-title">${item.nombre}</h5>
                <p class="card-text">${item.descripcion}</p>
                <p><i class="fas fa-map-marker-alt"></i>${item.ubicacion}</p>
                <p>
                    <i class="fas fa-bed"></i>${item.habitaciones} |
                    <i class="fas fa-bath"></i>${item.baños}
                </p>
                <p><i class="fas fa-dollar-sign"></i>${item.costo.toLocaleString("CLP")}</p>
                <p class="${item.fumar ? "text-success" : "text-danger"}">
                    <i class="${item.fumar ? "fas fa-smoking" : "fas fa-smoking-ban"}"></i> ${item.fumar ? "Permitido fumar" : "No se permite fumar"}
                </p>
                <p class="${item.mascotas ? "text-success" : "text-danger"}">
                    <i class="${item.mascotas ? "fas fa-paw" : "fa-solid fa-ban"}"></i> ${item.mascotas ? "Mascotas permitidas" : "No se permiten mascotas"}
                </p>
              </div>
            </div>
        </div>
        `;
        llamarProp.innerHTML += card
  }
}

completarCard(propiedades_venta, "#prop_venta")
completarCard(propiedades_alquiler, "#prop_alquiler")
