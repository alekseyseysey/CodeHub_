const burger = document.querySelector('.burger');
const header = document.querySelector('.header');
const navLinks = document.querySelectorAll('.nav__link');

burger.addEventListener('click', () => {
    header.classList.toggle('menu-open');

    const isOpen = header.classList.contains('menu-open');
    burger.setAttribute('aria-expanded', String(isOpen));
    document.body.classList.toggle('no-scroll', isOpen);
});

navLinks.forEach((link) => {
    link.addEventListener('click', () => {
        header.classList.remove('menu-open');
        burger.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('no-scroll');
    });
});


const range = document.querySelector('.range__input');
const value = document.querySelector('.range__value');

function updateRange() {
    const min = Number(range.min);
    const max = Number(range.max);
    const current = Number(range.value);

    const percent = ((current - min) / (max - min)) * 100;

    value.textContent = `${current} %`;

    range.style.setProperty('--progress', `${percent}%`);
}

range.addEventListener('input', updateRange);

updateRange();