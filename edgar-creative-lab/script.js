// ========================================
// EDGAR | CREATIVE LAB
// JavaScript del portafolio personal
// ========================================


// ========================================
// 1. LISTA DE PROYECTOS
// ========================================

// Aquí puedes agregar, editar o eliminar
// los proyectos que aparecen en tu portafolio.

const projects = [
    {
        title: "Contador interactivo",
        category: "web",
        description:
            "Ejercicio de JavaScript con botones para sumar, restar y reiniciar."
    },

    {
        title: "Concepto de identidad visual",
        category: "diseno",
        description:
            "Espacio para mostrar logotipos, paletas y procesos creativos."
    },

    {
        title: "Experimento de producción musical",
        category: "musica",
        description:
            "Espacio para documentar ritmos, mezclas y composiciones."
    },

    {
        title: "Concepto de personalización automotriz",
        category: "auto",
        description:
            "Espacio para bocetos, renders y modificaciones de vehículos."
    },

    {
        title: "Bitácora de exploración científica",
        category: "ciencia",
        description:
            "Espacio para investigaciones y experimentos personales."
    },

    {
        title: "Idea de emprendimiento",
        category: "negocios",
        description:
            "Espacio para procesos, prototipos y soluciones de negocio."
    }
];


// ========================================
// 2. NOMBRES DE LAS CATEGORÍAS
// ========================================

const labels = {
    web: "Desarrollo web",
    diseno: "Diseño",
    musica: "Música",
    auto: "Automoción",
    ciencia: "Ciencia",
    negocios: "Emprendimiento"
};


// ========================================
// 3. ELEMENTOS DEL HTML
// ========================================

// Seleccionamos los elementos que
// utilizaremos desde JavaScript.

const list = document.querySelector("#project-list");

const count = document.querySelector("#project-count");


// ========================================
// 4. MOSTRAR LOS PROYECTOS
// ========================================

function showProjects(category = "todos") {

    // Filtramos los proyectos por categoría.

    const filtered = projects.filter((project) => {

        return (
            category === "todos" ||
            project.category === category
        );

    });


    // Limpiamos los proyectos anteriores.

    list.replaceChildren();


    // Creamos una tarjeta por cada proyecto.

    filtered.forEach((project) => {

        // Contenedor de la tarjeta.

        const article = document.createElement("article");

        article.className = "project";


        // Categoría del proyecto.

        const tag = document.createElement("div");

        tag.className = "tag";

        tag.textContent =
            labels[project.category] || "Proyecto";


        // Título del proyecto.

        const title = document.createElement("h3");

        title.textContent = project.title;


        // Descripción del proyecto.

        const description = document.createElement("p");

        description.textContent = project.description;


        // Etiqueta de ejemplo editable.

        const badge = document.createElement("span");

        badge.className = "example";

        badge.textContent = "Ejemplo editable";


        // Agregamos los elementos a la tarjeta.

        article.append(
            tag,
            title,
            description,
            badge
        );


        // Mostramos la tarjeta en el HTML.

        list.append(article);

    });


    // Actualizamos el contador de proyectos.

    const total = filtered.length;

    const word = total === 1
        ? "proyecto"
        : "proyectos";

    count.textContent =
        `Mostrando ${total} ${word} de ejemplo.`;

}


// ========================================
// 5. BOTONES PARA FILTRAR PROYECTOS
// ========================================

// Seleccionamos todos los botones de filtro.

const filterButtons = document.querySelectorAll(".filter");


// Agregamos un evento a cada botón.

filterButtons.forEach((button) => {

    button.addEventListener("click", () => {

        // Quitamos el estado activo de todos.

        filterButtons.forEach((otherButton) => {

            otherButton.classList.remove("active");

            otherButton.setAttribute(
                "aria-pressed",
                "false"
            );

        });


        // Activamos el botón seleccionado.

        button.classList.add("active");

        button.setAttribute(
            "aria-pressed",
            "true"
        );


        // Obtenemos la categoría seleccionada.

        const category = button.dataset.filter;


        // Mostramos los proyectos correspondientes.

        showProjects(category);

    });

});


// ========================================
// 6. MENÚ DE NAVEGACIÓN PARA CELULARES
// ========================================

// Seleccionamos el botón y la navegación.

const menu = document.querySelector("#menu");

const nav = document.querySelector("#nav");


// Abrimos o cerramos el menú al hacer clic.

menu.addEventListener("click", () => {

    const isOpen = nav.classList.toggle("open");


    // Actualizamos los atributos de accesibilidad.

    menu.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    menu.setAttribute(
        "aria-label",
        isOpen ? "Cerrar menú" : "Abrir menú"
    );

});


// ========================================
// 7. CERRAR EL MENÚ AL SELECCIONAR UN ENLACE
// ========================================

const navLinks = nav.querySelectorAll("a");

navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        // Cerramos el menú.

        nav.classList.remove("open");


        // Actualizamos el estado del botón.

        menu.setAttribute(
            "aria-expanded",
            "false"
        );

        menu.setAttribute(
            "aria-label",
            "Abrir menú"
        );

    });

});


// ========================================
// 8. ACTUALIZAR EL AÑO AUTOMÁTICAMENTE
// ========================================

// Obtenemos el año actual.

const currentYear = new Date().getFullYear();


// Lo mostramos en el pie de página.

document.querySelector("#year").textContent = currentYear;


// ========================================
// 9. INICIAR EL PORTAFOLIO
// ========================================

// Mostramos todos los proyectos
// cuando se carga la página.

showProjects();