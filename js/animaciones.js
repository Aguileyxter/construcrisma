//animaciones para la seccion nosotros
const sections = document.querySelectorAll("section");

const mostrarSeccion = () => {
  sections.forEach(sec => {
    const rect = sec.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      sec.classList.add("visible");
    }
  });
};

window.addEventListener("scroll", mostrarSeccion);

//animaciones para la seccion alquiler
 function toggleMenu(id) {
      const todosLosMenus = document.querySelectorAll('.listaModelos');
      todosLosMenus.forEach(menu => {
        if (menu.id !== id) {
          menu.style.display = 'none';
        }
      });
      const menuTarget = document.getElementById(id);
      if (menuTarget.style.display === 'grid') {
        menuTarget.style.display = 'none';
      } else {
        menuTarget.style.display = 'grid';
      }
    }

    //para menu hamburguesa
    document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".header-nosotros");
  const menu = document.querySelector(".menu-nosotros");

  // Crear botón hamburguesa
  const toggleBtn = document.createElement("div");
  toggleBtn.classList.add("hamburguesa-nosotros");
  toggleBtn.innerHTML = "☰";
  header.appendChild(toggleBtn);

  // Evento para abrir/cerrar menú
  toggleBtn.addEventListener("click", () => {
    menu.style.display = menu.style.display === "flex" ? "none" : "flex";
    menu.classList.toggle("menu-abierto");
  });
});

