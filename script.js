document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Handle Search Form Submission
    const partsForm = document.getElementById('partsForm');
    if (partsForm) {
        partsForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const brand = partsForm.querySelector('input[placeholder*="Marque"]').value;
            const model = partsForm.querySelector('input[placeholder*="Modèle"]').value;
            const part = partsForm.querySelector('input[placeholder*="Pièce"]').value;

            alert(`Recherche lancée pour : ${part} (${brand} ${model})\n\n(Ceci est une démo, aucune base de données n'est connectée.)`);
        });
    }

    // Handle Contact Form Submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = contactForm.querySelector('input[type="text"]').value;

            alert(`Merci ${name}, votre message a bien été envoyé !\nNous vous répondrons sous 24h.`);
            contactForm.reset();
        });
    }

    // Header scroll effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 4px 10px rgba(0,0,0,0.2)';
        } else {
            header.style.boxShadow = '0 2px 5px rgba(0,0,0,0.1)';
        }
    });
});
