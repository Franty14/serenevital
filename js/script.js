"use strict";


/* =========================================================
   ELEMENTOS
========================================================= */
const body = document.body;

const header = document.querySelector(".header");

const menuButton = document.getElementById("menuButton");

const navigation = document.getElementById("navigation");

const navigationLinks = document.querySelectorAll(
    ".navigation__link"
);

const scrollTopButton = document.getElementById(
    "scrollTop"
);

const currentYear = document.getElementById(
    "currentYear"
);

const bookingForm = document.getElementById(
    "bookingForm"
);

const serviceSelect = document.getElementById(
    "service"
);

const dateInput = document.getElementById(
    "date"
);

const serviceButtons = document.querySelectorAll(
    "[data-service]"
);

const accordionItems = document.querySelectorAll(
    ".accordion-item"
);

const toast = document.getElementById(
    "toast"
);

const toastTitle = document.getElementById(
    "toastTitle"
);

const toastMessage = document.getElementById(
    "toastMessage"
);

const closeToastButton = document.getElementById(
    "closeToast"
);


/* =========================================================
   AÑO ACTUAL
========================================================= */
if (currentYear) {
    currentYear.textContent =
        new Date().getFullYear();
}


/* =========================================================
   MENÚ RESPONSIVE
========================================================= */
function openMenu() {

    if (!menuButton || !navigation) {
        return;
    }

    menuButton.classList.add("active");

    navigation.classList.add("open");

    menuButton.setAttribute(
        "aria-expanded",
        "true"
    );

    menuButton.setAttribute(
        "aria-label",
        "Cerrar menú"
    );

    body.classList.add("menu-open");
}


function closeMenu() {

    if (!menuButton || !navigation) {
        return;
    }

    menuButton.classList.remove("active");

    navigation.classList.remove("open");

    menuButton.setAttribute(
        "aria-expanded",
        "false"
    );

    menuButton.setAttribute(
        "aria-label",
        "Abrir menú"
    );

    body.classList.remove("menu-open");
}


function toggleMenu() {

    if (!navigation) {
        return;
    }

    const menuIsOpen =
        navigation.classList.contains("open");

    if (menuIsOpen) {
        closeMenu();
    } else {
        openMenu();
    }

}


if (menuButton && navigation) {

    menuButton.addEventListener(
        "click",
        toggleMenu
    );


    navigationLinks.forEach((link) => {

        link.addEventListener(
            "click",
            closeMenu
        );

    });


    document.addEventListener(
        "click",
        (event) => {

            const clickedInsideNavigation =
                navigation.contains(event.target);

            const clickedMenuButton =
                menuButton.contains(event.target);

            if (
                navigation.classList.contains("open") &&
                !clickedInsideNavigation &&
                !clickedMenuButton
            ) {
                closeMenu();
            }

        }
    );


    window.addEventListener(
        "resize",
        () => {

            if (window.innerWidth > 940) {
                closeMenu();
            }

        }
    );

}


/* =========================================================
   ENCABEZADO Y BOTÓN SUBIR
========================================================= */
function handleScroll() {

    const scrollPosition =
        window.scrollY;


    if (header) {

        header.classList.toggle(
            "scrolled",
            scrollPosition > 30
        );

    }


    if (scrollTopButton) {

        scrollTopButton.classList.toggle(
            "visible",
            scrollPosition > 500
        );

    }

}


window.addEventListener(
    "scroll",
    handleScroll,
    {
        passive: true
    }
);

handleScroll();


if (scrollTopButton) {

    scrollTopButton.addEventListener(
        "click",
        () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }
    );

}


/* =========================================================
   NAVEGACIÓN ACTIVA
========================================================= */
const sections = document.querySelectorAll(
    "section[id], header[id]"
);


function updateActiveNavigation() {

    let currentSectionId = "inicio";

    const referencePosition =
        window.scrollY + 150;


    sections.forEach((section) => {

        const sectionTop =
            section.offsetTop;

        const sectionBottom =
            sectionTop + section.offsetHeight;


        if (
            referencePosition >= sectionTop &&
            referencePosition < sectionBottom
        ) {
            currentSectionId = section.id;
        }

    });


    navigationLinks.forEach((link) => {

        const destination =
            link.getAttribute("href");

        link.classList.toggle(
            "active",
            destination === `#${currentSectionId}`
        );

    });

}


window.addEventListener(
    "scroll",
    updateActiveNavigation,
    {
        passive: true
    }
);

updateActiveNavigation();


/* =========================================================
   FECHA MÍNIMA
========================================================= */
function getLocalDateString(date) {

    const year =
        date.getFullYear();

    const month =
        String(
            date.getMonth() + 1
        ).padStart(2, "0");

    const day =
        String(
            date.getDate()
        ).padStart(2, "0");


    return `${year}-${month}-${day}`;

}


if (dateInput) {

    dateInput.min =
        getLocalDateString(
            new Date()
        );

}


/* =========================================================
   SELECCIONAR SERVICIO
========================================================= */
serviceButtons.forEach((button) => {

    button.addEventListener(
        "click",
        () => {

            const selectedService =
                button.dataset.service;


            if (
                serviceSelect &&
                selectedService
            ) {

                serviceSelect.value =
                    selectedService;

                clearFieldError(
                    serviceSelect
                );

            }


            const bookingSection =
                document.getElementById(
                    "reservar"
                );


            if (bookingSection) {

                bookingSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }


            window.setTimeout(
                () => {

                    serviceSelect?.focus();

                },
                650
            );

        }
    );

});


/* =========================================================
   ACORDEÓN
========================================================= */
accordionItems.forEach((item) => {

    const button =
        item.querySelector(
            ".accordion-item__button"
        );


    if (!button) {
        return;
    }


    button.addEventListener(
        "click",
        () => {

            const itemWasActive =
                item.classList.contains(
                    "active"
                );


            accordionItems.forEach(
                (otherItem) => {

                    otherItem.classList.remove(
                        "active"
                    );


                    const otherButton =
                        otherItem.querySelector(
                            ".accordion-item__button"
                        );


                    otherButton?.setAttribute(
                        "aria-expanded",
                        "false"
                    );

                }
            );


            if (!itemWasActive) {

                item.classList.add(
                    "active"
                );

                button.setAttribute(
                    "aria-expanded",
                    "true"
                );

            }

        }
    );

});


/* =========================================================
   SLIDER DE TESTIMONIOS
========================================================= */
const testimonialTrack =
    document.getElementById(
        "testimonialTrack"
    );

const previousTestimonialButton =
    document.getElementById(
        "previousTestimonial"
    );

const nextTestimonialButton =
    document.getElementById(
        "nextTestimonial"
    );

const testimonialDots =
    document.getElementById(
        "testimonialDots"
    );


let testimonialCards = [];

let testimonialIndex = 0;

let testimonialsPerView = 3;

let totalTestimonialPositions = 1;

let testimonialAutoplay = null;


function getTestimonialsPerView() {

    if (window.innerWidth <= 740) {
        return 1;
    }

    if (window.innerWidth <= 1100) {
        return 2;
    }

    return 3;

}


function calculateTestimonialPositions() {

    testimonialsPerView =
        getTestimonialsPerView();


    totalTestimonialPositions =
        Math.max(
            1,
            testimonialCards.length -
            testimonialsPerView +
            1
        );


    if (
        testimonialIndex >=
        totalTestimonialPositions
    ) {

        testimonialIndex =
            totalTestimonialPositions - 1;

    }

}


function createTestimonialDots() {

    if (!testimonialDots) {
        return;
    }


    testimonialDots.innerHTML = "";


    for (
        let index = 0;
        index < totalTestimonialPositions;
        index += 1
    ) {

        const dot =
            document.createElement(
                "button"
            );


        dot.type = "button";

        dot.className =
            "testimonials__dot";


        dot.setAttribute(
            "aria-label",
            `Mostrar testimonios ${index + 1}`
        );


        if (
            index === testimonialIndex
        ) {
            dot.classList.add("active");
        }


        dot.addEventListener(
            "click",
            () => {

                testimonialIndex =
                    index;

                updateTestimonialSlider();

                restartTestimonialAutoplay();

            }
        );


        testimonialDots.appendChild(
            dot
        );

    }

}


function getTestimonialMovement() {

    if (!testimonialCards.length) {
        return 0;
    }


    const firstCard =
        testimonialCards[0];


    const styles =
        window.getComputedStyle(
            firstCard
        );


    const marginRight =
        Number.parseFloat(
            styles.marginRight
        ) || 0;


    return (
        firstCard.getBoundingClientRect().width +
        marginRight
    );

}


function updateTestimonialSlider() {

    if (
        !testimonialTrack ||
        !testimonialCards.length
    ) {
        return;
    }


    const movement =
        getTestimonialMovement();


    testimonialTrack.style.transform =
        `translateX(-${
            testimonialIndex * movement
        }px)`;


    const dots =
        testimonialDots
            ?.querySelectorAll(
                ".testimonials__dot"
            ) || [];


    dots.forEach(
        (dot, index) => {

            dot.classList.toggle(
                "active",
                index === testimonialIndex
            );

        }
    );

}


function showNextTestimonial() {

    testimonialIndex += 1;


    if (
        testimonialIndex >=
        totalTestimonialPositions
    ) {
        testimonialIndex = 0;
    }


    updateTestimonialSlider();

}


function showPreviousTestimonial() {

    testimonialIndex -= 1;


    if (testimonialIndex < 0) {

        testimonialIndex =
            totalTestimonialPositions - 1;

    }


    updateTestimonialSlider();

}


function stopTestimonialAutoplay() {

    if (!testimonialAutoplay) {
        return;
    }


    window.clearInterval(
        testimonialAutoplay
    );

    testimonialAutoplay = null;

}


function startTestimonialAutoplay() {

    stopTestimonialAutoplay();


    if (
        totalTestimonialPositions <= 1
    ) {
        return;
    }


    testimonialAutoplay =
        window.setInterval(
            showNextTestimonial,
            6000
        );

}


function restartTestimonialAutoplay() {

    stopTestimonialAutoplay();

    startTestimonialAutoplay();

}


function initializeTestimonialSlider() {

    if (!testimonialTrack) {
        return;
    }


    testimonialCards =
        Array.from(
            testimonialTrack.querySelectorAll(
                ".testimonial-card"
            )
        );


    calculateTestimonialPositions();

    createTestimonialDots();

    updateTestimonialSlider();

    startTestimonialAutoplay();

}


previousTestimonialButton?.addEventListener(
    "click",
    () => {

        showPreviousTestimonial();

        restartTestimonialAutoplay();

    }
);


nextTestimonialButton?.addEventListener(
    "click",
    () => {

        showNextTestimonial();

        restartTestimonialAutoplay();

    }
);


testimonialTrack?.addEventListener(
    "mouseenter",
    stopTestimonialAutoplay
);


testimonialTrack?.addEventListener(
    "mouseleave",
    startTestimonialAutoplay
);


let testimonialTouchStartX = 0;

let testimonialTouchEndX = 0;


testimonialTrack?.addEventListener(
    "touchstart",
    (event) => {

        testimonialTouchStartX =
            event.changedTouches[0].screenX;

        stopTestimonialAutoplay();

    },
    {
        passive: true
    }
);


testimonialTrack?.addEventListener(
    "touchend",
    (event) => {

        testimonialTouchEndX =
            event.changedTouches[0].screenX;


        const difference =
            testimonialTouchStartX -
            testimonialTouchEndX;


        if (
            Math.abs(difference) > 45
        ) {

            if (difference > 0) {
                showNextTestimonial();
            } else {
                showPreviousTestimonial();
            }

        }


        startTestimonialAutoplay();

    },
    {
        passive: true
    }
);


let resizeTimer = null;


window.addEventListener(
    "resize",
    () => {

        window.clearTimeout(
            resizeTimer
        );


        resizeTimer =
            window.setTimeout(
                () => {

                    calculateTestimonialPositions();

                    createTestimonialDots();

                    updateTestimonialSlider();

                    restartTestimonialAutoplay();

                },
                180
            );

    }
);


initializeTestimonialSlider();


/* =========================================================
   TOAST
========================================================= */
let toastTimer = null;


function showToast(title, message) {

    if (
        !toast ||
        !toastTitle ||
        !toastMessage
    ) {
        return;
    }


    toastTitle.textContent =
        title;

    toastMessage.textContent =
        message;


    toast.classList.add(
        "show"
    );


    if (toastTimer) {

        window.clearTimeout(
            toastTimer
        );

    }


    toastTimer =
        window.setTimeout(
            hideToast,
            4500
        );

}


function hideToast() {

    toast?.classList.remove(
        "show"
    );


    if (toastTimer) {

        window.clearTimeout(
            toastTimer
        );

        toastTimer = null;

    }

}


closeToastButton?.addEventListener(
    "click",
    hideToast
);


/* =========================================================
   VALIDACIÓN
========================================================= */
function getFormGroup(field) {

    return field?.closest(
        ".form-group"
    ) || null;

}


function setFieldError(
    field,
    message
) {

    const formGroup =
        getFormGroup(field);


    if (!formGroup) {
        return;
    }


    formGroup.classList.add(
        "invalid"
    );


    const errorElement =
        formGroup.querySelector(
            ".form-error"
        );


    if (errorElement) {

        errorElement.textContent =
            message;

    }

}


function clearFieldError(field) {

    const formGroup =
        getFormGroup(field);


    if (!formGroup) {
        return;
    }


    formGroup.classList.remove(
        "invalid"
    );


    const errorElement =
        formGroup.querySelector(
            ".form-error"
        );


    if (errorElement) {

        errorElement.textContent = "";

    }

}


function validateName(field) {

    if (!field) {
        return false;
    }


    const value =
        field.value.trim();


    if (!value) {

        setFieldError(
            field,
            "Escribe tu nombre completo."
        );

        return false;

    }


    if (value.length < 3) {

        setFieldError(
            field,
            "El nombre debe tener al menos 3 caracteres."
        );

        return false;

    }


    clearFieldError(field);

    return true;

}


function validatePhone(field) {

    if (!field) {
        return false;
    }


    const value =
        field.value.trim();


    const digits =
        value.replace(/\D/g, "");


    if (!value) {

        setFieldError(
            field,
            "Escribe tu número de teléfono."
        );

        return false;

    }


    if (
        digits.length < 8 ||
        digits.length > 15
    ) {

        setFieldError(
            field,
            "Ingresa un número de teléfono válido."
        );

        return false;

    }


    clearFieldError(field);

    return true;

}


function validateService(field) {

    if (!field) {
        return false;
    }


    if (!field.value) {

        setFieldError(
            field,
            "Selecciona un servicio."
        );

        return false;

    }


    clearFieldError(field);

    return true;

}


function validateDate(field) {

    if (!field || !field.value) {

        clearFieldError(field);

        return true;

    }


    const selectedDate =
        new Date(
            `${field.value}T00:00:00`
        );


    const currentDate =
        new Date();


    currentDate.setHours(
        0,
        0,
        0,
        0
    );


    if (
        selectedDate < currentDate
    ) {

        setFieldError(
            field,
            "Selecciona una fecha igual o posterior a hoy."
        );

        return false;

    }


    clearFieldError(field);

    return true;

}


function validateConsent() {

    const consent =
        document.getElementById(
            "consent"
        );


    const consentError =
        document.getElementById(
            "consentError"
        );


    if (
        !consent ||
        !consentError
    ) {
        return true;
    }


    if (!consent.checked) {

        consentError.textContent =
            "Debes aceptar el uso de los datos para continuar.";

        return false;

    }


    consentError.textContent = "";

    return true;

}


/* =========================================================
   VALIDACIÓN EN TIEMPO REAL
========================================================= */
const formFields =
    bookingForm
        ?.querySelectorAll(
            "input, select, textarea"
        ) || [];


formFields.forEach((field) => {

    field.addEventListener(
        "input",
        () => {

            if (field.id === "name") {
                validateName(field);
            }

            if (field.id === "phone") {
                validatePhone(field);
            }

            if (field.id === "date") {
                validateDate(field);
            }

            if (field.id === "consent") {
                validateConsent();
            }

        }
    );


    field.addEventListener(
        "change",
        () => {

            if (field.id === "service") {
                validateService(field);
            }

            if (field.id === "date") {
                validateDate(field);
            }

            if (field.id === "consent") {
                validateConsent();
            }

        }
    );

});


/* =========================================================
   FORMATEAR FECHA
========================================================= */
function formatDateForMessage(
    dateValue
) {

    if (!dateValue) {

        return "Sin preferencia específica";

    }


    const date =
        new Date(
            `${dateValue}T00:00:00`
        );


    return new Intl.DateTimeFormat(
        "es-CR",
        {
            weekday: "long",
            day: "2-digit",
            month: "long",
            year: "numeric"
        }
    ).format(date);

}


/* =========================================================
   ENVÍO POR WHATSAPP
========================================================= */
bookingForm?.addEventListener(
    "submit",
    (event) => {

        event.preventDefault();


        const nameField =
            document.getElementById(
                "name"
            );

        const phoneField =
            document.getElementById(
                "phone"
            );

        const serviceField =
            document.getElementById(
                "service"
            );

        const dateField =
            document.getElementById(
                "date"
            );

        const scheduleField =
            document.getElementById(
                "schedule"
            );

        const messageField =
            document.getElementById(
                "message"
            );


        const nameIsValid =
            validateName(nameField);

        const phoneIsValid =
            validatePhone(phoneField);

        const serviceIsValid =
            validateService(serviceField);

        const dateIsValid =
            validateDate(dateField);

        const consentIsValid =
            validateConsent();


        const formIsValid =
            nameIsValid &&
            phoneIsValid &&
            serviceIsValid &&
            dateIsValid &&
            consentIsValid;


        if (!formIsValid) {

            const firstInvalidField =
                bookingForm.querySelector(
                    ".form-group.invalid input, " +
                    ".form-group.invalid select, " +
                    ".form-group.invalid textarea"
                );


            firstInvalidField?.focus();


            showToast(
                "Revisa la información",
                "Completa correctamente los campos marcados."
            );


            return;

        }


        const name =
            nameField.value.trim();

        const phone =
            phoneField.value.trim();

        const service =
            serviceField.value;

        const preferredDate =
            formatDateForMessage(
                dateField.value
            );

        const preferredSchedule =
            scheduleField.value ||
            "Sin preferencia específica";

        const additionalMessage =
            messageField.value.trim() ||
            "Sin comentario adicional";


        const whatsappMessage = [

            "Hola Serene Vital, me gustaría solicitar una cita.",

            "",

            `Nombre: ${name}`,

            `Teléfono: ${phone}`,

            `Servicio: ${service}`,

            `Fecha preferida: ${preferredDate}`,

            `Horario preferido: ${preferredSchedule}`,

            `Comentario: ${additionalMessage}`,

            "",

            "Quedo pendiente de la confirmación. Muchas gracias."

        ].join("\n");


        const whatsappNumber =
            "50672271644";


        const whatsappUrl =
            `https://wa.me/${whatsappNumber}` +
            `?text=${
                encodeURIComponent(
                    whatsappMessage
                )
            }`;


        showToast(
            "Solicitud preparada",
            "Se abrirá WhatsApp para que envíes el mensaje."
        );


        window.setTimeout(
            () => {

                const whatsappWindow =
                    window.open(
                        whatsappUrl,
                        "_blank",
                        "noopener,noreferrer"
                    );


                if (!whatsappWindow) {

                    window.location.href =
                        whatsappUrl;

                }

            },
            450
        );

    }
);


/* =========================================================
   ANIMACIONES
========================================================= */
const revealElements =
    document.querySelectorAll(
        [
            ".section-heading",
            ".service-card",
            ".warning-item",
            ".warning__visual",
            ".about-value",
            ".about__visual",
            ".process-card",
            ".testimonial-card",
            ".accordion-item",
            ".booking__information",
            ".booking__form-container"
        ].join(",")
    );


revealElements.forEach(
    (element) => {

        element.classList.add(
            "reveal"
        );

    }
);


if (
    "IntersectionObserver" in window
) {

    const observer =
        new IntersectionObserver(
            (entries, currentObserver) => {

                entries.forEach(
                    (entry) => {

                        if (!entry.isIntersecting) {
                            return;
                        }


                        entry.target.classList.add(
                            "revealed"
                        );


                        currentObserver.unobserve(
                            entry.target
                        );

                    }
                );

            },
            {
                threshold: 0.1,
                rootMargin:
                    "0px 0px -35px 0px"
            }
        );


    revealElements.forEach(
        (element) => {

            observer.observe(
                element
            );

        }
    );

} else {

    revealElements.forEach(
        (element) => {

            element.classList.add(
                "revealed"
            );

        }
    );

}


/* =========================================================
   ESCAPE
========================================================= */
document.addEventListener(
    "keydown",
    (event) => {

        if (event.key !== "Escape") {
            return;
        }


        if (
            navigation?.classList.contains(
                "open"
            )
        ) {
            closeMenu();
        }


        if (
            toast?.classList.contains(
                "show"
            )
        ) {
            hideToast();
        }

    }
);