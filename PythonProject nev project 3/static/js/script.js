
document.addEventListener('DOMContentLoaded', function () {
    // Плавная прокрутка по ссылкам
    const links = document.querySelectorAll('nav a, .btn[href^="#"]');

    links.forEach(function (link) {
        link.addEventListener('click', function (event) {
            const targetId = link.getAttribute('href');

            if (targetId && targetId.startsWith('#')) {
                const target = document.querySelector(targetId);

                if (target) {
                    event.preventDefault();
                    target.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Анимация появления карточек
    const cards = document.querySelectorAll('.card');

    cards.forEach(function (card, index) {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';

        setTimeout(function () {
            card.style.transition = '0.5s';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 150);
    });

    console.log('Portfolio website is ready!');
});
