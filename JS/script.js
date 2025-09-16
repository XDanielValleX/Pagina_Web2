document.addEventListener("DOMContentLoaded", () => {
    /** ======================
     *  ANIMACIÓN DE CARDS (services__article)
     *  ======================
     *  - Al pasar el mouse sobre las tarjetas de servicios,
     *    estas se elevan un poco y muestran sombra.
     *  - Al quitar el mouse, vuelven a su estado original.
     */
    document.querySelectorAll(".services__article").forEach(card => {
        card.addEventListener("mouseover", () => {
            card.style.transform = "translateY(-10px)"; // Eleva la card
            card.style.boxShadow = "0 10px 20px rgba(0,0,0,0.2)"; // Sombra
            card.style.transition = "all 0.3s ease"; // Transición suave
        });

        card.addEventListener("mouseout", () => {
            card.style.transform = "translateY(0)"; // Regresa a su posición
            card.style.boxShadow = "none"; // Quita la sombra
        });
    });

    /** ======================
     *  ANIMACIÓN DE BOTONES
     *  ======================
     *  - Escala el botón al pasar el mouse.
     *  - Aumenta un poco el brillo.
     *  - Al hacer clic, se reduce (efecto presión).
     */
    const botones = document.querySelectorAll(
        "button, .hero__cta, .cta__links, .contact__submit, .footer__submit, .services__link, .nav__link"
    );

    botones.forEach(boton => {
        boton.addEventListener("mouseover", () => {
            boton.style.transform = "scale(1.1)"; // Crece un poco
            boton.style.transition = "all 0.3s ease";
            boton.style.filter = "brightness(1.1)"; // Aumenta brillo
        });

        boton.addEventListener("mouseout", () => {
            boton.style.transform = "scale(1)"; // Vuelve al tamaño normal
            boton.style.filter = "brightness(1)"; // Brillo normal
        });

        boton.addEventListener("mousedown", () => {
            boton.style.transform = "scale(0.95)"; // Se encoge al presionar
        });

        boton.addEventListener("mouseup", () => {
            boton.style.transform = "scale(1.1)"; // Rebota al soltar
        });
    });

    /** ======================
     *  ANIMACIÓN NAV MENU
     *  ======================
     *  - Hace que el menú lateral se deslice desde la derecha.
     *  - Controlado por el checkbox del menú hamburguesa.
     */
    const checkbox = document.querySelector(".nav__checkbox"); // Botón hamburguesa
    const navList = document.querySelector(".nav__list"); // Lista del menú

    navList.style.transform = "translateX(-2%)"; // Posición inicial
    navList.style.transition = "transform 0.5s ease"; // Transición suave

    // Escucha cuando el checkbox cambia de estado
    checkbox.addEventListener("change", () => {
        if (checkbox.checked) {
            navList.style.transform = "translateX(0)"; // Muestra menú
        } else {
            navList.style.transform = "translateX(100%)"; // Lo oculta a la derecha
        }
    });

    /** ======================
     *  ANIMACIÓN OUR WORKING PROCESS (FAQ) - HOVER
     *  ======================
     *  - Escala cada item del FAQ cuando el usuario pasa el mouse.
     *  - Da efecto de resaltar con brillo.
     *  - Incluye un rebote al hacer clic.
     */
    const faqItems = document.querySelectorAll(".faq__item");

    faqItems.forEach(item => {
        item.addEventListener("mouseover", () => {
            item.style.transform = "scale(1.03)"; // Crece un poco
            item.style.transition = "all 0.3s ease";
            item.style.filter = "brightness(1.05)"; // Más claro
        });

        item.addEventListener("mouseout", () => {
            item.style.transform = "scale(1)"; // Regresa al tamaño normal
            item.style.filter = "brightness(1)"; // Brillo normal
        });

        item.addEventListener("mousedown", () => {
            item.style.transform = "scale(0.97)"; // Encoge al presionar
        });

        item.addEventListener("mouseup", () => {
            item.style.transform = "scale(1.03)"; // Rebote al soltar
        });
    });

    /** ======================
     *  ANIMACIÓN OUR WORKING PROCESS (FAQ) - SLIDE/FADE
     *  ======================
     *  - Hace que las respuestas del FAQ se deslicen y aparezcan
     *    suavemente cuando el usuario abre/cierra un <details>.
     */
    faqItems.forEach(item => {
        const answer = item.querySelector(".faq__answer");

        if (answer) {
            answer.style.maxHeight = "0"; // Cerrado por defecto
            answer.style.overflow = "hidden"; // Evita desbordes
            answer.style.transition = "max-height 0.4s ease, opacity 0.4s ease"; // Animación suave
            answer.style.opacity = "0"; // Invisible al inicio

            // Se activa cuando el <details> cambia
            item.addEventListener("toggle", () => {
                if (item.open) {
                    answer.style.maxHeight = answer.scrollHeight + "px"; // Se expande
                    answer.style.opacity = "1"; // Visible
                } else {
                    answer.style.maxHeight = "0"; // Se cierra
                    answer.style.opacity = "0"; // Invisible
                }
            });
        }
    });

    /** ======================
     *  ANIMACIÓN DE TEXTO (EFECTO ESCRIBIR)
     *  ======================
     *  - Recorre todos los elementos de texto (títulos y párrafos).
     *  - Borra su contenido y lo vuelve a escribir, simulando
     *    el efecto de "máquina de escribir".
     */
    const typewriterElements = document.querySelectorAll("h1, h2, h3, h4, p, .paragraph, .title");

    typewriterElements.forEach(el => {
        const texto = el.textContent;       // Guardamos el texto original
        el.textContent = "";                // Lo borramos para empezar a "escribir"
        el.style.visibility = "visible";    // Aseguramos que sea visible

        let i = 0; // Índice para recorrer el texto
        function escribir() {
            if (i < texto.length) {
                el.textContent += texto.charAt(i); // Agrega una letra
                i++;
                setTimeout(escribir, 20); // Velocidad de escritura (ms)
            }
        }
        escribir(); // Inicia la animación
    });
});
