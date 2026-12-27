
const bookingForm = document.querySelector('#booking-form');

// Замени на настоящий username кафе без символа @
const telegramUsername = '';

bookingForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const name = document.querySelector('#guest-name').value.trim();
    const phone = document.querySelector('#guest-phone').value.trim();
    const date = document.querySelector('#booking-date').value;
    const time = document.querySelector('#booking-time').value;
    const guests = document.querySelector('#guest-count').value;

    const message =
        `Здравствуйте! Хочу забронировать столик.\n\n` +
        `Имя: ${name}\n` +
        `Телефон: ${phone}\n` +
        `Дата: ${date}\n` +
        `Время: ${time}\n` +
        `Гостей: ${guests}`;

    const telegramLink =
    `https://t.me/share/url?url=${encodeURIComponent('Сайт кафе Уют')}&text=${encodeURIComponent(message)}`;

    window.open(telegramLink, '_blank');
});

// Анимация появления секций при прокрутке

const animatedSections = document.querySelectorAll(
    '.about, .menu, .gallery, .booking, .contacts'
);

animatedSections.forEach(section => {
    section.classList.add('reveal-on-scroll');
});

if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    animatedSections.forEach(section => {
        observer.observe(section);
    });
} else {
    animatedSections.forEach(section => {
        section.classList.add('is-visible');
    });
}
