
// -- Icons --
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
});

// -- Modal Logic --

window.openModal = function (modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }
};

window.closeModal = function (event, modalElement) {
    if (event.target === modalElement) {
        modalElement.classList.remove('active');
        document.body.style.overflow = '';
    }
};

window.closeModalDirect = function (modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
};

// -- Section Logic (Full Screen Overlay) --

window.openSection = function (sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.classList.add('active');
        document.body.style.overflow = 'hidden';
        window.scrollTo(0, 0); // Scroll to top of overlay
    }
};

window.closeSection = function (sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.classList.remove('active');
        document.body.style.overflow = '';
    }
};

// -- Form Handling --
window.handleSubmit = function (event, type) {
    event.preventDefault();
    const btn = event.target.querySelector('button[type="submit"]');
    const originalText = btn.innerText;

    btn.innerText = 'Enviando...';
    btn.disabled = true;

    // Simulate API call
    setTimeout(() => {
        btn.innerText = (type === 'recetas') ? 'Listo. Revisa tu correo.' : '¡Enviado!';
        btn.style.backgroundColor = 'var(--color-sage)';

        setTimeout(() => {
            // Close modal after success
            const modalId = (type === 'recetas') ? 'modal-recetas' : 'modal-rutina';
            window.closeModalDirect(modalId);

            // Reset form
            event.target.reset();
            btn.innerText = originalText;
            btn.disabled = false;
            btn.style.backgroundColor = '';
        }, 2000);
    }, 1000);
};
