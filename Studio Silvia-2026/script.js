document.addEventListener('DOMContentLoaded', () => {
    // Inicializa os ícones do Lucide
    lucide.createIcons();

    // Rolagem suave para links internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});

// Adicione isto dentro do seu DOMContentLoaded no script.js
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
        // Fecha outros itens abertos (opcional)
        faqItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('active');
            }
        });
        
        // Abre ou fecha o item clicado
        item.classList.toggle('active');
    });
});

document.addEventListener('DOMContentLoaded', () => {
    // Inicializa os ícones do Lucide (mantido do script anterior)
    lucide.createIcons();

    // Lógica do Carrossel
    const carouselInner = document.querySelector('.carousel-inner');
    const carouselItems = document.querySelectorAll('.carousel-item');
    const prevButton = document.querySelector('.carousel-control.prev');
    const nextButton = document.querySelector('.carousel-control.next');
    const indicators = document.querySelectorAll('.carousel-indicators .dot');

    let currentIndex = 0;
    let autoSlideInterval;
    const slideDuration = 5000; // 5 segundos

    function showSlide(index) {
        if (index >= carouselItems.length) {
            currentIndex = 0;
        } else if (index < 0) {
            currentIndex = carouselItems.length - 1;
        } else {
            currentIndex = index;
        }

        const offset = -currentIndex * 100;
        carouselInner.style.transform = `translateX(${offset}%)`;

        indicators.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentIndex);
        });
    }

    function startAutoSlide() {
        clearInterval(autoSlideInterval); // Limpa qualquer intervalo anterior
        autoSlideInterval = setInterval(() => {
            showSlide(currentIndex + 1);
        }, slideDuration);
    }

    // Navegação pelos botões
    prevButton.addEventListener('click', () => {
        showSlide(currentIndex - 1);
        startAutoSlide(); // Reinicia o auto-slide ao clicar
    });

    nextButton.addEventListener('click', () => {
        showSlide(currentIndex + 1);
        startAutoSlide(); // Reinicia o auto-slide ao clicar
    });

    // Navegação pelos indicadores (dots)
    indicators.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
            startAutoSlide(); // Reinicia o auto-slide ao clicar
        });
    });

    // Iniciar o carrossel automático ao carregar a página
    showSlide(currentIndex); // Mostra o primeiro slide
    startAutoSlide();

    // Adicione aqui o restante do seu JavaScript (menu hamburger, FAQ, etc.)
    // ...

    // Rolagem suave para links internos (mantido do script anterior)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Lógica do menu hamburger e FAQ (copie e cole as partes relevantes do seu script.js anterior aqui)
    // ...
});

// Dentro do seu document.addEventListener('DOMContentLoaded', () => { ... })

const menuBtn = document.getElementById('mobile-menu-btn');
const navLinks = document.getElementById('nav-links');

if (menuBtn) {
    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        
        // Troca o ícone de 'menu' para 'x' quando aberto
        const icon = menuBtn.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.setAttribute('data-lucide', 'x');
        } else {
            icon.setAttribute('data-lucide', 'menu');
        }
        lucide.createIcons(); // Recarrega os ícones após a troca
    });
}

// Fecha o menu ao clicar em qualquer link (para não ficar aberto após navegar)
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = menuBtn.querySelector('i');
        icon.setAttribute('data-lucide', 'menu');
        lucide.createIcons();
    });
});