const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// Carrossel de produtos
const carouselSlides = document.querySelector('.carousel-slides');
const slideImages = document.querySelectorAll('.carousel-slides img');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

let currentSlide = 0;

function updateCarousel() {
    if (!carouselSlides || slideImages.length === 0) {
        return;
    }

    const slideWidth = slideImages[0].clientWidth;
    carouselSlides.style.transform = `translateX(${-slideWidth * currentSlide}px)`;
}

if (nextBtn && prevBtn) {
    nextBtn.addEventListener('click', () => {
        if (slideImages.length === 0) {
            return;
        }

        if (currentSlide >= slideImages.length - 1) {
            currentSlide = 0;
        } else {
            currentSlide += 1;
        }
        updateCarousel();
    });

    prevBtn.addEventListener('click', () => {
        if (slideImages.length === 0) {
            return;
        }

        if (currentSlide <= 0) {
            currentSlide = slideImages.length - 1;
        } else {
            currentSlide -= 1;
        }
        updateCarousel();
    });
}

// Envio de encomenda via WhatsApp - Estava faltando a parte lógica para puxar as variaveis e abrir a mensagem
const orderForm = document.getElementById('orderForm');
if (orderForm) {
    orderForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const nome = document.getElementById('nome')?.value.trim() || '';
        const telefone = document.getElementById('telefone')?.value.trim() || '';
        const quantidade = document.getElementById('quantidade')?.value || '1';
        const sabor = document.getElementById('sabor')?.value || '';
        const observacoes = document.getElementById('observacoes')?.value.trim();

    const mensagem = `Olá, gostaria de fazer uma encomenda:\n\n*Nome:* ${nome}\n*Telefone:* ${telefone}\n*Quantidade:* ${quantidade}\n*Sabor:* ${sabor}\n*Observações:* ${observacoes || 'Nenhuma'}`;
    const url = `https://wa.me/5518997454657?text=${encodeURIComponent(mensagem)}`;

        window.open(url, '_blank');
    });
}

// Feedback
const feedbackForm = document.getElementById('feedbackForm');
if (feedbackForm) {
    feedbackForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const nome = document.getElementById('feedback-nome')?.value.trim() || 'Cliente';

        alert(`Obrigado, ${nome}! Seu feedback foi enviado com sucesso.`);
        feedbackForm.reset();
    });
}

// Ajustar o carrossel ao redimensionar a janela
window.addEventListener('resize', () => {
    if (!carouselSlides) {
        return;
    }

    carouselSlides.style.transition = 'none';
    updateCarousel();
    setTimeout(() => {
        if (carouselSlides) {
            carouselSlides.style.transition = 'transform 0.5s ease';
        }
    }, 100);
});