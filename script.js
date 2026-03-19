// Interacciones simples para la página
document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu toggle (simple version)
    const mobileMenuBtn = document.querySelector('.mobile-menu');
    
    mobileMenuBtn.addEventListener('click', () => {
        alert('Menú móvil abierto - Funcionalidad a completar');
    });

    // 3D Tilt effect on code editor via mousemove (Only for desktop)
    const heroVisual = document.querySelector('.hero-visual');
    const editor = document.querySelector('.code-editor');

    if (window.innerWidth > 1024 && heroVisual) {
        heroVisual.addEventListener('mousemove', (e) => {
            const rect = heroVisual.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -10;
            const rotateY = ((x - centerX) / centerX) * 10;
            
            editor.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            editor.style.transition = 'none';
        });

        heroVisual.addEventListener('mouseleave', () => {
            editor.style.transform = 'rotateY(-10deg) rotateX(5deg)';
            editor.style.transition = 'transform 0.5s ease';
        });
    }

    // Scroll reveal animation for features
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s, box-shadow 0.3s ease`;
        observer.observe(card);
    });
});
