// Aguarda o carregamento completo do documento
document.addEventListener("DOMContentLoaded", () => {
    console.log("Site do Junji Ito carregado com sucesso!");

    // Efeito sutil ao rolar a página para as seções (opcional)
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.obra-card').forEach(card => {
        observer.observe(card);
    });

    let currentIndex = 0;

    // Seleciona os elementos do DOM
    const track = document.getElementById('track');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const wrapper = document.querySelector('.slideshow-wrapper');

    // Função interna que faz o cálculo e move o slide
    function moveSlide(direction) {
        const cards = document.querySelectorAll('.obra-card');
        if (cards.length === 0 || !track || !wrapper) return;

        const cardWidth = cards[0].offsetWidth + 20; // Largura do card + gap do CSS
        const wrapperWidth = wrapper.offsetWidth;
        
        const totalCards = cards.length;
        const visibleCards = Math.floor(wrapperWidth / cardWidth);
        const maxIndex = Math.max(0, totalCards - visibleCards);

        // Atualiza o índice
        currentIndex += direction;

        // Efeito de loop nas pontas
        if (currentIndex < 0) {
            currentIndex = maxIndex;
        } else if (currentIndex > maxIndex) {
            currentIndex = 0;
        }

        // Aplica o movimento
        const amountToMove = -currentIndex * cardWidth;
        track.style.transform = `translateX(${amountToMove}px)`;
    }

    // Atribui as funções aos botões de forma segura via JavaScript
    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => moveSlide(-1));
        nextBtn.addEventListener('click', () => moveSlide(1));
    }

    // Ajusta a posição caso o usuário redimensione a tela
    window.addEventListener('resize', () => {
        currentIndex = 0;
        if (track) track.style.transform = `translateX(0px)`;
    });


});

