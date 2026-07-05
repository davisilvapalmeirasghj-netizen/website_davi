const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const backToTopButton = document.querySelector(".back-to-top");
const contactForm = document.querySelector("#contact-form");

function setupMobileMenu() {
    if (!navToggle || !siteNav) {
        return;
    }

    navToggle.addEventListener("click", () => {
        const isOpen = siteNav.classList.toggle("is-open");
        navToggle.classList.toggle("is-open", isOpen);
        navToggle.setAttribute("aria-expanded", String(isOpen));
        navToggle.setAttribute("aria-label", isOpen ? "Fechar menu de navegação" : "Abrir menu de navegação");
    });

    siteNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            siteNav.classList.remove("is-open");
            navToggle.classList.remove("is-open");
            navToggle.setAttribute("aria-expanded", "false");
            navToggle.setAttribute("aria-label", "Abrir menu de navegação");
        });
    });
}

function setupBackToTop() {
    if (!backToTopButton) {
        return;
    }

    window.addEventListener("scroll", () => {
        backToTopButton.classList.toggle("is-visible", window.scrollY > 420);
    });

    backToTopButton.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

function setupScrollReveal() {
    const revealElements = document.querySelectorAll(".reveal");

    if (!revealElements.length) {
        return;
    }

    if (!("IntersectionObserver" in window)) {
        revealElements.forEach((element) => element.classList.add("is-visible"));
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.14
    });

    revealElements.forEach((element) => observer.observe(element));
}

function setFieldError(field, message) {
    const formGroup = field.closest(".form-group");
    const errorElement = document.querySelector(`#${field.id}-error`);

    if (formGroup) {
        formGroup.classList.toggle("is-invalid", Boolean(message));
    }

    field.setAttribute("aria-invalid", String(Boolean(message)));

    if (errorElement) {
        errorElement.textContent = message;
    }
}

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function validateBrazilianPhone(phone) {
    if (!phone) {
        return true;
    }

    const digits = phone.replace(/\D/g, "");

    if (digits.startsWith("55")) {
        const nationalNumber = digits.slice(2);
        return nationalNumber.length === 10 || nationalNumber.length === 11;
    }

    return digits.length === 10 || digits.length === 11;
}

function validateContactForm() {
    const fields = {
        name: contactForm.querySelector("#name"),
        email: contactForm.querySelector("#email"),
        phone: contactForm.querySelector("#phone"),
        subject: contactForm.querySelector("#subject"),
        message: contactForm.querySelector("#message")
    };

    let isValid = true;

    const nameValue = fields.name.value.trim();
    const emailValue = fields.email.value.trim();
    const phoneValue = fields.phone.value.trim();
    const subjectValue = fields.subject.value.trim();
    const messageValue = fields.message.value.trim();

    if (nameValue.length < 3) {
        setFieldError(fields.name, "Informe um nome com pelo menos 3 caracteres.");
        isValid = false;
    } else {
        setFieldError(fields.name, "");
    }

    if (!validateEmail(emailValue)) {
        setFieldError(fields.email, "Informe um e-mail válido.");
        isValid = false;
    } else {
        setFieldError(fields.email, "");
    }

    if (!validateBrazilianPhone(phoneValue)) {
        setFieldError(fields.phone, "Informe um telefone brasileiro com DDD, como 55 62 981232988.");
        isValid = false;
    } else {
        setFieldError(fields.phone, "");
    }

    if (!subjectValue) {
        setFieldError(fields.subject, "Selecione um assunto.");
        isValid = false;
    } else {
        setFieldError(fields.subject, "");
    }

    if (messageValue.length < 12) {
        setFieldError(fields.message, "Escreva uma mensagem com pelo menos 12 caracteres.");
        isValid = false;
    } else {
        setFieldError(fields.message, "");
    }

    return isValid;
}

function setupContactForm() {
    if (!contactForm) {
        return;
    }

    const formStatus = document.querySelector("#form-status");

    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const isValid = validateContactForm();

        formStatus.className = "form-status";

        if (!isValid) {
            formStatus.textContent = "Revise os campos destacados antes de simular o envio.";
            formStatus.classList.add("is-error");
            return;
        }

        // Simulação Front-End: os dados não são enviados para nenhum servidor.
        contactForm.reset();
        contactForm.querySelectorAll("[aria-invalid]").forEach((field) => {
            field.setAttribute("aria-invalid", "false");
        });
        contactForm.querySelectorAll(".form-group").forEach((group) => {
            group.classList.remove("is-invalid");
        });
        contactForm.querySelectorAll(".field-error").forEach((error) => {
            error.textContent = "";
        });

        formStatus.textContent = "Mensagem simulada com sucesso. Obrigado pelo contato!";
        formStatus.classList.add("is-success");
    });
}

setupMobileMenu();
setupBackToTop();
setupScrollReveal();
setupContactForm();
