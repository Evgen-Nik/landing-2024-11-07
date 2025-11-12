window.addEventListener('DOMContentLoaded', () => {

    // menu burger

    const menu = document.querySelector('.menu'),
          link = document.querySelectorAll('.menu__item'),
          burger = document.querySelector('.burger');
          icon = document.getElementById('menu_icon')

    burger.addEventListener('click', () => {
        menu.classList.toggle('active');
        if (icon.src.includes('icons/burger.svg')) {
            icon.src = 'icons/close.svg'
        } else {
            icon.src = 'icons/burger.svg';
        }
    });

    link.forEach(item => {
        item.addEventListener('click', () => {
            menu.classList.remove('active');
            icon.src = 'icons/burger.svg';
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.code === "Escape" && menu.classList.contains('active') && icon.src.includes('icons/close.svg')) {
            menu.classList.remove('active');
            icon.src = 'icons/burger.svg';
        }
    });

    document.addEventListener('click', (e) => {
        if (!menu.contains(e.target) && !burger.contains(e.target)) {
            menu.classList.remove('active');
            icon.src = 'icons/burger.svg';
        }
    });
    
    // scroll untill section

    document.querySelectorAll('a[href^="#"]').forEach(item => {
        item.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
    
            window.scrollTo({
                top: target.offsetTop,
                behavior: 'smooth'
            });
        });
    });
});